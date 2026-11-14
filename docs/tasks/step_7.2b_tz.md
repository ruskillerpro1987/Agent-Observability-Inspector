# ТЗ: шаг 7.2-B — удобство окна: лента шагов и инспектор

Автор: внешний верификатор, 2026-11-14.

Шаг 7.2 разбит на две части:
- 7.2-A (закрыт, `2ba1518`): задание в декодере, список сессий, аудит с учётом задания.
- 7.2-B (это ТЗ): лента шагов и инспектор.

Не входит в 7.2-B:
- список сессий (`src/components/sidebar/**`), аудит (`src/components/audit/**`, `src/analysis/**`), декодер и весь Rust;
- оформление (тёмная тема, шрифты, иконки, раскладка как у IDE) — это 8.x.

Порядок ролей — как в 7.2-A (PROJECT_RULES §4):
- tester пишет тесты и заготовки, не коммитит;
- builder коммитит orchestrator → tester (красный прогон на чистом дереве) → builder;
- приёмка `verify_task --base <коммит перед первым коммитом шага>` без `--solo`.

## 0. Что нашёл верификатор

Осмотр окна и настоящих сессий (38 сессий агента, 2315 вызовов инструментов):
1. **Строка ленты не говорит, что сделано.**
   - У хода модели видно только имена инструментов (`read_file, read_file, run_command`), без файла и команды.
   - У результата видно только имя инструмента. Какой файл прочитан и какая команда выполнена — не видно.
   - Ошибка, отменённая команда и ненулевой код выхода в ленте не отличаются от успешных.
2. **Лента редкая**: строка 56 px + зазор 8 px, около 14 шагов на экран. В строке почти всегда «Статус: выполнен» — лишний шум.
3. **Вызов и результат разнесены.** Вызов лежит в шаге хода модели, результат — в отдельном шаге `ToolResult`, связь — `call_id` (в настоящих данных у всех 2315 результатов есть свой вызов, `call_id` не повторяются). В инспекторе у результата не видно команды, у вызова не видно результата.
4. **Инспектор узкий** (360 px по умолчанию). На вкладке «Обзор» вывод обрезан до 300 символов, и нет пути к полному выводу, кроме как догадаться открыть вкладку «Результат».

## 1. Модуль `src/components/stream/stepSummary.ts` (новый, чистые функции)

```ts
import type { DecodedStep, StepType, ToolCallInfo, ToolResultInfo } from '../../types/domain';

export const SUMMARY_MAX = 200;
export const TARGET_ARG: Readonly<Record<string, string>>;
export const PATH_TOOLS: ReadonlySet<string>;

export interface CallRef { stepIdx: number; call: ToolCallInfo; }
export interface ResultRef { stepIdx: number; result: ToolResultInfo; }
export type CallIndex = ReadonlyMap<string, CallRef>;
export type ResultIndex = ReadonlyMap<string, ResultRef>;
export interface StepProblem { kind: 'error' | 'cancelled'; text: string; }

export function firstLine(text: unknown): string | null;
export function shortPath(path: string): string;
export function callTarget(call: ToolCallInfo): string | null;
export function callLabel(call: ToolCallInfo, short: boolean): string;
export function buildCallIndex(steps: readonly DecodedStep[]): CallIndex;
export function buildResultIndex(steps: readonly DecodedStep[]): ResultIndex;
export function stepTypeShort(t: StepType): string;
export function stepProblem(step: DecodedStep): StepProblem | null;
export function summaryOf(step: DecodedStep, calls?: CallIndex): string;
```

**`TARGET_ARG`** — главный аргумент инструмента (ровно эти 12 записей):

| инструмент | аргумент | путь? |
|---|---|---|
| `read_file`, `write_file`, `edit_file` | `Path` | да |
| `view_file`, `view_file_outline` | `AbsolutePath` | да |
| `write_to_file`, `replace_file_content`, `multi_replace_file_content` | `TargetFile` | да |
| `list_dir` | `DirectoryPath` | да |
| `run_command` | `CommandLine` | нет |
| `search_web` | `query` | нет |
| `read_url_content` | `Url` | нет |

