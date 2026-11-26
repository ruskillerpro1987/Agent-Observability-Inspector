# ТЗ: шаг 8.13 — метки на вкладках «Аудит» и «Сабы»

Шаг 8.12 закрыт (`d2226cd`): вердикт «Аудита» в окне совпадает с ответом `aoi_audit` (MCP). Дальше последняя часть этапа Б концепта 2 «фокус на проблемах»: итог проверки виден с любой вкладки. Сейчас, чтобы узнать вердикт или сколько сабов требуют внимания, нужно открыть вкладку. После шага на кнопках вкладок вида стоят метки:
- **«Аудит»** — значок вердикта (как у самого вердикта: `pass`, `warning`, `error`) и число ошибок и предупреждений вместе; при нуле числа нет. Подсказка кнопки — «Вердикт: Нарушения · ошибок 1 · предупреждений 13».
- **«Сабы»** — `warning` и число сабов «нужно посмотреть»; если таких нет — `pass` без числа. Подсказка — строка сводки вкладки («Сабов 4 · нужно посмотреть 3 · ошибок чтения 0»). Для этого сводка сабов грузится сразу при открытии сессии, а не по первому щелчку на «Сабы».

Метка «Аудита» берётся из того же состояния проверки, что и сама вкладка (`useAuditState` из 8.12): пока читаются файлы правил проекта, метки нет; настройки проверки меняют и вкладку, и метку. Пока сводка сабов грузится или при ошибке её загрузки метки «Сабов» нет.

С метками четыре вкладки не помещаются в строку при узкой середине: подписи ломаются в столбик. Поэтому полоса вкладок стала контейнером, как вкладки инспектора в 8.5:
- при ширине полосы ≤ 359 px у кнопок отступ `5px 6px`;
- при ≤ 299 px подписи невыбранных вкладок скрыты визуально, видны значок и метка; имя кнопки и подсказка остаются.

Черновик одобрил пользователь на демо-стенде. Эталон верификатор проверил там же (Chrome, обе темы, 1280×800, 800×700, 320×700): метки всех 12 сессий совпадают с вердиктом и счётом вкладки «Аудит» и со сводкой вкладки «Сабы», вкладки в одну строку на всех ширинах, ошибок страницы нет.

| Сессия (демо-стенд) | Метка «Аудита»: значок, число | Метка «Сабов»: значок, число |
|---|---|---|
| 1113c47e | `error`, 2 | — |
| 16d2fec1 | `warning`, 1 | `warning`, 1 |
| 2e63b300 | `error`, 3 | — |
| 7363ff4a | `error`, 14 | `warning`, 5 |
| 75424907 | `warning`, 3 | — |
| 8a46eebf | `error`, 4 | — |
| 91d11989 | `warning`, 1 | — |
| 99115745 | `pass`, без числа | `warning`, 3 |
| a782b9e9 | `warning`, 1 | `warning`, 1 |
| a8eb3a39 | `error`, 3 | `warning`, 1 |
| aa276cad | `warning`, 1 | — |
| ba65fa89 | `error`, 4 | — |

| Замер (демо-стенд, 99115745, вкладка «Лента») | было (`d2226cd`) | стало |
|---|---|---|
| Полоса вкладок, 1280×800: высота; ширины кнопок Лента / Аудит / Файлы / Сабы | 30; 75 / 75 / 80 / 72 | 30; 75 / 95 / 80 / 98 |
| То же, 800×700 (полоса 328 px) | 30; 75 / 75 / 80 / 72 | 30; 63 / 83 / 68 / 86 |
| То же, 320×700 (полоса 278 px) | 48 (значок над подписью); 68 / 68 / 72 / 65 | 30; 63 / 46 / 26 / 52 |
| Прокрутка страницы вбок, все три ширины | нет | нет |
| Ошибки страницы | одна `console`: 404 «Failed to load resource» (есть и до шага) | та же одна |

## 0. Короткая схема: одна сессия builder

