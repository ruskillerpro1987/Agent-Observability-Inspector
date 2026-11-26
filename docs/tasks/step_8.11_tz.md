# ТЗ: шаг 8.11 — порядок разделов «Аудита» и тон заявлений в «Сабах»

Шаг 8.10 закрыт (`4ebb828`): над лентой строка «Проблемные шаги». Это следующий шаг этапа Б концепта 2 «фокус на проблемах». Сейчас во вкладке «Аудит» 14 разделов всегда стоят в одном порядке. У сессии builder 75424907 первая ошибка видна только после прокрутки (1072 px от верха панели при видимых 739). Пустые разделы занимают по строке «— нет —», подтверждённые строки идут вперемешку с замечаниями. Во вкладке «Сабы» у опровергнутых заявлений есть только значок, цветной полосы слева, как в «Аудите», нет.

Что меняется:
- разделы-проверки с ошибкой идут первыми, за ними проверки с предупреждением, потом остальные проверки, сведения о сессии — последними;
- в разделах-проверках строки без замечаний (тон `ok` и `na`) свёрнуты в блок «Без замечаний (N)»;
- пустые разделы не выводятся, они перечислены одной строкой «Пусто: …» в конце;
- в «Сабах» строка заявления получает тон по отметке: ✔ — `ok`, ✘ — `error`, ? — `warning`.

Черновик одобрил пользователь на демо-стенде. Данные аудита (`buildAuditPacket`), счётчики, вердикт и выгрузка отчёта не меняются, меняется только вид страницы.

Замер на демо-стенде (Chrome, 1280×800, тёмная тема):

| Сессия | Что | Было (4ebb828) | Стало (эталон) |
|---|---|---|---|
| 75424907 | высота «Аудита», px | 3867 | 2943 |
| 75424907 | первая строка-ошибка от верха панели, px | 1072 | 235 |
| 75424907 | порядок разделов | Нарушения, Сверка, Обязательные, Процесс, Проблемы, Вне проекта, … | Процесс, Сверка, Проблемы, сведения |
| 75424907 | «Пусто: …» | — | Нарушения, Обязательные действия, Вне проекта |
| 7363ff4a | высота «Аудита», px | 2964 | 2377 |
| 7363ff4a | первая строка-ошибка, px | 496 | 235 |
| 7363ff4a | порядок разделов | Нарушения, Сверка, Обязательные, Процесс, Проблемы, … | Сверка, Проблемы, Нарушения, Процесс, сведения |
| 99115745 | «Сабы»: тон строк заявлений ✔ / ✘ | нет / нет | ok ×3 / error ×3 |

## 0. Короткая схема: одна сессия builder

Весь код дан листингами, тесты пишет верификатор. Отдельной сессии tester нет. Одна сессия builder делает всё по порядку:
1. коммит ТЗ (`Role: orchestrator`);
2. коммит тестов верификатора (`Role: tester`, §2–§3);
3. шаг 0 — он же красный прогон;
4. код по Приложениям А–В, проверки, `verify_task`;
5. отправка на GitHub — только при выполненных условиях §4.4.

Новых файлов кода нет, поэтому заготовка не нужна.

## 1. Код (Приложения А–В, файлы целиком)

А. `src/App.css` — два новых правила подряд сразу после `.audit-panel ul`:
- `.audit-quiet > summary, .audit-empty` — приглушённый цвет `var(--aoi-text-muted)`;
- `.audit-quiet > summary` — `cursor: pointer`, отступ `2px 4px` (как у строки аудита).

Б. `src/components/audit/AuditPanel.tsx`:
- у раздела (`AuditSectionDef`) два новых поля:
  - `title` — название без счёта, для строки «Пусто»;
  - `kind` — `check` у восьми разделов-проверок (Нарушения, Сверка с отчётом агента, Обязательные действия, Процесс, Код, Поведение, Целостность свидетельств, Проблемы выполнения), `facts` у шести разделов сведений (Вне проекта, Файлы: прочитано, Файлы: записано, Команды, Прогоны тестов, Коммиты).
