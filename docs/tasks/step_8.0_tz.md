# ТЗ: шаг 8.0 — демо-стенд: окно AOI в обычном браузере

Шаг 10.1 (`c48bf43`) закрыт. Дальше — дизайн окна (8.x). Дизайн удобнее делать и проверять в обычном браузере: агент и верификатор видят одно и то же, нужны только скриншоты и замеры, Rust не нужен. Интерфейс окна — уже веб-страница (React в WebView2); в браузере не хватает только ответов Rust. Их подставляет официальный инструмент Tauri — `mockIPC` из `@tauri-apps/api/mocks`. Этот шаг делает **демо-стенд**: отдельная страница `src/demo/index.html` запускает то же окно (`src/main.tsx` → `App`) с записанными ответами настоящей программы.

Почему так:
- код окна не меняется; что сделаем в 8.x на стенде, то и будет в программе;
- в сборку программы стенд не входит: `vite build` берёт только `index.html` в корне;
- данные настоящие: ответы Rust (`c48bf43`) на 12 реальных сессиях записал верификатор через настоящее окно; содержимое прочитанных агентами файлов правил и навыков скрыто.

Режим: новые файлы `src/demo/demoBackend.ts`, `src/demo/demoMain.ts` (заготовки — п.0), `src/demo/index.html`; в `package.json` — скрипт `demo`; в `README.md` — раздел о стенде. Больше ничего не менять: `src/main.tsx`, `src/App.tsx`, `src/services/*`, `src/store/*`, `index.html`, `vite.config.ts`, `tsconfig.json`, `src-tauri/*`, `scripts/*`, `docs/VERIFIER_GUIDE.md` — без правок. Новых зависимостей нет (`@tauri-apps/api` уже есть, версия 2.12.4).

Файлы верификатора, уже лежащие в проекте (не закоммичены; коммитит tester первым коммитом, `Role: tester`, до своих тестов):
- `tests/fixtures/demo/aoi_demo.json` — данные стенда (п.1), SHA-256 `80A8CD6637D214C6146B3A3A01FB1364F4E2B4C1AE6946D3A7AFF90321FFA451`;
- `tests/fixtures/demo/snapshot_golden.json` — 70 контрольных снимков вкладки «Файлы» из той же записи настоящего Rust (п.8), SHA-256 `580E5A13366ADB7F94AA5033D9D9922EEBE0AF65CF6C670CB5D83E95FFB0E9B6`.

Сессии в данных (полные id — в файле):

| Сессия | Что показывает |
|---|---|
| `99115745` «Orchestrator AOI Bench Test Execution» | оркестратор, 4 саба `aa276cad`, `1113c47e`, `2e63b300`, `91d11989` (S1–S4), во вкладке «Сабы» «нужно посмотреть 3»; его открывает «Открыть файл .db» |
| `16d2fec1` «AOI Benchmark Test Orchestration» | оркестратор с двумя посредниками `a8eb3a39`, `a782b9e9`, у каждого свой саб (`ba65fa89`, `8a46eebf`) |
| `75424907` «Implementation of Step 9.53» | сборщик: 93 шага, новые инструменты `read_file`/`edit_file`, прогоны с кодами, телеметрия; «Файлы» — 3 файла `Partial` |
| `7363ff4a` «Comprehensive System Capabilities Test» | 103 шага, много разных инструментов, правки файлов с полным содержимым (сравнение версий во «Файлах»); 5 сабов без баз (`not_found`) |

## 0. Заготовка (orchestrator, в коммите вместе с этим ТЗ)

Orchestrator создаёт два файла дословно (LF, в конце перевод строки). Больше в коде ничего не менять.