`PATH_TOOLS` — 9 инструментов с «да».

**`firstLine(text)`:** не строка → `null`. Иначе строки по `/\r?\n/`, каждая с `trim()`; первая непустая, а если её нет — `null`.

**`shortPath(path)`:** `seg = path.split(/[\\/]+/).filter((s) => s !== '')`. Пусто → `path` как есть. Иначе последние два сегмента через `/` (один сегмент — он сам).
- `f:\AI\Antigravity\src\App.tsx` → `src/App.tsx`;
- `F:/a.txt` → `F:/a.txt`;
- `README.md` → `README.md`;
- `src/components/` → `src/components`;
- `\\` → `\\`.

**`callTarget(call)`:**
1. Если у `TARGET_ARG` есть собственный ключ `call.tool_name` (`Object.prototype.hasOwnProperty.call`), то `v = firstLine(call.arguments[TARGET_ARG[name]])`. `v !== null` → `v`.
2. Иначе `firstLine(call.arguments.toolSummary)` (может быть `null`).

**`callLabel(call, short)`:**
1. `short` и инструмент в `PATH_TOOLS` и `p = firstLine(arguments[TARGET_ARG[name]])` не `null` → `` `${name} ${shortPath(p)}` ``.
2. Иначе `t = callTarget(call)`: `null` → `name`, иначе `` `${name} ${t}` ``.

Подпись из `toolSummary` путём не считается и не сокращается.

**`buildCallIndex(steps)`:** проход по `steps` в порядке массива, внутри шага — по `tool_calls` по порядку. `call_id === ''` пропускается. При повторе `call_id` остаётся первый. Значение `{ stepIdx: step.idx, call }`.

**`buildResultIndex(steps)`:** то же для шагов с `tool_result !== null` (ключ `tool_result.call_id`, пустой пропускается, первый остаётся). Значение `{ stepIdx: step.idx, result }`.

**`stepTypeShort(t)`:** `UserPrompt` → `Задание`, `ModelTurn` → `Модель`, `ToolResult` → `Результат`, `IncomingMessage` → `Сообщение`, `{ Unknown: n }` → `` `Тип ${n}` ``, прочее → `` `Тип ${JSON.stringify(t)}` ``.

**`stepProblem(step)`** — по порядку, первое подходящее:
1. `r = step.tool_result`, если не `null`:
   - `r.exit_code !== null && r.exit_code !== 0` → `{ kind: 'error', text: `код ${r.exit_code}` }`;
   - `r.status === 7` → `{ kind: 'error', text: 'ошибка' }`;
   - `r.status === 6` → `{ kind: 'cancelled', text: 'отменён' }`.
2. `step.status === 7` → `{ kind: 'error', text: 'ошибка' }`; `step.status === 6` → `{ kind: 'cancelled', text: 'отменён' }`.
3. Иначе `null`. Код выхода `0` — не проблема.

**`summaryOf(step, calls)`** — первое непустое по порядку:
1. `firstLine(step.user_prompt)`;
2. `firstLine(step.final_response)`;
3. вызовы: `callLabel(c, true)` для каждого вызова с непустым `tool_name`, через `', '`;
4. результат (`tool_result !== null`):
   - `call_id !== ''` и `calls?.get(call_id)` найден → `callLabel(ref.call, true)`;
   - иначе `firstLine(tool_result.tool_name)`;
5. `firstLine(step.thoughts)` → `` `Размышления: ${строка}` ``;
6. `''`.

Итог длиннее `SUMMARY_MAX` → первые `SUMMARY_MAX` символов и `'…'`. Обрезается вся строка, вместе с приставкой «Размышления: ». `calls` не передан → пункт 4 берёт имя инструмента, как раньше. Функция не меняет шаг.

