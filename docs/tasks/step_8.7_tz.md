# ТЗ: шаг 8.7 — правки оформления по дизайн-разбору

Шаг 8.6 закрыт (`fc434f8`). Пользователь заказал внешний дизайн-разбор окна. Из 12 замечаний взяты 6, вид согласован с пользователем на демо-стенде по черновику верификатора:

1. Узкое окно (меньше 880 px): шапка уходила во вторую строку. Теперь без подзаголовка, у кнопок «Свернуть панель сессий» и «Свернуть инспектор» видны только значки, подпись — во всплывающей подсказке (`title`). Для чтения с экрана подпись остаётся в кнопке (скрыта визуально).
2. Списки «Сортировка» и «Проект» в боковой панели обрезались («Сначала н…»). Теперь они стоят в ряд, только если обоим хватает 122 px, иначе — друг под другом.
3. Названия сессий без переключателя начинались левее, чем с переключателем. Теперь у всех один левый край: строка без переключателя сдвинута на ширину переключателя и зазор (18 + 2 = 20 px).
4. «Рамка в рамке» в инспекторе. Причина: заголовок карточки шага (`<header>` в `StepCard`) подхватывал общее правило `header` шапки окна — отступы 12/16 px и фон панели. Теперь у заголовка карточки своё правило: без фона, тонкая линия снизу.
5. «Файлы»: полный путь файла над диффом был крупным заголовком и повторял строку списка. Теперь это мелкая приглушённая моноширинная строка. Путь не убираем: в узкой панели список режет его слева, полный путь виден только здесь.
6. Отметки ✔ / ✘ / ? в «Аудите» и в заявлениях сабов были символами текста разного вида. Теперь это значки Codicons (`pass`, `error`, `question`; у «✘» с тоном warning — `warning`) с цветом по токенам темы. Символ остаётся в тексте строки, скрытый визуально: текст строки (`textContent`) не меняется, копирование и чтение с экрана — как раньше.

Замер на демо-стенде: Chrome без `--hide-scrollbars`, окна 1280×800 и 800×800, обе темы. «Лента» — сессия `99115745`, шаг 5. «Аудит» — `7363ff4a`, прокрутка к «Сверке с отчётом агента». «Файлы» — `75424907`, последний шаг, «Показать без изменений», файл `capture_evidence.mjs`.

| Замер (обе темы одинаково) | 1280 до | 1280 после | 800 до | 800 после |
|---|---|---|---|---|
| Высота шапки `.app-header`, px | 39 | 39 | 65 | 39 |
| Левые края названий сессий `.session-title`, px | 16 и 36 | 36 | 16 и 36 | 36 |
| Списки «Сортировка» и «Проект»: ширина, px / строки | 149 / одна | 149 / одна | 73 / одна | 151 / две |
| Фон заголовка карточки шага в инспекторе | фон панели | прозрачный | фон панели | прозрачный |
| «Файлы»: размер шрифта заголовка с путём / верх диффа, px | 15,21 / 703 | 12 / 680 | — | — |
| «Аудит» 7363ff4a, сверка: прокрутка средней колонки / панели аудита, px | 0 / 2528 | 0 / 2528 | — | — |
Ошибки страницы до и после одинаковые: один ответ 404 на ресурс стенда. Он есть и на коде `fc434f8`, к шагу отношения не имеет.

## 0. Короткая схема: одна сессия builder

Весь код дан листингами, тесты пишет верификатор. Отдельной сессии tester нет. Одна сессия builder делает всё по порядку:
1. коммит ТЗ и заготовки `MarkedText.tsx` (`Role: orchestrator`);
2. коммит тестов верификатора (`Role: tester`, §2–§3);
3. шаг 0 — он же красный прогон;
4. код по Приложениям А–Д, проверки, `verify_task`;
5. отправка на GitHub — только при выполненных условиях §4.4.

Новый файл в `src/**` один — `src/components/audit/MarkedText.tsx`. Его заготовка с маркером `CONTRACT-STUB` уже лежит в рабочем дереве и идёт в коммит ТЗ: без неё 17 тестов E3 падают на «Cannot find module», и `verify_task` не засчитывает такой красный прогон. Заготовку builder заменяет целиком текстом Приложения Д (§4.1).

## 1. Код (Приложения А–Д, файлы целиком)

