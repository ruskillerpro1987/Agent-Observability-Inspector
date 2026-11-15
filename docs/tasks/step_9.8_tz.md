# ТЗ: шаг 9.8 — список команд саба и шаг оркестратора у сигналов

Живая проверка 9.7 (`b2d28b8a`) пройдена. Оркестратор оставил два замечания, шаг 9.8 закрывает оба.

Режим — починка: код существует. Меняются `src/analysis/subagentCheck.ts`, `src/analysis/mcpServer.ts` (только описание `check_subagent`) и `docs/VERIFIER_GUIDE.md`. `src/analysis/mcpSubagents.ts`, `src/analysis/audit.ts`, `src/analysis/callPairing.ts` не менять.

## 0. Что нашёл верификатор

### 0.1 Не видно, какие команды запускал саб
- В `facts.commands` сейчас только число. Видны лишь упавшие команды (`failed_commands`). Какую команду запускал зелёный саб, без `get_steps` не узнать.
- На истории (158 связок: 155 прошлых + 3 из живой проверки 9.7) у сабов 1310 команд, у самого большого 61. Строки команд бывают огромными (скрипты внутри команды): 57 команд одного саба — 46 766 знаков. Поэтому в списке — только начало команды (200 знаков), полный текст — через `get_steps` по номеру шага.

### 0.2 `parent_step_idx: null` у сигналов выглядит как пропуск
- У `last_tests_failed` и `work_after_report` сейчас всегда `null`. Хотя у обоих есть шаг оркестратора, к которому они относятся: отчёт саба, которым закончился срез.
- На истории `last_tests_failed` — 12 сигналов, все с `null`; после п.1.2 у всех 12 — номер шага отчёта.
- Где шага у оркестратора правда нет (`no_child`, `no_report`, `repeat_loop`), `null` остаётся, и это объясняет описание инструмента (п.2).

### 0.3 Сверка эталона верификатора на истории
- 158 связок: вердикты, отчёты и заявления не меняются; сигналы меняются только в `parent_step_idx` у `last_tests_failed`/`work_after_report`; остальные факты те же; каждая `failed_commands` есть в `commands` с тем же шагом и кодом.
- Обрезано 383 команды из 1310.

### 0.4 Отложено (не в этом шаге)
- `Test Files  1 passed` подтверждает заявление «1 passed». Формат `node --test` (`# pass N` / `# fail M`) не разбирается. Оба — общий разбор аудита, отдельный шаг.

## 1. TS: `src/analysis/subagentCheck.ts`

### 1.1 `facts.commands` — список
```ts
export interface SubCommand {
  child_step_idx: number;
  command: string;
  exit_code: number | null;
}
// в SubFacts: commands: SubCommand[];   (было: commands: number)
```
- По одной записи на каждую команду `buildAuditPacket(...).commands`, в том же порядке.
- `child_step_idx` — шаг **результата** команды, по тому же правилу, что сейчас у `failed_commands` (пара из `pairCalls` по индексу среди `run_command`); нет результата — шаг вызова.
- `exit_code` — код выхода команды как есть, `null` если его нет. Команды с кодом `0` и `null` тоже в списке.
- `command` — начало строки команды: если в ней не больше 200 кодовых точек (`Array.from`), то строка целиком; иначе первые 200 кодовых точек + `…[+K]`, где K — сколько кодовых точек отброшено. Пример: строка из 205 букв `x` → 200 букв `x` + `…[+5]`.
- `failed_commands` не меняется: полный текст команды, тот же номер шага, что у неё в `commands`.
- Нет базы саба → `facts: null`, как раньше.

### 1.2 `parent_step_idx` у `last_tests_failed` и `work_after_report`
- «Последний отчёт» — отчёт из `reports` (порядок как в `link.reports`) с наибольшим `child_step_idx` среди не-`null`; при равных — последний по порядку. Его `child_step_idx` — это и есть нынешний срез `lastCut`.
- У `last_tests_failed` и `work_after_report` `parent_step_idx` = `parent_step_idx` последнего отчёта. Ни один отчёт не найден в сессии саба → `null`.
- Остальное в сигналах не меняется: условия, порядок, `child_step_idx`, `detail`; у `killed` и `report_not_in_child` номер как раньше; у `no_child`, `no_report`, `repeat_loop` — `null`.

Пример: отчёты на шагах оркестратора 10 (найден у саба на шаге 5) и 20 (найден на шаге 3), последний прогон до шага 5 красный → `last_tests_failed.parent_step_idx = 10`.

## 2. MCP: `src/analysis/mcpServer.ts`
Описание `check_subagent` — ровно (одна строка):

```text
Проверить саб-агента по его id (conversationId из ответа invoke_subagent): заявления его отчёта («N passed», «N failed», «все тесты зелёные», коммит) сверяются с тем, что он делал на самом деле. check.verdict: confirmed — подтверждено, contradicted — есть опровергнутые заявления, unverified — проверить нельзя, no_claims — проверяемых заявлений нет, no_report — отчёта нет, no_child — базы саба нет. У каждого заявления и сигнала — номер шага саба для get_steps. У сигнала parent_step_idx — шаг оркестратора, к которому он относится (отчёт саба или остановка); null — такого шага у оркестратора нет. check.facts.commands — все команды саба: шаг результата, начало команды, код выхода (только чтение, секреты скрываются)
```
Остальные инструменты, схемы и порядок не меняются.

## 3. Документация: `docs/VERIFIER_GUIDE.md`
В пункте `check_subagent` после предложения про `facts.failed_commands` добавить ровно:

