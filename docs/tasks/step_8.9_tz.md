# ТЗ: шаг 8.9 — своя строка заголовка окна

Шаг 8.8 закрыт (`bc6319e`): строка заголовка Windows стала тёмной в тёмной теме AOI. Но Windows 10 умеет красить её только в чёрный или белый, а свой цвет даёт только Windows 11. Поэтому чёрная полоса над тёмно-серым окном осталась заметной. Antigravity и Claude рисуют строку заголовка сами. Пользователь выбрал так же: системную строку убрать, а кнопки окна перенести в шапку AOI. Шапка становится строкой заголовка одного цвета с окном. По просьбе пользователя у кнопок панелей («Свернуть панель сессий», «Свернуть инспектор») подписи убраны совсем, остались значок, `title` и `aria-label`.

Эталон верификатор проверил в настоящем окне AOI:
- шапка 39 px одного цвета с окном (тёмная `rgb(30, 32, 37)`, светлая `rgb(247, 248, 250)`);
- «Развернуть» разворачивает окно, не перекрывая панель задач, «Восстановить» возвращает размер;
- двойной щелчок по пустому месту шапки разворачивает и возвращает окно, по кнопкам шапки — нет;
- «Свернуть» сворачивает окно, «Закрыть» закрывает;
- мышью: окно перетаскивается за шапку, размер меняется за правый, нижний и верхний край;
- пользователь проверил Win+стрелки: развернуть, свернуть, прилипание к краям и обратно;
- ошибок страницы 0.

Замер на демо-стенде (Chrome, тёмная тема; стенд — не окно Tauri, кнопок окна на нём нет):

| Замер (демо-стенд, тёмная тема) | было (`bc6319e`) | стало |
|---|---|---|
| Высота шапки, 1280 / 320 px | 39 / 39 | 39 / 39 |
| Кнопка «Свернуть панель сессий»: ширина при 1280 / 320 px; текст | 173,84 / 36 px; «Свернуть панель сессий» | 36 / 36 px; нет |
| Кнопка «Свернуть инспектор»: ширина при 1280 / 320 px; текст | 152,73 / 36 px; «Свернуть инспектор» | 36 / 36 px; нет |
| `.header-btn__label` в окне | 2 | 0 |
| `.window-controls` на стенде (не окно Tauri) | 0 | 0 |
| Прокрутка всей страницы вбок, 1280 / 320 | нет / нет | нет / нет |
| Ошибки страницы | одна `console`: 404 «Failed to load resource» (есть и до шага) | та же одна |

## 0. Короткая схема: одна сессия builder

Весь код дан листингами, тесты пишет верификатор. Отдельной сессии tester нет. Одна сессия builder делает всё по порядку:
1. коммит ТЗ и двух заготовок (`Role: orchestrator`);
2. коммит тестов верификатора (`Role: tester`, §2–§3);
3. шаг 0 — он же красный прогон;
4. код по Приложениям А–Е, проверки, `verify_task`;
5. отправка на GitHub — только при выполненных условиях §4.4.

Заготовки с маркером `CONTRACT-STUB` уже лежат в рабочем дереве:
- `src-tauri/src/interfaces/ipc_commands.rs` — прежний файл, к нему добавлены `enum WindowAction` и `window_action_from` с `todo!()`;
- `src/components/shell/WindowControls.tsx` — новый файл: экспорты с телами `throw new Error('CONTRACT-STUB: …')`.

Без заготовок новые тесты не компилируются (Rust) и не загружаются (TS), и `verify_task` не засчитывает такой красный прогон. Builder заменяет оба файла целиком текстом Приложений Г и Д (§4.1).

## 1. Код (Приложения А–Е, файлы целиком)

А. `src/App.css`:
- `.app-header` — последним свойством `user-select: none` (перетаскивание окна не выделяет текст);
- правило `.app-header .codicon[class*='codicon-'].aoi-icon { margin-right: 0; }` — на верхнем уровне, сразу после `.header-controls` (было внутри `@media (max-width: 879px)`): у кнопок шапки теперь только значок при любой ширине;
- новые правила сразу после него: `.window-controls` (в строку, во всю высоту шапки, отступы шапки сняты отрицательными полями — кнопки стоят у правого края от верха до линии), `.window-btn` (46 px, без рамки, фона и скругления), наведение `button.window-btn:where(:hover:not(:disabled))` — фон `--aoi-bg-elevated`, наведение на «Закрыть» `button.window-btn--close:where(…)` — фон `--aoi-error`, значок цветом `--aoi-bg`;
- блока `@media (max-width: 879px)` больше нет: правило `.header-btn__label` убрано вместе с подписями.
- Красный крестик Windows (`#c42b1c`) не берём: в `App.css` цвета только из токенов темы (тест `tests/app_css.test.ts`). Цвет ошибки темы — та же роль.

