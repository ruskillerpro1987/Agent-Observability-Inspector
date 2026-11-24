# ТЗ: шаг 8.5 — вкладки инспектора в узкой панели

Шаг 8.4 закрыт (`0806e07`). Замечание живой проверки 8.4: при ширине инспектора 361 px вкладка «Результат» уходит во вторую строку. Вид согласован с пользователем на демо-стенде (`npm run demo`) по черновику верификатора.

Причина: четыре вкладки со значками занимают 347 px, с зазорами — 353 px. Инспектор можно сузить до 240 px (`RIGHT_MIN`). При узком окне он сжимается и до 160 px. Значит, при ширине инспектора 378 px и уже вкладки уходят во вторую строку.

Что делаем:
- **Подпись вкладки — отдельный элемент.** Название вкладки обёрнуто в `span.inspector-tab__label`. У кнопки появляется всплывающая подсказка `title` с названием. Свой текст вкладки, её доступное имя и значок не меняются.
- **Ширина строки вкладок узкая — подписи прячутся.** Строка вкладок — контейнер (`container-type: inline-size`).
  - Уже 360 px: у невыбранных вкладок остаётся только значок, у выбранной — значок и название.
  - Уже 215 px: у всех вкладок только значки.
  - Подпись скрывается только визуально (не `display: none`). Экранный диктор и `getByRole('tab', { name })` по-прежнему видят название.

Замер на демо-стенде (Chrome, окно 1280×800, сессия `7363ff4a`, шаг 1). Ширина инспектора задаётся `style.width` у `[data-panel="right"]`:

| ширина инспектора, px | строка вкладок, px | строк сейчас («Обзор» / «Размышления») | строк после шага | подписи после шага: выбрана «Обзор» | выбрана «Размышления» |
|---|---|---|---|---|---|
| 395 | 370 | 1 / 1 | 1 / 1 | все | все |
| 384 | 359 | 1 / 1 | 1 / 1 | «Обзор» | «Размышления» |
| 378 | 353 | 2 / 2 | 1 / 1 | «Обзор» | «Размышления» |
| 361 | 336 | 2 / 2 | 1 / 1 | «Обзор» | «Размышления» |
| 300 | 275 | 2 / 2 | 1 / 1 | «Обзор» | «Размышления» |
| 240 | 215 | 2 / 2 | 1 / 1 | «Обзор» | «Размышления» |
| 200 | 175 | 3 / 3 | 1 / 1 | нет | нет |
| 160 | 135 | 4 / 4 | 1 / 1 | нет | нет |

Обе темы — одинаково. Прокрутки вбок у строки вкладок нет ни при одной ширине. Ошибки страницы — только известный 404 значка сайта (favicon) на стенде, как в 8.4.

## 0. Заготовки нет

Новых файлов в `src/**` нет. Orchestrator коммитит только это ТЗ.

## 1. Разметка — `src/components/inspector/StepInspector.tsx` (Приложение Б)

У каждой вкладки (`button.inspector-tab`) ровно два дочерних узла:
1. значок `<span class="codicon codicon-<имя> aoi-icon" aria-hidden="true"></span>` (как в 8.4);
2. `<span class="inspector-tab__label">Название</span>` — ровно один атрибут `class`, внутри только текст названия.

У кнопки добавлен атрибут `title` = название вкладки (`INSPECTOR_TABS[i].label`). Прочие атрибуты (`id`, `type`, `role`, `class`, `aria-selected`, `aria-controls`, `tabIndex`) и обработчики не меняются. `INSPECTOR_TABS`, `INSPECTOR_TAB_ICONS`, панели и пустые состояния не меняются.

## 2. `src/App.css` (Приложение А)

Что меняется по смыслу (для тестов; источник истины — листинг). Прочие правила не меняются.

2.1. **`.inspector-tabs`** — последним свойством добавлено `container-type: inline-size`. Остальные свойства — как были, в том же порядке: `display: flex`, `flex-wrap: wrap`, `gap: 2px`, `margin-bottom: 8px`, `border-bottom: 1px solid var(--aoi-border)`. Перенос (`flex-wrap: wrap`) остаётся как запасной случай.

2.2. **Два блока `@container`** — сразу после правила `.inspector-tab:hover`, до `.inspector-pre`, в таком порядке:

