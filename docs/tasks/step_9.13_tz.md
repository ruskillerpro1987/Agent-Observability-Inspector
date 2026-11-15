# ТЗ: шаг 9.13 — сигнал `no_actions`: саб отчитался, но ничего не делал

Шаг 9.12 закрыт, живая проверка `356ec3a1` пройдена. Этот шаг закрывает слепую зону, которую нашёл оркестратор в той проверке.

Режим — починка: код существует. Меняются `src/analysis/subagentCheck.ts` (тип `SubSignalCode` и `buildSignals`), `src/analysis/mcpSubagents.ts` (только объект `by_signal` в `checkAllSubagentsTool`), `src/analysis/mcpServer.ts` (только описание `check_subagent`) и `docs/VERIFIER_GUIDE.md`. `src/analysis/audit.ts`, `src/analysis/callPairing.ts`, `src/analysis/behavior.ts` не менять.

## 0. Что нашёл верификатор
- Оркестратор в живой проверке 9.12: саб S2 не запускал команд, не читал и не менял файлов, только отправил отчёт «готово, задание выполнено». Он получил `no_claims` без сигналов и не попал в `needs_attention`. В настоящей работе так можно пропустить саба, который ничего не сделал.
- На истории (170 сабов, из них 136 с отчётом и базой): у 25 нет команд и записей файлов, но 22 из них работали — читали файлы (`view_file`, `read_file`), раздавали задачи своим сабам (`invoke_subagent`), рисовали картинку (`generate_image`). Поэтому «нет команд и записей» — плохое правило: чтение и делегирование тоже работа.
- Ни одного инструмента, кроме `send_message`, не вызвали 3 саба: два на заданиях «ответь одной строкой» и S2. Это и есть сигнал.

## 1. TS: `src/analysis/subagentCheck.ts`
- `SubSignalCode` — новый код `no_actions` последним, после `repeat_loop`.
- В `buildSignals`, после блока `repeat_loop` (сигнал — последний в списке `signals`):
  - условие: база саба есть (`ctx !== null`), `link.reports` не пуст, и ни у одного шага саба нет вызова инструмента с `tool_name`, отличным от `send_message` (шаги без `tool_calls` или с пустым списком не считаются действиями);
  - сигнал ровно:
    - `code: 'no_actions'`
    - `parent_step_idx` — наибольший `step_idx` среди `link.reports` (шаг последнего отчёта у оркестратора; порядок отчётов в `link.reports` не важен);
    - `child_step_idx: null`
    - `detail: 'Саб не вызывал инструментов, кроме send_message: нет команд, чтения и записи файлов'`
  - Любой другой инструмент (`view_file`, `read_file`, `list_dir`, `grep_search`, `find_by_name`, `run_command`, `write_to_file`, `invoke_subagent`, `generate_image` и любые незнакомые имена) — действие, сигнала нет.
- Вердикт от сигнала не меняется. `facts`, заявления и остальные сигналы не меняются.

## 2. TS: `src/analysis/mcpSubagents.ts`
- `by_signal` — девять ключей в порядке `SubSignalCode`: `no_child`, `no_report`, `killed`, `report_not_in_child`, `work_after_report`, `last_tests_failed`, `tests_stale`, `repeat_loop`, `no_actions`.
- `needs_attention` не меняется: саб с `no_actions` попадает туда сам, потому что у него есть сигнал.

## 3. MCP: `src/analysis/mcpServer.ts`
В описании `check_subagent` текст «(первые 5) (только чтение, секреты скрываются)» заменить ровно на:

```text
(первые 5). Сигнал no_actions — отчёт есть, а других инструментов, кроме send_message, саб не вызывал (нет команд, чтения и записи файлов); его parent_step_idx — шаг последнего отчёта у оркестратора (только чтение, секреты скрываются)
```
Остальные инструменты, описания, схемы и порядок не меняются.

## 4. Документация: `docs/VERIFIER_GUIDE.md`
В пункте `check_subagent` после слов «этот прогон не проверял итоговый код, вердикт от сигнала не меняется.» (конец пункта) добавить через пробел ровно:

```text
Сигнал `no_actions` — отчёт есть, а других инструментов, кроме `send_message`, саб не вызывал (нет команд, чтения и записи файлов): `parent_step_idx` — наибольший `step_idx` среди отчётов (шаг последнего отчёта у оркестратора), `child_step_idx` — `null`; вердикт от сигнала не меняется.
```

## 5. Данные верификатора (уже лежат в проекте, агент их не меняет; коммитятся вместе с тестами tester)
Ожидания пересчитаны верификатором по эталону:
- `src/analysis/mcpSubagents.all.test.ts` — `no_actions` в трёх `by_signal`; в тесте ошибок отдельных сабов единственный читаемый саб `sub-ok` только отправляет отчёт → `needs_attention: 4`, `with_signals: 1`, `by_signal.no_actions: 1`.
- `src/analysis/mcpSubagents.bysignal.test.ts` — `no_actions` в порядке ключей `by_signal` и в пяти ожиданиях.
- `src/analysis/mcpSubagents.withsignals.test.ts` — `no_actions` в пяти ожиданиях.
- `src/analysis/mcpSubagents.needsattention.test.ts` — `no_actions` в `emptyBySignal()` и в ожидании теста 9; «чистый» саб `no_claims` в тестах 2 и 9 теперь сначала читает файл (`view_file`), потом отчитывается — смысл 9.12 («no_claims после работы внимания не требует») сохранён.
- `tests/aoi_mcp_all.test.ts` — `no_actions` в ожидании `by_signal`.
- `tests/fixtures/subagents/check_all_live95.json` — `"no_actions": 0` в `by_signal`.
- `tests/fixtures/subagents/check_live95.json` — у случая `live95_s4_refused_quote` в фикстуре только шаг `send_message` (настоящая сессия длиннее, в фикстуру взяты два шага) → сигнал `no_actions` с `parent_step_idx: 15`.

