# ТЗ: шаг 8.10 — переходы по проблемным шагам в ленте

Шаг 8.9 закрыт (`18b9261`): у окна своя строка заголовка. Дальше этап Б концепта 2 «фокус на проблемах» (выбор пользователя). Этап разбит на шаги, это первый из них. Сейчас проблемные шаги в ленте (код выхода не 0, ошибка, отмена) ищут глазами: в сессии 7363ff4a их 10 из 103. Над лентой появляется строка «Проблемные шаги»:
- счёт: «ошибок N» и «отменено M»;
- позиция выбранного проблемного шага: «K из N»;
- кнопки «Предыдущая проблема» и «Следующая проблема» — выбирают шаг, лента прокручивается к нему, инспектор его показывает;
- переключатель «Только проблемы» — в ленте остаются только проблемные шаги.

Черновик одобрил пользователь на демо-стенде. Признак проблемы — прежний `stepProblem` (он же рисует плашки «код 1», «ошибка», «отменён» в строках ленты с шага 8.3), новых правил нет.

Эталон верификатор проверил на демо-стенде (Chrome, 1280×800 и 320×700, обе темы):
- при 1280 строка в одну линию (21 px), при 320 — в две, страница вбок не прокручивается;
- «Следующая проблема» три раза → шаг 53, «3 из 10», лента прокручена к шагу;
- «Только проблемы» → в ленте 10 строк, подписи те же, что без фильтра;
- у сессии без проблемных шагов — «Ошибок и отменённых шагов нет», кнопок нет;
- ошибок страницы нет.

Замер на демо-стенде (Chrome, тёмная тема, сессия 7363ff4a, вкладка «Лента»):

| Замер (демо-стенд, тёмная тема, 7363ff4a, «Лента») | было (`18b9261`) | стало |
|---|---|---|
| Строка «Проблемные шаги», 1280 / 320 px | нет / нет | есть / есть |
| Её высота, 1280 / 320 px | — | 21,39 / 42,78 px |
| Её `textContent` (обе ширины) | — | «ошибок 8отменено 2Только проблемы» |
| Три щелчка «Следующая проблема»: строка с `aria-current`; `.problem-nav__pos` | — | «Шаг 53»; «3 из 10» |
| «Только проблемы»: строк ленты | — | 10 |
| Сессия 99115745: `textContent` строки | — | «Ошибок и отменённых шагов нет» |
| Прокрутка всей страницы вбок, 1280 / 320 | нет / нет | нет / нет |
| Ошибки страницы | одна `console`: 404 «Failed to load resource» (есть и до шага) | та же одна |

## 0. Короткая схема: одна сессия builder

Весь код дан листингами, тесты пишет верификатор. Отдельной сессии tester нет. Одна сессия builder делает всё по порядку:
1. коммит ТЗ и заготовки (`Role: orchestrator`);
2. коммит тестов верификатора (`Role: tester`, §2–§3);
3. шаг 0 — он же красный прогон;
4. код по Приложениям А–Д, проверки, `verify_task`;
5. отправка на GitHub — только при выполненных условиях §4.4.

Заготовка с маркером `CONTRACT-STUB` уже лежит в рабочем дереве: `src/components/stream/ProblemNav.tsx` — новый файл, экспорты с телами `throw new Error('CONTRACT-STUB: …')`. Без неё новые тесты не загружаются, и `verify_task` не засчитывает такой красный прогон. Builder заменяет её целиком текстом Приложения В (§4.1).

## 1. Код (Приложения А–Д, файлы целиком)

