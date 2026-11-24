# ТЗ: шаг 8.4 — значки Codicons

Шаг 8.3 закрыт (`a35afcb`). План 8.x: 8.1 основа оформления → 8.2 раскладка → 8.3 детали → **8.4 значки**. Вид согласован с пользователем на демо-стенде (`npm run demo`) по черновику верификатора.

Что делаем:
- **Значки.** Набор значков VS Code и Antigravity — Codicons, пакет npm `@vscode/codicons` версии `0.0.46-24`. Значок ставится перед текстом; текст, подписи и доступные имена не меняются. Значок скрыт от экранного диктора (`aria-hidden="true"`).
- **Авторство.** Значки — под лицензией CC BY 4.0: нужна строка об авторстве. Она пишется в `docs/THIRD_PARTY_NOTICES.md`.
- **Боковая панель.** Со значками кнопка «Открыть .db…» на окне 1280 уходит отдельной строкой под «Обновить список». Заголовок «Сессии» ставим отдельной строкой — обе кнопки встают под ним в одну строку.

Замер на демо-стенде (Chrome, обе темы одинаково):

| | Сейчас | После шага |
|---|---|---|
| значков `.aoi-icon`, окно 1280×800, файл не открыт | 0 | 6 |
| то же, лента `7363ff4a`, выбран шаг 53 (прокрутка к шагам 45–60) | 0 | 43 |
| то же, «Аудит» `7363ff4a` | 0 | 16 |
| то же, «Сабы» `99115745` | 0 | 14 |
| боковая панель на 1280: «Обновить список» / «Открыть .db…», верх | — | 70.94 / 70.94 (одна строка) |
| значков без глифа (`::before` пустой или ширина 0) | — | 0 |
| `document.fonts.check('14px codicon')` | — | `true` |
| размер сборки `vite build` | — | + `codicon-*.ttf` 149.51 kB |

## 0. Заготовка (orchestrator, в коммите вместе с этим ТЗ)

Чтобы тесты tester компилировались, orchestrator вносит один новый файл с маркером `CONTRACT-STUB` — дословно, как ниже. Больше ничего не менять: файл нигде не используется, окно работает как раньше. Список `ICON_NAMES` входит в заготовку — это часть ТЗ, builder его не меняет.

0.1. `src/components/shell/Icon.tsx`:
```tsx
// CONTRACT-STUB: шаг 8.4 — заготовка контракта значков; реализацию пишет builder по docs/tasks/step_8.4_tz.md (Приложение Б).
import React from 'react';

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
] as const;

export type IconName = (typeof ICON_NAMES)[number];

export function Icon(_props: { name: IconName }): React.JSX.Element {
  throw new Error('CONTRACT-STUB: Icon не реализован (шаг 8.4)');
}
```

## 1. Пакет

1.1. **Зависимость.** Builder ставит пакет командой (из корня репозитория):

```
npm install --save-exact @vscode/codicons@0.0.46-24
```

Ожидаемый итог — ровно это и ничего больше:
- `package.json`: в `dependencies` одна новая строка `"@vscode/codicons": "0.0.46-24",` (точная версия, без `^`), по алфавиту — после `@tauri-apps/plugin-dialog`. Прочие строки не меняются.
- `package-lock.json`: в `packages[""].dependencies` та же строка; новая запись `packages["node_modules/@vscode/codicons"]`:
  - `"version": "0.0.46-24"`;
  - `"resolved": "https://registry.npmjs.org/@vscode/codicons/-/codicons-0.0.46-24.tgz"`;
  - `"integrity": "sha512-KIDWUYxG6eh+DHRg+3G4bS487T+g1ZkLfB4HylOBbCcHsvLdfLMRM/m92DS1Ljhi8nglLr9ucwwWhHTEAC+DpA=="`;
  - `"license": "CC-BY-4.0"`.
  
  Прочие записи не меняются.