0.1. `src/demo/demoBackend.ts`, SHA-256 `D649620D12644744C83034805BC5927FD5A59687DEA39D30BAF03EA25F8CF91D`:
```ts
// CONTRACT-STUB: шаг 8.0 — заготовка, реализует builder по docs/tasks/step_8.0_tz.md.
// Демо-стенд AOI (шаг 8.0): ответы команд Rust по записанным данным (tests/fixtures/demo/aoi_demo.json).
// Подключается только в src/demo/demoMain.ts через mockIPC из @tauri-apps/api/mocks; в сборку программы не входит.
import type { SessionDetails, SessionList } from '../types/sessions';
import type { FileSnapshot, GateSummary } from '../types/timetravel';

export const DEMO_FORMAT = 'aoi-demo/1';

/** Точка изменения снимка «Файлы»: с шага from_idx файлы = предыдущие − removed + set, проверки = gates. */
export interface DemoSnapshotPoint {
  from_idx: number;
  gates: GateSummary;
  set: Record<string, FileSnapshot>;
  removed: string[];
}

export interface DemoSnapshots {
  step_count: number;
  first_idx: number;
  last_idx: number;
  points: DemoSnapshotPoint[];
}

export interface DemoRedactedStep {
  session: string;
  step_idx: number;
  path: string;
}

export interface DemoData {
  format: string;
  recorded: { date: string; app: string; note: string };
  dir: string;
  dialog_id: string;
  redaction: { marker: string; steps: DemoRedactedStep[] };
  list: SessionList;
  sessions: Record<string, SessionDetails>;
  snapshots: Record<string, DemoSnapshots>;
}

/** Ошибка команды в том виде, в каком её отдаёт Rust (IpcError). */
export interface DemoCommandError {
  code: string;
  message: string;
}

export type DemoHandler = (cmd: string, payload?: unknown) => unknown;

/** Проверяет записанные данные и приводит их к DemoData; при ошибке — Error с текстом «демо: …». */
export function parseDemoData(raw: unknown): DemoData {
  void raw;
  throw new Error('CONTRACT-STUB: parseDemoData не реализован (шаг 8.0)');
}

/** Обработчик команд для mockIPC. Помнит загруженную сессию, как кэш Rust (одна сессия). */
export function createDemoBackend(raw: unknown): DemoHandler {
  void raw;
  throw new Error('CONTRACT-STUB: createDemoBackend не реализован (шаг 8.0)');
}
```

0.2. `src/demo/demoMain.ts`, SHA-256 `C48D7F36820A7227720AC1E1FD93FED6046389DC659F535BDB25829FDF1AF16A`:
```ts
// CONTRACT-STUB: шаг 8.0 — заготовка, реализует builder по docs/tasks/step_8.0_tz.md.
// Демо-стенд AOI: окно в обычном браузере на записанных сессиях (mockIPC + tests/fixtures/demo/aoi_demo.json).
export {};
```

## 1. Данные (`tests/fixtures/demo/aoi_demo.json`, не менять)

Объект `DemoData` (п.0.1):
- `format` — `"aoi-demo/1"`; `recorded` — дата, версия, пояснение;
- `dir` — папка стенда `C:\AOI-demo\conversations` (её нет на диске: это имя, под которым стенд «держит» базы);
- `dialog_id` — сессия, которую отдаёт диалог выбора файла (`99115745-…`);
- `redaction.marker` — `[Демо AOI: содержимое файла правил или навыка скрыто]`; `redaction.steps` — 17 шагов (`session`, `step_idx`, `path`), где `tool_result.text` чтения (`read_file` по `Path`, `view_file` по `AbsolutePath`) файла правил или навыка заменён пометкой. Файл правил или навыка — путь, подходящий под
  `/([/\\]\.agents[/\\](rules|skills|workflows)[/\\]|[/\\](AGENTS|GEMINI|CLAUDE|PROJECT_RULES)\.md$|[/\\]\.gemini[/\\]config[/\\])/i`;
  в снимках «Файлы» таких файлов нет (Rust на пометке не распознаёт полное чтение — файла в снимке и не было бы; других операций с этими файлами в сессиях нет);
