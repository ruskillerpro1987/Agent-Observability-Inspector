# ТЗ: шаг 9.2 — связка оркестратор ↔ саб-агенты

Автор: внешний верификатор, 2026-11-14.

Зачем: оркестратор запускает саб-агентов и потом через AOI проверяет их работу. Для этого по сессии оркестратора нужен список его сабов:
- что поручили (задание, роль, тип, запрошенная модель);
- какие поправки оркестратор слал потом;
- что саб ответил (его отчёты);
- убил ли его оркестратор;
- что записано в базе самого саба: сколько шагов, какой моделью работал, чем закончил, кого считает родителем.

Шаг 9.2 только собирает эти факты и отдаёт их вместе с сессией. Сверка заявлений с делом — шаг 9.3. Инструменты MCP — 9.4.

Не входит в 9.2:
- TypeScript и окно: `src/**` не меняется (новое поле `subagents` окно пока не читает);
- аудит, MCP, `scripts/**`;
- `discovery.rs`, `SubagentDto` и описатели `brain/<id>/.system_generated/subagents/*.json` не меняются и для связки не используются (причина — п.0.4).

Порядок ролей — как в 9.1 (PROJECT_RULES §4):
- tester пишет тесты и заготовки, не коммитит;
- builder коммитит orchestrator → tester (красный прогон на чистом дереве) → builder;
- приёмка `verify_task --base <коммит перед первым коммитом шага>` без `--solo`.

## 0. Что нашёл верификатор

Проверено на копиях всех сессий из `C:\Users\Admin\.gemini\antigravity\conversations` (оригиналы не открывались): `aoi_dump` из копии репо 8d87b10 + независимый скрипт верификатора. 505 сессий открылись. Две старые (`49d7d405`, `a80d61ae`) не открываются из-за `decode_steps` — к шагу не относится.

1. **Запуск саба** — вызов инструмента `invoke_subagent` в `tool_calls` шага оркестратора. Аргументы двух видов:
   - пакет: `{"Subagents": [ {"Prompt", "Role", "TypeName", "Model", "Workspace"}, … ], "toolAction", "toolSummary"}` — 25 вызовов, до 17 сабов в одном;
   - одиночный (новая версия Antigravity): `{"Prompt", "Role", "TypeName"}` — 1 вызов.
   - `Model`: `inherit`, `flash` (встречено), в описании инструмента ещё `flash_lite`, `pro`. `Workspace`: `inherit` (встречено), ещё `branch`, `share`. Оба поля бывают не у всех.
2. **Ответ на запуск** — шаг `ToolResult` с тем же `call_id`. В тексте по одному блоку на саба, в том же порядке, что в `Subagents` (проверено на всех 26 вызовах: число совпадает, роль и тип совпадают у всех 87 сабов):
   ```text
   Created the following subagents:
   {
     "conversationId": "e507b8b3-d9d1-4c09-890e-15b86961590c",
     "logAbsoluteUri": "file:///C:/Users/.../transcript.jsonl",
     "workspaceUris": [ … ]
   }
   {
     "conversationId": "4c39e295-…",
   ```
   Варианты в настоящих данных:
   - два пробела после двоеточия: `"conversationId":  "5e87…"`;
   - новый формат: строки `Created At: …` / `Completed At: …` в начале, `Created the following subagent:` (ед. ч.) и хвост `The subagent will send you a message…`.
3. **Отчёт саба** — сообщение в сессии оркестратора (шаг 9.1: `extras.messages`, вид `AgentMessage`, `sender` = id саба, заголовок `Message from <роль> (<тип>)`). Поправка оркестратора сабу — вызов `send_message` с аргументами `Recipient` (id саба) и `Message`. Убийство — вызов `manage_subagents` с `Action`:
   - `kill` + `ConversationIds` (массив id);
   - `kill_all`;
   - `list` (только список; встречается чаще всего).
4. **Описатели `brain/…/subagents/*.json` ненадёжны:**
   - есть только у 14 оркестраторов из 52 — у остальных их нет, хотя сабы и их базы есть (всего 147 запусков, база саба найдена у 145);
   - пишут `ALIVE` у 12 сабов, которых оркестратор уже убил (`kill_all`);
   - `spawnStepIndex` у 4 из 87 не совпадает ни с шагом вызова, ни с шагом ответа.

   Связка строится только по шагам самого оркестратора.
