# ТЗ: шаг 7.2-A — удобство окна: задание в шагах, список сессий, аудит с учётом задания

Автор: внешний верификатор, 2026-11-14.

Шаг 7.2 разбит на две части:
- 7.2-A (это ТЗ): текст задания в декодере, список сессий (название, дата, проект, поиск, сортировка, фильтр по проекту), аудит в окне с учётом задания.
- 7.2-B (потом): лента шагов и инспектор.

Не входит в 7.2-A:
- лента (`src/components/stream/**`) и инспектор (`src/components/inspector/**`);
- оформление (цвета, шрифты, иконки) — это 8.x;
- правила аудита (`src/analysis/audit.ts`, `processChecks.ts`, `codeChecks*.ts`, `behavior*.ts`, `integrity*.ts`) не меняются.

Порядок ролей — как в 7.1 (PROJECT_RULES §4):
- tester пишет тесты и заготовки, не коммитит;
- builder коммитит orchestrator → tester (красный прогон на чистом дереве) → builder;
- приёмка `verify_task --base <коммит перед первым коммитом шага>` без `--solo`.

## 0. Что нашёл верификатор

1. **Задание не декодируется.**
   - `decode_steps` (`src-tauri/src/engine/step_decoder.rs`) для шагов `UserPrompt` (тип 14) всегда ставит `user_prompt: None`.
   - Поэтому окно и `npm run aoi:audit` по `.db` показывают «Задание — нет —».
   - Из-за этого не работают:
     - `--prompt-scope`: «задание не передано», и правки, разрешённые заданием, остаются ошибками;
     - пункт процесса `hash_check`;
     - краткий текст шага-запроса в ленте.
   - Текст лежит в `step_payload`: поле 19 → поле 2. Верификатор проверил 67 шагов типа 14 в 45 файлах `.db` (архив сессий агента и 6 фикстур `tests/fixtures/antigravity`). У всех ровно одно поле 19, внутри ровно одно поле 2, это непустой UTF-8.
2. **Список сессий** — голые id и размер. Сводка из 7.1 (`SessionSummary.info`) в окне не используется. Нет даты, названия, проекта, поиска и сортировки. Настоящая сводка пользователя содержит 670 записей, 5 проектов.
3. **Аудит в окне** не передаёт `promptScope` и проверки процесса/кода/поведения/целостности. В консоли они есть: `--prompt-scope`, `--process` (включён по умолчанию), `--code`, `--behavior`, `--integrity`.

## 1. Декодер: текст задания (правило P)

Меняется только ветка `StepType::UserPrompt` в `decode_steps`. Остальные типы шагов не меняются.

Для шага типа 14:
1. `step_payload` равен `NULL` → `user_prompt: None`, ошибки нет (так и сейчас; тест в `step_decoder_steps_test.rs` с шагом `step(0, 14, 3, None)` остаётся зелёным без правок).
2. Нагрузка не разбирается как сообщение → `Err(Wire { step_idx, context: "step_payload", .. })` (как `parse_top`).
3. Поле 19 на верхнем уровне:
   - нет → `None`;
   - больше одного → `Err(DuplicateField { step_idx, context: "step_payload", field_number: 19 })`;
   - не вложенное сообщение → `Err(Wire { step_idx, context: ".19", .. })`.
4. Поле 2 внутри поля 19:
   - нет → `None`;
   - больше одного → `Err(DuplicateField { step_idx, context: ".19", field_number: 2 })`;
   - не UTF-8 → `Err(Wire { step_idx, context: ".19", .. })`;
   - `""` → `None`;
   - иначе → `Some(текст)` как есть, без обрезки пробелов.
5. Остальные поля шага типа 14 не читаются и не проверяются.

У шага типа 14 `thoughts`, `final_response`, `tool_calls` и `tool_result` пустые, как сейчас.

**Эталон** `tests/fixtures/decoded_steps_golden.json` кладёт верификатор (агент его не меняет).
- Отличие от прежнего — ровно два значения: у `7363ff4a-…db` шаги 0 и 48 получили `user_prompt` с текстом запроса. Текст взят независимым разбором `.db`.
- На старом коде с новым эталоном красные ровно 3 теста:
  - `open_db_test::o1_every_real_fixture_opens_directly_and_matches_goldens`;
  - `session_ipc_test::details_of_every_real_session_match_goldens`;
  - `step_decoder_steps_test::decode_steps_matches_golden_for_every_real_fixture`.

  Это и есть красный прогон для правила P.
