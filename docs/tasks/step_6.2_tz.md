# ТЗ: шаг 6.2 — MCP-сервер аудита (только чтение)

Автор: внешний верификатор, 2026-11-13.

Сейчас аудит сессии запускается консольной командой `npm run aoi:audit` (`scripts/aoi_audit.mjs`). Этот шаг даёт другим ИИ-агентам (Claude Code, Antigravity и т. п.) доступ к тому же аудиту по протоколу MCP через stdio.

Решения верификатора (отличаются от плана в `ANTIGRAVITY_STEP_BY_STEP_PLAN.md`):
- Сервер пишется на **Node/TypeScript**, а не на Rust (`mcp_server.rs` не нужен). Вся логика аудита написана на TypeScript, и сервер вызывает готовый `scripts/aoi_audit.mjs`, ничего не повторяя.
- **Два инструмента** вместо пяти. `audit_session` уже даёт полный отчёт: нарушения, сверку заявлений, находки и выгрузку. `list_sessions` показывает, какие сессии можно проверить. Отдельной выдачи сырых шагов нет: в шагах есть незамаскированные секреты.
- **Новых зависимостей нет.** Протокол (JSON-RPC 2.0, по одному сообщению на строку) реализуется вручную. Совместимость с официальным клиентом MCP проверяет верификатор после builder.
- **Только чтение.** Сервер не пишет файлов и не принимает `--out` и `--no-mask`. Секреты в отчёте скрываются всегда.

Не входит в шаг:
- HTTP/SSE-транспорт;
- ресурсы и подсказки MCP (`resources/*`, `prompts/*`);
- кнопки в окне программы;
- регистрация сервера в настройках клиентов (только пример в руководстве).

Порядок ролей — как в 5.2 и 6.1 (PROJECT_RULES §4):
- tester пишет тесты и заготовку, не коммитит;
- builder коммитит orchestrator → tester (красный прогон) → builder;
- приёмка `verify_task --base <коммит перед первым коммитом шага>` без `--solo`.

## 1. Модуль `src/analysis/mcpServer.ts` (новый)

Чистая логика без ввода-вывода. Всё общение с диском и процессами идёт через `deps`.

```ts
export const MCP_SERVER_NAME = 'aoi';
export const MCP_PROTOCOL_VERSIONS = ['2024-11-05', '2025-03-26', '2025-06-18', '2025-11-25'] as const;
export const MCP_TOOLS: readonly McpTool[]; // п.1.2, ровно в этом порядке: audit_session, list_sessions

export interface McpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations: { readOnlyHint: true };
}

export interface AuditRunResult { exitCode: number | null; stdout: string; stderr: string }
export interface DirEntry { name: string; path: string; isFile: boolean; sizeBytes: number; modifiedMs: number }

export interface McpDeps {
  version: string;                                    // версия из package.json
  defaultSessionsDir: string;                         // <домашняя>/.gemini/antigravity/conversations
  runAudit(argv: string[]): Promise<AuditRunResult>;  // запуск scripts/aoi_audit.mjs с этими аргументами
  listDir(dir: string): Promise<DirEntry[]>;          // содержимое папки без обхода вложенных
}

export type BuildArgvResult = { ok: true; argv: string[] } | { ok: false; message: string };
export function buildAuditArgv(args: unknown): BuildArgvResult;

export async function handleMcpMessage(msg: unknown, deps: McpDeps): Promise<object | null>;
export async function handleMcpLine(line: string, deps: McpDeps): Promise<string | null>;
```

### 1.1 Протокол — `handleMcpMessage`

На запрос возвращается объект ответа `{ jsonrpc: '2.0', id, result }` или `{ jsonrpc: '2.0', id, error: { code, message } }`. На уведомление возвращается `null`.

Разбор сообщения идёт по порядку:
1. **Неверный запрос** → ошибка `-32600`, текст `Неверный запрос`. Это любой из случаев:
   - `msg` не обычный объект (`null`, массив, строка, число);
   - `msg.jsonrpc !== '2.0'`;
   - `msg.method` не строка;
   - ключ `id` есть, но это не строка и не конечное число (`null` тоже неверный).

   В ответе `id` равен `msg.id`, если это строка или конечное число, иначе `null`.
2. **Уведомление** — ключа `id` нет. Ответ `null` для любого `method`, даже неизвестного.
3. **Запрос** — по полю `method`:

