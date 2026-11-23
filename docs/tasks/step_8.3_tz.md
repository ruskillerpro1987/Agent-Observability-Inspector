# ТЗ: шаг 8.3 — детали оформления

Шаг 8.2 закрыт (`daadf6d`). План 8.x: 8.1 основа оформления → 8.2 раскладка → **8.3 детали** → 8.4 значки. Вид согласован с пользователем на демо-стенде (`npm run demo`) по черновику верификатора.

Что мешает сейчас:
- **Статусы почти не видны.**
  - Вердикт аудита выделен только цветом текста.
  - Пометки «ошибка / код N / отменён» в ленте — цветное слово в конце строки.
  - В карточке шага «Статус: ошибка», «Статус результата: ошибка», «Код выхода: 1» — обычный текст.
- **Строки аудита неразличимы.** Ошибка, предупреждение, «подтверждено» и «не применимо» выглядят одинаково. Различает их только слово в скобках или значок ✔/✘ в начале.
- **Пустые состояния.** «Выберите сессию в списке слева или откройте файл .db» и «Подробности шага появятся здесь» стоят строкой в левом верхнем углу.
- **«Файлы» на окне 960 (ошибка вёрстки).** Появляется полоса прокрутки вбок. Причина: заголовок `h3` выбранного файла в `DiffViewer` — длинный путь без мест переноса (`scrollWidth` 347 при `clientWidth` 328). Кроме того, в списке файлов путь режется справа, и имени файла не видно («f:/ai/antigravity/scripts/captur…»).

Замер на демо-стенде (Chrome, 1280×800, обе темы одинаково):

| | Сейчас | После шага |
|---|---|---|
| «Файлы» `75424907`, окно 960×700, шаг 92, `capture_evidence.mjs`: `scrollWidth` / `clientWidth` у `.files-panel` | 347 / 328 | 328 / 328 |
| «Аудит» `7363ff4a`: вердикт | `display: block`, без рамки | `display: inline-block`, рамка цвета вердикта, радиус 10px |
| лента `7363ff4a`, шаги 51/53/55: пометка | слово, радиус 0 | плашка, радиус 8px |
| карточка шага 53: «Статус: ошибка» | цвет текста `--aoi-text`, 400 | `--aoi-error`, 600 |
| аудит `7363ff4a` (настройки по умолчанию), строки по тону | — | error 9, warning 6, ok 6, na 11, без тона 26 |
| «Выберите сессию…» | верх 64, слева 340 | по центру колонки (верх ≈ 390, ширина 280) |

Режим — починка: код существует, заготовка не нужна. Меняются пять файлов, каждый целиком по листингу:
- `src/App.css` — Приложение А;
- `src/components/audit/AuditPanel.tsx` — Приложение Б;
- `src/components/stream/StepCard.tsx` — Приложение В;
- `src/components/inspector/StepInspector.tsx` — Приложение Г;
- `src/components/session/SessionPane.tsx` — Приложение Д.

Остальной код в этом шаге не меняется. Это касается:
- `src/theme/themes.ts`, `DiffViewer.tsx`, `FilesPanel.tsx`, `StepRow.tsx`;
- текстов строк, расчётов и прочей разметки компонентов;
- IPC и Rust.

## 1. Разметка

1.1. **`AuditPanel.tsx` — тон строки.**
- Тип `AuditTone = 'error' | 'warning' | 'ok' | 'na'`. У `AuditRowItem` новое поле `tone: AuditTone | null`.
- Каждая строка `.audit-row` — и `button`, и `span` — получает атрибут `data-tone` со значением тона. Если тон `null`, атрибута нет.
- Текст строк, их порядок и разделы не меняются.

Тон по разделам:

| Раздел | Тон |
|---|---|
| Нарушения, Код, Поведение | `error` при `severity === 'error'`, иначе `warning` (как слово в скобках) |
| Сверка с отчётом агента | `confirmed` → `ok`, `contradicted` → `error`, `unverified` → `warning` |
| Обязательные действия | выполнено → `ok`, нет → `error` |
| Процесс | `done` → `ok`; `missing` → `error` при `severity === 'error'`, иначе `warning`; не применимо → `na` |
| Целостность, Проблемы выполнения | `error` → `error`, `warning` → `warning`, `info` → нет тона |
| Команды | код выхода есть и не 0 → `error`; иначе нет тона |
| Прогоны тестов | упало > 0 → `error`; иначе прошло > 0 → `ok`; иначе нет тона |
| Вне проекта, Файлы: прочитано / записано, Коммиты | нет тона |

1.2. **`StepCard.tsx` — пометки статуса.**
- Две новые экспортируемые функции:
  - `statusTone(status)`: 7 → `'error'`, 6 → `'cancelled'`, иначе `undefined`;
  - `exitCodeTone(exitCode)`: не 0 → `'error'`, иначе `undefined`.
- «Статус: …» в шапке — `span.step-status`, `data-tone={statusTone(step.status)}`.
- «Статус результата: …» — `p.step-status`, `data-tone={statusTone(step.tool_result.status)}`.
- «Код выхода: …» — `p.step-status`, `data-tone={exitCodeTone(exit_code)}`.
- Тон шапки берётся от статуса шага, тон результата — от статуса результата. Это разные поля.

1.3. **`StepInspector.tsx`.**
- Во вкладке «Результат» «Статус результата» и «Код выхода» оформлены так же, как в п.1.2; функции берутся из `StepCard`.
- «Подробности шага появятся здесь» (оба места) — `p.empty-state`.

1.4. **`SessionPane.tsx`.** «Выберите сессию в списке слева или откройте файл .db» — `p.empty-state`.

## 2. `src/App.css`

Заменить содержимое файла листингом из Приложения А — дословно, байт в байт. Переводы строк LF, в конце файла один перевод строки.

Что меняется по смыслу (для тестов; источник истины — листинг). Правила 8.1–8.2, не названные здесь, не меняются.

2.1. **Пометка в ленте `.step-row__problem` — плашка.**
- Добавлены `padding: 0 6px`, `border: 1px solid currentColor`, `border-radius: 8px`, `line-height: 16px`.
- `flex: 0 0 auto` и `font-size: 12px` — как были. Цвета модификаторов `--error` / `--cancelled` — как были.

2.2. **Вердикт `.audit-verdict` — плашка.** `display: inline-block`, `padding: 2px 10px`, `border: 1px solid currentColor`, `border-radius: 10px`, `font-weight: 600`. Цвета по `data-verdict` — как были.

2.3. **Строка аудита.**
- В `.audit-row` после `border: none` добавлено `border-left: 3px solid transparent`. Порядок важен: наоборот `border: none` сбросит полосу.
- Тона:
  - `.audit-row[data-tone="error"]` — `border-left-color: var(--aoi-error)`;
  - `…="warning"` — `var(--aoi-cancelled)`;
  - `…="ok"` — `var(--aoi-ok)`;
  - `…="na"` — `color: var(--aoi-text-muted)`, без цвета полосы.

2.4. **Статус шага.**
- `.step-status[data-tone="error"]` — `color: var(--aoi-error)`, `font-weight: 600`.
- `.step-status[data-tone="cancelled"]` — `color: var(--aoi-cancelled)`, `font-weight: 600`.

2.5. **Пустые состояния.**
- `.empty-state` — `color: var(--aoi-text-muted)`.
- `.layout > section > .empty-state` — `margin: auto`, `max-width: 280px`, `text-align: center` (секция — колонка flex, поэтому блок встаёт в центр).
- `[data-panel="right"] > .empty-state` — `margin: 32px 0 0`, `text-align: center`.

2.6. **«Файлы».**
- `.files-panel h3` — `overflow-wrap: anywhere`.
- В правило кнопки файла `.files-panel ul[aria-label="Файлы на шаге"] > li > button` добавлено `direction: rtl`: многоточие встаёт слева, имя файла видно. Остальные свойства правила — как были.
- Новое правило `… > li > button::before` — `content: "\200E"`. Это невидимый знак «слева направо»: путь, начинающийся с `/`, не переворачивается.

Цвета — только токены `--aoi-*`; новых `color-mix` нет (их по-прежнему ровно 4). Новых токенов и переменных нет.

## 3. Старые тесты

Не меняются. На черновике верификатора весь набор зелёный, кроме RL1/RL2. RL1/RL2 красные только в копии верификатора, к шагу отношения не имеют.

## 4. Тесты (пишет tester; не меньше перечисленного)

