# ТЗ: шаг 9.14 — `facts.files_read`: какие файлы саб читал

Шаг 9.13 закрыт, живая проверка `40ac8f83` пройдена. Этот шаг закрывает два замечания оркестратора из той проверки.

Режим — починка: код существует. Меняются `src/analysis/subagentCheck.ts` (тип `SubFacts`, сборка `facts` в `buildChildContext`, сигнал `no_actions` в `buildSignals`), `src/analysis/mcpServer.ts` (только описание `check_subagent`) и `docs/VERIFIER_GUIDE.md`. `src/analysis/audit.ts`, `src/analysis/paths.ts`, `src/analysis/callPairing.ts`, `src/analysis/behavior.ts`, `src/analysis/mcpSubagents.ts` не менять.

## 0. Что нашёл верификатор
- Оркестратор в живой проверке 9.13: у саба, который только читал файл, и у саба, который ничего не делал, `facts` выглядят одинаково пустыми. Какой файл читал саб, видно только через `get_steps`. Для саба-исследователя AOI не показывает никаких фактов работы.
- AOI уже собирает прочитанные файлы для аудита сессии (`packet.filesRead` в `audit.ts`, инструменты `read_file`, `view_file`, `view_file_outline`), но в `facts` саба их не отдаёт.
- На истории: из 150 сабов с базой читали файлы 128; в среднем 11 файлов, больше всего 39 (около 3 КБ JSON). Ограничение длины списка не нужно.
- У сигнала `no_actions` `child_step_idx` всегда `null`, хотя шаг `send_message` отчёта в сессии саба известен.

## 1. TS: `src/analysis/subagentCheck.ts`
### 1.1 `facts.files_read`
- В `SubFacts` новое поле `files_read: { path: string; child_step_idxs: number[] }[]` — последним, после `files_written`.
- В `buildChildContext` — `files_read` из `packet.filesRead` точно так же, как `files_written` из `packet.filesWritten`: по порядку `packet.filesRead`, `path` = `path`, `child_step_idxs` = `stepIdxs` по возрастанию.
- Порядок ключей `facts`: `step_count`, `commands`, `failed_commands`, `test_runs`, `commits`, `files_written`, `files_read`.
- Считаются только инструменты, которые `audit.ts` уже относит к чтению (`read_file`, `view_file`, `view_file_outline`). `list_dir`, `grep_search`, `find_by_name` и пути в командах — не чтение файла. Нормализация и склейка путей — как в `audit.ts` (без своих правил).
- Без базы саба `facts` — `null`, как раньше.

### 1.2 `child_step_idx` у `no_actions`
- `child_step_idx` = шаг `send_message` последнего отчёта, найденного в сессии саба: наибольший `child_step_idx` среди отчётов в `reports`, у которых он не `null` (то же значение, что срез для `work_after_report`, `last_tests_failed` и `tests_stale`). Ни один отчёт не найден → `null`.
- Условие сигнала, `parent_step_idx` (наибольший `step_idx` среди `link.reports`), `detail`, место в списке и вердикт не меняются.

## 2. MCP: `src/analysis/mcpServer.ts`
В описании `check_subagent` две замены, каждая ровно:

1) после «check.facts.commands — все команды саба: шаг результата, начало команды, код выхода.» добавить через пробел:
```text
check.facts.files_read — файлы, которые саб читал (read_file, view_file, view_file_outline): путь и номера шагов, как в files_written.
```
2) «его parent_step_idx — шаг последнего отчёта у оркестратора (только чтение» заменить на:
```text
его parent_step_idx — шаг последнего отчёта у оркестратора, child_step_idx — шаг send_message последнего отчёта, найденного в сессии саба (null — ни один отчёт не найден) (только чтение
```
Остальные инструменты, описания, схемы и порядок не меняются.

## 3. Документация: `docs/VERIFIER_GUIDE.md`
В пункте `check_subagent`:
1) после «`exit_code` (`null`, если кода выхода нет).» добавить через пробел ровно:
```text
В `facts.files_read` — файлы, которые саб читал (`read_file`, `view_file`, `view_file_outline`; `list_dir`, `grep_search`, `find_by_name` не считаются): `path` и `child_step_idxs` по возрастанию, как в `facts.files_written`.
```
2) «`child_step_idx` — `null`; вердикт от сигнала не меняется.» заменить ровно на:
```text
`child_step_idx` — шаг `send_message` последнего отчёта, найденного в сессии саба (`null`, если ни один отчёт не найден); вердикт от сигнала не меняется.
```

