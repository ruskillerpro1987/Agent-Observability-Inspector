# ТЗ: шаг 8.2 — раскладка окна

Шаг 8.1 закрыт (`1d8eea8`). План 8.x: 8.1 основа оформления → **8.2 раскладка** → 8.3 детали. Вид согласован с пользователем на демо-стенде (`npm run demo`) по черновику верификатора.

Что мешает сейчас:
- **«Аудит».** Сверху форма настроек из 11 полей. Вердикт виден только после прокрутки: на 1280×800 он ниже края окна.
- **Шапка сессии.** Сведения (4 строки) и телеметрия (5 строк) занимают ~180 px, их нельзя скрыть. Под ленту, аудит и «Сабы» остаётся мало места.
- **«Файлы».** Панель кнопок «В начало / Назад / … / В конец» уезжает вверх вместе со списком при прокрутке длинного файла.
- **Узкое окно (ошибка раскладки).** Боковые панели держат свою ширину (320 и 480 px, `flex: 0 0 auto`), и средняя колонка «Сессия» сжимается почти до нуля. В `tauri.conf.json` нет минимальной ширины окна. На 320 px видна только боковая панель, и её кнопка «Открыть .db…» и селект «Все проекты» обрезаны справа.

Замер на демо-стенде (Chrome, обе темы одинаково; ширины панелей по умолчанию 320 / 480):

| | Сейчас | После шага |
|---|---|---|
| ширина средней колонки при окне 1280 | 472 px | 472 px |
| … при окне 960 | 152 px | 360 px (боковые 234 и 358) |
| … при окне 683 (пол-экрана ноутбука) | 32 px | панели в столбик, колонка во всю ширину |
| окно 320: что-то выходит за правый край | да | нет |
| «Аудит» `7363ff4a`, 1280×800: верх вердикта | 772,89 px — ниже видимой части панели (низ 766,61) | 343,59 px |
| лента `7363ff4a`, 1280×800, сведения скрыты: верх / высота | — | 115,69 / 650,92 px (открыты: 330,59 / 436,02) |

Режим — починка: код существует, заготовка не нужна. Меняются четыре файла:
- `src/App.css` — целиком по листингу (Приложение А);
- `src/components/session/SessionPane.tsx` — целиком по листингу (Приложение Б);
- `src/components/audit/AuditPanel.tsx` — два места по Приложению В;
- `src/components/diff/FilesPanel.tsx` — одно место по Приложению Г.

Остальной код в этом шаге не меняется. Это касается:
- `src/theme/themes.ts`, `useLayoutStore` и `tauri.conf.json`;
- текстов, расчётов и прочей разметки компонентов;
- IPC и Rust.

## 1. Разметка

1.1. **`AuditPanel.tsx` — вердикт сверху, настройки в раскрываемом блоке.**
- Новое состояние после `copyStatus`: `const [settingsOpenAtStart] = useState<boolean>(() => guessWorkspaceRoot(steps) === null);` с комментарием из листинга. Настройки открыты сразу, только если корень проекта не угадан; дальше их открывает и закрывает пользователь, перерисовка открытое состояние не сбрасывает.
- Порядок прямых детей `.audit-panel`, когда корень есть:
  1. `p.audit-verdict` (`role="status"`, `data-verdict`);
  2. `p` «Ошибок: N · Предупреждений: M»;
  3. `div.audit-actions` (обе кнопки копирования и строка состояния — как раньше);
  4. `details.audit-settings` — первым ребёнком `summary` «Настройки проверки», вторым — прежний `div.audit-form` без изменений внутри;
  5. список ошибок настроек `ul.audit-errors` (если есть);
  6. `details` «Задание», разделы, `details` «Финальный ответ агента» — как раньше.
- Когда корня нет: `details.audit-settings` (открыт), список ошибок (если есть), `p` «Не удалось определить корень проекта — укажите его в поле выше.» (текст прежний и теперь верен: поле выше). Вердикта, счётчиков и кнопок нет.
- Вердикт, счётчики и кнопки — три отдельных условия `packet !== null && (…)`, а `details.audit-settings` стоит в дереве всегда на одном месте. Поэтому при стирании и вводе корня поле ввода и блок настроек не пересоздаются (фокус не теряется, открытое состояние сохраняется).

1.2. **`SessionPane.tsx` — сведения сессии можно скрыть.**
- Сразу после `h2` — кнопка `button.session-info-toggle` (`type="button"`, `aria-expanded`): «Скрыть сведения», когда сведения видны, и «Показать сведения», когда скрыты.
- `dl` и `TelemetryHeader` выводятся, только когда сведения видны. Обёрток нет: `h2`, кнопка, `dl`, телеметрия, переключатель вида, содержимое — прямые дети секции.
- Состояние хранится в `SessionPane` (`useState(true)`) и передаётся в `SessionContent`. Скрытые сведения остаются скрытыми при смене вида и при переходе к другой сессии; после перезапуска окна сведения снова видны.

