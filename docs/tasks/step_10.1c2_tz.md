# ТЗ: шаг 10.1-C2 — переходы между сессиями, прокрутка ленты, посредник

Часть 10.1-C1 (`711fb49`) закрыта: вкладка «Сабы» показывает сводку по оркестратору и его сабам, клик по шагу оркестратора выбирает шаг (его показывает инспектор). План — `docs/tasks/step_10.1_plan.md` (п. 3.2, 3.3). Эта часть добавляет:
- переход из вкладки «Сабы» в сессию саба: сразу на нужном шаге саба (строки отчётов, сигналов, упавших команд, прогонов тестов, коммитов) или с начала (кнопка у карточки);
- ссылку «Родительская сессия» в шапке сессии: открывает родителя сразу во вкладке «Сабы»;
- прокрутку ленты к выбранному шагу (ленту с сотнями шагов сейчас приходится листать вручную);
- строку «Посредник: своих сабов N» в карточке саба, который сам запускал сабов.

После этой части — живая проверка всего экрана.

Замер на 41 оркестраторе архива (175 сабов, базы есть у 172): ссылок на шаги саба 396 у 171 саба (отчёты 182, упавшие команды 85, прогоны тестов 82, сигналы 45, коммиты 2), все номера шагов есть в базах сабов; у сабов без базы ссылок нет. Посредников 4 (по одному своему сабу). У 170 сабов родитель — сам оркестратор, у 2 (ветка btw `f0026ef5`) — исходная сессия ветки.

Режим: правки `src/analysis/orchestratorReview.ts`, `src/store/useSessionStore.ts`, `src/components/stream/StepStream.tsx`, `src/components/session/SessionPane.tsx`, `src/components/subagents/subagentsView.ts`, `src/components/subagents/SubagentsPanel.tsx`, `src/App.css`. Остальное (`src/components/subagents/useOrchestratorReview.ts`, `src/services/*`, `src-tauri/*`, `scripts/*`, `docs/VERIFIER_GUIDE.md`) не менять.

Файлы верификатора, уже лежащие в проекте (не закоммичены; коммитит tester первым коммитом, `Role: tester`, до своих тестов):
- `src/components/subagents/subagents101c.extra.test.tsx` — доп. тест к 10.1-C1: поздняя ошибка ранней загрузки не меняет `state` (ТЗ 10.1-C1 п.3.5);
- `tests/fixtures/orchestrator101_real.json` — в `cases[].expect.subs[]` добавлено поле `delegate_count` (п.1) последним полем саба; остальное `expect` и `sessions` не изменились. На заготовке старые тесты, сравнивающие сводку с `expect`, красные — это ожидаемо: 13 тестов (`src/analysis/orchestrator101.test.ts` — 6, `src/services/orchestratorReviewLoader.test.ts` — 6, `src/components/subagents/subagents101c.test.tsx` — 1, T7.16.1); после builder они зелёные.

## 0. Заготовка (orchestrator, в коммите вместе с этим ТЗ)

Чтобы тесты tester компилировались, orchestrator вносит в три файла правки с маркером `CONTRACT-STUB` — дословно, как ниже. Больше в коде ничего не менять: окно работает как раньше.

0.1. `src/analysis/orchestratorReview.ts` — в `interface ReviewSub` последним полем (после `orchestrator_read_files`):
```ts
  /** Число своих сабов у саба (посредник, если > 0); null, если база саба не загружена. */
  delegate_count: number | null;
```
и в объекте, который возвращает `parent.subagents.subagents.map(...)` в `buildOrchestratorReview`, последним полем (после `orchestrator_read_files: orchestratorReadFiles,`):
```ts
      // CONTRACT-STUB: 10.1-C2 — builder заменяет (ТЗ п.1)
      delegate_count: null,
```