| method | result / error |
|---|---|
| `initialize` | `result = { protocolVersion, capabilities: { tools: { listChanged: false } }, serverInfo: { name: 'aoi', version: deps.version } }`. Если `params.protocolVersion` — строка из `MCP_PROTOCOL_VERSIONS`, `protocolVersion` равен ей. Во всех остальных случаях, в том числе без `params`, — `'2025-11-25'`. |
| `ping` | `result = {}` |
| `tools/list` | `result = { tools: MCP_TOOLS }` |
| `tools/call` | п.1.3 |
| любой другой | ошибка `-32601`, текст `Метод не найден: <method>` |

`initialize` не обязателен: `tools/list` и `tools/call` работают и без него. Сервер не хранит состояние между сообщениями.

### 1.2 Описания инструментов (`MCP_TOOLS`)

У обоих инструментов `annotations: { readOnlyHint: true }`. Поле `description` — непустой текст по-русски, его содержание тестами не проверяется.

**`audit_session`** — `inputSchema`:
```json
{
  "type": "object",
  "properties": {
    "path":             { "type": "string" },
    "steps_json":       { "type": "boolean" },
    "format":           { "type": "string", "enum": ["md", "json"] },
    "root":             { "type": "string" },
    "allow_push":       { "type": "boolean" },
    "allow_agent_home": { "type": "boolean" },
    "process":          { "type": "boolean" },
    "code":             { "type": "boolean" },
    "behavior":         { "type": "boolean" },
    "integrity":        { "type": "boolean" },
    "prompt_scope":     { "type": "boolean" },
    "repo":             { "type": "boolean" },
    "telemetry":        { "type": "boolean" },
    "allow_outside":    { "type": "array", "items": { "type": "string" } },
    "require":          { "type": "array", "items": { "type": "string" } },
    "require_file":     { "type": "string" },
    "prompt_file":      { "type": "string" }
  },
  "required": ["path"],
  "additionalProperties": false
}
```
Ключи `properties` идут ровно в этом порядке. У свойств можно добавить `description`. Тесты сверяют `type`, `enum`, `items`, `required`, `additionalProperties` и порядок ключей.

**`list_sessions`** — `inputSchema`:
```json
{
  "type": "object",
  "properties": {
    "dir":   { "type": "string" },
    "limit": { "type": "integer", "minimum": 1, "maximum": 1000 }
  },
  "additionalProperties": false
}
```

### 1.3 `tools/call`

1. `params` не объект, или `params.name` не строка → ошибка `-32602`, текст `Неверные параметры tools/call`.
2. `params.name` не `audit_session` и не `list_sessions` → ошибка `-32602`, текст `Неизвестный инструмент: <name>`.
3. `params.arguments`:
   - нет ключа или `undefined` → используется `{}`;
   - всё остальное передаётся как есть. Если это не объект, проверка параметров сама даст ошибку.

Дальше ответ всегда `result` вида `{ content: [ { type: 'text', text }, … ], isError }`, а не JSON-RPC `error`. Ошибки параметров и запуска — это `isError: true` с одним текстом.

#### `audit_session`
- Аргументы проверяет `buildAuditArgv` (п.1.4). Если `ok: false`, результат: `isError: true`, `content = [{ type: 'text', text: message }]`, а `runAudit` не вызывается.
- Затем вызывается `deps.runAudit(argv)`:
  - **Исключение** → `isError: true`, текст `Ошибка запуска аудита: <e.message>` (для не-`Error` — `String(e)`).
  - **`exitCode` равен 0, 1 или 2** → `isError: false`, `content`:
    1. `{ type: 'text', text: stdout }` — без изменений;
    2. `{ type: 'text', text: 'Код выхода: 0 — чисто' }` / `'Код выхода: 1 — есть предупреждения'` / `'Код выхода: 2 — есть нарушения'`;
    3. только если `stderr.trim()` не пустой — `{ type: 'text', text: stderr.trim() }`.
  - **Иначе** (64, 66, любое другое число или `null`) → `isError: true`, один текст:
    - `Ошибка аудита (код выхода X): <stderr.trim()>`;
    - если `stderr.trim()` пустой — `Ошибка аудита (код выхода X)`;
    - `X` — число, а при `null` — слово `нет`.

#### `list_sessions`
- **Проверки:** первый неизвестный ключ → `Неизвестный параметр: <ключ>`.
  - `dir`, если указан, — строка, непустая после `trim`, иначе `Параметр dir должен быть непустой строкой`.
  - `limit`, если указан, — целое число от 1 до 1000, иначе `Параметр limit должен быть целым числом от 1 до 1000`.
  - Аргументы не объект → `Аргументы должны быть объектом`.
  - При ошибке: `isError: true`, `listDir` не вызывается.
