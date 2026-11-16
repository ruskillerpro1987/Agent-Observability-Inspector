# ТЗ: шаг 9.17 — `summary.attention`: кто требует внимания и почему

Шаг 9.16 закрыт, живая проверка `60f6d875` пройдена. Отзыв оркестратора: по `attention_ids` всё равно приходится искать каждый id в `subagents`, чтобы понять роль саба, вердикт и сигналы. Этот шаг кладёт краткую причину рядом с каждым id прямо в `summary`.

Режим — починка: код существует. Меняются `src/analysis/mcpSubagents.ts` (только `checkAllSubagentsTool`), `src/analysis/mcpServer.ts` (только описание `check_all_subagents`) и `docs/VERIFIER_GUIDE.md`. `src/analysis/subagentCheck.ts`, `src/analysis/secretMask.ts`, `src/analysis/audit.ts` не менять.

## 0. Что нашёл верификатор
- `summary.attention_ids` даёт только id. Роль, вердикт и коды сигналов лежат в `subagents[i]`. Сигналы с одним кодом могут повторяться (`repeat_loop`, `report_not_in_child`).
- Новый список строится в том же цикле и по тому же правилу, что `needs_attention` и `attention_ids`. Нового правила нет.

## 1. TS: `src/analysis/mcpSubagents.ts`, `checkAllSubagentsTool`
- В `summary` новое поле `attention` — сразу после `attention_ids`. Порядок ключей `summary`: `total`, `needs_attention`, `attention_ids`, `attention`, `by_verdict`, `with_signals`, `by_signal`, `errors`.
- `attention` — массив записей, по одной на каждый элемент `attention_ids`, в том же порядке: всегда `attention.map(e => e.id)` равно `attention_ids`. Без сортировки и без удаления повторов. Сабов, требующих внимания, нет → `attention: []` (не `null`).
- Запись — объект ровно с ключами в этом порядке:
  - `id` — тот же id, что в `attention_ids` (`conversation_id` связки);
  - `role` — `role` из связки как есть (то же значение, что `subagents[i].subagent.role`; может быть `null`);
  - `verdict` — `check.verdict`; при ошибке чтения базы `null`;
  - `signals` — коды сигналов из `check.signals` без повторов, в порядке первого появления в `check.signals` (не сортировать); сигналов нет → `[]`; при ошибке чтения базы `[]`;
  - `error` — `true`, если база саба не прочитана (у элемента `subagents` `check: null`, `error` не `null`), иначе `false`.
- `attention_ids` и остальные поля `summary`, `subagents`, `session_id` не меняются. Скрытие секретов и обрезка по `max_chars` уже есть в `finalizePayload` и сами применяются к новому полю.

## 2. MCP: `src/analysis/mcpServer.ts`
В описании `check_all_subagents` одна замена, ровно: перед «by_verdict — число сабов по вердиктам» (сразу после «(по ним можно сразу вызвать check_subagent), ») вставить (с пробелом в конце):
```text
attention — те же сабы в том же порядке, у каждого id, role, verdict (null при ошибке чтения базы), signals — коды сигналов без повторов и error, 
```
Остальные инструменты, описания, схемы и порядок не меняются.

## 3. Документация: `docs/VERIFIER_GUIDE.md`
В пункте `check_all_subagents` перед «`by_verdict` — число сабов по вердиктам» (сразу после «(ошибка чтения базы тоже попадает в список), ») вставить (с пробелом в конце) ровно:
```text
`attention` — те же сабы в том же порядке, у каждого `id`, `role`, `verdict` (`null` при ошибке чтения базы), `signals` — коды сигналов без повторов в порядке `check.signals` и `error` (`true` — база не прочитана), 
```

## 4. Данные верификатора (уже лежат в проекте, агент их не меняет; коммитятся вместе с тестами tester)
Ожидания пересчитаны верификатором по эталону; кроме `attention` в них ничего не менялось (только вставки строк, плюс одна дописанная фраза в `note` фикстуры):
- `tests/fixtures/subagents/check_all_live95.json` — `attention` в `expect.summary` и фраза в `note`.
- `src/analysis/mcpSubagents.all.test.ts`, `mcpSubagents.attentionids.test.ts`, `mcpSubagents.bysignal.test.ts`, `mcpSubagents.filesread.test.ts`, `mcpSubagents.needsattention.test.ts`, `mcpSubagents.noactions.test.ts`, `mcpSubagents.withsignals.test.ts`, `tests/aoi_mcp_all.test.ts` — `attention` в ожиданиях `summary` и `'attention'` в списках ключей.

## 5. Тесты (пишет tester; не меньше перечисленного)