- Старая проверка `assert!(s.user_prompt.is_none(), …)` в `decode_steps_real_counters_across_all_fixtures` tester меняет: `user_prompt` есть только у шагов `UserPrompt`, всего 2 по всем шести фикстурам.

## 2. Список сессий

### 2.1 Модуль `src/components/sidebar/sessionView.ts` (новый, чистые функции)

```ts
import type { SessionList, SessionSummary } from '../../types/sessions';
import type { SessionTreeNode } from './sessionTree';

export type SessionSort = 'newest' | 'oldest' | 'title';
export const SESSION_SORTS: readonly SessionSort[] = ['newest', 'oldest', 'title'];
export const TITLE_MAX = 120;

export function sessionTitle(s: SessionSummary): string;
export function sessionTime(s: SessionSummary): number | null;
export function sessionProject(s: SessionSummary): string | null;
export function formatSessionTime(ms: number, offsetMinutes: number): string;
export function sessionMatches(s: SessionSummary, query: string): boolean;

export interface SessionViewOptions { query: string; sort: SessionSort; project: string | null; }
export interface SessionView {
  roots: SessionTreeNode[];
  expandIds: ReadonlySet<string>;
  matched: number;
  total: number;
  projects: string[];
}
export function buildSessionView(list: SessionList, opts: SessionViewOptions): SessionView;
```

**`sessionTitle(s)`:**
1. `t = s.info?.title.trim()`. Если не пусто — берётся `t`.
2. Иначе — первая непустая строка `s.info?.preview` (строки делятся по `\r?\n`, каждая обрезается `trim`).
3. Иначе — `''`. Сессии без сводки (`info` нет или `null`) тоже дают `''`.
4. Если длина результата (`.length`) больше `TITLE_MAX`, берутся первые `TITLE_MAX` символов и `'…'`.

**`sessionTime(s)`** = `s.info?.last_modified_unix_ms`, если `info` не `null`/`undefined`, иначе `s.db_modified_unix_ms`. Оба отсутствуют → `null`.

**`sessionProject(s)`:**
1. Список URI:
   - `s.info.workspace_uris`, если `info` есть и список не пуст;
   - иначе `s.subagent?.workspace_uris`;
   - иначе пусто.
2. Пусто → `null`.
3. Берётся первый URI `u`:
   - `u1 = u.replace(/\/+$/, '')`;
   - `seg = u1.slice(u1.lastIndexOf('/') + 1)`;
   - `name = decodeURIComponent(seg)`; если бросает — `seg` как есть;
   - `name === ''` → `null`, иначе `name`.
4. Примеры:
   - `file:///f%3A/AI/Antigravity` → `Antigravity`;
   - `file:///f%3A/AI/Luma/` → `Luma`;
   - `file:///f%3A/%D0%9F%D1%80%D0%BE%D0%B5%D0%BA%D1%82` → `Проект`;
   - `file:///f%3A/AI/bad%E0%A4%A` → `bad%E0%A4%A`.

**`formatSessionTime(ms, offsetMinutes)`** — `DD.MM.YYYY HH:MM`.
- Считается так: `d = new Date(ms + offsetMinutes * 60000)`, поля через `getUTC*`, с ведущими нулями.
- Окно передаёт `offsetMinutes = -new Date(ms).getTimezoneOffset()`.
- Примеры (обязательны в тестах):

| ms | offsetMinutes | результат |
|---|---|---|
| 1794605961658 | 60 | `13.11.2026 22:39` |
| 1792278798170 | 120 | `18.10.2026 01:13` |
| 0 | 0 | `01.01.1970 00:00` |
| 1767231000000 | -120 | `31.12.2025 23:30` |
| -1 | 0 | `31.12.1969 23:59` |
| 1794605961658 | 330 | `14.11.2026 03:09` |

**`sessionMatches(s, query)`:**
1. Слова: `query.trim().toLowerCase().split(/\s+/)` без пустых. Слов нет → `true`.
2. Текст для поиска: строки (только определённые и не пустые), соединённые `'\n'`, в нижнем регистре:
   - `cascade_id`;
   - `info.title`, `info.preview`, `info.agent_name`;
   - `sessionProject(s)`;
   - `subagent.role`, `subagent.type_name`.