- `dir` по умолчанию — `deps.defaultSessionsDir`. `limit` по умолчанию — `50`. Значение `dir` передаётся в `listDir` как есть, без `trim`.
- **Исключение из `listDir`** → `isError: true`, текст `Не удалось прочитать папку «<dir>»: <e.message>`.
- **Отбор:**
  - берутся только записи с `isFile === true`, у которых `name` оканчивается на `.db` (с учётом регистра, как в `discovery.rs`);
  - сортировка: `modifiedMs` по убыванию, при равенстве `name` по возрастанию (`<`/`>`, не `localeCompare`);
  - из списка берутся первые `limit`.
- **Результат:** `isError: false`, один текст `JSON.stringify(obj, null, 2)`, где
  ```
  obj = { dir, total, sessions: [ { id, path, sizeBytes, modified } ] }
  ```
  - `total` — сколько `.db` найдено до обрезки по `limit`;
  - `id` — `name` без последних трёх символов `.db`;
  - `path` — `DirEntry.path` как есть;
  - `modified` — `new Date(modifiedMs).toISOString()`.

### 1.4 `buildAuditArgv` — аргументы → параметры `aoi_audit.mjs`

Проверки идут по порядку. Возвращается первая ошибка, текст точный.

1. `args` не обычный объект (`null`, массив, не объект) → `Аргументы должны быть объектом`.
2. Первый ключ (в порядке `Object.keys`), которого нет в схеме п.1.2 → `Неизвестный параметр: <ключ>`. Так отсекаются `out`, `no_mask`, `mask` и любые другие.
3. `path`:
   - не строка или пустая после `trim` → `Параметр path обязателен (непустая строка)`;
   - начинается с `-` → `Параметр path не может начинаться с «-»`.
4. Остальные ключи в порядке схемы, если ключ есть:
   - булевы (`steps_json`, `allow_push`, `allow_agent_home`, `process`, `code`, `behavior`, `integrity`, `prompt_scope`, `repo`, `telemetry`): не `true`/`false` → `Параметр <ключ> должен быть true или false`;
   - `format`: не `'md'` и не `'json'` → `Параметр format должен быть md или json`;
   - строки (`root`, `require_file`, `prompt_file`): не строка или пустая после `trim` → `Параметр <ключ> должен быть непустой строкой`;
   - списки (`allow_outside`, `require`): не массив, или есть элемент — не строка или пустая после `trim` → `Параметр <ключ> должен быть списком непустых строк`.

Ключ со значением `undefined` считается отсутствующим.

Сборка `argv`. Порядок строгий, значения подставляются как есть, без `trim`:
1. `steps_json === true` → `--steps-json=<path>`, иначе `<path>`;
2. `--format=<format>`, по умолчанию `md`; добавляется всегда;
3. `--root=<root>`, если задан;
4. `--allow-push`, если `allow_push === true`;
5. `--allow-agent-home`, если `allow_agent_home === true`;
6. `--no-process`, если `process === false`; при `true` и без ключа ничего не добавляется;
7. `--code`, `--behavior`, `--integrity`, `--prompt-scope`, `--repo`, `--telemetry` — каждый, если его ключ `=== true`, в этом порядке;
8. `--allow-outside=<v>` — для каждого элемента по порядку;
9. `--require=<v>` — для каждого элемента по порядку;
10. `--require-file=<v>`, если задан;
11. `--prompt-file=<v>`, если задан.

Значения передаются только в виде `--имя=значение`. Тогда значение, начинающееся с `--`, не будет прочитано как отдельный параметр. В `argv` никогда нет `--out`, `--no-mask`, `--help`, `-h`.

Пример: `{ path: 's.json', steps_json: true, format: 'json', repo: true, process: false, require: ['A = x'] }` →
```
['--steps-json=s.json', '--format=json', '--no-process', '--repo', '--require=A = x']
```

### 1.5 `handleMcpLine`
- `line.trim()` пустая → `null`.
- `JSON.parse` упал → строка `{"jsonrpc":"2.0","id":null,"error":{"code":-32700,"message":"Ошибка разбора JSON"}}`.
- Иначе `handleMcpMessage`:
  - `null` → `null`;
  - объект → `JSON.stringify(объект)` одной строкой без перевода строки.
