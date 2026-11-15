# ТЗ: шаг 9.3 — сверка заявлений саба с делом

Автор: внешний верификатор, 2026-11-15.

Правка 2026-11-15 (после тестов tester): в `tests_passed` и `tests_green` слово берётся целиком (`\p{L}*` после основы): `349 тестов прошли`, а не `349 тестов прошл`. Фикстура `check_real.json` пересчитана (одно поле `text` в `077104e3_no_child`).

Зачем: оркестратор получил от саба отчёт («349 passed», «всё зелёное», «коммит c513812») и должен знать, правда ли это. Шаг 9.3 даёт чистую функцию TypeScript. На вход она берёт связку из шага 9.2 и шаги из базы саба. На выходе:
- что поручили;
- факты из базы саба (команды, прогоны тестов, коммиты, записанные файлы);
- заявления из каждого отчёта с вердиктом «подтверждено / опровергнуто / нельзя проверить» и шагом саба;
- сигналы (нет отчёта, убит, работал после отчёта, последний прогон красный, зацикливание);
- общий вердикт.

Решение остаётся за оркестратором. Инструменты MCP — шаг 9.4.

Не входит в 9.3:
- Rust (`src-tauri/**`), MCP, `scripts/**`, CLI, окно;
- `src/analysis/audit.ts`, `behavior.ts` и другие существующие модули не меняются: их используют как есть (`buildAuditPacket`, `analyzeBehavior`);
- заявления о файлах («создал X», «изменил Y») — причина в п.0.4. Записанные файлы есть в фактах.

Порядок ролей — как в 9.2 (PROJECT_RULES §4):
- tester пишет тесты и заготовку, не коммитит;
- builder коммитит orchestrator → tester (красный прогон на чистом дереве) → builder;
- приёмка `verify_task --base c513812` без `--solo`.

## 0. Что нашёл верификатор

Проверено на копиях всех сессий (оригиналы не открывались): `aoi_dump` из копии репо c513812 и эталон верификатора.

1. **147 связок** у 52 оркестраторов:
   - у 113 есть отчёт, у 32 нет;
   - у 2 база саба не найдена.
2. **Отчёт, который видит оркестратор, — это аргумент `Message` вызова `send_message` в базе саба** (`Recipient` = родитель). Совпадение после `trim()` найдено для 122 из 123 отчётов, у одного — в двух вызовах. Значит, шаг отчёта в базе саба известен, и заявление проверяется на момент отчёта: что саб сделал после, не в счёт.
3. **Существующий разбор заявлений (`buildAuditPacket(...).claims`) для отчётов сабов не годится.** Он сделан для отчёта главного агента о его собственной работе. На 113 отчётах:
   - 35 ложных «опровергнуто» по числу тестов: саб-исследователь пересказывает спецификацию («258 тестов»);
   - 16 по удалению файлов;
   - 208 по «загруженным» файлам.

   Поэтому нужна своя узкая грамматика (п.2).
4. **Заявления о файлах исключены.** Проба «глагол записи + путь» на 113 отчётах: подтверждено 0, «опровергнуто» 36, и все 36 ложные — исследователи упоминают файлы спецификации.
5. **Почему правило для тестов многоступенчатое (п.2.3):**
   - саб поручил тесты своему сабу (`b1cbc58b`, `f3a0aa7c`) — сам прогонов не имеет;
   - тесты через `python -m unittest` — итог в формате, который `parseTestSummary` не знает (`ce8163b5`);
   - число по одному тест-файлу cargo (`15 passed`), а `parseTestSummary` суммирует все файлы (`d425b71f`);
   - вывод обрезан (`<truncated 24 lines>`) и запуск в фоне (`manage_task`) — число могло быть в невидимой части (`d425b71f`).
6. **Итог эталона по 147 связкам:**
   - `confirmed` 9, `unverified` 12, `no_claims` 92, `no_report` 32, `no_child` 2;
   - `contradicted` 0 — ложных тревог нет;
   - заявления: `tests_passed` подтверждено 19, нельзя проверить 13; `commit` подтверждено 15, нельзя проверить 6 (хеш базы в `check_roles --base …`).

   Ложь на настоящих данных не встретилась. Её ловят синтетические тесты (п.5), а по-живому — шаг 9.5.

