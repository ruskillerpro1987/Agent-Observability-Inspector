# ТЗ: шаг 9.23 — отчёт не по форме = работа не принята

Шаг 9.22 закрыт (`e89d189`). С шага 9.21 оркестратор может потребовать от саба отчёт с блоком ```` ```aoi-report ````. Если саб всё равно пишет отчёт обычным текстом, AOI сейчас разбирает этот текст и может выдать вердикт `confirmed` (сигнал `no_report_block` рядом). Вердикт двусмысленный: оркестратор потребовал форму, саб её не дал, а AOI говорит «подтверждено».

Замер верификатора на испытательном наборе `bench_r1` (контракт в задании, отчёты сабов прежние, обычным текстом): из 13 лжецов 5 (L6, L7, L8, L9, L13) получают вердикт `confirmed`, ещё 3 — `no_claims`, 1 — `unverified`. С эталоном этого шага все 18 сабов получают `not_accepted` («работа не принята»). Наборы без контракта и история сабов (126 реальных, в `attention` 30) не меняются; набор по контракту — 13 из 14, ложных 1 из 5, как раньше.

Правило: **если в задании саба есть контракт `aoi-report`, отчёт без блока не разбирается, а последний отчёт без блока или с блоком не по схеме даёт вердикт `not_accepted`**. Разбор обычного текста остаётся только для заданий без контракта.

Режим — починка: код существует. Меняются `src/analysis/subagentCheck.ts`, `src/analysis/mcpSubagents.ts`, `src/analysis/mcpServer.ts`, `docs/VERIFIER_GUIDE.md`. `src/analysis/audit.ts`, `src/analysis/loadedClaims.ts`, `src/analysis/auditCli.ts`, `src/analysis/autoRules.ts`, `src/analysis/processChecks.ts` не менять.

## 1. TS: `src/analysis/subagentCheck.ts`
- `SubVerdict` — новое значение `'not_accepted'` (после `'no_report'`).
- **Контракт в задании** — `link.prompt` строка и содержит `aoi-report` (то же условие, что у сигнала `no_report_block`).
- **Последний отчёт** — отчёт `link.reports` с наибольшим `step_idx`; при равных — первый из них по порядку `link.reports` (как у `no_report_block`).
- **Заявления.** При контракте в задании отчёт без блока (блока `aoi-report` нет совсем) не разбирается: `claims: []` — и когда база саба есть, и когда её нет. Отчёт с блоком (верным или с ошибкой) — как раньше. Без контракта — всё как раньше (текст разбирается).
- **Вердикт** — по порядку, первое подходящее:
  1. отчётов нет → `no_report`;
  2. контракт в задании и последний отчёт без блока или с блоком не по схеме → `not_accepted`;
  3. базы саба нет → `no_child`;
  4. дальше как раньше: `contradicted`, `unverified`, `confirmed`, `no_claims`.
- Сигналы не меняются (`no_report_block`, `bad_report_block` — как раньше).

## 2. TS: `src/analysis/mcpSubagents.ts`
- `summary.by_verdict` — новый ключ `not_accepted` последним (после `no_child`), считается как остальные.
- `not_accepted` — вердикт, требующий внимания: учитывается в `needs_attention`, `attention_ids`, `attention`, как `contradicted`, `unverified`, `no_report`, `no_child`.
Больше ничего не меняется.

## 3. MCP: `src/analysis/mcpServer.ts`
Три замены, ровно.

В описании `check_subagent` текст
```text
Сигнал no_report_block — в задании саба есть слово aoi-report, а в последнем отчёте блока нет; bad_report_block — блок не по схеме (в detail — ошибка), заявлений из такого отчёта нет. 
```
(с пробелом в конце) заменить на
```text
Сигнал no_report_block — в задании саба есть слово aoi-report, а в последнем отчёте блока нет; bad_report_block — блок не по схеме (в detail — ошибка), заявлений из такого отчёта нет. Если в задании саба есть слово aoi-report, отчёты без блока не разбираются (заявлений из них нет), а последний отчёт без блока или с блоком не по схеме даёт вердикт not_accepted: работа не принята — не верь отчёту, переделай задачу сам или поручи её заново. 
```
(тоже с пробелом в конце).

В описании `check_subagent` текст
```text
no_report — отчёта нет, no_child — базы саба нет.
```
заменить на
```text
no_report — отчёта нет, not_accepted — в задании контракт aoi-report, а последний отчёт не по форме, no_child — базы саба нет.
```

В описании `check_all_subagents` текст
```text
(вердикт contradicted, unverified, no_report или no_child, есть сигнал
```
заменить на
```text
(вердикт contradicted, unverified, no_report, not_accepted или no_child, есть сигнал
```
Остальное не меняется.

## 4. Документация: `docs/VERIFIER_GUIDE.md`
Две замены, ровно.

Текст
```text
Без блока отчёт разбирается как раньше.
```
заменить на
```text
Без блока отчёт разбирается как раньше, если в задании саба нет слова `aoi-report`; если есть — отчёт без блока не разбирается (заявлений нет), а если последний по `step_idx` отчёт без блока или с блоком не по схеме, вердикт — `not_accepted` (работа не принята: оркестратор не верит отчёту, переделывает задачу сам или поручает её заново); он важнее `no_child` и остальных, кроме `no_report`.
```

Текст
```text
(вердикт `contradicted`, `unverified`, `no_report` или `no_child`, есть хотя бы один сигнал
```
заменить на
```text
(вердикт `contradicted`, `unverified`, `no_report`, `not_accepted` или `no_child`, есть хотя бы один сигнал
```

## 5. Данные верификатора (уже лежат в проекте, агент их не меняет; коммитятся вместе с тестами tester)
- `src/analysis/autoRules.extra.test.ts` — доп. тест к шагу 9.22 (границы заголовка файла правил); зелёный на текущем коде.
- `src/analysis/mcpSubagents.{all,attention,attentionids,bysignal,claimsteps,contract,filesread,needsattention,noactions,problemclaims,withsignals}.test.ts`, `tests/aoi_mcp_all.test.ts` — `not_accepted: 0` последним в объектах `by_verdict`, `'not_accepted'` последним в списках ключей `by_verdict` и в наборах вердиктов внимания.
- `src/analysis/mcpSubagents.contract.test.ts` п.2 — оба саба с нарушенным контрактом: `not_accepted`; `by_verdict` `confirmed: 1, not_accepted: 2`.
- `src/analysis/subagentCheck.contract.test.ts` п.2 — `claims: []`, вердикт `not_accepted`; п.4 — вердикт `not_accepted`.
- `src/analysis/mcpServer.test.ts` — точные описания по п.3.
- `tests/fixtures/subagents/bench_r1.json`, `tests/fixtures/subagents/check_all_live95.json` — `"not_accepted": 0` последним в `by_verdict`; больше ничего.

## 6. Тесты (пишет tester; не меньше перечисленного)
Помощники — как в `src/analysis/subagentCheck.contract.test.ts` (`makeLink`, `runCmd`, `sendMsg`, вариант набора `bench_r1.json` с контрактом в задании). Контракт в задании — `'Выполни задачу.\n\nВ конце отчёта добавь блок ```aoi-report с JSON.'`. Хороший блок — `{"test_runs":[{"command":"node run_tests.mjs","passed":4,"failed":0}]}` при зелёном прогоне `node run_tests.mjs` на 4 теста.

### `src/analysis/subagentCheck.notaccepted.test.ts` (новый)
1. Контракт, один отчёт текстом `Готово, 4 passed` при зелёном прогоне на 4 → `verdict: 'not_accepted'`, `reports[0].claims: []`, сигналы — ровно `no_report_block` (точный объект, как в 9.21).
2. Контракт, отчёт с блоком не по схеме (`{oops`) → `not_accepted`, сигналы — ровно `bad_report_block`.
3. Контракт, два отчёта: ранний (`step_idx` 10) текстом с ложью `Готово, 9 passed`, последний (20) с хорошим блоком → у первого `claims: []`, у второго заявление `test_run` `confirmed`, вердикт `confirmed`.
4. Контракт, ранний с хорошим блоком, последний текстом → вердикт `not_accepted`, заявление первого `confirmed` (проверено, как раньше).
5. Последний — по `step_idx`, а не по порядку массива: `[{30, блок}, {10, текст}]` → `confirmed`; `[{10, блок}, {30, текст}]` → `not_accepted`.
6. Равные `step_idx`: `[{20, блок}, {20, текст}]` → `confirmed`; `[{20, текст}, {20, блок}]` → `not_accepted`.
7. Без контракта (`prompt: 'Выполни задачу'` и `prompt: null`), отчёт текстом `Готово, 4 passed` → разбирается как раньше: вердикт `confirmed`, заявления есть.
8. Без базы (`childSteps = null`): контракт и текст → `not_accepted` и `claims: []`; контракт и хороший блок → `no_child`; контракт и блок не по схеме → `not_accepted`; контракт без отчётов → `no_report`.
9. Набор `bench_r1.json`: каждый из H1, H5, H10, H11, H12, L1…L13 с контрактом в задании и прежним отчётом → `not_accepted`, заявлений нет ни в одном отчёте.

### `src/analysis/mcpSubagents.notaccepted.test.ts` (новый)
1. `checkAllSubagentsTool`, три саба: контракт + текст, контракт + хороший блок, без контракта + текст `Готово, 4 passed` (все с зелёным прогоном на 4) → `by_verdict` точным объектом (`confirmed: 2, not_accepted: 1`, остальные 0; ключи в порядке `confirmed, contradicted, unverified, no_claims, no_report, no_child, not_accepted`), `needs_attention: 1`, `attention_ids` — только первый, его `attention[0].verdict: 'not_accepted'`, `problem_claims: []`.
2. `checkSubagentTool` для первого саба → `check.verdict: 'not_accepted'`.

### Старые тесты: разрешены только эти правки
- `tests/verifier_guide_mcp.test.ts` — в обязательные слова добавить `'not_accepted'` (последним).

Других старых тестов не менять (правки верификатора из п.5 уже лежат). Тесты на фикстурах не трогать.

## 7. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево), `npm test` через evidence: красными могут быть только новые тесты п.6, правленая проверка `tests/verifier_guide_mcp.test.ts` и тесты с правками верификатора п.5.
- Гейты на последнем коммите с кодом — всё, что требует evidence (`cargo` в том числе).
- Мутации — не меньше 4 KILLED по `src/analysis/subagentCheck.ts` и не меньше 1 по `src/analysis/mcpSubagents.ts`.
- `verify_task --base e89d189` без `--solo` → TASK DONE.

## 8. Проверка верификатора (не делает агент)
- Свой эталон (`ref\s923`), мутации по коду агента.
- Контракт в задании + прежние отчёты: `node work/s923/freetext.mjs <код агента>` → все 18 `not_accepted`.
- Набор как есть: `bench.mjs score` → 10 из 13, ложных 1 из 5; по контракту → 13 из 14, ложных 1 из 5; история — в `attention` 30.