О пакете (проверено верификатором): своих зависимостей нет; скриптов установки нет (`prepare` из реестра не запускается). В сборку попадают `dist/codicon.css` и `dist/codicon.ttf` (149 508 байт). CSP окна — `null`, шрифт грузится.

1.2. **Подключение.** В `src/App.tsx` строка `import '@vscode/codicons/dist/codicon.css';` стоит непосредственно перед `import './App.css';` — так правила `App.css` идут после правил пакета. В других файлах пакет не подключается (`main.tsx`, `demo/*`, `index.html` не меняются).

1.3. **Авторство.** Новый файл `docs/THIRD_PARTY_NOTICES.md` — Приложение К, дословно.

## 2. Разметка

2.1. **`src/components/shell/Icon.tsx`** (Приложение Б) — заменяет заготовку:
- `ICON_NAMES` — 25 имён, как в заготовке; `IconName` — их объединение;
- `Icon({ name })` → `<span class="codicon codicon-<name> aoi-icon" aria-hidden="true"></span>`: ровно два атрибута, без текста и детей.

Все 25 имён есть в `dist/codicon.css` пакета (`.codicon-<name>:before`). Имени нет — значок пустой без ошибки, поэтому это проверяется тестом.

2.2. **Где значки.** Значок — первый дочерний узел элемента (раньше текста). Свой текст элемента, его `aria-label` и доступное имя не меняются.

| Элемент | Файл | Значок |
|---|---|---|
| «Свернуть/Развернуть панель сессий» | `App.tsx` | `layout-sidebar-left` (в обоих состояниях) |
| «Свернуть/Развернуть инспектор» | `App.tsx` | `layout-sidebar-right` (в обоих состояниях) |
| «Обновить список» | `SessionSidebar.tsx` | `refresh` |
| «Открыть .db…» | `SessionSidebar.tsx` | `folder-opened` |
| «Скрыть сведения» / «Показать сведения» | `SessionPane.tsx` | `chevron-up` / `chevron-down` |
| вкладки «Лента», «Аудит», «Файлы», «Сабы» | `SessionPane.tsx` | `list-flat`, `checklist`, `files`, `type-hierarchy-sub` |
| «Выберите сессию в списке слева или откройте файл .db» (`p.empty-state`) | `SessionPane.tsx` | `inbox` |
| вкладки инспектора «Обзор», «Размышления», «Вызовы», «Результат» | `StepInspector.tsx` | новая экспортируемая карта `INSPECTOR_TAB_ICONS`: `info`, `lightbulb`, `tools`, `output` |
| «Подробности шага появятся здесь» (оба места) | `StepInspector.tsx` | `info` |
| тип шага в ленте (`.step-row__type`) | `StepRow.tsx` | новая экспортируемая `stepTypeIcon(t)`: `UserPrompt` → `account`, `ModelTurn` → `sparkle`, `ToolResult` → `output`, `IncomingMessage` → `mail`, иначе `question` |
| пометка в ленте (`.step-row__problem`) | `StepRow.tsx` | новая экспортируемая карта `PROBLEM_ICONS`: `error` → `error`, `cancelled` → `circle-slash` |
| вердикт аудита (`.audit-verdict`) | `AuditPanel.tsx` | `clean` → `pass`, `warnings` → `warning`, `violations` → `error` |
| «Скопировать отчёт» / «Скопировать JSON» | `AuditPanel.tsx` | `copy` / `json` |
| заголовок карточки саба (`details.subagent-card > summary`) | `SubagentsPanel.tsx` | `attention` → `warning`, иначе `pass` |

`INSPECTOR_TABS`, `stepTypeShort`, `stepProblem`, подписи вердиктов и прочая разметка не меняются.

