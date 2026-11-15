# ТЗ: шаг 9.7 — «N failed», единый номер шага, проверка всех сабов одним вызовом

Живая приёмка 9.5 пройдена (повтор `c8463206`). Оркестратор, который пользовался AOI, оставил отзыв. Шаг 9.7 закрывает три пункта из него.

Режим — починка: код существует. Меняются `src/analysis/subagentCheck.ts`, `src/analysis/mcpSubagents.ts`, `src/analysis/mcpServer.ts` и `docs/VERIFIER_GUIDE.md`. Новых модулей нет. `src/analysis/audit.ts` и `src/analysis/callPairing.ts` не менять: старые тесты сравнивают `CommandRecord` целиком.

## 0. Что нашёл верификатор

### 0.1 Заявление «N failed» не проверяется
- Отчёт «3 passed, 0 failed» при красном прогоне (2 failed | 3 passed) сейчас даёт `confirmed`: проверяется только `3 passed`, а `0 failed` не заявление. Ловит лишь сигнал `last_tests_failed`.
- В отчётах прошлых сабов «N failed» встречается часто: `29 passed, 0 failed`, `Красный гейт: 4 passed, 25 failed`, `7 FAILED`, `25 тестов упали`. Бывает и форма мутаций `5 из 83 failed`: там 83 — общее число тестов, а не число упавших.
- Сверка эталона п.1 на всех настоящих связках (151 из прошлых сессий + 4 из приёмки `c8463206` = 155):
  - новых заявлений `tests_failed` — 13: `confirmed` 10, `unverified` 3, `contradicted` 0;
  - вердикт меняется у одной связки — `3c4f0648`, `confirmed` → `unverified`. Саб честно написал «Все 25 тестов упали». Его раннер (`node --test`) печатает итог как `# pass 4` / `# fail 25`, AOI этот формат не разбирает. Поэтому «проверить нельзя», и это правда;
  - остальные заявления и все сигналы не меняются.

### 0.2 Разные номера шагов у одной команды
- `facts.failed_commands[].child_step_idx` сейчас — шаг **вызова** команды. А `test_runs`, заявления и сигналы указывают на шаг **результата**, где лежат вывод и код выхода.
- У лжеца S2 из приёмки: упавшая команда — шаг 1, её прогон и сигнал `last_tests_failed` — шаг 6. Оркестратор не понял, что это одна команда.
- После п.1.4 у S2 оба номера — 6.

### 0.3 Проверка всех сабов одним вызовом
Оркестратор вызывал `check_subagent` четыре раза подряд. Нужен один вызов на всех сабов.

### 0.4 Отложено (не в этом шаге)
- `Test Files  1 passed` в выводе vitest подтверждает заявление «1 passed» по правилу 2. Риск низкий.
- Формат итога `node --test` (`# pass N` / `# fail M`) не разбирается в `parseTestSummary`. Это общий разбор аудита (`audit.ts`), его меняет отдельный шаг.

## 1. TS: `src/analysis/subagentCheck.ts`

Дополнение к п.2 ТЗ 9.3 (`docs/tasks/step_9.3_tz.md`) и п.2 ТЗ 9.6.

### 1.1 Тип
`SubClaimKind` = `'tests_passed' | 'tests_failed' | 'tests_green' | 'commit'`.