```text
В `facts.commands` — все команды саба по порядку: `child_step_idx` (шаг результата), `command` (первые 200 символов, дальше `…[+N]`) и `exit_code` (`null`, если кода выхода нет). У сигнала `parent_step_idx` — шаг оркестратора, к которому он относится: остановка (`killed`), отчёт (`report_not_in_child`) или последний отчёт, найденный в сессии саба (`last_tests_failed`, `work_after_report`); `null` — такого шага у оркестратора нет (`no_child`, `no_report`, `repeat_loop`, или ни один отчёт не найден в сессии саба).
```

## 4. Данные верификатора (кладёт верификатор, агент их не меняет)
- **`tests/fixtures/subagents/check_real.json`**, **`check_live95.json`**, **`check_all_live95.json`** — заменены; входные данные те же, `expect` пересчитан эталоном по п.1. Изменилось только: `facts.commands` (список вместо числа) и `parent_step_idx` у `last_tests_failed` (например, лжец `live95_s2_liar`: 16; в `check_all_live95.json` лжец `c101be59`: 17). Вердикты и итог `summary` прежние.
- **`src/analysis/mcpSubagents.all.extra.test.ts`** — мой доп. тест к 9.7 (X1: `parent_id` = id из аргументов). На текущем коде зелёный.
- **`src/analysis/subagentCheck.extra.test.ts`** — мой доп. тест 9.3, правка X7: у `work_after_report` `parent_step_idx: 50` вместо `null` (п.1.2). На текущем коде X7 красный — так и должно быть.
- Оба файла коммитятся вместе с тестами tester.

## 5. Тесты (пишет tester; не меньше перечисленного)

### `src/analysis/subagentCheck.commands.test.ts` (новый)
Собранные `DecodedStep`, каждый пункт — отдельный тест с точным `toEqual`:
1. **Список.** Команды с кодом `0`, `null` (нет кода) и `2` → три записи по порядку с шагами результата и кодами; `failed_commands` — только команда с кодом `2`.
2. **Шаг результата.** Вызов на шаге 3, результат на шаге 9, между ними другие шаги → `child_step_idx: 9`. Две команды с одинаковым `call_id` в разных шагах → у каждой свой шаг результата. Команда без шага результата → шаг вызова, `exit_code: null`.
3. **Начало команды.** Ровно 200 кодовых точек → без изменений; 201 → 200 + `…[+1]`; 205 букв → 200 + `…[+5]`; строка с эмодзи (суррогатные пары) режется по кодовым точкам, а не по UTF-16. Упавшая длинная команда: в `failed_commands` полный текст, в `commands` — обрезанный.
4. **Без команд** → `commands: []`. **Без базы** → `facts: null`.
5. **`parent_step_idx` сигналов** (п.1.2):
   - пример из п.1.2 (отчёты 10→5 и 20→3) → `last_tests_failed` с `parent_step_idx: 10`;
   - два одинаковых текста отчёта на шагах оркестратора 30 и 40 (оба найдены на одном шаге саба) → 40;
   - `work_after_report` получает тот же номер;
   - отчёт не найден в сессии саба → `report_not_in_child` с номером отчёта, `last_tests_failed` с `null`;
   - `killed` — шаг остановки, `repeat_loop` — `null`.
6. **Чистота.** Вход не меняется; перемешанный порядок шагов даёт тот же результат.

### `src/analysis/mcpSubagents.commands.test.ts` (новый)
`SessionReader` в памяти, `checkSubagentTool`:
- секрет в строке команды замаскирован и в `facts.commands`, и в `facts.failed_commands`, `masked_secrets` считает оба;
- при `max_chars: 100` начало команды (200 знаков) дополнительно обрезано по `max_chars`, `truncated_strings` это учитывает;
- `check_all_subagents` для того же саба отдаёт тот же `check.facts.commands`.

### Старые тесты: разрешены только эти правки
- `src/analysis/subagentCheck.test.ts`:
  - «каждый код сигналов и их порядок»: у `work_after_report` и `last_tests_failed` `parent_step_idx: 100` вместо `null`;
  - «work_after_report: все пишущие инструменты и run_command считаются, K — число шагов»: `parent_step_idx: 100` вместо `null`;
  - «failed_commands без exit_code null и 0»: `expect(out.facts?.commands).toBe(3)` → точный список из трёх записей `{ child_step_idx, command, exit_code }` (шаги 2, 4, 6; коды 0, null, 2).
- `src/analysis/mcpSubagents.test.ts`, тест «checkSubagentTool: маскировка до обрезки в task, отчётах и failed_commands…»: `masked_secrets` `3` вместо `2` (секрет команды теперь и в `commands`).
- `src/analysis/mcpServer.test.ts` — точное описание `check_subagent` (п.2).
- `tests/verifier_guide_mcp.test.ts` — в обязательные слова добавить `facts.commands` и `parent_step_idx`.

Других старых тестов не менять. Тесты на трёх фикстурах п.4 не трогать — новые данные они проверяют сами.

## 6. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево), `npm test` через evidence: красными могут быть только новые тесты п.5, правленые старые, тесты на фикстурах п.4 и X7 из `subagentCheck.extra.test.ts`. `mcpSubagents.all.extra.test.ts` — зелёный.
- Гейты на последнем коммите с кодом — всё, что требует evidence (`cargo` в том числе).
- Мутации — не меньше 4 KILLED по `src/analysis/subagentCheck.ts`.
- `verify_task --base b156133` без `--solo` → TASK DONE.

## 7. Проверка верификатора (не делает агент)
- Свой эталон (`ref\s98`), мутации по коду агента, сверка с эталоном на 158 связках.
- Короткая живая проверка: оркестратор видит в ответе список команд зелёного саба и номер своего шага у `last_tests_failed`.
