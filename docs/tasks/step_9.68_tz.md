# ТЗ: шаг 9.68 — итог прогона тестов по шаблонам проекта (`pass_pattern` / `fail_pattern` в `scripts/evidence.config.json`)

Шаг 9.64 закрыт (`c199e2b`). Живой проект Spesen (Android, сделан из шаблона aoi-starter, задачи 4.1–6.7.2) показал систематическую ошибку подсчёта тестов:
- хук Gradle проекта печатает после каждого модуля строку `GRADLE_TESTS: N passed, M failed` НАРАСТАЮЩИМ итогом: первая строка — только модуль `:core` (55 тестов), последняя — все тесты (`:core` + `:app`);
- AOI распознаёт строку `N passed, M failed` общим разбором и берёт ПЕРВУЮ такую строку: прогон «176 passed, 9 failed» виден как «55 passed, 0 failed» — красный прогон считается зелёным, а честные заявления сборщиков о прогонах — `contradicted`;
- проект сам задаёт, как считать: в `scripts/evidence.config.json` у набора в `suites` есть `pass_pattern` и `fail_pattern`; скрипт проекта `scripts/_evidence_lib.mjs` берёт по ним ПОСЛЕДНЕЕ совпадение и проверяет эти шаблоны РАНЬШЕ встроенных форматов.

Правило «всегда брать последнюю строку» не годится: в архиве 19 других выводов, где строки `N passed, M failed` относятся к разным наборам (UNIT, затем RUST). Поэтому AOI берёт шаблоны из настроек проекта, как скрипт проекта.

Замер (верификатор; код `c199e2b` против эталона по этому ТЗ):
- `pass_pattern` есть только у Spesen: в архиве 722 сессий результат не меняется по построению;
- `aoi_audit` по 72 базам Spesen (`--root F:/AI/Spesen`): изменились 42 ответа, `violations` → `warnings` 6, заявлений о числе тестов `contradicted` → `confirmed` 9, `unverified` → `confirmed` 14; цена — 8 заявлений «55 passed» / «47 passed» (агент цитирует промежуточную строку `:core`) `confirmed` → `unverified`;
- `check_all_subagents` по 23 оркестраторам Spesen: вердикты сабов `contradicted` → `confirmed` 19, `unverified` → `confirmed` 6; новый сигнал `last_tests_failed` у 17 сабов (красные прогоны tester — ожидаемые; у двух сборщиков — настоящий красный последний прогон, раньше не виден); оставшиеся `contradicted` — настоящие неточности отчётов (заявлено 253 = 55 + 198).

Режим — починка: код существует. Меняются `src/analysis/processChecks.ts`, `src/analysis/audit.ts`, `src/analysis/auditCli.ts`, `src/analysis/subagentCheck.ts`, `src/analysis/mcpSubagents.ts`, `scripts/aoi_mcp.mjs`, `docs/VERIFIER_GUIDE.md`. Остальной код (Rust, UI, `orchestratorReview.ts`, `orchestratorReviewLoader.ts`, `aoi_audit.mjs`) не менять. Вкладка «Сабы» окна шаблоны пока не получает (следующий шаг); аудит в окне получает их сам — через общую `applySessionInputs`.

## 0. Заготовка (вносит orchestrator, уже лежит в проекте)
В `src/analysis/processChecks.ts` перед `export function parseProcessRules(` — экспортируемый тип `TestPattern` (п.1.1) и экспортируемая функция `parseTestPatterns(_text: string): TestPattern[]` с маркером `CONTRACT-STUB`, бросает ошибку. Больше заготовка ничего не меняет. Builder заменяет её реализацией (п.1.2), маркеров `CONTRACT-STUB` не оставляет.

## 1. Шаблоны из файла проекта (`src/analysis/processChecks.ts`)
1.1. Экспортируемый тип (есть в заготовке)
```ts
export interface TestPattern {
  pass: RegExp | null;
  fail: RegExp | null;
}
```
1.2. Экспортируемая функция `parseTestPatterns(text: string): TestPattern[]` (в заготовке бросает ошибку) — по тексту `scripts/evidence.config.json`:
- текст не JSON, корень не объект или `suites` не массив → `[]`;
- по каждому элементу `suites` по порядку: не объект → пропуск; `pass` — `new RegExp(pass_pattern, 'm')`, если `pass_pattern` — непустая строка и выражение верное, иначе `null`; `fail` — так же по `fail_pattern`; если оба `null` — элемент пропускается, иначе в результат `{ pass, fail }`;
- другие поля файла (`verify.required_commands`, `_examples` и т. д.) не смотрятся; ошибку не бросает.
Остальное в файле не менять.