А. `src/App.css`:
- `.sidebar-controls` — `grid-template-columns: repeat(auto-fit, minmax(122px, 1fr))` (было `1fr 1fr`);
- новое правило `.sidebar [role="treeitem"]:not([aria-expanded]) > .tree-row { margin-left: 20px; }` — сразу перед `.tree-row:hover`;
- новое правило `article.step-card > header` (4 свойства) — сразу после `.step-card`;
- `.files-panel h3` — 6 свойств (было одно `overflow-wrap`);
- пять новых правил отметок сразу перед `button.audit-row`: `.audit-row:has(> .audit-mark)` (`position: relative` — без него скрытый символ давал прокрутку всей средней колонки), `.audit-mark` (визуальное скрытие, 6 свойств), цвета значков `pass` / `error` / `question` и `warning`;
- новый блок `@media (max-width: 879px)` — сразу перед `@media (max-width: 759px)`: три правила (подзаголовок шапки, подпись кнопок, отступ значка).

Б. `src/App.tsx` — у двух кнопок шапки: атрибут `title` с тем же текстом, что `aria-label`; подпись обёрнута в `<span className="header-btn__label">`. `aria-label` и всё остальное не меняются.

В. `src/components/audit/AuditPanel.tsx` — импорт `MarkedText`; в строке пункта (кнопка и `span.audit-row`) вместо `{item.text}` — `<MarkedText text={item.text} tone={item.tone} />`. Тексты пунктов, `CLAIM_STATUS_MARKS` и всё остальное не меняются.

Г. `src/components/subagents/SubagentsPanel.tsx` — импорт `MarkedText`; только в списке заявлений отчёта (`report.claims`) вместо `{claim}` — `<MarkedText text={claim} />`. Остальные строки карточки (`ReviewRows`, списки файлов и команд) не меняются: отметок в них нет.

Д. `src/components/audit/MarkedText.tsx` — новый файл (заготовка `CONTRACT-STUB` в коммите ТЗ). Если второй символ текста — пробел, а первый — `✔`, `✘` или `?`, рисуются три узла: значок `Icon`, `<span className="audit-mark">` с отметкой и пробелом, остаток текста. Иначе — текст как есть. Значок: `✔` → `pass`, `✘` → `error` (при `tone === 'warning'` → `warning`), `?` → `question` при любом тоне.

## 2. Старые тесты (правки верификатора)

Тесты старых шагов, которые проверяют прежний вид. Правки уже в рабочем дереве:
- `src/App.icons84.test.tsx` (5.6, два теста 5.7) и `src/App.verdict84.test.tsx` (5.6б, три теста): число значков в панели «Аудита» / «Сабов» — прежнее число плюс по одному на каждый `span.audit-mark`. На текущем коде отметок нет — тесты зелёные и до правки кода.
- `src/components/subagents/subagents101c.test.tsx` T7.14.3: заявление ищется по `textContent` строки `span.audit-row`, а не по тексту одного узла. Зелёный и до правки кода.
- `tests/app_css81.test.ts` 4.4 — новая сетка `.sidebar-controls`.
- `tests/app_css82.test.ts` 4.8 — два блока `@media`: `(max-width: 879px)`, затем `(max-width: 759px)`, оба после всех правил верхнего уровня.
- `tests/app_css84.test.ts` 5.8 — правил с `aoi-icon` 9 (было 5; этот разбор не видит `@container`).
- `tests/app_css85.test.ts` 4.1 — два блока `@media`, последним `(max-width: 759px)`; правил с `aoi-icon` 11 (было 7).
- `tests/app_css86.test.ts` D3 — список @-блоков с `@media (max-width: 879px)`.

Последние пять до правки кода красные. На эталоне верификатора весь набор зелёный, кроме RL1/RL2. RL1/RL2 красные только в копии верификатора, к шагу отношения не имеют.

## 3. Тесты верификатора

`tests/app_css87.test.ts` — 7 тестов (F1–F7), разбор `App.css`:
- F1 — `.sidebar-controls` (3 свойства), поле поиска на всю ширину;
- F2 — правило строки без переключателя, 20 px = ширина `.tree-toggle` (18 px) + зазор пункта дерева (2 px), сразу перед `.tree-row:hover`, других правил с `:not([aria-expanded])` нет;
- F3 — `article.step-card > header` сразу после `.step-card`; `header` и `.step-card` без изменений;
- F4 — `.files-panel h3`, 6 свойств по порядку;
- F5 — пять правил отметок подряд сразу перед `button.audit-row`;
- F6 — блок `@media (max-width: 879px)`: ровно три правила по порядку;
- F7 — @-блоки по порядку: два `@container` 8.5, `@media (max-width: 879px)`, `@media (max-width: 759px)`; оба `@media` после всех правил верхнего уровня.

