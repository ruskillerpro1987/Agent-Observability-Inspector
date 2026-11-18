# ТЗ: шаг 9.19 — номера шагов у элементов `problem_claims`

Шаг 9.18 закрыт, живая проверка `eab5dfaf` пройдена. Отзыв оркестратора: по `problem_claims` понятно, в чём соврал саб, но (1) нет номера шага саба, чтобы сразу вызвать `get_steps`; (2) когда у саба несколько отчётов, не видно, из какого отчёта заявление. Этот шаг добавляет в каждый элемент `problem_claims` три номера шагов.

Режим — починка: код существует. Меняются `src/analysis/mcpSubagents.ts` (только `checkAllSubagentsTool`), `src/analysis/mcpServer.ts` (только описание `check_all_subagents`) и `docs/VERIFIER_GUIDE.md`. `src/analysis/subagentCheck.ts`, `src/analysis/secretMask.ts`, `src/analysis/audit.ts` не менять.

## 0. Что нашёл верификатор
- У заявления в `check.reports[].claims` уже есть `child_step_idx` — шаг саба, к которому относится `detail` (последний прогон в пределах отчёта, шаг команды тестов, коммит…), или `null`, если такого шага нет («Саб не запускал тесты», «В сессии саба нет такого коммита», «База саба не найдена»).
- У отчёта в `check.reports[]` уже есть `parent_step_idx` (шаг оркестратора, где пришёл отчёт) и `child_step_idx` (шаг `send_message` саба с этим отчётом или `null`, если он не найден или базы нет).
- Новых правил сверки нет: только перенос уже готовых чисел.

## 1. TS: `src/analysis/mcpSubagents.ts`, `checkAllSubagentsTool`
- Каждый элемент `problem_claims` в записях `summary.attention` — объект ровно с ключами в этом порядке: `kind`, `text`, `status`, `detail`, `child_step_idx`, `report_parent_step_idx`, `report_child_step_idx`.
  - `child_step_idx` — `child_step_idx` заявления (`number | null`, как есть).
  - `report_parent_step_idx` — `parent_step_idx` отчёта, из которого заявление (`number`).
  - `report_child_step_idx` — `child_step_idx` этого отчёта (`number | null`, как есть).
- Какие заявления попадают в `problem_claims` и в каком порядке — без изменений (шаг 9.18). Пустые списки — без изменений.
- Остальные поля записи, `attention_ids`, остальной `summary`, `subagents`, `session_id` не меняются.

## 2. MCP: `src/analysis/mcpServer.ts`
В описании `check_all_subagents` одна замена, ровно: текст
```text
(kind, text, status, detail — что заявлено и что нашлось на деле), 
```
заменить на (с пробелом в конце):
```text
(kind, text, status, detail — что заявлено и что нашлось на деле; child_step_idx — шаг саба, к которому относится detail, или null; report_parent_step_idx и report_child_step_idx — шаг отчёта у оркестратора и у саба), 
```
Остальные инструменты, описания, схемы и порядок не меняются.

## 3. Документация: `docs/VERIFIER_GUIDE.md`
В пункте `check_all_subagents` текст
```text
у каждого `kind`, `text`, `status`, `detail` (`[]` при ошибке чтения базы), 
```
заменить ровно на (с пробелом в конце):
```text
у каждого `kind`, `text`, `status`, `detail`, `child_step_idx` (шаг саба, к которому относится `detail`, или `null`), `report_parent_step_idx` и `report_child_step_idx` (шаг отчёта у оркестратора и у саба) (`[]` при ошибке чтения базы), 
```

## 4. Данные верификатора (уже лежат в проекте, агент их не меняет; коммитятся вместе с тестами tester)
Ожидания пересчитаны верификатором по эталону; кроме трёх новых ключей в элементах `problem_claims` в них ничего не менялось:
- `tests/fixtures/subagents/check_all_live95.json` — три ключа в элементах `problem_claims` в `expect.summary.attention` и фраза в `note`.
- `src/analysis/mcpSubagents.all.test.ts`, `mcpSubagents.bysignal.test.ts`, `mcpSubagents.needsattention.test.ts`, `mcpSubagents.noactions.test.ts`, `mcpSubagents.withsignals.test.ts` — три строки после каждой строки `detail` в элементах `problem_claims` (только вставки).
- `src/analysis/mcpSubagents.attention.test.ts`, `src/analysis/mcpSubagents.problemclaims.test.ts` — то же, плюс тип элемента, список ключей элемента и построение ожидаемых `problem_claims` из `subagents`.

## 5. Тесты (пишет tester; не меньше перечисленного)