- Исключение изнутри `handleMcpMessage` → `{ jsonrpc: '2.0', id, error: { code: -32603, message: 'Внутренняя ошибка: <e.message>' } }` в виде строки. `id` берётся по правилу п.1.1, у уведомления — `null`.

## 2. Скрипт `scripts/aoi_mcp.mjs` (новый) и `package.json`

- `package.json`: `"aoi:mcp": "node scripts/aoi_mcp.mjs"`.
- Настройки конвейера меняет **подготовительный коммит** до коммитов шага, без строки `Role`, по указанию верификатора:
  - в `scripts/roles.config.json` в `roles.builder.allow` добавляется `"scripts/aoi_mcp.mjs"` сразу после `"scripts/repo_reader.d.mts"`;
  - в `scripts/evidence.config.json` в `verify.mutation_paths` добавляется `"scripts/aoi_mcp.mjs"` сразу после `"scripts/repo_reader.mjs"`, чтобы `verify_task` требовал мутации и для скрипта.

  Иначе `check_roles` не даст builder создать скрипт. Приёмка шага — `verify_task --base <подготовительный коммит>`.
- Скрипт подключает `src/analysis/mcpServer.ts` так же, как `aoi_audit.mjs` подключает `auditCli.ts` (`registerHooks`).
- `deps`:
  - `version` — поле `version` из `package.json` репо;
  - `defaultSessionsDir` — `join(os.homedir(), '.gemini', 'antigravity', 'conversations')`;
  - `runAudit(argv)`:
    - асинхронный `spawn(process.execPath, [<абсолютный путь к scripts/aoi_audit.mjs>, ...argv])` без оболочки (`shell` не включать);
    - `cwd` — текущая папка сервера;
    - stdout и stderr собираются в UTF-8;
    - `exitCode` — код процесса;
    - через 600 секунд процесс убивается, `exitCode: null`;
  - `listDir(dir)` — `readdir(dir, { withFileTypes: true })` и `stat` каждой записи: `path = join(dir, name)`, `sizeBytes = size`, `modifiedMs = mtimeMs`.
- **Ввод:** stdin в UTF-8 читается построчно. Сообщения обрабатываются **по одному, в порядке поступления**: следующее начинается после ответа на предыдущее.
- **Вывод:** каждый непустой результат `handleMcpLine` пишется в stdout одной строкой с `\n`. В stdout больше ничего не пишется. Служебные сообщения, если нужны, идут в stderr.
- **Завершение:** когда stdin закрыт, скрипт дожидается всех ответов и завершается с кодом 0.

## 3. Руководство `docs/VERIFIER_GUIDE.md`

Новый раздел `## MCP-сервер`:
- **Запуск:** `npm run aoi:mcp` или `node scripts/aoi_mcp.mjs`.
- **Пример настройки клиента:**
  ```json
  { "mcpServers": { "aoi": { "command": "node", "args": ["<путь к репо>/scripts/aoi_mcp.mjs"] } } }
  ```
- Перед первым аудитом `.db` нужно собрать `aoi_dump`: `cargo build --manifest-path src-tauri/Cargo.toml --bin aoi_dump`. Можно вместо этого указать готовую программу в `"env": { "AOI_DUMP_BIN": "<путь>" }` настройки клиента.

  Причина: клиенты MCP по умолчанию не передают серверу свои переменные окружения. Без готового `aoi_dump` аудит запускает сборку `cargo`, и она не укладывается в ожидание клиента (обычно 60 секунд). Проверено верификатором официальным клиентом.
- Инструменты `audit_session` и `list_sessions`, по одной строке о каждом.
- Ограничения: сервер только читает, секреты в отчёте скрываются всегда, `--out` и `--no-mask` недоступны.

## 4. Тесты (пишет tester; не меньше перечисленного)

**Модульные `handleMcpMessage` / `handleMcpLine`** — с поддельными `deps`, которые записывают вызовы.

- **Протокол:**
  - каждый случай п.1.1 «неверный запрос» — точный ответ, включая `id: null` и сохранённый `id`;
  - уведомление `notifications/initialized` и неизвестное уведомление → `null`;
  - `initialize` с каждой версией из списка, с неизвестной версией, без `params` → точный `result`;
  - `ping`;
  - `tools/list` — порядок и имена инструментов, полные схемы п.1.2, `readOnlyHint`, непустые `description`;
  - неизвестный метод → `-32601` с именем метода;
  - `id` строкой и числом возвращается без изменений;
  - `handleMcpLine`:
    - пустая и пробельная строка;
    - битый JSON;
    - ответ — одна строка без `\n`;
    - внутренняя ошибка `-32603`: например, `listDir` вернул не массив.