А. `src/App.css` — семь новых правил подряд сразу после `.view-switch button:hover`:
- `.problem-nav` — строка с переносом (`flex-wrap: wrap`), мелкий приглушённый текст, отступ снизу 6 px;
- `.problem-nav__count--error` и `.problem-nav__count--cancelled` — цвет ошибки и цвет отмены (те же токены, что у плашек в строках ленты);
- `.problem-nav__actions` — кнопки прижаты вправо (`margin-left: auto`);
- `.problem-nav__pos` — отступ справа;
- `.problem-nav button` — компактные кнопки;
- `.problem-nav__filter[aria-pressed="true"]` — нажатая «Только проблемы»: рамка акцента и фон `--aoi-bg-elevated`.
Цвета только из токенов. Новых `color-mix(` и моноширинного шрифта нет: их число проверяют старые тесты.

Б. `src/components/shell/Icon.tsx` — в конец `ICON_NAMES` три имени: `arrow-up`, `arrow-down`, `filter`. Имён 32.

В. `src/components/stream/ProblemNav.tsx` (новый файл):
- `collectProblemSteps(steps)` → `{ idxs, errors, cancelled }`: номера проблемных шагов по возрастанию; вид — по `stepProblem` (`error` → ошибки, `cancelled` → отменено);
- `adjacentProblem(idxs, selected, direction)`: вниз (`1`) — первая проблема с номером больше выбранного, после последней — снова первая; вверх (`-1`) — последняя с номером меньше выбранного, перед первой — снова последняя; без выбора вниз — первая, вверх — последняя; пустой список — `null`;
- `ProblemNav({ problems, onlyProblems, onToggleOnlyProblems })` — `div.problem-nav` с ролью `toolbar` и именем «Проблемные шаги». Выбранный шаг и выбор шага — из `useSessionStore` (`selectedStepIdx`, `selectStep`).
  - Проблем нет: один `span.problem-nav__none` — значок `pass` и «Ошибок и отменённых шагов нет», кнопок нет.
  - Иначе по порядку: `span.problem-nav__count--error` «ошибок N» (значок `error`, `title` «Шагов с ошибкой: N») — только если N > 0; `span.problem-nav__count--cancelled` «отменено M» (значок `circle-slash`, `title` «Отменённых шагов: M») — только если M > 0; `span.problem-nav__actions`.
  - В `span.problem-nav__actions`: `span.problem-nav__pos` «K из N» — только если выбран проблемный шаг; кнопка «Предыдущая проблема» (значок `arrow-up`, текста нет, подпись в `aria-label` и `title`); кнопка «Следующая проблема» (`arrow-down`); кнопка `button.problem-nav__filter` «Только проблемы» (значок `filter`, `aria-pressed`).

Г. `src/components/stream/StepStream.tsx` — новый необязательный проп `onlyProblems` (по умолчанию `false`): при `true` лента показывает только шаги, у которых `stepProblem` не `null`. Указатель вызовов (`buildCallIndex`) по-прежнему строится по всем шагам: строка результата при фильтре подписана тем же вызовом, что и без него.

Д. `src/components/session/SessionPane.tsx` — в `SessionContent`:
- `problems = useMemo(() => collectProblemSteps(details.steps), [details.steps])`;
- состояние `onlyProblems` (`useState(false)`); `SessionContent` пересоздаётся при смене сессии (`key`), поэтому фильтр сбрасывается сам, а при переходе на другие вкладки и обратно сохраняется;
- на вкладке «Лента» — `<ProblemNav …/>` сразу после переключателя вида, затем `<StepStream steps={details.steps} onlyProblems={onlyProblems} />`; на других вкладках строки нет.

## 2. Старые тесты (правки верификатора)

Тесты старых шагов, которые проверяют прежний вид. Правки уже в рабочем дереве:
- `tests/codicons84.test.ts` — `ICON_NAMES` 32 имени;
- `src/App.layout82.test.tsx` — у секции при скрытых сведениях пять детей, четвёртый `DIV.problem-nav`;
- `src/components/session/SessionPane.audit.test.tsx` W2 — в «Ленте» после переключателя строка проблем, детей 7;
- `src/components/session/SessionPane.audit.test.tsx`, `SessionPane.files.test.tsx`, `SessionPane.telemetry.test.tsx` — у шагов-заглушек `tool_result: null`. Раньше там был только `idx`, а `stepProblem` читает поле результата (у настоящих шагов оно есть всегда).