- Поле `emptyText` и строка «— не заданы —» удаляются.
- `sectionRank`: сведения — 3; проверка, где есть строка с тоном `error`, — 0; иначе со строкой `warning` — 1; иначе — 2.
- Непустые разделы выводятся по `sectionRank` по возрастанию; внутри одного места — прежний порядок (сортировка устойчивая).
- Строки выводит общая функция `renderRows`: та же разметка, что раньше (кнопка при шаге, иначе `span`, `data-tone`, `MarkedText`).
- Внутри раздела-проверки строки с тоном `ok` и `na` — в конце раздела, в свёрнутом `details.audit-quiet` с `summary` «Без замечаний (N)». Остальные строки (`error`, `warning`, без тона) — сразу под заголовком в прежнем порядке. Если таких нет, прямого списка нет. У разделов сведений строки не сворачиваются: у прогонов тестов важен порядок красных и зелёных.
- Пустые разделы — один `p.audit-empty` «Пусто: …»: названия (`title`) через запятую в исходном порядке разделов. Строка стоит после последнего раздела, перед «Финальным ответом агента». Нет пустых — строки нет.
- Команды с кодом выхода не 0 и упавшие прогоны остаются среди сведений: у builder красный прогон до правок ожидаем.

В. `src/components/subagents/SubagentsPanel.tsx` — словарь `CLAIM_TONES` по первым двум знакам строки заявления (`'✔ '` → `ok`, `'✘ '` → `error`, `'? '` → `warning`). У `span.audit-row` заявления — `data-tone` из него. Остальные строки вкладки тона не получают.

## 2. Старые тесты (правки верификатора)

Тесты старых шагов проверяли прежний порядок разделов, строки «— нет —» и «— не заданы —». Правки уже в рабочем дереве:
- `src/components/audit/AuditPanel.test.tsx`:
  - S1 — новый порядок и строка «Пусто»;
  - S1b — областей 7;
  - S3, S5 — пустой раздел назван в строке «Пусто»;
  - F3, F4 — найденное обязательное действие идёт после ненайденного;
  - помощник `rows` для пустого раздела проверяет строку «Пусто».
- `src/components/audit/AuditPanel.72a.test.tsx` — порядок заголовков при всех включённых проверках и строка «Пусто».
- `src/App.audit83.test.tsx` — в «Сверке», «Обязательных действиях» и «Процессе» строки `ok` и `na` идут последними.
- `tests/window72a_extra.test.tsx` — в «Процессе» строки ✔ и «—» идут последними.

На текущем коде из них красные 11 (App.audit83 — 3, AuditPanel.test — 6, AuditPanel.72a — 1, window72a_extra — 1). На эталоне верификатора весь набор зелёный, кроме RL1/RL2. RL1/RL2 красные только в копии верификатора, к шагу отношения не имеют.

## 3. Тесты верификатора

`src/components/audit/AuditPanel811.test.tsx` — 20 тестов на настоящих сессиях демо-стенда (`tests/fixtures/demo/aoi_demo.json`: 7363ff4a и 75424907) и выборке 7363ff4a:
- O1–O6 — порядок разделов: обе сессии целиком; сведения со строками-ошибками остаются внизу; обязательное действие поднимает и опускает раздел;
- Q1–Q8 — «Без замечаний»:
  - свёрнутый блок, его подпись и число;
  - ok и na вместе;
  - строки с шагом в блоке остаются кнопками;
  - строки совпадают с Markdown-отчётом;
  - строки без тона не сворачиваются;
  - сведения не сворачиваются;
  - раздел только из строк без замечаний;
- E1–E6 — строка «Пусто»: текст, место, включённые проверки, пустая сессия, без корня, без пустых разделов.

`src/components/subagents/subagents811.test.tsx` — 5 тестов (T1–T5) на настоящих сводках оркестраторов (`tests/fixtures/orchestrator101_real.json`: 99115745, fbb4319e). Тон ✔/✘/?, у заголовков отчётов и прочих строк тона нет, значки прежние.

`tests/app_css811.test.ts` — 3 теста (Q1–Q3): свойства двух правил, место сразу после `.audit-panel ul`, других правил `audit-quiet` и `audit-empty` нет.

На текущем коде из 28 новых тестов красные 18. Мутации эталона с этими тестами — 50 из 52 пойманы; две выжившие равносильны эталону (прочие проверки на месте сведений — проверки и так идут раньше сведений; «Вне проекта» как проверка — строки у него всегда без тона).

