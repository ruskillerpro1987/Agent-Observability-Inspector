# ТЗ: шаг 9.4 — MCP-инструменты для оркестратора: list_subagents, check_subagent, get_steps

Автор: внешний верификатор, 2026-11-15.

Зачем. Оркестратор запускает саб-агентов (`invoke_subagent`) и получает от каждого отчёт. Шаги 9.2–9.3 научили AOI связывать оркестратора с сабами и сверять заявления саба с его делом. Шаг 9.4 даёт это оркестратору через MCP-сервер AOI (`scripts/aoi_mcp.mjs`, шаг 6.2). Добавляются три инструмента:
- `list_subagents` — сабы сессии оркестратора;
- `check_subagent` — проверка одного саба по его id, без id оркестратора и без путей;
- `get_steps` — шаги любой сессии по номерам, чтобы посмотреть доказательство.

Не входит в 9.4:
- Rust (`src-tauri/**`) и `aoi_dump` не меняются: всё нужное уже есть в выводе `aoi_dump` (поля `steps`, `parent_cascade_id`, `subagents`);
- `src/analysis/subagentCheck.ts`, `secretMask.ts` и `auditCli.ts` не меняются, используются как есть;
- окно, `aoi_audit.mjs`;
- подключение AOI в настройки Antigravity (`mcp_config.json`) — это шаг 9.5, только с согласия пользователя.

Порядок ролей — как в 9.3 (PROJECT_RULES §4):
- tester пишет тесты и заготовку, не коммитит;
- builder коммитит orchestrator → tester (красный прогон на чистом дереве) → builder;
- приёмка `verify_task --base 345a25d` без `--solo`.

## 0. Что нашёл верификатор

Проверено на копиях всех сессий (507 выгрузок `aoi_dump`, 52 оркестратора, 147 связок) и на копиях `tests/fixtures/antigravity/*.db` через официальный клиент MCP SDK. Эталон верификатора лежит у верификатора.

1. **Родитель записан в базе саба.** Поле `parent_cascade_id` есть в выводе `aoi_dump`. Оно есть у всех 124 сабов с найденной базой, и в базе этого родителя есть связка с сабом. Поэтому `check_subagent` берёт только id саба: это `conversationId` из ответа `invoke_subagent`, оркестратор его знает. Родителя AOI находит сам. Унаследованные копии истории (п.0.5 ТЗ 9.2, 21 связка) так отсекаются сами: проверка идёт по настоящему родителю.
2. **Результат на настоящих данных.** `check_subagent` по всем 126 сабам:
   - по 124 сабам вердикт совпадает с 9.3 (по связке с настоящим родителем): `confirmed` 9, `unverified` 12, `no_claims` 91, `no_report` 12;
   - у 2 сабов базы нет — ошибка «не найдена».
3. **Размер ответа.** Задания бывают длиной до 12 000 символов, вывод команд — до 47 000, у одного оркестратора 17 сабов. Поэтому длинные строки обрезаются (`max_chars`, по умолчанию 2000), а `get_steps` отдаёт не больше 50 шагов за раз. С обрезкой ответ `check_subagent` — до 14 000 символов, `list_subagents` — до 46 000.
4. **Секреты.** Шаги и задания могут содержать ключи. Всё, что отдают новые инструменты, проходит через `maskDeep` (шаг 6.1), как и `audit_session`. Маскировка идёт до обрезки, иначе ключ, разрезанный обрезкой, не узнаётся.
5. **Скорость.** `aoi_dump` по готовому бинарнику: весь сеанс клиента (5 вызовов) занял 0,2 с.

## 1. Новый модуль `src/analysis/mcpSubagents.ts`

Чистая логика без `node:*`. Ввод-вывод — через `SessionReader`.

