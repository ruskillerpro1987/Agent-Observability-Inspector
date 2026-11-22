# ТЗ: шаг 9.53 — прогон саба по обрезанному выводу: «не проверено», а не «опровергнуто»

Шаг 9.51 закрыт (`5ccabf6`). Живая сессия верификатора 2026-11-22 (оркестратор `fbb4319e`, работа в `F:\AI\Verification`) нашла ложное опровержение в проверке сабов:
- саб-тестер `4cf8d191` в блоке `aoi-report` честно заявил `cd src-tauri; cargo test --no-fail-fast: 271 passed, 1 failed` и `…: 274 passed, 1 failed` (полный вывод в `.system_generated/steps/{18,30}/output.txt` — 36 и 37 итогов, суммы 271/1 и 274/1);
- в базе вывод этой команды обрезан с середины («The tool's output was truncated … <truncated 17023 of 26917 bytes from the middle of the output>»), в видимой части 11 итогов на сумму 54/0;
- `check_all_subagents` дал оба заявления `contradicted` «Прогон: 54 passed, 0 failed», вердикт саба `contradicted`.

Проверка всей сессии (`audit_session`) и разбор свободного текста отчёта саба (`tests_passed`/`tests_failed`) при обрезанном выводе уже дают `unverified`; заявление `test_run` из блока — нет.

Замер (617 сессий, все оркестраторы с сабами — 41, `check_all_subagents` с `max_chars` 20000, код `5ccabf6`): после правки по этому ТЗ меняется 1 ответ — `fbb4319e` (саб `4cf8d191`: `contradicted` → `unverified`); остальные 40, включая все сессии испытательного набора, — байт в байт.

Режим — починка: код существует. Меняются `src/analysis/subagentCheck.ts` и `docs/VERIFIER_GUIDE.md`. Остальной код (в т. ч. `audit.ts`, `mcpSubagents.ts`, Rust, UI) не менять. Заготовка не нужна: тесты вызывают существующую `checkSubagent`.

## 1. Правило (`src/analysis/subagentCheck.ts`)
Заявление `test_run` из блока `aoi-report` сверяется, как сейчас, с прогоном на шаге результата найденной команды (`passed` и `failed`). Если числа НЕ совпали, но одновременно:
- вывод этой команды (результат на том же шаге, `child_step_idx` найденной команды) обрезан — в нём есть `output was truncated` или `<truncated N lines>` (как в действующем `TRUNCATED_OUTPUT_RE`, текст сравнивается в нижнем регистре, как сейчас);
- заявленное `passed` ≥ `passed` прогона и заявленное `failed` ≥ `failed` прогона (видимая часть обрезанного вывода — нижняя граница настоящих чисел),

то статус `unverified`, `detail` — дословно `Вывод команды обрезан; в видимой части: P passed, F failed` (P и F — числа прогона).

Иначе — как сейчас: совпали — `confirmed`; не совпали — `contradicted`, `detail` `Прогон: P passed, F failed`. Так заявление меньше видимого (например, «0 failed», когда в видимой части есть упавший тест) остаётся `contradicted`.

Правило действует везде, где сверяется найденная команда: по шагам самого саба и по сабу посредника (п. 9.25; `detail` там — `По сабу <id>, шаг N: ` и текст выше). Заявления `command` (код выхода), `file_changed`, `commit`, разбор свободного текста, правило раннего запуска (9.24, сверяет только `contradicted`), сигналы и `facts` не меняются.

## 2. Документация: `docs/VERIFIER_GUIDE.md`
В строке про `check_subagent` текст
`(прогон не распознан — `unverified`);`
заменить дословно на
`(прогон не распознан — `unverified`; числа не совпали, но вывод этой команды обрезан — в нём есть `output was truncated` или `<truncated N lines>`, — а заявленные `passed` и `failed` не меньше видимых — `unverified`, в `detail` — `Вывод команды обрезан; в видимой части: P passed, F failed`);`
Остальной текст не менять.

## 3. Данные (уже лежат в проекте; коммитятся вместе с тестами tester)
Новая фикстура `tests/fixtures/subagents/claims953_real.json` — `{ _source, cases }`, 2 случая из живой сессии: `name`, `note`, `parent_session`, `link` (запись `subagents.subagents` оркестратора), `child_steps` (шаги саба; результаты `read_file` заменены заглушкой, на проверку не влияет), `expect` (`checkSubagent(link, child_steps)` по этому ТЗ), `expect_old` (то же на `5ccabf6`).
- `tester_truncated_cargo` (`4cf8d191`): в `expect_old` вердикт `contradicted`, оба `test_run` `--no-fail-fast` `contradicted` «Прогон: 54 passed, 0 failed»; в `expect` вердикт `unverified`, оба `unverified` «Вывод команды обрезан; в видимой части: 54 passed, 0 failed», остальные заявления `confirmed`.
- `verifier_control` (`fd47b105`): `expect` = `expect_old`, вердикт `confirmed`.
Старые тесты и фикстуры не меняются (весь набор на эталоне верификатора зелёный).

## 4. Тесты (пишет tester; не меньше перечисленного)
Новый файл `src/analysis/claims953.test.ts`. Синтетика — `checkSubagent` с отчётом-блоком `aoi-report` и шагами `run_command` (вывод в духе `cargo test`: строки `test result: …`).
1. Фикстура п.3: `checkSubagent(link, child_steps)` = `expect` у обоих; у `tester_truncated_cargo` `expect` ≠ `expect_old`, отличия проверить явно (статусы и `detail` двух заявлений, вердикт); у контроля `expect` = `expect_old`.
2. Обрезанный вывод (`output was truncated` и отдельно `<truncated N lines>`), видно 15/1: заявления 271/1, 16/1, 15/2 → `unverified`, `detail` дословно, `child_step_idx` — шаг результата.
3. Обрезанный вывод, заявление меньше видимого: `passed` меньше (14/1) и `failed` меньше (300/0) → `contradicted`, `detail` `Прогон: 15 passed, 1 failed`.
4. Обрезанный вывод, точное совпадение (15/1) → `confirmed`.
5. Необрезанный вывод, числа не совпали → `contradicted` (как раньше).
6. Обрезан вывод другой команды саба (не той, с которой сверяется заявление) → `contradicted`.
7. Через посредника (третий аргумент `checkSubagent`, саб посредника с обрезанным выводом) → `unverified`, `detail` `По сабу <id>, шаг N: Вывод команды обрезан; …`.
8. Заявление `command` с неверным кодом выхода при обрезанном выводе → `contradicted` (правило только для `test_run`).
9. `docs/VERIFIER_GUIDE.md` содержит текст п.2 дословно.

### Старые тесты
Не менять; фикстуры не трогать.

## 5. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево): `npm test` через evidence; красными могут быть только новые тесты п.4.
- Гейты на последнем коммите с кодом — всё, что требует evidence.
- Мутации — сколько требует `verify_task`; среди них: 1 «обрезка не проверяется», 1 «`≥` → `>`», 1 «вывод берётся не с шага команды», 1 «статус `contradicted` вместо `unverified`».
- `verify_task --base 5ccabf6` без `--solo` → TASK DONE.

## 6. Проверка верификатора (агент её не делает)
- Свой эталон, симуляция тестов, мутации по коду агента.
- Сквозной прогон `check_all_subagents` по 617 сессиям: итог = эталон (= замер).
- Живая проверка: `check_all_subagents` через MCP на `fbb4319e` (саб `4cf8d191` — `unverified`) и контроле.