Б. `src/App.tsx`:
- `const windowDrag = useWindowDrag();` и `<header className="app-header" {...windowDrag}>`;
- `<WindowControls />` — последним ребёнком шапки, после `div.header-controls`;
- в кнопках панелей нет `span.header-btn__label` — только `<Icon … />`; `aria-label`, `title`, `aria-expanded`, `aria-controls` прежние.

В. `src/components/shell/Icon.tsx` — в конец `ICON_NAMES` четыре имени: `chrome-minimize`, `chrome-maximize`, `chrome-restore`, `chrome-close` (значки Codicons, те же, что у кнопок окна VS Code). Имён 29.

Г. `src/components/shell/WindowControls.tsx` (новый файл):
- `inTauriWindow()` — признак окна Tauri `globalThis.isTauri`, как в `useThemeEffect.ts`;
- `windowControl(action)` — `invoke<boolean>('window_control', { action })`, ответ — развёрнуто ли окно после действия; ошибка → `console.error('AOI: не удалось выполнить действие с окном', action, err)` и `null` (отказ не уходит наружу, окно работает дальше);
- `useWindowDrag()` — обработчики шапки. Перетаскивание начинается при первом движении мыши после нажатия левой кнопки на пустом месте (`button === 0`, `detail === 1`, цель не внутри `button, select, input, textarea, label, a, [role="button"]`) с зажатой кнопкой (`buttons === 1`) → `start_drag`, один раз на нажатие. Отпускание кнопки и двойной щелчок отменяют начатое нажатие. Двойной щелчок левой кнопкой по пустому месту → `toggle_maximize`. Вне Tauri обработчики ничего не делают.
  - Почему не на нажатии: `start_dragging` запускает системный цикл перемещения окна Windows, он забирает мышь до отпускания, и второй щелчок двойного щелчка не доходит до страницы.
  - Перемещение через системный цикл даёт обычное поведение Windows: прилипание к краям экрана и разворот при подтаскивании к верху.
- `WindowControls()` — только в Tauri (вне Tauri — `null`): `div.window-controls` с тремя кнопками `button.window-btn` — «Свернуть окно» (`chrome-minimize`), «Развернуть окно» / «Восстановить окно» (`chrome-maximize` / `chrome-restore`), «Закрыть окно» (`chrome-close`, плюс класс `window-btn--close`); подпись в `aria-label` и `title`, текста в кнопке нет. Состояние «развёрнуто» — ответ `state` при появлении, ответ каждой кнопки и `state` на каждое событие `resize` окна (окно меняют и двойной щелчок, и Win+стрелки, и прилипание). После ухода компонента подписка снимается, поздний ответ не применяется.

Д. `src-tauri/src/interfaces/ipc_commands.rs` — `enum WindowAction` (`Minimize`, `ToggleMaximize`, `Close`, `StartDrag`, `State`); `window_action_from(&str)`: ровно `"minimize"`, `"toggle_maximize"`, `"close"`, `"start_drag"`, `"state"`, иначе ошибка `invalid_window_action` «Неизвестное действие с окном: X»; команда `window_control(window, action) -> Result<bool, IpcError>`: разбор, затем действие (`minimize`; развёрнуто → `unmaximize`, иначе `maximize`; `close` → сразу `Ok(false)`; `start_dragging`; `state` — ничего), ответ — `is_maximized()`. Каждая ошибка окна → `window_error` «Не удалось выполнить действие с окном: …», не глотается.

Е. `src-tauri/src/lib.rs`:
- `interfaces::ipc_commands::window_control` в `generate_handler!` сразу после `set_window_theme` (команд 8);
- `setup` убирает системную строку у окна `main`: `tauri::Manager::get_webview_window(app, "main")` → `window.set_decorations(false)?`.
- Почему не `"decorations": false` в `src-tauri/tauri.conf.json`: этот файл, как и `src-tauri/capabilities/default.json`, не разрешён ни одной роли (`scripts/roles.config.json`). По той же причине у кнопок окна своя команда, а не `@tauri-apps/api/window` с правами `core:window:allow-*`.

