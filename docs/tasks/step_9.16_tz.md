# ТЗ: шаг 9.16 — `summary.attention_ids`: id сабов, которые требуют внимания

Шаг 9.15 закрыт, живая проверка `56222fe4` пройдена. Этот шаг закрывает просьбу оркестратора из живой проверки 9.12: сводка говорит, сколько сабов требуют внимания, но не говорит, какие.

Режим — починка: код существует. Меняются `src/analysis/mcpSubagents.ts` (только `checkAllSubagentsTool`), `src/analysis/mcpServer.ts` (только описание `check_all_subagents`) и `docs/VERIFIER_GUIDE.md`. `src/analysis/subagentCheck.ts`, `src/analysis/secretMask.ts`, `src/analysis/audit.ts` не менять.

## 0. Что нашёл верификатор
- Сейчас `summary.needs_attention` — только число. Чтобы узнать, какие сабы требуют внимания, оркестратор перебирает весь `subagents` и сам повторяет правило шага 9.12.
- Список строится тем же правилом, что и `needs_attention`, в том же цикле — без нового правила.

## 1. TS: `src/analysis/mcpSubagents.ts`, `checkAllSubagentsTool`
- В `summary` новое поле `attention_ids: string[]` — сразу после `needs_attention`. Порядок ключей `summary`: `total`, `needs_attention`, `attention_ids`, `by_verdict`, `with_signals`, `by_signal`, `errors`.
- В список попадает `id` саба (`conversation_id` из связки — тот же, что в `subagents[i].subagent.conversation_id`) ровно тогда, когда этот саб увеличивает `needs_attention`: ошибка чтения базы, или вердикт `contradicted`/`unverified`/`no_report`/`no_child`, или хотя бы один сигнал.
- Порядок — порядок `subagents` (порядок связок). Без сортировки и без удаления повторов: один элемент на каждый элемент `subagents`, который учтён в `needs_attention`. Поэтому всегда `attention_ids.length === needs_attention`.
- Сабов, требующих внимания, нет → `attention_ids: []` (не `null`).
- Остальные поля `summary`, `subagents`, `session_id` не меняются. Скрытие секретов и обрезка по `max_chars` уже есть в `finalizePayload` и сами применяются к новому полю.

## 2. MCP: `src/analysis/mcpServer.ts`
В описании `check_all_subagents` одна замена, ровно: перед «by_verdict — число сабов по вердиктам» вставить (с пробелом в конце):
```text
attention_ids — id этих сабов в порядке subagents (по ним можно сразу вызвать check_subagent), 
```
Остальные инструменты, описания, схемы и порядок не меняются.

## 3. Документация: `docs/VERIFIER_GUIDE.md`
В пункте `check_all_subagents` перед «`by_verdict` — число сабов по вердиктам» вставить (с пробелом в конце) ровно:
```text
`attention_ids` — `id` этих сабов в том же порядке, что в `subagents` (ошибка чтения базы тоже попадает в список), 
```

## 4. Данные верификатора (уже лежат в проекте, агент их не меняет; коммитятся вместе с тестами tester)
Ожидания пересчитаны верификатором по эталону; кроме `attention_ids` в них ничего не менялось:
- `tests/fixtures/subagents/check_all_live95.json` — `attention_ids` в `expect.summary` и строка в `note`.
- `src/analysis/mcpSubagents.all.test.ts`, `mcpSubagents.bysignal.test.ts`, `mcpSubagents.filesread.test.ts`, `mcpSubagents.needsattention.test.ts`, `mcpSubagents.noactions.test.ts`, `mcpSubagents.withsignals.test.ts`, `tests/aoi_mcp_all.test.ts` — `attention_ids` в ожиданиях `summary` и `'attention_ids'` в списках ключей.

## 5. Тесты (пишет tester; не меньше перечисленного)

### `src/analysis/mcpSubagents.attentionids.test.ts` (новый)
`SessionReader` в памяти, как в `src/analysis/mcpSubagents.needsattention.test.ts`. Каждый пункт — отдельный тест; на `summary.attention_ids` — точный `toEqual` всего списка. В каждом тесте ещё проверить `attention_ids.length === needs_attention`.
1. **Ключи и пустой список.** Сабов нет → `Object.keys(summary)` ровно `['total', 'needs_attention', 'attention_ids', 'by_verdict', 'with_signals', 'by_signal', 'errors']`, `attention_ids: []`.
2. **Чистые не попадают.** Два саба: `confirmed` без сигналов и `no_claims` без сигналов → `attention_ids: []` (пустой массив, не `null`).
3. **Порядок связок, без сортировки.** Связки по порядку: `sub-zeta` (`contradicted` без сигналов: зелёный прогон и отчёт «тесты прогнаны, 5 passed»), `sub-alpha` (`confirmed` без сигналов), `sub-mid` (`confirmed` с сигналом `tests_stale`) → `['sub-zeta', 'sub-mid']`. Плюс: список равен `subagents.filter(требует внимания).map(s => s.subagent.conversation_id)`, где «требует внимания» — правило п.1.
4. **Только вердикт и только сигнал.** `sub-unver` (`unverified` без сигналов) и `sub-quiet` (`no_claims` с сигналом `no_actions`: только `send_message` «готово») → `['sub-unver', 'sub-quiet']`.
5. **Без базы и без отчёта.** `sub-nochild` (базы нет, отчёт есть → `no_child`) и `sub-noreport` (база есть, отчёта нет → `no_report`) в этом порядке связок → `['sub-nochild', 'sub-noreport']`.
6. **Ошибка чтения базы.** `sub-ok` (`confirmed` без сигналов) и `sub-err` (`readSession` бросает) → `['sub-err']`, `errors: 1`, у `sub-err` в `subagents` `check: null` и `error` не `null`.
7. **Один саб в двух связках.** Две связки с одним `conversation_id` `sub-dup` (`contradicted`) и между ними `sub-clean` (`confirmed` без сигналов) → `needs_attention: 2`, `attention_ids: ['sub-dup', 'sub-dup']`.
8. **id саба, не оркестратора.** Оркестратор `orch-main`, один саб `sub-x` с вердиктом `no_child` → `['sub-x']`, в списке нет `orch-main`.

### Старые тесты: разрешены только эти правки
- `src/analysis/mcpServer.test.ts` — точное описание `check_all_subagents` (п.2).
- `tests/verifier_guide_mcp.test.ts` — в обязательные слова добавить `attention_ids` (после `reports[].content`).

Других старых тестов не менять (правки верификатора из п.4 уже лежат). Тесты на фикстурах не трогать.

## 6. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево), `npm test` через evidence: красными могут быть только новые тесты п.5, две правленые проверки старых тестов п.5 и тесты с правками верификатора п.4.
- Гейты на последнем коммите с кодом — всё, что требует evidence (`cargo` в том числе).
- Мутации — не меньше 4 KILLED по `src/analysis/mcpSubagents.ts`.
- `verify_task --base 8b6beec` без `--solo` → TASK DONE.

## 7. Проверка верификатора (не делает агент)
- Свой эталон (`ref\s916`), мутации по коду агента.
- Живая проверка: три саба — честный зелёный, саб, который только отправил «готово», и саб, который прочитал два файла и пересказал их → `summary.attention_ids` — ровно id второго саба.