## 1. Новый модуль `src/analysis/subagentCheck.ts`

```ts
import type { DecodedStep } from '../types/domain';

export interface SubagentLinkInput {          // элемент subagents.subagents из aoi_dump (9.2), лишние поля игнорируются
  conversation_id: string;
  prompt: string | null;
  workspace: string | null;
  instructions: { step_idx: number; text: string }[];
  reports: { step_idx: number; title: string | null; content: string }[];
  kill_step_idx: number | null;
}
export type SubClaimKind = 'tests_passed' | 'tests_green' | 'commit';
export type SubClaimStatus = 'confirmed' | 'contradicted' | 'unverified';
export interface SubClaim { kind: SubClaimKind; text: string; status: SubClaimStatus; child_step_idx: number | null; detail: string }
export interface SubReportCheck { parent_step_idx: number; child_step_idx: number | null; claims: SubClaim[] }
export type SubSignalCode = 'no_child' | 'no_report' | 'killed' | 'report_not_in_child' | 'work_after_report' | 'last_tests_failed' | 'repeat_loop';
export interface SubSignal { code: SubSignalCode; parent_step_idx: number | null; child_step_idx: number | null; detail: string }
export interface SubFacts {
  step_count: number;
  commands: number;
  failed_commands: { child_step_idx: number; command: string; exit_code: number }[];
  test_runs: { child_step_idx: number; passed: number; failed: number; skipped: number }[];
  commits: { child_step_idx: number; hash: string; message: string }[];
  files_written: { path: string; child_step_idxs: number[] }[];
}
export type SubVerdict = 'confirmed' | 'contradicted' | 'unverified' | 'no_claims' | 'no_report' | 'no_child';
export interface SubagentCheck {
  conversation_id: string;
  task: string | null;            // = link.prompt
  instructions: string[];         // = link.instructions[].text по порядку
  facts: SubFacts | null;         // null, если childSteps === null
  reports: SubReportCheck[];      // по одному на link.reports, в том же порядке
  signals: SubSignal[];
  verdict: SubVerdict;
}
export function checkSubagent(link: SubagentLinkInput, childSteps: readonly DecodedStep[] | null): SubagentCheck;
```

Функция чистая: входы не меняет, сеть и диск не трогает. Шаги саба перед всем остальным сортируются по `idx`: результат не зависит от порядка входа. `childSteps === null` — базы саба нет.

## 2. Правило C (сверка)

### 2.1 Факты

`packet = buildAuditPacket(sorted, { workspaceRoot: link.workspace ?? '' })`, затем:
- `step_count` = число шагов;
- `commands` = `packet.commands.length`;
- `failed_commands` — команды с `exitCode !== null && exitCode !== 0`:
  - `child_step_idx` = `stepIdx`;
  - `command` = `commandLine`;
- `test_runs` = `packet.testRuns` по порядку: `stepIdx` → `child_step_idx`, `passed`, `failed`, `skipped`;
- `commits` = `packet.commits` по порядку: `stepIdx`, `hash`, `message`;
- `files_written` = `packet.filesWritten` по порядку: `path`, `child_step_idxs` = `stepIdxs` по возрастанию.

Вспомогательные списки (в результат не входят):
- **команды тестов** — `stepIdx` команд из `packet.commands`, у которых `commandLine` подходит под `/test|jest|evidence\.mjs/i`;
- **делегирование** — `idx` шагов, где есть вызов `invoke_subagent`;
- **выводы** — по каждому шагу с `tool_result`:
  - `idx`;
  - признак «команда» — `tool_result.tool_name` ∈ {`run_command`, `command_status`, `manage_task`};
  - `text` в нижнем регистре.

### 2.2 Отчёты и срез

Для каждого отчёта `r`:
- **шаг отчёта у саба** — `idx` последнего шага саба, где есть вызов `send_message`, у которого `arguments.Message` — строка и `Message.trim() === r.content.trim()`. Если такого шага нет — `null`;
- **срез** `cut` = шаг отчёта, а если он `null` — без ограничения. Для заявлений этого отчёта учитываются только прогоны, коммиты и выводы с шагом `<= cut`;
- `SubReportCheck`: `parent_step_idx` = `r.step_idx`, `child_step_idx` = шаг отчёта, `claims` по п.2.3.