3. Совпадение — каждое слово входит в этот текст как подстрока.

**`buildSessionView(list, opts)`:**
1. `tree = buildSessionTree(list)` (существующая функция, не меняется).
2. `total` — число узлов в `tree` на всех уровнях.
3. `projects` — различные непустые `sessionProject` корневых узлов `tree`, по `a.localeCompare(b, 'ru')`.
4. **Фильтр по проекту.** Если `opts.project !== null`, остаются корни с `sessionProject(root.session) === opts.project`. Их поддеревья не фильтруются по проекту.
5. **Поиск, отсечение.** Узел остаётся, если он сам подходит (`sessionMatches(session, opts.query)`) или у него остался хотя бы один потомок. Его `children` — только оставшиеся потомки в прежнем порядке. `depth` не меняется. При пустом запросе дерево не меняется.
6. `matched` — число оставшихся узлов, которые подходят сами.
7. `expandIds`:
   - в запросе есть слова → id оставшихся узлов, у которых есть оставшиеся дети;
   - иначе пустое множество.
8. **Сортировка** — только корни, дети в прежнем порядке. `time = sessionTime`, `title = sessionTitle`.
   - `newest`: по `time` от больших к меньшим, `null` в конце;
   - `oldest`: по `time` от меньших к большим, `null` в конце;
   - `title`: по `title` через `localeCompare(…, 'ru')`, пустые названия в конце;
   - при равенстве — по `cascade_id` по возрастанию (обычное сравнение строк).
9. Узлы результата — новые объекты. `list` и `tree` не изменяются.

### 2.2 `SubagentTree.tsx`

Новые необязательные свойства (старые не меняются):
- `nodes?: SessionTreeNode[]` — если задано, рисуется оно, вместо `buildSessionTree(list)`;
- `forceExpanded?: ReadonlySet<string>` — эти узлы раскрыты в любом случае. Видимое раскрытие = `expandedIds ∪ forceExpanded`. Кнопка «Свернуть/Развернуть» меняет только `expandedIds`.

Строка сессии — кнопка выбора. Внутри по порядку:
1. `<span className="session-title">` — `sessionTitle`, а если он пуст — `Без названия`.
2. `<span className="session-meta">` — части через ` · `, только имеющиеся:
   - `formatSessionTime(time, -new Date(time).getTimezoneOffset())`;
   - проект;
   - `шагов: N`, где N = `stepCounts.get(id)`, иначе `info.step_count`;
   - `formatBytes(db_size_bytes)`;
   - `id.slice(0, 8)`.
3. Как сейчас: подпись субагента, «нет БД», «родитель не найден». Отдельных `<span>` для шагов, размера и id больше нет — они вошли в `session-meta`.

Атрибут `title` кнопки:
- полное название (`info.title.trim()` или первая строка `preview`, без обрезки до 120) + `'\n'` + `cascade_id`;
- без названия — только `cascade_id`.

### 2.3 `SessionSidebar.tsx`

Над деревом:
- поле `<input type="search" aria-label="Поиск сессий" placeholder="Поиск: название, проект, id">`;
- `<select aria-label="Сортировка">` с вариантами (значение — текст):
  - `newest` — «Сначала новые» (по умолчанию);
  - `oldest` — «Сначала старые»;
  - `title` — «По названию»;
- `<select aria-label="Проект">`: первый вариант `""` — «Все проекты» (по умолчанию), дальше `view.projects`.

Состояние этих полей — `useState` в `SessionSidebar`, не сохраняется.

Работа:
- Дерево получает `nodes={view.roots}` и `forceExpanded={view.expandIds}`.
- Если запрос не пуст или выбран проект — строка `<p role="status">Найдено: {matched} из {total}</p>`.
- Если сессии в списке есть, а `view.roots` пуст — `<p>Ничего не найдено</p>`, а дерево не рисуется.
- Выбранная сессия остаётся выбранной, даже если фильтр её скрыл.

Остальное (кнопки, ошибки, открытый файл, проблемы сканирования) не меняется.

## 3. Аудит в окне

### 3.1 `src/analysis/auditConfig.ts`

В `AuditForm` новые необязательные поля:

```ts
promptScope?: boolean;
processChecks?: boolean;
codeChecks?: boolean;
behaviorChecks?: boolean;
integrityChecks?: boolean;
taskText?: string;
```