- `@container (max-width: 359px)`:
  - `.inspector-tab[aria-selected="false"] > .inspector-tab__label` — визуальное скрытие: `position: absolute`, `width: 1px`, `height: 1px`, `overflow: hidden`, `clip-path: inset(50%)`, `white-space: nowrap` (ровно эти 6 свойств в этом порядке);
  - `.inspector-tab[aria-selected="false"] > .codicon[class*='codicon-'].aoi-icon` — `margin-right: 0` (единственное свойство). Селектор длиннее общего правила значка 8.4 — поэтому перекрывает его отступ 5px.
- `@container (max-width: 214px)`:
  - `.inspector-tab > .inspector-tab__label` — те же 6 свойств в том же порядке;
  - `.inspector-tab > .codicon[class*='codicon-'].aoi-icon` — `margin-right: 0`.

Откуда пороги:
- **359 px.** Строке вкладок со всеми подписями нужно 353,3 px — запас около 6 px.
- **214 px.** Самый длинный набор «выбрана «Размышления», остальные значками» — 208 px. При наименьшей ширине инспектора 240 px строке достаётся 215 px, выбранная подпись ещё видна.

Других `@container` нет. Ровно один `@media (max-width: 759px)` остаётся последним блоком файла. Цвета не трогаем: `color-mix(` по-прежнему ровно 4.

## 3. Старые тесты

Не меняются. Разборщики CSS старых тестов пропускают `@container` целиком; правило `.inspector-tabs` остаётся одно. На эталоне верификатора весь набор зелёный, кроме RL1/RL2. RL1/RL2 красные только в копии верификатора, к шагу отношения не имеют.

## 4. Тесты (пишет tester; не меньше перечисленного)

Новые файлы:
- `tests/app_css85.test.ts` — разбор `App.css` (п.4.1). Разборщик должен видеть правила внутри `@container` вместе с условием блока (пробелы не важны) и позицию блока в файле; порядок свойств внутри правила должен быть доступен тесту.
- `src/components/inspector/StepInspector.tabs85.test.tsx` — разметка (п.4.2). Первая строка `// @vitest-environment jsdom`, затем `import '../../../tests/_guard.mjs';`. Данные — настоящие шаги `REAL_STEPS` из `tests/_stream_helpers` (как в `StepInspector.tabs.test.tsx`).

4.1. **CSS п.2.** Каждое значение — точно, ровно перечисленные свойства в перечисленном порядке.
- `.inspector-tabs` на верхнем уровне — одно правило, 6 свойств п.2.1.
- `@container`-блоков ровно два, условия и порядок — п.2.2; оба позже `.inspector-tab:hover` и раньше `.inspector-pre`.
- В каждом блоке ровно два правила с селекторами и свойствами п.2.2, в этом порядке.
- Правил с `inspector-tab__label` ровно 2, оба внутри `@container`, ни в одном нет `display` и `visibility`.
- Не меняются: `.inspector-tab` (7 свойств: `padding: 4px 8px`, `border: none`, `border-bottom: 2px solid transparent`, `border-radius: 0`, `background: transparent`, `color: var(--aoi-text-muted)`, `cursor: pointer`), общее правило значка 8.4 (`font-size: 14px`, `vertical-align: -3px`, `margin-right: 5px`).
- Целостность: ровно 4 `color-mix(`; `@media`-блок ровно один, `(max-width: 759px)`, и он последний блок файла; правил с `aoi-icon` во всём файле (вместе с `@container`) ровно 7.

4.2. **Разметка п.1.** Для шага 1 из `REAL_STEPS`:
- у каждой из 4 вкладок ровно 2 дочерних узла: значок (`outerHTML` точно как в п.1) и `<span class="inspector-tab__label">Название</span>` (`outerHTML` точно); `title` = название; `textContent` = название; `getByRole('tab', { name: название })` находит эту вкладку;
- после щелчка «Результат» — та же разметка у всех четырёх, `aria-selected` = `false, false, false, true`;
- элементов `.inspector-tab__label` в инспекторе ровно 4, все — прямые дети `.inspector-tab`.

Красный прогон — на текущем коде (после коммита tester). Красными могут быть только новые тесты. Зелёными на текущем коде могут остаться проверки того, что не меняется (`.inspector-tab`, общее правило значка).

## 5. Builder

5.1. Файлы `src/App.css` и `src/components/inspector/StepInspector.tsx` заменить целиком текстом Приложений А и Б — дословно, байт в байт, переводы строк LF, в конце один перевод строки. Ничего больше в коде не менять.