`src/App.design87.test.tsx` — 22 теста:
- E1, E2 — `AuditPanel` на настоящих данных демо (`7363ff4a`, `75424907`): у каждой строки с отметкой ровно три узла (значок, `span.audit-mark`, остаток текста), у прочих строк значков нет; счёт по значкам: `7363ff4a` — `pass` 5, `error` 1, `warning` 1; `75424907` — `pass` 21 (15 в `span`, 6 в кнопках), `question` 3, `error` 1;
- E3 — `MarkedText` напрямую, 17 случаев: все отметки и тоны, `«✔ »`, `«✔  два»`, `«✔»`, `«✔x»`, пустая строка, строки без отметки. `MarkedText` загружается через `import()` с путём-переменной: на коде до 8.7 падают только эти тесты, а не весь файл;
- E4 — кнопки шапки на всём окне (демо): `innerHTML` = значок + `span.header-btn__label` с подписью, `title` = `aria-label` = подпись, после сворачивания и разворачивания меняются все три;
- E5 — `99115745` → «Сабы»: заявления в отчётах — `pass` 3, `error` 3, прочие строки карточек без значков отметок;
- E6 — строки-кнопки с «✘» в «Процессе»: тон warning → `warning`, тон error → `error`. В демо такой кнопки нет, поэтому в настоящем пакете `7363ff4a` у двух пунктов процесса подменены статус, уровень и шаг (`SYNTHETIC-FIXTURE`).

На текущем коде красные все 29 новых тестов. Мутации эталона с этими тестами — 47 из 49 убиты; два выживших — эквиваленты: `MarkedText` в строках карточки сабов (`ReviewRows`, списки файлов и команд), где отметок не бывает по построению.

Все файлы тестов (§2 и §3) уже лежат в рабочем дереве. Builder их не меняет.

## 4. Builder

4.0. Порядок до кода: коммит ТЗ и заготовки `src/components/audit/MarkedText.tsx` (`Role: orchestrator`), коммит десяти файлов тестов §2–§3 (`Role: tester`). Затем шаг 0 на этом коммите, чистое дерево: полный `npm test` и `cargo test` через evidence. Ожидание: `npm test` 34 failed / 4369 (красные ровно 29 тестов из `tests/app_css87.test.ts` и `src/App.design87.test.tsx`, а также app_css81 4.4, app_css82 4.8, app_css84 5.8, app_css85 4.1, app_css86 D3), `cargo test` 0 failed / 414. Этот прогон — красный гейт.

4.1. Пять файлов (Приложения А–Д, в том числе заготовку `MarkedText.tsx`) заменить целиком — дословно, байт в байт, переводы строк LF, в конце один перевод строки. Ничего больше в коде не менять.

4.2. Доказательства:
- гейты на последнем коммите с кодом — всё, что требует evidence (`npm test`, `npm run typecheck`, `npm run build`);
- мутации по каждому из пяти файлов — сколько требует `verify_task` (не меньше 4 убитых на файл; в зачёт идут мутации любой строки файла). Обязательны:
  - `App.css`: «сетка `1fr 1fr`», «нет правила строки без переключателя», «у `article.step-card > header` фон панели», «нет правила `.audit-row:has(> .audit-mark)`», «в блоке 879 px подзаголовок виден»;
  - `App.tsx`: «нет `title` у кнопки», «подпись без `span.header-btn__label`»;
  - `AuditPanel.tsx`: «`{item.text}` вместо `MarkedText`», «`MarkedText` без `tone`»;
  - `SubagentsPanel.tsx`: «`{claim}` вместо `MarkedText`»;
  - `MarkedText.tsx`: «`?` → `warning`», «`✘` с тоном warning → `error`», «без проверки пробела», «`text.slice(1)`», «нет `span.audit-mark`»;
- `capture_evidence`;
- `verify_task --base fc434f8` без `--solo` → TASK DONE.