0.2. `src/store/useSessionStore.ts`:
- сразу после `interface OpenedFile`:
```ts
/** Вкладка сессии в средней панели. */
export type SessionView = 'stream' | 'audit' | 'files' | 'subagents';

/** Куда открыть связанную сессию: шаг (или null) и вкладка. */
export interface SessionTarget {
  stepIdx: number | null;
  view: SessionView;
}
```
- в `interface SessionState` после `selectedStepIdx: number | null;` — `openView: SessionView;`, после `openDbFile: (path: string) => Promise<void>;` — `openLinkedSession: (id: string, target: SessionTarget) => Promise<void>;`;
- сразу после функции `toStoreError`:
```ts
/** Путь к базе сессии id в той же папке, что и база path (как Path::parent().join в Rust). */
export function siblingDbPath(path: string, id: string): string {
  // CONTRACT-STUB: 10.1-C2 — builder реализует (ТЗ п.2.2)
  throw new Error(`CONTRACT-STUB: siblingDbPath(${path}, ${id})`);
}
```
- в начальном состоянии после `selectedStepIdx: null,` — `openView: 'stream',`;
- перед `selectStep: (idx: number | null) => {`:
```ts
  openLinkedSession: async (id: string, target: SessionTarget) => {
    // CONTRACT-STUB: 10.1-C2 — builder реализует (ТЗ п.2.3); заготовка ничего не делает
    void id;
    void target;
  },

```

0.3. `src/components/subagents/subagentsView.ts`:
- в `interface SubCardView` последними полями (после `actions: ReviewRow[];`):
```ts
  /** База саба загружена: можно открыть его сессию. */
  openable: boolean;
  /** Ключ строки карточки → шаг саба для перехода в его сессию. */
  subSteps: Record<string, number>;
```
- перед функцией `buildSubCardView`:
```ts
/** Шаги саба у строк карточки: отчёты, сигналы, упавшие команды, прогоны тестов, коммиты (только с номером шага). */
export function subStepLinks(sub: ReviewSub): Record<string, number> {
  // CONTRACT-STUB: 10.1-C2 — builder реализует (ТЗ п.5.1)
  void sub;
  return {};
}

```
- в объекте, который возвращает `buildSubCardView`, последними полями (после `actions,`):
```ts
    // CONTRACT-STUB: 10.1-C2 — builder заменяет (ТЗ п.5.2)
    openable: false,
    subSteps: {},
```

## 1. `orchestratorReview.ts` — `delegate_count`

У саба с загруженной базой (`children` → `{ status: 'ok', … }`) `delegate_count` = `subagents.subagents.length` его загруженной сессии (число связей, без удаления повторов). У сабов `not_found` и `error` — `null`. Поле последнее в объекте саба (фикстура сравнивается и через `JSON.stringify`). Больше в сводке ничего не меняется.

## 2. `useSessionStore.ts`

2.1. Типы `SessionView`, `SessionTarget`, поле `openView` (начальное `'stream'`) — как в заготовке. `openView` — вкладка, с которой откроется следующая загруженная сессия (п.4.1).