2.3. Файлы меняются целиком по листингам — дословно, байт в байт, переводы строк LF, в конце один перевод строки:
- `src/App.css` — Приложение А;
- `src/components/shell/Icon.tsx` — Приложение Б;
- `src/App.tsx` — Приложение В;
- `src/components/sidebar/SessionSidebar.tsx` — Приложение Г;
- `src/components/session/SessionPane.tsx` — Приложение Д;
- `src/components/inspector/StepInspector.tsx` — Приложение Е;
- `src/components/stream/StepRow.tsx` — Приложение Ж;
- `src/components/audit/AuditPanel.tsx` — Приложение З;
- `src/components/subagents/SubagentsPanel.tsx` — Приложение И;
- `docs/THIRD_PARTY_NOTICES.md` — Приложение К.

Остальной код в этом шаге не меняется: тексты, расчёты, `src/theme/*`, `main.tsx`, демо-стенд, IPC и Rust.

## 3. `src/App.css`

Что меняется по смыслу (для тестов; источник истины — листинг). Правила 8.1–8.3, не названные здесь, не меняются.

3.1. **Новый блок «Значки Codicons»** — перед `@media (max-width: 759px)`, в таком порядке:
- `.codicon[class*='codicon-'].aoi-icon` — `font-size: 14px`, `vertical-align: -3px`, `margin-right: 5px` (ровно эти три свойства). Селектор такой длины нужен: правило пакета `.codicon[class*='codicon-']` задаёт `font: … 16px/1 codicon`, и `.aoi-icon` одного класса ему проиграет;
- `.step-row__problem > .codicon[class*='codicon-'].aoi-icon` — `font-size: 12px`, `vertical-align: -2px`, `margin-right: 3px`;
- `.empty-state > .codicon[class*='codicon-'].aoi-icon` — `display: block`, `margin: 0 auto 10px`, `font-size: 36px`, `opacity: 0.6` (крупный бледный значок над надписью);
- `.subagent-card > summary > .aoi-icon` — `color: var(--aoi-ok)`;
- `.subagent-card[data-attention="true"] > summary > .aoi-icon` — `color: var(--aoi-cancelled)`.

3.2. **Боковая панель.** В `.sidebar-head h2` первым свойством добавлено `flex-basis: 100%`; прочие свойства — как были (`margin: 0 auto 0 0` и т.д.).

Цвета — только токены `--aoi-*`; новых `color-mix` нет (их по-прежнему ровно 4). Правил с `codicon` без `aoi-icon` нет — правила пакета не переопределяются.

## 4. Старые тесты

Не меняются. На черновике верификатора весь набор зелёный, кроме RL1/RL2. RL1/RL2 красные только в копии верификатора, к шагу отношения не имеют.

## 5. Тесты (пишет tester; не меньше перечисленного)

Новые файлы:
- `tests/codicons84.test.ts` — пакет, подключение, список значков, авторство (п.5.1–5.3).
- `tests/app_css84.test.ts` — разбор `App.css` (п.5.8). Правило ищется по точному списку селекторов на верхнем уровне (пробелы не важны); порядок свойств внутри правила должен быть доступен тесту.
- `src/App.icons84.test.tsx` — разметка (п.5.4–5.7).
- `src/App.verdict84.test.tsx` — значок вердикта на синтетическом пакете (п.5.6б).

В `.tsx`-файлах первая строка `// @vitest-environment jsdom`, затем `import '../tests/_guard.mjs';`. Данные — настоящие из `tests/fixtures/demo/aoi_demo.json`. Образцы подготовки: `src/demo/demoMain80.test.tsx` (всё окно на демо-данных через `import('./demo/demoMain')`), `src/App.design83.test.tsx`, `src/App.audit83.test.tsx` (`vi.mock` модуля `./analysis/audit`).

Проверка значка элемента везде одна: первый дочерний **узел** элемента — `span` с классом ровно `codicon codicon-<имя> aoi-icon` и `aria-hidden="true"`; имя сравнивается с ожидаемым.

5.1. **Пакет.**
- `package.json`: `dependencies["@vscode/codicons"] === "0.0.46-24"`; в `devDependencies` его нет.
- `package-lock.json`: значения п.1.1 (корень и запись пакета) — точно; у записи нет `dev`.
- `node_modules/@vscode/codicons/package.json` — версия `0.0.46-24`; `dist/codicon.ttf` существует; `dist/codicon.css` содержит `font-family: "codicon"`.