5. **История копируется.** Antigravity переносит историю в новые сессии. Запуск саба `4bc5e578` из сессии `90a35ce7` виден ещё в 18 копиях. Сам саб в своей базе (`trajectory_metadata_blob`, поле 5 — `read_session_identity`) называет родителем `90a35ce7`. Всего таких «унаследованных» связей 21. Поэтому в сводке по сабу нужен родитель из его собственной базы (п.3).
6. **Модель:** `inherit` не значит «как у оркестратора». Реальная модель саба — в его телеметрии (`build_session_telemetry`, `models[].label`).
7. **Как саб закончил:** последний `executions[].termination_name` телеметрии. Встречено:
   - `EXECUTOR_TERMINATION_REASON_NO_TOOL_CALL` — закончил ответом;
   - `…_USER_CANCELED` — прерван;
   - `…_ERROR` — сбой.
8. По всем 505 сессиям правила п.2 дают 147 связей, ни одной проблемы (п.2.8) и ни одного непривязанного отчёта (п.2.7). Все проблемы и непривязанные отчёты проверяются собранными вручную данными.

## 1. Новый модуль `src-tauri/src/engine/subagent_links.rs`

```rust
pub fn link_subagents(
    steps: &[DecodedStep],
    messages: &[IncomingMessageInfo],
    own_parent: Option<&str>,
) -> SubagentLinks

pub fn summarize_child_db(path: &Path) -> ChildSummary
```

- `link_subagents` — чистая функция, ошибок не возвращает: всё странное идёт в `problems`.
- Типы — в этом же файле, все с `#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]`; у `SubagentLinks` ещё `Default`.

```rust
pub struct SubagentLinks {
    pub subagents: Vec<SubagentLink>,
    pub problems: Vec<LinkProblem>,
    pub unlinked_reports: Vec<UnlinkedReport>,
}
pub struct SubagentLink {
    pub conversation_id: String,
    pub call_step_idx: i64,
    pub result_step_idx: i64,
    pub call_id: String,
    pub batch_index: u32,
    pub prompt: Option<String>,
    pub role: Option<String>,
    pub type_name: Option<String>,
    pub model_requested: Option<String>,
    pub workspace: Option<String>,
    pub instructions: Vec<ParentInstruction>,
    pub reports: Vec<ChildReport>,
    pub kill_step_idx: Option<i64>,
    pub child: Option<ChildSummary>,
}
pub struct ParentInstruction { pub step_idx: i64, pub text: String }
pub struct ChildReport { pub step_idx: i64, pub title: Option<String>, pub content: String }
pub struct LinkProblem { pub step_idx: i64, pub code: String }
pub struct UnlinkedReport { pub step_idx: i64, pub sender: Option<String>, pub title: Option<String> }
pub struct ChildSummary {
    pub db_found: bool,
    pub parent_cascade_id: Option<String>,
    pub step_count: u64,
    pub last_step_idx: Option<i64>,
    pub models: Vec<String>,
    pub last_termination: Option<String>,
    pub error: Option<ChildError>,
}
pub struct ChildError { pub code: String, pub message: String }
```

JSON — serde по умолчанию, поля в `snake_case`, как названы. `link_subagents` всегда ставит `child: None`; заполняет его `session_ipc.rs` (п.4).

## 2. Связка (правило L)

Шаги обходятся в порядке входного среза. Вызовы внутри шага — в порядке `tool_calls`.

1. **Вызов запуска** — элемент `tool_calls` с `tool_name == "invoke_subagent"`.
2. **Записи вызова** (`arguments`):
   - есть ключ `"Subagents"` → его значение обязано быть непустым массивом объектов; каждый объект — одна запись;
   - ключа нет → сам объект `arguments` — одна запись;
   - в записи берутся ключи `Prompt` → `prompt`, `Role` → `role`, `TypeName` → `type_name`, `Model` → `model_requested`, `Workspace` → `workspace`. Ключа нет → `None`. Значение — строка как есть (`""` остаётся `Some("")`). Остальные ключи не читаются;
   - нарушение (`Subagents` не массив / пустой / элемент не объект; любой из пяти ключей не строка) → проблема `bad_arguments` (шаг вызова), вызов пропускается.