## 2. Лента

### 2.1 `StepRow.tsx`

- Константы: `ROW_HEIGHT = 28`, `ROW_GAP = 2`, `ROW_STRIDE = ROW_HEIGHT + ROW_GAP` (30).
- `SUMMARY_MAX` и `summaryOf` реэкспортируются из `stepSummary.ts` (старые импорты из `./StepRow` работают). Своих копий в `StepRow.tsx` нет.
- Новое необязательное свойство `calls?: CallIndex`; `summary = summaryOf(step, calls)`.

Строка — одна линия:

```tsx
<article className=… aria-label={`Шаг ${idx}`} tabIndex={0} title={summary || undefined}
  style={{ height: ROW_HEIGHT, boxSizing: 'border-box', overflow: 'hidden',
           display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap' }} …>
  <span className="step-row__idx">{step.idx}</span>
  <span className="step-row__type">{stepTypeShort(step.step_type)}</span>
  <span className="step-row__summary">{summary}</span>
  {problem && <span className={`step-row__problem step-row__problem--${problem.kind}`}>{problem.text}</span>}
</article>
```

- `problem = stepProblem(step)`.
- Атрибута `title` нет, если `summary === ''`.
- `step-row__head` и текста «Статус: …» в строке больше нет.
- Выбор (клик, Enter, пробел), `aria-current`, классы `step-row` / `step-row--selected` не меняются.
- Внутри строки нет `<pre>`, заголовков, областей и интерактивных элементов.

### 2.2 `StepStream.tsx`

- `calls = useMemo(() => buildCallIndex(steps), [steps])`, передаётся каждой `StepRow`. Хуки — до раннего выхода для пустого списка.
- Нижний отступ элемента ленты — `paddingBottom: ROW_GAP` (вместо литерала 8). Высота элемента — `ROW_STRIDE`, оценка — `ROW_STRIDE`, `OVERSCAN = 5` — как сейчас.

### 2.3 `src/App.css`

- `.step-row`: `padding: 3px 8px` (было `6px 10px`); остальное не меняется. Итог: 20 (строка) + 6 + 2 (рамка) = 28.
- Общее правило `.step-row__head, .step-row__summary` остаётся как есть.
- Новые правила, цвета только из токенов:

```css
.step-row__idx { flex: 0 0 auto; min-width: 3ch; text-align: right; color: var(--aoi-text-muted); font-variant-numeric: tabular-nums; }
.step-row__type { flex: 0 0 auto; color: var(--aoi-text-muted); font-size: 12px; }
.step-row__summary { flex: 1 1 auto; min-width: 0; }
.step-row__problem { flex: 0 0 auto; font-size: 12px; }
.step-row__problem--error { color: var(--aoi-error); }
.step-row__problem--cancelled { color: var(--aoi-cancelled); }
```

Существующее правило `.step-row__summary` (цвет `--aoi-text-muted`, `font-size: 13px`) остаётся. Новые свойства `flex` и `min-width` дописываются в него, отдельное второе правило с тем же селектором не заводится.

## 3. Инспектор

### 3.1 `StepCard.tsx`

- Новое необязательное свойство `onShowFullResult?: () => void`.
- Если текст результата длиннее `RESULT_PREVIEW_LIMIT` и свойство задано, сразу после абзаца «Показано 300 из N символов» (отдельным элементом, не внутри абзаца) идёт кнопка `<button type="button">Весь вывод</button>`. Нажатие вызывает `onShowFullResult()`.
- Без свойства или с коротким выводом кнопки нет.
- Остальное в карточке не меняется.

### 3.2 `StepInspector.tsx`

- Индексы по шагам сессии: `calls = buildCallIndex(details.steps)`, `results = buildResultIndex(details.steps)`, через `useMemo` от `details?.steps`. Хуки — до ранних выходов.

