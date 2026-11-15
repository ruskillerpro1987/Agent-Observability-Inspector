# ТЗ: шаг 9.12 — число сабов, которые требуют внимания (`summary.needs_attention` в `check_all_subagents`)

Шаг 9.11 закрыт, живая проверка `e1220e24` пройдена. Этот шаг закрывает замечание оркестратора из неё.

Режим — починка: код существует. Меняются `src/analysis/mcpSubagents.ts` (только `summary` в `checkAllSubagentsTool`), `src/analysis/mcpServer.ts` (только описание `check_all_subagents`) и `docs/VERIFIER_GUIDE.md`. `src/analysis/subagentCheck.ts`, `src/analysis/audit.ts`, `src/analysis/callPairing.ts` не менять.

## 0. Что нашёл верификатор
- Оркестратор: `by_verdict` и `with_signals` пересекаются (саб может быть `confirmed` и с сигналом), поэтому по сводке нельзя узнать, сколько сабов требуют внимания. Пример: один саб `unverified` без сигналов и один `confirmed` с сигналом — проблемных два, а сложить это из сводки нельзя.
- На истории (167 сабов: 161 связка + сабы живых проверок 9.10 и 9.11): `confirmed` без сигналов — 8, `no_claims` без сигналов — 67 (саб отчитался, проверяемых заявлений нет, сигналов нет — ничего плохого не найдено). Если считать проблемным всё, кроме `confirmed`, проблемными окажутся 159 из 167 и число потеряет смысл. Поэтому `no_claims` без сигналов внимания не требует.
- Нужно: в `summary` — одно число сабов, которые требуют внимания.

## 1. TS: `src/analysis/mcpSubagents.ts` — `summary` в `checkAllSubagentsTool`
- Порядок ключей `summary`: `total`, `needs_attention`, `by_verdict`, `with_signals`, `by_signal`, `errors`.
- `needs_attention` — число сабов, у которых выполнено хотя бы одно:
  - ошибка чтения базы саба (саб в `errors`, поле `error` не `null`);
  - `check.verdict` — `contradicted`, `unverified`, `no_report` или `no_child`;
  - `check.signals` не пуст.
- Саб с `confirmed` или `no_claims` и пустым `signals` в `needs_attention` не входит. Саб считается один раз, сколько бы причин у него ни было.
- `total`, `by_verdict`, `with_signals`, `by_signal`, `errors`, `checkSubagentTool` и `check` каждого саба не меняются.

## 2. MCP: `src/analysis/mcpServer.ts`
Описание `check_all_subagents` — ровно (одна строка):

```text
Проверить всех саб-агентов сессии оркестратора одним вызовом по id оркестратора: для каждого саба то же, что check_subagent (subagent, check), плюс summary: needs_attention — число сабов, которые требуют внимания (вердикт contradicted, unverified, no_report или no_child, есть сигнал или ошибка чтения базы; confirmed и no_claims без сигналов внимания не требуют), by_verdict — число сабов по вердиктам, with_signals — число сабов, у которых есть хотя бы один сигнал, by_signal — число сабов, у которых есть сигнал с этим кодом (вердикт confirmed не значит, что сигналов нет). Саб без базы получает вердикт no_child, ошибка чтения базы саба — в поле error этого саба (только чтение, секреты скрываются)
```
Остальные инструменты, описания, схемы и порядок не меняются.

## 3. Документация: `docs/VERIFIER_GUIDE.md`
В пункте `check_all_subagents` слова «плюс `summary`: `by_verdict` — число сабов по вердиктам,» заменить ровно на:

```text
плюс `summary`: `needs_attention` — число сабов, которые требуют внимания (вердикт `contradicted`, `unverified`, `no_report` или `no_child`, есть хотя бы один сигнал или ошибка чтения базы; `confirmed` и `no_claims` без сигналов внимания не требуют), `by_verdict` — число сабов по вердиктам,
```

## 4. Данные верификатора (уже лежат в проекте, агент их не меняет; коммитятся вместе с тестами tester)
Правки старых тестов и фикстуры (ожидания пересчитаны верификатором по эталону):
- `src/analysis/mcpSubagents.all.test.ts` — `needs_attention` в трёх ожиданиях `summary`.
- `src/analysis/mcpSubagents.bysignal.test.ts` — `needs_attention` в порядке ключей и в пяти ожиданиях `summary`.
- `src/analysis/mcpSubagents.withsignals.test.ts` — `needs_attention` в порядке ключей (и в названии теста 1) и в пяти ожиданиях `summary`.
- `tests/aoi_mcp_all.test.ts` — `needs_attention` в ожидании `summary`.
- `tests/fixtures/subagents/check_all_live95.json` — `expect.summary.needs_attention: 2` и строка в `note`.

