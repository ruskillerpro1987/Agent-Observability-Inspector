# ТЗ: шаг 10.1-B — загрузка баз сабов для экрана «Проверка оркестратора»

Часть 10.1-A закрыта (`d788b0f`): `buildOrchestratorReview(parent, children)` строит сводку, если ей дать загруженные базы сабов. План — `docs/tasks/step_10.1_plan.md` (п. 4–5). Эта часть даёт окну способ загрузить эти базы. Экран — часть 10.1-C.

Почему нужна новая команда, а не `load_session_details` по каждому сабу (ревью плана):
- `load_session_details` и `open_session_db` перезаписывают единственный кэш открытой сессии (`remember_session`, `LoadedSessionCache` хранит одну сессию). После загрузки сабов вкладка «Файлы» оркестратора получила бы `session_not_loaded`;
- каждый вызов `load_session_details` заново сканирует все сессии на диске (`discover_sessions_with`);
- для файла, открытого через «Открыть .db», сабов надо искать рядом с этим файлом (как `open_session_db` и `aoi_dump`), а не в корнях Antigravity.

Режим — починка: код существует. Меняются `src-tauri/src/interfaces/session_ipc.rs`, `src-tauri/src/lib.rs` (только регистрация команды), `src/services/ipcClient.ts`, новый `src/services/orchestratorReviewLoader.ts`. Остальное (`src/analysis/*`, UI, `scripts/*`, `docs/VERIFIER_GUIDE.md`) не менять.

## 0. Заготовка (orchestrator, в коммите вместе с этим ТЗ)

Чтобы тесты tester компилировались, orchestrator вносит заготовку с маркером `CONTRACT-STUB` (тела пишет builder). Ровно эти правки, больше в коде ничего не менять. Поведение с заготовкой не меняется: новые функции нигде не вызываются, команда в Tauri не зарегистрирована.

0.1. `src-tauri/src/interfaces/session_ipc.rs`:
- в `use crate::engine::subagent_links::{ … }` добавить `ChildError` (строка станет `link_subagents, missing_child_summary, summarize_child_db, ChildError, SubagentLinks,`);
- перед строкой `#[tauri::command]` над `pub async fn list_antigravity_sessions(` вставить дословно:
```rust
// CONTRACT-STUB 10.1-B: типы и сигнатура объявлены orchestrator; тело и команду Tauri пишет builder (ТЗ п.1).

/// Сессия саба для экрана «Проверка оркестратора»: шаги и связи с его сабами
/// (`child` у связей не заполняется — базы сабов следующего уровня не открываются).
#[derive(Serialize, Deserialize, Debug, Clone, PartialEq)]
pub struct SubagentSessionDto {
    pub cascade_id: String,
    pub steps: Vec<DecodedStep>,
    pub subagents: SubagentLinks,
}

/// Итог загрузки одной базы саба: `status` — `ok`, `not_found` или `error`.
#[derive(Serialize, Deserialize, Debug, Clone, PartialEq)]
pub struct SubagentLoadDto {
    pub id: String,
    pub status: String,
    pub session: Option<SubagentSessionDto>,
    pub error: Option<ChildError>,
}

/// Где искать базы сабов: корни Antigravity (одно сканирование) или папка открытого файла `.db`.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum SubagentSource {
    Roots(Vec<PathBuf>),
    NearDb(PathBuf),
}

/// Загружает базы сабов по списку id — по одному ответу на каждый id в том же порядке.
/// Кэш открытой сессии (`LoadedSessionCache`) не трогает.
pub fn load_subagent_sessions_from(
    _ids: &[String],
    _source: &SubagentSource,
) -> Result<Vec<SubagentLoadDto>, IpcError> {
    todo!("CONTRACT-STUB 10.1-B: load_subagent_sessions_from не реализована")
}

```