1.3. **`FilesPanel.tsx` — закреплённая панель кнопок.** `TimeTravelBar`, `div[role="radiogroup"]` «Сравнение» и селект «Базовый шаг» (когда выбран «С шага…») обёрнуты в `div.files-toolbar` — первый ребёнок `.files-panel`. Тело (галочка, список файлов, дифф, проверки) — после обёртки, как раньше.

## 2. `src/App.css`

Заменить содержимое файла листингом из Приложения А — дословно, байт в байт. Переводы строк LF, в конце файла один перевод строки.

Что меняется по смыслу (для тестов; источник истины — листинг). Правила 8.1, не названные здесь, не меняются.

2.1. **Средняя колонка не исчезает.**
- `.layout > section`: `position: relative`, `flex: 1 1 0%` (было `1 1 auto`), `min-width: 360px` (было `0`).
- Новое правило `.layout > .panel` сразу после `.panel`: `flex-shrink: 1`, `min-width: 160px`. Правило `.panel` остаётся с `flex: 0 0 auto`; более сильный селектор разрешает боковым панелям сжиматься.
- Итог: пока места хватает, средняя колонка берёт остаток; когда остаток меньше 360 px, сжимаются боковые панели, но не уже 160 px.

2.2. **Кнопка сведений** `.session-info-toggle`: `position: absolute`, `top: 12px`, `right: 16px`, `padding: 1px 8px`, `font-size: 11px` — в правом верхнем углу секции, на одной высоте с заголовком.

2.3. **Боковая панель на узком окне.**
- `.sidebar-head`: добавлен `flex-wrap: wrap`.
- Новое `.sidebar-controls select { min-width: 0; }` — селекты сжимаются в своих колонках.
- Новые правила блока открытого файла:
  - `.sidebar > section[aria-label="Открытый файл"]` — колонка с зазором 2px, 12px;
  - `… > p` — `margin: 0`, `max-width: 100%`, `overflow-wrap: anywhere`.

2.4. **Настройки аудита.**
- `.audit-settings`: рамка `1px solid var(--aoi-border)`, скругление 4px, фон `--aoi-bg-panel`, отступы.
- `.audit-settings > summary`: 12px, приглушённый.
- `.audit-settings[open] > summary`: `margin-bottom: 8px`.
- `.audit-settings > .audit-form`: `margin-bottom: 0`.

2.5. **Панель кнопок «Файлов».**
- `.files-toolbar`: `position: sticky`, `top: 0`, `z-index: 1`, flex с переносом, нижняя граница `--aoi-border`, фон `--aoi-bg` (иначе прокручиваемый текст просвечивает).
- `.files-toolbar > .timetravel-bar`: `flex: 1 1 100%`, `margin-bottom: 0`.
- `.files-toolbar > [role="radiogroup"]`: `margin-bottom: 0`.

2.6. **Узкое окно — `@media (max-width: 759px)` в конце файла.** Панели встают в столбик: список сессий, сессия, инспектор.
- `.layout`: `flex-direction: column`, `overflow-y: auto`.
- `.layout > .panel`: `flex: 0 0 auto`, `width: auto !important` (перекрывает ширину из атрибута `style`), `min-width: 0`, `max-height: 45%`.
- `[data-panel="left"]` и `[data-panel="right"]`: граница снизу / сверху вместо боковой.
- `.resize-handle`: `display: none`.
- `.layout > section`: `flex: 0 0 auto`, `min-width: 0`, `height: 85%`, `min-height: 320px`.
- Высоты — в процентах от `.layout`, не в `vh`: старый тест запрещает `vh`, кроме `.container`.

Цвета — только токены `--aoi-*`; новых `color-mix` нет (их по-прежнему ровно 4). Новых токенов и переменных нет.

## 3. Старый тест — правка верификатора (уже в рабочем дереве; коммитит tester первым коммитом с ролью tester)

`src/components/session/SessionPane.audit.test.tsx` (SHA-256 `0DC1835DF4CE16A7950EEC2F74CBE635DF74C2FBDD779BEC6AC7D80A45933802`). Тест W2 перечислял прямых детей секции поимённо: `H2, DL, SECTION, DIV.view-switch`, всего 5. С кнопкой сведений стало `H2, BUTTON.session-info-toggle, DL, SECTION, DIV.view-switch`, всего 6; телеметрия — ребёнок с индексом 3. На текущем коде W2 красный. Остальные старые тесты не менять.

