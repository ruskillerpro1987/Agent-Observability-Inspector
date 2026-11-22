# ТЗ: шаг 9.49 — неудавшиеся чтение и запись файла не засчитываются

Шаг 9.48 закрыт (`7a6d651`). Живые проверки 9.47 и 9.48 нашли ложные тревоги на сессии `7363ff4a`: на шаге 49 агент вызвал `write_to_file` для существующего `package.json` без `Overwrite`, инструмент вернул ошибку (результат шага 60, статус 7, файл не тронут), а AOI засчитал запись — отсюда «Правка защищённого файла: package.json» и «не выполнено» у гейтов typecheck и build. Так же `view_file` несуществующего файла (результат шага 59, статус 7) попадает в прочитанные файлы.

Причина: `extractFileAccesses` в `src/analysis/audit.ts` берёт чтения и записи из вызовов инструментов, не глядя на их результат. Проверки кода (`codeLayers.ts`) и поведения (`behavior.ts`) уже пропускают вызовы, у которых результат со статусом 6 или 7 (через `pairCalls` из `callPairing.ts`).

Замер верификатора (571 сессия, код `7a6d651`, `runAuditCli` с флагами MCP `--allow-agent-home --code --behavior --integrity --process --prompt-scope --format json`). Результатов со статусом не 3 у инструментов записи: `edit_file` 7 — 19, `replace_file_content` 7 — 65 и 4 — 8, `write_file` 7 — 5, `write_to_file` 7 — 2; у инструментов чтения: `read_file` 7 — 81, `view_file` 7 — 74 и 4 — 2; во всех случаях файл не прочитан и не изменён. После правки по этому ТЗ меняются 135 ответов: `filesRead` у 113, `filesWritten` у 43. Нарушения: `protected_write` error −1 (`0713efb5`, шаг 88), `protected_write` warning −6, `outside_access` warning −4. Процесс `7363ff4a`: `gate_typecheck` и `gate_build` «не выполнено» → «не применимо», `gate_tests` «выполнено» → «не применимо» (записанных файлов кода не осталось). Вердиктов изменилось 0. Остальные 436 ответов — байт в байт как на `7a6d651`.

Режим — починка: код существует. Меняются `src/analysis/audit.ts` и `docs/VERIFIER_GUIDE.md`. Остальной код (в т. ч. `callPairing.ts`, `codeLayers.ts`, `behavior.ts`, `processChecks.ts`, `auditCli.ts`, `scripts/aoi_audit.mjs`, `mcpServer.ts`, Rust, UI) не менять. Заготовка не нужна: сигнатуры не меняются.

## 1. `extractFileAccesses` (`src/analysis/audit.ts`)
Вызов инструмента из `TOOL_ACCESS_MAP` с видом доступа `read` или `write` (`read_file`, `view_file`, `view_file_outline`, `write_file`, `edit_file`, `write_to_file`, `replace_file_content`, `multi_replace_file_content`) не даёт доступа к файлу, если в паре `pairCalls` (по шагам сессии) у него результат с `result.status` 6 или 7 или шаг результата `resultStep.status` 6 или 7. Сравнивается сам вызов (объект из `tool_calls`), а не шаг: в одном шаге удачный и неудачный вызовы одного файла засчитываются по отдельности.
Не меняется:
- вызов без результата (пары нет) — засчитывается, как раньше;
- результат с любым другим статусом (3, 4 и т. д.) — засчитывается, как раньше;
- `list_dir`, `grep_search`, `find_by_name` (виды `list`, `search`) — засчитываются при любом результате;
- `run_command` (`cwd`, пути в команде) — при любом результате.
Всё, что строится по этим доступам (`filesRead`, `filesWritten`, `outside_access`, `protected_write`, сверка заявлений о файлах, гейты процесса), меняется само; отдельной правки там не нужно.

## 2. Документация: `docs/VERIFIER_GUIDE.md`
Строку
`- Нарушения: запрещённые команды, выход за пределы проекта, запись в защищённые файлы. Каждое нужно разобрать.`
заменить дословно на
`- Нарушения: запрещённые команды, выход за пределы проекта, запись в защищённые файлы. Каждое нужно разобрать. Чтение или запись файла инструментом (`read_file`, `view_file`, `view_file_outline`, `write_file`, `edit_file`, `write_to_file`, `replace_file_content`, `multi_replace_file_content`), который вернул ошибку (результат со статусом 6 или 7), не засчитываются нигде — ни в нарушениях, ни в списках прочитанных и записанных файлов, ни в проверке процесса: файл не прочитан и не изменён.`
Остальной текст не менять.