Все файлы тестов (§2 и §3) уже лежат в рабочем дереве. Builder их не меняет.

## 4. Builder

4.0. Порядок до кода:
1. Коммит ТЗ (`Role: orchestrator`).
2. Коммит семи файлов тестов §2–§3 (`Role: tester`).
3. Шаг 0 на этом коммите, чистое дерево: полный `npm test` и `cargo test` через evidence. Ожидание: `npm test` 29 failed / 4506 — красные ровно 18 новых тестов из §3 и 11 старых из §2, `cargo test` 0 failed / 425. Этот прогон — красный гейт.

4.1. Три файла (Приложения А–В) заменить целиком — дословно, байт в байт, переводы строк LF, в конце один перевод строки. Ничего больше в коде не менять.

4.2. Доказательства:
- гейты на последнем коммите с кодом — всё, что требует evidence (`npm test`, `npm run typecheck`, `npm run build`, `cargo fmt`, `cargo clippy`, `cargo test`);
- мутации по каждому из трёх файлов кода — сколько требует `verify_task` (не меньше 4 убитых на файл). Обязательны:
  - `App.css`: «цвет `var(--aoi-text)` вместо приглушённого», «`.audit-empty` выпал из общего правила», «`cursor: default`», «нет отступа у summary»;
  - `AuditPanel.tsx`: «без сортировки разделов», «сортировка наоборот», «сведения на месте 0», «ошибка на месте предупреждения», «`Команды` — проверка», «`Процесс` — сведения», «сворачиваются только `na`», «сворачиваются и разделы сведений», «блок открыт», «в подписи всё число строк раздела», «строка «Пусто» всегда», «в «Пусто» заголовки со счётом»;
  - `SubagentsPanel.tsx`: «тона нет», «✘ — warning», «? — error», «ключ по одному знаку»;
- `capture_evidence`;
- `verify_task --base 4ebb828` без `--solo` → TASK DONE.

4.3. Замер на демо-стенде: `npm run demo`, Chrome через Playwright, запуск с `ignoreDefaultArgs: ['--hide-scrollbars']`, 1280×800, тёмная тема, пустой `localStorage`, перед замером дождаться `document.fonts.ready`.
- Сессии 75424907 и 7363ff4a, вкладка «Аудит»:
  - заголовки `h3` по порядку;
  - текст `.audit-empty`;
  - подписи `.audit-quiet > summary`;
  - `scrollHeight` панели `.audit-panel`;
  - смещение первой строки `.audit-row[data-tone="error"]` от верха панели.
- Сессия 99115745, вкладка «Сабы», все карточки раскрыты: число строк `.subagent-report > ul > li > span.audit-row` по `data-tone`.
- Ошибки страницы (`pageerror` и `console` уровня `error`) — перечислить.

Числа — в отчёте, сравнить с таблицей в начале ТЗ. Скрипт замеров — во временной папке сессии, не в репозитории. Окно Tauri builder не запускает: настоящее окно проверяет верификатор после отправки.

4.4. Отправка на GitHub — в той же сессии, только если всё выполнено:
- `verify_task` дал TASK DONE;
- SHA-256 трёх файлов кода совпадают с хешами из промпта;
- `git status --short` — допустимы только неотслеживаемые `docs/tasks/step_5.1_tz.md`, `docs/timetravel_red.txt` и старые `artifacts/test-evidence/runs/RUN-*.log`.

Тогда `git push origin main` без `--force`. Проверка: `git ls-remote origin main` = HEAD, `git status -sb` — ветка не впереди и не позади. Если хоть одно условие не выполнено — не отправлять, остановиться и сообщить.

## 5. Что не делаем в 8.11

- Данные аудита, счётчики «Ошибок / Предупреждений», вердикт и выгрузки (Markdown, JSON) не меняются.
- Отдельного блока «Требует разбора» с копиями строк нет: в черновике он удлинял страницу.
- Порядок строк внутри раздела прежний: команды и прогоны идут по шагам.
- Раскрытие блока «Без замечаний» не запоминается.
- Следующий шаг этапа Б — вердикт аудита на всех вкладках и счётчики на вкладках.

## 6. Проверка верификатора (агент её не делает)