5.2. Доказательства:
- гейты на последнем коммите с кодом — всё, что требует evidence (`npm test`, `npm run typecheck`, `npm run build`);
- мутации — сколько требует `verify_task`, по каждому изменённому файлу. Обязательны:
  - `App.css`: «нет `container-type`», «подпись прячется через `display: none`», «первый порог `380px`», «в первом блоке `aria-selected="true"` вместо `"false"`», «нет второго блока `@container`»;
  - `StepInspector.tsx`: «нет `title`», «подпись без `span`», «подпись перед значком», «`title` — `id` вкладки вместо названия»;
- `capture_evidence`;
- `verify_task --base 0806e07` без `--solo` → TASK DONE.

5.3. Замер на демо-стенде: `npm run demo`, Chrome через Playwright, обе темы, новый контекст браузера на каждую тему, окно 1280×800, перед замером дождаться `document.fonts.ready`. Открыть сессию `7363ff4a`, выбрать шаг 1. Ширина инспектора — `style.width` у `[data-panel="right"]` через `page.evaluate`, затем дождаться двух кадров (`requestAnimationFrame`). Ширины: 395, 384, 378, 361, 300, 240, 200, 160.
- Для каждой ширины, сначала с выбранной «Обзор», потом с выбранной «Размышления»:
  - ширина строки `.inspector-tabs`;
  - число строк вкладок (разных `top`);
  - есть ли прокрутка вбок у `.inspector-tabs`;
  - какие подписи видны (ширина `.inspector-tab__label` больше 1 px).
- Ошибки страницы (`pageerror` и `console` уровня `error`) — перечислить.

Числа — в отчёте. Скрипт замеров — во временной папке сессии, не в репозитории.

## 6. Что не делаем в 8.5

- Вкладки вида («Лента», «Аудит», «Файлы», «Сабы») не трогаем: средняя колонка не уже 360 px, они помещаются.
- Меню «ещё…» для не поместившихся вкладок и прокрутку вбок — не делаем.
- `RIGHT_MIN` и раскладку панелей не меняем.

## 7. Проверка верификатора (агент её не делает)

- Свой эталон (= листинги), симуляция тестов, мутации по коду агента.
- Сверка файлов агента с эталоном байт в байт.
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
  flex-basis: 100%;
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
  container-type: inline-size;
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

@container (max-width: 359px) {
  .inspector-tab[aria-selected="false"] > .inspector-tab__label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .inspector-tab[aria-selected="false"] > .codicon[class*='codicon-'].aoi-icon {
    margin-right: 0;
  }
}

@container (max-width: 214px) {
  .inspector-tab > .inspector-tab__label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .inspector-tab > .codicon[class*='codicon-'].aoi-icon {
    margin-right: 0;
  }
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

/* Значки Codicons */
.codicon[class*='codicon-'].aoi-icon {
  font-size: 14px;
  vertical-align: -3px;
  margin-right: 5px;
}

.step-row__problem > .codicon[class*='codicon-'].aoi-icon {
  font-size: 12px;
  vertical-align: -2px;
  margin-right: 3px;
}

.empty-state > .codicon[class*='codicon-'].aoi-icon {
  display: block;
  margin: 0 auto 10px;
  font-size: 36px;
  opacity: 0.6;
}

.subagent-card > summary > .aoi-icon {
  color: var(--aoi-ok);
}

.subagent-card[data-attention="true"] > summary > .aoi-icon {
  color: var(--aoi-cancelled);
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

## Приложение Б. `src/components/inspector/StepInspector.tsx`

Файл целиком.

```tsx
import React, { useMemo, useState } from 'react';
import { useSessionStore } from '../../store/useSessionStore';
import { Icon, type IconName } from '../shell/Icon';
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

export const INSPECTOR_TAB_ICONS: Record<InspectorTab, IconName> = {
  overview: 'info',
  thoughts: 'lightbulb',
  calls: 'tools',
  result: 'output',
};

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
    return (
      <p className="empty-state">
        <Icon name="info" />
        Подробности шага появятся здесь
      </p>
    );
  }

  const step = details.steps.find((s) => s.idx === selectedStepIdx);
  if (!step) {
    return (
      <p className="empty-state">
        <Icon name="info" />
        Подробности шага появятся здесь
      </p>
    );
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
              title={t.label}
            >
              <Icon name={INSPECTOR_TAB_ICONS[t.id]} />
              <span className="inspector-tab__label">{t.label}</span>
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