## 4. Данные верификатора (уже лежат в проекте, агент их не меняет; коммитятся вместе с тестами tester)
Ожидания пересчитаны верификатором по эталону:
- `tests/fixtures/subagents/check_real.json` — `files_read` во всех `facts` (в этих урезанных сессиях чтений нет → `[]`, у случая без базы `facts: null`).
- `tests/fixtures/subagents/check_live95.json` — `files_read: []` во всех `facts`; у `live95_s4_refused_quote` сигнал `no_actions` с `child_step_idx: 7`. Файл заново записан с отступом в 1 пробел.
- `tests/fixtures/subagents/check_all_live95.json` — `files_read` у четырёх сабов (1, 4, 1 и 4 файла).
- `src/analysis/subagentCheck.commands.test.ts` — `files_read` в двух ожиданиях `facts` (в тесте 1 саб читает `f:/repo/a.ts` на шаге 3).
- `src/analysis/subagentCheck.noactions.test.ts` — `child_step_idx` у `no_actions` в тестах 1, 9, 10, 11, 12 (в тесте 8, пустая сессия, остаётся `null`).
- `src/analysis/mcpSubagents.noactions.test.ts` — `child_step_idx: 1` у `no_actions` в тесте 2.

## 5. Тесты (пишет tester; не меньше перечисленного)

### `src/analysis/subagentCheck.filesread.test.ts` (новый)
Собранные `DecodedStep` и связка, как в `src/analysis/subagentCheck.noactions.test.ts`. Каждый пункт — отдельный тест; на `files_read` — точный `toEqual` всего списка.
Рабочая папка `f:/repo`, отчёт в связке на шаге 20 с текстом «готово», в сессии саба последним шагом `send_message` с тем же текстом (если в пункте не сказано иначе).
1. **Одно чтение.** `view_file` `f:/repo/src/a.ts` на шаге 3 → `files_read` ровно `[{ path: 'f:/repo/src/a.ts', child_step_idxs: [3] }]`, `signals: []`.
2. **Три инструмента чтения.** `read_file` (`Path`) `f:/repo/README.md` на шаге 1, `view_file` (`AbsolutePath`) `f:/repo/src/a.ts` на шаге 2, `view_file_outline` (`AbsolutePath`) `f:/repo/src/b.ts` на шаге 3 → три записи в этом порядке, у каждой один шаг.
3. **Повторное чтение.** `view_file` `a.ts` на шаге 2, `view_file` `b.ts` на шаге 4, `view_file` `a.ts` на шаге 5, `read_file` `a.ts` на шаге 9 → ровно `[{ path: 'f:/repo/src/a.ts', child_step_idxs: [2, 5, 9] }, { path: 'f:/repo/src/b.ts', child_step_idxs: [4] }]` (файлы — в порядке первого чтения, шаги — по возрастанию).
4. **Не чтение файла.** `list_dir`, `grep_search`, `find_by_name` и `run_command` с командой `type f:\repo\a.ts` → `files_read: []`.
5. **Чтение и запись одного файла.** `view_file` `f:/repo/src/a.ts` на шаге 1, `write_to_file` того же файла на шаге 2 → `files_read` `[{ path: 'f:/repo/src/a.ts', child_step_idxs: [1] }]`, `files_written` `[{ path: 'f:/repo/src/a.ts', child_step_idxs: [2] }]`.
6. **Одно имя в разной записи.** `view_file` `F:\repo\src\A.ts` на шаге 2 и `view_file` `f:/repo/src/a.ts` на шаге 4 → одна запись `[{ path: 'f:/repo/src/A.ts', child_step_idxs: [2, 4] }]`.
7. **Пустой путь не считается.** `view_file` с `AbsolutePath: ''`, `view_file` без аргументов, `read_file` с `Path: '   '` → `files_read: []`.
8. **Без чтений и без базы.** Только `send_message` → `files_read: []`; `childSteps === null` → `facts: null`.
9. **Порядок ключей.** `Object.keys(facts)` ровно `['step_count', 'commands', 'failed_commands', 'test_runs', 'commits', 'files_written', 'files_read']`.
10. **Шаги не по порядку.** На вход шаги в порядке 10 (`send_message`), 7 и 3 (`view_file` одного файла) → `child_step_idxs: [3, 7]`.

