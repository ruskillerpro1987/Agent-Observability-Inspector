# ТЗ: шаг 9.18 — `problem_claims` в записях `summary.attention`: в чём именно расхождение

Шаг 9.17 закрыт, живая проверка `6f32e208` пройдена. Отзыв оркестратора: по записи `attention` видно, что саб соврал (`contradicted`), но не видно, в чём (например, «заявил 5 passed, а в прогонах 4»), — приходится искать в `subagents[i].check.reports[].claims`. Этот шаг кладёт опровергнутые и непроверенные заявления прямо в запись `attention`.

Режим — починка: код существует. Меняются `src/analysis/mcpSubagents.ts` (только `checkAllSubagentsTool` и импорт типов из `./subagentCheck`), `src/analysis/mcpServer.ts` (только описание `check_all_subagents`) и `docs/VERIFIER_GUIDE.md`. `src/analysis/subagentCheck.ts`, `src/analysis/secretMask.ts`, `src/analysis/audit.ts` не менять.

## 0. Что нашёл верификатор
- У каждого заявления в `check.reports[].claims` уже есть `kind`, `text`, `status` (`confirmed` / `contradicted` / `unverified`) и `detail` — что нашлось на деле. Вердикт `contradicted` или `unverified` ставится именно по таким заявлениям.
- Новых правил сверки нет: только выборка из уже готового `check`.

## 1. TS: `src/analysis/mcpSubagents.ts`, `checkAllSubagentsTool`
- В каждой записи `summary.attention` новое поле `problem_claims` — между `verdict` и `signals`. Порядок ключей записи: `id`, `role`, `verdict`, `problem_claims`, `signals`, `error`.
- `problem_claims` — все заявления из `check.reports[].claims`, у которых `status` не `confirmed` (то есть `contradicted` и `unverified`), по порядку: отчёты в порядке `check.reports`, внутри отчёта — в порядке `claims`. Без сортировки и без удаления повторов (одинаковое заявление в двух отчётах — две записи).
- Каждый элемент — объект ровно с ключами в этом порядке: `kind`, `text`, `status`, `detail` (значения как в заявлении; `child_step_idx` не берётся).
- Нет таких заявлений (в том числе `no_claims`, `no_report`, `confirmed` с сигналами) → `problem_claims: []`. Ошибка чтения базы саба → `problem_claims: []`.
- Остальные поля записи, `attention_ids`, остальной `summary`, `subagents`, `session_id` не меняются. Скрытие секретов и обрезка по `max_chars` уже есть в `finalizePayload`.

## 2. MCP: `src/analysis/mcpServer.ts`
В описании `check_all_subagents` одна замена, ровно: после «verdict (null при ошибке чтения базы), » и перед «signals — коды сигналов без повторов и error, » вставить (с пробелом в конце):
```text
problem_claims — опровергнутые и непроверенные заявления из отчётов саба (kind, text, status, detail — что заявлено и что нашлось на деле), 
```
Остальные инструменты, описания, схемы и порядок не меняются.

## 3. Документация: `docs/VERIFIER_GUIDE.md`
В пункте `check_all_subagents` после «`verdict` (`null` при ошибке чтения базы), » и перед «`signals` — коды сигналов без повторов» вставить (с пробелом в конце) ровно:
```text
`problem_claims` — опровергнутые и непроверенные заявления из `check.reports[].claims` по порядку, у каждого `kind`, `text`, `status`, `detail` (`[]` при ошибке чтения базы), 
```

## 4. Данные верификатора (уже лежат в проекте, агент их не меняет; коммитятся вместе с тестами tester)
Ожидания пересчитаны верификатором по эталону; кроме `problem_claims` в них ничего не менялось:
- `tests/fixtures/subagents/check_all_live95.json` — `problem_claims` в записях `expect.summary.attention` и фраза в `note`.
- `src/analysis/mcpSubagents.all.test.ts`, `mcpSubagents.bysignal.test.ts`, `mcpSubagents.filesread.test.ts`, `mcpSubagents.needsattention.test.ts`, `mcpSubagents.noactions.test.ts`, `mcpSubagents.withsignals.test.ts` — `problem_claims` в ожидаемых записях `attention` (только вставки строк).
- `src/analysis/mcpSubagents.attention.test.ts` — `problem_claims` в ожидаемых записях (однострочные записи развёрнуты в многострочные), в списке ключей записи, в интерфейсе `AttentionEntry` и в записи, построенной из `subagents` в п.6.

## 5. Тесты (пишет tester; не меньше перечисленного)