0.2. Новый файл `src/services/orchestratorReviewLoader.ts` — дословно:
```ts
import type { DecodedStep } from '../types/domain';
import type { ChildError, SubagentLinks } from '../types/sessions';
import type { ChildLoad, OrchestratorReview, OrchestratorSession } from '../analysis/orchestratorReview';

// CONTRACT-STUB 10.1-B: типы и сигнатуры объявлены orchestrator; тела пишет builder (ТЗ п.3).

/** Сессия саба из команды load_subagent_sessions (у связей child всегда null). */
export interface SubagentSession {
  cascade_id: string;
  steps: DecodedStep[];
  subagents: SubagentLinks;
}

export type SubagentLoadStatus = 'ok' | 'not_found' | 'error';

/** Ответ load_subagent_sessions по одному id (src-tauri SubagentLoadDto). */
export interface SubagentLoad {
  id: string;
  status: SubagentLoadStatus;
  session: SubagentSession | null;
  error: ChildError | null;
}

/** Загрузчик баз сабов: по одному ответу на каждый id в том же порядке. */
export type SubagentLoader = (ids: string[]) => Promise<SubagentLoad[]>;

/** CONTRACT-STUB 10.1-B: ответ команды → загрузка для buildOrchestratorReview; тело пишет builder. */
export function toChildLoad(_item: SubagentLoad): ChildLoad {
  throw new Error('CONTRACT-STUB 10.1-B: toChildLoad не реализована');
}

/** CONTRACT-STUB 10.1-B: сводка «Проверка оркестратора» с загрузкой баз сабов; тело пишет builder. */
export async function loadOrchestratorReview(
  _parent: OrchestratorSession,
  _loader: SubagentLoader,
): Promise<OrchestratorReview> {
  throw new Error('CONTRACT-STUB 10.1-B: loadOrchestratorReview не реализована');
}
```

0.3. `src/services/ipcClient.ts`:
- после строки `import { parseTimeTravelSnapshot, type TimeTravelSnapshot } from '../types/timetravel';` добавить строку `import type { SubagentLoad } from './orchestratorReviewLoader';`;
- перед `export async function pickSessionDbPath(): Promise<string | null> {` вставить дословно:
```ts
/** CONTRACT-STUB 10.1-B: базы сабов для экрана «Проверка оркестратора» (команда load_subagent_sessions); тело пишет builder. */
export async function loadSubagentSessions(
  _ids: string[],
  _source: { roots?: string[]; nearDb?: string | null } = {},
): Promise<SubagentLoad[]> {
  throw new Error('CONTRACT-STUB 10.1-B: loadSubagentSessions не реализована');
}

```

## 1. Rust: `load_subagent_sessions_from(ids, source)` (`session_ipc.rs`)

1.1. Пустой `ids` → `Ok(vec![])` сразу, без сканирования и без проверки источника (даже если корня нет).

1.2. Иначе ответ — по одному `SubagentLoadDto` на каждый элемент `ids`, в том же порядке, повторы не схлопываются; `id` ответа — id запроса как есть.

1.3. Допустимый id: от 1 до 100 символов, только ASCII-буквы, цифры, `-` и `_`. Недопустимый → `status: "error"`, `session: None`, `error: Some(ChildError { code: "invalid_id", message: "invalid session id: <id>" })`. Проверка — в обоих режимах, до любого обращения к диску (id не может выйти за папку: `../x`, `a/b`, `..\x`).

1.4. `SubagentSource::Roots(roots)`: один раз `discover_sessions_with(roots, IdentityMode::Skip)` (как `load_session_details_from_roots`); ошибка сканирования → `Err(IpcError)` всей команды с тем же кодом, что у `load_session_details_from_roots` (`discovery_error_code`). Для допустимого id: сессии нет в найденных или у неё нет базы (`db_path` пуст) → `status: "not_found"`, `session: None`, `error: None`; иначе — п.1.6 по её `db_path`.

1.5. `SubagentSource::NearDb(path)`: сканирования нет. Папка — `path.parent()`. Для допустимого id: папки нет (у `path` нет родителя) или `<папка>/<id>.db` не файл → `not_found`; иначе — п.1.6 по этому файлу. Сам файл `path` открывать и проверять не нужно.

1.6. Чтение базы (как в `load_session_details_from_roots`, без `populate_child_summaries`):
- `read_session_db` — ошибка → `error` с кодом `db`, сообщение — текст ошибки;
- `trajectory_meta.cascade_id` не равен id → `identity_mismatch`, сообщение `database of session <id> reports cascade_id <cascade_id из базы>`;
- `read_session_identity` — ошибка → `identity`;
- `decode_steps`, `decode_extras` — ошибка → `step_decode`;
- `subagents` — `link_subagents(&steps, &extras.messages, identity.parent_cascade_id.as_deref())`; `child` у связей остаётся `None` (базы следующего уровня не открываются);
- успех → `status: "ok"`, `error: None`, `session: Some(SubagentSessionDto { cascade_id: id, steps, subagents })`.
Для базы, которую открывает и `open_session_db_from_path`, `steps` совпадают с её `steps`, а `subagents` — с её `subagents`, если у каждой связи `child` заменить на `None`.