2.2. `siblingDbPath(path, id)` — путь `<папка path>` + `id` + `.db`: папка — всё до последнего разделителя `/` или `\` включительно (какой из двух встретился позже); разделителя нет → `${id}.db`. Примеры: `F:\AI\b\orch.db` + `s` → `F:\AI\b\s.db`; `C:/x/y/orch.db` → `C:/x/y/s.db`; `C:/x\y/orch.db` → `C:/x\y/s.db`; `orch.db` → `s.db`. Так ищет базы сабов рядом с файлом Rust (`open_session_db`, `load_subagent_sessions`).

2.3. `openLinkedSession(id, target)` — открыть связанную сессию (саба или родителя) сразу на шаге и вкладке:
1. Режим определяется по состоянию до вызова: если `openedFile !== null`, `details !== null` и `openedFile.cascadeId === details.cascade_id` — режим файла: `path = siblingDbPath(openedFile.path, id)`; иначе — режим списка.
2. Сразу (до ожидания ответа) один `set`: `requestEpoch` + 1, `selectedId: id`, `openedFile: null`, `details: null`, `detailsStatus: 'loading'`, `detailsError: null`, `selectedStepIdx: null`, `openView: 'stream'`.
3. Загрузка: режим файла → `openSessionDb(path)`; режим списка → `loadSessionDetails(id)` (ровно один аргумент).
4. Если за время ожидания `requestEpoch` изменился (другой переход, `selectSession`, `openDbFile`, `clearSelection`, `reset`) — ответ игнорируется: и успех, и ошибка.
5. `cascade_id` ответа ≠ `id` → `details: null`, `detailsStatus: 'error'`, `detailsError: { message: 'session response mismatch: requested ${id}, got ${cascade_id}', code: 'response_mismatch' }` (как в `selectSession`).
6. Успех → один `set`: `openedFile` = `{ path, cascadeId: id }` в режиме файла, `null` в режиме списка; `details`; `detailsStatus: 'success'`; `detailsError: null`; `selectedStepIdx` = `target.stepIdx`, если он не `null` и в `details.steps` есть шаг с таким `idx`, иначе `null`; `openView: target.view`.
7. Ошибка → `details: null`, `detailsStatus: 'error'`, `detailsError` — как в `selectSession` (`IpcCommandError` → `{ message, code }`, `Error` → `{ message, code: null }`, иначе `{ message: String(err), code: null }`).

2.4. `selectSession`, `openDbFile` (в `set` загрузки), `clearSelection`, `reset` ставят `openView: 'stream'`: обычное открытие сессии всегда начинается с ленты.

## 3. `StepStream.tsx` — прокрутка к выбранному шагу

После каждого изменения `selectedStepIdx` и при монтировании ленты, если шаг уже выбран: найти позицию шага с `idx === selectedStepIdx` в `steps` (`findIndex`); если она есть — `virtualizer.scrollToIndex(позиция, { align: 'auto' })`. `align: 'auto'`: карточка видна целиком — прокрутки нет; шаг ниже видимой части — он у нижнего края; выше — у верхнего. `selectedStepIdx === null` или такого шага нет — ничего. Больше в ленте ничего не меняется (клик по карточке по-прежнему выбирает шаг; если карточка видна не целиком — лента докрутит её).

## 4. `SessionPane.tsx`

4.1. Начальная вкладка `SessionContent` (вместо постоянной `'stream'`): `useSessionStore.getState().openView` в момент монтирования; но если это `'subagents'`, а кнопки «Сабы» у сессии нет (условие из 10.1-C1 п.5.1) — `'stream'`. Тип состояния вкладки — `SessionView`.

4.2. «Родительская сессия» в `<dd>`:
- `parent_cascade_id === null` → текст `нет` (как сейчас);
- `parent_missing === true` → текст `{parent_cascade_id} (не найдена)` (как сейчас), без кнопки;
- иначе — `<button type="button" className="session-jump" title="Открыть родительскую сессию">{parent_cascade_id}</button>`; клик → `useSessionStore.getState().openLinkedSession(parent_cascade_id, { stepIdx: null, view: 'subagents' })`.
Текст `<dd>` во всех трёх случаях не меняется (старые тесты сравнивают его).

4.3. Больше в `SessionPane.tsx` ничего не менять (п.5.3 ТЗ 10.1-C1: клик по шагу оркестратора во вкладке «Сабы» по-прежнему только выбирает шаг).

## 5. `subagentsView.ts`

5.1. `subStepLinks(sub)` → объект «ключ строки карточки → шаг саба»:
- `sub.check === null` (ошибка чтения базы) → `{}`;
- `report-{i}` → `check.reports[i].child_step_idx`, если не `null`;
- `signal-{i}` → `check.signals[i].child_step_idx`, если не `null`;
- если `check.facts !== null`: `failed-{i}` → `facts.failed_commands[i].child_step_idx`, `tests-{i}` → `facts.test_runs[i].child_step_idx`, `commit-{i}` → `facts.commits[i].child_step_idx`.
Ключи совпадают с ключами строк карточки из 10.1-C1 (заголовок отчёта `report-{i}`, строки «Что нашёл AOI» `signal-{i}`, `failed-{i}`, `tests-{i}`, `commit-{i}`). У саба без базы (`not_found`) шагов саба нет — ссылок нет сами собой. Порядок ключей: отчёты, сигналы, упавшие команды, прогоны, коммиты.

5.2. В карточке: `openable` = `sub.state === 'loaded'`; `subSteps` = `subStepLinks(sub)`.

5.3. Строка посредника в `info`: если `sub.delegate_count !== null && sub.delegate_count > 0` — после строки `termination` и перед строкой `kill` (если она есть): `{ key: 'delegates', text: 'Посредник: своих сабов ${delegate_count}', stepIdx: null, long: null }`. Иначе строки нет.

5.4. Больше в тексте и порядке строк ничего не меняется.

## 6. `SubagentsPanel.tsx`

Пропсы панели не меняются. Переход — через стор: `useSessionStore.getState().openLinkedSession(id саба, { stepIdx, view: 'stream' })` (промис не ждать).

6.1. Карточка: если `card.openable` — сразу после `<summary>` (до `<h4>Саб</h4>`) кнопка `<button type="button" className="session-jump">Открыть сессию саба</button>`; клик → переход с `stepIdx: null`. Иначе кнопки нет.

6.2. Строки заголовков отчётов (`report.heading`) и строки `card.aoi`: если ключ строки есть в `card.subSteps` — в том же `<li>`, сразу после кнопки / `<span>` строки (и до `<details>` с `long`, если он есть) — `<button type="button" className="session-jump">Открыть шаг саба {N}</button>`, где `N` — `card.subSteps[ключ]`; клик → переход с `stepIdx: N`. В строках `info`, `actions`, общих действиях и предупреждениях связывания таких кнопок нет.

6.3. Остальное — как в 10.1-C1.

## 7. `App.css`

Добавить в конец файла дословно:
```css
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
```

## 8. Тесты (tester)

Файл `src/components/subagents/subagents101c2.test.tsx`. Первая строка — `// @vitest-environment jsdom`, затем `import '../../../tests/_guard.mjs';`. Данные — реальная фикстура `tests/fixtures/orchestrator101_real.json` (не менять): `cases[i].expect` — сводка случая, `sessions` — шаги и связи всех сессий. Родитель саба в фикстуре — `parent` того случая, в `sessions` которого он есть. Изменённые копии реальных данных и синтетика — с пометкой `SYNTHETIC-FIXTURE: <причина>, спецификация: <пункт ТЗ>`. IPC — через `vi.mock('../../services/ipcClient', …)` (`loadSubagentSessions`, `loadSessionDetails`, `openSessionDb`; остальное — настоящее). `AuditPanel` и `FilesPanel` в тестах `SessionPane` можно заменить заглушками; `StepStream` в тестах прокрутки — настоящий.