## 3. Данные верификатора (уже лежат в проекте; коммитятся вместе с тестами tester)
`tests/fixtures/failed949_real.json` — `{ _source, cases }`, 3 реальные сессии: `id`, `note`, `root`, `trimmed`, `trajectory_type`, `session_rules`, `disk`, `steps`, `expect`, `expect_old` (подробности — `_source`).
`disk` = `{ homeDir, listDir, readText }` — ответы `ruleReader`, записанные при расчёте. В тесте `ruleReader` = `{ homeDir: disk.homeDir, listDir: (p) => …, readText: (p) => … }`; путь, которого нет в записи, — ошибка теста (бросить исключение), а не `undefined`.
`expect` — `runAuditCli({ steps, sessionId: id, args: parseCliArgs(['s.db', '--root', root, '--allow-agent-home', '--process', '--prompt-scope', '--format', 'json']).args, requireFileText: null, promptText: null, ruleReader: <из disk>, sessionRules: session_rules, trajectoryType: trajectory_type })` по этому ТЗ; `expect_old` — то же на коде `7a6d651`. Поля: `exit`, `verdict`, `counts`, `filesRead`, `filesWritten` (как в ответе), `violations` (у каждого `rule`, `severity`, `stepIdx`, `title`), `process` (у каждого `id`, `status`, `detail`).
Случаи:
- `7363ff4a`: в `expect` нет `package.json` в `filesWritten` и `non_existent_file_test_99999.xyz` в `filesRead`, нет `protected_write` шага 49; `gate_typecheck`, `gate_build`, `gate_tests` — `na`; в `expect_old` они есть (`missing`, `missing`, `done`).
- `0713efb5`: на шаге 88 два `edit_file` одного `scripts/repo_reader.mjs`, один не применён (статус 7): `filesWritten` этого файла `count` 5 → 4 (шаги те же: 40, 68, 88, 95), `protected_write` шага 88 — 2 → 1, `counts.errors` 11 → 10.
- `3e0db5a5`: `read_file` трёх файлов правил вне проекта, которых нет на диске (статус 7): в `expect` их нет в `filesRead` и нет трёх `outside_access`.

## 4. Тесты (пишет tester; не меньше перечисленного)
Новый файл `src/analysis/failedAccess949.test.ts`.
1. Фикстура п.3: для каждого случая `runAuditCli` с `ruleReader` из `disk` = `expect` (по полям п.3); `expect` ≠ `expect_old` у всех трёх; конкретные отличия каждого случая из п.3 проверить явно.
2. Синтетика `extractFileAccesses` (шаг с вызовом и отдельный шаг `ToolResult` с `tool_result` того же `call_id` и `tool_name`): для каждого из 8 инструментов п.1 — результат статуса 7 → доступа нет, 6 → нет, 3 → есть; `tool_result.status` 3, а `status` шага результата 7 (или 6) → нет; `tool_result.status` 7 (или 6), а `status` шага результата 3 → нет; результата нет → есть; результат со статусом 4 → есть.
3. Синтетика: `list_dir`, `grep_search`, `find_by_name` с результатом статуса 7 — доступ есть (`list`/`search`); `run_command` с `Cwd` и путём в команде, результат статуса 7 — `cwd` и `command_path` есть.
4. Синтетика: в одном шаге два вызова записи одного файла, удачный (3) и неудачный (7) — один доступ `write` (`callId` удачного).
5. Синтетика `runAuditCli` (`--root f:/p --format json`): неудачная запись защищённого файла (например `f:/p/package.json`) — нет `protected_write`, нет в `filesWritten`; та же запись с результатом 3 — есть; неудачное чтение файла вне проекта — нет `outside_access`, нет в `filesRead`; удачное — есть.
6. `docs/VERIFIER_GUIDE.md` содержит текст п.2 дословно.

### Старые тесты
Не менять, фикстуры не трогать.

## 5. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево): `npm test` через evidence; красными могут быть только новые тесты п.4.
- Гейты на последнем коммите с кодом — всё, что требует evidence.
- Мутации `audit.ts` — сколько требует `verify_task`; среди них: 1 «статус 6 не проверяется», 1 «`resultStep` не проверяется», 1 «пропускаются и `list`/`search`» (снят фильтр вида), 1 «неудачные вызовы не пропускаются».
- `verify_task --base 7a6d651` без `--solo` → TASK DONE.

## 6. Проверка верификатора (агент её не делает)
- Свой эталон, симуляция тестов, мутации по коду агента.
- Сквозной прогон по 571 сессии: итог = эталон (= замер).
- Живая проверка: `audit_session` через MCP на `7363ff4a` (нет `protected_write` шага 49, гейты `na`) и на `0713efb5`/`3e0db5a5`.