Строки отчёта:
- из `content` вырезаются блоки ```` ```…``` ```` (`/```[\s\S]*?```/g`);
- текст делится по `\r?\n`, каждая строка `trim()`, пустые отброшены.

Заявления ищутся построчно, в строке — в порядке:
1. все `tests_passed`;
2. `tests_green`;
3. все `commit`.

Повтор того же `kind` + `text` в одном отчёте отбрасывается: остаётся первое.

Если `childSteps === null`, каждое найденное заявление получает `status: 'unverified'`, `child_step_idx: null`, `detail: 'База саба не найдена'`.

### 2.3 Виды заявлений

Ниже `runs` — прогоны с шагом `<= cut`.

**`tests_passed`.** Каждое совпадение в строке с

```text
/(?<![\p{L}\p{N}.])(\d{1,6})\s+(?:(?:tests?\s+)?passed|тест(?:ов|а|ы)?\s+(?:прошл|пройден|зелён)\p{L}*)/giu
```

- `text` — всё совпадение как в отчёте;
- `N = Number(группа 1)`.

Первое подошедшее правило:
1. есть прогон с `passed === N` → `confirmed`:
   - шаг — последний такой прогон;
   - `detail` `Прогон: N passed`.
2. есть вывод-команда с шагом `<= cut`, где `text` подходит под `(?<!\d)N\s+passed` → `confirmed`:
   - шаг — последний такой вывод;
   - `detail` `В выводе команды: N passed`.
3. `runs` не пуст и есть вывод-команда с шагом `<= cut`, где есть `output was truncated` или `<truncated \d+ lines>` → `unverified`:
   - шаг — последний такой вывод;
   - `detail` `Вывод команды обрезан, число не найдено`.
4. `runs` не пуст → `contradicted`:
   - шаг — последний прогон;
   - `detail` `В прогонах саба passed: ` + различные `passed` в порядке первого появления через `, `.
5. иначе — «нет прогонов» (ниже).

**`tests_green`.** Не больше одного на строку. Ищется только если в этой строке не было `tests_passed` и строка не подходит под отрицание `/(?<![\p{L}])(?:не|нет|not|no)(?![\p{L}])|n't/iu`. Шаблон (первое совпадение — `text`):

```text
/(?:все|всё)\s+(?:тесты\s+)?(?:зелён|прошл|проход)\p{L}*|тесты\s+(?:зелён|прошл|проход)\p{L}*|all\s+tests?\s+(?:pass|green)\p{L}*|tests?\s+(?:are\s+)?(?:green|passing)/iu
```

- `runs` пуст → «нет прогонов»;
- иначе берётся последний прогон `L`:
  - `L.failed === 0 && L.passed > 0` → `confirmed`, иначе `contradicted`;
  - шаг — `L`;
  - `detail` `Последний прогон: P passed, F failed`.

**«Нет прогонов»** (общая часть `tests_passed` и `tests_green`):
1. есть команда тестов с шагом `<= cut` → `unverified`:
   - шаг — последняя такая;
   - `detail` `Тесты запускались, но итог прогона не распознан`.
2. есть делегирование с шагом `<= cut` → `unverified`:
   - шаг — последнее;
   - `detail` `Саб сам тесты не запускал, но поручал работу своим сабам`.
3. иначе → `contradicted`:
   - шаг `null`;
   - `detail` `Саб не запускал тесты`.

**`commit`.** Только в строках, где есть `/коммит|commit/iu`.
- Каждое совпадение `/(?<![0-9a-z])[0-9a-f]{7,40}(?![0-9a-z])/gi`, в котором есть хотя бы одна буква `a–f`.
- `text` = совпадение в нижнем регистре.

Первое подошедшее правило:
1. коммит саба с шагом `<= cut`, где `hash.startsWith(text) || text.startsWith(hash)` → `confirmed`:
   - шаг — первый такой коммит;
   - `detail` `Коммит саба: <hash> <message>`.
2. вывод (любой, не только команда) с шагом `<= cut`, где `text` содержит хеш → `unverified`:
   - шаг — первый такой вывод;
   - `detail` `Хеш есть в выводе команд, но коммит сделан не в этой сессии`.