Тема строки заголовка из шага 8.8 (`set_window_theme`) остаётся: она красит рамку окна и системное меню Alt+Пробел.

## 2. Старые тесты (правки верификатора)

Тесты старых шагов, которые проверяют прежний вид. Правки уже в рабочем дереве:
- `tests/app_css82.test.ts`, `tests/app_css85.test.ts`, `tests/app_css86.test.ts` — `@media`-блок в файле один, `(max-width: 759px)`;
- `tests/app_css87.test.ts` F6, F7 — блока 879 px и правил подписей нет, отступ значков шапки — на верхнем уровне;
- `tests/app_css88.test.ts` A7 — отступ значков шапки на верхнем уровне, `.app-header` с `user-select: none`;
- `tests/codicons84.test.ts` — `ICON_NAMES` 29 имён;
- `src/App.icons84.test.tsx`, `src/App.design87.test.tsx` E4 — у кнопок панелей только значок, `.header-btn__label` нет;
- `src-tauri/tests/window_theme88_test.rs` W4 — команд 8.

На текущем коде из них красные 10 тестов TS и 1 тест Rust. На эталоне верификатора весь набор зелёный, кроме RL1/RL2. RL1/RL2 красные только в копии верификатора, к шагу отношения не имеют.

## 3. Тесты верификатора

`tests/app_css89.test.ts` — 6 тестов (C1–C6), разбор `App.css`: `.app-header` с `user-select: none`, `.window-controls`, `.window-btn`, оба наведения — свойства по порядку; правила подряд после `.header-controls`; ни `.header-btn__label`, ни `879px`, правил `window-` ровно четыре.

`src/components/shell/WindowControls89.test.tsx` — 17 тестов:
- K1–K3 `inTauriWindow` и `windowControl` (команда и аргумент, ответ, ошибка → `null` и `console.error`);
- B1–B7 кнопки окна: вне Tauri ничего; при появлении `state`; три кнопки по порядку, классы, `title`, значки; «Развернуть» ↔ «Восстановить»; «Свернуть», «Закрыть»; `resize` → `state`, после ухода не слушает; ошибка не меняет кнопку;
- D1–D7 перетаскивание: нажатие + движение → один `start_drag`; текст в шапке — тоже; элементы управления — нет; без движения, после отпускания, правой кнопкой, вторым нажатием, без зажатой кнопки — нет; двойной щелчок; двойной щелчок отменяет нажатие; вне Tauri — ничего.

Вызовы ловит `mockIPC` из `@tauri-apps/api/mocks`, признак Tauri — `globalThis.isTauri`.

`src/App.titlebar89.test.tsx` — 5 тестов (A1–A5) на всём окне: в Tauri три ребёнка шапки, кнопки окна последними; вне Tauri кнопок окна нет; кнопки панелей без текста; перетаскивание и двойной щелчок через настоящую шапку.

`src-tauri/tests/window_control89_test.rs` — 6 тестов (C1–C6): пять действий; десять неверных значений → `invalid_window_action` с текстом; команда зарегистрирована один раз сразу после `set_window_theme`, команд 8; `setup` убирает системную строку у `main`, ошибка не глотается; в теле команды — разбор, ветки действий по порядку, ответ `is_maximized`, ошибки окна через `window_error`; код и текст `window_error`.

На текущем коде (с заготовками) красные 27 тестов TS и 6 тестов Rust. Мутации эталона с этими тестами — 91/91 (App.css 14, App.tsx 5, Icon.tsx 4, WindowControls.tsx 46, ipc_commands.rs 17, lib.rs 5).

Все файлы тестов (§2 и §3) уже лежат в рабочем дереве. Builder их не меняет.

## 4. Builder

4.0. Порядок до кода: коммит ТЗ и двух заготовок (`src-tauri/src/interfaces/ipc_commands.rs`, `src/components/shell/WindowControls.tsx`, `Role: orchestrator`), коммит тринадцати файлов тестов §2–§3 (`Role: tester`). Затем шаг 0 на этом коммите, чистое дерево: полный `npm test` и `cargo test` через evidence. Ожидание: `npm test` 37 failed / 4447 (красные ровно 27 новых тестов TS §3 и 10 тестов §2), `cargo test` 7 failed / 425 (6 в `window_control89_test` и W4 в `window_theme88_test`). Этот прогон — красный гейт.