**«Обзор»:** `<StepCard step={step} onShowFullResult={() => setActiveTab('result')} />` — кнопка «Весь вывод» открывает вкладку «Результат».

**«Вызовы»:**
1. У шага есть свои вызовы → как сейчас.
2. Иначе, если у шага есть результат, его `call_id !== ''` и `calls.get(call_id)` найден → одна область «Вызов инструмента» с той же разметкой, что у своего вызова. Сразу после `<h4>` в ней идёт `<p>Шаг вызова: K</p>` (K = `ref.stepIdx`).
3. Иначе «Вызовов нет».

**«Результат»:**
1. У шага есть свой `tool_result` → как сейчас. Если его вызов найден в `calls`, сразу после `<h4>` идёт `<p>Вызов (шаг K): <code>{callLabel(ref.call, false)}</code></p>`.
2. Иначе, если у шага есть свои вызовы, то для каждого вызова по порядку:
   - результат найден (`call_id !== ''`, `results.get(call_id)`) → область «Результат вызова» с той же разметкой, что у своего результата (имя, id, статус, код выхода, строки, вывод, пометка «Показано…»). Сразу после `<h4>` идёт `<p>Шаг результата: M</p>`;
   - не найден → `<p>{tool_name}: результата нет</p>`.
3. Иначе «Результата нет».

Предел `RESULT_VIEW_LIMIT`, снятие ANSI и цвет вывода — как сейчас, для каждой области отдельно. Ключи списков не ломаются при одинаковых `call_id` (как G17).

Примеры на реальной фикстуре `tests/fixtures/real_steps_7363ff4a.json` (точные строки tester берёт из фикстуры):
- шаг 2 (`ToolResult`, `view_file`): «Вызовы» — вызов из шага 1 и «Шаг вызова: 1»; «Результат» — «Вызов (шаг 1): view_file f:\AI\Antigravity\PROJECT_RULES.md»;
- шаг 1 (два `view_file`): «Результат» — область с «Шаг результата: 2» для первого вызова и «view_file: результата нет» для второго (его результата в фикстуре нет);
- шаг 23: «Вызов (шаг 18): run_command Get-Item "non_existent_file_test_error_12345.xyz"»;
- шаг 51 (вызова в фикстуре нет): строки «Вызов (шаг …)» нет.

### 3.3 Ширина инспектора (`src/store/useLayoutStore.ts`)

- `RIGHT_DEFAULT = 480` (было 360), `RIGHT_MAX = 1000` (было 700). `RIGHT_MIN` и левая панель не меняются.
- Сохранённая ширина не переносится: загрузка зажимает её в новые границы, как сейчас.

## 4. Тесты (пишет tester; не меньше перечисленного)

- `stepSummary.ts` (юнит-тесты):
  - `firstLine`: не строка (`undefined`, число, объект); пустая; только пробелы и переводы строк; первая строка пустая; `\r\n`;
  - `shortPath`: все примеры п.1;
  - `callTarget`: каждая строка `TARGET_ARG`; главный аргумент пустой/пробельный/не строка → `toolSummary`; нет ни того, ни другого → `null`; многострочная команда → первая непустая строка; инструмент не из таблицы → `toolSummary`; `tool_name` = `toString` / `constructor` → не из таблицы;
  - `callLabel`: `short` true/false для пути; путь из `toolSummary` не сокращается; команда не сокращается; без цели — только имя;
  - `buildCallIndex` / `buildResultIndex`: пустой `call_id` пропущен; повтор — первый; `stepIdx` — это `idx` шага, а не позиция;
  - `stepTypeShort`: все варианты;
  - `stepProblem`: каждый пункт отдельно, код 0, порядок (код выхода важнее статуса результата, результат важнее статуса шага);
  - `summaryOf`: весь порядок 1–6; результат с найденным вызовом и без; `calls` не передан; обрезка ровно на 200/201 с приставкой «Размышления: »; шаг не меняется; реальная фикстура `7363ff4a`: строки шагов 1, 2, 23 и 51 — ожидание составлено из значений фикстуры.
