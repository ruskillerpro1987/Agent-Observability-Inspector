# ТЗ: шаг 8.1 — основа оформления окна

Шаг 4.3 закрыт (`f090550`). Пользователь выбрал дизайн окна (план 8.x: 8.1 основа оформления → 8.2 раскладка → 8.3 детали). Вид согласован с пользователем на демо-стенде (`npm run demo`) по черновику верификатора.

Сейчас окно выглядит «из 90-х»:
- кнопки, поля и селекты — браузерные по умолчанию;
- в списке сессий маркеры `•` и текст по центру;
- «Лента / Аудит / Файлы / Сабы» — кнопки, а не вкладки;
- шапка окна в три строки.

Цвета тем уже заданы токенами (`src/theme/themes.ts`), поэтому шаг — в основном `App.css`.

Замер на демо-стенде (1280×800, тёмная тема, сессия `7363ff4a`):

| | Сейчас | После шага |
|---|---|---|
| высота шапки окна | 100 px | 39 px |
| верх ленты | 470 px | 331 px |
| высота ленты | 289 px | 436 px |

**Ошибка, которую шаг исправляет.** Вкладка «Файлы» не прокручивается. У `.files-panel` нет правила, как у `.audit-panel` и `.subagents-panel`, а секция — `overflow: hidden`. Замер: сессия `75424907`, шаг 92, «Показать без изменений», файл `capture_evidence.mjs`. Панель высотой 2002 px, видно 305 px, колесом не прокручивается. После шага панель 436 px со своей прокруткой (`scrollHeight` 1810), низ панели внутри секции.

Режим — починка: код существует, заготовка не нужна. Меняются:
- `src/App.css` — целиком;
- `src/App.tsx`, `src/components/sidebar/SessionSidebar.tsx`, `src/components/sidebar/SubagentTree.tsx` — только атрибуты `className` по п.1.

Остальной код не менять, в том числе:
- `src/theme/themes.ts` (токены и цвета тем);
- разметку и тексты компонентов, кроме п.1;
- `StepCard.css`;
- IPC и Rust.

## 1. Разметка — только `className`

1.1. `src/App.tsx`: `<header>` → `<header className="app-header">`.

1.2. `src/components/sidebar/SessionSidebar.tsx`:
- `<aside aria-label="Боковая панель сессий">` → `<aside className="sidebar" aria-label="Боковая панель сессий">`;
- первая обёртка внутри `aside` (`<div>` с `<h2>Сессии</h2>` и кнопками «Обновить список» и «Открыть .db…») → `<div className="sidebar-head">`.

1.3. `src/components/sidebar/SubagentTree.tsx`, в каждом `treeitem`:
- кнопка раскрытия (`aria-label` «Развернуть» / «Свернуть») — атрибут `className="tree-toggle"` сразу после `type="button"`;
- кнопка выбора сессии (с `title`, внутри `.session-title` и `.session-meta`) — атрибут `className="tree-row"` сразу после `type="button"`.

## 2. `src/App.css`

Заменить содержимое файла листингом из Приложения А — дословно, байт в байт. Переводы строк LF, в конце файла один перевод строки.

Что меняется по смыслу (для тестов; источник истины — листинг):

2.1. **Общие элементы управления.**
- Правило `button, input, select, textarea`: `font: inherit`, `font-size: 12px`, цвет `--aoi-text`.
- `button`: рамка `--aoi-border`, скругление 4px, фон `--aoi-bg-elevated`, `cursor: pointer`.
- Наведение и неактивная кнопка — через `:where(…)`: `button:where(:hover:not(:disabled))` (рамка `--aoi-accent`) и `button:where(:disabled)` (`opacity: 0.5`). Вес этих правил как у одного `button`, поэтому правила с классом (`.view-switch button`, `.inspector-tab`, `.tree-row` и др.) их перекрывают. Правила `button:hover` без `:where` в файле нет.
- Текстовые поля, поиск, селекты, многострочные поля: рамка `--aoi-border`, скругление 4px, фон `--aoi-bg`.
- Галочки, переключатели, ползунок: `accent-color: var(--aoi-accent)`.
- Правила `.header-controls button` и `.header-controls select` удалены — их заменяют общие.

2.2. **Шапка окна `.app-header`.** Одна строка, `display: flex`, `flex-wrap: wrap`, `align-items: center`. Заголовок `h1` 13px, подзаголовок без отступов. Кнопки и «Тема» прижаты вправо: у `.header-controls` `margin-left: auto`. Общее правило `header` остаётся: его использует и заголовок карточки шага в инспекторе.