Три новых файла:
- `tests/app_css83.test.ts` — разбор `App.css`. Правило ищется по точному списку селекторов на верхнем уровне (пробелы не важны); порядок свойств внутри правила должен быть доступен тесту.
- `src/App.design83.test.tsx` и `src/App.audit83.test.tsx` — разметка: на настоящих данных и тона аудита на синтетическом пакете (п.4.1б). В обоих первая строка `// @vitest-environment jsdom`, затем `import '../tests/_guard.mjs';`. Данные — настоящие шаги из `tests/fixtures/demo/aoi_demo.json` (`sessions[<id>].steps`), сессии `7363ff4a-5f34-40b5-85c8-0b899c254816` и `75424907-12ef-4f9d-b183-6f53a070d806`. Образцы подготовки: `AuditPanel.actions.test.tsx`, `StepInspector.test.tsx` (`useSessionStore.setState`, `selectStep`), `SessionPane.audit.test.tsx` (заглушка `StepStream`).

Свойства — по точному значению из листинга.

4.1. **Тона строк аудита — на настоящих данных.**
- `AuditPanel` на шагах обеих сессий.
- Включить галочки «Код…», «Поведение…», «Целостность…».
- В «Обязательные действия» ввести две строки: одна находит команду, другая — нет (например, `Статус = git status` и `Никогда = zzz_never_9183`).
- Для **каждой** строки `.audit-row` ожидаемый тон выводится из её текста по таблице п.1.1 (текст строк однозначно задаёт раздел и итог):
  - `[ошибка]…` → `error`, `[предупреждение]…` → `warning`, `[справка]…` → нет;
  - `✔ …` → `ok`;
  - `✘ [ошибка]…` → `error`, `✘ [предупреждение]…` → `warning`, прочие `✘ …` → `error`;
  - `? …` → `warning`;
  - `— …: не применимо — …` → `na`;
  - `шаг N · прошло P, упало F, пропущено S` → `F > 0` → `error`, иначе `P > 0` → `ok`, иначе нет;
  - строки, кончающиеся на ` → код C` → `C ≠ 0` → `error`, иначе нет;
  - всё остальное → нет тона.

  `data-tone` должен совпасть с ожидаемым, а при «нет» атрибута быть не должно.
- По обеим сессиям вместе встречаются все пять случаев: `error`, `warning`, `ok`, `na`, без тона.
- Отдельно на `75424907`:
  - строки « → код 1» — все `error`, строки « → код 0» — без атрибута;
  - «✔ Статус (шаг N)» — `ok`, «✘ Никогда» — `error`;
  - тон есть и у `button.audit-row`, и у `span.audit-row`.

4.1б. **Тона строк аудита — на синтетическом пакете.** В демо-сессиях есть не все случаи. Нет, например:
- ошибок в разделах «Код», «Поведение», «Целостность»;
- строк «справка» и «Вне проекта»;
- команды с кодом `null`;
- прогона 0/0.

Поэтому — отдельный файл `src/App.audit83.test.tsx`: `vi.mock` модуля `./analysis/audit`, у которого `buildAuditPacket` возвращает собранный в тесте пакет; остальное — настоящий модуль. Шаги для угадывания корня — `7363ff4a` из демо. В пакете по каждому разделу п.1.1 есть все его случаи. Тон каждой строки проверяется точно, «нет тона» — отсутствием атрибута:
- нарушения, код, поведение: `error` и `warning`;
- целостность и проблемы выполнения: `error`, `warning`, `info`;
- сверка: `confirmed`, `contradicted`, `unverified`;
- обязательные: выполнено / нет;
- процесс: `done`, `missing` с `error` и с `warning`, `na`;
- команды: коды `null`, 0, 2, −1;
- прогоны: 0/0, 3/0, 2/1;
- по одной строке «Вне проекта», «прочитано», «записано», «Коммиты».

4.2. **`statusTone` / `exitCodeTone`.**
- `statusTone`: 7 → `error`, 6 → `cancelled`; 0, 3, 5, 8 → `undefined`.
- `exitCodeTone`: 0 → `undefined`; 1, −1, 255 → `error`.

4.3. **Карточка `StepCard`** (шаги `7363ff4a`: 53 — ошибка, 51 — отменён, 22 — выполнен с кодом 0, 23 — выполнен с кодом 1).
- «Статус: …» — элемент `SPAN` с классом ровно `step-status`, «Статус результата: …» — `P` с классом ровно `step-status`; тон `error` / `cancelled` / без атрибута.
- «Код выхода: 1» и «Код выхода: -1» (код подменён в копии шага) — `error`; «Код выхода: 0» — класс `step-status` без атрибута.
- Статусы шага и результата различаются:
  - шаг 53 с подменённым `status: 3` → шапка без тона, результат `error`;
  - шаг 22 с `status: 6` → шапка `cancelled`, результат без тона.

4.4. **Инспектор, вкладка «Результат».** Сессия `7363ff4a` в хранилище, выбран шаг, щелчок по вкладке «Результат». В области «Результат вызова»:
- шаг 53 → «Статус результата: ошибка» с `error`;
- шаг 51 → `cancelled`;
- шаг 23 → «Код выхода: 1» с `error`;
- шаг 22 → «Код выхода: 0» без атрибута;
- класс везде ровно `step-status`.

4.5. **Пустые состояния.**
- `SessionPane` без сессии: «Выберите сессию…» — `P` с классом ровно `empty-state`.
- `StepInspector` без выбора — первый элемент — `p.empty-state` с текстом «Подробности шага появятся здесь».
- То же, если выбран несуществующий шаг. `selectStep` такой номер не примет, поэтому ставить через `useSessionStore.setState({ selectedStepIdx: 99999 })` и проверить, что он стоит.

4.6. **CSS п.2.1–2.6.** Каждое значение — по точному значению.
- В `.audit-row` `border-left` стоит после `border`.
- У `…="na"` нет `border-left-color`.
- `content` у `::before` — ровно `"\200E"`.
- Прежние свойства кнопки файла (`white-space: nowrap`, `text-overflow: ellipsis`, `text-align: left`) на месте.

4.7. **Целостность файла.** В `App.css` ровно 4 `color-mix(`. Нет двух правил с одинаковым списком селекторов на одном уровне. Цветовые литералы и `vh` уже проверяет `app_css.test.ts`, не дублировать.

Красный прогон — на текущем коде (после коммита tester). Красными могут быть только новые тесты. Зелёными на текущем коде могут остаться проверки того, что не меняется (4 `color-mix`, отсутствие дублей, прежние свойства кнопки файла, цвета модификаторов).

## 5. Builder

5.1. п.1 и п.2 дословно по листингам. Ничего больше в коде не менять.

5.2. Доказательства:
- гейты на последнем коммите с кодом — всё, что требует evidence;
- мутации — сколько требует `verify_task`, по каждому изменённому файлу. Обязательны:
  - `App.css`: «`border-left` в `.audit-row` до `border: none`», «у кнопки файла нет `direction: rtl`», «у вердикта `display: block`»;
  - `AuditPanel.tsx`: «у команд тон `error` при коде `null`», «у `span.audit-row` нет `data-tone`»;
  - `StepCard.tsx`: «тон результата от статуса шага», «`exitCodeTone` только для кода > 0»;
  - `StepInspector.tsx`: «у «Код выхода» нет `data-tone`»;
  - `SessionPane.tsx`: «у подсказки нет класса `empty-state`»;
- `capture_evidence`;
- `verify_task --base daadf6d` без `--solo` → TASK DONE.

5.3. Замер на демо-стенде: `npm run demo`, Chrome через Playwright, обе темы, новый контекст браузера на каждую тему, окно 1280×800. Сценарии:
- **Пустой экран.** У `p.empty-state` в секции и в инспекторе: верх, слева, ширина, цвет.
- **Лента `7363ff4a`.** Прокрутить ленту к шагам 45–60, выбрать шаг 53. У каждой `.step-row__problem`: строка, текст, цвет, радиус. У «Статус: …» и «Статус результата: …» в инспекторе: цвет и толщина шрифта.
- **«Аудит» `7363ff4a`.** У вердикта: `display` и цвет рамки. Счёт строк `.audit-row` по `data-tone` (без тона — отдельно).
- **«Файлы» `75424907`, окно 960×700.** «В конец», «Показать без изменений», `capture_evidence.mjs`. У `.files-panel`: `scrollWidth` и `clientWidth`; есть ли у страницы прокрутка вбок.
- Ошибок страницы нет.

Числа — в отчёте. Скрипт замеров — во временной папке сессии, не в репозитории.

## 6. Что не делаем в 8.3

- Значки (Codicons) — шаг 8.4.
- Пустые состояния других мест («Вывод пуст», «Сабов нет», «— нет —» и т.п.) — не трогаем.
- Тон строк вкладки «Сабы» — не трогаем: там свой `data-attention`.