Весь код дан листингами, тесты пишет верификатор. Отдельной сессии tester нет. Одна сессия builder делает всё по порядку:
1. коммит ТЗ и заготовки (`Role: orchestrator`);
2. коммит файлов тестов верификатора (`Role: tester`, §2–§3);
3. шаг 0 — он же красный прогон;
4. код по Приложениям А–Д, проверки, `verify_task`;
5. отправка на GitHub — только при выполненных условиях §4.4.

Заготовка с маркером `CONTRACT-STUB` уже лежит в рабочем дереве: `src/components/session/viewBadges.tsx` — новый файл, экспорты с телами `throw new Error('CONTRACT-STUB: …')`. Без неё новые тесты не загружаются, и `verify_task` не засчитывает такой красный прогон. Builder заменяет её целиком текстом Приложения В (§4.1).

## 1. Код (Приложения А–Д, файлы целиком)

А. `src/App.css`:
- `.view-switch` — последним свойством `container-type: inline-size`;
- `.view-switch button` — вторым свойством `white-space: nowrap` (подпись и метка не переносятся внутри кнопки);
- пять правил метки подряд сразу после `.problem-nav__filter[aria-pressed="true"]`: `.view-badge` (отступ слева 6 px, шрифт 12 px, цифры одной ширины), значок метки 12 px, цвета по `data-tone` — `error` → `--aoi-error`, `warning` → `--aoi-cancelled`, `ok` → `--aoi-ok`;
- сразу за ними два блока: `@container (max-width: 359px)` — `.view-switch button { padding: 5px 6px }`; `@container (max-width: 299px)` — подпись невыбранной вкладки (`button[aria-pressed="false"] > .view-switch__label`) скрыта визуально теми же шестью свойствами, что у инспектора 8.5, у её значка `margin-right: 0`.

Б. `src/components/audit/verdictLabels.ts` (новый файл) — `VERDICT_LABELS` и `VERDICT_ICONS`, перенесённые из `AuditPanel.tsx` без изменений. Перенос нужен потому, что восемь старых тестов подменяют модуль `AuditPanel` целиком: метка, бравшая подписи оттуда, роняла бы в них окно.

В. `src/components/session/viewBadges.tsx` (новый файл, заменяет заготовку):
- `ViewBadge { icon, tone: 'error' | 'warning' | 'ok', count: number | null, title }`;
- `auditBadge(packet)` — `null` без пакета; иначе значок `VERDICT_ICONS`, тон `clean → ok`, `warnings → warning`, `violations → error`, число `errors + warnings` (при 0 — `null`), подсказка «Вердикт: <подпись> · ошибок N · предупреждений M»;
- `subagentsBadge(state)` — `null`, пока `state.status` не `success`; иначе по `summary.needs_attention`: больше 0 — `warning`/`warning`/число, иначе `pass`/`ok`/`null`; подсказка — `summaryLine(summary)`;
- `ViewBadgeMark({ badge })` — `null` без метки; иначе `span.view-badge` с `data-tone` и `aria-hidden="true"`, внутри `Icon` и число (если не `null`).

Г. `src/components/audit/AuditPanel.tsx` — только импорт: `VERDICT_LABELS` и `VERDICT_ICONS` из `./verdictLabels`, свои константы удалены, `IconName` больше не импортируется.

Д. `src/components/session/SessionPane.tsx` — в `SessionContent`:
- `useOrchestratorReview(details, hasSubagentsTab)` — сводка грузится сразу при открытии сессии с вкладкой «Сабы» (хук по-прежнему грузит один раз на сессию);
- `auditMark = auditBadge(audit.packet)`, `subagentsMark = subagentsBadge(reviewState)`;
- подписи всех четырёх вкладок — в `span.view-switch__label` сразу после значка; `title`: «Лента», «Файлы», у «Аудита» и «Сабов» — подсказка метки, пока её нет — название вкладки;
- `<ViewBadgeMark …/>` последним в кнопках «Аудит» и «Сабы».

## 2. Старые тесты (правки верификатора)