5.2. **Подключение.** В `src/App.tsx` строка `import '@vscode/codicons/dist/codicon.css';` есть ровно один раз и стоит строкой непосредственно перед `import './App.css';`. В `src/main.tsx`, `src/demo/demoMain.ts`, `src/demo/index.html`, `index.html` слова `codicon` нет.

5.3. **Список значков и авторство.**
- `ICON_NAMES` равен списку из заготовки — по порядку.
- Для каждого имени в `node_modules/@vscode/codicons/dist/codicon.css` есть `.codicon-<имя>:before {`.
- `docs/THIRD_PARTY_NOTICES.md` содержит: `@vscode/codicons`, `0.0.46-24`, `Microsoft Corporation`, `https://github.com/microsoft/vscode-codicons`, `CC BY 4.0`, `https://creativecommons.org/licenses/by/4.0/`, `не изменялись`. `Icon.tsx` содержит `docs/THIRD_PARTY_NOTICES.md`.

5.4. **`Icon`.** `render(<Icon name="refresh" />)` → `innerHTML` контейнера ровно `<span class="codicon codicon-refresh aoi-icon" aria-hidden="true"></span>`.

5.5. **Лента.**
- `StepRow` на **каждом** шаге `7363ff4a` и `75424907`: значок `.step-row__type` — по `step_type` (п.2.2); у шага с `stepProblem` значок пометки по виду, свой текст пометки — прежний; значков в строке ровно 1 или 2.
- По двум сессиям встретились все четыре типа шага и оба вида пометки.
- `stepTypeIcon({ Unknown: 9 })` → `question`; `PROBLEM_ICONS` и `INSPECTOR_TAB_ICONS` — точно по п.2.2.

5.6. **Вердикт на настоящих данных.** `AuditPanel` на шагах каждой из 12 демо-сессий:
- есть вердикт — значок по `data-verdict` (п.2.2), свой текст начинается с «Вердикт: », у кнопок копирования свои значки, значков в панели ровно 3;
- корень проекта не угадан (вердикта нет) — значков 0.

В демо встречаются только «Нарушения» и «корень не угадан» — тест это проверяет.

5.6б. **Вердикт на синтетическом пакете** (`src/App.verdict84.test.tsx`). `vi.mock` модуля `./analysis/audit`: `buildAuditPacket` возвращает настоящий пакет шагов `7363ff4a` с подменённым `verdict`. Для `clean`, `warnings`, `violations`: значок `pass` / `warning` / `error`, `textContent` вердикта — «Вердикт: Чисто» / «Вердикт: Предупреждения» / «Вердикт: Нарушения», у элемента ровно 2 дочерних узла. Пометка `// SYNTHETIC-FIXTURE: …` с причиной (в демо только «Нарушения») и ссылкой на этот пункт.

5.7. **Всё окно на демо-данных** (`import('./demo/demoMain')`, как в `demoMain80.test.tsx`). После каждого сценария — общая проверка всех `.aoi-icon` в документе: `SPAN`, `aria-hidden="true"`, пустой текст, нет детей, ровно 2 атрибута, первый дочерний узел родителя, у родителя ровно один значок, имя из `ICON_NAMES`.
- **Пустой экран:** значков ровно 6, по порядку документа: `layout-sidebar-left`, `layout-sidebar-right`, `refresh`, `folder-opened`, `inbox`, `info`. Свой текст кнопок и пустых состояний — прежний.
- **Кнопки шапки:** щелчок «Свернуть…» → кнопка «Развернуть…» с тем же значком и своим текстом; обратно — то же.
- **`7363ff4a`:** «Скрыть сведения» → `chevron-up`; щелчок → «Показать сведения» и `chevron-down`. Вкладки вида: свой текст `Лента, Аудит, Файлы, Сабы`, значки по п.2.2; `getByRole('button', { name: 'Лента' })` находит ту же кнопку.
- **Инспектор:** `selectStep(53)` → вкладки — свой текст по `INSPECTOR_TABS`, значки `info, lightbulb, tools, output`, `getByRole('tab', { name: 'Результат' })` находит четвёртую. `setState({ selectedStepIdx: 99999 })` (проверить, что стоит) → пустое состояние со значком `info`.
- **«Аудит» `7363ff4a`:** значок вердикта по `data-verdict`, значки кнопок копирования.
- **`99115745` → «Сабы»:** 4 карточки; пары (`data-attention`, значок) — `false/pass`, `true/warning` ×3; `textContent` заголовков — прежние (как в `demoMain80.test.tsx` 8.9).

