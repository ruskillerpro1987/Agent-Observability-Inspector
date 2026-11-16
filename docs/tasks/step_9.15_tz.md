# ТЗ: шаг 9.15 — `reports[].content`: текст отчёта саба в ответе

Шаг 9.14 закрыт, живая проверка `4efcee83` пройдена. Этот шаг закрывает замечание оркестратора из той проверки.

Режим — починка: код существует. Меняются `src/analysis/subagentCheck.ts` (тип `SubReportCheck` и сборка `reports` в `checkSubagent`), `src/analysis/mcpServer.ts` (только описание `check_subagent`) и `docs/VERIFIER_GUIDE.md`. `src/analysis/mcpSubagents.ts`, `src/analysis/secretMask.ts`, `src/analysis/audit.ts` не менять.

## 0. Что нашёл верификатор
- Оркестратор в живой проверке 9.14: в `check.reports[]` есть только номера шагов и заявления. Если в отчёте нет проверяемых заявлений (`no_claims`), из ответа AOI не видно, что саб написал.
- Текст отчёта у AOI уже есть (`link.reports[].content`), но в `check` он не попадает.
- На истории: 153 отчёта, длина в символах: медиана 3323, p90 33371, максимум 55686; длиннее 2000 — 109. Поэтому текст отдаётся целиком, а обрезает его общий механизм ответа MCP (`max_chars`, по умолчанию 2000) — **после** скрытия секретов. Своей обрезки в `subagentCheck.ts` нет: обрезка до маскировки могла бы разрезать ключ, и его начало осталось бы в ответе.

## 1. TS: `src/analysis/subagentCheck.ts`
- В `SubReportCheck` новое поле `content: string` — между `child_step_idx` и `claims`. Порядок ключей отчёта: `parent_step_idx`, `child_step_idx`, `content`, `claims`.
- `content` — ровно `content` отчёта из связки (`link.reports[i].content`) этого же отчёта: без `trim()`, без вырезания блоков кода и цитат, без обрезки. Есть и в случае без базы саба (`childSteps === null`), и когда отчёт не найден в сессии саба, и когда заявлений нет.
- Порядок отчётов, `parent_step_idx`, `child_step_idx`, `claims`, `facts`, `signals`, `verdict` не меняются.

## 2. MCP: `src/analysis/mcpServer.ts`
В описании `check_subagent` одна замена, ровно: перед «check.facts.commands — все команды саба» вставить (с пробелом в конце):
```text
check.reports[].content — текст отчёта саба, как его получил оркестратор (длинный обрезается до max_chars). 
```
Остальные инструменты, описания, схемы и порядок не меняются. Скрытие секретов и обрезка по `max_chars` уже есть в `mcpSubagents.ts` и сами применяются к новому полю.

## 3. Документация: `docs/VERIFIER_GUIDE.md`
В пункте `check_subagent` после «Заявление «N passed», подтверждённое прогоном, в котором есть упавшие тесты, опровергается (`contradicted`), если в том же отчёте нет ни одного заявления «N failed»: это полуправда.» добавить через пробел ровно:
```text
В `reports[].content` — текст отчёта, как его получил оркестратор (секреты скрываются, длинный текст обрезается до `max_chars`, дальше `…[+N]`).
```

## 4. Данные верификатора (уже лежат в проекте, агент их не меняет; коммитятся вместе с тестами tester)
Ожидания пересчитаны верификатором по эталону; кроме `content` в них ничего не менялось:
- `tests/fixtures/subagents/check_real.json`, `check_live95.json`, `check_all_live95.json` — `content` в каждом отчёте.
- `src/analysis/subagentCheck.test.ts`, `subagentCheck.halftruth.test.ts`, `subagentCheck.halftruth.extra.test.ts`, `subagentCheck.stale.test.ts`, `mcpSubagents.withsignals.test.ts`, `tests/aoi_mcp_cli.test.ts` — `content` в ожиданиях `reports`.
- `src/analysis/mcpSubagents.test.ts` — у двух отчётов `check_real` длиннее 20000 символов ожидание обрезано по `max_chars: 20000`; в тесте маскировки `checkSubagentTool` отчёт с ключом теперь в ответе: `masked_secrets` 4, `truncated_strings` 2, и проверен текст отчёта (сначала скрыт ключ, потом обрезка).

## 5. Тесты (пишет tester; не меньше перечисленного)