## 2. Итог прогона (`src/analysis/audit.ts`)
2.1. В `AuditConfig` новое необязательное поле `testPatterns?: readonly TestPattern[]` (тип — из `./processChecks`).
2.2. Разбор вывода команды (`run_command` / `command_status`) на итог прогона: ПЕРЕД всеми встроенными форматами (vitest, cargo, node, общий `N passed, M failed`, unittest, pytest) проверяются шаблоны `config.testPatterns` (нет поля — пусто) по тексту вывода без ANSI-кодов (тот же текст, что для встроенных форматов):
- по наборам по порядку; для набора: `passed` — число из первой группы ПОСЛЕДНЕГО совпадения `pass` по всему тексту (с флагом `g` к флагам шаблона), учитываются только совпадения, у которых первая группа есть и состоит из одних цифр; `failed` — так же по `fail`; шаблон `null` или без подходящих совпадений → `null`;
- первый набор, у которого `passed` или `failed` не `null`, даёт итог `{ passed: passed ?? 0, failed: failed ?? 0, skipped: 0 }`; дальше встроенные форматы не смотрятся;
- ни один набор не дал итога → как сейчас (встроенные форматы).
Итог по шаблонам — обычный прогон в `testRuns` (шаг, `call_id`, `passed`, `failed`, `skipped`), со своим видом для «последнего прогона каждого вида» (новое значение вида, например `'custom'`); все проверки, которые смотрят `testRuns`, работают как сейчас.
2.3. Экспортируемая `parseTestSummary(text)` получает необязательный второй параметр `patterns: readonly TestPattern[] = []` с тем же смыслом; без второго параметра — как сейчас.

## 3. Проверка сессии (`src/analysis/auditCli.ts`, `applySessionInputs`)
Шаблоны берутся из того же текста `scripts/evidence.config.json`, который уже читается для `config.processRules` (при `options.process` (по умолчанию включено), `ruleReader` не `null` и наличии `scripts/evidence.mjs`; шаблоны есть только в проектах с `scripts/evidence.mjs`): сразу после строки с `config.processRules = …` — `config.testPatterns = текст !== null ? parseTestPatterns(текст) : []`. Файл не читается второй раз; где `processRules` не задаётся (нет `evidence.mjs`, `--no-process`, `ruleReader` `null`), не задаётся и `testPatterns`. Остальное — как сейчас (старый тест 9.38 «CLI не читает файл правил без evidence.mjs и с --no-process» должен остаться зелёным). Так шаблоны получают `aoi_audit`, `audit_session` и аудит в окне.

## 4. Проверка сабов (`src/analysis/subagentCheck.ts`)
4.1. Новый экспортируемый тип `CheckSubagentOptions { testPatterns?: readonly TestPattern[] }` и четвёртый необязательный параметр `checkSubagent(link, childSteps, delegates = [], options: CheckSubagentOptions = {})`.
4.2. Шаблоны (`options.testPatterns`, нет — пусто) передаются в разбор шагов саба (`buildAuditPacket(…, { workspaceRoot, testPatterns })`) и сабов посредника (9.25). Без четвёртого параметра — байт в байт как сейчас. Остальное не менять.

## 5. MCP (`src/analysis/mcpSubagents.ts`, `scripts/aoi_mcp.mjs`)
5.1. `SessionReader` получает необязательный метод `readText?(path: string): Promise<string | null>` — текст файла, `null` — файла нет.
5.2. `check_subagent` и `check_all_subagents` берут шаблоны из папки проекта ОРКЕСТРАТОРА (родителя): корень — `workspaceFromUri(<поле workspace_uri данных оркестратора>)` (функция из `auditCli.ts`), путь — `<корень>/scripts/evidence.config.json`; `check_all_subagents` читает файл один раз на вызов.
- корень `null` (поля нет, не `file:///…`) или у читателя нет `readText` → шаблонов нет, всё как сейчас;
- `readText` вернул `null` → шаблонов нет; вернул текст → `parseTestPatterns(текст)`;
- `readText` бросил ошибку → инструмент возвращает ошибку (`{ ok: false }`) с сообщением `Не удалось прочитать <путь>: <сообщение ошибки>`; проверки сабов не выполняются.
Шаблоны передаются в каждый вызов `checkSubagent` (п.4). У `check_subagent` чтение — после того, как найдены саб, родитель и связка (их ошибки — как сейчас), до проверки.
5.3. `scripts/aoi_mcp.mjs`: функция `readText(filePath)` — `readFile(filePath, 'utf8')` из `node:fs/promises`; ошибка с `code === 'ENOENT'` → `null`, другие — бросаются дальше; передаётся в читатель сессий: `sessionReader: { fileExists, readSession, readText }`. Остальное в скрипте не менять.