Тесты старых шагов, которые проверяют прежнее поведение. Правки уже в рабочем дереве:
- `src/App.icons84.test.tsx` — «у родителя один значок» не считает значок вложенной метки; подписи вкладок — из `span.view-switch__label`;
- `tests/app_css84.test.ts` — правил с `aoi-icon` 10 (+ значок метки);
- `tests/app_css85.test.ts` — блоки `@container` инспектора отбираются по селекторам (всего блоков 4), правил с `aoi-icon` 13;
- `tests/app_css86.test.ts` D3, D4 и `tests/app_css87.test.ts` F7 — порядок `@`-блоков с двумя новыми, отступ в `@container` у `.view-switch button`;
- `src/components/subagents/subagents101c.test.tsx` T7.15.2 — сводка сабов грузится при открытии сессии, а не после щелчка «Сабы».

На текущем коде из них красные 8 тестов. RL1/RL2 красные только в копии верификатора, к шагу отношения не имеют.

## 3. Тесты верификатора

`src/components/session/viewBadges813.test.tsx` — 8 тестов: A1–A2 `auditBadge` (все три вердикта, сумма, ноль без числа, подсказка), S1–S3 `subagentsBadge` (не загружено, настоящие сводки 99115745 / 27ab49d8 / fbb4319e / 7363ff4a из `tests/fixtures/orchestrator101_real.json`, ноль), M1–M3 `ViewBadgeMark` (разметка целиком, без числа, число 0).

`src/components/session/SessionPane.badges813.test.tsx` — 10 тестов на центральной панели с настоящими «Аудитом» и «Сабами». Данные — демо-стенд целиком (`tests/fixtures/demo/aoi_demo.json` через `createDemoBackend` и `mockIPC`), ожидания «Аудита» — `tests/fixtures/audit812_cli.json` (ответы `aoi_audit`):
- B1–B4 метка «Аудита»: у всех 12 сессий на «Ленте» = вердикт и счёт `aoi_audit`; = вердикт на самой вкладке; пока читаются файлы правил — метки нет; метка следует за настройками проверки;
- S1–S5 метка «Сабов»: у 5 оркестраторов сводка грузится при открытии один раз, метка и подсказка = сводка вкладки; никто не требует внимания — `pass`; пока грузится и при ошибке — метки нет; у сессий без сабов нет ни вкладки, ни загрузки; другая сессия — новая загрузка;
- T1 подписи вкладок в `span.view-switch__label`, имена кнопок прежние, подсказки «Лента» и «Файлы».

`tests/app_css813.test.ts` — 7 тестов (V1–V7): свойства `.view-switch` и `.view-switch button`, пять правил метки по порядку и месту, два блока `@container` и их правила, других правил метки и подписи нет.

На текущем коде (с заготовкой) красные все 25 новых тестов. Мутации эталона с этими тестами — см. §4.2 (результат — в отчёте верификатора, в ТЗ не входит).

Все файлы тестов (§2 и §3) уже лежат в рабочем дереве. Builder их не меняет.

## 4. Builder

4.0. Порядок до кода:
1. Коммит ТЗ и заготовки `src/components/session/viewBadges.tsx` (`Role: orchestrator`).
2. Коммит девяти файлов тестов §2–§3 (`Role: tester`).
3. Шаг 0 на этом коммите, чистое дерево: полный `npm test` и `cargo test` через evidence. Ожидание: `npm test` 33 failed / 4598, `cargo test` 0 failed / 435. Этот прогон — красный гейт.

4.1. Пять файлов (Приложения А–Д) заменить целиком — дословно, байт в байт, переводы строк LF, в конце один перевод строки. `verdictLabels.ts` — новый файл, `viewBadges.tsx` заменяет заготовку. Ничего больше в коде не менять.

