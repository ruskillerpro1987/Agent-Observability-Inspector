# ТЗ: шаг 8.8 — этап А оформления: строка заголовка окна, шапка, строка состояния, «Сведения», моноширинный шрифт, рамки, список сессий

Шаг 9.55 закрыт (`cbc3158`). Агент-дизайнер (сессия `3268746d`) предложил три концепта оформления, пользователь выбрал концепт «фокус на проблемах» и сначала его этап А — чистку оформления. Вид проверен верификатором на демо-стенде:

1. **Строка заголовка окна.** Её рисует Windows по своей теме: в тёмной теме AOI над окном белая полоса. Теперь тема окна следует теме AOI. Новая команда Rust `set_window_theme` (`ipc_commands.rs`, регистрация в `lib.rs`) вызывает `WebviewWindow::set_theme`; `useThemeEffect.ts` при каждой смене темы вызывает её с `'light'`, `'dark'` или `null` («Системная» — окно следует за Windows). Право `core:window:allow-set-theme` не подходит: его надо добавлять в `src-tauri/capabilities/default.json`, а этот файл не разрешён ни одной роли (`scripts/roles.config.json`). Свою команду приложения окно может вызывать без отдельного права.
   - Вне Tauri (демо-стенд, тесты) команда не вызывается. Признак — `globalThis.isTauri`, тот же, что проверяет `isTauri()` из `@tauri-apps/api/core`. Саму `isTauri()` не импортируем: старые тесты подменяют `@tauri-apps/api/core` только с `invoke`, и импорт `isTauri` ломает 16 тестов `App.test.tsx`.
   - Ошибку команды не глотаем молча: `console.error('AOI: не удалось сменить тему окна', err)`. Окно при этом работает дальше — смена цвета строки заголовка не критична.
2. **Шапка.** Название «Agent Observability Inspector» и подзаголовок «Pure Antigravity Edition» убраны: название показывает строка заголовка окна. Кнопка панели сессий — первая слева (у своей панели), кнопка инспектора и выбор темы — справа (`.header-controls`).
3. **Строка состояния.** Вместо синей заливки — фон панели, приглушённый текст и тонкая линия сверху. Это было самое яркое пятно экрана при пассивном тексте.
4. **«Сведения» сессии запоминаются.** Свёрнуты или открыты — хранится в `useLayoutStore` (`infoCollapsed`, ключ `aoi.layout.v1`, как тема и ширины панелей): свернул один раз — свёрнуты и в других сессиях, и после перезапуска. По умолчанию открыты: в сведениях кнопка «Родительская сессия» — путь от саба к оркестратору; свернуть их по умолчанию значило бы спрятать её.
5. **Моноширинный шрифт** — токен `--aoi-font-mono` (тот же набор шрифтов, что был в пяти правилах). Текст шага в ленте (команда, путь) теперь моноширинный, 12 px.
6. **Меньше рамок.** Карточка шага в инспекторе без рамки и фона («рамка в рамке»: граница панели → рамка карточки → линия заголовка). Линия под заголовком карточки осталась.
7. **Список сессий.** Боковая панель во всю высоту, прокручивается только дерево сессий: поиск, «Сортировка» и «Проект» больше не уезжают вверх при длинном списке. В узком окне (столбиком) панель по-прежнему прокручивается целиком.

Замер на демо-стенде (Chrome, 1280×800 и 320×700, 1280×360 — для прокрутки списка):

| Замер (демо-стенд, тёмная тема, сессия `7363ff4a`, шаг 5) | было (`cbc3158`) | стало |
|---|---|---|
| 1280×800: строк ленты при открытых / свёрнутых «Сведениях» | 14 / 20 | 14 / 20 (свёрнутые запоминаются) |
| Высота шапки окна, 1280 / 320 px | 39 / 65 | 39 / 39 |
| Строка состояния: фон / текст / линия сверху | `rgb(59, 111, 224)` / `rgb(255, 255, 255)` / 0 | `rgb(30, 32, 37)` / `rgb(154, 160, 173)` / 1 px |
| Карточка шага в инспекторе: рамка / фон | `rgb(58, 62, 72)` / `rgb(39, 42, 49)` | прозрачные |
| Текст шага в ленте | Segoe UI 13 px | `ui-monospace, Consolas, monospace` 12 px |
| 1280×360: прокрутка панели сессий / дерева; поле поиска после прокрутки вниз | 14 px / 0; уехало вверх на 14 px | 0 / 15 px; на месте |
| `h1` в окне; прокрутка всей страницы вбок | 1; нет | 0; нет |