## 4. Тесты (пишет tester; не меньше перечисленного)

Два новых файла:
- `tests/app_css82.test.ts` — разбор `App.css`. Разбор должен видеть правила внутри `@media` и различать их с верхним уровнем (правило ищется по паре «условие `@media` или верхний уровень» + точный список селекторов; пробелы не важны).
- `src/App.layout82.test.tsx` — разметка; первая строка `// @vitest-environment jsdom`, затем `import '../tests/_guard.mjs';`. Образцы подготовки: `SessionPane.audit.test.tsx` (заглушка `StepStream`, `useSessionStore.setState`), `FilesPanel.test.tsx` (заглушка `getTimeTravelSnapshot`), `AuditPanel.actions.test.tsx` (настоящие шаги `tests/fixtures/real_steps_7363ff4a.json` — корень угадывается). Пустой список шагов — корень не угадывается.

Свойства — по точному значению из листинга.

4.1. **Аудит с корнем.**
- Прямые дети панели: [0] `p.audit-verdict` с `role="status"`, [1] счётчики по образцу `/^Ошибок: \d+ · Предупреждений: \d+$/`, [2] `div.audit-actions`, [3] `details.audit-settings`, [4] `details` с `summary` «Задание».
- `details.audit-settings` закрыт; у него ровно два ребёнка: `summary` «Настройки проверки» и `div.audit-form`; поле «Корень проекта» внутри этого `details`; `.audit-form` в документе одна.

4.2. **Аудит без корня.** `details.audit-settings` открыт и стоит первым ребёнком панели; последний ребёнок — `p` со статусом «…укажите его в поле выше.»; `.audit-verdict` и `.audit-actions` нет.

4.3. **Поле и блок не пересоздаются.**
- С корнем: стереть корень → тот же элемент поля (`toBe`), вердикта нет; ввести корень → тот же элемент поля, первый ребёнок панели — вердикт.
- Без корня: ввести корень → тот же элемент `details`, он по-прежнему открыт, стоит ребёнком [3], первый ребёнок — вердикт.

4.4. **Открытое состояние не сбрасывается перерисовкой.** Открыть `details` (через `open = true`), вызвать перерисовку (например, щелчок по галочке «Разрешить git push») → открыт, тот же элемент; закрыть и снова перерисовать → закрыт.

4.5. **Сведения сессии.**
- По умолчанию: ребёнок секции [1] — `button` с классом ровно `session-info-toggle`, `type="button"`, `aria-expanded="true"`, текст «Скрыть сведения»; есть `dl` и область «Телеметрия модели».
- После щелчка: текст «Показать сведения», `aria-expanded="false"`, нет `dl` и телеметрии; первые три ребёнка — `H2`, `BUTTON.session-info-toggle`, `DIV.view-switch`; повторный щелчок возвращает `dl`.
- Скрытые сведения остаются скрытыми после переключения на «Аудит» и после смены сессии в хранилище (новый заголовок «Сессия …», кнопка «Показать сведения»).

4.6. **«Файлы».** Первый ребёнок `.files-panel` — `div` с классом ровно `files-toolbar`; его дети: `.timetravel-bar`, `[role="radiogroup"]` (всего 2). После выбора «С шага…» селект «Базовый шаг» — третий ребёнок той же обёртки. `.files-toolbar` в документе один; тело (например, «Нет изменённых файлов») вне обёртки.

4.7. **CSS п.2.1–2.5.** Каждое значение из п.2.1–2.5 — по точному значению. Отдельно: правило `.panel` по-прежнему `flex: 0 0 auto`.

4.8. **CSS п.2.6.**
- В файле ровно один `@media`-блок — `(max-width: 759px)` (пробелы не важны), и все правила с условием лежат в нём.
- Каждое значение п.2.6 — по точному значению, включая `width: auto !important`, `max-height: 45%` и `height: 85%`.

4.9. **Порядок правил.** Нет двух правил с одинаковым списком селекторов на одном уровне (верхний уровень и внутри `@media` — отдельно). Цветовые литералы и `vh` уже проверяет `app_css.test.ts`, не дублировать.

Красный прогон — на текущем коде (после коммита tester). Красными могут быть только новые тесты и W2 из п.3. Зелёными на текущем коде могут остаться проверки того, что не меняется (правило `.panel`, отсутствие дублей).

## 5. Builder

5.1. п.1 и п.2 дословно по листингам. Ничего больше в коде не менять.