```ts
export interface SessionReader {
  fileExists(path: string): Promise<boolean>;
  readSession(path: string): Promise<unknown>; // разобранный JSON вывода aoi_dump
}

export type ToolOutcome =
  | { ok: true; payload: Record<string, unknown> }
  | { ok: false; message: string };

export function limitStrings<T>(value: T, maxChars: number): { value: T; count: number };
export function sessionPath(dir: string, id: string): string;
export function listSubagents(args: unknown, defaultDir: string, reader: SessionReader): Promise<ToolOutcome>;
export function checkSubagentTool(args: unknown, defaultDir: string, reader: SessionReader): Promise<ToolOutcome>;
export function getSteps(args: unknown, defaultDir: string, reader: SessionReader): Promise<ToolOutcome>;
```

### 1.1 `limitStrings(value, maxChars)`

- Обход как в `maskDeep`: строки, массивы, простые объекты (прототип `Object.prototype` или `null`). Остальное возвращается как есть. Ключи объектов не меняются. Вход не меняется.
- Длина строки считается в кодовых точках (`Array.from(s).length`).
- Строка длиннее `maxChars` → первые `maxChars` кодовых точек + `…[+N]`, где `N` — сколько кодовых точек отброшено. `…` — один символ U+2026. `count` += 1 за каждую обрезанную строку.
- Строка длиной ровно `maxChars` не обрезается.

### 1.2 `sessionPath(dir, id)`

С конца `dir` убираются все `/` и `\`, затем добавляется `/` + `id` + `.db`. Пример: `sessionPath('C:\\s\\', 'ab')` → `C:\s/ab.db`.

### 1.3 Общие параметры и проверка аргументов

Общие параметры всех трёх инструментов:
- `id` — обязательный;
- `dir` — необязательный, по умолчанию `defaultDir`;
- `max_chars` — необязательный, по умолчанию `2000`.

У `get_steps` есть ещё `from` и `to`.

Проверки идут по порядку. Первая же неудача → `{ ok: false, message }`, текст сообщения точно такой:
1. `args` не простой объект (`null`, массив, не объект) → `Аргументы должны быть объектом`;
2. ключ не из списка инструмента → `Неизвестный параметр: <ключ>` (первый такой ключ в порядке `Object.keys`);
3. `id` не строка или не подходит под `/^[A-Za-z0-9_-]{1,100}$/` → `Параметр id обязателен: строка из латинских букв, цифр, «-» и «_», до 100 символов`;
4. `dir` есть, но не строка или после `trim()` пуст → `Параметр dir должен быть непустой строкой`;
5. `max_chars` есть, но не целое число или вне 100..20000 → `Параметр max_chars должен быть целым числом от 100 до 20000`;
6. только `get_steps`:
   - `from` нет, не целое или < 0 → `Параметр from обязателен: целое число ≥ 0`;
   - `to` есть, но не целое или < `from` → `Параметр to должен быть целым числом ≥ from`;
   - `to` нет → `to = from + 19`;
   - `to − from + 1 > 50` → `Диапазон from..to — не больше 50 шагов`.

«Целое число» — `typeof v === 'number' && Number.isInteger(v)`.

Ни одна неудача проверки не вызывает `reader`.

### 1.4 Чтение сессии (общая часть)

Для сессии `X` (`path = sessionPath(dir, X)`):
1. `await reader.fileExists(path)` → `false` → ошибка `Сессия <X> не найдена: <path>`;
2. `await reader.readSession(path)`.

Если на шаге 1 или 2 брошено исключение → ошибка `Не удалось прочитать сессию <X>: <message>`. `<message>` — `e.message` для `Error`, иначе `String(e)`.

Форма данных проверяется. Нарушение любого пункта → ошибка `Неожиданный формат данных сессии <X>`:
- данные — простой объект;
- `steps` — массив;
- `parent_cascade_id` — строка или `null`;
- `subagents` — простой объект, в нём массивы `subagents`, `problems`, `unlinked_reports`;
- каждый элемент `subagents.subagents` — простой объект.

Шаги и связки внутри дальше не проверяются: это вывод `aoi_dump` того же репо.

### 1.5 Завершение (общая часть)

Готовый `payload` проходит:
1. `maskDeep(payload)` → `masked`;
2. `limitStrings(masked.value, max_chars)` → `limited`;
3. ответ: `{ ok: true, payload: { ...limited.value, masked_secrets: masked.count, truncated_strings: limited.count } }`. Два поля-счётчика идут последними и сами не маскируются и не обрезаются.

### 1.6 `listSubagents`

Ключи: `id`, `dir`, `max_chars`. Читается сессия `id` (п.1.4). `payload` (ключи в этом порядке):
```text
session_id        — id
parent_id         — parent_cascade_id сессии
subagents         — по одному объекту на элемент subagents.subagents, в том же порядке
problems          — subagents.problems как есть
unlinked_reports  — subagents.unlinked_reports как есть
```
Объект саба (ключи в этом порядке; `l` — связка из `aoi_dump`):
```text
conversation_id       — l.conversation_id
role                  — l.role
type_name             — l.type_name
model_requested       — l.model_requested
prompt                — l.prompt
call_step_idx         — l.call_step_idx
kill_step_idx         — l.kill_step_idx
reports               — число элементов l.reports (не массив → 0)
last_report_step_idx  — step_idx последнего элемента l.reports, нет отчётов → null
inherited             — l.child — простой объект и l.child.parent_cascade_id — строка →
                        (l.child.parent_cascade_id !== id); иначе null