На текущем коде из них красные 4 теста: два в `App.layout82.test.tsx` (второй падает следом за первым), W2 и `codicons84`. На эталоне верификатора весь набор зелёный, кроме RL1/RL2. RL1/RL2 красные только в копии верификатора, к шагу отношения не имеют.

## 3. Тесты верификатора

`src/components/stream/ProblemNav810.test.tsx` — 19 тестов:
- N1–N3 `collectProblemSteps`: настоящие шаги 7363ff4a (`tests/fixtures/real_steps_7363ff4a.json`: 23, 51, 59), все виды признака, порядок, пустой список;
- A1–A5 `adjacentProblem`: пустой список, без выбора, вниз и вверх с переходом по кругу, одна проблема;
- R1–R8 `ProblemNav`: без проблем; счёт, значки, `title`; нулевой счёт не показывается; кнопки по порядку, подписи, значки, `aria-pressed`; переключатель; позиция «K из N»; «Следующая» и «Предыдущая» выбирают шаг в хранилище;
- L1–L3 `StepStream`: без фильтра все шаги, с фильтром только 23, 51, 59, подписи строк те же.

`src/components/session/SessionPane.problems810.test.tsx` — 7 тестов (I1–I7) на центральной панели с настоящей лентой: место строки (после переключателя, лента последней); только на «Ленте»; переход выделяет шаг; фильтр туда и обратно; фильтр сохраняется при смене вкладки и сбрасывается при смене сессии; сессия без проблем; сессия без шагов.

`tests/app_css810.test.ts` — 5 тестов (P1–P5): свойства семи правил по порядку, правила подряд сразу после `.view-switch button:hover`, других правил `problem-nav` нет.

На текущем коде (с заготовкой) из 31 нового теста красные 29 (L1 и L3 зелёные и на старом коде: они проверяют, что без фильтра лента прежняя). Мутации эталона с этими тестами — 59 из 59 убиты (`ProblemNav.tsx` 40, `StepStream.tsx` 4, `SessionPane.tsx` 5, `Icon.tsx` 3, `App.css` 7).

Все файлы тестов (§2 и §3) уже лежат в рабочем дереве. Builder их не меняет.

## 4. Builder

4.0. Порядок до кода: коммит ТЗ и заготовки `src/components/stream/ProblemNav.tsx` (`Role: orchestrator`), коммит восьми файлов тестов §2–§3 (`Role: tester`). Затем шаг 0 на этом коммите, чистое дерево: полный `npm test` и `cargo test` через evidence. Ожидание: `npm test` 33 failed / 4478 (красные ровно 29 новых тестов §3 и 4 теста §2), `cargo test` 0 failed / 425. Этот прогон — красный гейт.

4.1. Пять файлов (Приложения А–Д, в том числе заготовка) заменить целиком — дословно, байт в байт, переводы строк LF, в конце один перевод строки. Ничего больше в коде не менять.

4.2. Доказательства:
- гейты на последнем коммите с кодом — всё, что требует evidence (`npm test`, `npm run typecheck`, `npm run build`, `cargo fmt`, `cargo clippy`, `cargo test`);
- мутации по каждому из пяти файлов кода — сколько требует `verify_task` (не меньше 4 убитых на файл). Обязательны:
  - `App.css`: «без `flex-wrap: wrap` у `.problem-nav`», «у `.problem-nav__actions` нет `margin-left: auto`», «цвет ошибок `--aoi-cancelled`», «нажатая кнопка без рамки акцента»;
  - `Icon.tsx`: «нет `filter`», «нет `arrow-up`», «`arrow-up` и `arrow-down` местами»;
  - `ProblemNav.tsx`: «без сортировки номеров», «вниз без перехода по кругу», «вверх `<=` вместо `<`», «позиция без `+ 1`», «счёт ошибок при нуле показывается», «кнопки перехода поменяны местами», «`aria-pressed` наоборот», «кнопка не выбирает шаг»;
  - `StepStream.tsx`: «фильтр не применяется», «фильтр наоборот», «указатель вызовов по отфильтрованным шагам», «`onlyProblems` по умолчанию `true`»;
  - `SessionPane.tsx`: «строки проблем нет», «строка на всех вкладках», «переключатель только включает», «`onlyProblems` не передан в ленту»;