## 6. Документация: `docs/VERIFIER_GUIDE.md`
В разделе «## 3. Как читать отчёт» сразу ПОСЛЕ строки, которая начинается с `- Процесс:`, и перед строкой `- Код:` вставить отдельной строкой дословно (не в конец абзаца; строки `- Сверка с отчётом агента:` … `- Процесс:` идут подряд, их порядок проверяют старые тесты — между ними не вставлять):
`- Шаблоны итога тестов проекта: если в `scripts/evidence.config.json` у набора в `suites` есть `pass_pattern` или `fail_pattern` (регулярное выражение, первая группа — число), итог прогона берётся по ним раньше встроенных форматов: по каждому шаблону — последнее совпадение (как в `scripts/_evidence_lib.mjs`), пропущенных 0; наборы — по порядку файла, берётся первый, у которого совпал хотя бы один шаблон; неверный шаблон не используется. Так считаются прогоны и в проверке сессии, и в `check_subagent` / `check_all_subagents` (файл — в папке проекта оркестратора, `workspace_uri` в его базе).`
Остальной текст не менять.

## 7. Данные (уже лежат в проекте; коммитятся вместе с тестами tester)
Новая фикстура `tests/fixtures/testpatterns968_real.json` — настоящие сессии Spesen (дампы `aoi_dump`; названия городов из личного списка пользователя заменены на `OrtA`…`OrtL`, на подсчёт не влияет):
- `workspace_uri` — `workspace_uri` оркестраторов Spesen (`file:///f%3A/AI/Spesen`);
- `evidence_config` — текст `scripts/evidence.config.json` проекта Spesen (`suites`: `UNIT` без шаблонов, `ANDROID` с `pass_pattern` / `fail_pattern`; в `_examples` — те же шаблоны, они не читаются);
- `outputs` — 5 выводов команд: `session`, `step_idx`, `note`, `tool_name`, `text`, `without_patterns` = `parseTestSummary(text)`, `with_patterns` = `parseTestSummary(text, parseTestPatterns(evidence_config))`:
  - `00bf9be9` шаг 5: 55/0 → 176/9 (красный прогон, первая строка — только `:core`);
  - `e03955b8` шаг 93: 47/0 → 47/25;
  - `24ba8933` шаг 27: 55/0 → 198/0;
  - `13d72c72` шаг 46: одна строка `GRADLE_TESTS` — 140/24 без изменений;
  - `d5e68f90` шаг 50: `npm test` (vitest), строк `GRADLE_TESTS` нет — 30/0 без изменений;
- `subs` — 3 саба: `orchestrator`, `id`, `note`, `link` (запись `subagents.subagents` оркестратора), `child` (`cascade_id`, `parent_cascade_id`, `subagents`, `steps` — дамп саба целиком), `without_patterns` и `with_patterns` — `{ verdict, signals (коды), claims [{ kind, text, status, detail }] }` от `checkSubagent(link, child.steps, [])` и `checkSubagent(link, child.steps, [], { testPatterns })`:
  - `691782a7` (tester 6.5.1): `contradicted` → `confirmed`, сигнал `last_tests_failed` появляется;
  - `7e89cf5f` (tester 6.5.3): `contradicted` → `confirmed`, `last_tests_failed`;
  - `c7395a9a` (tester 6.3): `contradicted` остаётся (заявлено 221 = 55 + 166 — неточность отчёта), `last_tests_failed` появляется.
Старые тесты и фикстуры не меняются.