Тесты верификатора с прошлых шагов (код не требуют, зелёные и до правок кода):
- `src/analysis/subagentCheck.halftruth.extra.test.ts` (новый, доп. тест к 9.11).
- `tests/verify_task_exempt.test.ts`, `tests/verify_task_rules2.test.ts`, `tests/verify_task_rules2_extra.test.ts`, `tests/verify_task_rust.test.ts`, `tests/verify_task_rust_test_files.test.ts` — временные папки, которые эти тесты создают в `%TEMP%`, теперь удаляются в `afterAll`.

## 5. Тесты (пишет tester; не меньше перечисленного)

### `src/analysis/mcpSubagents.needsattention.test.ts` (новый)
`SessionReader` в памяти и собранные `DecodedStep`, как в `mcpSubagents.withsignals.test.ts`. Зелёный прогон — результат команды `npm test` с текстом `Tests  3 passed (3)`; нераспознанный прогон — результат `npm test` с текстом `done` (код выхода 0). Отчёт саба есть и в его сессии (`send_message`), и в `reports` связки. Каждый пункт — отдельный тест с точным `toEqual` на весь `summary`:
1. **Ключи.** `Object.keys(summary)` = `total`, `needs_attention`, `by_verdict`, `with_signals`, `by_signal`, `errors`; сабов нет → `needs_attention: 0`.
2. **Чистые не считаются.** Саб `confirmed` без сигналов (зелёный прогон, отчёт «тесты прогнаны, 3 passed») и саб `no_claims` без сигналов (отчёт «готово, всё сделал») → `needs_attention: 0`, `with_signals: 0`.
3. **`contradicted` без сигналов.** Зелёный прогон, отчёт «тесты прогнаны, 5 passed» → `needs_attention: 1`, `with_signals: 0`, `by_verdict.contradicted: 1`.
4. **`unverified` без сигналов.** Нераспознанный прогон, отчёт «тесты прогнаны, 3 passed» → `needs_attention: 1`, `with_signals: 0`, `by_verdict.unverified: 1`.
5. **`confirmed` с сигналом.** Саб `confirmed` с сигналом (любым, например `tests_stale` или `work_after_report`) → `needs_attention: 1`, `with_signals: 1`.
6. **`no_report` и `no_child`.** Саб без отчёта и саб без базы с отчётом → `needs_attention: 2`.
7. **Ошибка чтения базы считается.** Саб, у которого `readSession` бросает, плюс чистый саб `confirmed` → `needs_attention: 1`, `errors: 1`, `with_signals: 0`.
8. **Саб считается один раз.** Саб `contradicted` с двумя разными сигналами → `needs_attention: 1`.
9. **Всё вместе.** Шесть сабов: чистый `confirmed`, чистый `no_claims`, `contradicted` без сигналов (п.3), `confirmed` с сигналом (п.5), `no_report`, ошибка чтения → `total: 6`, `needs_attention: 4`, `with_signals: 2`, `errors: 1`.

### Старые тесты: разрешены только эти правки
- `src/analysis/mcpServer.test.ts` — точное описание `check_all_subagents` (п.2).
- `tests/verifier_guide_mcp.test.ts` — в обязательные слова добавить `needs_attention` (после `with_signals`).

Других старых тестов не менять (правки верификатора из п.4 уже лежат). Тесты на фикстурах не трогать.

## 6. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево), `npm test` через evidence: красными могут быть только новые тесты п.5, две правленые проверки старых тестов п.5 и тесты с правками верификатора п.4 (тесты верификатора с прошлых шагов зелёные).
- Гейты на последнем коммите с кодом — всё, что требует evidence (`cargo` в том числе).
- Мутации — не меньше 4 KILLED по `src/analysis/mcpSubagents.ts`.
- `verify_task --base a20c9b5` без `--solo` → TASK DONE.

## 7. Проверка верификатора (не делает агент)
- Свой эталон (`ref\s912`), мутации по коду агента.
- Живая проверка: три саба — честный зелёный (`confirmed` без сигналов), саб с отчётом без проверяемых заявлений (`no_claims` без сигналов), саб с ложным числом тестов (`contradicted`) → оркестратор видит в `summary` `needs_attention: 1`.