Строку заголовка окна стенд не показывает (это браузер) — её верификатор проверяет в настоящем окне после отправки.

## 0. Короткая схема: одна сессия builder

Весь код дан листингами, тесты пишет верификатор. Отдельной сессии tester нет. Одна сессия builder делает всё по порядку:
1. коммит ТЗ и заготовки `ipc_commands.rs` (`Role: orchestrator`);
2. коммит тестов верификатора (`Role: tester`, §2–§3);
3. шаг 0 — он же красный прогон;
4. код по Приложениям А–Ж, освобождение `lib.rs` от мутаций (§4.2), проверки, `verify_task`;
5. отправка на GitHub — только при выполненных условиях §4.4.

Заготовка: в `src-tauri/src/interfaces/ipc_commands.rs` в рабочем дереве уже добавлена функция `window_theme_from` с `todo!()` и строкой-маркером `CONTRACT-STUB`. Без неё Rust-тесты шага не компилируются, и `verify_task` не засчитывает такой красный прогон. Builder заменяет файл целиком текстом Приложения Е (§4.1).

## 1. Код (Приложения А–Ж, файлы целиком)

А. `src/App.css`:
- `:root` — новый токен `--aoi-font-mono: ui-monospace, Consolas, monospace;`; в пяти правилах (`.layout > section > dl > dd`, `.inspector-pre`, кнопка файла в «Файлах на шаге», `.files-panel h3`, `.diff-lines`) `font-family` — `var(--aoi-font-mono)`;
- `.step-row__summary` — `font-family: var(--aoi-font-mono)`, `font-size: 12px` (было 13px);
- `.status-bar` — `border-top: 1px solid var(--aoi-border)`, `background: var(--aoi-bg-panel)`, `color: var(--aoi-text-muted)` (было `--aoi-accent` / `--aoi-accent-text`);
- `.step-card` — `border-color: transparent !important; background: transparent;`;
- `.sidebar` — плюс `box-sizing: border-box; height: 100%;`; новое правило `.sidebar > [role="tree"] { flex: 0 1 auto; min-height: 0; overflow-y: auto; }` — сразу после `.sidebar [role="tree"]`;
- блок `@media (max-width: 879px)`: правило `.app-header > p` убрано (подзаголовка нет); отступ значков — `.app-header .codicon[class*='codicon-'].aoi-icon` (было `.header-controls …`: кнопка панели сессий теперь вне `.header-controls`).

Б. `src/App.tsx` — в шапке нет `h1` и `p`; кнопка панели сессий — первый ребёнок `header.app-header`, затем `div.header-controls` (кнопка инспектора, выбор темы). Атрибуты и тексты кнопок не меняются.

В. `src/theme/useThemeEffect.ts` — `windowThemeValue(theme)` (`'system'` → `null`, иначе как есть), `syncWindowTheme(theme)` (только в Tauri: `invoke('set_window_theme', { theme: windowThemeValue(theme) })`, ошибка → `console.error`), в `useThemeEffect` — отдельный `useEffect` с вызовом `syncWindowTheme(theme)` по `[theme]`. Применение темы страницы не меняется.

Г. `src/components/session/SessionPane.tsx` — `infoOpen = !useLayoutStore(s => s.infoCollapsed)`, переключатель — `toggleInfo` из хранилища (было `useState(true)` в `SessionPane`).

Д. `src/store/useLayoutStore.ts` — поле `infoCollapsed` (по умолчанию `false`, загружается только `boolean`, иначе `false`), действие `toggleInfo` (переключает и сохраняет), `reset` возвращает `false`; в хранилище — 6 полей.