3. **Ответ** — первый шаг с `idx` больше `idx` шага вызова (в порядке среза), у которого `tool_result` есть, `tool_result.call_id` равен `call_id` вызова и `tool_result.tool_name == "invoke_subagent"`. Нет такого → проблема `no_result` (шаг вызова), вызов пропускается.
4. **Id сабов из `tool_result.text`** — по порядку, каждое вхождение подстроки `"conversationId"` (с кавычками):
   - после него: пробельные (` `, `\t`, `\r`, `\n`) — сколько угодно, `:`, пробельные, `"`, затем id до следующей `"`;
   - id: непустой, только ASCII-буквы, цифры, `-`, `_`;
   - любое нарушение у любого вхождения → проблема `bad_result` (шаг ответа), вызов пропускается;
   - вхождений нет → проблема `no_ids` (шаг ответа), вызов пропускается;
   - число id ≠ числу записей → проблема `count_mismatch` (шаг ответа), вызов пропускается.
5. **Связи:** i-й id ↔ i-я запись (`batch_index` = i, с 0). `call_step_idx` — шаг вызова, `result_step_idx` — шаг ответа, `call_id` — вызова. Id уже связан раньше → проблема `duplicate_child` (шаг ответа), эта пара пропускается, остальные пары вызова связываются. `subagents` — в порядке связывания.
6. **После связывания** — второй обход всех `tool_calls` всех шагов:
   - `send_message`: `Recipient` и `Message` обязаны быть строками, иначе проблема `bad_arguments` (шаг вызова). `Recipient` равен id связанного саба → `instructions` этого саба += `{ step_idx: шаг вызова, text: Message }`. Другой получатель — пропуск без проблемы;
   - `manage_subagents`: `Action` обязан быть строкой, иначе `bad_arguments`.
     - `"kill"`: `ConversationIds` обязан быть массивом строк, иначе `bad_arguments`. Цели — связанные сабы с id из массива;
     - `"kill_all"`: цели — все связанные сабы;
     - другой `Action` — пропуск.

     Цели с `kill_step_idx == None` и `result_step_idx` < шага вызова получают `kill_step_idx` = шаг вызова.
7. **Отчёты** — `messages` в порядке среза, только `kind == AgentMessage`:
   - `sender` равен id связанного саба → `reports` этого саба += `{ step_idx, title, content }` (из сообщения как есть);
   - иначе, если `sender` есть и равен `own_parent` → пропуск (это задание от своего родителя);
   - иначе → `unlinked_reports` += `{ step_idx, sender, title }`.
8. **Проблемы** (`problems`): `code` — одна из строк `bad_arguments`, `no_result`, `bad_result`, `no_ids`, `count_mismatch`, `duplicate_child`. Порядок — по `step_idx`, при равенстве — по `code` (байтовое сравнение), при полном равенстве — в порядке появления. Каждое нарушение даёт одну запись.

## 3. Сводка по базе саба (правило S): `summarize_child_db(path)`

Вызывается только для существующего файла.

1. `read_session_db(path)`. Ошибка → `ChildSummary { db_found: true, error: Some({ code: "db", message: e.to_string() }) }`, остальное: `None` / `0` / пусто.
2. `read_session_identity(path)`. Ошибка → то же с `code: "identity"`.
3. Иначе `error: None`:
   - `db_found: true`;
   - `parent_cascade_id` — из `read_session_identity`;
   - `step_count` — число строк `raw.steps`;
   - `last_step_idx` — `idx` последней строки `raw.steps` (`None`, если строк нет);
   - `models` — `build_session_telemetry(&raw.gen_metadata, &raw.executor_metadata).models[].label` по порядку;
   - `last_termination` — `termination_name` последнего элемента `executions` той же телеметрии (`None`, если пусто).

   Шаги саба не декодируются (`decode_steps` и `decode_extras` не вызываются).