4.1. Шесть файлов (Приложения А–Е, в том числе обе заготовки) заменить целиком — дословно, байт в байт, переводы строк LF, в конце один перевод строки. Ничего больше в коде не менять.

4.2. Доказательства:
- гейты на последнем коммите с кодом — всё, что требует evidence (`npm test`, `npm run typecheck`, `npm run build`, `cargo fmt`, `cargo clippy`, `cargo test`);
- мутации по каждому из шести файлов кода — сколько требует `verify_task` (не меньше 4 убитых на файл). Обязательны:
  - `App.css`: «без `user-select: none`», «у `.window-controls` нет отрицательных полей», «крестик без `--aoi-error`», «вернуть правило `.header-btn__label`»;
  - `App.tsx`: «шапка без `{...windowDrag}`», «нет `<WindowControls />`», «вернуть подпись в кнопку панели сессий»;
  - `Icon.tsx`: «нет `chrome-close`», «нет `chrome-restore`»;
  - `WindowControls.tsx`: «`inTauriWindow` всегда `true`», «без `console.error`», «перетаскивание с любой цели», «в `onMouseMove` нет сброса нажатия», «двойной щелчок без проверки цели», «нет подписки на `resize`», «надпись средней кнопки не зависит от состояния»;
  - `ipc_commands.rs`: «развёрнуто → `maximize`, иначе `unmaximize`», «неизвестное действие без ошибки», «`close` → `Ok(true)`», «код ошибки другой»;
  - `lib.rs`: «`set_decorations(true)`», «ошибка `set_decorations` проглочена», «нет регистрации `window_control`»;
- `capture_evidence`;
- `verify_task --base bc6319e` без `--solo` → TASK DONE.

4.3. Замер на демо-стенде: `npm run demo`, Chrome через Playwright, запуск с `ignoreDefaultArgs: ['--hide-scrollbars']`, тёмная тема, пустой `localStorage`. Перед замером дождаться `document.fonts.ready`.
- 1280×800 и 320×700: высота `.app-header`; ширина и текст (`textContent`) кнопок «Свернуть панель сессий» и «Свернуть инспектор»; число `.header-btn__label`; есть ли `.window-controls`; есть ли прокрутка всей страницы вбок.
- Ошибки страницы (`pageerror` и `console` уровня `error`) — перечислить.

Числа — в отчёте, сравнить с таблицей в начале ТЗ. Скрипт замеров — во временной папке сессии, не в репозитории. Окно Tauri builder не запускает: настоящее окно проверяет верификатор после отправки.

4.4. Отправка на GitHub — в той же сессии, только если всё выполнено:
- `verify_task` дал TASK DONE;
- SHA-256 шести файлов кода совпадают с хешами из промпта;
- `git status --short` — допустимы только неотслеживаемые `docs/tasks/step_5.1_tz.md`, `docs/timetravel_red.txt` и старые `artifacts/test-evidence/runs/RUN-*.log`.

Тогда `git push origin main` без `--force`. Проверка: `git ls-remote origin main` = HEAD, `git status -sb` — ветка не впереди и не позади. Если хоть одно условие не выполнено — не отправлять, остановиться и сообщить.

## 5. Что не делаем в 8.9

- `src-tauri/tauri.conf.json` и `src-tauri/capabilities/default.json` не меняются.
- `src/theme/useThemeEffect.ts` не меняется (своя проверка `globalThis.isTauri` в `WindowControls.tsx` — та же одна строка).
- Названия окна в шапке нет: его показывает панель задач.
- Цвета токенов тем не меняются.
- Этап Б концепта 2 (полоса вердикта, переходы между проблемами) — следующий шаг.

## 6. Проверка верификатора (агент её не делает)

- Свой эталон (= листинги), симуляция тестов, мутации по коду агента.
- Сверка файлов агента с эталоном байт в байт и разбор сессии.
- Живая проверка в настоящем окне AOI: цвет шапки в обеих темах, кнопки окна, двойной щелчок, перетаскивание и края мышью, ошибок нет.

## Приложение А. `src/App.css`

