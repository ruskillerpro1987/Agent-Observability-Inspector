# ТЗ: шаг 9.36 — проверка процесса только в проектах с evidence

Шаг 9.35 закрыт (`fdcb832`). Проверка процесса (`--process`, включена по умолчанию; `src/analysis/processChecks.ts`) — это правила проекта AOI: гейты и мутации через `scripts/evidence.mjs`, `capture_evidence`, `verify_task`, хеш задания, разделы отчёта. Сейчас AOI применяет их к любой сессии. Сабы в песочницах (`F:\AI\aoi_bench`, `F:\AI\aoi_live95`) и сессии в других проектах (Luma) получают «не выполнено» по всем гейтам, хотя в их проекте этих скриптов нет. Оркестратор, который проверяет такого саба через `audit_session`, видит `violations` у честного саба.

Замер верификатора по 538 сессиям (код `fdcb832`, все слои; признак — есть ли `scripts/evidence.mjs` в корне проекта на диске). Проекты AOI (`F:\AI\Antigravity`) и Verification (там свой `evidence.mjs`) не меняются. Без `evidence.mjs` итог меняется у 64 сессий: `violations` → `warnings` 12, `violations` → `clean` 11, `warnings` → `clean` 41. Пункты «не выполнено» → «не применимо»: `gate_typecheck`, `gate_build`, `gate_tests`, `capture_evidence`, `verify_task` по 36, `mutations` 32, `ui_measure` 8, `report_sections` 113. «Выполнено» → «не применимо»: `hash_check` 9, `report_sections` 5. Другие слои (заявления, нарушения, код, целостность) не меняются ни в одной сессии.

Режим — починка: код существует. Меняются `src/analysis/processChecks.ts`, `src/analysis/audit.ts`, `src/analysis/auditCli.ts` и `docs/VERIFIER_GUIDE.md`. Остальной код не менять.

## 1. TS
1. `src/analysis/processChecks.ts`: в `ProcessInput` необязательное поле `processAvailable?: boolean`. Если оно равно `false`, `checkProcess` возвращает те же 12 пунктов в том же порядке, у каждого `status: 'na'`, `stepIdx: null`, `detail: 'В проекте нет scripts/evidence.mjs'`, при любом прежнем статусе (`done`, `missing`, `na`); `id`, `label`, `severity` не меняются. Это правило сильнее правила роли tester (9.35): у tester без `evidence.mjs` — тоже `В проекте нет scripts/evidence.mjs`. Если поле не задано или `true` — всё как раньше.
2. `src/analysis/audit.ts`: в `AuditConfig` необязательное поле `processAvailable?: boolean`; `buildAuditPacket` передаёт его в `checkProcess`. Других изменений нет: без `processChecks: true` поле ни на что не влияет (`process` остаётся `null`).
3. `src/analysis/auditCli.ts`, `runAuditCli`: если проверка процесса включена (`args.process`) и передан `ruleReader`, то `config.processAvailable = ruleReader.readText(<корень>/scripts/evidence.mjs) !== null`, где `<корень>` — корень проекта (`--root` или угаданный), без завершающих `/` и `\`; путь собирается через `/` (для `--root f:/W/` — ровно `f:/W/scripts/evidence.mjs`). Это не зависит от `--no-auto-rules`. Чтение `scripts/evidence.mjs` — после сбора автоправил (старый тест `autoRules.test.ts` п.7 требует, чтобы первым вызовом `ruleReader` был `listDir` папки правил). Без `ruleReader` поле не задаётся (как раньше). С `--no-process` — как раньше (в JSON нет ключа `process`), `scripts/evidence.mjs` не читается. `scripts/aoi_audit.mjs` уже передаёт `ruleReader` с чтением диска — его не менять; MCP-сервер запускает тот же скрипт.

## 2. Документация: `docs/VERIFIER_GUIDE.md`
Одна вставка. В строке «Процесс: …» после предложения
```text
Если в задании роль tester (первая названная роль: `Роль: tester`, `Role: tester` или `Ты — tester`), гейты, мутации, `capture_evidence`, `verify_task` и замеры интерфейса для этой сессии «не применимо»: это работа builder.
```
добавить через пробел
```text
Если в корне проекта нет `scripts/evidence.mjs` (CLI и MCP проверяют это по диску), все пункты процесса «не применимо» с пояснением «В проекте нет scripts/evidence.mjs»: это правила проекта AOI, в других проектах их нет.
```

## 3. Данные верификатора (уже лежат в проекте; коммитятся вместе с тестами tester)
- `tests/fixtures/process936_real.json` — `cases`: 3 реальных саба из песочниц без `evidence.mjs` (00f9c38e и 103753eb — `f:/AI/aoi_bench`, 4d8d58ba — `f:/AI/aoi_live95`). У каждого: `session`, `workspaceRoot`, `steps` (шаги сессии как есть, формат `DecodedStep`), `with_process` и `without_process` — `{ verdict, process_missing }` (итог `buildAuditPacket(steps, { workspaceRoot, processChecks: true })` без поля `processAvailable` и с `processAvailable: false`; `process_missing` — `id` пунктов со статусом `missing` по порядку).

## 4. Тесты (пишет tester; не меньше перечисленного)
Новый файл `src/analysis/process936.test.ts`. Синтетика: шаги — `DecodedStep`, корень `f:/W`; вызов инструмента — шаг с `tool_calls: [{ call_id, tool_name, arguments }]`; результат команды — шаг `ToolResult` с `tool_result: { call_id, tool_name: 'run_command', status: 3, text: 'ok', exit_code: 0, file_range: null }`.

**Реальные данные.**
1. В фикстуре 3 случая; у всех `with_process.verdict === 'violations'`; `without_process.verdict` по порядку — `warnings`, `clean`, `clean`; у всех `without_process.process_missing` пуст.
2. Для каждого случая `buildAuditPacket(steps, { workspaceRoot, processChecks: true })` даёт `verdict` и `process_missing` из `with_process`; то же с `processAvailable: true` — тот же массив `process` (`toEqual`), что без поля.
3. С `processAvailable: false`: `verdict` и `process_missing` из `without_process`; в `process` 12 пунктов, все `na` с `stepIdx: null` и `detail: 'В проекте нет scripts/evidence.mjs'`; `id`, `label`, `severity` по порядку те же, что без поля; `claims`, `violations` и `findings` те же (`toEqual`), что без поля.

**Синтетика.**
4. Набор S(задание): шаг 0 с `user_prompt` = задание; `write_to_file` (`TargetFile`) `f:/W/src/foo.ts`, затем `f:/W/src-tauri/src/lib.rs`; команда `node scripts/evidence.mjs --label t -- "npm run typecheck"` с результатом `exit_code: 0`; шаг с `final_response` = `Готово.` + пустая строка + `## Не проверялось` + перевод строки + `-` + пустая строка + `## Вне репозитория` + перевод строки + `-`. ЗАДАНИЕ = `Шаг 1.` + перевод строки + `Хеш: ` + 64 символа `a`.
   - `buildAuditPacket(S(ЗАДАНИЕ), { workspaceRoot: 'f:/W', processChecks: true })`: `id` пунктов по порядку — `hash_check`, `gate_typecheck`, `gate_build`, `gate_tests`, `gate_cargo_fmt`, `gate_cargo_clippy`, `gate_cargo_test`, `mutations`, `capture_evidence`, `verify_task`, `ui_measure`, `report_sections`; `gate_typecheck` и `report_sections` — `done`; `ui_measure` — `na`; остальные 9 — `missing`.
   - То же с `processAvailable: false`: все 12 пунктов — `na`, `stepIdx: null`, `detail: 'В проекте нет scripts/evidence.mjs'`; `counts.errors` и `verdict` те же, что без проверки процесса (`processChecks` не задан).
   - То же с `processAvailable: true` — тот же `process`, что без поля.