Саб не найден: `ChildSummary { db_found: false, parent_cascade_id: None, step_count: 0, last_step_idx: None, models: [], last_termination: None, error: None }`.

## 4. `src-tauri/src/interfaces/session_ipc.rs`

1. `SessionDetailsDto` получает поле `pub subagents: SubagentLinks` после `extras`.
2. Оба места, где собирается `SessionDetailsDto`:
   - вызывают `link_subagents(&steps, &extras.messages, own_parent)` после `decode_extras`;
   - `own_parent` — родитель из базы самой сессии (`read_session_identity`, поле 5): по пути — тот же, что идёт в `parent_cascade_id` DTO; через корни — `read_session_identity(db_path)` открываемой сессии (не родитель из обнаружения: описатели есть у меньшинства сессий, см. п.0.4). Ошибка этого чтения → `IpcError` с кодом `identity` (как по пути). `parent_cascade_id` и `parent_missing` DTO через корни по-прежнему из обнаружения;
   - (правка 2026-11-15 после тестов tester: в первой редакции через корни бралось обнаружение — это противоречило `ipc_golden.json` и сравнению в `o3`);
   - затем каждому связанному сабу ставят `child: Some(…)`. Ни одного `None` в ответе IPC.
3. Где искать базу саба:
   - `open_session_db_from_path`: файл `<id>.db` в той же папке, что открытый файл. Это файл (`is_file`) → `summarize_child_db`, иначе — «не найден»;
   - `load_session_details_from_roots`: `db_path` сессии `<id>` в графе обнаружения того же вызова. Есть → `summarize_child_db`, нет (сессии нет в графе или нет `db_path`) → «не найден».
4. Ошибка в базе саба не ломает открытие оркестратора — она только в `child.error`.
5. `src-tauri/src/engine/mod.rs`: `pub mod subagent_links;`.
6. `aoi_dump` не меняется: его вывод получает `subagents` сам.

## 5. Данные верификатора (кладёт верификатор, агент их не меняет)

Rust-фикстуры лежат в `src-tauri/tests/fixtures/` (обход дыры правил TD-R1: JSON под `tests/**` включает набор UNIT и требует красного `npm test`).

**`src-tauri/tests/fixtures/subagents/links_real.json`** — настоящие данные:
- `cases[]`: `name`, `source_session`, `own_parent`, `steps` (`DecodedStep`), `messages` (`IncomingMessageInfo`), `expect` (`SubagentLinks`);
- оставлены только шаги с вызовами или результатами `invoke_subagent` / `send_message` / `manage_subagents` (у них `thoughts` и `final_response` обнулены) и сообщения вида `AgentMessage`. Верификатор проверил: на полной сессии результат тот же;
- состав:
  - `dc0d1073_no_parent` — одиночный вызов нового формата, отчёт `AOI-NONCE-7F3K9`;
  - `f432d122_own_parent` — сессия саба: задание от родителя не попадает в `unlinked_reports`;
  - `f432d122_no_parent` — та же сессия без `own_parent`: попадает.

**`src-tauri/tests/fixtures/subagents/ipc_golden.json`** — для каждой фикстуры `tests/fixtures/antigravity/*.db`:
- `files["<имя>.db"].subagents` — ожидаемое поле `subagents` при `open_session_db_from_path` на файле из этой папки;
- у `7363ff4a…` пять сабов:
  - два вызова-пакета в одном шаге 62;
  - поправка `send_message` и `kill` в шаге 86;
  - у всех пяти база найдена рядом;
- у пяти сабов — пусто.

## 6. Тесты (пишет tester; не меньше перечисленного)