Е. `src-tauri/src/interfaces/ipc_commands.rs` — `window_theme_from(Option<&str>) -> Result<Option<tauri::Theme>, IpcError>`: `None` → `None`, `"light"` / `"dark"` → тема, иначе ошибка `invalid_theme` «Неизвестная тема окна: X»; команда `set_window_theme(window, theme)` — разбор, затем `window.set_theme(value)`, ошибка окна → `window_error`.

Ж. `src-tauri/src/lib.rs` — `interfaces::ipc_commands::set_window_theme` в `generate_handler!` сразу после `get_system_status`.

## 2. Старые тесты (правки верификатора)

Тесты старых шагов, которые проверяют прежний вид. Правки уже в рабочем дереве:
- `tests/app_css.test.ts` — допустимые токены (плюс `font-mono`), карточка шага (прозрачная), строка состояния (фон панели), `.inspector-pre` и `.step-row__summary` (токен моноширинного шрифта, 12px);
- `tests/app_css81.test.ts` — `dd`, кнопка файла, `.diff-lines` (токен шрифта), `.status-bar` (линия сверху);
- `tests/app_css83.test.ts` — кнопка файла (токен шрифта);
- `tests/app_css87.test.ts` — F3 (`.step-card`), F4 (токен шрифта), F6 (в блоке 879 px два правила, значки — по `.app-header`);
- `src/App.design81.test.tsx`, `src/App.shell.test.tsx` S1, `src/App.test.tsx` A1, `tests/smoke.test.ts` — в шапке нет `h1` и подзаголовка;
- `src/App.design87.test.tsx` E4 — кнопка панели сессий — первый ребёнок шапки;
- `tests/useLayoutStore.test.ts` — `reset` и сохранение: 6 полей.

На текущем коде из них красные 19 тестов. На эталоне верификатора весь набор зелёный, кроме RL1/RL2. RL1/RL2 красные только в копии верификатора, к шагу отношения не имеют.

## 3. Тесты верификатора

`tests/app_css88.test.ts` — 7 тестов (A1–A7), разбор `App.css`: токен в `:root` и набор шрифтов один раз на файл; ровно шесть правил с моноширинным шрифтом — все через токен; `.step-row__summary`, `.status-bar`, `.step-card`, `.sidebar` и `.sidebar > [role="tree"]` — свойства по порядку; правила подзаголовка нет, отступ значков шапки — по `.app-header`.

`src/App.design88.test.tsx` — 7 тестов на всём окне демо (`demoMain`): H1–H3 шапка (два ребёнка, кнопка панели сессий первая и после сворачивания), H2 названия нет нигде в окне, H4 дерево — прямой ребёнок боковой панели, I1–I2 «Сведения» (по умолчанию открыты; свернул — свёрнуты в другой сессии и в хранилище; состояние хранилища действует сразу), S1 строка состояния.

`tests/layoutInfo88.test.ts` — 6 тестов `useLayoutStore` (L1–L6): по умолчанию `false`, `toggleInfo` и сохранение 6 полей, остальные поля не трогает, восстановление после перезапуска, не `boolean` или нет поля → `false`, `reset`.

`src/theme/windowTheme88.test.tsx` — 8 тестов (V1, S1–S4, E1–E3): `windowThemeValue`; вне Tauri ничего не вызывается; в Tauri — одна команда `set_window_theme` с `{ theme }`; ошибка → `console.error` с текстом и самой ошибкой, без необработанного отказа; хук — по вызову на монтирование и на каждую смену темы, тема страницы ставится как раньше. Вызовы ловит `mockIPC` из `@tauri-apps/api/mocks`, признак Tauri — `globalThis.isTauri`.

`src-tauri/tests/window_theme88_test.rs` — 5 тестов (W1–W5): `None`, `"light"`, `"dark"`; семь неверных значений (`"system"`, `"Dark"`, `"LIGHT"`, `""`, `" dark"`, `"dark "`, `"auto"`) → `invalid_theme` с текстом; команда зарегистрирована ровно один раз, команд 7; в теле команды — разбор через `window_theme_from` и `set_theme(value)`.