2.3. **Боковая панель.**
- Заголовок «Сессии» — 11px, прописными, приглушённый.
- Поиск на всю ширину, два селекта рядом (сетка 2 колонки).
- Дерево без маркеров.
- `.tree-row`: строка выбора по левому краю, прозрачная, при наведении фон `--aoi-bg-elevated`.
- `.session-title` и `.session-meta` — каждая в одну строку с многоточием; название 13px цветом `--aoi-text`.
- Выбранная сессия: `[role="treeitem"][aria-selected="true"] > .tree-row` — фон `color-mix(in srgb, var(--aoi-accent) 18%, var(--aoi-bg-panel))` и линия `inset 2px 0 0 var(--aoi-accent)`.

2.4. **Шапка сессии.**
- `dl` 12px: колонки `max-content minmax(0, 1fr)`, подписи `dt` приглушённые.
- Значения `dd` — моноширинным шрифтом в одну строку с многоточием.
- Телеметрия 12px, отступы меньше.

2.5. **Вкладки сессии `.view-switch`** — как вкладки инспектора.
- Нижняя граница `--aoi-border`.
- Кнопки прозрачные, без рамки, с прозрачной линией 2px снизу, цвет приглушённый.
- Выбранная (`aria-pressed="true"`): цвет `--aoi-text`, линия `--aoi-accent`; жирного шрифта нет.

2.6. **Лента.**
- `.step-row` — строка списка: прозрачные рамка (`1px solid transparent`) и фон.
- Наведение — фон `--aoi-bg-elevated`.
- Выбранная — `color-mix(in srgb, var(--aoi-accent) 18%, var(--aoi-bg))` и `inset 3px 0 0 var(--aoi-accent)`, в том числе при наведении (правило `.step-row--selected, .step-row--selected:hover`).

2.7. **Инспектор.** Заголовок «Инспектор» 11px прописными, отступы панели меньше. Ручки изменения ширины прозрачные, при наведении и фокусе — `--aoi-focus`.

2.8. **«Файлы».**
- Прокрутка: `.layout > section > .files-panel` — `flex: 1 1 0%`, `min-height: 0`, `overflow: auto`.
- Панель кнопок `.timetravel-bar` — в строку с переносом.
- Списки без маркеров.
- Кнопка файла в «Файлы на шаге» — моноширинная, в одну строку с многоточием, прозрачная.
- `.diff-lines` — моноширинный шрифт, перенос строк.
- Подсветка строк:
  - `data-kind="add"` — `color-mix(in srgb, var(--aoi-ok) 16%, var(--aoi-bg))`;
  - `data-kind="del"` — `color-mix(in srgb, var(--aoi-error) 16%, var(--aoi-bg))`.

2.9. **Аудит и «Сабы».**
- Форма аудита 12px, подписи над полями. Подпись с галочкой — в строку, цветом `--aoi-text` (`label:has(> input[type="checkbox"])`).
- `textarea` выше и тянется по вертикали.
- `h3` во вкладках 13px.
- `.audit-row` — `font: inherit`: строка-кнопка того же размера, что строка-текст.

2.10. **Строка состояния** — без верхней рамки, отступы меньше.

Цвета — только токены `--aoi-*` и `color-mix` из них; цветовых литералов нет. Новых токенов и переменных нет.

Контраст на новых подложках `color-mix` (расчёт смешиванием в sRGB):

| Подложка | Тема | Приглушённый текст | Основной текст | Подложка к своему фону |
|---|---|---|---|---|
| выбор в дереве | тёмная | 5,14 | 9,63 | 1,21 |
| выбор в дереве | светлая | 4,93 | 11,54 | 1,29 |
| выбор в ленте | тёмная | 5,62 | 10,52 | 1,20 |
| выбор в ленте | светлая | 4,62 | 10,82 | 1,28 |
| добавленная строка | тёмная | 5,08 | 9,51 | 1,33 |
| добавленная строка | светлая | 4,73 | 11,07 | 1,25 |
| удалённая строка | тёмная | 5,36 | 10,04 | 1,26 |
| удалённая строка | светлая | 4,61 | 10,80 | 1,28 |

## 3. Старые тесты — правка верификатора (уже в рабочем дереве; коммитит tester первым коммитом с ролью tester)

`tests/app_css.test.ts` (SHA-256 `8DB1E3F92C38A8A34AB46CA2E576600C1B69AF8971D750C0CCF00DB6A29F3FDB`). Четыре проверки описывали прежний вид:
- `.step-row` с рамкой и фоном из токенов;
- рамка акцентом при наведении;
- выбранная строка — рамка и фон панели;
- выбранная вкладка вида — рамка и жирный шрифт.

Они переписаны под п.2.5–2.6. Остальные старые тесты не менять.