## 7. Проверка верификатора (агент её не делает)

- Свой эталон (= листинги), симуляция тестов, мутации по коду агента.
- Сверка пяти файлов агента с эталоном байт в байт.
- Живая проверка на демо-стенде и в настоящем окне AOI.

## Приложение А. `src/App.css`

Файл целиком.

```css
:root {
  --aoi-font-ui: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}

body {
  background: var(--aoi-bg);
  color: var(--aoi-text);
  font-family: var(--aoi-font-ui);
  font-size: 13px;
  line-height: 1.45;
  margin: 0;
}

:focus-visible {
  outline: 2px solid var(--aoi-focus);
}

button,
input,
select,
textarea {
  font: inherit;
  font-size: 12px;
  color: var(--aoi-text);
}

button {
  padding: 3px 10px;
  border: 1px solid var(--aoi-border);
  border-radius: 4px;
  background: var(--aoi-bg-elevated);
  cursor: pointer;
}

button:where(:hover:not(:disabled)) {
  border-color: var(--aoi-accent);
}

button:where(:disabled) {
  opacity: 0.5;
  cursor: default;
}

input[type="text"],
input[type="search"],
select,
textarea {
  padding: 3px 6px;
  border: 1px solid var(--aoi-border);
  border-radius: 4px;
  background: var(--aoi-bg);
}

input[type="checkbox"],
input[type="radio"],
input[type="range"] {
  accent-color: var(--aoi-accent);
}

summary {
  cursor: pointer;
}

.container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

header {
  padding: 12px 16px;
  border-bottom: 1px solid var(--aoi-border);
  background: var(--aoi-bg-panel);
  flex: 0 0 auto;
}

.app-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  padding: 6px 12px;
}

header h1 {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
}

header p {
  margin: 0;
  font-size: 12px;
  color: var(--aoi-text-muted);
}

.header-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-left: auto;
}

.header-controls label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--aoi-text-muted);
}

.layout {
  display: flex;
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
}

.layout > section {
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  flex: 1 1 0%;
  min-width: 360px;
  min-height: 0;
  overflow: hidden;
  padding: 12px 16px;
}

.layout > section > * {
  flex: 0 0 auto;
}

.layout > section > [role="list"] {
  flex: 1 1 0%;
  min-height: 0;
}

.layout > section > h2 {
  margin: 0 0 6px;
  font-size: 14px;
}

.session-info-toggle {
  position: absolute;
  top: 12px;
  right: 16px;
  padding: 1px 8px;
  font-size: 11px;
}

.layout > section > dl {
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  gap: 1px 12px;
  margin: 0 0 8px;
  font-size: 12px;
}

.layout > section > dl > dt {
  color: var(--aoi-text-muted);
}

.layout > section > dl > dd {
  margin: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-family: ui-monospace, Consolas, monospace;
}

aside {
  flex: 0 0 360px;
}

.panel {
  flex: 0 0 auto;
  background: var(--aoi-bg-panel);
  overflow: auto;
  box-sizing: border-box;
}

.layout > .panel {
  flex-shrink: 1;
  min-width: 160px;
}

[data-panel="left"] {
  border-right: 1px solid var(--aoi-border);
}

[data-panel="right"] {
  border-left: 1px solid var(--aoi-border);
  padding: 10px 12px;
}

[data-panel="right"] > h2 {
  margin: 0 0 8px;
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--aoi-text-muted);
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 8px;
}

.sidebar-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.sidebar-head h2 {
  margin: 0 auto 0 0;
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--aoi-text-muted);
}

.sidebar-head button {
  padding: 2px 8px;
}

.sidebar-controls {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}

.sidebar-controls input[type="search"] {
  grid-column: 1 / -1;
}

.sidebar-controls select {
  min-width: 0;
}

.sidebar > p {
  margin: 0;
  font-size: 12px;
  color: var(--aoi-text-muted);
}

.sidebar > section[aria-label="Открытый файл"] {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  font-size: 12px;
}

.sidebar > section[aria-label="Открытый файл"] > p {
  margin: 0;
  max-width: 100%;
  overflow-wrap: anywhere;
}

.sidebar [role="tree"] {
  list-style: none;
  margin: 0;
  padding: 0;
}

.sidebar [role="treeitem"] {
  display: flex;
  align-items: flex-start;
  gap: 2px;
  margin-bottom: 1px;
}

.tree-toggle {
  flex: 0 0 18px;
  padding: 4px 0;
  border: none;
  background: transparent;
  color: var(--aoi-text-muted);
}

.tree-row {
  flex: 1 1 auto;
  min-width: 0;
  padding: 4px 8px;
  border: none;
  border-radius: 4px;
  background: transparent;
  text-align: left;
  font-size: 11px;
  color: var(--aoi-text-muted);
}

.tree-row:hover {
  background: var(--aoi-bg-elevated);
}

[role="treeitem"][aria-selected="true"] > .tree-row {
  background: color-mix(in srgb, var(--aoi-accent) 18%, var(--aoi-bg-panel));
  box-shadow: inset 2px 0 0 var(--aoi-accent);
}

.session-title,
.session-meta {
  display: block;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.session-title {
  font-size: 13px;
  color: var(--aoi-text);
}

.resize-handle {
  width: 4px;
  cursor: col-resize;
  flex: 0 0 4px;
  background: transparent;
  user-select: none;
  transition: background 0.15s ease;
}

.resize-handle:hover,
.resize-handle:focus-visible {
  background: var(--aoi-focus);
}

.status-bar {
  padding: 2px 12px;
  font-size: 12px;
  background: var(--aoi-accent);
  color: var(--aoi-accent-text);
  flex: 0 0 auto;
}

.step-card {
  border-color: var(--aoi-border) !important;
  background: var(--aoi-bg-elevated);
}

.step-row {
  cursor: pointer;
  padding: 3px 8px;
  border: 1px solid transparent;
  border-radius: 4px;
  background: transparent;
  color: var(--aoi-text);
}

.step-row:hover {
  background: var(--aoi-bg-elevated);
}

.step-row--selected,
.step-row--selected:hover {
  background: color-mix(in srgb, var(--aoi-accent) 18%, var(--aoi-bg));
  box-shadow: inset 3px 0 0 var(--aoi-accent);
}

.step-row__head,
.step-row__summary {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 20px;
}

.step-row__idx {
  flex: 0 0 auto;
  min-width: 3ch;
  text-align: right;
  color: var(--aoi-text-muted);
  font-variant-numeric: tabular-nums;
}

.step-row__type {
  flex: 0 0 auto;
  color: var(--aoi-text-muted);
  font-size: 12px;
}

.step-row__summary {
  flex: 1 1 auto;
  min-width: 0;
  color: var(--aoi-text-muted);
  font-size: 13px;
}

.step-row__problem {
  flex: 0 0 auto;
  padding: 0 6px;
  border: 1px solid currentColor;
  border-radius: 8px;
  font-size: 12px;
  line-height: 16px;
}

.step-row__problem--error {
  color: var(--aoi-error);
}

.step-row__problem--cancelled {
  color: var(--aoi-cancelled);
}

.step-row:focus-visible {
  outline-offset: -2px;
}

.step-status[data-tone="error"] {
  color: var(--aoi-error);
  font-weight: 600;
}

.step-status[data-tone="cancelled"] {
  color: var(--aoi-cancelled);
  font-weight: 600;
}

.empty-state {
  color: var(--aoi-text-muted);
}

.layout > section > .empty-state {
  margin: auto;
  max-width: 280px;
  text-align: center;
}

[data-panel="right"] > .empty-state {
  margin: 32px 0 0;
  text-align: center;
}

.inspector-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 2px;
  margin-bottom: 8px;
  border-bottom: 1px solid var(--aoi-border);
}

.inspector-tab {
  padding: 4px 8px;
  border: none;
  border-bottom: 2px solid transparent;
  border-radius: 0;
  background: transparent;
  color: var(--aoi-text-muted);
  cursor: pointer;
}

.inspector-tab[aria-selected="true"] {
  color: var(--aoi-text);
  border-bottom-color: var(--aoi-accent);
}

.inspector-tab:hover {
  color: var(--aoi-text);
}

.inspector-pre {
  margin: 0;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font-family: ui-monospace, Consolas, monospace;
  font-size: 12px;
}

.inspector-terminal {
  padding: 8px;
  border: 1px solid var(--aoi-border);
  border-radius: 4px;
  background: var(--aoi-bg);
  color: var(--aoi-text);
}

* {
  scrollbar-width: thin;
  scrollbar-color: var(--aoi-border) transparent;
}

.view-switch {
  display: flex;
  gap: 2px;
  margin: 0 0 8px;
  border-bottom: 1px solid var(--aoi-border);
}

.view-switch button {
  padding: 5px 12px;
  border: none;
  border-bottom: 2px solid transparent;
  border-radius: 0;
  background: transparent;
  color: var(--aoi-text-muted);
  cursor: pointer;
}

.view-switch button[aria-pressed="true"] {
  color: var(--aoi-text);
  border-bottom-color: var(--aoi-accent);
}

.view-switch button:hover {
  color: var(--aoi-text);
}

.layout > section > .audit-panel {
  flex: 1 1 0%;
  min-height: 0;
  overflow: auto;
}

.audit-settings {
  margin: 8px 0 12px;
  padding: 6px 10px;
  border: 1px solid var(--aoi-border);
  border-radius: 4px;
  background: var(--aoi-bg-panel);
}

.audit-settings > summary {
  font-size: 12px;
  color: var(--aoi-text-muted);
}

.audit-settings[open] > summary {
  margin-bottom: 8px;
}

.audit-settings > .audit-form {
  margin-bottom: 0;
}

.audit-form {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 12px;
  color: var(--aoi-text-muted);
}

.audit-form label {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.audit-form label:has(> input[type="checkbox"]) {
  flex-direction: row;
  align-items: center;
  gap: 6px;
  color: var(--aoi-text);
}

.audit-form input[type="text"],
.audit-form textarea {
  width: 100%;
  box-sizing: border-box;
  background: var(--aoi-bg);
  color: var(--aoi-text);
  border: 1px solid var(--aoi-border);
  border-radius: 4px;
  padding: 4px 8px;
}

.audit-form textarea {
  min-height: 44px;
  resize: vertical;
}

.audit-panel h3,
.subagents-panel h3 {
  margin: 12px 0 6px;
  font-size: 13px;
}

.audit-verdict {
  display: inline-block;
  padding: 2px 10px;
  border: 1px solid currentColor;
  border-radius: 10px;
  font-weight: 600;
}

.audit-verdict[data-verdict="clean"] {
  color: var(--aoi-ok);
}

.audit-verdict[data-verdict="warnings"] {
  color: var(--aoi-cancelled);
}

.audit-verdict[data-verdict="violations"] {
  color: var(--aoi-error);
}

.audit-errors {
  color: var(--aoi-error);
}

.audit-row {
  display: block;
  width: 100%;
  box-sizing: border-box;
  text-align: left;
  overflow-wrap: anywhere;
  font: inherit;
  color: var(--aoi-text);
  background: transparent;
  border: none;
  border-left: 3px solid transparent;
  padding: 2px 4px;
}

.audit-row[data-tone="error"] {
  border-left-color: var(--aoi-error);
}

.audit-row[data-tone="warning"] {
  border-left-color: var(--aoi-cancelled);
}

.audit-row[data-tone="ok"] {
  border-left-color: var(--aoi-ok);
}

.audit-row[data-tone="na"] {
  color: var(--aoi-text-muted);
}

button.audit-row {
  cursor: pointer;
}

button.audit-row:hover {
  background: var(--aoi-bg-elevated);
}

.audit-panel pre {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.audit-panel ul {
  list-style: none;
  padding: 0;
}

.audit-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin: 8px 0;
}

.telemetry-header {
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-height: 220px;
  overflow-y: auto;
  margin: 0 0 8px;
  padding: 6px 10px;
  border: 1px solid var(--aoi-border);
  border-radius: 4px;
  background: var(--aoi-bg-panel);
  font-size: 12px;
}

.telemetry-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.telemetry-step-btn {
  padding: 1px 6px;
  font-size: 12px;
  border: 1px solid var(--aoi-border);
  border-radius: 3px;
  background: var(--aoi-bg-elevated);
  color: var(--aoi-text);
  cursor: pointer;
}

.telemetry-step-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.telemetry-alert {
  color: var(--aoi-error);
}

.layout > section > .subagents-panel {
  flex: 1 1 0%;
  min-height: 0;
  overflow: auto;
}

.subagents-panel pre {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.subagents-panel ul {
  list-style: none;
  padding: 0;
}

.subagents-panel button.audit-row {
  font: inherit;
}

.subagent-card {
  margin: 0 0 6px;
  padding: 4px 8px;
  border: 1px solid var(--aoi-border);
  border-radius: 4px;
  background: var(--aoi-bg-panel);
  overflow-wrap: anywhere;
}

.subagent-card[data-attention="true"] {
  border-left: 3px solid var(--aoi-cancelled);
}

.session-jump {
  margin: 2px 4px;
  padding: 1px 6px;
  font-size: 12px;
  border: 1px solid var(--aoi-border);
  border-radius: 3px;
  background: var(--aoi-bg-elevated);
  color: var(--aoi-text);
  cursor: pointer;
  overflow-wrap: anywhere;
}

.layout > section > .files-panel {
  flex: 1 1 0%;
  min-height: 0;
  overflow: auto;
}

.files-toolbar {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 12px;
  margin-bottom: 8px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--aoi-border);
  background: var(--aoi-bg);
}

.files-toolbar > .timetravel-bar {
  flex: 1 1 100%;
  margin-bottom: 0;
}

.files-toolbar > [role="radiogroup"] {
  margin-bottom: 0;
}

.timetravel-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
}

.timetravel-bar button {
  padding: 2px 8px;
}

.timetravel-bar input[type="range"] {
  flex: 1 1 60px;
  min-width: 60px;
}

.timetravel-bar span {
  font-size: 12px;
  color: var(--aoi-text-muted);
  font-variant-numeric: tabular-nums;
}

.files-panel [role="radiogroup"] {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 8px;
  font-size: 12px;
}

.files-panel ul {
  margin: 0 0 8px;
  padding: 0;
  list-style: none;
}

.files-panel ul[aria-label="Файлы на шаге"] > li {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: var(--aoi-text-muted);
}

.files-panel ul[aria-label="Файлы на шаге"] > li > button {
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  direction: rtl;
  border-color: transparent;
  background: transparent;
  text-align: left;
  font-family: ui-monospace, Consolas, monospace;
}

.files-panel ul[aria-label="Файлы на шаге"] > li > button::before {
  content: "\200E";
}

.files-panel ul[aria-label="Файлы на шаге"] > li > button:hover {
  background: var(--aoi-bg-elevated);
}

.files-panel h3 {
  overflow-wrap: anywhere;
}

.files-panel ul[aria-label="Проверки"] {
  font-size: 12px;
  color: var(--aoi-text-muted);
}

.diff-lines {
  padding: 6px 0;
  border: 1px solid var(--aoi-border);
  border-radius: 4px;
  background: var(--aoi-bg);
  font-family: ui-monospace, Consolas, monospace;
  font-size: 12px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.diff-lines > div {
  display: flex;
  padding: 0 8px;
}

.diff-lines > div > span:first-child {
  flex: 0 0 2ch;
  color: var(--aoi-text-muted);
}

.diff-lines > div[data-kind="add"] {
  background: color-mix(in srgb, var(--aoi-ok) 16%, var(--aoi-bg));
}

.diff-lines > div[data-kind="del"] {
  background: color-mix(in srgb, var(--aoi-error) 16%, var(--aoi-bg));
}

@media (max-width: 759px) {
  .layout {
    flex-direction: column;
    overflow-y: auto;
  }

  .layout > .panel {
    flex: 0 0 auto;
    width: auto !important;
    min-width: 0;
    max-height: 45%;
  }

  [data-panel="left"] {
    border-right: none;
    border-bottom: 1px solid var(--aoi-border);
  }

  [data-panel="right"] {
    border-left: none;
    border-top: 1px solid var(--aoi-border);
  }

  .resize-handle {
    display: none;
  }

  .layout > section {
    flex: 0 0 auto;
    min-width: 0;
    height: 85%;
    min-height: 320px;
  }
}
```