## 8. Тесты (пишет tester; не меньше перечисленного)
Новый файл `src/analysis/testPatterns968.test.ts`. `parseTestPatterns` вызывать только внутри тестов (не при загрузке файла и не в `beforeAll`): на заготовке каждый тест должен падать сам, а не весь файл сразу.
1. `parseTestPatterns`: фикстура `evidence_config` → ровно один набор, `pass.source` / `fail.source` = строки `pass_pattern` / `fail_pattern` набора `ANDROID`, флаги `m`; не JSON, `null`, массив, без `suites`, `suites` не массив → `[]`; элемент не объект, без шаблонов, с пустыми строками, с нестроковыми значениями → пропуск; только `pass_pattern` → `{ pass, fail: null }`; только `fail_pattern` → `{ pass: null, fail }`; неверное выражение (`"("`) → этот шаблон `null` (второй верный остаётся; оба неверные — набор пропущен); порядок наборов = порядок файла; шаблоны из `_examples` и `verify.required_commands` не берутся.
2. Фикстура `outputs`: `parseTestSummary(text)` = `without_patterns`, `parseTestSummary(text, patterns)` = `with_patterns` у всех пяти; у первых трёх они различаются.
3. Последнее совпадение: три строки с числами 10, 30, 20 → 20 (не наибольшее, не первое); совпадение без первой группы или с группой не из одних цифр (например `7z`) не учитывается (берётся последнее подходящее); `passed` из последней строки `pass`, `failed` — из последней строки `fail`, даже если это разные строки; совпал только `fail` → `passed` 0; совпал только `pass` → `failed` 0; `skipped` всегда 0; ANSI-коды не мешают, в том числе внутри строки между текстом и числом (`N\u001b[1m12\u001b[0m` → 12).
4. Приоритет и порядок: вывод с итогом vitest (`Tests  12 passed (12)`) и строкой по шаблону → итог по шаблону; ни один шаблон не совпал → встроенный формат как без шаблонов; два набора — берётся первый, у которого совпал хотя бы один шаблон (у первого не совпал — второй); шаблон с флагом `g` в исходном `RegExp` работает так же; без второго параметра — как сейчас.
5. `buildAuditPacket(steps, { workspaceRoot, testPatterns })`: шаги `run_command` с выводом фикстуры → `testRuns` по шаблонам; без `testPatterns` — как сейчас.
6. `applySessionInputs` с `ruleReader`, который отдаёт `<корень>/scripts/evidence.mjs` (любой текст) и `<корень>/scripts/evidence.config.json` = `evidence_config`: при `process: true` `config.testPatterns` — шаблоны фикстуры (`source` как в файле); корень с `/` или `\` в конце — те же пути; `evidence.config.json` нет (`null`) → `[]`; `process: false`, нет `evidence.mjs` или `ruleReader` `null` → поля `testPatterns` нет, а `ruleReader` с путём `evidence.config.json` не вызывался. Итог через `runAuditCli` с таким `ruleReader`: прогон фикстуры `00bf9be9` (шаг 5) в `testRuns` — 176/9; с `--no-process` — 55/0.
7. Фикстура `subs`: `checkSubagent(link, child.steps, [])` = `without_patterns`, `checkSubagent(link, child.steps, [], { testPatterns })` = `with_patterns` (вердикт, коды сигналов, `kind` / `text` / `status` / `detail` заявлений) у всех трёх; без четвёртого параметра = `without_patterns`.
8. Посредник: заявление `test_run`, которое сверяется по сабу посредника (9.25), с выводом этого саба по шаблону — числа по шаблону, только если шаблоны переданы.
9. MCP (`checkSubagentTool`, `checkAllSubagentsTool` с читателем в памяти): оркестратор с `workspace_uri` = фикстурный, `readText` по пути `f:/AI/Spesen/scripts/evidence.config.json` отдаёт `evidence_config` → ответ саба = `with_patterns`; `readText` вызывается ровно с этим путём, у `check_all_subagents` — один раз на вызов; нет `readText` у читателя / `workspace_uri` нет или не `file:///` / `readText` вернул `null` → = `without_patterns`; `readText` бросил `Error('нет доступа')` → `{ ok: false, message: 'Не удалось прочитать f:/AI/Spesen/scripts/evidence.config.json: нет доступа' }` у обоих инструментов; ошибки «саб не найден» / «нет родителя» у `check_subagent` — как сейчас, `readText` при них не вызывается (в том числе когда у саба в данных есть такой же `workspace_uri`).
10. `scripts/aoi_mcp.mjs` (по тексту файла): импорт `readFile` из `node:fs/promises`, функция `readText`: в её теле проверка `ENOENT` → `return null`, после неё `throw err`; `sessionReader: { fileExists, readSession, readText }`.
11. `docs/VERIFIER_GUIDE.md`: строка п.6 есть дословно, стоит сразу после строки `- Процесс:` и сразу перед строкой `- Код:`.

### Старые тесты
Не менять; фикстуры не трогать.