- `StepRow`: константы 28/2/30; инлайн-стили п.2.1; порядок и классы четырёх `span`; нет бейджа у успешного шага; `--error` и `--cancelled`; `title`; нет текста «Статус:»; прежние тесты выбора остаются.
- `StepStream`: строка результата показывает цель вызова из другого шага (индекс передаётся); высоты и позиции через `ROW_STRIDE`; `paddingBottom` = `ROW_GAP`.
- `App.css`: каждое новое правило п.2.3 и `padding: 3px 8px` у `.step-row` (через существующие помощники `tests/app_css.test.ts`).
- `StepCard`: кнопка есть только при длинном выводе и заданном свойстве; нажатие вызывает функцию ровно один раз; абзац «Показано…» не изменился.
- `StepInspector`: все пункты п.3.2, включая примеры на фикстуре; кнопка «Весь вывод» в «Обзоре» делает активной вкладку «Результат» и показывает полный вывод; несколько результатов на вкладке «Результат» у шага с вызовами (у каждого своё «Шаг результата»); вызов без результата; шаг без вызовов и результата.
- `useLayoutStore` / `App`: новые значения по умолчанию и границы, зажим 1000/1001.

**Правки старых тестов.** Старые тесты, которые ломаются только из-за этих изменений, tester правит. В отчёте он перечисляет каждую правку с причиной. Таких изменений четыре:
- новая высота и зазор строки;
- новый вид строки (нет «Шаг N · тип · Статус», есть цели вызовов);
- новые вкладки «Вызовы» и «Результат» для связанных шагов (например, G16 и G25 в `StepInspector.tabs.test.tsx`);
- новая ширина инспектора.

Числа в исправленных тестах берутся из констант (`ROW_STRIDE`, `ROW_GAP`, `RIGHT_DEFAULT`), а не новыми литералами, где это возможно. Другие старые тесты не меняются.

**Файл верификатора** `tests/window72a_extra2.test.tsx` уже лежит в проекте (доп. тест к 7.2-A, метка «предупреждение» в разделе «Целостность»). Он зелёный на текущем коде. Tester его не меняет и коммитит вместе со своими тестами, builder — в коммите tester.

**Заготовки** (tester), с `CONTRACT-STUB` в каждом изменённом файле кода:
- `stepSummary.ts`: типы и константы настоящие (`SUMMARY_MAX`, `TARGET_ARG`, `PATH_TOOLS`), функции бросают `new Error('CONTRACT-STUB')`;
- `StepRow.tsx`, `StepCard.tsx`, `StepInspector.tsx`: только новые свойства, без поведения;
- константы `StepRow.tsx` и `useLayoutStore.ts`, `StepStream.tsx`, `App.css` tester не меняет — тесты на них красные на старом коде.

## 5. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево): `npm test` через evidence. Rust не меняется, `cargo test` не требуется.
- Гейты на последнем коммите с кодом: `npm test`, `npm run typecheck`, `npm run build`.
- Мутации, не меньше 4 KILLED на файл: `stepSummary.ts`, `StepRow.tsx`, `StepStream.tsx`, `StepCard.tsx`, `StepInspector.tsx`, `useLayoutStore.ts`, `App.css`.
- `Mutation-Exempt` не разрешён ни для одного файла этого шага.
- `verify_task` без `--solo` → TASK DONE.

## 6. Проверка верификатора (не делает агент)
- Свой эталон на копии репо и мутации по коду агента.
- Окно (`cargo tauri dev` из копии репо) на настоящих сессиях: строка ленты показывает файл/команду и проблему, на экране около 25 шагов, связь вызова и результата в инспекторе, кнопка «Весь вывод», ширина инспектора. Скриншоты до и после.