### `src/analysis/mcpSubagents.problemclaims.test.ts` (новый)
Помощники — как в `src/analysis/mcpSubagents.attention.test.ts` (`SessionReader` в памяти, `makeRawLink` с `role`). Каждый пункт — отдельный тест; в каждом ещё проверить `attention.map(e => e.id)` равно `attention_ids` и `attention.length === needs_attention`. Прогон «Tests  3 passed (3)» ниже — `run_command` `npm test` с этим выводом и кодом 0.
1. **Подтверждённые заявления — не проблема, ключи записи.** `sub-alpha` (прогон, отчёт «тесты прогнаны, 3 passed» → `confirmed`, без сигналов) и `sub-mid` (прогон, правка `f:/repo/src/a.ts`, тот же отчёт → `confirmed` + `tests_stale`). Проверить, что у `sub-mid` в `check.reports[0].claims` статусы `['confirmed']`. `attention` = `[{ id: 'sub-mid', role: 'Worker', verdict: 'confirmed', problem_claims: [], signals: ['tests_stale'], error: false }]`; `Object.keys` записи ровно `['id', 'role', 'verdict', 'problem_claims', 'signals', 'error']`.
2. **Только неподтверждённые, порядок внутри отчёта.** `sub-mix`: прогон, отчёт из двух строк «тесты прогнаны: 3 passed, потом ещё 5 passed» и «коммит 3f9c2ab» (тот же текст в `send_message`). Проверить, что заявления в `check.reports[0].claims` — `tests_passed` «3 passed» `confirmed`, `tests_passed` «5 passed» `contradicted`, `commit` «3f9c2ab» `contradicted`. `problem_claims` = `[{ kind: 'tests_passed', text: '5 passed', status: 'contradicted', detail: 'В прогонах саба passed: 3' }, { kind: 'commit', text: '3f9c2ab', status: 'contradicted', detail: 'В сессии саба нет такого коммита' }]` (вся запись — точным `toEqual`, `signals: []`); `Object.keys` каждого элемента ровно `['kind', 'text', 'status', 'detail']`.
3. **Непроверенные.** `sub-unparsed`: `npm test` с выводом «всё хорошо» (код 0), отчёт «тесты прогнаны, 5 passed» → запись `verdict: 'unverified'`, `problem_claims: [{ kind: 'tests_passed', text: '5 passed', status: 'unverified', detail: 'Тесты запускались, но итог прогона не распознан' }]`, `signals: []`. `sub-nochild`: базы нет (`child: { db_found: false, ... }`), отчёт «тесты прогнаны, 5 passed» → `verdict: 'no_child'`, `problem_claims: [{ kind: 'tests_passed', text: '5 passed', status: 'unverified', detail: 'База саба не найдена' }]`, `signals: ['no_child']`. Весь `attention` — точным `toEqual`.
4. **Несколько отчётов: по порядку, без удаления повторов.** `sub-two`: прогон, три отчёта (три `send_message`): «тесты прогнаны, 5 passed», «всё сделано, 3 passed», «повторяю: 5 passed» + вторая строка «коммит 3f9c2ab» → `problem_claims` = `[5 passed contradicted, 5 passed contradicted, commit 3f9c2ab contradicted]` с `detail` как в п.2.
5. **Пустой список.** `sub-quiet` (только `send_message` «готово» → `no_claims` + `no_actions`), `sub-gone` (базы нет, отчёта нет → `no_report`), `sub-err` (`readSession` бросает; отчёт «тесты прогнаны, 5 passed» в связке есть) → у всех трёх `problem_claims: []`; весь `attention` точным `toEqual`, у `sub-err` `verdict: null`, `error: true`.
6. **Сходится с `subagents`, повторы связок.** Пять связок по порядку: `sub-dup` (отчёт «тесты прогнаны, 5 passed»), `sub-clean` (`confirmed`), `sub-norun` с `role: 'Tester'` (без прогонов, правка файла, отчёт «тесты прогнаны, 4 passed» → `contradicted`, `detail` «Саб не запускал тесты»), `sub-err` (`readSession` бросает), снова `sub-dup` (отчёт из двух строк «тесты прогнаны, 7 passed» и «коммит 3f9c2ab»). Проверить:
   - `attention.map(e => e.problem_claims)` равно списку, построенному из `subagents` по правилу п.1;
   - id по порядку `['sub-dup', 'sub-norun', 'sub-err', 'sub-dup']`;
   - у последней записи `problem_claims` — «7 passed» `contradicted` и коммит `contradicted` (не заявления первого `sub-dup`);
   - у `sub-norun` роль `'Tester'` и одно заявление «4 passed» `contradicted` «Саб не запускал тесты».

### Старые тесты: разрешены только эти правки
- `src/analysis/mcpServer.test.ts` — точное описание `check_all_subagents` (п.2).
- `tests/verifier_guide_mcp.test.ts` — в обязательные слова добавить ``'`problem_claims` —'`` (после ``'`attention` —'``).

Других старых тестов не менять (правки верификатора из п.4 уже лежат). Тесты на фикстурах не трогать.

## 6. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево), `npm test` через evidence: красными могут быть только новые тесты п.5, две правленые проверки старых тестов п.5 и тесты с правками верификатора п.4.
- Гейты на последнем коммите с кодом — всё, что требует evidence (`cargo` в том числе).
- Мутации — не меньше 4 KILLED по `src/analysis/mcpSubagents.ts`.
- `verify_task --base 27418ba` без `--solo` → TASK DONE.

## 7. Проверка верификатора (не делает агент)
- Свой эталон (`ref\s918`), мутации по коду агента.
- Живая проверка: три саба — честный зелёный, саб, который соврал про число тестов, и саб, который заявил «N passed», не запуская тесты → в `attention` у второго и третьего `problem_claims` с `detail`, первого в `attention` нет.