На текущем коде (с заготовкой) красные 25 тестов TS и 5 тестов Rust. Мутации эталона с этими тестами — 53 из 53 (App.css 17/17, App.tsx 5/5, useThemeEffect.ts 12/12, SessionPane.tsx 3/3, useLayoutStore.ts 7/7, ipc_commands.rs 8/8, lib.rs 1/1).

Все файлы тестов (§2 и §3) уже лежат в рабочем дереве. Builder их не меняет.

## 4. Builder

4.0. Порядок до кода: коммит ТЗ и заготовки `src-tauri/src/interfaces/ipc_commands.rs` (`Role: orchestrator`), коммит пятнадцати файлов тестов §2–§3 (`Role: tester`). Затем шаг 0 на этом коммите, чистое дерево: полный `npm test` и `cargo test` через evidence. Ожидание: `npm test` 44 failed / 4419 (красные ровно 25 новых тестов TS §3 и 19 тестов §2), `cargo test` 5 failed / 419 (`window_theme88_test`). Этот прогон — красный гейт.

4.1. Семь файлов (Приложения А–Ж, в том числе `ipc_commands.rs` с заготовкой) заменить целиком — дословно, байт в байт, переводы строк LF, в конце один перевод строки. Ничего больше в коде не менять.

4.2. Доказательства:
- гейты на последнем коммите с кодом — всё, что требует evidence (`npm test`, `npm run typecheck`, `npm run build`, `cargo fmt`, `cargo clippy`, `cargo test`);
- `src-tauri/src/lib.rs` — одна строка регистрации, логики нет, мутации для него не требуются: пустой коммит с трейлерами `Role: auditor` и `Mutation-Exempt: src-tauri/src/lib.rs — только регистрация команды set_window_theme` (регистрацию проверяет тест W4);
- мутации по каждому из шести остальных файлов — сколько требует `verify_task` (не меньше 4 убитых на файл; в зачёт идут мутации любой строки файла). Обязательны:
  - `App.css`: «строка состояния с фоном `--aoi-accent`», «у `.step-row__summary` нет моноширинного шрифта», «у `.step-card` рамка `--aoi-border`», «нет `height: 100%` у `.sidebar`», «у дерева нет `overflow-y: auto`»;
  - `App.tsx`: «вернуть `h1`», «кнопка панели сессий без `aria-controls`»;
  - `useThemeEffect.ts`: «`system` → `'dark'`», «без проверки Tauri», «нет `console.error`», «эффект с пустым списком зависимостей»;
  - `SessionPane.tsx`: «`infoOpen` без `!`», «переключатель ничего не делает»;
  - `useLayoutStore.ts`: «`infoCollapsed` не сохраняется», «загрузка без проверки `boolean`», «`reset` не сбрасывает»;
  - `ipc_commands.rs`: «`light` → `Dark`», «неизвестное значение без ошибки», «`set_theme(None)`», «код ошибки другой»;
- `capture_evidence`;
- `verify_task --base cbc3158` без `--solo` → TASK DONE.

4.3. Замер на демо-стенде: `npm run demo`, Chrome через Playwright, запуск с `ignoreDefaultArgs: ['--hide-scrollbars']`, тёмная тема, пустой `localStorage`. Перед замером дождаться `document.fonts.ready`.
- 1280×800: сессия `7363ff4a`, шаг 5; высота `.app-header`; число строк `.step-row` целиком внутри ленты при открытых и при свёрнутых «Сведениях»; `backgroundColor`, `color`, `borderTopWidth` у `.status-bar`; `borderTopColor` и `backgroundColor` у `[data-panel="right"] .step-card`; `fontFamily` и `fontSize` у `.step-row__summary`; число `h1`.
- 1280×360: `scrollHeight − clientHeight` у `[data-panel="left"]` и у `.sidebar > [role="tree"]`.
- 320×700: высота `.app-header`; есть ли прокрутка всей страницы вбок.
- Ошибки страницы (`pageerror` и `console` уровня `error`) — перечислить.