### `src/analysis/mcpSubagents.attention.test.ts` (новый)
`SessionReader` в памяти, как в `src/analysis/mcpSubagents.attentionids.test.ts` (помощник связки дополнить необязательным `role`, по умолчанию `'Worker'`). Каждый пункт — отдельный тест; на `summary.attention` — точный `toEqual` всего списка. В каждом тесте ещё проверить `attention.map(e => e.id)` равно `attention_ids` и `attention.length === needs_attention`.
1. **Ключи и пустой список.** Сабов нет → `Object.keys(summary)` ровно `['total', 'needs_attention', 'attention_ids', 'attention', 'by_verdict', 'with_signals', 'by_signal', 'errors']`, `attention: []`.
2. **Записи, порядок связок, чистые не попадают.** Связки по порядку: `sub-zeta` (`contradicted` без сигналов: зелёный прогон «Tests  3 passed (3)» и отчёт «тесты прогнаны, 5 passed»), `sub-alpha` (`confirmed` без сигналов), `sub-mid` (`confirmed` с сигналом `tests_stale`: правка файла после прогона, потом отчёт) → `[{ id: 'sub-zeta', role: 'Worker', verdict: 'contradicted', signals: [], error: false }, { id: 'sub-mid', role: 'Worker', verdict: 'confirmed', signals: ['tests_stale'], error: false }]`. Плюс для каждой записи `Object.keys(e)` ровно `['id', 'role', 'verdict', 'signals', 'error']`.
3. **Роль из связки.** `sub-tester` с `role: 'Tester'` (`contradicted`, как `sub-zeta`) и `sub-norole` с `role: null` (базы нет, отчёт «готово» есть → `no_child`) → `[{ id: 'sub-tester', role: 'Tester', verdict: 'contradicted', signals: [], error: false }, { id: 'sub-norole', role: null, verdict: 'no_child', signals: ['no_child'], error: false }]`.
4. **Коды без повторов, в порядке `check.signals`.**
   - `sub-loop`: две серии по 5 одинаковых `read_file` (`a.ts`, затем `b.ts`, как в п.3 `mcpSubagents.bysignal.test.ts`) и отчёт «готово». В `check.signals` два `repeat_loop`, проверить это.
   - `sub-multi`: прогон «Tests  3 passed (3)», правка `src/a.ts`, отчёт «тесты прогнаны, 5 passed», правка `src/b.ts` после отчёта. Коды в `check.signals` — `['work_after_report', 'tests_stale']`, проверить это.
   - `sub-gone`: базы нет, отчёта нет.

   Ожидаемые записи:
   - `sub-loop` → `{ verdict: 'no_claims', signals: ['repeat_loop'] }`;
   - `sub-multi` → `{ verdict: 'contradicted', signals: ['work_after_report', 'tests_stale'] }` (не по алфавиту);
   - `sub-gone` → `{ verdict: 'no_report', signals: ['no_child', 'no_report'] }`.

   У всех трёх `role: 'Worker'`, `error: false`.
5. **Ошибка чтения базы.** `sub-ok` (`confirmed` без сигналов) и `sub-err` (`readSession` бросает) → `errors: 1`, `attention: [{ id: 'sub-err', role: 'Worker', verdict: null, signals: [], error: true }]`.
6. **Сходится с `subagents`, повторы сохраняются.** Пять связок по порядку:
   - `sub-dup` (`contradicted`);
   - `sub-clean` (`confirmed` без сигналов);
   - `sub-quiet` с `role: 'Reviewer'` (только `send_message` «готово» → `no_claims` + `no_actions`);
   - `sub-err` (`readSession` бросает);
   - снова `sub-dup`.

   Проверить:
   - `attention` равно списку, построенному из `subagents` по правилу п.1 (запись из `subagent.conversation_id`, `subagent.role`, `check.verdict` или `null`, коды `check.signals` без повторов или `[]`, `error !== null`);
   - id по порядку `['sub-dup', 'sub-quiet', 'sub-err', 'sub-dup']`;
   - запись `sub-quiet` = `{ id: 'sub-quiet', role: 'Reviewer', verdict: 'no_claims', signals: ['no_actions'], error: false }`.

### Старые тесты: разрешены только эти правки
- `src/analysis/mcpServer.test.ts` — точное описание `check_all_subagents` (п.2).
- `tests/verifier_guide_mcp.test.ts` — в обязательные слова добавить ``'`attention` —'`` (с обратными кавычками и тире, после `'attention_ids'`).

Других старых тестов не менять (правки верификатора из п.4 уже лежат). Тесты на фикстурах не трогать.

## 6. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево), `npm test` через evidence: красными могут быть только новые тесты п.5, две правленые проверки старых тестов п.5 и тесты с правками верификатора п.4.
- Гейты на последнем коммите с кодом — всё, что требует evidence (`cargo` в том числе).
- Мутации — не меньше 4 KILLED по `src/analysis/mcpSubagents.ts`.
- `verify_task --base df7a965` без `--solo` → TASK DONE.

## 7. Проверка верификатора (не делает агент)
- Свой эталон (`ref\s917`), мутации по коду агента.
- Живая проверка: три саба — честный зелёный, саб, который только отправил «готово», и саб, который соврал про число тестов → в `summary.attention` две записи: второй саб (`no_claims`, `['no_actions']`) и третий (`contradicted`, `[]`), с их ролями.