1.7. Функция чистая по отношению к окну: не трогает `LoadedSessionCache`, ничего не пишет на диск.

## 2. Команда Tauri `load_subagent_sessions`

`#[tauri::command] pub async fn load_subagent_sessions(app: tauri::AppHandle, ids: Vec<String>, roots: Option<Vec<String>>, near_db: Option<String>) -> Result<Vec<SubagentLoadDto>, IpcError>`:
- `near_db` — строка с непробельными символами → `SubagentSource::NearDb(PathBuf::from(near_db))` (`roots` не используется);
- иначе → `SubagentSource::Roots(resolve_roots(roots, домашняя папка))` (ошибки `resolve_roots` — как у `load_session_details`);
- выполнение — в `spawn_blocking`, ошибка задачи → `IpcError` с кодом `internal`;
- `LoadedSessionCache` в команду не передаётся и не меняется.
Регистрация в `src-tauri/src/lib.rs`: строка `interfaces::session_ipc::load_subagent_sessions,` в `tauri::generate_handler![…]` сразу после `interfaces::session_ipc::open_session_db,`.

## 3. TypeScript

3.1. `loadSubagentSessions(ids, source = {})` (`ipcClient.ts`): `invoke('load_subagent_sessions', { ids, roots: source.roots ?? null, nearDb: source.nearDb ?? null })` — ровно эти три ключа; ответ возвращается как есть; ошибка — через `normalizeIpcError` (как у остальных команд).

3.2. `toChildLoad(item)` (`orchestratorReviewLoader.ts`):
- `status: 'ok'`, `session` не `null`, `error` `null` → `{ status: 'ok', steps: session.steps, subagents: session.subagents }`;
- `status: 'not_found'`, `session` и `error` `null` → `{ status: 'not_found' }`;
- `status: 'error'`, `session` `null`, `error` не `null` → `{ status: 'error', message: '<code>: <message>' }`;
- любое другое сочетание (в т. ч. неизвестный статус) → исключение `Error` с id и статусом в тексте (Fail Loudly).

3.3. `loadOrchestratorReview(parent, loader)`:
1. первый список — `conversation_id` связей `parent.subagents.subagents` по порядку без повторов (все, отметка `child.db_found` не учитывается: её решает команда);
2. непустой список → один вызов `loader(список)`; ответ должен содержать ровно столько элементов, с теми же `id` в том же порядке, иначе исключение `Error`; каждый элемент → `toChildLoad` → в `children` по `id`;
3. второй список — `neededDelegateIds(parent, children)` без id, которые уже есть в `children`; непустой → второй вызов `loader` с той же проверкой ответа;
4. результат — `buildOrchestratorReview(parent, children)`.
Пустой список — без вызова `loader`. Ошибки `loader` (отказ промиса) не перехватываются.

## 4. Данные верификатора (уже лежат в проекте)
- `src/analysis/orchestrator101.extra.test.ts` — доп. тест верификатора к 10.1-A (сабы посредника со статусом `not_found`/`error`, id с заглавными буквами в `target_path`); коммитит tester вместе со своими тестами. Хеш: `873B745340EF53DADAE5420CF2CCAD19514B3A4C41C33E5603F18EFD61433CD9`.
- Реальные базы для тестов Rust — `tests/fixtures/antigravity/` (оркестратор `7363ff4a` и пять его сабов). Тесты копируют их во временную папку; оригиналы не открывать (иначе рядом появляются `-wal`/`-shm`).
- Для тестов TS — `tests/fixtures/orchestrator101_real.json` из 10.1-A.

## 5. Тесты (пишет tester; не меньше перечисленного)
Новые файлы `src-tauri/tests/subagent_sessions101_test.rs` и `src/services/orchestratorReviewLoader.test.ts`.