## 4. Тесты (пишет tester; не меньше перечисленного)

Два новых файла:
- `tests/app_css81.test.ts` — разбор `App.css` и расчёт контраста;
- `src/App.design81.test.tsx` — разметка; первая строка `// @vitest-environment jsdom`, затем `import '../tests/_guard.mjs';`. Можно брать помощники из `tests/_sidebar_helpers`, `SessionSidebar` и `SubagentTree` рендерить как в их тестах. `App` — с заглушками, как в `App.shell.test.tsx`.

Правило в тестах ищется по точному списку селекторов (через запятую, пробелы не важны). Свойства — по точному значению из листинга.

4.1. **Разметка (п.1).**
- В `App` у `header` класс `app-header`; во всём окне этот класс ровно у одного элемента — у этого `header`.
- В `SessionSidebar` у `aside` «Боковая панель сессий» класс `sidebar`. Его первый элемент — `div.sidebar-head`, в нём `h2` «Сессии» и обе кнопки.
- В `SubagentTree`:
  - у сессии с детьми кнопка раскрытия `tree-toggle`, кнопка выбора `tree-row`, внутри неё `.session-title` и `.session-meta`;
  - у сессии без детей одна кнопка `tree-row` и нет `tree-toggle`;
  - после раскрытия у детей те же классы;
  - выбранная сессия: `aria-selected="true"` у `treeitem`, у которого `tree-row` — прямой ребёнок.

4.2. **Общие элементы п.2.1.**
- Правило `button, input, select, textarea` (`font: inherit`, `font-size: 12px`, цвет `--aoi-text`).
- `button` (`padding: 3px 10px`, рамка, `border-radius: 4px`, фон `--aoi-bg-elevated`, `cursor: pointer`).
- `button:where(:hover:not(:disabled))` → `border-color: var(--aoi-accent)`; `button:where(:disabled)` → `opacity: 0.5`.
- В файле нет селектора, который начинается с `button:hover` или `button:disabled`.
- Правило полей `input[type="text"], input[type="search"], select, textarea`.
- `accent-color` у `input[type="checkbox"], input[type="radio"], input[type="range"]`.
- Правил `.header-controls button` и `.header-controls select` нет.

4.3. **Шапка п.2.2.**
- `.app-header`: `display: flex`, `flex-wrap: wrap`, `align-items: center`, `padding: 6px 12px`.
- `header h1`: `margin: 0`, `font-size: 13px`.
- `header p`: `margin: 0`.
- `.header-controls`: `margin-left: auto`, `flex-wrap: wrap`.
- Правило `header` осталось с `flex: 0 0 auto`.

4.4. **Боковая панель п.2.3.**
- `.sidebar` — flex-колонка.
- `.sidebar-head h2`: `text-transform: uppercase`, `font-size: 11px`.
- `.sidebar-controls` — сетка `1fr 1fr`, поиск `grid-column: 1 / -1`.
- `.sidebar [role="tree"]`: `list-style: none`, `padding: 0`.
- `.tree-row`: `text-align: left`, прозрачный фон, `border: none`, `min-width: 0`.
- `.tree-row:hover` — фон `--aoi-bg-elevated`.
- `.session-title, .session-meta` — `display: block`, `white-space: nowrap`, `overflow: hidden`, `text-overflow: ellipsis`.
- Выбранная — фон `color-mix(in srgb, var(--aoi-accent) 18%, var(--aoi-bg-panel))`, `box-shadow: inset 2px 0 0 var(--aoi-accent)`.

4.5. **Шапка сессии п.2.4.**
- `.layout > section > dl`: колонки `max-content minmax(0, 1fr)`, `font-size: 12px`.
- `.layout > section > dl > dd`: `white-space: nowrap`, `overflow: hidden`, `text-overflow: ellipsis`, `font-family` с `monospace`.
- `.layout > section > dl > dt` — цвет `--aoi-text-muted`.

4.6. **Вкладки п.2.5.**
- `.view-switch`: `border-bottom` с `--aoi-border`.
- `.view-switch button`: `border: none`, `border-bottom: 2px solid transparent`, `background: transparent`, цвет `--aoi-text-muted`.
- Выбранная: `border-bottom-color: var(--aoi-accent)`, цвет `--aoi-text`, нет `font-weight`.

4.7. **Лента п.2.6.**
- Выбранная строка — правило `.step-row--selected, .step-row--selected:hover` с `color-mix(in srgb, var(--aoi-accent) 18%, var(--aoi-bg))` и `inset 3px 0 0 var(--aoi-accent)`.
- `.step-row:hover` не задаёт `border-color`.

