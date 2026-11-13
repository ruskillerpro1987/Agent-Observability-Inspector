# ТЗ: шаг 5.2-B — телеметрия модели в шапке сессии (окно программы)

Автор: внешний верификатор, 2026-11-13. Продолжение 5.2-A (`docs/tasks/step_5.2_tz.md`): данные уже приходят в `SessionDetails.telemetry?: SessionTelemetry` (`src/types/telemetry.ts`). Этот шаг — только показ в окне.

Порядок ролей — как в 5.2-A (PROJECT_RULES §4):
- tester пишет тесты и заготовки, не коммитит;
- builder коммитит orchestrator → tester (красный прогон) → builder;
- приёмка `verify_task --base <коммит перед первым коммитом шага>` без `--solo`.

## 1. Где показывается
В `src/components/session/SessionPane.tsx` (`SessionContent`) между списком `<dl>` с данными сессии и переключателем вида рисуется `<TelemetryHeader telemetry={details.telemetry} onJumpToStep={...} />`. Он виден при любом выбранном виде (Лента / Аудит / Файлы).

`onJumpToStep(idx)` в `SessionContent`:
1. переключает вид на «Лента»;
2. вызывает `useSessionStore.getState().selectStep(idx)` — шаг выделяется, инспектор справа показывает его.

Прокрутка ленты к шагу в этот шаг не входит.

## 2. Компонент `src/components/telemetry/TelemetryHeader.tsx` (новый)
```ts
export interface TelemetryHeaderProps {
  telemetry: SessionTelemetry | undefined;
  stepIdxs: readonly number[];          // idx шагов, которые есть в сессии
  onJumpToStep: (idx: number) => void;
}
export function TelemetryHeader(props: TelemetryHeaderProps): React.JSX.Element;
```
`SessionContent` передаёт `stepIdxs` — уже посчитанный там список idx шагов.

Корень — `<section aria-label="Телеметрия модели">`. Внутри строки ниже. «Текст» — точное содержимое `textContent` элемента строки, без лишних слов. `f(n)` — функция из п.3.

**A. Данных нет.** `telemetry === undefined` → единственная строка «Нет данных телеметрии». Никаких чисел, нулей и названий моделей.

**B. Вызовов нет.** `telemetry.calls.length === 0`:
- строка «В базе нет записей о вызовах модели»;
- плюс строка «Не разобрано…» из п.H, если `undecoded` не пуст.

**C. Модели.** Строка `Модели: ` + через `, ` элементы `${label} (${calls})` из `telemetry.models` в их порядке. Например: `Модели: Gemini 3.8 Flash (High) (63)`.

**D. Токены** (точные числа из ответа модели). Строка:
```
Токены: вход ${f(input)}, из кэша ${f(cache_read)}, выход ${f(output)} (размышления ${f(thinking)}, ответ ${f(response)})
```
К ней добавляются:
- `, запись в кэш ${f(cache_write)}` — только если `cache_write_tokens > 0`;
- ` — по ${calls_with_usage} из ${calls.length} вызовов` — только если `calls_with_usage < calls.length`.

Источник — `telemetry.totals`.

**E. Контекст** (оценка Antigravity). Берётся последний по порядку вызов в `calls`, у которого `context !== null`. Строка:
```
Контекст: ${f(estimated_tokens_used)} из ${f(max_context_tokens)} (оценка)
```
Если такого вызова нет, строки нет.

**F. Сжатия контекста.**
- Нет сжатий → строка «Сжатий контекста не было».
- Иначе строка `Сжатий контекста: ${N}`, и по одной строке на событие в порядке `compactions`: причина (`1` → «истёк кэш», `2` → «лимит токенов», иное → `причина ${n}`), затем по кнопке на каждый idx из `step_indices`.

**G. Запуски агента.**
- Строка `Запусков агента: ${executions.length}`; при нуле запусков её нет.
- Для каждого запуска с `termination_reason !== 4` (4 = `NO_TOOL_CALL`, обычное завершение ответом) — отдельная строка в порядке `executions`:
  ```
  Запуск ${exec_idx}: ${название}
  ```
  - Если есть `execution_error`, к строке добавляется `: ${execution_error}`.
  - В конце строки — кнопка на `last_step_idx`.