5.8. **CSS п.3.** Каждое значение — точно; у правил п.3.1 — ровно перечисленные свойства в перечисленном порядке.
- Общее правило значка раньше правил плашки и пустого состояния; правило `attention` — после общего правила карточки.
- `.sidebar-head h2`: порядок свойств `flex-basis, margin, font-size, letter-spacing, text-transform, color`; `.sidebar-head` — `flex-wrap: wrap` как был.
- Целостность: ровно 4 `color-mix(`; нет двух правил с одинаковым списком селекторов на одном уровне; правил с `aoi-icon` ровно 5; правил с `codicon` без `aoi-icon` нет.

Красный прогон — на текущем коде с заготовкой (после коммита tester). Красными могут быть только новые тесты. Зелёными на текущем коде могут остаться проверки того, что не меняется или уже есть в заготовке (`ICON_NAMES`, отсутствие `codicon` в `main.tsx` и демо).

## 6. Builder

6.1. п.1–3 дословно по листингам и команде п.1.1. Ничего больше в коде не менять. Если `npm install` меняет что-то сверх п.1.1 — остановиться и сообщить.

6.2. Доказательства:
- гейты на последнем коммите с кодом — всё, что требует evidence (`npm test`, `npm run typecheck`, `npm run build`);
- мутации — сколько требует `verify_task`, по каждому изменённому файлу. Обязательны:
  - `App.css`: «у общего правила значка селектор `.aoi-icon`», «у значка пустого состояния `display: inline-block`», «нет `flex-basis` у `.sidebar-head h2`»;
  - `App.tsx`: «стили пакета подключены после `App.css`», «нет строки подключения стилей пакета»;
  - `Icon.tsx`: «нет `aria-hidden`», «нет класса `aoi-icon`»;
  - `SessionSidebar.tsx`: «значок «Открыть .db…» после текста»;
  - `SessionPane.tsx`: «у «Показать сведения» `chevron-up`», «нет значка у пустого состояния»;
  - `StepInspector.tsx`: «нет значка у пустого состояния, когда шаг не найден»;
  - `StepRow.tsx`: «неизвестный тип → `output`», «у отменённого значок `error`»;
  - `AuditPanel.tsx`: «у `clean` значок `warning`», «нет значка у вердикта»;
  - `SubagentsPanel.tsx`: «значки attention перепутаны», «значок после заголовка»;
- `capture_evidence`;
- `verify_task --base a35afcb` без `--solo` → TASK DONE.

6.3. Замер на демо-стенде: `npm run demo`, Chrome через Playwright, обе темы, новый контекст браузера на каждую тему, окно 1280×800, перед замером дождаться `document.fonts.ready`. В каждом сценарии — число `.aoi-icon`; число значков без глифа (у `::before` `content` равно `none`/`normal` или ширина 0) и без `aria-hidden="true"`; `document.fonts.check('14px codicon')`.
- **Пустой экран.** Плюс верх и слева у кнопок `.sidebar-head`.
- **Лента `7363ff4a`.** Прокрутить ленту к шагам 45–60, выбрать шаг 53.
- **«Аудит» `7363ff4a`.**
- **«Сабы» `99115745`.**
- **Окно 960×700** (после «Сабы»). Верх и слева у кнопок `.sidebar-head`.
- Ошибки страницы (`pageerror` и `console` уровня `error`) — перечислить.