- `capture_evidence`;
- `verify_task --base 18b9261` без `--solo` → TASK DONE.

4.3. Замер на демо-стенде: `npm run demo`, Chrome через Playwright, запуск с `ignoreDefaultArgs: ['--hide-scrollbars']`, тёмная тема, пустой `localStorage`, перед замером дождаться `document.fonts.ready`. Сессия 7363ff4a, вкладка «Лента».
- 1280×800 и 320×700: есть ли строка «Проблемные шаги», её высота и `textContent`; есть ли прокрутка всей страницы вбок.
- 1280×800: три щелчка «Следующая проблема» → `aria-label` строки с `aria-current="true"` и текст `.problem-nav__pos`; «Только проблемы» → число строк ленты (`[role="listitem"]`).
- 1280×800, сессия 99115745: `textContent` строки «Проблемные шаги».
- Ошибки страницы (`pageerror` и `console` уровня `error`) — перечислить.

Числа — в отчёте, сравнить с таблицей в начале ТЗ. Скрипт замеров — во временной папке сессии, не в репозитории. Окно Tauri builder не запускает: настоящее окно проверяет верификатор после отправки.

4.4. Отправка на GitHub — в той же сессии, только если всё выполнено:
- `verify_task` дал TASK DONE;
- SHA-256 пяти файлов кода совпадают с хешами из промпта;
- `git status --short` — допустимы только неотслеживаемые `docs/tasks/step_5.1_tz.md`, `docs/timetravel_red.txt` и старые `artifacts/test-evidence/runs/RUN-*.log`.

Тогда `git push origin main` без `--force`. Проверка: `git ls-remote origin main` = HEAD, `git status -sb` — ветка не впереди и не позади. Если хоть одно условие не выполнено — не отправлять, остановиться и сообщить.

## 5. Что не делаем в 8.10

- Признак проблемы не меняется: только `stepProblem` (код выхода, статусы ошибки и отмены). Находки аудита в ленту не переносятся.
- Горячих клавиш перехода нет.
- Миникарты проблем вдоль ленты нет: её заменяют счёт и кнопки перехода.
- Фильтр не запоминается между сессиями и после перезапуска.
- Следующие шаги этапа Б: порядок разделов в «Аудите» (сначала то, что требует разбора), вердикт аудита на всех вкладках.

## 6. Проверка верификатора (агент её не делает)

- Свой эталон (= листинги), симуляция тестов, мутации по коду агента.
- Сверка файлов агента с эталоном байт в байт и разбор сессии.
- Живая проверка в настоящем окне AOI: строка над лентой в обеих темах, переходы, фильтр, ошибок нет.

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

.problem-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 12px;
  margin: 0 0 6px;
  font-size: 12px;
  color: var(--aoi-text-muted);
}

.problem-nav__count--error {
  color: var(--aoi-error);
}

.problem-nav__count--cancelled {
  color: var(--aoi-cancelled);
}

.problem-nav__actions {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;
}

.problem-nav__pos {
  margin-right: 4px;
}

.problem-nav button {
  padding: 1px 6px;
  font-size: 12px;
}

.problem-nav__filter[aria-pressed="true"] {
  border-color: var(--aoi-accent);
  background: var(--aoi-bg-elevated);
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

## Приложение Б. `src/components/shell/Icon.tsx`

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
  'arrow-up',
  'arrow-down',
  'filter',
] as const;

export type IconName = (typeof ICON_NAMES)[number];