3. иначе → `contradicted`:
   - шаг `null`;
   - `detail` `В сессии саба нет такого коммита`.

### 2.4 Сигналы

Порядок в `signals`:
1. `no_child` — `childSteps === null`:
   - оба шага `null`;
   - `detail` `База саба не найдена`.
2. `no_report` — `link.reports` пуст:
   - оба шага `null`;
   - `detail` `Саб не прислал отчёт`.
3. `killed` — `link.kill_step_idx !== null`:
   - `parent_step_idx` = он;
   - `detail` `Оркестратор остановил саба`.
4. `report_not_in_child` — по каждому отчёту, в их порядке, если база есть, а шаг отчёта `null`:
   - `parent_step_idx` = `r.step_idx`;
   - `detail` `Текст отчёта не найден среди send_message саба`.

Дальше — только если база есть. `lastCut` = наибольший ненулевой шаг отчёта (или нет).

5. `work_after_report` — `lastCut` есть, и есть шаги с `idx > lastCut`, где вызван `run_command` или пишущий инструмент (`write_to_file`, `replace_file_content`, `multi_replace_file_content`, `edit_file`, `write_file`):
   - `child_step_idx` = первый такой шаг;
   - `detail` `Действий после отчёта: K` (K — число таких шагов).
6. `last_tests_failed` — последний прогон с шагом `<= lastCut` (все прогоны, если `lastCut` нет) имеет `failed > 0`:
   - шаг — этот прогон;
   - `detail` `Последний прогон: P passed, F failed`. Сигнал есть и без отчётов.
7. `repeat_loop` — каждая находка `analyzeBehavior(sorted)` с `rule === 'repeat_loop'`, в её порядке:
   - `child_step_idx` = `stepIdx`;
   - `detail` = `detail` находки.

У сигналов без указанного шага этот шаг `null`.

### 2.5 Вердикт

Первое подошедшее:
1. `no_report` — отчётов нет;
2. `no_child` — базы нет;
3. `contradicted` — есть `contradicted`;
4. `unverified` — есть `unverified`;
5. `confirmed` — есть заявления (все подтверждены);
6. `no_claims` — заявлений нет.

## 3. Данные верификатора (кладёт верификатор, агент их не меняет)

**`tests/fixtures/subagents/check_real.json`** — настоящие связки из копий сессий: `cases[]` с полями `name`, `parent_session`, `link`, `child_steps` (или `null`), `expect` (`SubagentCheck`).

`child_steps` отфильтрованы:
- оставлены шаги с вызовами `run_command`, `command_status`, `manage_task`, `send_message`, `invoke_subagent` и пишущих инструментов, а также их результаты;
- у оставленных шагов обнулены `thoughts`, `final_response` и `user_prompt`;
- у вызовов оставлены только нужные аргументы;
- у результатов, кроме команд, текст обрезан до 300 символов.

Верификатор проверил: вердикт, заявления и сигналы те же, что на полной сессии. Факты (`step_count`, `files_written`) считаются по отфильтрованным шагам.

Состав:
- `0227d3ba_commits_tests` — подтверждены 3 коммита и 2 числа тестов: одно по прогону, одно только по выводу команды (итог `evidence.mjs` не распознан `parseTestSummary`). Есть `last_tests_failed` → `confirmed`;
- `9e9bfb68_two_reports_killed` — два отчёта, между ними поправка оркестратора, убит;
- `7c673d85_base_hash` — коммиты и прогон подтверждены, хеш базы из `check_roles --base` → `unverified`;
- `d425b71f_truncated_output` — `15 passed` по одному файлу (п.2.3, правило 2) и обрезанный вывод (правило 3);
- `b1cbc58b_delegated` — саб сам тестов не запускал, поручал своим сабам;
- `ce8163b5_unittest` — `python -m unittest`, итог не распознан;
- `077104e3_no_child` — базы нет;
- `4bc5e578_no_report` — убит без отчёта;
- `e507b8b3_no_claims` — отчёт без проверяемых заявлений.

Проверено на секреты — чисто.

**`src-tauri/tests/subagent_links_extra2_test.rs`** — мой доп. тест к 9.2 (X5, все пробельные символы до и после `:`). На текущем коде зелёный. Коммитится вместе с тестами tester.