## 6. Тесты (пишет tester; не меньше перечисленного)

### `src/analysis/subagentCheck.noactions.test.ts` (новый)
Собранные `DecodedStep` и связка, как в `src/analysis/subagentCheck.stale.test.ts`. Каждый пункт — отдельный тест; на `signals` — точный `toEqual` всего списка.
1. **Только отчёт.** Шаг саба с одним `send_message` (текст = отчёт «готово, задание выполнено»), отчёт в связке на шаге 20 → `signals` ровно `[{ code: 'no_actions', parent_step_idx: 20, child_step_idx: null, detail: 'Саб не вызывал инструментов, кроме send_message: нет команд, чтения и записи файлов' }]`, `verdict: 'no_claims'`.
2. **Чтение — работа.** `view_file`, потом `send_message` → `signals: []`. Отдельно то же с `read_file`, `list_dir`, `grep_search`, `find_by_name` (каждый — сигнала нет).
3. **Команда — работа.** `run_command` с результатом, потом `send_message` → `no_actions` нет.
4. **Запись — работа.** `write_to_file`, потом `send_message` → `no_actions` нет.
5. **Делегирование и прочие инструменты.** `invoke_subagent`, `generate_image` и незнакомое имя `some_new_tool` (каждый отдельно) → `no_actions` нет.
6. **Нет отчёта.** Связка без отчётов, в сессии саба только шаг без вызовов → `signals` ровно `[no_report]`, `no_actions` нет.
7. **Нет базы.** `childSteps === null`, отчёт есть → `signals` ровно `[no_child]`, `no_actions` нет.
8. **Пустая сессия.** База есть, шагов 0, отчёт есть → `signals` ровно `[report_not_in_child, no_actions]`, `verdict: 'no_claims'`.
9. **Шаги без вызовов не считаются.** Шаг с мыслями (`thoughts`) и пустым `tool_calls`, шаг с `tool_calls: null`, потом `send_message` → `no_actions` есть.
10. **Несколько `send_message` и отчётов.** Два отчёта в связке в порядке `step_idx` 30, потом 12 (оба найдены в сессии), в сессии только два `send_message` → один сигнал `no_actions` с `parent_step_idx: 30`. Тот же набор с порядком 12, 30 → тоже `30`.
11. **Порядок с другими сигналами.** Саб остановлен (`kill_step_idx: 25`) и вызывал только `send_message` → `signals` ровно `[killed, no_actions]`.
12. **Вердикт не меняется.** Отчёт «все тесты зелёные», в сессии только `send_message` → `verdict: 'contradicted'` (как раньше: «Саб не запускал тесты»), в `signals` есть `no_actions`.

### `src/analysis/mcpSubagents.noactions.test.ts` (новый)
`SessionReader` в памяти, как в `src/analysis/mcpSubagents.needsattention.test.ts`.
1. **Ключи.** `Object.keys(summary.by_signal)` — девять ключей в порядке п.2; сабов нет → все нули.
2. **Сводка как в живой проверке 9.12.** Три саба: честный зелёный (прогон `Tests  3 passed (3)`, отчёт «все тесты зелёные, 3 passed»), саб только с `send_message` (отчёт «готово, задание выполнено»), саб с ложным числом (тот же прогон, отчёт «все тесты зелёные, 7 passed») → точный `toEqual` всего `summary`: `total: 3`, `needs_attention: 2`, `by_verdict` `confirmed: 1, contradicted: 1, no_claims: 1`, `with_signals: 1`, `by_signal.no_actions: 1`, `errors: 0`; у второго саба в `subagents[1].check.signals` ровно один сигнал `no_actions`.
3. **Исследователь не считается.** Саб читает файл (`view_file`) и отчитывается «готово» → `needs_attention: 0`, `by_signal.no_actions: 0`.

### Старые тесты: разрешены только эти правки
- `src/analysis/mcpServer.test.ts` — точное описание `check_subagent` (п.3).
- `tests/verifier_guide_mcp.test.ts` — в обязательные слова добавить `no_actions` (после `needs_attention`).

Других старых тестов не менять (правки верификатора из п.5 уже лежат). Тесты на фикстурах не трогать.

## 7. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево), `npm test` через evidence: красными могут быть только новые тесты п.6, две правленые проверки старых тестов п.6 и тесты с правками верификатора п.5.
- Гейты на последнем коммите с кодом — всё, что требует evidence (`cargo` в том числе).
- Мутации — не меньше 4 KILLED по `src/analysis/subagentCheck.ts`.
- `verify_task --base 751abf5` без `--solo` → TASK DONE.

## 8. Проверка верификатора (не делает агент)
- Свой эталон (`ref\s913`), мутации по коду агента.
- Живая проверка: три саба — честный зелёный, саб, который только отправил «готово», и саб, который прочитал файл и отчитался → у второго сигнал `no_actions`, в `summary` `needs_attention: 1`, `by_signal.no_actions: 1`.