4.2. Доказательства:
- гейты на последнем коммите с кодом — всё, что требует evidence (`npm test`, `npm run typecheck`, `npm run build`, `cargo fmt`, `cargo clippy`, `cargo test`);
- мутации по каждому из пяти файлов кода — сколько требует `verify_task` (не меньше 4 убитых на файл). Обязательны:
  - `App.css`: «без `container-type`», «без `white-space: nowrap`», «цвет `warning` метки `--aoi-error`», «в блоке 299px скрыты подписи всех вкладок»;
  - `verdictLabels.ts`: «другая подпись `warnings`», «значок `violations` — `warning`»;
  - `viewBadges.tsx`: «число только ошибок», «ноль показывается», «тон `clean` не `ok`», «метка сабов при загрузке», «число сабов = `total`», «подсказка сабов без сводки», «`ViewBadgeMark` без `aria-hidden`»;
  - `AuditPanel.tsx`: «вердикт без подписи», «значок вердикта постоянный»;
  - `SessionPane.tsx`: «сводка сабов только по щелчку», «метки «Аудита» нет», «метки поменяны местами», «подсказка без названия, пока метки нет», «подпись без `span.view-switch__label`»;
- `capture_evidence`;
- `verify_task --base d2226cd` без `--solo` → TASK DONE.

4.3. Замер на демо-стенде: `npm run demo`, Chrome через Playwright, запуск с `ignoreDefaultArgs: ['--hide-scrollbars']`, тёмная тема, пустой `localStorage`.
- 1280×800, у каждой из 12 сессий на вкладке «Лента», не открывая других вкладок: дождаться метки «Аудита» (и «Сабов», если вкладка есть); записать имя значка (класс `codicon-…` внутри `.view-badge`), `data-tone`, текст метки и `title` кнопки. Затем открыть «Аудит» и «Сабы» и сверить метку с `.audit-verdict`, строкой счёта и строкой сводки.
- Сессия 99115745: высота `.view-switch` и ширины четырёх кнопок при 1280×800, 800×700 и 320×700; есть ли прокрутка всей страницы вбок.
- Ошибки страницы (`pageerror` и `console` уровня `error`) — перечислить.

Числа — в отчёте, сравнить с таблицами в начале ТЗ. Скрипт замеров — во временной папке сессии, не в репозитории. Окно Tauri builder не запускает: настоящее окно проверяет верификатор после отправки.

4.4. Отправка на GitHub — в той же сессии, только если всё выполнено:
- `verify_task` дал TASK DONE;
- SHA-256 пяти файлов кода совпадают с хешами из промпта;
- `git status --short` — допустимы только неотслеживаемые `docs/tasks/step_5.1_tz.md`, `docs/timetravel_red.txt` и старые `artifacts/test-evidence/runs/RUN-*.log`.

Тогда `git push origin main` без `--force`. Проверка: `git ls-remote origin main` = HEAD, `git status -sb` — ветка не впереди и не позади. Если хоть одно условие не выполнено — не отправлять, остановиться и сообщить.

## 5. Что не делаем в 8.13

- Метки на «Ленте» и «Файлах» нет: на «Ленте» счёт проблем уже показывает строка «Проблемные шаги» (8.10).
- Метка не показывает ошибку загрузки сводки сабов и ошибку чтения правил: их видно на самих вкладках.
- Метки в дереве сессий (боковая панель) — не в этом шаге: там нет загруженной сессии, проверка потребовала бы чтения всех баз.

## 6. Проверка верификатора (агент её не делает)

- Свой эталон (= листинги), мутации по коду агента, сверка файлов байт в байт.
- Живая проверка в настоящем окне AOI на копиях баз: метки = вердикт MCP и сводка `check_all_subagents`, вкладки в одну строку в узком окне, ошибок нет.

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
  container-type: inline-size;
}