Файл целиком.

```css
:root {
  --aoi-font-ui: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  --aoi-font-mono: ui-monospace, Consolas, monospace;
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
  user-select: none;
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

.app-header .codicon[class*='codicon-'].aoi-icon {
  margin-right: 0;
}

.window-controls {
  display: flex;
  align-self: stretch;
  margin: -6px -12px -6px 0;
}

.window-btn {
  width: 46px;
  min-height: 0;
  padding: 0;
  border: none;
  border-radius: 0;
  background: transparent;
  color: var(--aoi-text);
}

button.window-btn:where(:hover:not(:disabled)) {
  background: var(--aoi-bg-elevated);
}

button.window-btn--close:where(:hover:not(:disabled)) {
  background: var(--aoi-error);
  color: var(--aoi-bg);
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
  font-family: var(--aoi-font-mono);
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
  box-sizing: border-box;
  height: 100%;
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
  grid-template-columns: repeat(auto-fit, minmax(122px, 1fr));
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

.sidebar > [role="tree"] {
  flex: 0 1 auto;
  min-height: 0;
  overflow-y: auto;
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

.sidebar [role="treeitem"]:not([aria-expanded]) > .tree-row {
  margin-left: 20px;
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
  border-top: 1px solid var(--aoi-border);
  font-size: 12px;
  background: var(--aoi-bg-panel);
  color: var(--aoi-text-muted);
  flex: 0 0 auto;
}

.step-card {
  border-color: transparent !important;
  background: transparent;
}

article.step-card > header {
  margin-bottom: 6px;
  padding: 0 0 6px;
  border-bottom: 1px solid var(--aoi-border);
  background: transparent;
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
  font-family: var(--aoi-font-mono);
  font-size: 12px;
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
  .inspector-tab {
    padding: 4px 6px;
  }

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
  font-family: var(--aoi-font-mono);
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

.audit-row:has(> .audit-mark) {
  position: relative;
}

.audit-mark {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.audit-row > .codicon-pass.aoi-icon {
  color: var(--aoi-ok);
}

.audit-row > .codicon-error.aoi-icon {
  color: var(--aoi-error);
}

.audit-row > .codicon-question.aoi-icon,
.audit-row > .codicon-warning.aoi-icon {
  color: var(--aoi-cancelled);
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
  font-family: var(--aoi-font-mono);
}

.files-panel ul[aria-label="Файлы на шаге"] > li > button::before {
  content: "\200E";
}

.files-panel ul[aria-label="Файлы на шаге"] > li > button:hover {
  background: var(--aoi-bg-elevated);
}

.files-panel h3 {
  margin: 8px 0 4px;
  overflow-wrap: anywhere;
  font-family: var(--aoi-font-mono);
  font-size: 12px;
  font-weight: 600;
  color: var(--aoi-text-muted);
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
  font-family: var(--aoi-font-mono);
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

## Приложение Б. `src/App.tsx`

Файл целиком.

```tsx
import React, { useEffect } from 'react';
import { SessionPane } from './components/session/SessionPane';
import { SessionSidebar } from './components/sidebar/SessionSidebar';
import { StepInspector } from './components/inspector/StepInspector';
import { Icon } from './components/shell/Icon';
import { ResizeHandle } from './components/shell/ResizeHandle';
import { useWindowDrag, WindowControls } from './components/shell/WindowControls';
import { statusBarText } from './components/shell/format';
import {
  LEFT_MAX,
  LEFT_MIN,
  RIGHT_MAX,
  RIGHT_MIN,
  useLayoutStore,
} from './store/useLayoutStore';
import { useSessionStore } from './store/useSessionStore';
import { useThemeEffect } from './theme/useThemeEffect';
import type { ThemePreference } from './theme/themes';
import '@vscode/codicons/dist/codicon.css';
import './App.css';