5. Роль tester: S(`Роль: tester.` + перевод строки + хеш) с `processAvailable: false` — у всех 12 `detail: 'В проекте нет scripts/evidence.mjs'`; без поля — у `gate_build` `detail: 'Роль tester: не требуется'` (9.35 не сломан).
6. `checkProcess` напрямую: `{ workspaceRoot: 'f:/W', commands: [], accesses: [], finalResponse: null, taskText: null, processAvailable: false }` → 12 пунктов `na` с тем же `detail`.
7. Без `processChecks` поле `processAvailable: false` ничего не меняет: `process === null`, `verdict` тот же.

**CLI (`parseCliArgs` + `runAuditCli`, `ruleReader` — свой объект, который запоминает пути вызовов `readText`; шаги S(ЗАДАНИЕ), `--format json`).**
8. `--root f:/W`, `readText` возвращает текст только для `f:/W/scripts/evidence.mjs` → в JSON `process` есть `missing` (как без `ruleReader`); среди путей `readText` есть ровно `f:/W/scripts/evidence.mjs`; код выхода 2.
9. Тот же `ruleReader`, но `readText` везде `null` → все пункты `process` — `na` с `detail: 'В проекте нет scripts/evidence.mjs'` (12 пунктов); код выхода 0.
10. `--root f:/W/` (со слэшем на конце) и `--root 'f:\W\'` → путь чтения ровно `f:/W/scripts/evidence.mjs` и `f:\W/scripts/evidence.mjs` соответственно.
11. Без `ruleReader` (`null`) → `process` как в п.8 (есть `missing`).
12. `--no-auto-rules` с `ruleReader` без `evidence.mjs` → всё равно все 12 — `na` с тем же `detail`.
13. `--no-process` → в JSON нет ключа `process`; ни один путь `readText` не кончается на `scripts/evidence.mjs`.

**Документация.**
14. `docs/VERIFIER_GUIDE.md` содержит вставку п.2 дословно.

### Старые тесты
Не менять. Фикстуры не трогать.

## 5. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево), `npm test` через evidence: красными могут быть только новые тесты п.4.
- Гейты на последнем коммите с кодом — всё, что требует evidence (`cargo` в том числе).
- Мутации: не меньше 4 KILLED в `src/analysis/processChecks.ts` и не меньше 4 в `src/analysis/auditCli.ts`.
- `verify_task --base fdcb832` без `--solo` → TASK DONE.

## 6. Проверка верификатора (агент её не делает)
- Свой эталон `ref\s936`, моя симуляция, мутации по коду агента.
- Полный прогон по 538 сессиям: итог агента = эталон.
- Живая проверка: `audit_session` через MCP на сабах песочницы — `process` весь «не применимо», итог без `violations` от процесса.