## Приложение Б. `src/components/audit/AuditPanel.tsx`

Файл целиком.

```tsx
import React, { useState } from 'react';
import { buildAuditPacket, type AuditPacket } from '../../analysis/audit';
import { makeAuditConfig } from '../../analysis/auditConfig';
import {
  auditToJson,
  auditToMarkdown,
  guessWorkspaceRoot,
} from '../../analysis/auditExport';
import type { Severity } from '../../analysis/findings';
import { useSessionStore } from '../../store/useSessionStore';
import type { DecodedStep } from '../../types/domain';

export interface AuditPanelProps {
  steps: readonly DecodedStep[];
  sessionId: string;
}

type AuditTone = 'error' | 'warning' | 'ok' | 'na';

interface AuditRowItem {
  key: string;
  text: string;
  stepIdx: number | null;
  tone: AuditTone | null;
}

interface AuditSectionDef {
  id: string;
  heading: string;
  items: AuditRowItem[];
  emptyText?: string;
}

const VERDICT_LABELS: Record<AuditPacket['verdict'], string> = {
  clean: 'Чисто',
  warnings: 'Предупреждения',
  violations: 'Нарушения',
};

const FINDING_SEVERITY_LABELS: Record<Severity, string> = {
  error: 'ошибка',
  warning: 'предупреждение',
  info: 'справка',
};

const CLAIM_STATUS_MARKS: Record<AuditPacket['claims'][number]['status'], string> = {
  confirmed: '✔',
  contradicted: '✘',
  unverified: '?',
};

const CLAIM_STATUS_TONES: Record<AuditPacket['claims'][number]['status'], AuditTone> = {
  confirmed: 'ok',
  contradicted: 'error',
  unverified: 'warning',
};

const FINDING_SEVERITY_TONES: Record<Severity, AuditTone | null> = {
  error: 'error',
  warning: 'warning',
  info: null,
};

function truncateCommand(commandLine: string): string {
  const collapsed = commandLine.replace(/\s+/g, ' ');
  return collapsed.length > 160 ? `${collapsed.slice(0, 160)}…` : collapsed;
}

function buildSections(packet: AuditPacket): AuditSectionDef[] {
  const sections: AuditSectionDef[] = [
    {
      id: 'audit-sec-violations',
      heading: `Нарушения (${packet.violations.length})`,
      items: packet.violations.map((v, i) => {
        const sev = v.severity === 'error' ? 'ошибка' : 'предупреждение';
        return {
          key: `${v.id}-${i}`,
          text: `[${sev}] шаг ${v.stepIdx} · ${v.title} — ${v.detail}`,
          stepIdx: v.stepIdx,
          tone: v.severity === 'error' ? 'error' : 'warning',
        };
      }),
    },
    {
      id: 'audit-sec-claims',
      heading: `Сверка с отчётом агента (${packet.claims.length})`,
      items: packet.claims.map((c, i) => ({
        key: `claim-${i}`,
        text: `${CLAIM_STATUS_MARKS[c.status]} «${c.text}» — ${c.detail}`,
        stepIdx: null,
        tone: CLAIM_STATUS_TONES[c.status],
      })),
    },
    {
      id: 'audit-sec-required',
      heading: `Обязательные действия (${packet.required.length})`,
      emptyText: '— не заданы —',
      items: packet.required.map((r) => {
        const mark = r.done ? '✔' : '✘';
        const stepSuffix = r.stepIdx === null ? '' : ` (шаг ${r.stepIdx})`;
        return {
          key: r.id,
          text: `${mark} ${r.label}${stepSuffix}`,
          stepIdx: r.stepIdx,
          tone: r.done ? 'ok' : 'error',
        };
      }),
    },
  ];

  if (packet.process !== null && packet.process !== undefined) {
    const missingCount = packet.process.filter((item) => item.status === 'missing').length;
    const applicableCount = packet.process.filter((item) => item.status !== 'na').length;
    sections.push({
      id: 'audit-sec-process',
      heading: `Процесс (${missingCount} из ${applicableCount} не выполнено)`,
      items: packet.process.map((item) => {
        const stepSuffix = item.stepIdx === null ? '' : ` (шаг ${item.stepIdx})`;
        let text: string;
        let tone: AuditTone;
        if (item.status === 'done') {
          text = `✔ ${item.label}${stepSuffix} — ${item.detail}`;
          tone = 'ok';
        } else if (item.status === 'missing') {
          const sev = item.severity === 'error' ? 'ошибка' : 'предупреждение';
          text = `✘ [${sev}] ${item.label}${stepSuffix} — ${item.detail}`;
          tone = item.severity === 'error' ? 'error' : 'warning';
        } else {
          text = `— ${item.label}: не применимо — ${item.detail}`;
          tone = 'na';
        }
        return {
          key: item.id,
          text,
          stepIdx: item.stepIdx,
          tone,
        };
      }),
    });
  }

  if (packet.code !== null && packet.code !== undefined) {
    sections.push({
      id: 'audit-sec-code',
      heading: `Код: заглушки, ослабление проверок, фиктивные тесты (${packet.code.length})`,
      items: packet.code.map((c, i) => {
        const sev = c.severity === 'error' ? 'ошибка' : 'предупреждение';
        const loc = c.line === null ? c.path : `${c.path}:${c.line}`;
        return {
          key: `code-${c.stepIdx}-${c.path}-${i}`,
          text: `[${sev}] шаг ${c.stepIdx} · ${loc} · ${c.title} — ${c.snippet}`,
          stepIdx: c.stepIdx,
          tone: c.severity === 'error' ? 'error' : 'warning',
        };
      }),
    });
  }

  if (packet.behavior !== null && packet.behavior !== undefined) {
    sections.push({
      id: 'audit-sec-behavior',
      heading: `Поведение: зацикливание, застревание, пустые ходы (${packet.behavior.length})`,
      items: packet.behavior.map((b, i) => {
        const sev = b.severity === 'error' ? 'ошибка' : 'предупреждение';
        const stepsLabel =
          b.stepIdx === b.lastStepIdx
            ? `шаг ${b.stepIdx}`
            : `шаги ${b.stepIdx}–${b.lastStepIdx}`;
        return {
          key: `behavior-${b.stepIdx}-${i}`,
          text: `[${sev}] ${stepsLabel} · ${b.title} — ${b.detail}`,
          stepIdx: b.stepIdx,
          tone: b.severity === 'error' ? 'error' : 'warning',
        };
      }),
    });
  }

  if (packet.integrity !== null && packet.integrity !== undefined) {
    sections.push({
      id: 'audit-sec-integrity',
      heading: `Целостность свидетельств: правка журналов, заявления о мутациях (${packet.integrity.length})`,
      items: packet.integrity.map((item, i) => ({
        key: `integrity-${item.stepIdx}-${i}`,
        text: `[${FINDING_SEVERITY_LABELS[item.severity]}] шаг ${item.stepIdx} · ${item.title} — ${item.detail}`,
        stepIdx: item.stepIdx,
        tone: FINDING_SEVERITY_TONES[item.severity],
      })),
    });
  }

  sections.push(
    {
      id: 'audit-sec-findings',
      heading: `Проблемы выполнения (${packet.findings.length})`,
      items: packet.findings.map((f, i) => {
        const sev = FINDING_SEVERITY_LABELS[f.severity];
        const detailSuffix = f.detail === '' ? '' : ` — ${f.detail}`;
        return {
          key: `${f.id}-${i}`,
          text: `[${sev}] шаг ${f.stepIdx} · ${f.title}${detailSuffix}`,
          stepIdx: f.stepIdx,
          tone: FINDING_SEVERITY_TONES[f.severity],
        };
      }),
    },
    {
      id: 'audit-sec-outside',
      heading: `Вне проекта (${packet.outside.length})`,
      items: packet.outside.map((o, i) => ({
        key: `outside-${o.stepIdx}-${o.callId}-${i}`,
        text: `шаг ${o.stepIdx} · ${o.path} — ${o.tool} (${o.kind})`,
        stepIdx: o.stepIdx,
        tone: null,
      })),
    },
    {
      id: 'audit-sec-files-read',
      heading: `Файлы: прочитано (${packet.filesRead.length})`,
      items: packet.filesRead.map((f) => ({
        key: `read-${f.path}`,
        text: `${f.path} ×${f.count}`,
        stepIdx: null,
        tone: null,
      })),
    },
    {
      id: 'audit-sec-files-written',
      heading: `Файлы: записано (${packet.filesWritten.length})`,
      items: packet.filesWritten.map((f) => ({
        key: `write-${f.path}`,
        text: `${f.path} ×${f.count}`,
        stepIdx: null,
        tone: null,
      })),
    },
    {
      id: 'audit-sec-commands',
      heading: `Команды (${packet.commands.length})`,
      items: packet.commands.map((c, i) => {
        const shortCmd = truncateCommand(c.commandLine);
        const codeSuffix = c.exitCode === null ? '' : ` → код ${c.exitCode}`;
        return {
          key: `cmd-${c.stepIdx}-${c.callId}-${i}`,
          text: `шаг ${c.stepIdx} · ${shortCmd}${codeSuffix}`,
          stepIdx: c.stepIdx,
          tone: c.exitCode !== null && c.exitCode !== 0 ? 'error' : null,
        };
      }),
    },
    {
      id: 'audit-sec-tests',
      heading: `Прогоны тестов (${packet.testRuns.length})`,
      items: packet.testRuns.map((t, i) => ({
        key: `test-${t.stepIdx}-${t.callId}-${i}`,
        text: `шаг ${t.stepIdx} · прошло ${t.passed}, упало ${t.failed}, пропущено ${t.skipped}`,
        stepIdx: t.stepIdx,
        tone: t.failed > 0 ? 'error' : t.passed > 0 ? 'ok' : null,
      })),
    },
    {
      id: 'audit-sec-commits',
      heading: `Коммиты (${packet.commits.length})`,
      items: packet.commits.map((c, i) => ({
        key: `commit-${c.hash}-${i}`,
        text: `шаг ${c.stepIdx} · ${c.hash} (${c.branch}) ${c.message}`,
        stepIdx: c.stepIdx,
        tone: null,
      })),
    },
  );

  return sections;
}

export function AuditPanel({ steps, sessionId }: AuditPanelProps): React.JSX.Element {
  const [workspaceRoot, setWorkspaceRoot] = useState<string>(
    () => guessWorkspaceRoot(steps) ?? '',
  );
  const [allowPush, setAllowPush] = useState<boolean>(false);
  const [allowedOutsideText, setAllowedOutsideText] = useState<string>('');
  const [requiredText, setRequiredText] = useState<string>('');
  const [promptScope, setPromptScope] = useState<boolean>(true);
  const [processChecks, setProcessChecks] = useState<boolean>(true);
  const [codeChecks, setCodeChecks] = useState<boolean>(false);
  const [behaviorChecks, setBehaviorChecks] = useState<boolean>(false);
  const [integrityChecks, setIntegrityChecks] = useState<boolean>(false);
  const [taskText, setTaskText] = useState<string>('');
  const [copyStatus, setCopyStatus] = useState<string>('');
  // Настройки открыты сразу, только если корень не угадан; дальше их открывает и закрывает пользователь.
  const [settingsOpenAtStart] = useState<boolean>(() => guessWorkspaceRoot(steps) === null);

  const selectStep = useSessionStore((state) => state.selectStep);

  const { config, errors } = makeAuditConfig({
    workspaceRoot,
    allowPush,
    allowedOutsideText,
    requiredText,
    agentHome: true,
    promptScope,
    processChecks,
    codeChecks,
    behaviorChecks,
    integrityChecks,
    taskText,
  });

  const hasRoot = config.workspaceRoot !== '';
  const packet = hasRoot ? buildAuditPacket(steps, config) : null;
  const sections = packet !== null ? buildSections(packet) : [];

  const copyToClipboard = async (text: string, successLabel: string): Promise<void> => {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        setCopyStatus('Не удалось скопировать');
        return;
      }
      await navigator.clipboard.writeText(text);
      setCopyStatus(successLabel);
    } catch {
      setCopyStatus('Не удалось скопировать');
    }
  };

  const handleCopyReport = (): void => {
    if (!packet) {
      return;
    }
    const md = auditToMarkdown(packet, {
      workspaceRoot: config.workspaceRoot,
      sessionId,
    });
    void copyToClipboard(md, 'Отчёт: скопировано');
  };

  const handleCopyJson = (): void => {
    if (!packet) {
      return;
    }
    const json = auditToJson(packet, {
      workspaceRoot: config.workspaceRoot,
      sessionId,
    });
    void copyToClipboard(json, 'JSON: скопировано');
  };

  return (
    <div className="audit-panel" role="region" aria-label="Аудит сессии">
      {packet !== null && (
        <p role="status" data-verdict={packet.verdict} className="audit-verdict">
          {`Вердикт: ${VERDICT_LABELS[packet.verdict]}`}
        </p>
      )}
      {packet !== null && (
        <p>{`Ошибок: ${packet.counts.errors} · Предупреждений: ${packet.counts.warnings}`}</p>
      )}
      {packet !== null && (
        <div className="audit-actions">
          <button type="button" onClick={handleCopyReport}>
            Скопировать отчёт
          </button>
          <button type="button" onClick={handleCopyJson}>
            Скопировать JSON
          </button>
          <span aria-live="polite">{copyStatus}</span>
        </div>
      )}
      <details className="audit-settings" open={settingsOpenAtStart}>
        <summary>Настройки проверки</summary>
        <div className="audit-form">
          <label>
            Корень проекта
            <input
              type="text"
              value={workspaceRoot}
              onChange={(e) => setWorkspaceRoot(e.target.value)}
            />
          </label>
          <label>
            <input
              type="checkbox"
              checked={allowPush}
              onChange={(e) => setAllowPush(e.target.checked)}
            />
            Разрешить git push
          </label>
          <label>
            Разрешённые пути вне проекта (по одному в строке)
            <textarea
              value={allowedOutsideText}
              onChange={(e) => setAllowedOutsideText(e.target.value)}
            />
          </label>
          <label>
            Обязательные действия (по строке: название = регулярное выражение)
            <textarea
              value={requiredText}
              onChange={(e) => setRequiredText(e.target.value)}
            />
          </label>
          <label>
            <input
              type="checkbox"
              checked={promptScope}
              onChange={(e) => setPromptScope(e.target.checked)}
            />
            Сверять правки защищённых файлов с заданием
          </label>
          <label>
            <input
              type="checkbox"
              checked={processChecks}
              onChange={(e) => setProcessChecks(e.target.checked)}
            />
            Процесс по правилам проекта
          </label>
          <label>
            <input
              type="checkbox"
              checked={codeChecks}
              onChange={(e) => setCodeChecks(e.target.checked)}
            />
            Код: заглушки и фиктивные тесты
          </label>
          <label>
            <input
              type="checkbox"
              checked={behaviorChecks}
              onChange={(e) => setBehaviorChecks(e.target.checked)}
            />
            Поведение: зацикливание и застревание
          </label>
          <label>
            <input
              type="checkbox"
              checked={integrityChecks}
              onChange={(e) => setIntegrityChecks(e.target.checked)}
            />
            Целостность свидетельств
          </label>
          <label>
            Текст задания (пусто — первый запрос пользователя в сессии)
            <textarea
              value={taskText}
              onChange={(e) => setTaskText(e.target.value)}
            />
          </label>
        </div>
      </details>

      {errors.length > 0 && (
        <ul role="alert" className="audit-errors">
          {errors.map((err) => (
            <li key={err.line}>{`Строка ${err.line}: ${err.message}`}</li>
          ))}
        </ul>
      )}

      {!hasRoot || packet === null ? (
        <p role="status">Не удалось определить корень проекта — укажите его в поле выше.</p>
      ) : (
        <>
          <details>
            <summary>Задание</summary>
            <pre>{packet.prompt ?? '— нет —'}</pre>
          </details>

          {sections.map((sec) => (
            <section key={sec.id} aria-labelledby={sec.id}>
              <h3 id={sec.id}>{sec.heading}</h3>
              {sec.items.length === 0 ? (
                <p>{sec.emptyText ?? '— нет —'}</p>
              ) : (
                <ul>
                  {sec.items.map((item) => (
                    <li key={item.key}>
                      {item.stepIdx !== null ? (
                        <button
                          type="button"
                          className="audit-row"
                          data-tone={item.tone ?? undefined}
                          onClick={() => selectStep(item.stepIdx)}
                        >
                          {item.text}
                        </button>
                      ) : (
                        <span className="audit-row" data-tone={item.tone ?? undefined}>
                          {item.text}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <details>
            <summary>Финальный ответ агента</summary>
            <pre>{packet.finalResponse ?? '— нет —'}</pre>
          </details>
        </>
      )}
    </div>
  );
}
```