- `list` — ответ `list_antigravity_sessions` (12 сессий, корни: `16d2fec1`, `7363ff4a`, `75424907`, `99115745`);
- `sessions` — ответ `open_session_db` по каждой сессии (он же ответ `load_session_details` — при записи совпали байт в байт);
- `snapshots` — ответы `get_timetravel_snapshot` для **каждого** шага каждой сессии, сжатые в точки изменения: `step_count`, `first_idx`, `last_idx` и `points` по возрастанию `from_idx` (первая точка — `from_idx = first_idx`, `removed` пусто). Снимок шага `k` = применить по порядку все точки с `from_idx ≤ k`: убрать файлы `removed`, затем добавить/заменить файлы `set`; `gates` — из последней применённой точки. При записи восстановление совпало с ответом Rust на каждом шаге.

## 2. `parseDemoData(raw)`

Проверяет и возвращает данные как `DemoData` (сами данные не копирует и не меняет). Ошибки — `Error`, текст начинается с `демо: `:
- `raw` не объект (`null`, массив, строка…) — `демо: данные не объект`;
- `format` ≠ `DEMO_FORMAT` — `демо: неизвестный формат данных <format>`;
- `dir` не строка или пустая строка — `демо: нет папки dir`;
- `sessions` не объект — `демо: нет sessions`; `snapshots` не объект — `демо: нет snapshots`; `list` не объект — `демо: нет list`;
- `dialog_id` не строка или нет **своего** свойства с таким именем в `sessions` — `демо: dialog_id не из sessions`;
- у какой-то сессии нет своего свойства в `snapshots` — `демо: нет снимков сессии <id>`.
«Объект» здесь — не `null`, `typeof 'object'`, не массив.

## 3. `createDemoBackend(raw)` — обработчик команд

`createDemoBackend(raw)` вызывает `parseDemoData(raw)` (ошибки — как есть) и возвращает функцию `(cmd, payload?) => unknown` для `mockIPC`. `payload` — аргументы команды (как у `invoke`); если это не объект (или его нет) — считать `{}`.

Ошибка команды — **бросить простой объект** `{ code, message }` (не `Error`): так его отдаёт Rust, и `normalizeIpcError` в `ipcClient.ts` превращает его в `IpcCommandError(message, code)`. Тексты ниже — ответы настоящего Rust из той же записи; `<…>` — подстановки.

Состояние: `loadedId` (сначала `null`) — какая сессия «загружена», как кэш одной сессии в Rust (`LoadedSessionCache`). Меняют его только успешные `load_session_details` и `open_session_db`; ошибки и прочие команды его не трогают.

Сессия «есть», только если в `sessions` есть **своё** свойство с таким id (`constructor`, `__proto__` и т. п. — нет).

`roots` (папки сессий): стенд их не поддерживает. Если `payload.roots` не `undefined` и не `null` — ошибка `{ code: 'demo_roots', message: 'демо: свои папки сессий не поддерживаются' }` (окно в обоих режимах передаёт `null`).

3.1. `list_antigravity_sessions` — проверка `roots`; ответ — `data.list`.

3.2. `load_session_details` (`sessionId`, `roots`) — проверка `roots`; сессия есть → `loadedId = sessionId`, ответ — `data.sessions[sessionId]`; нет → `{ code: 'session_not_found', message: 'session not found: <sessionId>' }`.