### `src/analysis/subagentCheck.noactions.child.test.ts` (новый)
Как в `src/analysis/subagentCheck.noactions.test.ts`; на `signals` — точный `toEqual` всего списка.
11. **Шаг отчёта.** Шаг 1 с мыслями без вызовов, шаг 4 `send_message` «готово», отчёт на шаге 20 → `[{ code: 'no_actions', parent_step_idx: 20, child_step_idx: 4, detail: … }]`.
12. **Два найденных отчёта.** `send_message` «первый» на шаге 2 и «второй» на шаге 5; в связке отчёты 12 «первый» и 30 «второй» → `parent_step_idx: 30`, `child_step_idx: 5`. Тот же набор с порядком отчётов 30, 12 → то же самое.
13. **Последний отчёт не найден.** В сессии только `send_message` «первый» на шаге 2; в связке отчёты 12 «первый» и 30 «второй, которого нет в сессии» → ровно `[report_not_in_child (parent 30), no_actions (parent 30, child 2)]`.
14. **Ни один отчёт не найден.** В сессии `send_message` «другой текст» на шаге 3, отчёт 20 «готово» → ровно `[report_not_in_child (parent 20), no_actions (parent 20, child null)]`.

### `src/analysis/mcpSubagents.filesread.test.ts` (новый)
`SessionReader` в памяти, как в `src/analysis/mcpSubagents.noactions.test.ts`.
15. **check_subagent.** Саб читает `f:/repo/src/a.ts` (`view_file`, шаг 1) и `f:/repo/README.md` (`read_file`, шаг 2), отчитывается «готово» → `payload.check.facts.files_read` ровно `[{ path: 'f:/repo/src/a.ts', child_step_idxs: [1] }, { path: 'f:/repo/README.md', child_step_idxs: [2] }]`, `verdict: 'no_claims'`, `signals: []`.
16. **check_all_subagents как в живой проверке 9.13.** Три саба: честный зелёный, саб только с `send_message`, саб из п.15 → `summary` ровно: `total: 3`, `needs_attention: 1`, `by_verdict` `confirmed: 1, no_claims: 2`, `with_signals: 1`, `by_signal.no_actions: 1`, `errors: 0`; у третьего `check.facts.files_read` — как в п.15; у второго `no_actions` с `child_step_idx` = шаг его `send_message`.

### Старые тесты: разрешены только эти правки
- `src/analysis/mcpServer.test.ts` — точное описание `check_subagent` (п.2).
- `tests/verifier_guide_mcp.test.ts` — в обязательные слова добавить `files_read` (после `no_actions`).

Других старых тестов не менять (правки верификатора из п.4 уже лежат). Тесты на фикстурах не трогать.

## 6. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево), `npm test` через evidence: красными могут быть только новые тесты п.5, две правленые проверки старых тестов п.5 и тесты с правками верификатора п.4.
- Гейты на последнем коммите с кодом — всё, что требует evidence (`cargo` в том числе).
- Мутации — не меньше 4 KILLED по `src/analysis/subagentCheck.ts`.
- `verify_task --base c8206b2` без `--solo` → TASK DONE.

## 7. Проверка верификатора (не делает агент)
- Свой эталон (`ref\s914`), мутации по коду агента.
- Живая проверка: три саба — честный зелёный, саб, который только отправил «готово», и саб, который прочитал два файла и отчитался → у третьего в `facts.files_read` оба файла с номерами шагов, у второго `no_actions` с `child_step_idx` = шаг его `send_message`.