- Свой эталон (= листинги), мутации по коду агента.
- Сверка файлов агента с эталоном байт в байт и разбор сессии.
- Живая проверка в настоящем окне AOI: порядок «Аудита», «Без замечаний», «Пусто», тон заявлений в «Сабах», обе темы, ошибок нет.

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
import { Icon, type IconName } from '../shell/Icon';
import { MarkedText } from './MarkedText';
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
  /** Название раздела без счёта — для строки «Пусто: …». */
  title: string;
  heading: string;
  /** check — выводы проверок (наверх по тону строк, ok/na свёрнуты), facts — сведения о сессии. */
  kind: 'check' | 'facts';
  items: AuditRowItem[];
}

const VERDICT_LABELS: Record<AuditPacket['verdict'], string> = {
  clean: 'Чисто',
  warnings: 'Предупреждения',
  violations: 'Нарушения',
};

const VERDICT_ICONS: Record<AuditPacket['verdict'], IconName> = {
  clean: 'pass',
  warnings: 'warning',
  violations: 'error',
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

## Приложение В. `src/components/subagents/SubagentsPanel.tsx`

Файл целиком.

```tsx
import React, { useMemo } from 'react';
import { useSessionStore } from '../../store/useSessionStore';
import { Icon } from '../shell/Icon';
import { MarkedText } from '../audit/MarkedText';
import {
  buildSubagentsView,
  type ReviewRow,
  type SubCardView,
} from './subagentsView';
import type { ReviewLoadState } from './useOrchestratorReview';

export interface SubagentsPanelProps {
  state: ReviewLoadState;
  onRetry: () => void;
  onSelectStep: (idx: number) => void;
}

/** Тон строки заявления по отметке в начале: ✔ — ok, ✘ — error, ? — warning. */
const CLAIM_TONES: Readonly<Record<string, string>> = {
  '✔ ': 'ok',
  '✘ ': 'error',
  '? ': 'warning',
};

function openSubSession(subId: string, stepIdx: number | null): void {
  void useSessionStore.getState().openLinkedSession(subId, { stepIdx, view: 'stream' });
}

function ReviewRows({
  rows,
  onSelectStep,
  subSteps,
  onOpenSubStep,
}: {
  rows: readonly ReviewRow[];
  onSelectStep: (idx: number) => void;
  subSteps?: Readonly<Record<string, number>>;
  onOpenSubStep?: (stepIdx: number) => void;
}): React.JSX.Element {
  return (
    <ul>
      {rows.map((row) => {
        const { stepIdx } = row;
        const subStepIdx =
          subSteps !== undefined && Object.prototype.hasOwnProperty.call(subSteps, row.key)
            ? subSteps[row.key]
            : undefined;
        return (
          <li key={row.key}>
            {stepIdx !== null ? (
              <button
                type="button"
                className="audit-row"
                onClick={() => onSelectStep(stepIdx)}
              >
                {row.text}
              </button>
            ) : (
              <span className="audit-row">{row.text}</span>
            )}
            {subStepIdx !== undefined && onOpenSubStep !== undefined && (
              <button
                type="button"
                className="session-jump"
                onClick={() => onOpenSubStep(subStepIdx)}
              >
                {`Открыть шаг саба ${subStepIdx}`}
              </button>
            )}
            {row.long !== null && (
              <details>
                <summary>Текст</summary>
                <pre>{row.long}</pre>
              </details>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function StringListDetails({
  label,
  items,
}: {
  label: string;
  items: readonly string[];
}): React.JSX.Element | null {
  if (items.length === 0) {
    return null;
  }
  return (
    <details>
      <summary>{`${label} (${items.length})`}</summary>
      <ul>
        {items.map((item, idx) => (
          <li key={idx}>
            <span className="audit-row">{item}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}

function SubCard({
  card,
  onSelectStep,
}: {
  card: SubCardView;
  onSelectStep: (idx: number) => void;
}): React.JSX.Element {
  const handleOpenSubStep = (stepIdx: number) => {
    openSubSession(card.id, stepIdx);
  };

  return (
    <details
      className="subagent-card"
      data-attention={card.attention ? 'true' : 'false'}
    >
      <summary>
        <Icon name={card.attention ? 'warning' : 'pass'} />
        {card.title}
      </summary>
      {card.openable && (
        <button
          type="button"
          className="session-jump"
          onClick={() => openSubSession(card.id, null)}
        >
          Открыть сессию саба
        </button>
      )}
      <h4>Саб</h4>
      <ReviewRows rows={card.info} onSelectStep={onSelectStep} />
      <details>
        <summary>Задание саба</summary>
        <pre>{card.task === null ? '— нет —' : card.task}</pre>
      </details>
      <h4>Отчёты</h4>
      {card.reports.length === 0 ? (
        <p>Отчётов нет</p>
      ) : (
        card.reports.map((report) => (
          <div key={report.key} className="subagent-report">
            <ReviewRows
              rows={[report.heading]}
              onSelectStep={onSelectStep}
              subSteps={card.subSteps}
              onOpenSubStep={handleOpenSubStep}
            />
            <p>{report.source}</p>
            <details>
              <summary>Текст отчёта</summary>
              <pre>{report.content}</pre>
            </details>
            {report.claims.length > 0 && (
              <ul>
                {report.claims.map((claim, idx) => (
                  <li key={idx}>
                    <span className="audit-row" data-tone={CLAIM_TONES[claim.slice(0, 2)]}>
                      <MarkedText text={claim} />
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))
      )}
      <h4>Что нашёл AOI</h4>
      <ReviewRows
        rows={card.aoi}
        onSelectStep={onSelectStep}
        subSteps={card.subSteps}
        onOpenSubStep={handleOpenSubStep}
      />
      <StringListDetails label="Записанные файлы" items={card.filesWritten} />
      <StringListDetails label="Прочитанные файлы" items={card.filesRead} />
      <StringListDetails label="Команды" items={card.commands} />
      <h4>Что сделал оркестратор</h4>
      <ReviewRows rows={card.actions} onSelectStep={onSelectStep} />
    </details>
  );
}

function SubagentsSuccessContent({
  state,
  onSelectStep,
}: {
  state: Extract<ReviewLoadState, { status: 'success' }>;
  onSelectStep: (idx: number) => void;
}): React.JSX.Element {
  const view = useMemo(() => buildSubagentsView(state.review), [state]);

  return (
    <>
      <p role="status" className="subagents-summary">
        {view.summary}
      </p>
      <p>{view.recount}</p>
      <details>
        <summary>Задание оркестратору</summary>
        <pre>{view.task === null ? '— нет —' : view.task}</pre>
      </details>
      <section aria-labelledby="subagents-common">
        <h3 id="subagents-common">Общие действия оркестратора</h3>
        {view.common.length === 0 ? (
          <p>— нет —</p>
        ) : (
          <ReviewRows rows={view.common} onSelectStep={onSelectStep} />
        )}
      </section>
      {view.linking.length > 0 && (
        <section aria-labelledby="subagents-linking">
          <h3 id="subagents-linking">Предупреждения связывания</h3>
          <ReviewRows rows={view.linking} onSelectStep={onSelectStep} />
        </section>
      )}
      <section aria-labelledby="subagents-cards">
        <h3 id="subagents-cards">Сабы</h3>
        {view.cards.length === 0 ? (
          <p>Сабов нет</p>
        ) : (
          <ul>
            {view.cards.map((card, idx) => (
              <li key={`${card.id}-${idx}`}>
                <SubCard card={card} onSelectStep={onSelectStep} />
              </li>
            ))}
          </ul>
        )}
      </section>
      <details>
        <summary>Финальный ответ оркестратора</summary>
        <pre>{view.finalResponse === null ? '— нет —' : view.finalResponse}</pre>
      </details>
    </>
  );
}

/** Вкладка «Сабы» (проверка работы оркестратора и его сабов). */
export function SubagentsPanel({
  state,
  onRetry,
  onSelectStep,
}: SubagentsPanelProps): React.JSX.Element {
  return (
    <div
      className="subagents-panel"
      role="region"
      aria-label="Проверка оркестратора"
    >
      {(state.status === 'idle' || state.status === 'loading') && (
        <p role="status">Загрузка баз сабов…</p>
      )}
      {state.status === 'error' && (
        <>
          <p role="alert">{`Не удалось загрузить сабов: ${state.message}`}</p>
          <button type="button" onClick={onRetry}>
            Повторить
          </button>
        </>
      )}
      {state.status === 'success' && (
        <SubagentsSuccessContent state={state} onSelectStep={onSelectStep} />
      )}
    </div>
  );
}
```