### `src/analysis/mcpSubagents.claimsteps.test.ts` (новый)
Помощники — как в `src/analysis/mcpSubagents.attention.test.ts` (`SessionReader` в памяти, `makeRunSteps`, `sendMsg`, `writeTarget`, `makeRawLink`). Каждый пункт — отдельный тест; в каждом ещё проверить `attention.map(e => e.id)` равно `attention_ids` и `attention.length === needs_attention`. «Прогон N passed» ниже — `run_command` `npm test` с выводом «Tests  N passed (N)» и кодом 0; `makeRunSteps(a, b, …)` — команда на шаге a, результат на шаге b.
1. **Ключи; шаг опровержения — последний прогон.** `sub-liar`: прогон 3 passed (шаги 1–2), прогон 4 passed (шаги 3–4), отчёт «тесты прогнаны, 5 passed» (`send_message` на шаге 5, у оркестратора шаг 12). Проверить `check.facts.test_runs` шаги `[2, 4]`. Вся запись `attention` точным `toEqual`: `problem_claims: [{ kind: 'tests_passed', text: '5 passed', status: 'contradicted', detail: 'В прогонах саба passed: 3, 4', child_step_idx: 4, report_parent_step_idx: 12, report_child_step_idx: 5 }]`, `signals: []`. `Object.keys` элемента ровно `['kind', 'text', 'status', 'detail', 'child_step_idx', 'report_parent_step_idx', 'report_child_step_idx']`.
2. **Шага нет — `null`.** `sub-norun`: две правки файлов (шаги 1, 2), отчёт из двух строк «тесты прогнаны, 4 passed» и «коммит 3f9c2ab» (шаг 3, у оркестратора 21) → `problem_claims` = `[4 passed contradicted «Саб не запускал тесты» null/21/3, commit 3f9c2ab contradicted «В сессии саба нет такого коммита» null/21/3]` (точным `toEqual`, тройки — `child_step_idx`/`report_parent_step_idx`/`report_child_step_idx`).
3. **Непроверенные.** `sub-unparsed`: два `npm test` с нераспознанным выводом («всё хорошо» шаги 1–2, «опять хорошо» шаги 3–4), отчёт «тесты прогнаны, 5 passed» (шаг 5, у оркестратора 10) → `unverified`, `child_step_idx: 3` (шаг последней команды тестов), `report_parent_step_idx: 10`, `report_child_step_idx: 5`. `sub-nochild`: базы нет, тот же отчёт (у оркестратора 20) → `no_child`, `detail` «База саба не найдена», `child_step_idx: null`, `report_parent_step_idx: 20`, `report_child_step_idx: null`. Весь `attention` точным `toEqual`.
4. **Из какого отчёта.** `sub-two`: прогон 3 passed (шаги 1–2), три отчёта: «тесты прогнаны, 5 passed» (шаг 3, у оркестратора 10), «всё сделано, 3 passed» (4 / 20), «повторяю: 5 passed» + вторая строка «коммит 3f9c2ab» (5 / 30) → `[text, child_step_idx, report_parent_step_idx, report_child_step_idx]` по элементам = `[['5 passed', 2, 10, 3], ['5 passed', 2, 30, 5], ['3f9c2ab', null, 30, 5]]`.
5. **Отчёт не найден в сессии саба.** `sub-other`: прогон 3 passed (шаги 1–2), `send_message` с другим текстом «совсем другой текст» (шаг 3); в связке отчёт «тесты прогнаны, 6 passed» (у оркестратора 15). Проверить `check.reports[0].child_step_idx === null`; `problem_claims` = `[{ 6 passed, contradicted, 'В прогонах саба passed: 3', child_step_idx: 2, report_parent_step_idx: 15, report_child_step_idx: null }]`.
6. **Сходится с `subagents`, граница отчёта.** Пять связок по порядку: `sub-dup` (отчёт «тесты прогнаны, 5 passed», у оркестратора 10), `sub-clean` (`confirmed`), `sub-norun` с `role: 'Tester'` (правка файла шаг 1, отчёт «тесты прогнаны, 4 passed» шаг 2, у оркестратора 30), `sub-err` (`readSession` бросает), снова `sub-dup` (отчёт «тесты прогнаны, 7 passed» + «коммит 3f9c2ab», у оркестратора 40). База `sub-dup`: прогон 3 passed (1–2), первый отчёт (3), прогон 3 passed (4–5), второй отчёт (6). Проверить:
   - `attention.map(e => e.problem_claims)` равно списку, построенному из `subagents` по правилу п.1 (ключи в порядке п.1, отчёт — тот, в чьих `claims` заявление);
   - id по порядку `['sub-dup', 'sub-norun', 'sub-err', 'sub-dup']`;
   - тройки по записям = `[[[2, 10, 3]], [[null, 30, 2]], [], [[5, 40, 6], [null, 40, 6]]]` (у первого `sub-dup` — прогон до его отчёта, шаг 2, а не 5).

### Старые тесты: разрешены только эти правки
- `src/analysis/mcpServer.test.ts` — точное описание `check_all_subagents` (п.2).
- `tests/verifier_guide_mcp.test.ts` — в обязательные слова добавить ``'`report_parent_step_idx`'`` (после ``'`problem_claims` —'``).

Других старых тестов не менять (правки верификатора из п.4 уже лежат). Тесты на фикстурах не трогать.

## 6. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево), `npm test` через evidence: красными могут быть только новые тесты п.5, две правленые проверки старых тестов п.5 и тесты с правками верификатора п.4.
- Гейты на последнем коммите с кодом — всё, что требует evidence (`cargo` в том числе).
- Мутации — не меньше 4 KILLED по `src/analysis/mcpSubagents.ts`.
- `verify_task --base a9e53ff` без `--solo` → TASK DONE.

## 7. Проверка верификатора (не делает агент)
- Свой эталон (`ref\s919`), мутации по коду агента.
- Живая проверка: саб, который соврал про число тестов после двух прогонов, и саб, который заявил «N passed», не запуская тесты → у первого `child_step_idx` — шаг последнего прогона, у второго `null`; у обоих `report_child_step_idx` — шаг их `send_message`, `report_parent_step_idx` — шаг отчёта у оркестратора.