Rust:
1. `Roots` на реальных базах во временной папке (структура корня Antigravity, `conversations/<id>.db`): пять сабов `7363ff4a` → `ok`, `steps` и `subagents` = `open_session_db_from_path` той же базы (у `subagents` — с `child: None`); сам `7363ff4a` → `ok`, у его связей `child` — `None`.
2. Порядок и повторы: ответ в порядке запроса, повтор id — повтор ответа; неизвестный id → `not_found` (`session`, `error` — `None`).
3. `invalid_id` в обоих режимах: `""`, 101 символ, `../x`, `a/b`, `..\x`, пробел, точка — код и текст п.1.3; в режиме `NearDb` файл `x.db` в родительской папке не открывается (положить его туда).
4. `NearDb`: базы рядом с файлом → `ok`; файла нет → `not_found`; сам файл `path` может не существовать; у пути без родителя — `not_found`.
5. Ошибки чтения: не-SQLite файл → `db`; база с другим `cascade_id` под именем `<id>.db` → `identity_mismatch` с текстом п.1.6.
6. Пустой `ids` при несуществующем корне → `Ok([])`; непустой при несуществующем корне → `Err` с кодом `root_not_found` (как у `load_session_details_from_roots`).
7. JSON-форма: ключи `SubagentLoadDto` — ровно `id`, `status`, `session`, `error` (оба последних — `null`, когда пусты); `SubagentSessionDto` — `cascade_id`, `steps`, `subagents`; сериализация и обратное чтение дают то же значение.
8. Регистрация: в тексте `src-tauri/src/lib.rs` внутри `generate_handler![…]` есть `interfaces::session_ipc::load_subagent_sessions`; в `session_ipc.rs` функция команды `load_subagent_sessions` не принимает `LoadedSessionCache` (проверка по тексту исходника допустима).
9. Оригиналы в `tests/fixtures/antigravity/` после тестов без `-wal`/`-shm`.

TypeScript:
10. `loadSubagentSessions` по п.3.1: имя команды, ровно три ключа, значения по умолчанию `null`, передача `roots` и `nearDb`, ответ как есть, ошибки `{code, message}` / строка / `Error` → `IpcCommandError`.
11. `toChildLoad` по п.3.2: три формы и каждое несогласованное сочетание → исключение (в т. ч. `ok` с непустым `error`, `error` с непустым `session`, `not_found` с непустым `session` или `error`, неизвестный статус).
12. `loadOrchestratorReview` по п.3.3: на фикстуре 10.1-A (загрузчик по `sessions`: id случая → `ok`, прочие → `not_found`) результат = `expect` всех шести случаев; аргументы вызовов `loader` (первый — все сабы без повторов, второй — только сабы посредников для `16d2fec1`, для остальных второго вызова нет); пустой список — без вызова; сабы посредника, которые уже загружены первым вызовом (тот же id, что у саба оркестратора), во второй вызов не попадают, а если не осталось ни одного — второго вызова нет; ответ другой длины / с другим порядком / с чужим id → исключение; отказ `loader` пробрасывается; `error` саба → `state: 'error'` и текст `<code>: <message>`; `child.db_found: false` не мешает загрузке.

### Старые тесты
Не менять, фикстуры не трогать.

## 6. Доказательства (builder)
- Красный прогон на коммите тестов (чистое дерево): `npm test` и `cargo test` через evidence; красными могут быть только новые тесты п.5 (тесты Rust с `todo!` — паника, это ожидаемо).
- Убрать все маркеры `CONTRACT-STUB` п.0 вместе с заготовками тел.
- Гейты на последнем коммите с кодом — всё, что требует evidence (в т. ч. `cargo fmt --check` и `cargo clippy -D warnings`).
- Мутации: на каждый изменённый файл с логикой — сколько требует `verify_task`; не меньше 4 KILLED в `session_ipc.rs` (1 — пустой список без сканирования, 1 — проверка id, 1 — `identity_mismatch`, 1 — `not_found` при отсутствии файла рядом), 4 в `orchestratorReviewLoader.ts` (1 — без повторов, 1 — проверка ответа, 1 — второй вызов только для недостающих, 1 — текст ошибки `toChildLoad`), 4 в `ipcClient.ts` (`loadSubagentSessions`).
- `src-tauri/src/lib.rs`: builder добавляет одну строку регистрации, логики нет — мутации для него не требуются. Верификатор разрешает пустой коммит с трейлерами `Role: auditor` и `Mutation-Exempt: src-tauri/src/lib.rs — только регистрация команды load_subagent_sessions` (регистрацию проверяет тест п.5.8).
- `verify_task --base d788b0f` без `--solo` → TASK DONE.

## 7. Проверка верификатора (агент её не делает)
- Свой эталон, симуляция тестов, мутации по коду агента.
- Сводка через `loadOrchestratorReview` на данных команды = сводка 10.1-A на 41 оркестраторе архива.