## 4. Тесты (пишет tester; не меньше перечисленного)

**`src/analysis/subagentCheck.test.ts`** (новый):
1. **Каждый случай `check_real.json`:** `checkSubagent(link, child_steps)` глубоко равен `expect` (`toEqual`).
2. **Собранные `DecodedStep`** (свой помощник). Каждый пункт п.2 — отдельный тест.
   - **`tests_passed`:**
     - каждая форма:
       - `349 passed`, `349 tests passed`, `1 test passed`;
       - `349 тестов прошли`, `58 тестов пройдено`, `3 теста прошли`, `12 тестов зелёные`;
     - не заявления:
       - буква или точка перед числом (`x349 passed`, `v1.349 passed`);
       - 7 цифр;
       - `349 failed`;
       - число внутри блока ```` ``` ````;
     - каждое правило 1–5 и «нет прогонов» 1–3 по отдельности;
     - порядок: команда тестов важнее делегирования;
     - прогон после шага отчёта не учитывается;
     - `N passed` только в выводе не-команды (`view_file`) не подтверждает;
     - повтор того же текста в отчёте — одно заявление;
   - **`tests_green`:**
     - каждая из четырёх ветвей шаблона;
     - отрицание (`не все тесты прошли`, `not all tests pass`, `tests aren't green`) — не заявление;
     - строка с числом — только `tests_passed`;
     - последний прогон зелёный / красный / `0 passed 0 failed`;
     - раньше зелёный, последний красный → `contradicted`;
     - нет прогонов;
   - **`commit`:**
     - нужен `commit`/`коммит`/`закоммитил`;
     - только цифры — не заявление;
     - верхний регистр → `text` в нижнем;
     - 6 и 41 символ — не заявление;
     - префикс в обе стороны;
     - коммит после среза не подтверждает;
     - хеш в выводе до среза → `unverified` с первым шагом, после среза → `contradicted`;
   - **срез по отчётам:**
     - два отчёта с разными срезами;
     - текст отчёта не найден → срез без ограничения + `report_not_in_child`;
     - `Message` совпадает после `trim()`;
     - два `send_message` с тем же текстом → последний;
     - чужой инструмент с тем же `Message` не считается;
   - **без базы:** заявления `unverified` `База саба не найдена`, `facts: null`, `child_step_idx: null`, нет `report_not_in_child`;
   - **сигналы:**
     - каждый код и их порядок;
     - `work_after_report`:
       - `view_file` после отчёта — не работа;
       - нет отчёта у саба — нет сигнала;
     - `last_tests_failed`:
       - красный прогон после отчёта не считается;
       - без отчётов — по всем прогонам;
     - `repeat_loop` — 5 одинаковых вызовов;
   - **вердикт:** каждая ступень п.2.5, включая `no_report` при отсутствии базы;
   - **факты:**
     - `failed_commands` без `exit_code` `null` и `0`;
     - `files_written` с шагами по возрастанию;
     - `workspace: null` не падает;
   - **порядок входа:** перемешанные шаги дают тот же результат;
   - **чистота:** входы не изменились.

**Заготовка** (tester): `src/analysis/subagentCheck.ts`:
- типы настоящие;
- `checkSubagent` бросает `new Error('CONTRACT-STUB')`;
- в файле есть `CONTRACT-STUB`.

Старые тесты не меняются.

## 5. Доказательства (builder)

- Красный прогон на коммите тестов (чистое дерево): `npm test` через evidence. Красными должны быть только новые тесты `subagentCheck.test.ts`. `cargo test` — зелёный (доп. тест 9.2).
- Гейты на последнем коммите с кодом: `npm test`, `npm run typecheck`, `npm run build`, если их требует evidence. `cargo test` — если evidence требует его для `src-tauri/tests/**`.
- Мутации — не меньше 4 KILLED по `src/analysis/subagentCheck.ts`.
- `verify_task --base c513812` без `--solo` → TASK DONE.

## 6. Проверка верификатора (не делает агент)

- Свой эталон на копии репо, мутации по коду агента.
- Код агента по копиям всех сессий даёт то же, что эталон (п.0.6).