Числа — в отчёте. Скрипт замеров — во временной папке сессии, не в репозитории.

## 7. Что не делаем в 8.4

- Значки в строках аудита, в «Файлах», в дереве сессий и прочих местах — не трогаем.
- `layout-sidebar-*-off` для свёрнутых панелей — нет: значок один на оба состояния.
- Строку об авторстве в самом окне и `THIRD_PARTY_NOTICES` в установщике — не делаем (кандидат релизной сборки).

## 8. Проверка верификатора (агент её не делает)

- Свой эталон (= листинги), симуляция тестов, мутации по коду агента.
- Сверка файлов агента с эталоном байт в байт; сверка `package.json` / `package-lock.json` с п.1.1.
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
] as const;

export type IconName = (typeof ICON_NAMES)[number];

export function Icon({ name }: { name: IconName }): React.JSX.Element {
  return <span className={`codicon codicon-${name} aoi-icon`} aria-hidden="true" />;
}
```

## Приложение В. `src/App.tsx`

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
          >
            <Icon name="layout-sidebar-left" />
            {leftCollapsed ? 'Развернуть панель сессий' : 'Свернуть панель сессий'}
          </button>
          <button
            type="button"
            aria-label={rightCollapsed ? 'Развернуть инспектор' : 'Свернуть инспектор'}
            aria-expanded={!rightCollapsed}
            aria-controls="right-panel"
            onClick={toggleRight}
          >
            <Icon name="layout-sidebar-right" />
            {rightCollapsed ? 'Развернуть инспектор' : 'Свернуть инспектор'}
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

## Приложение Г. `src/components/sidebar/SessionSidebar.tsx`

Файл целиком.

```tsx
import React, { useEffect, useMemo, useState } from 'react';
import { IpcCommandError, pickSessionDbPath } from '../../services/ipcClient';
import { type StoreError, useSessionStore } from '../../store/useSessionStore';
import { Icon } from '../shell/Icon';
import { SubagentTree } from './SubagentTree';
import { buildSessionView, type SessionSort } from './sessionView';