**Rust, `src-tauri/tests/subagent_links_test.rs`** (новый):
1. **Каждый случай `links_real.json`:** JSON результата `link_subagents(steps, messages, own_parent)` равен `expect`.
2. **Правило L на собранных `DecodedStep`/`IncomingMessageInfo`**, каждый пункт п.2 отдельно:
   - оба вида аргументов; пакет из 3 записей; два вызова в одном шаге; записи без `Model`/`Workspace`; `""` в ключе; лишние ключи;
   - `bad_arguments` на каждую причину п.2.2;
   - ответ: нет ответа; ответ раньше вызова; ответ с тем же `call_id`, но другим `tool_name`; два подходящих ответа (берётся первый); вызов без ответа не мешает следующему;
   - id:
     - оба формата текста из п.0.2 (старый со многими блоками, два пробела, новый с `Created At`);
     - каждое нарушение п.2.4: нет `:`, нет `"`, пустой id, недопустимый символ (`/`, `.`, пробел, не-ASCII);
     - `no_ids`, `count_mismatch` в обе стороны;
   - `duplicate_child`: в другом вызове; внутри одного пакета — остальные пары связываются;
   - `send_message`: связанный и чужой получатель; два сообщения одному сабу; `bad_arguments` на каждое поле;
   - `manage_subagents`:
     - `kill` нескольких id и чужого id;
     - `kill_all`;
     - `list` — без эффекта;
     - убийство до ответа на запуск не ставится;
     - первое убийство не перезаписывается вторым;
     - `bad_arguments` на `Action` и `ConversationIds`;
   - отчёты: связанный; не `AgentMessage` (`TaskNotification`, `System`, `Plain`, `Other`) — не отчёт и не в `unlinked`; `own_parent`; чужой отправитель; `sender == None`;
   - порядок `problems` при равном `step_idx` и разных `code`;
   - `child` всегда `None`.
3. **Правило S** на базах, собранных в тесте (как в `open_db_test.rs`):
   - нормальная база с `gen_metadata`/`executor_metadata` из настоящих строк (как в тестах телеметрии) → все поля;
   - база без шагов → `step_count` 0, `last_step_idx` `None`;
   - не SQLite → `error.code == "db"`;
   - дубль поля 5 в `trajectory_metadata_blob` → `error.code == "identity"`.
4. **IPC** (`open_session_db_from_path`, `load_session_details_from_roots`):
   - каждая фикстура `tests/fixtures/antigravity/*.db` по пути → `subagents` равен `ipc_golden.json`;
   - через корни (копии в `conversations/` временной папки): то же;
   - во временной папке без части сабов → у них `db_found: false`, остальные найдены;
   - база саба испорчена → `child.error.code == "db"`, сессия оркестратора открылась;
   - саб, чья база называет другого родителя, → `child.parent_cascade_id` = тот родитель;
   - `own_parent`: открытая по пути база саба — задание родителя не в `unlinked_reports`.

**Старые тесты, которые tester правит** (в отчёте — каждая правка с причиной):
- `open_db_test.rs`: `o3` — к сравнению добавить `subagents`; `o6` — ключ `"subagents"`;
- `session_ipc_test.rs`: `details_json_shape_has_exact_keys` — ключ `"subagents"`.

Другие старые тесты не меняются.

**Заготовки** (tester), с `CONTRACT-STUB` в каждом изменённом файле кода:
- `subagent_links.rs`: типы настоящие, обе функции → `todo!("CONTRACT-STUB")`;
- `session_ipc.rs`: поле `subagents` в DTO, оба места заполняют `SubagentLinks::default()` с комментарием `CONTRACT-STUB`;
- `mod.rs`: объявление модуля.

## 7. Доказательства (builder)

- Красный прогон на коммите тестов (чистое дерево): `cargo test` через evidence.
- Гейты на последнем коммите с кодом: `cargo test`, `cargo fmt --check`, `cargo clippy --all-targets -- -D warnings`. `npm test` и `npm run typecheck` — если их требует evidence для изменённых путей.
- Мутации, не меньше 4 KILLED на файл: `subagent_links.rs`, `session_ipc.rs`.
- `Mutation-Exempt` — только `src-tauri/src/engine/mod.rs` (одно объявление модуля), трейлер в коммите auditor.
- `verify_task` без `--solo` → TASK DONE.

## 8. Проверка верификатора (не делает агент)

- Свой эталон на копии репо и мутации по коду агента.
- `aoi_dump` из копии репо по копиям всех сессий: `subagents` совпадает с независимым разбором верификатора (147 связей, 0 проблем, 0 непривязанных).
- Сессия исследования `dc0d1073`: саб `f432d122`, отчёт `AOI-NONCE-7F3K9`, модель `Gemini 4 Argon (High)`.