child                 — l.child ?? null
```

### 1.7 `checkSubagentTool`

Ключи: `id`, `dir`, `max_chars`. `id` — это id саба.
1. Читается сессия `id` (п.1.4) — это саб.
2. `parent_cascade_id` саба `null` → ошибка `У саба <id> в базе нет родителя`.
3. Читается сессия родителя (п.1.4, та же `dir`).
4. Связка — первый элемент `subagents.subagents` родителя с `conversation_id === id`. Нет такого → ошибка `Родитель <parent> не запускал саба <id>`.
5. `check = checkSubagent(связка, шаги саба)` — функция шага 9.3 как есть, на несмаскированных данных.
6. `payload` (ключи в этом порядке):
   ```text
   subagent:
     conversation_id   — id
     parent_id         — родитель
     role, type_name, model_requested — из связки
     models            — связка.child простой объект и child.models массив → child.models, иначе []
     last_termination  — связка.child простой объект → child.last_termination ?? null, иначе null
     call_step_idx, kill_step_idx — из связки
   check               — результат п.5
   ```

### 1.8 `getSteps`

Ключи: `id`, `dir`, `max_chars`, `from`, `to`. Читается сессия `id` (п.1.4). `payload` (ключи в этом порядке):
```text
session_id   — id
total_steps  — длина steps
last_idx     — наибольший idx среди steps, steps пуст → null
from, to     — после п.1.3 (to уже со значением по умолчанию)
steps        — элементы steps с from ≤ idx ≤ to, в порядке массива, объекты шагов как есть
```
`from` больше `last_idx` — не ошибка: `steps: []`.

## 2. `src/analysis/mcpServer.ts`

1. `McpDeps` получает необязательное поле `sessionReader?: SessionReader` (тип из `mcpSubagents.ts`). Остальные поля и старые тесты не меняются.
2. `MCP_TOOLS` — пять инструментов в порядке `audit_session`, `list_sessions`, `list_subagents`, `check_subagent`, `get_steps`. Первые два — без изменений. У новых `annotations: { readOnlyHint: true }`, схемы — точно такие:
   ```ts
   // list_subagents и check_subagent
   { type: 'object',
     properties: {
       id: { type: 'string' },
       dir: { type: 'string' },
       max_chars: { type: 'integer', minimum: 100, maximum: 20000 } },
     required: ['id'], additionalProperties: false }
   // get_steps
   { type: 'object',
     properties: {
       id: { type: 'string' },
       dir: { type: 'string' },
       from: { type: 'integer', minimum: 0 },
       to: { type: 'integer', minimum: 0 },
       max_chars: { type: 'integer', minimum: 100, maximum: 20000 } },
     required: ['id', 'from'], additionalProperties: false }
   ```
   Описания (`description`) — точно такие:
   - `list_subagents`: `Саб-агенты сессии оркестратора по её id: роль, задание, запрошенная и настоящая модель, число отчётов, остановлен ли, сводка базы саба (только чтение, секреты скрываются)`
   - `check_subagent`: `Проверить саб-агента по его id (conversationId из ответа invoke_subagent): заявления его отчёта («N passed», «все тесты зелёные», коммит) сверяются с тем, что он делал на самом деле. check.verdict: confirmed — подтверждено, contradicted — есть опровергнутые заявления, unverified — проверить нельзя, no_claims — проверяемых заявлений нет, no_report — отчёта нет, no_child — базы саба нет. У каждого заявления и сигнала — номер шага саба для get_steps (только чтение, секреты скрываются)`
   - `get_steps`: `Шаги сессии по номерам from..to (не больше 50 за раз, по умолчанию 20); длинные строки обрезаются до max_chars (только чтение, секреты скрываются)`
3. `tools/call` для трёх новых имён:
   - `deps.sessionReader` нет → ошибка инструмента (`isError: true`) с текстом `Чтение сессий не подключено`;
   - иначе вызывается функция из п.1 с `(arguments, deps.defaultSessionsDir, deps.sessionReader)`;
   - `ok: true` → `content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }]`, `isError: false`;
   - `ok: false` → ошибка инструмента с текстом `message`.
   - отсутствие `arguments` — как у старых инструментов (`{}`).
4. Старые инструменты и протокол не меняются.

## 3. `scripts/aoi_mcp.mjs`

`deps.sessionReader = { fileExists, readSession }`:
- **`fileExists(path)`** — `fs.promises.stat(path)`: `isFile()`. Ошибка с `code === 'ENOENT'` → `false`. Любая другая ошибка пробрасывается.
- **`readSession(path)`**:
  - запускает `aoi_dump <path>` асинхронно (`spawn`, не `spawnSync`: сервер не должен замирать);
  - поиск бинарника — как в `aoi_audit.mjs`: `AOI_DUMP_BIN`, затем `src-tauri/target/release/aoi_dump[.exe]`, затем `…/debug/…`; нет ни одного → `cargo run --quiet --manifest-path src-tauri/Cargo.toml --bin aoi_dump -- <path>` из корня репо;
  - тайм-аут 120 000 мс → процесс убивается, отказ `aoi_dump не ответил за 120 с`;
  - код выхода не 0 → отказ с `stderr.trim()`, пустой → `aoi_dump: код выхода <код>`;
  - stdout не JSON → отказ `вывод aoi_dump не JSON: <сообщение>`;
  - иначе — разобранный JSON.

Общий код поиска бинарника можно вынести в отдельный модуль `scripts/`, если `aoi_audit.mjs` при этом ведёт себя так же. Старые тесты `aoi_audit` должны остаться зелёными.

## 4. Документация

`docs/VERIFIER_GUIDE.md`, раздел `## MCP-сервер`, список «Инструменты»: по строке на `list_subagents`, `check_subagent`, `get_steps`. Что делает, какие параметры, что `check_subagent` берёт только id саба, лимиты (`max_chars`, 50 шагов).