- Названия:

  | `termination_reason` | Текст |
  |---|---|
  | 1 | ошибка |
  | 2 | остановлен пользователем |
  | 3 | лимит вызовов модели |
  | 6 | лимит принудительных вызовов |
  | 11 | исчерпан бюджет токенов |
  | иное | `termination_name` как есть |

**H. Ошибки и неполные данные.**
- Вызовы с непустым `error`:
  - строка `Ошибки модели: ${N}`;
  - по строке на вызов: `вызов ${gen_idx}: ${error}`, затем кнопки на его `step_indices`.
- Если `undecoded.length > 0` — элемент `role="alert"` с текстом `Не разобрано строк телеметрии: ${N} — данные неполные`.

**Кнопки шагов.**
- Каждая кнопка — `<button type="button">`, текст `шаг ${idx}`; по нажатию вызывается `onJumpToStep(idx)`.
- Если `idx` нет в `stepIdxs`:
  - кнопка `disabled`;
  - `title` = «шага нет в сессии»;
  - `onJumpToStep` не вызывается.

## 3. `src/components/telemetry/format.ts` (новый)
`export function formatCount(n: number): string`:
- целое неотрицательное число → цифры, разбитые справа на группы по 3 символом U+00A0 (неразрывный пробел), без округления и сокращений: `0` → `0`, `999` → `999`, `1000` → `1 000`, `1122706` → `1 122 706` (пробелы — U+00A0);
- иное (дробное, отрицательное, `NaN`, бесконечность) → `String(n)` без изменений.

`toLocaleString` не использовать: разделитель зависит от версии ICU.

## 4. Тесты (пишет tester; не меньше перечисленного)
- `formatCount`: перечисленные значения, `1000000`, граница `999`/`1000`, дробное, отрицательное, `NaN`. Каждый разделитель — именно U+00A0.
- `TelemetryHeader` на объектах из `expected` фикстуры `tests/fixtures/telemetry/telemetry_rows.json`:
  - каждая строка A–H — точный текст;
  - условные части D (запись в кэш, «по N из M»);
  - выбор последнего вызова с контекстом, когда у последнего вызова `context: null`;
  - обе причины сжатия и «иное»;
  - все строки таблицы G, отсутствие строки для `termination_reason = 4`;
  - `role="alert"` только при `undecoded`.
- Кнопки:
  - нажатие вызывает `onJumpToStep` с правильным idx;
  - для отсутствующего шага кнопка `disabled`, `title` «шага нет в сессии», `onJumpToStep` не вызывается.
- `SessionPane`:
  - шапка видна в виде «Лента» и «Аудит»;
  - при `telemetry` отсутствующем — «Нет данных телеметрии»;
  - нажатие кнопки шага из вида «Аудит» переключает на «Лента» и выставляет `selectedStepIdx` в сторе.
- Настоящие данные: объект, собранный из `fixture_db_7363ff4a` фикстуры. В шапке:
  - `Модели: gemini-3.8-flash-n (23)`;
  - точные итоги через `formatCount`;
  - «Сжатий контекста не было»;
  - нет строк запусков (оба запуска — `NO_TOOL_CALL`), но есть `Запусков агента: 2`.

**Заготовки** (tester; каждый файл заготовки содержит строку `CONTRACT-STUB`; функции бросают «not implemented»): `TelemetryHeader.tsx` (компонент бросает при рендере), `format.ts`. `SessionPane.tsx` в заготовках не меняется.

## 5. Доказательства (builder)
- Красный прогон полного `npm test` на коммите тестов через evidence.
- Гейты на последнем коммите с кодом: `npm test`, `npm run typecheck`, `npm run build`.
- Мутации по DoD п.4 для `TelemetryHeader.tsx`, `format.ts`, `SessionPane.tsx`.
- `verify_task` без `--solo` → TASK DONE.