4.8. **«Файлы» п.2.8.**
- `.layout > section > .files-panel`: `flex: 1 1 0%`, `min-height: 0`, `overflow: auto` — отдельным тестом, с названием про прокрутку.
- `.timetravel-bar`: flex с переносом.
- `.files-panel ul`: `list-style: none`.
- Кнопка файла (`.files-panel ul[aria-label="Файлы на шаге"] > li > button`): `white-space: nowrap`, `text-overflow: ellipsis`, `font-family` с `monospace`.
- `.diff-lines`: `font-family` с `monospace`, `white-space: pre-wrap`.
- `add` — `color-mix(in srgb, var(--aoi-ok) 16%, var(--aoi-bg))`, `del` — `color-mix(in srgb, var(--aoi-error) 16%, var(--aoi-bg))`.

4.9. **Инспектор и прочее п.2.7, 2.9, 2.10.**
- `[data-panel="right"] > h2`: `text-transform: uppercase`.
- `.resize-handle`: `background: transparent`; правило `:hover, :focus-visible` — `--aoi-focus`.
- `.audit-row`: `font: inherit`.
- `.audit-form label:has(> input[type="checkbox"])`: `flex-direction: row`.
- `.audit-panel h3, .subagents-panel h3`: `font-size: 13px`.
- `.status-bar`: нет `border-top`.

4.10. **Контраст.** Найти в `App.css` все `color-mix(in srgb, var(--aoi-A) N%, var(--aoi-B))`; их должно быть ровно 4. Для каждого в обеих темах `THEMES` посчитать цвет смешиванием в sRGB: канал = `A·N/100 + B·(1−N/100)` по значениям 0…1 до перевода в линейный вид. Проверить:
- приглушённый текст `textMuted` на подложке ≥ 4,5;
- основной `text` ≥ 7;
- подложка заметна на своём фоне B: `contrastRatio` ≥ 1,15.

Расчёт должен ломаться от смены процента (например 18% → 30% даёт контраст приглушённого текста в светлой теме ниже 4,5) — проверить это отдельным тестом на подменённой строке CSS.

4.11. **Порядок правил.** В файле нет двух правил с одинаковым списком селекторов (кроме тех, что внутри `@`-блоков; в листинге их нет). Цветовых литералов нет — уже проверяет `app_css.test.ts`, не дублировать.

Красный прогон — на текущем коде (после коммита tester). Красными могут быть только новые тесты. Зелёными на текущем коде могут остаться проверки того, что не меняется (например, правило `header`).

## 5. Builder

5.1. п.1 и п.2 дословно. Ничего больше в коде не менять.

5.2. Доказательства:
- гейты на последнем коммите с кодом — всё, что требует evidence;
- мутации — сколько требует `verify_task`, по каждому изменённому файлу (`App.css`, `App.tsx`, `SessionSidebar.tsx`, `SubagentTree.tsx`). Среди мутаций `App.css` обязательны:
  - 1 «у `.files-panel` нет прокрутки»;
  - 1 «процент выбора 18% → 30%»;
  - 1 «линия выбранной вкладки прозрачная»;
  - 1 «наведение без `:where`» (`button:hover:not(:disabled)`);
- `capture_evidence`;
- `verify_task --base f090550` без `--solo` → TASK DONE.

5.3. Замер на демо-стенде (`npm run demo`, Chrome через Playwright, обе темы). Сценарии:
- 1280×800: сессия `7363ff4a` — высота шапки окна, верх и высота ленты;
- 1280×800: сессия `75424907`, «Файлы», «В конец», «Показать без изменений», файл `capture_evidence.mjs` — у `.files-panel` высота, `scrollHeight`, `overflow-y`, низ панели не ниже низа секции;
- 320×640: нет горизонтальной прокрутки страницы, все кнопки шапки видны;
- ошибок страницы нет.

Числа — в отчёте. Скрипт замеров — во временной папке сессии, не в репозитории.

## 6. Что не делаем в 8.1

- Аудит: вердикт над формой, настройки в раскрываемом блоке; сворачиваемая шапка сессии; узкое окно (на 320 видна только боковая панель) — шаг 8.2.
- Значки, бейджи вердикта и статусов, пустые состояния — шаг 8.3.
- Цвета тем, новые токены, шрифты — не меняем.

## 7. Проверка верификатора (агент её не делает)

- Свой эталон `App.css` (= листинг), симуляция тестов, мутации по коду агента.
- Сверка `App.css` агента с листингом байт в байт.
- Живая проверка на демо-стенде и в настоящем окне AOI.

## Приложение А. `src/App.css`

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
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  flex: 1 1 auto;
  min-width: 0;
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

.sidebar > p {
  margin: 0;
  font-size: 12px;
  color: var(--aoi-text-muted);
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
```