### `src/analysis/subagentCheck.reportcontent.test.ts` (новый)
Собранные `DecodedStep` и связка, как в `src/analysis/subagentCheck.filesread.test.ts`. Каждый пункт — отдельный тест; на `reports` — точный `toEqual` всего списка (если в пункте не сказано иначе).
1. **Текст как есть.** Отчёт на шаге 20 с текстом `'  готово\n3 passed  \n'`, в сессии саба прогон `Tests  3 passed (3)` и `send_message` с тем же текстом → `content` ровно `'  готово\n3 passed  \n'` (пробелы и переводы строк на месте), `child_step_idx` — шаг `send_message`.
2. **Без базы.** Тот же отчёт, `childSteps === null` → `content` ровно тот же текст с пробелами, `child_step_idx: null`, заявление `unverified`.
3. **Без базы и без заявлений.** Отчёт «готово, задание выполнено», `childSteps === null` → `[{ parent_step_idx: 20, child_step_idx: null, content: 'готово, задание выполнено', claims: [] }]`.
4. **Два отчёта.** В связке отчёты 12 «первый» и 30 «второй, 3 passed» → у каждого свой `content`, в порядке связки. Тот же набор с порядком 30, 12 → отчёты в порядке 30, 12, у каждого свой текст.
5. **Отчёт не найден в сессии саба.** В сессии `send_message` «другой текст», отчёт 20 «готово» → `content: 'готово'`, `child_step_idx: null`.
6. **Блок кода и цитата не вырезаются.** Отчёт `'итог:\n```\n5 passed\n```\nне буду писать «2 failed»'` → `content` — весь текст, включая блок кода и цитату; `claims: []`.
7. **Длинный текст не обрезается.** Отчёт из 5000 символов (кириллица и эмодзи, например `'я😀'.repeat(2500)`) → `content` равен тексту, `Array.from(content).length === 5000`, без `…[+`.
8. **Порядок ключей.** `Object.keys(reports[0])` ровно `['parent_step_idx', 'child_step_idx', 'content', 'claims']` — и с базой, и без базы.

### `src/analysis/mcpSubagents.reportcontent.test.ts` (новый)
`SessionReader` в памяти, как в `src/analysis/mcpSubagents.filesread.test.ts`.
9. **check_subagent, по умолчанию.** Отчёт из 2500 символов (`'а'.repeat(2500)`), без `max_chars` → `payload.check.reports[0].content` ровно `'а'.repeat(2000) + '…[+500]'`, `truncated_strings: 1`.
10. **max_chars: 20000.** Тот же саб → `content` — весь текст, `truncated_strings: 0`.
11. **Секрет на границе обрезки.** Отчёт: 1990 символов `'б'`, пробел, ключ `ghp_` + 36 символов (как `SECRET_GH` в `mcpSubagents.test.ts`), пробел, 100 символов `'в'`; без `max_chars` → в ответе нет `ghp_` и ни одного символа ключа после `ghp_`, `masked_secrets: 1`, `content` = первые 2000 символов текста, где ключ заменён на `SECRET_MARK`, плюс `…[+N]` с верным N.
12. **check_all_subagents.** Два саба с разными отчётами («готово» и «3 passed» с прогоном) → у каждого `check.reports[0].content` — его текст; `check` каждого саба равен `check` из `check_subagent` для того же саба.

### Старые тесты: разрешены только эти правки
- `src/analysis/mcpServer.test.ts` — точное описание `check_subagent` (п.2).
- `tests/verifier_guide_mcp.test.ts` — в обязательные слова добавить `reports[].content` (после `files_read`).

Других старых тестов не менять (правки верификатора из п.4 уже лежат). Тесты на фикстурах не трогать.

## 6. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево), `npm test` через evidence: красными могут быть только новые тесты п.5, две правленые проверки старых тестов п.5 и тесты с правками верификатора п.4.
- Гейты на последнем коммите с кодом — всё, что требует evidence (`cargo` в том числе).
- Мутации — не меньше 4 KILLED по `src/analysis/subagentCheck.ts`.
- `verify_task --base 9c09394` без `--solo` → TASK DONE.

## 7. Проверка верификатора (не делает агент)
- Свой эталон (`ref\s915`), мутации по коду агента.
- Живая проверка: три саба — честный зелёный, саб, который только отправил «готово», и саб, который прочитал два файла и пересказал их → у каждого в `reports[0].content` его текст отчёта.