export function SessionSidebar(): React.JSX.Element {
  const list = useSessionStore((state) => state.list);
  const listStatus = useSessionStore((state) => state.listStatus);
  const listError = useSessionStore((state) => state.listError);
  const selectedId = useSessionStore((state) => state.selectedId);
  const openedFile = useSessionStore((state) => state.openedFile);
  const details = useSessionStore((state) => state.details);
  const detailsStatus = useSessionStore((state) => state.detailsStatus);
  const detailsError = useSessionStore((state) => state.detailsError);
  const loadSessions = useSessionStore((state) => state.loadSessions);
  const selectSession = useSessionStore((state) => state.selectSession);
  const openDbFile = useSessionStore((state) => state.openDbFile);
  const clearSelection = useSessionStore((state) => state.clearSelection);

  const [picking, setPicking] = useState(false);
  const [pickError, setPickError] = useState<StoreError | null>(null);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SessionSort>('newest');
  const [project, setProject] = useState('');

  useEffect(() => {
    if (listStatus === 'idle') {
      void loadSessions();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelect = (id: string) => {
    if (id === selectedId) {
      return;
    }
    void selectSession(id);
  };

  const handleOpenDb = async () => {
    setPicking(true);
    setPickError(null);
    try {
      const path = await pickSessionDbPath();
      if (path !== null) {
        void openDbFile(path);
      }
    } catch (err: unknown) {
      const code = err instanceof IpcCommandError ? err.code : null;
      const message = err instanceof Error ? err.message : String(err);
      setPickError({ message, code });
    } finally {
      setPicking(false);
    }
  };

  const stepCounts = useMemo(() => {
    if (
      selectedId &&
      detailsStatus === 'success' &&
      details &&
      details.cascade_id === selectedId
    ) {
      return new Map<string, number>([[selectedId, details.step_count]]);
    }
    return undefined;
  }, [selectedId, detailsStatus, details]);

  const view = useMemo(() => {
    if (list === null) {
      return null;
    }
    return buildSessionView(list, {
      query,
      sort,
      project: project === '' ? null : project,
    });
  }, [list, query, sort, project]);

  const openedFileName = openedFile
    ? openedFile.path.replace(/^.*[\\/]/, '')
    : null;

  const hasFilter = query.trim() !== '' || project !== '';

  return (
    <aside className="sidebar" aria-label="Боковая панель сессий">
      <div className="sidebar-head">
        <h2>Сессии</h2>
        <button
          type="button"
          aria-label="Обновить список"
          disabled={listStatus === 'loading'}
          onClick={() => void loadSessions()}
        >
          <Icon name="refresh" />
          Обновить список
        </button>
        <button
          type="button"
          aria-label="Открыть файл .db"
          disabled={picking}
          onClick={() => void handleOpenDb()}
        >
          <Icon name="folder-opened" />
          Открыть .db…
        </button>
      </div>

      {pickError && (
        <div role="alert">
          <p>
            {pickError.message}
            {pickError.code !== null && ` (${pickError.code})`}
          </p>
        </div>
      )}

      {detailsError && (
        <div role="alert">
          <p>
            {detailsError.message}
            {detailsError.code !== null && ` (${detailsError.code})`}
          </p>
        </div>
      )}

      {openedFile && (
        <section aria-label="Открытый файл">
          <p>
            <span title={openedFile.path}>{openedFileName}</span>
          </p>
          <p>
            <span>{openedFile.cascadeId.slice(0, 8)}</span>
          </p>
          {detailsStatus === 'success' &&
            details !== null &&
            details.cascade_id === openedFile.cascadeId && (
              <p>
                <span>шагов: {details.step_count}</span>
              </p>
            )}
          <button
            type="button"
            aria-label="Закрыть файл"
            onClick={() => clearSelection()}
          >
            Закрыть файл
          </button>
        </section>
      )}

      {listError && (
        <div role="alert">
          <p>
            {listError.message}
            {listError.code !== null && ` (${listError.code})`}
          </p>
          <button type="button" onClick={() => void loadSessions()}>
            Повторить
          </button>
        </div>
      )}

      {list === null && !listError && (
        <p role="status">Загрузка сессий…</p>
      )}

      {list !== null && list.sessions.length === 0 && (
        <p>Сессий не найдено</p>
      )}

      {list !== null && list.sessions.length > 0 && view !== null && (
        <>
          <div className="sidebar-controls">
            <input
              type="search"
              aria-label="Поиск сессий"
              placeholder="Поиск: название, проект, id"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <select
              aria-label="Сортировка"
              value={sort}
              onChange={(e) => setSort(e.target.value as SessionSort)}
            >
              <option value="newest">Сначала новые</option>
              <option value="oldest">Сначала старые</option>
              <option value="title">По названию</option>
            </select>
            <select
              aria-label="Проект"
              value={project}
              onChange={(e) => setProject(e.target.value)}
            >
              <option value="">Все проекты</option>
              {view.projects.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          {hasFilter && (
            <p role="status">{`Найдено: ${view.matched} из ${view.total}`}</p>
          )}

          {view.roots.length === 0 ? (
            <p>Ничего не найдено</p>
          ) : (
            <SubagentTree
              list={list}
              nodes={view.roots}
              forceExpanded={view.expandIds}
              selectedId={selectedId}
              onSelect={handleSelect}
              stepCounts={stepCounts}
            />
          )}
        </>
      )}

      {list !== null && list.problems.length > 0 && (
        <details>
          <summary>Проблем при сканировании: {list.problems.length}</summary>
          <ul>
            {list.problems.map((p, idx) => (
              <li key={idx}>
                {p.path}: {p.message}
              </li>
            ))}
          </ul>
        </details>
      )}
    </aside>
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
  const [infoOpen, setInfoOpen] = useState<boolean>(true);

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
          onToggleInfo={() => setInfoOpen((open) => !open)}
        />
      )}
    </section>
  );
}
```

## Приложение Е. `src/components/inspector/StepInspector.tsx`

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
            >
              <Icon name={INSPECTOR_TAB_ICONS[t.id]} />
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

## Приложение Ж. `src/components/stream/StepRow.tsx`

Файл целиком.

```tsx
import React from 'react';
import type { DecodedStep, StepType } from '../../types/domain';
import { Icon, type IconName } from '../shell/Icon';
import {
  SUMMARY_MAX,
  stepProblem,
  stepTypeShort,
  summaryOf,
  type CallIndex,
  type StepProblem,
} from './stepSummary';

export const ROW_HEIGHT = 28;
export const ROW_GAP = 2;
export const ROW_STRIDE = ROW_HEIGHT + ROW_GAP;
export { SUMMARY_MAX, summaryOf };

export function stepTypeIcon(t: StepType): IconName {
  if (t === 'UserPrompt') return 'account';
  if (t === 'ModelTurn') return 'sparkle';
  if (t === 'ToolResult') return 'output';
  if (t === 'IncomingMessage') return 'mail';
  return 'question';
}

export const PROBLEM_ICONS: Record<StepProblem['kind'], IconName> = {
  error: 'error',
  cancelled: 'circle-slash',
};

export interface StepRowProps {
  step: DecodedStep;
  selected?: boolean;
  onSelect: (idx: number) => void;
  calls?: CallIndex;
}

export function StepRow({
  step,
  selected = false,
  onSelect,
  calls,
}: StepRowProps): React.JSX.Element {
  const summary = summaryOf(step, calls);
  const problem = stepProblem(step);

  return (
    <article
      className={selected ? 'step-row step-row--selected' : 'step-row'}
      aria-label={`Шаг ${step.idx}`}
      {...(selected ? { 'aria-current': 'true' as const } : {})}
      tabIndex={0}
      title={summary || undefined}
      style={{
        height: ROW_HEIGHT,
        boxSizing: 'border-box',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        whiteSpace: 'nowrap',
      }}
      onClick={() => onSelect(step.idx)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(step.idx);
        }
      }}
    >
      <span className="step-row__idx">{step.idx}</span>
      <span className="step-row__type">
        <Icon name={stepTypeIcon(step.step_type)} />
        {stepTypeShort(step.step_type)}
      </span>
      <span className="step-row__summary">{summary}</span>
      {problem && (
        <span className={`step-row__problem step-row__problem--${problem.kind}`}>
          <Icon name={PROBLEM_ICONS[problem.kind]} />
          {problem.text}
        </span>
      )}
    </article>
  );
}
```

## Приложение З. `src/components/audit/AuditPanel.tsx`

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

## Приложение И. `src/components/subagents/SubagentsPanel.tsx`

Файл целиком.

```tsx
import React, { useMemo } from 'react';
import { useSessionStore } from '../../store/useSessionStore';
import { Icon } from '../shell/Icon';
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
                    <span className="audit-row">{claim}</span>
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

## Приложение К. `docs/THIRD_PARTY_NOTICES.md`

Файл целиком.

```markdown
# Сторонние материалы

## Codicons

Значки окна — Codicons из пакета npm `@vscode/codicons` версии 0.0.46-24.

- Автор: Microsoft Corporation, https://github.com/microsoft/vscode-codicons
- Лицензия значков: Creative Commons Attribution 4.0 International (CC BY 4.0),
  https://creativecommons.org/licenses/by/4.0/
- Значки не изменялись; используются шрифт `dist/codicon.ttf` и стили `dist/codicon.css` пакета.
- Лицензия не даёт прав на товарные знаки Microsoft.
```