`makeAuditConfig`:
- каждый флаг `true` → в `config` то же поле `true`;
- `false` или нет → поля в `config` нет;
- `taskText`: после `trim()` не пусто → `config.taskText = taskText` (без обрезки), иначе поля нет.

Без новых полей результат прежний: консоль и старые тесты не меняются.

### 3.2 `AuditPanel.tsx`

**Новые поля формы** (после «Обязательные действия»), `useState`:
- флажок «Сверять правки защищённых файлов с заданием» → `promptScope`, по умолчанию **включён**;
- флажок «Процесс по правилам проекта» → `processChecks`, по умолчанию **включён** (как в консоли);
- флажок «Код: заглушки и фиктивные тесты» → `codeChecks`, по умолчанию выключен;
- флажок «Поведение: зацикливание и застревание» → `behaviorChecks`, по умолчанию выключен;
- флажок «Целостность свидетельств» → `integrityChecks`, по умолчанию выключен;
- поле `<textarea>` «Текст задания (пусто — первый запрос пользователя в сессии)» → `taskText`.

**Новые разделы**: показываются, только если соответствующая часть пакета не `null`/`undefined`. Строки — тот же текст, что в `auditToMarkdown`, без `- ` в начале. Строка со своим шагом — кнопка `audit-row`, нажатие вызывает `selectStep(шаг)`, как у существующих разделов.

| id | заголовок | строки |
|---|---|---|
| `audit-sec-process` | `Процесс (M из A не выполнено)`, где M = `missing`, A = не `na` | `done`: `✔ label (шаг N) — detail`; `missing`: `✘ [ошибка\|предупреждение] label (шаг N) — detail`; `na`: `— label: не применимо — detail`. `(шаг N)` — только при `stepIdx !== null`; кнопка тоже только тогда |
| `audit-sec-code` | `Код: заглушки, ослабление проверок, фиктивные тесты (K)` | `[sev] шаг N · path:line · title — snippet` (без `:line`, если `line === null`); шаг = `stepIdx` |
| `audit-sec-behavior` | `Поведение: зацикливание, застревание, пустые ходы (K)` | `[sev] шаг N · title — detail` или `[sev] шаги N–M · …` при `stepIdx !== lastStepIdx`; шаг = `stepIdx` |
| `audit-sec-integrity` | `Целостность свидетельств: правка журналов, заявления о мутациях (K)` | `[sev] шаг N · title — detail`; шаг = `stepIdx` |

- `sev` — `ошибка` / `предупреждение`.
- K — число строк. Пустой раздел — `— нет —`.
- Раздел процесса пустым не бывает.

Порядок разделов: Нарушения, Сверка с отчётом агента, Обязательные действия, **Процесс, Код, Поведение, Целостность**, Проблемы выполнения, Вне проекта, Файлы: прочитано, Файлы: записано, Команды, Прогоны тестов, Коммиты.

«Скопировать отчёт» и «Скопировать JSON» берут тот же `packet` и `config`, что и экран, включая новые флаги и `taskText`.

## 4. Тесты (пишет tester; не меньше перечисленного)

**Rust** (`src-tauri/tests/`):
- правило P на собранных шагах (существующие помощники сборки нагрузок), каждый пункт п.1 отдельно:
  - текст;
  - `NULL`;
  - нет поля 19;
  - 19 без поля 2;
  - `""`;
  - текст с пробелами по краям (сохраняются);
  - дубль 19, дубль 2;
  - не UTF-8;
  - 19 — число (varint);
  - мусорная нагрузка.

  Ошибки проверяются целиком (вариант и все поля, кроме `source`);
- шаг типа 14 с текстом не получает `thoughts`/`final_response`/`tool_calls`/`tool_result`;
- реальная фикстура `7363ff4a`: шаги 0 и 48 — `user_prompt` равен значению из эталона; у остальных шагов всех шести фикстур `user_prompt` нет;
- три теста эталонов из п.1 зелёные с новым эталоном без правок.