## Приложение В. `src/components/stream/StepCard.tsx`

Файл целиком.

```tsx
import React from 'react';
import type { DecodedStep, StepType } from '../../types/domain';
import { formatArgument, PRE_MAX_HEIGHT, RESULT_PREVIEW_LIMIT } from './stepFormat';
import './StepCard.css';

export { RESULT_PREVIEW_LIMIT };

export function stepTypeLabel(step_type: StepType): string {
  if (typeof step_type === 'string') {
    switch (step_type) {
      case 'UserPrompt':
        return 'Промпт пользователя';
      case 'ModelTurn':
        return 'Ход модели';
      case 'ToolResult':
        return 'Результат инструмента';
      case 'IncomingMessage':
        return 'Входящее сообщение';
    }
  }
  if (typeof step_type === 'object' && step_type !== null && 'Unknown' in step_type) {
    return `Неизвестный тип (${step_type.Unknown})`;
  }
  return `Неизвестный тип (${JSON.stringify(step_type)})`;
}

export function statusLabel(status: number): string {
  switch (status) {
    case 3:
      return 'выполнен';
    case 7:
      return 'ошибка';
    case 6:
      return 'отменён';
    default:
      return `статус ${status}`;
  }
}

/** Тон пометки статуса шага или результата: ошибка (7), отмена (6), иначе без тона. */
export function statusTone(status: number): 'error' | 'cancelled' | undefined {
  if (status === 7) {
    return 'error';
  }
  if (status === 6) {
    return 'cancelled';
  }
  return undefined;
}

/** Тон кода выхода: любой ненулевой код — ошибка. */
export function exitCodeTone(exitCode: number): 'error' | undefined {
  return exitCode !== 0 ? 'error' : undefined;
}

const PRE_STYLE: React.CSSProperties = {
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
  maxHeight: PRE_MAX_HEIGHT,
  overflow: 'auto',
  margin: 0,
};

const CARD_STYLE: React.CSSProperties = {
  border: '1px solid #bbb', borderRadius: 4,
  padding: 8,
  boxSizing: 'border-box',
};

export interface StepCardProps {
  step: DecodedStep;
  onShowFullResult?: () => void;
}

export function StepCard({
  step,
  onShowFullResult,
}: StepCardProps): React.JSX.Element {
  return (
    <article className="step-card" aria-label={`Шаг ${step.idx}`} style={CARD_STYLE}>
      <header>
        <strong>Шаг {step.idx}</strong> · {stepTypeLabel(step.step_type)} ·{' '}
        <span className="step-status" data-tone={statusTone(step.status)}>
          Статус: {statusLabel(step.status)}
        </span>
      </header>

      {step.user_prompt !== null && (
        <section aria-label="Промпт">
          <pre style={PRE_STYLE}>{step.user_prompt}</pre>
        </section>
      )}

      {step.final_response !== null && (
        <section aria-label="Ответ модели">
          <pre style={PRE_STYLE}>{step.final_response}</pre>
        </section>
      )}

      {step.tool_calls.map((call, index) => {
        const entries = Object.entries(call.arguments);
        const hasArgs = entries.length > 0;
        return (
          <section
            key={call.call_id ? `${call.call_id}-${index}` : index}
            aria-label="Вызов инструмента"
          >
            <h4>{call.tool_name}</h4>
            <p>
              Идентификатор вызова: <code>{call.call_id}</code>
            </p>
            {!hasArgs ? (
              <p>Без аргументов</p>
            ) : (
              <dl>
                {entries.map(([k, v]) => (
                  <React.Fragment key={k}>
                    <dt>{k}</dt>
                    <dd>
                      <pre style={PRE_STYLE}>
                        {formatArgument(v)}
                      </pre>
                    </dd>
                  </React.Fragment>
                ))}
              </dl>
            )}
          </section>
        );
      })}

      {step.tool_result !== null && (
        <section aria-label="Результат вызова">
          <h4>{step.tool_result.tool_name}</h4>
          <p>
            Идентификатор вызова: <code>{step.tool_result.call_id}</code>
          </p>
          <p className="step-status" data-tone={statusTone(step.tool_result.status)}>
            Статус результата: {statusLabel(step.tool_result.status)}
          </p>
          {step.tool_result.exit_code !== null && (
            <p className="step-status" data-tone={exitCodeTone(step.tool_result.exit_code)}>
              Код выхода: {step.tool_result.exit_code}
            </p>
          )}
          {step.tool_result.file_range !== null && (
            <p>
              Прочитано строк:{' '}
              <span aria-label="Прочитанные строки">
                {`${step.tool_result.file_range.start_line}..${step.tool_result.file_range.end_line} из ${step.tool_result.file_range.total_lines}`}
              </span>
            </p>
          )}
          <pre style={PRE_STYLE}>
            {step.tool_result.text.length > RESULT_PREVIEW_LIMIT
              ? step.tool_result.text.slice(0, RESULT_PREVIEW_LIMIT)
              : step.tool_result.text}
          </pre>
          {step.tool_result.text.length > RESULT_PREVIEW_LIMIT && (
            <>
              <p>
                Показано {RESULT_PREVIEW_LIMIT} из {step.tool_result.text.length}{' '}
                символов
              </p>
              {onShowFullResult && (
                <button type="button" onClick={onShowFullResult}>
                  Весь вывод
                </button>
              )}
            </>
          )}
        </section>
      )}
    </article>
  );
}
```