export function App(): React.JSX.Element {
  useThemeEffect();

  const theme = useLayoutStore((s) => s.theme);
  const setTheme = useLayoutStore((s) => s.setTheme);
  const leftCollapsed = useLayoutStore((s) => s.leftCollapsed);
  const rightCollapsed = useLayoutStore((s) => s.rightCollapsed);
  const leftWidth = useLayoutStore((s) => s.leftWidth);
  const rightWidth = useLayoutStore((s) => s.rightWidth);
  const toggleLeft = useLayoutStore((s) => s.toggleLeft);
  const toggleRight = useLayoutStore((s) => s.toggleRight);
  const setLeftWidth = useLayoutStore((s) => s.setLeftWidth);
  const setRightWidth = useLayoutStore((s) => s.setRightWidth);

  const detailsStatus = useSessionStore((s) => s.detailsStatus);
  const details = useSessionStore((s) => s.details);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName ? target.tagName.toLowerCase() : '';
        if (
          tag === 'input' ||
          tag === 'textarea' ||
          tag === 'select' ||
          target.isContentEditable
        ) {
          return;
        }
      }

      if (e.altKey) {
        return;
      }

      if (!e.ctrlKey && !e.metaKey) {
        return;
      }

      if (e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        if (e.shiftKey) {
          useLayoutStore.getState().toggleRight();
        } else {
          useLayoutStore.getState().toggleLeft();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const statusText = statusBarText({ detailsStatus, details });
  const windowDrag = useWindowDrag();

  return (
    <main className="container">
      <header className="app-header" {...windowDrag}>
        <button
          type="button"
          aria-label={leftCollapsed ? 'Развернуть панель сессий' : 'Свернуть панель сессий'}
          aria-expanded={!leftCollapsed}
          aria-controls="left-panel"
          onClick={toggleLeft}
          title={leftCollapsed ? 'Развернуть панель сессий' : 'Свернуть панель сессий'}
        >
          <Icon name="layout-sidebar-left" />
        </button>
        <div className="header-controls">
          <button
            type="button"
            aria-label={rightCollapsed ? 'Развернуть инспектор' : 'Свернуть инспектор'}
            aria-expanded={!rightCollapsed}
            aria-controls="right-panel"
            onClick={toggleRight}
            title={rightCollapsed ? 'Развернуть инспектор' : 'Свернуть инспектор'}
          >
            <Icon name="layout-sidebar-right" />
          </button>
          <label>
            Тема
            <select
              aria-label="Тема"
              value={theme}
              onChange={(e) => setTheme(e.target.value as ThemePreference)}
            >
              <option value="system">Системная</option>
              <option value="light">Светлая</option>
              <option value="dark">Тёмная</option>
            </select>
          </label>
        </div>
        <WindowControls />
      </header>
      <div className="layout">
        <div
          data-panel="left"
          id="left-panel"
          className="panel"
          hidden={leftCollapsed}
          style={{ width: `${leftWidth}px` }}
        >
          <SessionSidebar />
        </div>
        {!leftCollapsed && (
          <ResizeHandle
            side="left"
            label="Изменить ширину панели сессий"
            value={leftWidth}
            min={LEFT_MIN}
            max={LEFT_MAX}
            onChange={setLeftWidth}
          />
        )}
        <SessionPane />
        {!rightCollapsed && (
          <ResizeHandle
            side="right"
            label="Изменить ширину инспектора"
            value={rightWidth}
            min={RIGHT_MIN}
            max={RIGHT_MAX}
            onChange={setRightWidth}
          />
        )}
        <aside
          data-panel="right"
          id="right-panel"
          className="panel"
          aria-label="Инспектор"
          hidden={rightCollapsed}
          style={{ width: `${rightWidth}px` }}
        >
          <h2>Инспектор</h2>
          <StepInspector />
        </aside>
      </div>
      <footer className="status-bar" aria-label="Строка состояния">
        {statusText}
      </footer>
    </main>
  );
}

export default App;
```

## Приложение В. `src/components/shell/Icon.tsx`

Файл целиком.

```tsx
import React from 'react';

// Значки Codicons (@vscode/codicons, CC BY 4.0 — см. docs/THIRD_PARTY_NOTICES.md).
export const ICON_NAMES = [
  'layout-sidebar-left',
  'layout-sidebar-right',
  'refresh',
  'folder-opened',
  'chevron-up',
  'chevron-down',
  'list-flat',
  'checklist',
  'files',
  'type-hierarchy-sub',
  'info',
  'lightbulb',
  'tools',
  'output',
  'account',
  'sparkle',
  'mail',
  'question',
  'error',
  'circle-slash',
  'warning',
  'pass',
  'copy',
  'json',
  'inbox',
  'chrome-minimize',
  'chrome-maximize',
  'chrome-restore',
  'chrome-close',
] as const;

export type IconName = (typeof ICON_NAMES)[number];

export function Icon({ name }: { name: IconName }): React.JSX.Element {
  return <span className={`codicon codicon-${name} aoi-icon`} aria-hidden="true" />;
}
```

## Приложение Г. `src/components/shell/WindowControls.tsx`

Файл целиком.

```tsx
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { Icon } from './Icon';

// Своя строка заголовка: системную строку Windows убирает Rust (lib.rs, set_decorations(false)),
// окно двигают и сворачивают через команду window_control.

export type WindowAction = 'minimize' | 'toggle_maximize' | 'close' | 'start_drag' | 'state';

/** Окно Tauri: тот же признак, что у isTauri() из @tauri-apps/api/core (globalThis.isTauri). */
export function inTauriWindow(): boolean {
  return Boolean((globalThis as { isTauri?: unknown }).isTauri);
}

/** Действие с окном; ответ — развёрнуто ли окно после действия, null при ошибке (ошибка — в console.error). */
export async function windowControl(action: WindowAction): Promise<boolean | null> {
  try {
    return await invoke<boolean>('window_control', { action });
  } catch (err: unknown) {
    console.error('AOI: не удалось выполнить действие с окном', action, err);
    return null;
  }
}

const INTERACTIVE = 'button, select, input, textarea, label, a, [role="button"]';

function isDragTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return target.closest(INTERACTIVE) === null;
}