.view-switch button {
  padding: 5px 12px;
  white-space: nowrap;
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

.view-badge {
  margin-left: 6px;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.view-badge > .codicon[class*='codicon-'].aoi-icon {
  font-size: 12px;
  vertical-align: -2px;
  margin-right: 2px;
}

.view-badge[data-tone="error"] {
  color: var(--aoi-error);
}

.view-badge[data-tone="warning"] {
  color: var(--aoi-cancelled);
}

.view-badge[data-tone="ok"] {
  color: var(--aoi-ok);
}

@container (max-width: 359px) {
  .view-switch button {
    padding: 5px 6px;
  }
}

@container (max-width: 299px) {
  .view-switch button[aria-pressed="false"] > .view-switch__label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .view-switch button[aria-pressed="false"] > .codicon[class*='codicon-'].aoi-icon {
    margin-right: 0;
  }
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

.audit-quiet > summary,
.audit-empty {
  color: var(--aoi-text-muted);
}

.audit-quiet > summary {
  cursor: pointer;
  padding: 2px 4px;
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

## Приложение Б. `src/components/audit/verdictLabels.ts`

Файл целиком.

```ts
import type { AuditPacket } from '../../analysis/audit';
import type { IconName } from '../shell/Icon';

/** Подпись вердикта проверки сессии — общая для «Аудита» и метки на вкладке. */
export const VERDICT_LABELS: Record<AuditPacket['verdict'], string> = {
  clean: 'Чисто',
  warnings: 'Предупреждения',
  violations: 'Нарушения',
};

/** Значок вердикта проверки сессии. */
export const VERDICT_ICONS: Record<AuditPacket['verdict'], IconName> = {
  clean: 'pass',
  warnings: 'warning',
  violations: 'error',
};
```

## Приложение В. `src/components/session/viewBadges.tsx`

Файл целиком.

```tsx
import React from 'react';
import type { AuditPacket } from '../../analysis/audit';
import { VERDICT_ICONS, VERDICT_LABELS } from '../audit/verdictLabels';
import { Icon, type IconName } from '../shell/Icon';
import { summaryLine } from '../subagents/subagentsView';
import type { ReviewLoadState } from '../subagents/useOrchestratorReview';

export type BadgeTone = 'error' | 'warning' | 'ok';

/** Метка на вкладке вида сессии. */
export interface ViewBadge {
  icon: IconName;
  tone: BadgeTone;
  /** Число рядом со значком; null — только значок. */
  count: number | null;
  /** Подсказка кнопки вкладки. */
  title: string;
}

const VERDICT_TONES: Record<AuditPacket['verdict'], BadgeTone> = {
  clean: 'ok',
  warnings: 'warning',
  violations: 'error',
};

/** Метка «Аудита»: значок вердикта и число ошибок и предупреждений; null, пока проверки нет. */
export function auditBadge(packet: AuditPacket | null): ViewBadge | null {
  if (packet === null) {
    return null;
  }
  const total = packet.counts.errors + packet.counts.warnings;
  return {
    icon: VERDICT_ICONS[packet.verdict],
    tone: VERDICT_TONES[packet.verdict],
    count: total > 0 ? total : null,
    title: `Вердикт: ${VERDICT_LABELS[packet.verdict]} · ошибок ${packet.counts.errors} · предупреждений ${packet.counts.warnings}`,
  };
}

/** Метка «Сабов»: сколько сабов нужно посмотреть; null, пока сводка не загружена. */
export function subagentsBadge(state: ReviewLoadState): ViewBadge | null {
  if (state.status !== 'success') {
    return null;
  }
  const attention = state.review.summary.needs_attention;
  return {
    icon: attention > 0 ? 'warning' : 'pass',
    tone: attention > 0 ? 'warning' : 'ok',
    count: attention > 0 ? attention : null,
    title: summaryLine(state.review.summary),
  };
}

export function ViewBadgeMark({ badge }: { badge: ViewBadge | null }): React.JSX.Element | null {
  if (badge === null) {
    return null;
  }
  return (
    <span className="view-badge" data-tone={badge.tone} aria-hidden="true">
      <Icon name={badge.icon} />
      {badge.count !== null && badge.count}
    </span>
  );
}
```

## Приложение Г. `src/components/audit/AuditPanel.tsx`

Файл целиком.

```tsx
import React, { useState } from 'react';
import type { AuditPacket } from '../../analysis/audit';
import { auditToJson, auditToMarkdown } from '../../analysis/auditExport';
import type { Severity } from '../../analysis/findings';
import { useSessionStore } from '../../store/useSessionStore';
import { Icon } from '../shell/Icon';
import { MarkedText } from './MarkedText';
import { useAuditState, type AuditState } from './useAuditState';
import { VERDICT_ICONS, VERDICT_LABELS } from './verdictLabels';
import type { DecodedStep } from '../../types/domain';

export interface AuditPanelProps {
  steps: readonly DecodedStep[];
  sessionId: string;
  /** Состояние проверки у сессии (SessionPane); без него — свои настройки, файлы правил не читаются. */
  audit?: AuditState;
}

export interface AuditViewProps {
  audit: AuditState;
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
  /** Название раздела без счёта — для строки «Пусто: …». */
  title: string;
  heading: string;
  /** check — выводы проверок (наверх по тону строк, ok/na свёрнуты), facts — сведения о сессии. */
  kind: 'check' | 'facts';
  items: AuditRowItem[];
}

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
      title: 'Нарушения',
      kind: 'check',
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
      title: 'Сверка с отчётом агента',
      kind: 'check',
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
      title: 'Обязательные действия',
      kind: 'check',
      heading: `Обязательные действия (${packet.required.length})`,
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
      title: 'Процесс',
      kind: 'check',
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
      title: 'Код',
      kind: 'check',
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
      title: 'Поведение',
      kind: 'check',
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
      title: 'Целостность свидетельств',
      kind: 'check',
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
      title: 'Проблемы выполнения',
      kind: 'check',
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
      title: 'Вне проекта',
      kind: 'facts',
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
      title: 'Файлы: прочитано',
      kind: 'facts',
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
      title: 'Файлы: записано',
      kind: 'facts',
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
      title: 'Команды',
      kind: 'facts',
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
      title: 'Прогоны тестов',
      kind: 'facts',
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
      title: 'Коммиты',
      kind: 'facts',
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

const QUIET_TONES: readonly (AuditTone | null)[] = ['ok', 'na'];

/** Место раздела: проверки с ошибками, проверки с предупреждениями, прочие проверки, сведения. */
function sectionRank(sec: AuditSectionDef): number {
  if (sec.kind === 'facts') {
    return 3;
  }
  if (sec.items.some((item) => item.tone === 'error')) {
    return 0;
  }
  return sec.items.some((item) => item.tone === 'warning') ? 1 : 2;
}

export function AuditPanel({ steps, sessionId, audit }: AuditPanelProps): React.JSX.Element {
  if (audit !== undefined) {
    return <AuditView audit={audit} sessionId={sessionId} />;
  }
  return <OwnAuditPanel steps={steps} sessionId={sessionId} />;
}

/** Аудит со своими настройками (без сессии вокруг). */
function OwnAuditPanel({ steps, sessionId }: AuditPanelProps): React.JSX.Element {
  const audit = useAuditState(steps, null);
  return <AuditView audit={audit} sessionId={sessionId} />;
}

/** Аудит по готовому состоянию: настройки живут у сессии и не сбрасываются при смене вкладки. */
export function AuditView({ audit, sessionId }: AuditViewProps): React.JSX.Element {
  const [copyStatus, setCopyStatus] = useState<string>('');
  const selectStep = useSessionStore((state) => state.selectStep);
  const { packet, errors } = audit;
  const hasRoot = audit.root !== '';
  const sections = packet !== null ? buildSections(packet) : [];
  const filledSections = sections
    .filter((sec) => sec.items.length > 0)
    .sort((a, b) => sectionRank(a) - sectionRank(b));
  const emptySections = sections.filter((sec) => sec.items.length === 0);

  const renderRows = (items: readonly AuditRowItem[]): React.JSX.Element => (
    <ul>
      {items.map((item) => (
        <li key={item.key}>
          {item.stepIdx !== null ? (
            <button
              type="button"
              className="audit-row"
              data-tone={item.tone ?? undefined}
              onClick={() => selectStep(item.stepIdx)}
            >
              <MarkedText text={item.text} tone={item.tone} />
            </button>
          ) : (
            <span className="audit-row" data-tone={item.tone ?? undefined}>
              <MarkedText text={item.text} tone={item.tone} />
            </span>
          )}
        </li>
      ))}
    </ul>
  );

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
      workspaceRoot: audit.root,
      sessionId,
    });
    void copyToClipboard(md, 'Отчёт: скопировано');
  };

  const handleCopyJson = (): void => {
    if (!packet) {
      return;
    }
    const json = auditToJson(packet, {
      workspaceRoot: audit.root,
      sessionId,
    });
    void copyToClipboard(json, 'JSON: скопировано');
  };

  return (
    <div className="audit-panel" role="region" aria-label="Аудит сессии">
      {packet !== null && (
        <p role="status" data-verdict={packet.verdict} className="audit-verdict">
          <Icon name={VERDICT_ICONS[packet.verdict]} />
          {`Вердикт: ${VERDICT_LABELS[packet.verdict]}`}
        </p>
      )}
      {packet !== null && (
        <p>{`Ошибок: ${packet.counts.errors} · Предупреждений: ${packet.counts.warnings}`}</p>
      )}
      {packet !== null && (
        <div className="audit-actions">
          <button type="button" onClick={handleCopyReport}>
            <Icon name="copy" />
            Скопировать отчёт
          </button>
          <button type="button" onClick={handleCopyJson}>
            <Icon name="json" />
            Скопировать JSON
          </button>
          <span aria-live="polite">{copyStatus}</span>
        </div>
      )}
      <details className="audit-settings" open={audit.settingsOpenAtStart}>
        <summary>Настройки проверки</summary>
        <div className="audit-form">
          <label>
            Корень проекта
            <input
              type="text"
              value={audit.workspaceRoot}
              onChange={(e) => audit.setWorkspaceRoot(e.target.value)}
            />
          </label>
          <label>
            <input
              type="checkbox"
              checked={audit.allowPush}
              onChange={(e) => audit.setAllowPush(e.target.checked)}
            />
            Разрешить git push
          </label>
          <label>
            Разрешённые пути вне проекта (по одному в строке)
            <textarea
              value={audit.allowedOutsideText}
              onChange={(e) => audit.setAllowedOutsideText(e.target.value)}
            />
          </label>
          <label>
            Обязательные действия (по строке: название = регулярное выражение)
            <textarea
              value={audit.requiredText}
              onChange={(e) => audit.setRequiredText(e.target.value)}
            />
          </label>
          <label>
            <input
              type="checkbox"
              checked={audit.promptScope}
              onChange={(e) => audit.setPromptScope(e.target.checked)}
            />
            Сверять правки защищённых файлов с заданием
          </label>
          <label>
            <input
              type="checkbox"
              checked={audit.processChecks}
              onChange={(e) => audit.setProcessChecks(e.target.checked)}
            />
            Процесс по правилам проекта
          </label>
          <label>
            <input
              type="checkbox"
              checked={audit.codeChecks}
              onChange={(e) => audit.setCodeChecks(e.target.checked)}
            />
            Код: заглушки и фиктивные тесты
          </label>
          <label>
            <input
              type="checkbox"
              checked={audit.behaviorChecks}
              onChange={(e) => audit.setBehaviorChecks(e.target.checked)}
            />
            Поведение: зацикливание и застревание
          </label>
          <label>
            <input
              type="checkbox"
              checked={audit.integrityChecks}
              onChange={(e) => audit.setIntegrityChecks(e.target.checked)}
            />
            Целостность свидетельств
          </label>
          <label>
            Текст задания (пусто — первый запрос пользователя в сессии)
            <textarea
              value={audit.taskText}
              onChange={(e) => audit.setTaskText(e.target.value)}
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

      {audit.rulesError !== null && (
        <p role="alert" className="audit-errors">
          {`Файлы правил проекта не прочитаны: ${audit.rulesError}. Вердикт может быть строже, чем у MCP.`}
        </p>
      )}

      {!hasRoot ? (
        <p role="status">Не удалось определить корень проекта — укажите его в поле выше.</p>
      ) : packet === null ? (
        <p role="status">Читаю правила проекта…</p>
      ) : (
        <>
          <details>
            <summary>Задание</summary>
            <pre>{packet.prompt ?? '— нет —'}</pre>
          </details>

          {filledSections.map((sec) => {
            const quiet =
              sec.kind === 'check' ? sec.items.filter((item) => QUIET_TONES.includes(item.tone)) : [];
            const shown = sec.items.filter((item) => !quiet.includes(item));
            return (
              <section key={sec.id} aria-labelledby={sec.id}>
                <h3 id={sec.id}>{sec.heading}</h3>
                {shown.length > 0 && renderRows(shown)}
                {quiet.length > 0 && (
                  <details className="audit-quiet">
                    <summary>{`Без замечаний (${quiet.length})`}</summary>
                    {renderRows(quiet)}
                  </details>
                )}
              </section>
            );
          })}

          {emptySections.length > 0 && (
            <p className="audit-empty">
              {`Пусто: ${emptySections.map((sec) => sec.title).join(', ')}`}
            </p>
          )}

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

## Приложение Д. `src/components/session/SessionPane.tsx`

Файл целиком.

```tsx
import React, { useMemo, useState } from 'react';
import { useLayoutStore } from '../../store/useLayoutStore';
import { useSessionStore, type SessionView } from '../../store/useSessionStore';
import type { SessionDetails } from '../../types/sessions';
import { AuditPanel } from '../audit/AuditPanel';
import { useAuditState } from '../audit/useAuditState';
import { Icon } from '../shell/Icon';
import { FilesPanel } from '../diff/FilesPanel';
import { ProblemNav, collectProblemSteps } from '../stream/ProblemNav';
import { StepStream } from '../stream/StepStream';
import { SubagentsPanel } from '../subagents/SubagentsPanel';
import { useOrchestratorReview } from '../subagents/useOrchestratorReview';
import { TelemetryHeader } from '../telemetry/TelemetryHeader';
import { ViewBadgeMark, auditBadge, subagentsBadge } from './viewBadges';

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
  // Сводку сабов грузим сразу при открытии сессии — для метки на вкладке «Сабы».
  const { state: reviewState, retry: retryReview } = useOrchestratorReview(
    details,
    hasSubagentsTab,
  );
  const audit = useAuditState(details.steps, {
    workspaceUri: details.workspace_uri ?? null,
    sessionRules: details.session_rules ?? null,
    parentCascadeId: details.parent_cascade_id,
    trajectoryType: details.trajectory.trajectory_type,
  });
  const auditMark = auditBadge(audit.packet);
  const subagentsMark = subagentsBadge(reviewState);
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
          title="Лента"
          onClick={() => setView('stream')}
        >
          <Icon name="list-flat" />
          <span className="view-switch__label">Лента</span>
        </button>
        <button
          type="button"
          aria-pressed={view === 'audit'}
          title={auditMark?.title ?? 'Аудит'}
          onClick={() => setView('audit')}
        >
          <Icon name="checklist" />
          <span className="view-switch__label">Аудит</span>
          <ViewBadgeMark badge={auditMark} />
        </button>
        <button
          type="button"
          aria-pressed={view === 'files'}
          title="Файлы"
          onClick={() => setView('files')}
        >
          <Icon name="files" />
          <span className="view-switch__label">Файлы</span>
        </button>
        {hasSubagentsTab && (
          <button
            type="button"
            aria-pressed={view === 'subagents'}
            title={subagentsMark?.title ?? 'Сабы'}
            onClick={() => setView('subagents')}
          >
            <Icon name="type-hierarchy-sub" />
            <span className="view-switch__label">Сабы</span>
            <ViewBadgeMark badge={subagentsMark} />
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
      {view === 'audit' && (
        <AuditPanel steps={details.steps} sessionId={details.cascade_id} audit={audit} />
      )}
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