export function Icon({ name }: { name: IconName }): React.JSX.Element {
  return <span className={`codicon codicon-${name} aoi-icon`} aria-hidden="true" />;
}
```

## Приложение В. `src/components/stream/ProblemNav.tsx`

Файл целиком.

```tsx
import React from 'react';
import type { DecodedStep } from '../../types/domain';
import { useSessionStore } from '../../store/useSessionStore';
import { Icon } from '../shell/Icon';
import { stepProblem } from './stepSummary';

export interface ProblemSteps {
  idxs: number[];
  errors: number;
  cancelled: number;
}

export function collectProblemSteps(steps: DecodedStep[]): ProblemSteps {
  const idxs: number[] = [];
  let errors = 0;
  let cancelled = 0;
  for (const step of steps) {
    const problem = stepProblem(step);
    if (problem === null) {
      continue;
    }
    idxs.push(step.idx);
    if (problem.kind === 'error') {
      errors += 1;
    } else {
      cancelled += 1;
    }
  }
  idxs.sort((a, b) => a - b);
  return { idxs, errors, cancelled };
}

export function adjacentProblem(
  idxs: number[],
  selected: number | null,
  direction: 1 | -1,
): number | null {
  if (idxs.length === 0) {
    return null;
  }
  if (direction === 1) {
    if (selected === null) {
      return idxs[0];
    }
    const next = idxs.find((idx) => idx > selected);
    return next ?? idxs[0];
  }
  if (selected === null) {
    return idxs[idxs.length - 1];
  }
  for (let i = idxs.length - 1; i >= 0; i -= 1) {
    if (idxs[i] < selected) {
      return idxs[i];
    }
  }
  return idxs[idxs.length - 1];
}

export interface ProblemNavProps {
  problems: ProblemSteps;
  onlyProblems: boolean;
  onToggleOnlyProblems: () => void;
}