4.3. Замер на демо-стенде: `npm run demo`, Chrome через Playwright, запуск с `ignoreDefaultArgs: ['--hide-scrollbars']`. Обе темы, новая страница на каждую тему и ширину, окна 1280×800 и 800×800. Перед замером дождаться `document.fonts.ready`.
- На обеих ширинах: сессия `99115745`, шаг 5; высота `.app-header`; разные левые края `.session-title` у первых 12 строк дерева; ширина и `top` двух `select` в `.sidebar-controls`; `backgroundColor` заголовка карточки шага `[data-panel="right"] .step-card header`.
- Только 1280: «Аудит» `7363ff4a`, `scrollIntoView` у `#audit-sec-claims`; `scrollHeight − clientHeight` у `.layout > section` и у `.audit-panel`.
- Только 1280: «Файлы» `75424907`, «В конец», «Показать без изменений», файл `capture_evidence.mjs`; `fontSize` заголовка `section[aria-label="Просмотр файла"] > h3` и `top` у `.diff-lines`.
- Ошибки страницы (`pageerror` и `console` уровня `error`) — перечислить.

Числа — в отчёте, сравнить с таблицей в начале ТЗ. Скрипт замеров — во временной папке сессии, не в репозитории.

4.4. Отправка на GitHub — в той же сессии, только если всё выполнено:
- `verify_task` дал TASK DONE;
- SHA-256 пяти файлов кода совпадают с хешами из промпта;
- `git status --short` — допустимы только неотслеживаемые `docs/tasks/step_5.1_tz.md`, `docs/timetravel_red.txt` и старые `artifacts/test-evidence/runs/RUN-*.log`.

Тогда `git push origin main` без `--force`. Проверка: `git ls-remote origin main` = HEAD, `git status -sb` — ветка не впереди и не позади. Если хоть одно условие не выполнено — не отправлять, остановиться и сообщить.

## 5. Что не делаем в 8.7

- Блок сведений сессии, плашку открытого `.db`, строку состояния, пустой инспектор, перенос строк JSON не трогаем (остальные 6 замечаний разбора).
- Цвета из разбора не берём — только токены тем 8.1.
- Тексты строк аудита и заявлений (`textContent`) не меняются.

## 6. Проверка верификатора (агент её не делает)

- Свой эталон (= листинги), симуляция тестов, мутации по коду агента.
- Сверка файлов агента с эталоном байт в байт и разбор сессии.
- Живая проверка в настоящем окне AOI на 1280 и 800 px.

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
  font-size: 12px;
  background: var(--aoi-accent);
  color: var(--aoi-accent-text);
  flex: 0 0 auto;
}

.step-card {
  border-color: var(--aoi-border) !important;
  background: var(--aoi-bg-elevated);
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
  font-family: ui-monospace, Consolas, monospace;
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
  font-family: ui-monospace, Consolas, monospace;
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

@media (max-width: 879px) {
  .app-header > p {
    display: none;
  }

  .header-btn__label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .header-controls .codicon[class*='codicon-'].aoi-icon {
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
        <h1>Agent Observability Inspector</h1>
        <p>Pure Antigravity Edition</p>
        <div className="header-controls">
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

## Приложение В. `src/components/audit/AuditPanel.tsx`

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
  heading: string;
  items: AuditRowItem[];
  emptyText?: string;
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

## Приложение Г. `src/components/subagents/SubagentsPanel.tsx`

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
                    <span className="audit-row"><MarkedText text={claim} /></span>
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

## Приложение Д. `src/components/audit/MarkedText.tsx`

Файл целиком.

```tsx
import React from 'react';
import { Icon, type IconName } from '../shell/Icon';

const MARK_ICONS: Record<string, IconName> = {
  '✔': 'pass',
  '✘': 'error',
  '?': 'question',
};

/**
 * Строка проверки с отметкой в начале («✔ », «✘ », «? »): отметка рисуется значком Codicons,
 * сам символ остаётся в тексте строки (скрыт визуально) — для чтения с экрана и копирования.
 * Отметка «✘» у строки с тоном warning рисуется значком предупреждения.
 */
export function MarkedText({ text, tone }: { text: string; tone?: string | null }): React.JSX.Element {
  const mark = text[1] === ' ' ? text[0] : '';
  const icon = MARK_ICONS[mark];
  if (icon === undefined) {
    return <>{text}</>;
  }
  return (
    <>
      <Icon name={mark === '✘' && tone === 'warning' ? 'warning' : icon} />
      <span className="audit-mark">{`${mark} `}</span>
      {text.slice(2)}
    </>
  );
}
```