5.2. Доказательства:
- гейты на последнем коммите с кодом — всё, что требует evidence;
- мутации — сколько требует `verify_task`, по каждому изменённому файлу. Обязательны:
  - `App.css`: «`min-width` секции 360px → 0», «`.files-toolbar` без `position: sticky`», «`@media` с другой шириной»;
  - `AuditPanel.tsx`: «настройки открыты всегда»;
  - `SessionPane.tsx`: «сведения скрыты по умолчанию»;
  - `FilesPanel.tsx`: «селект «Базовый шаг» вне `.files-toolbar`»;
- `capture_evidence`;
- `verify_task --base 1d8eea8` без `--solo` → TASK DONE.

5.3. Замер на демо-стенде: `npm run demo`, Chrome через Playwright, обе темы, новый контекст браузера на каждую тему. Сценарии:
- 1280×800, сессия `7363ff4a`, «Аудит»: верх и низ вердикта, `details.audit-settings` закрыт, вердикт — первый ребёнок панели;
- «Лента»: верх и высота ленты при видимых сведениях и после «Скрыть сведения»; после перехода к `75424907` сведения скрыты;
- `75424907`, «Показать сведения», «Файлы», «В конец», «Показать без изменений», `capture_evidence.mjs`; у `.files-panel` поставить `scrollTop = 600`; верх `.files-toolbar` совпадает с верхом `.files-panel` (±1 px);
- ширины 1280×800, 960×700, 683×700, 320×640:
  - ширины и верх левой панели, секции, правой панели;
  - `flex-direction` у `.layout`;
  - нет горизонтальной прокрутки страницы;
  - ни один элемент боковой панели и шапки сессии не выходит за правый край;
- ошибок страницы нет.

Числа — в отчёте. Скрипт замеров — во временной папке сессии, не в репозитории.

## 6. Что не делаем в 8.2

- Запоминать «Скрыть сведения» между запусками окна (в `useLayoutStore`) — не делаем.
- Минимальная ширина окна в `tauri.conf.json` — не задаём.
- Значки, бейджи вердикта и статусов, пустые состояния — шаг 8.3.

## 7. Проверка верификатора (агент её не делает)

- Свой эталон (= листинги), симуляция тестов, мутации по коду агента.
- Сверка четырёх файлов агента с эталоном байт в байт.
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
  font-size: 12px;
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
  padding: 2px 4px;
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
  border-color: transparent;
  background: transparent;
  text-align: left;
  font-family: ui-monospace, Consolas, monospace;
}

.files-panel ul[aria-label="Файлы на шаге"] > li > button:hover {
  background: var(--aoi-bg-elevated);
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

## Приложение Б. `src/components/session/SessionPane.tsx`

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
        <p>Выберите сессию в списке слева или откройте файл .db</p>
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

## Приложение В. `src/components/audit/AuditPanel.tsx`

В1. Сразу после строки `const [copyStatus, setCopyStatus] = useState<string>('');` вставить две строки:

```tsx
  // Настройки открыты сразу, только если корень не угадан; дальше их открывает и закрывает пользователь.
  const [settingsOpenAtStart] = useState<boolean>(() => guessWorkspaceRoot(steps) === null);
```

В2. Заменить весь `return (…)` функции `AuditPanel` — от строки `  return (` перед `<div className="audit-panel"` до конца файла — на:

```tsx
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
                          onClick={() => selectStep(item.stepIdx)}
                        >
                          {item.text}
                        </button>
                      ) : (
                        <span className="audit-row">{item.text}</span>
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

## Приложение Г. `src/components/diff/FilesPanel.tsx`

Заменить весь `return (…)` функции `FilesPanel` — от строки `  return (` перед `<div className="files-panel">` до конца файла — на:

```tsx
  return (
    <div className="files-panel">
      <div className="files-toolbar">
        <TimeTravelBar stepIdxs={stepIdxs} currentIdx={currentIdx} onSelect={selectStep} />
        <div role="radiogroup" aria-label="Сравнение">
          <label>
            <input
              type="radio"
              name={`compare-mode-${cascadeId}`}
              checked={compareMode === 'prev'}
              onChange={() => setCompareMode('prev')}
            />
            С предыдущим шагом
          </label>
          <label>
            <input
              type="radio"
              name={`compare-mode-${cascadeId}`}
              checked={compareMode === 'custom'}
              onChange={() => setCompareMode('custom')}
            />
            С шага…
          </label>
        </div>
        {compareMode === 'custom' && (
          <select
            aria-label="Базовый шаг"
            value={String(effectiveCustomBaseIdx)}
            onChange={(e) => setCustomBaseIdx(Number(e.target.value))}
          >
            {stepIdxs.map((idx) => (
              <option key={idx} value={String(idx)}>
                {idx}
              </option>
            ))}
          </select>
        )}
      </div>
      {renderBody()}
    </div>
  );
}
```