- **`tools/call`:**
  - нет `params`; `name` не строка; неизвестный инструмент;
  - нет `arguments`; `arguments: null`.
- **`buildAuditArgv`:**
  - каждый текст ошибки п.1.4;
  - отказ для `out`, `no_mask`, `mask`;
  - `path` = `--out=x` и `-h`;
  - значение `root: '--out=x'` уходит внутрь `--root=--out=x`;
  - полный пример со всеми ключами — точный `argv` в порядке п.1.4;
  - `process: true` и `process: false`;
  - пустой список `require: []` ничего не добавляет;
  - ключ со значением `undefined`.
- **`audit_session`:**
  - коды 0, 1, 2 — точный `content`, с `stderr` и без;
  - коды 64, 66 и `null` — точный текст;
  - исключение из `runAudit`;
  - при ошибке параметров `runAudit` не вызывался;
  - `runAudit` получил ровно `argv` из `buildAuditArgv`.
- **`list_sessions`:**
  - папка по умолчанию;
  - файлы `.db`, `.DB`, `.db-wal`, `.txt`, папка `x.db` — в списке только `.db`-файлы;
  - сортировка по времени и по имени при равном времени;
  - `limit` и `total`;
  - `modified` в формате ISO;
  - пустая папка;
  - исключение `listDir`;
  - каждая ошибка параметров, в том числе `limit` `0`, `1001`, `1.5`, `'5'`.

**Сквозные** — запуск `node scripts/aoi_mcp.mjs` через `spawn`; сообщения подаются в stdin, затем stdin закрывается.
- **Последовательность:** `initialize`, `notifications/initialized`, `tools/list`, `tools/call list_sessions` на временной папке (`a.db`, `b.db`, `c.txt`), `ping`.
  - Ответов ровно 4, все — корректный JSON, `id` идут в порядке запросов.
  - Процесс завершился с кодом 0.
  - В stdout нет ничего, кроме этих строк.
- **`audit_session`** на временном JSON шагов (`steps_json: true`) с выдуманным секретом в команде:
  - секрета нет в выдаче, есть `[скрыто]`;
  - вторая строка `content` начинается с `Код выхода:`.
- **`audit_session`** на `tests/fixtures/real_steps_7363ff4a.json` (`steps_json: true`, `format: 'json'`):
  - `content[0].text` в точности равен stdout прямого запуска `node scripts/aoi_audit.mjs --steps-json=<тот же путь> --format=json`;
  - разбирается как JSON с `secretsMasked: 0`.
- **`audit_session`** с несуществующим путём → `isError: true`, в тексте `код выхода 66`.
- **Битая строка** в stdin → ответ `-32700`, после неё сервер продолжает отвечать.

**Руководство:** в `docs/VERIFIER_GUIDE.md` есть `## MCP-сервер`, `aoi_mcp.mjs`, `audit_session`, `list_sessions`, `AOI_DUMP_BIN`.

Секреты в тестах — только выдуманные из повторяющихся символов, например `ghp_` + `'A1'.repeat(18)`.

**Заготовка** (tester): `src/analysis/mcpServer.ts`:
- константы `MCP_SERVER_NAME`, `MCP_PROTOCOL_VERSIONS`, `MCP_TOOLS` настоящие, по п.1.2;
- функции бросают `Error('not implemented')`;
- в файле строка `CONTRACT-STUB`.

`scripts/aoi_mcp.mjs`, `package.json`, `VERIFIER_GUIDE.md` tester не создаёт и не меняет.

## 5. Доказательства (builder)
- Красный прогон полного `npm test` на коммите тестов через evidence.
- Гейты на последнем коммите с кодом: `npm test`, `npm run typecheck`, `npm run build`.
- Мутации по DoD п.4 для `src/analysis/mcpServer.ts` и `scripts/aoi_mcp.mjs`.
- `verify_task` без `--solo` → TASK DONE.

## 6. Проверка верификатора (не делает агент)
Эталон верификатора по этому ТЗ уже проверен официальным клиентом MCP (`@modelcontextprotocol/sdk` 1.32.2):
- подключение;
- `tools/list`;
- `list_sessions` на настоящей папке сессий;
- `audit_session` на настоящей `.db`;
- отказ на `out`;
- `-32602` на неизвестный инструмент.

После builder тот же клиент проверяет код агента.