Числа — в отчёте, сравнить с таблицей в начале ТЗ. Скрипт замеров — во временной папке сессии, не в репозитории.

4.4. Отправка на GitHub — в той же сессии, только если всё выполнено:
- `verify_task` дал TASK DONE;
- SHA-256 семи файлов кода совпадают с хешами из промпта;
- `git status --short` — допустимы только неотслеживаемые `docs/tasks/step_5.1_tz.md`, `docs/timetravel_red.txt` и старые `artifacts/test-evidence/runs/RUN-*.log`.

Тогда `git push origin main` без `--force`. Проверка: `git ls-remote origin main` = HEAD, `git status -sb` — ветка не впереди и не позади. Если хоть одно условие не выполнено — не отправлять, остановиться и сообщить.

## 5. Что не делаем в 8.8

- `src-tauri/tauri.conf.json` и `src-tauri/capabilities/default.json` не меняются.
- Своей строки заголовка (`decorations: false`) нет: теряются привычные возможности окна Windows.
- Этап Б концепта (полоса вердикта, переходы между проблемами, порядок в «Аудите», цвет сабов) — следующий шаг.
- Цвета токенов тем не меняются.

## 6. Проверка верификатора (агент её не делает)

- Свой эталон (= листинги), симуляция тестов, мутации по коду агента.
- Сверка файлов агента с эталоном байт в байт и разбор сессии.
- Живая проверка в настоящем окне AOI: строка заголовка тёмная в тёмной теме, светлая — в светлой, «Системная» — как у Windows; шапка, строка состояния, «Сведения» после перезапуска.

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