**TypeScript:**
- `sessionView.ts` (юнит-тесты):
  - `sessionTitle`: title; пустой title → preview; preview в несколько строк с пустой первой; без `info`; `info: null`; ровно 120 и 121 символ;
  - `sessionTime`: из `info`; без `info` → `db_modified_unix_ms`; оба нет → `null`;
  - `sessionProject`: все примеры п.2.1; URI из `subagent`, когда у `info` пусто; нет URI → `null`;
  - `formatSessionTime`: вся таблица;
  - `sessionMatches`: регистр, кириллица, два слова (оба нужны), поиск по id, проекту, `agent_name`, роли субагента, пустой запрос, запрос из пробелов;
  - `buildSessionView`:
    - три сортировки с `null`-временем и равными временами (порядок по id);
    - пустые названия в конце;
    - дети не сортируются;
    - фильтр проекта;
    - поиск, совпавший только у ребёнка: корень остаётся, раскрыт, `matched` = 1;
    - поиск, совпавший у корня: неподходящие дети убраны;
    - `total`, `projects` (порядок, без `null`, без повторов);
    - `list` не изменился (глубокое сравнение с копией);
- `SubagentTree`: строка с названием, датой, проектом, шагами (`stepCounts` важнее `info.step_count`), размером, id8; «Без названия»; `title` кнопки; `nodes` и `forceExpanded`.
  - Ожидаемая дата считается тем же выражением `formatSessionTime(ms, -new Date(ms).getTimezoneOffset())`;
- `SessionSidebar`:
  - порядок «Сначала новые» по умолчанию;
  - смена сортировки;
  - поиск («Найдено: N из M», раскрытие предка);
  - «Ничего не найдено»;
  - выбор проекта;
  - список вариантов проекта;
  - выбранная сессия скрыта фильтром и остаётся выбранной;
- `auditConfig`: каждый новый флаг `true`/`false`/нет; `taskText` пустой, из пробелов, с текстом; прежний `toEqual` без новых полей;
- `AuditPanel`:
  - значения флажков по умолчанию;
  - шаги, где задание (в `user_prompt` первого шага) называет `package.json`, а агент его правит:
    - по умолчанию нарушение `protected_write` — предупреждение с «назван в задании»;
    - со снятым флажком — ошибка;
  - `taskText` из поля заменяет задание из шагов;
  - раздел «Процесс» есть по умолчанию и пропадает со снятым флажком;
  - разделы кода/поведения/целостности появляются при включении (данные, где каждый что-то находит);
  - нажатие на строку процесса/кода с шагом вызывает `selectStep`;
  - порядок заголовков разделов;
  - «Скопировать отчёт» содержит `## Процесс (`.

Старые тесты, которые ломаются только из-за нового порядка корней (по умолчанию «Сначала новые»), нового вида строки сессии или новых флажков по умолчанию, tester правит. В отчёте он перечисляет каждую такую правку с причиной. Другие старые тесты не меняются.

**Заготовки** (tester), с `CONTRACT-STUB` в каждом изменённом файле кода:
- `sessionView.ts`: типы и константы настоящие, функции бросают `new Error('CONTRACT-STUB')`;
- `SubagentTree.tsx`, `SessionSidebar.tsx`, `AuditPanel.tsx`, `auditConfig.ts`: только новые свойства и поля типов, без поведения;
- `step_decoder.rs` не трогается: тесты правила P красные на старом коде.

## 5. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево): `npm test` и `cargo test` через evidence.
- Гейты на последнем коммите с кодом:
  - `npm test`, `npm run typecheck`, `npm run build`;
  - `cargo test`, `cargo fmt --check`, `cargo clippy --all-targets -- -D warnings`.
- Мутации, не меньше 4 KILLED на файл: `step_decoder.rs`, `sessionView.ts`, `SubagentTree.tsx`, `SessionSidebar.tsx`, `auditConfig.ts`, `AuditPanel.tsx`.
- `Mutation-Exempt` не разрешён ни для одного файла кода этого шага.
- `verify_task` без `--solo` → TASK DONE.
- Замер вёрстки (`ui_measure`), если его требуют правила проекта для правок `src/components/**`.

## 6. Проверка верификатора (не делает агент)
- Свой эталон на копии репо и мутации по коду агента.
- `aoi_audit` по настоящим сессиям 12aeb370 и cad1b2f7: раздел «Задание» не пуст. С `--prompt-scope` правки, названные в задании, — предупреждения, а не ошибки.
- Окно (`cargo tauri dev` из копии репо) на настоящей `~/.gemini/antigravity`: названия, даты, проекты, поиск, сортировка, фильтр, флажки аудита. Скриншоты до и после.