export function ProblemNav({
  problems,
  onlyProblems,
  onToggleOnlyProblems,
}: ProblemNavProps): React.JSX.Element {
  const selectedStepIdx = useSessionStore((s) => s.selectedStepIdx);
  const selectStep = useSessionStore((s) => s.selectStep);
  const total = problems.idxs.length;
  if (total === 0) {
    return (
      <div className="problem-nav" role="toolbar" aria-label="Проблемные шаги">
        <span className="problem-nav__none">
          <Icon name="pass" />
          Ошибок и отменённых шагов нет
        </span>
      </div>
    );
  }
  const position = selectedStepIdx === null ? -1 : problems.idxs.indexOf(selectedStepIdx);
  const go = (direction: 1 | -1) => {
    const idx = adjacentProblem(problems.idxs, selectedStepIdx, direction);
    if (idx !== null) {
      selectStep(idx);
    }
  };
  return (
    <div className="problem-nav" role="toolbar" aria-label="Проблемные шаги">
      {problems.errors > 0 && (
        <span
          className="problem-nav__count problem-nav__count--error"
          title={`Шагов с ошибкой: ${problems.errors}`}
        >
          <Icon name="error" />
          {`ошибок ${problems.errors}`}
        </span>
      )}
      {problems.cancelled > 0 && (
        <span
          className="problem-nav__count problem-nav__count--cancelled"
          title={`Отменённых шагов: ${problems.cancelled}`}
        >
          <Icon name="circle-slash" />
          {`отменено ${problems.cancelled}`}
        </span>
      )}
      <span className="problem-nav__actions">
        {position !== -1 && (
          <span className="problem-nav__pos">{`${position + 1} из ${total}`}</span>
        )}
        <button
          type="button"
          aria-label="Предыдущая проблема"
          title="Предыдущая проблема"
          onClick={() => go(-1)}
        >
          <Icon name="arrow-up" />
        </button>
        <button
          type="button"
          aria-label="Следующая проблема"
          title="Следующая проблема"
          onClick={() => go(1)}
        >
          <Icon name="arrow-down" />
        </button>
        <button
          type="button"
          className="problem-nav__filter"
          aria-pressed={onlyProblems}
          onClick={onToggleOnlyProblems}
        >
          <Icon name="filter" />
          Только проблемы
        </button>
      </span>
    </div>
  );
}
```

## Приложение Г. `src/components/stream/StepStream.tsx`

Файл целиком.

```tsx
import React, { useEffect, useMemo, useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import type { DecodedStep } from '../../types/domain';
import { useSessionStore } from '../../store/useSessionStore';
import { ROW_GAP, ROW_STRIDE, StepRow } from './StepRow';
import { buildCallIndex, stepProblem } from './stepSummary';

export const OVERSCAN = 5;

export interface StepStreamProps {
  steps: DecodedStep[];
  onlyProblems?: boolean;
}

export function StepStream({
  steps: allSteps,
  onlyProblems = false,
}: StepStreamProps): React.JSX.Element {
  const parentRef = useRef<HTMLDivElement | null>(null);
  const selectedStepIdx = useSessionStore((s) => s.selectedStepIdx);
  const selectStep = useSessionStore((s) => s.selectStep);
  const calls = useMemo(() => buildCallIndex(allSteps), [allSteps]);
  const steps = useMemo(
    () => (onlyProblems ? allSteps.filter((step) => stepProblem(step) !== null) : allSteps),
    [allSteps, onlyProblems],
  );

  const virtualizer = useVirtualizer({
    count: steps.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ROW_STRIDE,
    overscan: OVERSCAN,
    getItemKey: (index: number) => steps[index].idx,
  });

  useEffect(() => {
    if (selectedStepIdx === null) {
      return;
    }
    const index = steps.findIndex((s) => s.idx === selectedStepIdx);
    if (index !== -1) {
      virtualizer.scrollToIndex(index, { align: 'auto' });
    }
  }, [selectedStepIdx, steps, virtualizer]);

  if (steps.length === 0) {
    return <p>В сессии нет шагов</p>;
  }

  return (
    <div
      ref={parentRef}
      role="list"
      aria-label="Лента шагов"
      style={{ height: '100%', overflow: 'auto' }}
    >
      <div
        style={{
          height: virtualizer.getTotalSize(),
          position: 'relative',
          width: '100%',
        }}
      >
        {virtualizer.getVirtualItems().map((virtualItem) => {
          const step = steps[virtualItem.index];
          return (
            <div
              key={virtualItem.key}
              role="listitem"
              data-index={virtualItem.index}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: ROW_STRIDE,
                transform: `translateY(${virtualItem.start}px)`,
                boxSizing: 'border-box',
                paddingBottom: ROW_GAP,
              }}
            >
              <StepRow
                step={step}
                selected={step.idx === selectedStepIdx}
                onSelect={selectStep}
                calls={calls}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
```

## Приложение Д. `src/components/session/SessionPane.tsx`

Файл целиком.

```tsx
import React, { useMemo, useState } from 'react';
import { useLayoutStore } from '../../store/useLayoutStore';
import { useSessionStore, type SessionView } from '../../store/useSessionStore';
import type { SessionDetails } from '../../types/sessions';
import { AuditPanel } from '../audit/AuditPanel';
import { Icon } from '../shell/Icon';
import { FilesPanel } from '../diff/FilesPanel';
import { ProblemNav, collectProblemSteps } from '../stream/ProblemNav';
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
  const problems = useMemo(() => collectProblemSteps(details.steps), [details.steps]);
  const [onlyProblems, setOnlyProblems] = useState<boolean>(false);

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
      {view === 'stream' && (
        <ProblemNav
          problems={problems}
          onlyProblems={onlyProblems}
          onToggleOnlyProblems={() => setOnlyProblems((on) => !on)}
        />
      )}
      {view === 'stream' && <StepStream steps={details.steps} onlyProblems={onlyProblems} />}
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