@media (max-width: 879px) {
  .header-btn__label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .app-header .codicon[class*='codicon-'].aoi-icon {
    margin-right: 0;
  }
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

  return (
    <main className="container">
      <header className="app-header">
        <button
          type="button"
          aria-label={leftCollapsed ? 'Развернуть панель сессий' : 'Свернуть панель сессий'}
          aria-expanded={!leftCollapsed}
          aria-controls="left-panel"
          onClick={toggleLeft}
          title={leftCollapsed ? 'Развернуть панель сессий' : 'Свернуть панель сессий'}
        >
          <Icon name="layout-sidebar-left" />
          <span className="header-btn__label">
            {leftCollapsed ? 'Развернуть панель сессий' : 'Свернуть панель сессий'}
          </span>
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
            <span className="header-btn__label">
              {rightCollapsed ? 'Развернуть инспектор' : 'Свернуть инспектор'}
            </span>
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

## Приложение В. `src/theme/useThemeEffect.ts`

Файл целиком.

```ts
import { useEffect } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { useLayoutStore } from '../store/useLayoutStore';
import { applyTheme, resolveTheme } from './themes';
import type { ThemePreference } from './themes';

export function windowThemeValue(theme: ThemePreference): 'light' | 'dark' | null {
  return theme === 'system' ? null : theme;
}

/** Окно Tauri: тот же признак, что у isTauri() из @tauri-apps/api/core (globalThis.isTauri). */
function inTauriWindow(): boolean {
  return Boolean((globalThis as { isTauri?: unknown }).isTauri);
}

export function syncWindowTheme(theme: ThemePreference): void {
  if (!inTauriWindow()) return;
  invoke('set_window_theme', { theme: windowThemeValue(theme) }).catch((err: unknown) => {
    console.error('AOI: не удалось сменить тему окна', err);
  });
}

export function useThemeEffect(): void {
  const theme = useLayoutStore((s) => s.theme);

  useEffect(() => {
    syncWindowTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (typeof document === 'undefined') return;

    if (theme === 'system') {
      const hasMatchMedia = typeof window !== 'undefined' && typeof window.matchMedia === 'function';
      if (!hasMatchMedia) {
        applyTheme(document.documentElement, 'light');
        return;
      }

      const mql = window.matchMedia('(prefers-color-scheme: dark)');
      applyTheme(document.documentElement, resolveTheme('system', mql.matches));

      const listener = (e: MediaQueryListEvent | { matches: boolean }) => {
        applyTheme(document.documentElement, resolveTheme('system', e.matches));
      };

      mql.addEventListener('change', listener);
      return () => {
        mql.removeEventListener('change', listener);
      };
    } else {
      applyTheme(document.documentElement, resolveTheme(theme, false));
    }
  }, [theme]);
}
```

## Приложение Г. `src/components/session/SessionPane.tsx`

Файл целиком.

```tsx
import React, { useMemo, useState } from 'react';
import { useLayoutStore } from '../../store/useLayoutStore';
import { useSessionStore, type SessionView } from '../../store/useSessionStore';
import type { SessionDetails } from '../../types/sessions';
import { AuditPanel } from '../audit/AuditPanel';
import { Icon } from '../shell/Icon';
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
        <Icon name={infoOpen ? 'chevron-up' : 'chevron-down'} />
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
          <Icon name="list-flat" />
          Лента
        </button>
        <button
          type="button"
          aria-pressed={view === 'audit'}
          onClick={() => setView('audit')}
        >
          <Icon name="checklist" />
          Аудит
        </button>
        <button
          type="button"
          aria-pressed={view === 'files'}
          onClick={() => setView('files')}
        >
          <Icon name="files" />
          Файлы
        </button>
        {hasSubagentsTab && (
          <button
            type="button"
            aria-pressed={view === 'subagents'}
            onClick={() => setView('subagents')}
          >
            <Icon name="type-hierarchy-sub" />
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
  const infoOpen = !useLayoutStore((state) => state.infoCollapsed);
  const toggleInfo = useLayoutStore((state) => state.toggleInfo);

  return (
    <section aria-label="Выбранная сессия">
      {detailsStatus === 'idle' && (
        <p className="empty-state">
          <Icon name="inbox" />
          Выберите сессию в списке слева или откройте файл .db
        </p>
      )}
      {detailsStatus === 'loading' && <p role="status">Загрузка сессии…</p>}
      {detailsStatus === 'error' && <p>Сессия не загружена.</p>}
      {detailsStatus === 'success' && details !== null && (
        <SessionContent
          key={details.cascade_id}
          details={details}
          infoOpen={infoOpen}
          onToggleInfo={toggleInfo}
        />
      )}
    </section>
  );
}
```

## Приложение Д. `src/store/useLayoutStore.ts`

Файл целиком.

```ts
import { create } from 'zustand';
import type { ThemePreference } from '../theme/themes';

export const LAYOUT_STORAGE_KEY = 'aoi.layout.v1';

export const LEFT_MIN = 200;
export const LEFT_DEFAULT = 320;
export const LEFT_MAX = 600;

export const RIGHT_MIN = 240;
export const RIGHT_DEFAULT = 480;
export const RIGHT_MAX = 1000;

export interface LayoutState {
  theme: ThemePreference;
  leftCollapsed: boolean;
  rightCollapsed: boolean;
  leftWidth: number;
  rightWidth: number;
  infoCollapsed: boolean;
}

export interface LayoutActions {
  setTheme: (theme: ThemePreference) => void;
  toggleLeft: () => void;
  toggleRight: () => void;
  setLeftWidth: (width: number) => void;
  setRightWidth: (width: number) => void;
  toggleInfo: () => void;
  reset: () => void;
}

export type LayoutStore = LayoutState & LayoutActions;

interface LayoutPersistedData {
  theme: ThemePreference;
  leftCollapsed: boolean;
  rightCollapsed: boolean;
  leftWidth: number;
  rightWidth: number;
  infoCollapsed: boolean;
}

function safeLoad(): LayoutPersistedData {
  const defaults: LayoutPersistedData = {
    theme: 'system',
    leftCollapsed: false,
    rightCollapsed: false,
    leftWidth: LEFT_DEFAULT,
    rightWidth: RIGHT_DEFAULT,
    infoCollapsed: false,
  };

  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return defaults;
    }
    const raw = window.localStorage.getItem(LAYOUT_STORAGE_KEY);
    if (!raw) {
      return defaults;
    }
    const parsed = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return defaults;
    }

    const theme: ThemePreference =
      parsed.theme === 'light' || parsed.theme === 'dark' || parsed.theme === 'system'
        ? parsed.theme
        : defaults.theme;

    const leftCollapsed =
      typeof parsed.leftCollapsed === 'boolean'
        ? parsed.leftCollapsed
        : defaults.leftCollapsed;

    const rightCollapsed =
      typeof parsed.rightCollapsed === 'boolean'
        ? parsed.rightCollapsed
        : defaults.rightCollapsed;

    const leftWidth =
      typeof parsed.leftWidth === 'number' && Number.isFinite(parsed.leftWidth)
        ? Math.min(LEFT_MAX, Math.max(LEFT_MIN, Math.round(parsed.leftWidth)))
        : defaults.leftWidth;

    const rightWidth =
      typeof parsed.rightWidth === 'number' && Number.isFinite(parsed.rightWidth)
        ? Math.min(RIGHT_MAX, Math.max(RIGHT_MIN, Math.round(parsed.rightWidth)))
        : defaults.rightWidth;

    const infoCollapsed =
      typeof parsed.infoCollapsed === 'boolean'
        ? parsed.infoCollapsed
        : defaults.infoCollapsed;

    return {
      theme,
      leftCollapsed,
      rightCollapsed,
      leftWidth,
      rightWidth,
      infoCollapsed,
    };
  } catch {
    return defaults;
  }
}

function safeSave(state: LayoutState): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const payload: LayoutPersistedData = {
        theme: state.theme,
        leftCollapsed: state.leftCollapsed,
        rightCollapsed: state.rightCollapsed,
        leftWidth: state.leftWidth,
        rightWidth: state.rightWidth,
        infoCollapsed: state.infoCollapsed,
      };
      window.localStorage.setItem(LAYOUT_STORAGE_KEY, JSON.stringify(payload));
    }
  } catch {
    // getItem/setItem exceptions and storage quotas must not break the app
  }
}

export const useLayoutStore = create<LayoutStore>((set, get) => ({
  ...safeLoad(),

  setTheme: (theme: ThemePreference) => {
    set({ theme });
    safeSave(get());
  },

  toggleLeft: () => {
    set((state) => ({ leftCollapsed: !state.leftCollapsed }));
    safeSave(get());
  },

  toggleRight: () => {
    set((state) => ({ rightCollapsed: !state.rightCollapsed }));
    safeSave(get());
  },

  setLeftWidth: (leftW: number) => {
    if (typeof leftW !== 'number' || !Number.isFinite(leftW)) {
      return;
    }
    const leftWidth = Math.min(LEFT_MAX, Math.max(LEFT_MIN, Math.round(leftW)));
    set({ leftWidth });
    safeSave(get());
  },

  setRightWidth: (rightW: number) => {
    if (typeof rightW !== 'number' || !Number.isFinite(rightW)) {
      return;
    }
    const rightWidth = Math.min(RIGHT_MAX, Math.max(RIGHT_MIN, Math.round(rightW)));
    set({ rightWidth });
    safeSave(get());
  },

  toggleInfo: () => {
    set((state) => ({ infoCollapsed: !state.infoCollapsed }));
    safeSave(get());
  },

  reset: () => {
    set({
      theme: 'system',
      leftCollapsed: false,
      rightCollapsed: false,
      leftWidth: LEFT_DEFAULT,
      rightWidth: RIGHT_DEFAULT,
      infoCollapsed: false,
    });
    safeSave(get());
  },
}));
```

## Приложение Е. `src-tauri/src/interfaces/ipc_commands.rs`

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
```

## Приложение Ж. `src-tauri/src/lib.rs`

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
            interfaces::session_ipc::list_antigravity_sessions,
            interfaces::session_ipc::load_session_details,
            interfaces::session_ipc::open_session_db,
            interfaces::session_ipc::load_subagent_sessions,
            interfaces::timetravel_ipc::get_timetravel_snapshot
        ])
        .setup(|_app| Ok(()))
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
```