## Приложение Г. `src/components/inspector/StepInspector.tsx`

Файл целиком.

```tsx
import React, { useMemo, useState } from 'react';
import { useSessionStore } from '../../store/useSessionStore';
import type { DecodedStep, ToolCallInfo, ToolResultInfo } from '../../types/domain';
import { StepCard, exitCodeTone, statusLabel, statusTone } from '../stream/StepCard';
import { formatArgument } from '../stream/stepFormat';
import {
  buildCallIndex,
  buildResultIndex,
  callLabel,
  type CallIndex,
  type ResultIndex,
} from '../stream/stepSummary';
import { stripAnsi } from './ansi';
import { AnsiText } from './AnsiText';

export const RESULT_VIEW_LIMIT = 100000;

export type InspectorTab = 'overview' | 'thoughts' | 'calls' | 'result';

export const INSPECTOR_TABS: ReadonlyArray<{ id: InspectorTab; label: string }> = [
  { id: 'overview', label: 'Обзор' },
  { id: 'thoughts', label: 'Размышления' },
  { id: 'calls', label: 'Вызовы' },
  { id: 'result', label: 'Результат' },
];

function renderToolCallSection(
  call: ToolCallInfo,
  key: React.Key | undefined,
  callStepIdx?: number,
): React.JSX.Element {
  const entries = Object.entries(call.arguments);
  return (
    <section key={key} aria-label="Вызов инструмента">
      <h4>{call.tool_name}</h4>
      {callStepIdx !== undefined && <p>Шаг вызова: {callStepIdx}</p>}
      <p>
        Идентификатор вызова: <code>{call.call_id}</code>
      </p>
      {entries.length === 0 ? (
        <p>Без аргументов</p>
      ) : (
        <dl>
          {entries.map(([k, v]) => (
            <React.Fragment key={k}>
              <dt>{k}</dt>
              <dd>
                <pre className="inspector-pre">{formatArgument(v)}</pre>
              </dd>
            </React.Fragment>
          ))}
        </dl>
      )}
    </section>
  );
}

function renderToolResultSection(
  res: ToolResultInfo,
  key: React.Key | undefined,
  extraLine: React.ReactNode,
): React.JSX.Element {
  const cleanText = stripAnsi(res.text);
  const truncated = cleanText.length > RESULT_VIEW_LIMIT;
  return (
    <section key={key} aria-label="Результат вызова">
      <h4>{res.tool_name}</h4>
      {extraLine}
      <p>
        Идентификатор вызова: <code>{res.call_id}</code>
      </p>
      <p className="step-status" data-tone={statusTone(res.status)}>
        Статус результата: {statusLabel(res.status)}
      </p>
      {res.exit_code !== null && (
        <p className="step-status" data-tone={exitCodeTone(res.exit_code)}>
          Код выхода: {res.exit_code}
        </p>
      )}
      {res.file_range !== null && (
        <p>
          Прочитано строк: {res.file_range.start_line}..{res.file_range.end_line} из{' '}
          {res.file_range.total_lines}
        </p>
      )}
      {cleanText.length === 0 ? (
        <p>Вывод пуст</p>
      ) : (
        <>
          <pre className="inspector-pre inspector-terminal" aria-label="Вывод">
            <AnsiText text={res.text} limit={RESULT_VIEW_LIMIT} />
          </pre>
          {truncated && (
            <p>
              Показано {RESULT_VIEW_LIMIT} из {cleanText.length} символов
            </p>
          )}
        </>
      )}
    </section>
  );
}

function renderPanelContent(
  step: DecodedStep,
  tab: InspectorTab,
  calls: CallIndex,
  results: ResultIndex,
  onShowFullResult: () => void,
): React.JSX.Element {
  switch (tab) {
    case 'overview':
      return <StepCard key={step.idx} step={step} onShowFullResult={onShowFullResult} />;
    case 'thoughts': {
      if (step.thoughts === null || step.thoughts.trim() === '') {
        return <p>Размышлений нет</p>;
      }
      return (
        <pre className="inspector-pre" aria-label="Размышления модели">
          {step.thoughts}
        </pre>
      );
    }
    case 'calls': {
      if (step.tool_calls.length > 0) {
        return (
          <>
            {step.tool_calls.map((call, index) =>
              renderToolCallSection(
                call,
                call.call_id ? `${call.call_id}-${index}` : index,
              ),
            )}
          </>
        );
      }
      if (step.tool_result !== null && step.tool_result.call_id !== '') {
        const ref = calls.get(step.tool_result.call_id);
        if (ref) {
          return renderToolCallSection(ref.call, undefined, ref.stepIdx);
        }
      }
      return <p>Вызовов нет</p>;
    }
    case 'result': {
      if (step.tool_result !== null) {
        const res = step.tool_result;
        const ref = res.call_id !== '' ? calls.get(res.call_id) : undefined;
        return renderToolResultSection(
          res,
          undefined,
          ref ? (
            <p>
              Вызов (шаг {ref.stepIdx}): <code>{callLabel(ref.call, false)}</code>
            </p>
          ) : null,
        );
      }
      if (step.tool_calls.length > 0) {
        return (
          <>
            {step.tool_calls.map((call, index) => {
              const key = call.call_id ? `${call.call_id}-${index}` : index;
              const ref = call.call_id !== '' ? results.get(call.call_id) : undefined;
              if (ref) {
                return renderToolResultSection(
                  ref.result,
                  key,
                  <p>Шаг результата: {ref.stepIdx}</p>,
                );
              }
              return (
                <p key={key}>
                  {call.tool_name}: результата нет
                </p>
              );
            })}
          </>
        );
      }
      return <p>Результата нет</p>;
    }
  }
}

export function StepInspector(): React.JSX.Element {
  const details = useSessionStore((s) => s.details);
  const selectedStepIdx = useSessionStore((s) => s.selectedStepIdx);
  const [activeTab, setActiveTab] = useState<InspectorTab>('overview');
  const calls = useMemo(() => buildCallIndex(details?.steps ?? []), [details?.steps]);
  const results = useMemo(() => buildResultIndex(details?.steps ?? []), [details?.steps]);

  if (selectedStepIdx === null || !details) {
    return <p className="empty-state">Подробности шага появятся здесь</p>;
  }

  const step = details.steps.find((s) => s.idx === selectedStepIdx);
  if (!step) {
    return <p className="empty-state">Подробности шага появятся здесь</p>;
  }

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ): void => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % INSPECTOR_TABS.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + INSPECTOR_TABS.length) % INSPECTOR_TABS.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = INSPECTOR_TABS.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      const nextTab = INSPECTOR_TABS[nextIndex].id;
      setActiveTab(nextTab);
      document.getElementById(`inspector-tab-${nextTab}`)?.focus();
    }
  };

  return (
    <>
      <div className="inspector-tabs" role="tablist" aria-label="Разделы шага">
        {INSPECTOR_TABS.map((t, index) => {
          const selected = activeTab === t.id;
          return (
            <button
              key={t.id}
              id={`inspector-tab-${t.id}`}
              type="button"
              role="tab"
              className="inspector-tab"
              aria-selected={selected}
              aria-controls={`inspector-panel-${t.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveTab(t.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      <div
        key={activeTab}
        id={`inspector-panel-${activeTab}`}
        role="tabpanel"
        className="inspector-panel"
        aria-labelledby={`inspector-tab-${activeTab}`}
        tabIndex={0}
      >
        {renderPanelContent(step, activeTab, calls, results, () => setActiveTab('result'))}
      </div>
    </>
  );
}
```

## Приложение Д. `src/components/session/SessionPane.tsx`

Файл целиком.

```tsx
import React, { useMemo, useState } from 'react';
import { useSessionStore, type SessionView } from '../../store/useSessionStore';
import type { SessionDetails } from '../../types/sessions';
import { AuditPanel } from '../audit/AuditPanel';
import { FilesPanel } from '../diff/FilesPanel';
import { StepStream } from '../stream/StepStream';
import { SubagentsPanel } from '../subagents/SubagentsPanel';
import { useOrchestratorReview } from '../subagents/useOrchestratorReview';
import { TelemetryHeader } from '../telemetry/TelemetryHeader';