## 5. Данные верификатора (кладёт верификатор, агент их не меняет)

- **`src/analysis/subagentCheck.extra2.test.ts`** — мой доп. тест к 9.3 (X9: команда тестов в том же шаге, что и отчёт, — внутри среза). На текущем коде зелёный. Коммитится вместе с тестами tester.
- Новые фикстуры не нужны. Используются существующие:
  - `tests/fixtures/subagents/check_real.json` (9.3);
  - `tests/fixtures/antigravity/*.db` (оркестратор `7363ff4a…` и его пять сабов — все шесть баз в этой папке).

## 6. Тесты (пишет tester; не меньше перечисленного)

**`src/analysis/mcpSubagents.test.ts`** (новый, поддельный `SessionReader` в памяти):
1. **`limitStrings`:**
   - ровно `maxChars` — без обрезки;
   - `maxChars + 1` → `…[+1]`;
   - эмодзи и суррогатные пары считаются за одну кодовую точку;
   - вложенные массивы и объекты;
   - ключи не обрезаются;
   - числа, `null`, `boolean` не трогаются;
   - `count`;
   - вход не изменён.
2. **`sessionPath`:** без слеша, с `/`, с `\`, с несколькими слешами на конце.
3. **Проверка аргументов:** каждая строка п.1.3 — своим тестом с точным текстом, включая:
   - границы `max_chars` (99, 100, 20000, 20001, 100.5);
   - `id` длиной 100 и 101;
   - `id` с `/`, `.`, пробелом;
   - `to = from` (можно), `to = from − 1`;
   - ровно 50 и 51 шаг;
   - `to` по умолчанию;
   - при любой ошибке аргументов `reader` не вызывался ни разу.
4. **Чтение (п.1.4):**
   - файла нет;
   - `fileExists` бросает;
   - `readSession` бросает `Error` и бросает строку;
   - каждое нарушение формы — своим тестом;
   - путь, переданный в `reader`, равен `sessionPath(dir, id)`;
   - `dir` по умолчанию — `defaultDir`.
5. **`listSubagents`:**
   - полный объект с порядком ключей (`Object.keys`);
   - `inherited` `true` / `false` / `null` (нет `child`, `child.parent_cascade_id: null`);
   - нет отчётов → `0` и `null`;
   - `problems` и `unlinked_reports` проходят как есть;
   - сессия без сабов — `subagents: []`.
6. **`checkSubagentTool`:**
   - **на каждом случае `check_real.json`, кроме `077104e3_no_child`:**
     - сессия саба — `{ steps: child_steps, parent_cascade_id: 'P', subagents: пустые }`;
     - родитель `P` — со связкой `link` (плюс `role`, `type_name`, `model_requested`, `call_step_idx`, `kill_step_idx`, `child`) среди других;
     - при `max_chars: 20000` `payload.check` глубоко равен `expect`;
   - `077104e3_no_child` → ошибка «не найдена»;
   - нет родителя;
   - родителя нет в папке;
   - родитель не запускал этого саба;
   - выбирается первая связка с этим id;
   - родитель ищется в той же `dir`;
   - `models` и `last_termination` при `child` = `null`.
7. **`getSteps`:**
   - диапазон с дырами в `idx`;
   - `from` за концом;
   - пустая сессия (`last_idx: null`);
   - порядок шагов как в массиве;
   - поля `total_steps`, `last_idx`, `from`, `to`.
8. **Маскировка и обрезка (п.1.5) — для каждого из трёх инструментов:**
   - ключ (например `ghp_` + 36 символов) в задании, аргументе вызова, выводе команды → `[скрыто]`, `masked_secrets`;
   - ключ, который пересекает границу `max_chars`, всё равно скрыт;
   - `truncated_strings`;
   - счётчики — последние ключи `payload`.
9. **Чистота:** данные, которые вернул `reader`, не изменены.

**`src/analysis/mcpServer.test.ts`** (старый тест 6.2):
- разрешено изменить только ожидание списка имён в тесте `MCP_TOOLS содержит…` (теперь пять имён);
- добавить:
  - точные схемы, описания и `readOnlyHint` трёх новых инструментов;
  - `tools/call` без `sessionReader` → `Чтение сессий не подключено`;
  - `ok` → текст `JSON.stringify(payload, null, 2)`, `isError: false`;
  - ошибка → `isError: true` и `message`;
  - без `arguments` → ошибка `id`.

**`tests/aoi_mcp_cli.test.ts`** (старый тест 6.2):
- разрешено изменить только ожидание списка имён в `tools/list` (пять имён);
- добавить настоящий сквозной тест:
  - копии всех шести `tests/fixtures/antigravity/*.db` во временную папку (оригиналы не открывать);
  - тайм-аут теста 120 000 мс;
  - `list_subagents` `7363ff4a-5f34-40b5-85c8-0b899c254816`:
    - `parent_id: null`;
    - пять сабов в порядке `a82eeb88…`, `1641be95…`, `f9c94f6c…`, `4e1543fd…`, `809fe23d…`;
    - `call_step_idx` 18, 18, 62, 62, 62;
    - `last_report_step_idx` 34, 31, 82, 81, 83;
    - `kill_step_idx` только у `809fe23d` = 86;
    - все `inherited: false`;
    - `problems: []`, `unlinked_reports: []`;
  - `check_subagent` `809fe23d-dde9-4f82-b1d0-bb1fd5a48bff`:
    - `parent_id` = `7363ff4a…`;
    - `check.verdict: 'no_claims'`;
    - `check.reports` = `[{ parent_step_idx: 83, child_step_idx: 3, claims: [] }]`;
    - коды сигналов `['killed']`;
  - `check_subagent` `7363ff4a…` → `isError: true`, `У саба 7363ff4a-5f34-40b5-85c8-0b899c254816 в базе нет родителя`;
  - `get_steps` `7363ff4a…` `from: 80`:
    - `total_steps: 103`, `last_idx: 102`, `to: 99`;
    - `idx` 80…99 подряд;
  - `get_steps` `from: 80, to: 200` → ошибка диапазона;
  - после теста в `tests/fixtures/antigravity` нет новых файлов.

**`tests/verifier_guide_mcp.test.ts`** (старый): в список строк добавить `list_subagents`, `check_subagent`, `get_steps`. Больше ничего не менять.

**`tests/repo_check_real.test.ts`** (старый, шаг 3.17), тест RL3: третьим аргументом `it(…)` поставить тайм-аут `30_000`. Причина: в 9.3 он падал по стандартным 5000 мс при занятом ПК (в зелёном прогоне — 4946 мс). Больше ничего в файле не менять.

Других старых тестов не менять.

**Заготовка** (tester): `src/analysis/mcpSubagents.ts`:
- типы и сигнатуры п.1 настоящие;
- каждая функция бросает `new Error('CONTRACT-STUB')`;
- в файле есть `CONTRACT-STUB`.

`mcpServer.ts` и `aoi_mcp.mjs` tester не трогает.

## 7. Доказательства (builder)

- Красный прогон на коммите тестов (чистое дерево): `npm test` через evidence.
  - Красными должны быть только новые тесты и изменённые ожидания из п.6.
  - `subagentCheck.extra2.test.ts` и RL3 — зелёные.
  - Rust-тестов в шаге нет, `cargo test` — только если его требует evidence.
- Гейты на последнем коммите с кодом: всё, что требует evidence (`npm test`, `npm run typecheck`, `npm run build`, …).
- Мутации — не меньше 4 KILLED по `src/analysis/mcpSubagents.ts`. По `src/analysis/mcpServer.ts` и `scripts/aoi_mcp.mjs` — если требует `verify_task`.
- `verify_task --base 345a25d` без `--solo` → TASK DONE.

## 8. Проверка верификатора (не делает агент)

- Свой эталон на копии репо, мутации по коду агента.
- Код агента на копиях всех сессий даёт то же, что эталон (п.0.2).
- Проверка официальным клиентом MCP SDK.