Вёрстки в jsdom нет. Для ленты: `mockLayout()` из `tests/_stream_helpers.ts` (окно 600; шаг карточки — `ROW_STRIDE` из `StepRow.tsx`, сейчас 30), плюс подменить `scrollHeight` у ленты (`role="list"`) большим числом (без него виртуализатор считает, что прокручивать некуда) и `HTMLElement.prototype.scrollTo` функцией, которая ставит `scrollTop = top` и вызывает `fireEvent.scroll`; после теста всё вернуть.

Обязательные проверки (тексты — точным сравнением):
8.1. `delegate_count`: у сабов `16d2fec1` — 1, у прочих сабов фикстуры — 0 (= число связей их сессий); `not_found` и `error` (`buildOrchestratorReview` с подменённой загрузкой) → `null`; дубль связи в загруженной сессии саба → 2.
8.2. `siblingDbPath` — все примеры п.2.2 и путь с `\` в начале.
8.3. `openLinkedSession` (стор без React): режим списка — состояние сразу после вызова (все поля п.2.3.2, в том числе сброс `selectedStepIdx` и `openedFile`), вызов `loadSessionDetails` ровно с `[id]`, после ответа — все поля п.2.3.6; `stepIdx` `null`, есть в сессии (в том числе `0`), нет в сессии; `view` `'subagents'` и `'audit'`; при `view: 'subagents'` во время загрузки и после ошибки `openView` = `'stream'`; режим файла — `openSessionDb` с путём соседнего файла, `loadSessionDetails` не вызван, новый `openedFile`; файл другой сессии и `details === null` → режим списка; ответ о другой сессии в обоих режимах → `response_mismatch` с текстом; `IpcCommandError` с кодом и `Error` без кода; поздний ответ раннего перехода (успех и ошибка) и ответ после `selectSession` не меняют стор.
8.4. `openView`: после перехода с `view: 'subagents'` (проверить, что стало `'subagents'`) каждое из `selectSession`, `openDbFile`, `clearSelection`, `reset` ставит `'stream'`.
8.5. Прокрутка ленты (5000 шагов `makeSteps`): выбор шага ниже видимой части → карточка шага в DOM и `scrollTop` = `(позиция + 1) × ROW_STRIDE − 600`; выбор шага выше → `scrollTop` = `позиция × ROW_STRIDE`; шаг уже выбран при монтировании → лента сразу у него; видимый целиком шаг (например, 5) → `scrollTop` не меняется; `null` и `idx`, которого нет, → не меняется; `idx` не равен позиции (`idx = 2 × позиция`) → прокрутка по позиции; первый шаг (позиция 0) после прокрутки вниз → `scrollTop` 0.
8.6. `SessionPane`: начальная вкладка по `openView` — `'subagents'` при кнопке «Сабы» (вкладка выбрана, загрузка сабов началась), `'subagents'` без неё → «Лента», `'audit'` → «Аудит», `'files'` → «Файлы»; «Родительская сессия» — три случая п.4.2 (кнопка: текст, `className`, `title`; в первых двух кнопки нет; текст `<dd>`); клик по кнопке родителя в режиме списка → `loadSessionDetails` с id родителя, родитель открыт, выбрана «Сабы», сабы загружаются заново.
8.7. Вид: `subSteps` и `openable` всех карточек `99115745` и обеих карточек `fbb4319e` целиком; шаг `null` у отчёта и сигнала не попадает, коммиты попадают (копия сводки, `SYNTHETIC-FIXTURE`); у каждого ключа `subSteps` есть строка с таким ключом; `not_found` и `error` → `{}` и `openable` `false`; строка «Посредник» у `16d2fec1` (место и текст), число 3 и место перед `kill`, `0` и `null` — строки нет.
8.8. Панель: «Открыть сессию саба» — сразу после `<summary>`, только при `openable`; кнопки «Открыть шаг саба N» у первой карточки `fbb4319e` — все по порядку, сразу после своей строки; у сабов `not_found` и `error` кнопок перехода нет; в общих действиях, `info` и `actions` их нет; клики (кнопка карточки, строка отчёта, строка сигнала, строка упавшей команды) → `openLinkedSession` с id саба и `{ stepIdx, view: 'stream' }` (подмена через `useSessionStore.setState({ openLinkedSession: vi.fn(…) })`).
8.9. Сквозной переход (`SessionPane`, настоящий `StepStream`): `fbb4319e` в режиме списка → «Сабы» → «Открыть шаг саба 35» у первого саба → открыта сессия саба (`Сессия 4cf8d191`), выбрана «Лента», `selectedStepIdx` 35, карточка `Шаг 35` в DOM; кнопка родителя → оркестратор, выбрана «Сабы», сводка `Сабов 2 · …` загружена заново. То же в режиме файла (`openedFile` оркестратора с путём `F:\…\<id>.db`): `openSessionDb` с путями соседних файлов, `loadSessionDetails` не вызывается, сабы оркестратора после возврата загружаются с `{ nearDb: <путь оркестратора> }`.
8.10. `App.css`: правило `.session-jump` п.7 — все свойства.

Красный прогон — на заготовке (после коммита tester). На заготовке зелёными могут остаться только проверки, где ожидаемое совпадает с заготовкой (нет строки «Посредник» при `0` и `null`, нет кнопок у `not_found` / `error` и в общих строках, `subSteps` `{}` у `not_found` / `error`, текст `<dd>` у «нет» и «не найдена»).

## 9. Builder

9.1. Тела заготовки (маркеры `CONTRACT-STUB` убрать) и правки п.1–7.

9.2. Мутации — как обычно, по каждому изменённому файлу (все 7, включая `App.css`).

9.3. Замеры интерфейса — PROJECT_RULES §7 п.8 (Chrome через Playwright, светлая и тёмная тема, окно 1280 и 320 по ширине), подмена `window.__TAURI_INTERNALS__` — как в ТЗ 10.1-C1 п.8.3, но оркестратор — `fbb4319e-…` (полный id из фикстуры), и ещё: `open_session_db` отвечает по имени файла в `args.path` (id до `.db`) — сессию из `sessions` с `parent_cascade_id` = `parent` её случая (у оркестратора `null`), `parent_missing: false`. В окне: «Открыть файл .db» → (на 320 свернуть обе боковые панели) → «Сабы» → дождаться `Сабов 2 · …` → раскрыть все `details` → замерить, что ни один элемент внутри панели (в том числе кнопки `.session-jump`) не выходит за её правый край → у первой карточки «Открыть шаг саба 35» → дождаться `Сессия 4cf8d191` → замерить: выбрана «Лента», карточка `Шаг 35` есть и целиком внутри видимой части ленты (`getBoundingClientRect` карточки внутри прямоугольника ленты), `scrollTop` ленты > 0 → кнопка родителя в шапке → дождаться `Сабов 2 · …` и выбранной «Сабы». Ошибок страницы нет. Числа — в отчёте. Скрипт замеров — во временной папке сессии, не в репозитории.

## 10. Что не делаем в 10.1-C2

- Ссылки на шаги саба у заявлений (`claims`), записанных / прочитанных файлов и команд — строки остаются текстом.
- Выбор шага запуска саба у оркестратора при возврате к родителю; сохранение загруженной вкладки «Сабы» при уходе в сессию саба (при возврате сабы загружаются заново).
- Метку «нужно посмотреть» в списке сессий, оценку «принял вопреки AOI», сравнение со старым ответом AOI из `output.txt` (план п.6). Общий дизайн окна — шаг 8.x.