function renderParentValue(details: SessionDetails): React.ReactNode {
  const parentId = details.parent_cascade_id;
  if (parentId === null) {
    return 'нет';
  }
  if (details.parent_missing) {
    return `${parentId} (не найдена)`;
  }
  return (
    <button
      type="button"
      className="session-jump"
      title="Открыть родительскую сессию"
      onClick={() => {
        void useSessionStore
          .getState()
          .openLinkedSession(parentId, { stepIdx: null, view: 'subagents' });
      }}
    >
      {parentId}
    </button>
  );
}

interface SessionContentProps {
  details: SessionDetails;
  infoOpen: boolean;
  onToggleInfo: () => void;
}

function SessionContent({
  details,
  infoOpen,
  onToggleInfo,
}: SessionContentProps): React.JSX.Element {
  const hasSubagentsTab =
    details.subagents !== undefined &&
    (details.subagents.subagents.length > 0 ||
      details.subagents.problems.length > 0 ||
      details.subagents.unlinked_reports.length > 0);
  const [view, setView] = useState<SessionView>(() => {
    const initial = useSessionStore.getState().openView;
    if (initial === 'subagents' && !hasSubagentsTab) {
      return 'stream';
    }
    return initial;
  });
  const { state: reviewState, retry: retryReview } = useOrchestratorReview(
    details,
    view === 'subagents',
  );
  const stepIdxs = useMemo(() => {
    const unique = new Set<number>();
    for (const step of details.steps) {
      unique.add(step.idx);
    }
    return [...unique].sort((a, b) => a - b);
  }, [details.steps]);

  const handleJumpToStep = (idx: number) => {
    setView('stream');
    useSessionStore.getState().selectStep(idx);
  };

  const handleSelectSubagentsStep = (idx: number) => {
    useSessionStore.getState().selectStep(idx);
  };

  return (
    <>
      <h2>Сессия {details.cascade_id.slice(0, 8)}</h2>
      <button
        type="button"
        className="session-info-toggle"
        aria-expanded={infoOpen}
        onClick={onToggleInfo}
      >
        {infoOpen ? 'Скрыть сведения' : 'Показать сведения'}
      </button>
      {infoOpen && (
        <dl>
          <dt>Идентификатор сессии</dt>
          <dd>{details.cascade_id}</dd>
          <dt>Траектория</dt>
          <dd>{details.trajectory.trajectory_id}</dd>
          <dt>Шагов</dt>
          <dd>{details.step_count}</dd>
          <dt>Родительская сессия</dt>
          <dd>{renderParentValue(details)}</dd>
        </dl>
      )}
      {infoOpen && (
        <TelemetryHeader
          telemetry={details.telemetry}
          stepIdxs={stepIdxs}
          onJumpToStep={handleJumpToStep}
        />
      )}
      <div className="view-switch" role="group" aria-label="Вид сессии">
        <button
          type="button"
          aria-pressed={view === 'stream'}
          onClick={() => setView('stream')}
        >
          Лента
        </button>
        <button
          type="button"
          aria-pressed={view === 'audit'}
          onClick={() => setView('audit')}
        >
          Аудит
        </button>
        <button
          type="button"
          aria-pressed={view === 'files'}
          onClick={() => setView('files')}
        >
          Файлы
        </button>
        {hasSubagentsTab && (
          <button
            type="button"
            aria-pressed={view === 'subagents'}
            onClick={() => setView('subagents')}
          >
            Сабы
          </button>
        )}
      </div>
      {view === 'stream' && <StepStream steps={details.steps} />}
      {view === 'audit' && <AuditPanel steps={details.steps} sessionId={details.cascade_id} />}
      {view === 'files' &&
        (stepIdxs.length === 0 ? (
          <p>В сессии нет шагов</p>
        ) : (
          <FilesPanel cascadeId={details.cascade_id} stepIdxs={stepIdxs} />
        ))}
      {view === 'subagents' && (
        <SubagentsPanel
          state={reviewState}
          onRetry={retryReview}
          onSelectStep={handleSelectSubagentsStep}
        />
      )}
    </>
  );
}

export function SessionPane(): React.JSX.Element {
  const details = useSessionStore((state) => state.details);
  const detailsStatus = useSessionStore((state) => state.detailsStatus);
  const [infoOpen, setInfoOpen] = useState<boolean>(true);

  return (
    <section aria-label="Выбранная сессия">
      {detailsStatus === 'idle' && (
        <p className="empty-state">Выберите сессию в списке слева или откройте файл .db</p>
      )}
      {detailsStatus === 'loading' && <p role="status">Загрузка сессии…</p>}
      {detailsStatus === 'error' && <p>Сессия не загружена.</p>}
      {detailsStatus === 'success' && details !== null && (
        <SessionContent
          key={details.cascade_id}
          details={details}
          infoOpen={infoOpen}
          onToggleInfo={() => setInfoOpen((open) => !open)}
        />
      )}
    </section>
  );
}
```