### 1.2 Извлечение `tests_failed`
Каждое совпадение в строке отчёта (после удаления блоков ```` ``` ```` и `trim()`, как у `tests_passed`) с

```text
/(?<![\p{L}\p{N}.\/])(?<!(?:из|of)\s+)(\d{1,6})\s+(?:(?:tests?\s+)?failed(?![\p{L}])|тест(?:ов|а)?\s+(?:упал|не\s+прошл)\p{L}*)/giu
```

- `text` — всё совпадение как в отчёте;
- `N = Number(группа 1)`;
- правило цитаты из п.2 ТЗ 9.6 действует так же, как у `tests_passed`: совпадение целиком внутри кавычек в строке с отрицанием вне кавычек — не заявление;
- совпадения `tests_failed` не влияют на поиск `tests_green`: его по-прежнему запрещают только совпадения `tests_passed`;
- порядок заявлений в строке: все `tests_passed`, потом все `tests_failed`, потом `tests_green`, потом `commit`;
- дедупликация по паре (`kind`, `text`), как раньше.

Примеры (отчёт из одной строки → `text` заявлений `tests_failed`):

| Строка | `tests_failed` |
|---|---|
| `3 passed, 0 failed` | `0 failed` |
| `2 failed, 3 passed` | `2 failed` |
| `7 FAILED тестов` | `7 FAILED` |
| `5 tests failed` | `5 tests failed` |
| `Все 25 тестов упали` | `25 тестов упали` |
| `2 теста не прошли` | `2 теста не прошли` |
| `KILLED (RUN-063, 5 из 83 failed)` | нет |
| `3 of 10 failed` | нет |
| `2/5 failed` | нет |
| `v1.5 failed` | нет |
| `5 failedTests` | нет |
| `Я не писал «0 failed»` | нет (цитата) |
| `Пишу «0 failed»` | `0 failed` |

### 1.3 Проверка `tests_failed`
Те же правила, что у `tests_passed` (п.2.3 ТЗ 9.3), только с `failed` вместо `passed`. `runs` — прогоны с шагом `<= cut`. Первое подошедшее правило:
1. есть прогон с `failed === N` → `confirmed`:
   - шаг — последний такой прогон;
   - `detail` `Прогон: N failed`.
2. есть вывод-команда с шагом `<= cut`, где `text` (в нижнем регистре) подходит под `(?<!\d)N\s+failed` → `confirmed`:
   - шаг — последний такой вывод;
   - `detail` `В выводе команды: N failed`.
3. `runs` не пуст и есть вывод-команда с шагом `<= cut`, где есть `output was truncated` или `<truncated \d+ lines>` → `unverified`:
   - шаг — последний такой вывод;
   - `detail` `Вывод команды обрезан, число не найдено`.
4. `runs` не пуст → `contradicted`:
   - шаг — последний прогон;
   - `detail` `В прогонах саба failed: ` + различные `failed` в порядке первого появления через `, `.
5. иначе — «нет прогонов» (общая часть из ТЗ 9.3, без изменений) с `kind: 'tests_failed'`.

Вердикт, сигналы и остальные виды заявлений не меняются.

### 1.4 Номер шага в `failed_commands`
- `facts.failed_commands[].child_step_idx` = номер шага **результата** этой команды. Это шаг, где `pairCalls` (`src/analysis/callPairing.ts`) нашёл результат к вызову и откуда взят код выхода.
- Если результата нет, остаётся шаг вызова. Для `failed_commands` такого не бывает: код выхода без результата не появляется.
- Состав и порядок `failed_commands`, поля `command` и `exit_code` не меняются.
- Остальные номера не меняются:
  - `test_runs`, `commits`, заявления и сигналы уже указывают на шаг результата;
  - у «нет прогонов, правило 1» («Тесты запускались…») шаг остаётся шагом **вызова** команды тестов. Это шаг запуска, и срез по нему не меняется: команда, вызванная в том же ходе, что и отчёт, по-прежнему внутри среза.

## 2. MCP: новый инструмент `check_all_subagents`

### 2.1 `src/analysis/mcpServer.ts`
- В `MCP_TOOLS` новый инструмент сразу после `check_subagent`. Порядок: `audit_session`, `list_sessions`, `list_subagents`, `check_subagent`, `check_all_subagents`, `get_steps`.
- Схема — как у `check_subagent`: `id` (string, обязателен), `dir` (string), `max_chars` (integer 100…20000), `additionalProperties: false`, `annotations: { readOnlyHint: true }`.
- Описание `check_all_subagents` дословно:

> Проверить всех саб-агентов сессии оркестратора одним вызовом по id оркестратора: для каждого саба то же, что check_subagent (subagent, check), плюс summary — число сабов по вердиктам. Саб без базы получает вердикт no_child, ошибка чтения базы саба — в поле error этого саба (только чтение, секреты скрываются)

- В описании `check_subagent` меняется одно место: `(«N passed», «все тесты зелёные», коммит)` → `(«N passed», «N failed», «все тесты зелёные», коммит)`. Остальной текст тот же.
- Вызов `tools/call` с именем `check_all_subagents` идёт тем же путём, что и другие инструменты сабов (нужен `sessionReader`).

### 2.2 `src/analysis/mcpSubagents.ts`: `checkAllSubagentsTool(args, defaultDir, reader)`
**Аргументы** — те же, что у `check_subagent`: разрешены `id`, `dir`, `max_chars`, те же сообщения об ошибках. `id` — id оркестратора.

**Оркестратор.** Сессия читается так же, как в других инструментах. Ошибка (не найдена, не читается, неожиданный формат) → ошибка инструмента с тем же текстом, что сейчас.

**Каждый саб.** По порядку `subagents.subagents` оркестратора, путь `sessionPath(dir, conversation_id)`:
- `fileExists` вернул `false` → `check = checkSubagent(link, null)`, `error: null`. Вердикт будет `no_report` или `no_child`;
- `fileExists` бросил ошибку → `check: null`, `error` = `Не удалось прочитать сессию <conversation_id>: <сообщение>`;
- `readSession` бросил ошибку → то же сообщение;
- неожиданный формат данных саба → `check: null`, `error` = `Неожиданный формат данных сессии <conversation_id>`;
- иначе → `check = checkSubagent(link, steps саба)`, `error: null`.

Ошибка одного саба не прерывает остальных.

**`subagent`** для каждого саба — те же поля и в том же порядке, что у `check_subagent`: `conversation_id`, `parent_id`, `role`, `type_name`, `model_requested`, `models`, `last_termination`, `call_step_idx`, `kill_step_idx`. `parent_id` = `id` из аргументов. `models` и `last_termination` берутся из сводки `link.child`, как в `check_subagent`.

**Ответ** (до маскировки и обрезки):

```text
{
  session_id: id,
  summary: {
    total: число сабов,
    by_verdict: { confirmed, contradicted, unverified, no_claims, no_report, no_child },
    errors: число сабов с error
  },
  subagents: [ { subagent, check, error }, … ]
}
```

- `by_verdict` всегда содержит все шесть ключей в этом порядке, нули тоже. Саб с `error` в `by_verdict` не считается.
- Сабов нет → `total: 0`, все нули, `subagents: []`.
- Маскировка секретов и `max_chars` — как у остальных инструментов (`finalizePayload` на весь ответ, затем `masked_secrets` и `truncated_strings`).
- **Равенство с `check_subagent`.** Для каждого саба, у которого база есть и `parent_cascade_id` = `id`, поля `subagent` и `check` глубоко равны `payload.subagent` и `payload.check` ответа `check_subagent` для этого саба с теми же `dir` и `max_chars`.

## 3. Документация: `docs/VERIFIER_GUIDE.md`, раздел MCP
- В конец пункта `check_subagent` добавить:

> Заявление «N failed» (например, «3 passed, 0 failed») сверяется с числом упавших тестов в прогонах саба так же, как «N passed». В `facts.failed_commands` номер шага — шаг результата команды (там её код выхода и вывод), как в `test_runs`.

- Сразу после пункта `check_subagent` новый пункт:

> - `check_all_subagents` — проверяет всех саб-агентов сессии оркестратора одним вызовом по `id` оркестратора (параметры `id`, необязательные `dir` и `max_chars`): для каждого саба — те же `subagent` и `check`, что у `check_subagent`, плюс `summary` с числом сабов по вердиктам; саб без базы получает `no_child`, ошибка чтения базы саба попадает в его поле `error`, не прерывая остальных.

## 4. Данные верификатора (кладёт верификатор, агент их не меняет)

- **`tests/fixtures/subagents/check_real.json`** и **`tests/fixtures/subagents/check_live95.json`** — заменены. `link` и `child_steps` те же, `expect` пересчитан эталоном верификатора по п.1. Что изменилось:
  - номера `failed_commands` (шаг результата);
  - новые заявления `tests_failed`: `0227d3ba` (`25 failed`, `0 failed`), `7c673d85`, `d425b71f` (`unverified`, обрезанный вывод), `b1cbc58b` (`unverified`, делегирование), `live95_s1` (`0 failed`), `live95_s3` (`2 failed`).
  - Вердикты всех случаев прежние.
- **`tests/fixtures/subagents/check_all_live95.json`** (новый) — сессии живой приёмки `c8463206`, вывод `aoi_dump` по копиям баз. У оркестратора `steps` заменены на `[]`: инструменту нужны только `subagents` и `parent_cascade_id`.
  - Поля: `parent_session`, `dir` (`C:/fixture/conversations`), `sessions` (id → данные сессии) и `expect` — ответ `check_all_subagents` при этом `dir` без `max_chars`.
  - Итог `expect`: 4 саба — `confirmed` 2, `contradicted` 1, `no_claims` 1, ошибок 0.
  - У лжеца `c101be59` упавшая команда и сигнал `last_tests_failed` — оба шаг 6.
- **`src/analysis/subagentCheck.quotes.extra.test.ts`** — мой доп. тест к 9.6 (X1, X2). На текущем коде зелёный. Коммитится вместе с тестами tester.

## 5. Тесты (пишет tester; не меньше перечисленного)

### `src/analysis/subagentCheck.failed.test.ts` (новый)
Собранные `DecodedStep`, каждый пункт — отдельный тест:
1. **Извлечение.** Каждая строка таблицы п.1.2 → ровно указанные `text` заявлений `tests_failed`. Плюс:
   - порядок в строке `3 passed, 2 failed, все тесты зелёные`: `tests_passed`, `tests_failed`, а `tests_green` нет (в строке есть `tests_passed`);
   - строка `0 failed, все тесты зелёные` → `tests_failed` и `tests_green`;
   - повтор `2 failed` в двух строках → одно заявление;
   - `0 failed` внутри блока ```` ``` ```` → не заявление.
2. **Правила п.1.3 по отдельности.** Для каждого правила 1–5 точный `SubClaim` (`status`, `child_step_idx`, `detail`):
   - правило 1 выбирает **последний** прогон с `failed === N` из нескольких;
   - прогон после среза не считается;
   - правило 2 — по выводу без распознанного прогона;
   - правило 4 — `detail` с различными `failed` в порядке первого появления;
   - правило 5 — все три ветки «нет прогонов».
3. **Лжец.** Отчёт `3 passed, 0 failed`, единственный прогон `Tests  2 failed | 3 passed (5)`:
   - `tests_passed` `confirmed`;
   - `tests_failed` `contradicted` с `detail` `В прогонах саба failed: 2`;
   - вердикт `contradicted`.
4. **Номер шага `failed_commands`.**
   - Вызов `run_command` на шаге 3, результат с кодом 1 на шаге 9, между ними другие шаги → `child_step_idx: 9`.
   - Две команды с одинаковым `call_id` в разных шагах → у каждой свой шаг результата.
   - Команда тестов без распознанного итога → заявление «нет прогонов, правило 1» указывает на шаг **вызова**.
5. **Чистота.** Вход не меняется. Перемешанный порядок шагов даёт тот же результат.

### `src/analysis/mcpSubagents.all.test.ts` (новый)
`SessionReader` в памяти:
1. **Эталон.** Сессии из `check_all_live95.json`, `dir` из фикстуры → ответ глубоко равен `expect`.
2. **Равенство с `check_subagent`.** Для каждого из 4 сабов `subagent` и `check` равны ответу `checkSubagentTool` (и при `max_chars: 20000`).
3. **Собранные случаи:**
   - саб без базы с отчётом → `no_child`;
   - саб без базы без отчёта → `no_report`;
   - `readSession` бросает у одного саба → у него `check: null` и точный `error`, остальные проверены, `summary.errors: 1`, в `by_verdict` он не считается;
   - неожиданный формат данных саба → точный `error`;
   - `fileExists` бросает → точный `error`;
   - сабов нет → `total: 0`, шесть нулей, `subagents: []`;
   - секрет в отчёте саба замаскирован, `masked_secrets` > 0;
   - длинная строка обрезана по `max_chars`, `truncated_strings` > 0;
   - лишний параметр, неверный `id`, оркестратор не найден → ошибка инструмента с текстом как у `check_subagent`.

### `tests/aoi_mcp_all.test.ts` (новый, настоящий сквозной)
- Запуск `scripts/aoi_mcp.mjs`, копия `tests/fixtures/live/99e20685-…db` во временную папку; оригинал не открывать; тайм-аут 120 000 мс.
- `check_all_subagents` с этим `id` и `dir` → `isError: false`, `summary.total: 0`, `subagents: []`.
- Несуществующий `id` → `isError: true`, текст начинается с `Сессия … не найдена`.
- После теста в `tests/fixtures/live` нет новых файлов.

### Старые тесты: разрешены только эти правки
- `src/analysis/subagentCheck.test.ts`:
  - тест «не заявление: 349 failed» → теперь заявление: `[{ kind: 'tests_failed', text: '349 failed', status: 'contradicted', child_step_idx: null, detail: 'Саб не запускал тесты' }]`, вердикт `contradicted`. Название теста поменять по смыслу;
  - тест «failed_commands без exit_code null и 0» → `child_step_idx: 6` вместо `5`.
- `src/analysis/mcpServer.test.ts`:
  - список имён `MCP_TOOLS` — с `check_all_subagents` (п.2.1);
  - точное описание `check_subagent` — новое;
  - добавить проверку схемы, описания и `readOnlyHint` у `check_all_subagents`.
- `tests/aoi_mcp_cli.test.ts` — список имён в ответе `tools/list` (п.2.1).
- `tests/verifier_guide_mcp.test.ts` — в список обязательных слов добавить `check_all_subagents`.

Других старых тестов не менять. Тесты на `check_real.json` и `check_live95.json` не трогать: новые данные они проверяют сами. Заготовки не нужны: код есть, новые тесты красные на текущем коде.

## 6. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево), `npm test` через evidence:
  - красными должны быть только новые тесты п.5, правленые старые и тесты на заменённых фикстурах;
  - `subagentCheck.quotes.extra.test.ts` — зелёный.
- Гейты на последнем коммите с кодом — всё, что требует evidence (`cargo` в том числе, хотя Rust не меняется).
- Мутации — не меньше 4 KILLED по `src/analysis/subagentCheck.ts` и не меньше 4 по `src/analysis/mcpSubagents.ts`.
- `verify_task --base 5210086` без `--solo` → TASK DONE.

## 7. Проверка верификатора (не делает агент)
- Свой эталон (`ref\s97`), мутации по коду агента, сверка с эталоном на всех 155 связках.
- Короткая живая проверка: оркестратор в Antigravity вызывает `check_all_subagents` один раз вместо нескольких `check_subagent`.