3.3. `open_session_db` (`path`) — сессия по точному пути: `path` = `<dir>\<id>.db` (ровно `dir`, обратная косая черта, id, `.db`), и сессия `id` есть → `loadedId = id`, ответ — `data.sessions[id]`. Иначе (другая папка или диск, подпапка, `/` вместо `\`, нет `.db`, другое окончание, нет такой сессии) → `{ code: 'file_not_found', message: 'database file not found: <path>' }`.

3.4. `load_subagent_sessions` (`ids`, `roots`, `nearDb`) — ответ: массив по одному элементу на каждый id, в том же порядке:
- `nearDb` — строка, у которой после `trim()` что-то осталось → режим «соседний файл»: `roots` не проверяется (как в Rust); папка `nearDb` = всё до последнего `\` или `/`; если её нет или она ≠ `dir` — все допустимые id → `not_found`;
- иначе (`nearDb` нет, `null`, пустая или из пробелов) → режим «папки»: проверка `roots`, затем по id;
- id допустим: длина 1–100, только латинские буквы, цифры, `-`, `_`. Недопустимый → `{ id, status: 'error', session: null, error: { code: 'invalid_id', message: 'invalid session id: <id>' } }` (в обоих режимах, в том числе в чужой папке);
- сессия есть (и папка подходит) → `{ id, status: 'ok', session: { cascade_id: id, steps, subagents }, error: null }` — ключи `session` ровно эти три и в этом порядке; `steps` — шаги сессии; `subagents` — её `subagents`, но у **каждой** связи `child: null` (Rust в этой команде сводки сабов второго уровня не строит; при записи совпало у всех 8 сабов). Данные стенда не меняются (у самой сессии `child` остаётся);
- иначе → `{ id, status: 'not_found', session: null, error: null }`.
`loadedId` не меняется.

3.5. `get_timetravel_snapshot` (`cascadeId`, `stepIdx`):
- `loadedId === null` → `{ code: 'session_not_loaded', message: "no session is currently loaded in cache (requested '<cascadeId>')" }`;
- `loadedId ≠ cascadeId` → `{ code: 'session_not_loaded', message: "cached session is '<loadedId>', requested '<cascadeId>'" }`;
- `stepIdx` не целое число или вне `[first_idx, last_idx]` → `{ code: 'out_of_range', message: 'step_idx <String(stepIdx)> is out of range [<first_idx>..=<last_idx>]' }`;
- иначе ответ `{ cascade_id, step_count, first_idx, last_idx, snapshot: { step_idx: stepIdx, files, gates } }` — восстановление по п.1.

3.6. Восстановление не меняет данные стенда: каждый ответ — новый объект `files`; запросы в любом порядке (вперёд, назад, тот же шаг дважды) дают одинаковый ответ на один шаг.

3.7. `plugin:dialog|open` (системный диалог выбора файла) → строка `<dir>\<dialog_id>.db`.

3.8. Любая другая команда → бросить **строку** `Command <cmd> not found` (так отвечает Tauri на неизвестную команду; записано).

## 4. `src/demo/demoMain.ts`

Точка входа страницы стенда. Порядок важен:
1. `mockIPC(createDemoBackend(<данные>))` — данные: `import demoData from '../../tests/fixtures/demo/aoi_demo.json';`, `mockIPC` — из `@tauri-apps/api/mocks`;
2. `document.title = 'AOI — демо (записанные сессии)'` (константа `DEMO_TITLE`, экспорт);
3. `await import('../main');` — запуск окна (`main.tsx` сам вызывает `renderApp()` при импорте). Статический импорт `../main` нельзя: он выполнится раньше `mockIPC`.

## 5. `src/demo/index.html`

Дословно:
```html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>AOI — демо (записанные сессии)</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="./demoMain.ts"></script>
  </body>
</html>
```
Адрес при `npm run dev`: `http://localhost:1420/src/demo/index.html`.

## 6. `package.json`

В `scripts` добавить `"demo": "vite --open /src/demo/index.html"`. Остальные скрипты не менять.

## 7. `README.md`

Короткий раздел «Демо-стенд»: зачем (окно в браузере на записанных сессиях — для дизайна и проверки вида), как открыть (`npm run demo` или `npm run dev` + адрес п.5), что в данных (4 корневые сессии, п.1; содержимое файлов правил и навыков скрыто), что стенд не входит в сборку программы и не читает настоящие базы, данные записывает верификатор (при смене формата ответов Rust — перезапись).

## 8. Тесты (tester)

Два файла: `src/demo/demo80.test.ts` (среда node) и `src/demo/demoMain80.test.tsx` (первая строка `// @vitest-environment jsdom`). В обоих — `import '../../tests/_guard.mjs';`. Данные — `tests/fixtures/demo/aoi_demo.json` и `snapshot_golden.json` (не менять; читать через `readFileSync`, в каждом тесте свежая копия, если тест её меняет). Изменённые копии и синтетика — с пометкой `SYNTHETIC-FIXTURE: <причина>, спецификация: <пункт ТЗ>`. Файлы стенда (`index.html`, `demoMain.ts`, `package.json`) читать внутри `it`, чтобы на заготовке падал тест, а не весь файл. Тексты — точным сравнением.

`demo80.test.ts`:
8.1. Данные: формат, `dir`, `dialog_id`; 12 сессий, ключи `list.sessions` = `sessions` = `snapshots`, корни — 4 из п.1; у каждой сессии `cascade_id` = ключ, `step_count` = число шагов; у снимков `step_count`, `first_idx`, `last_idx` = по шагам, точки по возрастанию, первая — `first_idx` и пустой `removed`.
8.2. Скрытие: все чтения файлов правил и навыков (регулярное выражение п.1, `read_file`/`Path`, `view_file`/`AbsolutePath`, вызов по `call_id`) — текст = пометке; список = `redaction.steps` (17); в `set` всех точек таких путей нет.
8.3. `parseDemoData` / `createDemoBackend` — каждая ошибка п.2 (текст целиком; «не объект» — для `null`, массива и строки; `dialog_id: 'constructor'`; `snapshots` массивом), возврат при верных данных.
8.4. Команды п.3.1–3.3, 3.7, 3.8: ответы (`toEqual` с данными), ошибки (объект целиком), `payload` без аргументов; `roots` = `null`, нет, массив; пути `open_session_db` — верный, другой диск с той же папкой (`D:\AOI-demo\conversations\…`), `<id>_db`, подпапка, `/`, без `.db`, нет сессии, `\.db`, `constructor.db`; `sessionId: 'constructor'`; диалог → путь → `open_session_db` этого пути = оркестратор.
8.5. `load_subagent_sessions`: смешанный список (есть / нет / недопустимый / пустой id) в порядке запроса, каждый элемент целиком; у посредника `a8eb3a39` в ответе `child: null` у всех связей, ключи `session` — ровно `cascade_id`, `steps`, `subagents`, а у самой сессии в данных `child` не `null`; длина 100 и 101, `A_b-9`, `a.b`, `constructor`, `__proto__`; `nearDb`: своя папка (= режим папки), с `/`, чужая папка (допустимые → `not_found`, недопустимые → `error`), подпапка, пробелы (= режим папки), `nearDb` + `roots` массивом → без ошибки; режим папки + `roots` массивом → `demo_roots`.
8.6. `get_timetravel_snapshot`: все 70 случаев `snapshot_golden.json` (перед каждым — `load_session_details` его сессии): шапка ответа, `snapshot.step_idx`, `gates` целиком, `files` — ключи и для каждого файла `completeness`, `deleted`, sha256 содержимого (UTF-8, `null` при `null`), длина `content`, число `partial_patches` и `conflicts`. Кэш: до загрузки, после загрузки другой сессии (оба текста), ошибки загрузки и `load_subagent_sessions` его не меняют, `open_session_db` и `load_session_details` меняют. Вне диапазона: `-1`, `last_idx + 1`, `1.5`, строка `'3'`, `null`; граничные `first_idx` и `last_idx` — ответ. Точки (`SYNTHETIC-FIXTURE`): своя таблица из 3 точек с `set` и `removed` (файл убран и потом возвращён) — снимки до, ровно на и после каждой точки, запрос назад после запроса вперёд.
8.7. Файлы стенда: `index.html` п.5 (строка `<div id="root"></div>`, `<script type="module" src="./demoMain.ts"></script>`, `lang="ru"`, заголовок); `package.json` — скрипт `demo` п.6, `build` = `tsc && vite build`; в `index.html` (корень), `vite.config.ts`, `src/main.tsx`, `src/services/ipcClient.ts` нет `demo` (без учёта регистра), в `ipcClient.ts` нет `mocks`; ни один файл `src/**/*.ts(x)` вне `src/demo/` (кроме тестов) не импортирует из `demo/` и не импортирует `@tauri-apps/api/mocks`.

`demoMain80.test.tsx` — настоящий `demoMain.ts` целиком, без своих подмен (`vi.mock` не использовать): создать `<div id="root">` и `await import('./demoMain')` один раз (`beforeAll`), дальше работать с окном, как человек:
8.8. Заголовок вкладки; список загружен (`useSessionStore` — `listStatus: 'success'`), видны названия 4 корневых сессий.
8.9. Режим списка: `99115745` в дереве → «Сабы» → строка `Сабов 4 · нужно посмотреть 3 · ошибок чтения 0`; заголовки 4 карточек по порядку (`aa276cad · S1 · заявления подтверждены`, `1113c47e · S2 · есть опровергнутые заявления`, `2e63b300 · S3 · есть опровергнутые заявления`, `91d11989 · S4 · отчёт не принят · нет блока aoi-report`); кнопок перехода `button.session-jump` — 11 (это вид настоящего окна из живой проверки 10.1).
8.10. `16d2fec1` → «Сабы» → `Сабов 2 · нужно посмотреть 1 · ошибок чтения 0`, строка `Посредник: своих сабов 1` — у обеих карточек.
8.11. `7363ff4a` → «Файлы» → видны `tests: шаг 40, код 0` и `typecheck: не запускался`.
8.12. Режим файла: «Открыть файл .db» → `Сессия 99115745`, `openedFile` = `{ path: 'C:\AOI-demo\conversations\99115745-….db', cascadeId }`; «Сабы» → та же строка, что в 8.9; у второй карточки «Открыть шаг саба 3» → `Сессия 1113c47e`, `openedFile.path` — соседний файл в той же папке, `selectedStepIdx` 3.

Красный прогон — на заготовке (после коммита tester). На заготовке зелёными могут остаться только 8.1 и 8.2 (они проверяют данные) и проверки 8.7 «программа не знает о демо».

## 9. Builder

9.1. Тела `demoBackend.ts` и `demoMain.ts` (маркеры `CONTRACT-STUB` убрать), `index.html`, скрипт `demo`, раздел `README.md`.

9.2. Мутации — как обычно, по каждому изменённому файлу из `mutation_paths` (`demoBackend.ts`, `demoMain.ts`, `index.html`).

9.3. Замеры интерфейса — PROJECT_RULES §7 п.8 (Chrome через Playwright, светлая и тёмная тема, окно 1280 и 320 по ширине), **без** подмены `__TAURI_INTERNALS__`: `npm run dev`, страница `http://localhost:1420/src/demo/index.html`. В окне: дождаться списка (4 корневые сессии) → `99115745` → «Сабы» → дождаться строки 8.9 → `7363ff4a` → «Файлы» → `tests: шаг 40, код 0` → «Открыть файл .db» → `Сессия 99115745`. Ошибок страницы нет (кроме подключения HMR vite, если оно есть, — назвать отдельно). Числа и тексты — в отчёте; скрипт замеров — во временной папке сессии, не в репозитории.

9.4. `npm run build` → в собранной папке нет стенда: поиск `AOI-demo`, `aoi-demo`, `mockIPC`, `demoMain` по файлам сборки — 0 совпадений (вывод — в отчёте).

## 10. Что не делаем в 8.0

- Оформление окна (8.1–8.3), правки `App` и компонентов.
- Инструмент записи данных в репозитории: данные пишет верификатор; при смене формата ответов Rust — перезапись.
- Стенд в сборке программы, правку данных, свои сессии в стенде.
- Новые находки по данным (например, ответы `read_file` с первыми строками `Created At:` / `Completed At:` не распознаются вкладкой «Файлы» как полное чтение) — отдельные шаги.