/**
 * Перетаскивание окна за пустое место шапки: нажатие левой кнопки + движение → start_drag;
 * двойной щелчок → toggle_maximize. Вне окна Tauri ничего не делает.
 */
export function useWindowDrag(): {
  onMouseDown: (e: React.MouseEvent) => void;
  onMouseMove: (e: React.MouseEvent) => void;
  onMouseUp: () => void;
  onDoubleClick: (e: React.MouseEvent) => void;
} {
  const pending = useRef(false);

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    pending.current = inTauriWindow() && e.button === 0 && e.detail === 1 && isDragTarget(e.target);
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!pending.current) return;
    pending.current = false;
    if (e.buttons !== 1) return;
    void windowControl('start_drag');
  }, []);

  const onMouseUp = useCallback(() => {
    pending.current = false;
  }, []);

  const onDoubleClick = useCallback((e: React.MouseEvent) => {
    pending.current = false;
    if (!inTauriWindow() || e.button !== 0 || !isDragTarget(e.target)) return;
    void windowControl('toggle_maximize');
  }, []);

  return { onMouseDown, onMouseMove, onMouseUp, onDoubleClick };
}

/** Кнопки окна справа в шапке. Вне окна Tauri (демо-стенд, тесты без isTauri) не показываются. */
export function WindowControls(): React.JSX.Element | null {
  const tauri = inTauriWindow();
  const [maximized, setMaximized] = useState(false);

  useEffect(() => {
    if (!tauri) return;
    let alive = true;
    const refresh = () => {
      void windowControl('state').then((value) => {
        if (alive && value !== null) setMaximized(value);
      });
    };
    refresh();
    window.addEventListener('resize', refresh);
    return () => {
      alive = false;
      window.removeEventListener('resize', refresh);
    };
  }, [tauri]);

  if (!tauri) return null;

  const run = (action: WindowAction) => {
    void windowControl(action).then((value) => {
      if (value !== null) setMaximized(value);
    });
  };

  const maximizeLabel = maximized ? 'Восстановить окно' : 'Развернуть окно';

  return (
    <div className="window-controls">
      <button
        type="button"
        className="window-btn"
        aria-label="Свернуть окно"
        title="Свернуть окно"
        onClick={() => run('minimize')}
      >
        <Icon name="chrome-minimize" />
      </button>
      <button
        type="button"
        className="window-btn"
        aria-label={maximizeLabel}
        title={maximizeLabel}
        onClick={() => run('toggle_maximize')}
      >
        <Icon name={maximized ? 'chrome-restore' : 'chrome-maximize'} />
      </button>
      <button
        type="button"
        className="window-btn window-btn--close"
        aria-label="Закрыть окно"
        title="Закрыть окно"
        onClick={() => run('close')}
      >
        <Icon name="chrome-close" />
      </button>
    </div>
  );
}
```

## Приложение Д. `src-tauri/src/interfaces/ipc_commands.rs`

Файл целиком.

```rust
use crate::domain::DomainError;
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct SystemStatus {
    pub app_version: String,
    pub session_count: u64,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct IpcError {
    pub message: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub code: Option<String>,
}

impl IpcError {
    pub fn new(code: &str, message: impl Into<String>) -> Self {
        Self {
            message: message.into(),
            code: Some(code.to_string()),
        }
    }
}

impl From<&DomainError> for IpcError {
    fn from(err: &DomainError) -> Self {
        Self {
            message: err.to_string(),
            code: None,
        }
    }
}

impl From<DomainError> for IpcError {
    fn from(err: DomainError) -> Self {
        Self::from(&err)
    }
}

#[tauri::command]
pub fn get_system_status() -> Result<SystemStatus, IpcError> {
    Ok(SystemStatus {
        app_version: env!("CARGO_PKG_VERSION").to_string(),
        session_count: 0,
    })
}

pub fn window_theme_from(value: Option<&str>) -> Result<Option<tauri::Theme>, IpcError> {
    match value {
        None => Ok(None),
        Some("light") => Ok(Some(tauri::Theme::Light)),
        Some("dark") => Ok(Some(tauri::Theme::Dark)),
        Some(other) => Err(IpcError::new(
            "invalid_theme",
            format!("Неизвестная тема окна: {other}"),
        )),
    }
}

#[tauri::command]
pub fn set_window_theme(
    window: tauri::WebviewWindow,
    theme: Option<String>,
) -> Result<(), IpcError> {
    let value = window_theme_from(theme.as_deref())?;
    window
        .set_theme(value)
        .map_err(|e| IpcError::new("window_error", format!("Не удалось сменить тему окна: {e}")))
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum WindowAction {
    Minimize,
    ToggleMaximize,
    Close,
    StartDrag,
    State,
}

pub fn window_action_from(value: &str) -> Result<WindowAction, IpcError> {
    match value {
        "minimize" => Ok(WindowAction::Minimize),
        "toggle_maximize" => Ok(WindowAction::ToggleMaximize),
        "close" => Ok(WindowAction::Close),
        "start_drag" => Ok(WindowAction::StartDrag),
        "state" => Ok(WindowAction::State),
        other => Err(IpcError::new(
            "invalid_window_action",
            format!("Неизвестное действие с окном: {other}"),
        )),
    }
}

fn window_error(e: tauri::Error) -> IpcError {
    IpcError::new(
        "window_error",
        format!("Не удалось выполнить действие с окном: {e}"),
    )
}

/// Своя строка заголовка: действие с окном; ответ — развёрнуто ли окно после действия.
#[tauri::command]
pub fn window_control(window: tauri::WebviewWindow, action: String) -> Result<bool, IpcError> {
    match window_action_from(&action)? {
        WindowAction::Minimize => window.minimize().map_err(window_error)?,
        WindowAction::ToggleMaximize => {
            if window.is_maximized().map_err(window_error)? {
                window.unmaximize().map_err(window_error)?
            } else {
                window.maximize().map_err(window_error)?
            }
        }
        WindowAction::Close => {
            window.close().map_err(window_error)?;
            return Ok(false);
        }
        WindowAction::StartDrag => window.start_dragging().map_err(window_error)?,
        WindowAction::State => {}
    }
    window.is_maximized().map_err(window_error)
}
```

## Приложение Е. `src-tauri/src/lib.rs`

Файл целиком.

```rust
pub mod analysis;
pub mod domain;
pub mod engine;
pub mod interfaces;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .manage(interfaces::timetravel_ipc::LoadedSessionCache::default())
        .invoke_handler(tauri::generate_handler![
            interfaces::ipc_commands::get_system_status,
            interfaces::ipc_commands::set_window_theme,
            interfaces::ipc_commands::window_control,
            interfaces::session_ipc::list_antigravity_sessions,
            interfaces::session_ipc::load_session_details,
            interfaces::session_ipc::open_session_db,
            interfaces::session_ipc::load_subagent_sessions,
            interfaces::timetravel_ipc::get_timetravel_snapshot
        ])
        .setup(|app| {
            // Своя строка заголовка (App.tsx): системную строку Windows убираем.
            if let Some(window) = tauri::Manager::get_webview_window(app, "main") {
                window.set_decorations(false)?;
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
```
