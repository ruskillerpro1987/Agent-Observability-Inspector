# ТЗ: шаг 9.1 — сообщения между агентами, сбои модели, сжатие памяти, отчёт о незнакомом

Автор: внешний верификатор, 2026-11-14.

Зачем: AOI становится инструментом агента-оркестратора. Оркестратор запускает саб-агентов, потом через AOI проверяет, что они сделали на самом деле. Сейчас декодер не видит:
- отчётов саб-агентов (саб пишет «всё готово» — это шаг-сообщение);
- результатов фоновых команд (там коды выхода упавших тестов);
- сбоев модели;
- сжатия памяти агента.

Шаг 9.1 только достаёт эти данные и отдаёт их вместе с сессией. Как ими пользоваться (связка оркестратор↔сабы, сверка заявлений, MCP), решают шаги 9.2–9.4.

Не входит в 9.1:
- TypeScript и окно: `src/**` не меняется (новое поле `extras` в JSON окно пока не читает);
- `decode_steps` и `StepType`: шаги типов 17 и 23 остаются `Unknown(17)` / `Unknown(23)` в `steps`;
- аудит, MCP, `scripts/**`.

Порядок ролей — как в 7.2 (PROJECT_RULES §4):
- tester пишет тесты и заготовки, не коммитит;
- builder коммитит orchestrator → tester (красный прогон на чистом дереве) → builder;
- приёмка `verify_task --base <коммит перед первым коммитом шага>` без `--solo`.

## 0. Что нашёл верификатор

Проверено на копиях всех 504 сессий из `C:\Users\Admin\.gemini\antigravity\conversations` (оригиналы не открывались). Разбор — независимый скрипт верификатора.

1. **Шаг типа 101 (`IncomingMessage`)** — входящее сообщение. Всего 3555 шагов.
   - `step_payload` → поле 114:
     - `.114.1` — заголовок «[Message] timestamp=… sender=… content=…»;
     - `.114.3` — вид: `agent_message`, `task_notification` или нет поля;
     - `.114.4` — само сообщение:
       - `.2` — получатель;
       - `.3` — отправитель (id сессии; `<id>/task-N` для фоновой задачи; `system`);
       - `.4` — текст;
       - `.10.1` — заголовок («Message from <роль> (<тип>)», «<описание задачи> finished»);
       - `.12.1.3` — вызов, породивший фоновую задачу: `.1` — call_id, `.2` — имя инструмента.
   - Виды сообщений:
     - отчёт саб-агента родителю и задание родителя сабу (`agent_message`, 238 шт.);
     - уведомление о фоновой задаче (`task_notification`, 3148 шт.). Из них 409 фоновых команд завершились с кодом 1 — сейчас этого не видно нигде;
     - системные (`sender=system`, нет `.114.3`; 113 шт.): «сервер перезапущен, все сабы остановлены», «саб ушёл в простой»;
     - старый формат (сентябрь 2026, 56 шт.): есть только `.114.1` с текстом (сообщения хуков, напоминания), или нет поля 114 вовсе.
2. **Шаг типа 17** — сбой модели (446 шт.): «Your previous response contained an improperly formatted function call…», «The stream was interrupted…». Текст: `.24.3.2`.
3. **Шаг типа 23** — сжатие памяти агента (237 шт.). Пересказ, по которому агент продолжает работу, — `.30.5` («<summary>…»).
4. **Других типов шагов нет:** 14, 15, 17, 23, 101, 132 во всех 504 сессиях. Полный список верхних и вложенных полей — в п.4. Его хватает на все 504 сессии без единого «незнакомого».
5. **Связь саб → родитель есть в самом `.db` саба:** `trajectory_metadata_blob` (id `main`), поле 5. Его уже читает `read_session_identity` (`db_reader.rs`).
   - Но `open_session_db_from_path` (окно «Открыть .db…» и `aoi_dump`) ставит `parent_cascade_id: None`.
   - У фикстур-сабов `tests/fixtures/antigravity` родитель — `7363ff4a-5f34-40b5-85c8-0b899c254816`.
6. Коды выхода `run_command` в новом формате («Command exited with code N.») декодер уже читает (правило G, шаг 7.1). Повторно делать не нужно.

## 1. Новый модуль `src-tauri/src/engine/extras_decoder.rs`

```rust
pub fn decode_extras(steps: &[RawStepRow]) -> Result<SessionExtras, StepDecoderError>
```

- Ошибки — существующий `StepDecoderError` (`step_decoder.rs`), новых вариантов нет.
- Типы — в этом же файле, все с `#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]`; у `SessionExtras` и `DecodeReport` ещё `Default`.

```rust
pub struct SessionExtras {
    pub messages: Vec<IncomingMessageInfo>,   // шаги 101 в порядке входа
    pub notices: Vec<SystemNoticeInfo>,       // шаги 17
    pub checkpoints: Vec<CheckpointInfo>,     // шаги 23
    pub decode_report: DecodeReport,
}
pub struct IncomingMessageInfo {
    pub step_idx: i64,
    pub kind: MessageKind,
    pub sender: Option<String>,
    pub recipient: Option<String>,
    pub title: Option<String>,
    pub content: String,
    pub task: Option<TaskInfo>,
}
pub enum MessageKind { AgentMessage, TaskNotification, System, Plain, Other(String) }
pub struct TaskInfo {
    pub task_id: Option<String>,
    pub outcome: TaskOutcome,
    pub call_id: Option<String>,
    pub tool_name: Option<String>,
    pub exit_code: Option<i32>,
}
pub enum TaskOutcome { Finished, Canceled, Unrecognized }
pub struct SystemNoticeInfo { pub step_idx: i64, pub text: String }
pub struct CheckpointInfo { pub step_idx: i64, pub summary: String }
pub struct DecodeReport { pub unknown: Vec<UnknownItem> }
pub struct UnknownItem { pub what: String, pub count: u64, pub first_step_idx: i64 }
```

JSON — serde по умолчанию:
- `"AgentMessage"`, `{"Other":"x"}`;
- `"Finished"`;
- поля в `snake_case`, как названы.

Шаги обходятся в порядке входного среза. Типы, кроме 101/17/23, в `messages`/`notices`/`checkpoints` не попадают. В отчёт они попадают — по правилам п.4.

**Общие правила чтения полей** (как в `step_decoder.rs`):
- «уникальное» поле: два и больше → `DuplicateField { step_idx, context, field_number }`;
- поле-сообщение не того вида провода или не разбирается → `Wire { step_idx, context: <путь этого поля>, .. }`;
- поле-строка не того вида провода или не UTF-8 → `Wire { step_idx, context: <путь родителя>, .. }`;
- обязательного поля нет → `MissingField { step_idx, context, field_number }`;
- пути `context`: `"step_payload"`, `".114"`, `".114.4"`, `".114.4.10"`, `".114.4.12"`, `".114.4.12.1"`, `".114.4.12.1.3"`, `".24"`, `".24.3"`, `".30"`.

## 2. Сообщение: шаг типа 101 (правило M)

Для каждого шага 101 ровно одна запись в `messages`.

1. `step_payload` = `NULL` → запись `Plain`: `content: ""`, остальное `None`. Не ошибка.
2. Нагрузка не разбирается → `Wire { context: "step_payload" }`.
3. Поле 114 (уникальное, сообщение):
   - нет → `Plain`, `content: ""`;
   - не сообщение → `Wire { context: ".114" }`.
4. `.114.1` (уникальная строка, необязательна) — заголовок, `header`.
5. `.114.3` (уникальная строка, необязательна) — `kind_raw`.
6. `.114.4` (уникальное сообщение, необязательно). Если его нет → `Plain`, `content` = `header` или `""`, `sender`/`recipient`/`title`/`task` = `None`. Дальше пп. 7–10 только когда `.114.4` есть.
7. Поля `.114.4`:
   - `.2` → `recipient`, `.3` → `sender`: обязательные уникальные строки; `""` → `EmptyStringField { context: ".114.4", field_number }`;
   - `.4` → `content`: обязательная уникальная строка, `""` допустим;
   - `.10` (уникальное сообщение, необязательно) → `.1` (уникальная строка, необязательна) → `title`; `""` → `None`.
8. Вид:
   - `kind_raw` = `"agent_message"` → `AgentMessage`;
   - `"task_notification"` → `TaskNotification`;
   - `kind_raw` нет и `sender == "system"` → `System`;
   - иначе → `Other(kind_raw или "")`.
9. `task` есть только у `TaskNotification` (у остальных `None`):
   - **вызов:** `.114.4.12` → `.1` → `.3` — каждое уникальное сообщение, необязательно. Внутри `.3`: `.1` → `call_id`, `.2` → `tool_name` (уникальные строки, необязательны; `""` → `None`). Нет любого звена → оба `None`;
   - **первая строка** `content` — до первого `\n`, с отрезанным `\r` в конце. `rest` — всё после первого `\n` (`""`, если `\n` нет);
   - первая строка целиком `Task id "<X>" finished with result:` → `Finished`, `task_id = Some(X)`;
   - `Task id "<X>" was canceled with result:` → `Canceled`, `task_id = Some(X)`;
   - иначе → `Unrecognized`, `task_id = None`. Здесь `X` — любые символы, кроме `"`, можно пусто;
   - `exit_code` считается только при `tool_name == Some("run_command")` и `outcome` ≠ `Unrecognized`: `parse_run_command_exit(rest, step_idx, call_id или "")` (правило G, `step_decoder.rs`). `InvalidExitCode` пробрасывается. Иначе `None`.
10. `step_idx` = `idx` шага.

## 3. Сбой модели (тип 17) и сжатие памяти (тип 23)

**Тип 17 (правило N):**
- `NULL` → `MissingStepPayload { step_idx, step_type: 17 }`;
- обязательные уникальные: `24` (сообщение) → `.24.3` (сообщение) → `.24.3.2` (строка, `""` → `EmptyStringField { context: ".24.3", field_number: 2 }`);
- запись `SystemNoticeInfo { step_idx, text }`.

**Тип 23 (правило C):**
- `NULL` → `MissingStepPayload { step_type: 23 }`;
- обязательные уникальные: `30` (сообщение) → `.30.5` (строка, `""` → `EmptyStringField { context: ".30", field_number: 5 }`);
- запись `CheckpointInfo { step_idx, summary }`.

## 4. Отчёт о незнакомом (правило U)

`decode_report.unknown` — что встретилось, но декодеру не знакомо. Отчёт не ошибка: сессия открывается.

Знакомое:

| | |
|---|---|
| типы шагов | 14, 15, 17, 23, 101, 132 |
| верхние поля любого знакомого типа | 1, 4, 5 |
| + тип 14 | 19 |
| + тип 15 | 20 |
| + тип 17 | 24 |
| + тип 23 | 30 |
| + тип 101 | 114 |
| + тип 132 | 31, 56, 133, 140, 147, 148 |
| тип 15, внутри `.20` | 1, 3, 6, 7, 8, 11, 12, 13, 14 |
| тип 132, внутри `.140` | 1, 2 |
| тип 101, внутри `.114` | 1, 2, 3, 4 |
| тип 101, внутри `.114.4` | 1, 2, 3, 4, 5, 6, 10, 11, 12 |

Правила:
1. **Незнакомый тип шага** → запись `step_type <код>`. Его поля не проверяются.
2. **Шаг знакомого типа:**
   - `step_payload` `NULL` или не разбирается → поля не проверяются (ошибки разбора — дело `decode_steps`/`decode_extras`);
   - каждое незнакомое верхнее поле → `step_type <тип> field .<номер>`.
3. **Вложенные:** для каждого вхождения поля-пути вида провода 2, которое разбирается как сообщение, — каждое незнакомое поле внутри даёт `step_type <тип> field .<путь>.<номер>`:
   - `step_type 15 field .20.9`;
   - `step_type 101 field .114.4.13`.

   Для `.114.4` — каждое разбираемое `.4` внутри каждого разбираемого `.114`. Неразбираемые вхождения пропускаются.
4. **Сообщение вида `Other(x)`** → `message kind "x"` (с кавычками, `x` может быть пустым).
5. **Счёт:**
   - один шаг даёт одно попадание на каждую строку `what`, даже если поле повторено;
   - `count` — число шагов;
   - `first_step_idx` — `idx` первого такого шага.
6. **Порядок:** по `first_step_idx`, при равенстве — по `what` (байтовое сравнение).

## 5. `src-tauri/src/interfaces/session_ipc.rs`

1. `SessionDetailsDto` получает поле `pub extras: SessionExtras` после `telemetry`.
2. Оба места, где собирается `SessionDetailsDto` (`load_session_details_from_roots` и `open_session_db_from_path`), вызывают `decode_extras(&raw.steps)` после `decode_steps`. Ошибка → `IpcError::new("step_decode", e.to_string())`, как у `decode_steps`.
3. `open_session_db_from_path`:
   - `parent_cascade_id` = `read_session_identity(p)?.parent_cascade_id`;
   - ошибка → `IpcError::new("identity", e.to_string())`;
   - `parent_missing` остаётся `false`.

   В `load_session_details_from_roots` родитель — как сейчас (из обнаружения).
4. `src-tauri/src/engine/mod.rs`: `pub mod extras_decoder;`.
5. `aoi_dump` не меняется: его вывод получает `extras` и родителя сам.

## 6. Данные верификатора (кладёт верификатор, агент их не меняет)

**`tests/fixtures/extras/extras_rows.json`** — 14 настоящих шагов:
- `rows[]`: `name`, `source_session`, `idx`, `step_type`, `status`, `payload_hex`, `expect`;
- `payload_hex` — `step_payload` в шестнадцатеричном виде; `null` = `NULL`. Из нагрузки вырезано только верхнее поле 5 (служебные метаданные);
- `expect` — ожидаемая запись (`IncomingMessageInfo` / `SystemNoticeInfo` / `CheckpointInfo`) в JSON;
- состав: отчёт саба родителю; задание родителя сабу; фоновые задачи с кодами 0, 1 (вывод обрезан), 3; отменённая; нераспознанная (таймер); два системных без заголовка; два старого формата (только `.114.1`; без поля 114); два сбоя модели; одно сжатие памяти.

**`tests/fixtures/extras_golden.json`** — для каждой фикстуры `tests/fixtures/antigravity/*.db`:
- `files["<имя>.db"]` = `{ parent_cascade_id, extras }`;
- у всех шести `decode_report.unknown` пуст.

## 7. Тесты (пишет tester; не меньше перечисленного)

**Rust** (`src-tauri/tests/extras_decoder_test.rs`, новый):
1. **Каждая строка `extras_rows.json`:**
   - `decode_extras` на одном шаге (`RawStepRow` из `idx`, `step_type`, `status`, нагрузки; остальные поля `None`/`false`/0) даёт ровно одну запись нужного списка;
   - её JSON равен `expect`;
   - `decode_report.unknown` пуст.
2. **Все 14 строк одним срезом:**
   - порядок `messages` = порядок строк типа 101;
   - `notices` и `checkpoints` — тоже.
3. **Правило M на собранных нагрузках** (помощники сборки protobuf — как в `step_decoder_steps_test.rs`), каждый пункт п.2 отдельно:
   - `NULL`; нет 114; 114 — число; дубль 114; есть только `.114.1`; нет `.114.1` и `.114.4`;
   - дубль `.114.3`; дубль `.114.4`;
   - нет `.2` / `.3` / `.4`; `""` в `.2` / `.3`; `""` в `.4` (допустим);
   - не UTF-8 в `.4`;
   - `.10` нет / без `.1` / `.1` = `""`;
   - все ветки вида, включая `kind_raw` = `"agent_message"` при `sender == "system"` → `AgentMessage`, и `Other("")`;
   - `task`:
     - каждое отсутствующее звено `.12/.1/.3`; дубль на каждом звене;
     - `""` в `call_id` / `tool_name`;
     - первая строка с `\r`; пустой `X`; лишний символ до/после шаблона → `Unrecognized`;
     - текст без `\n`;
     - `exit_code` при `run_command` для `Finished` и `Canceled`;
     - нет `exit_code` при другом инструменте или `Unrecognized`;
     - `InvalidExitCode` пробрасывается (с `step_idx` шага).

   Ошибки сравниваются целиком (вариант и все поля, кроме `source`).
4. **Правила N и C:** `NULL`; нет 24 / `.24.3` / `.24.3.2`; дубли на каждом уровне; `""`; то же для 30 / `.30.5`.
5. **Правило U:**
   - незнакомый тип (с мусорной нагрузкой — не ошибка);
   - незнакомое верхнее поле у каждого знакомого типа;
   - знакомое поле 56 у 132 и `.20.13` у 15 — не попадают;
   - вложенные `.20.x`, `.140.x`, `.114.x`, `.114.4.x`, в том числе во втором вхождении повторённого `.20`;
   - неразбираемое вложенное — пропуск;
   - `NULL` у знакомого типа — пропуск;
   - `message kind "x"` и `message kind ""`;
   - `count` при двух шагах и при повторе поля внутри одного шага;
   - `first_step_idx`;
   - порядок при равном `first_step_idx`;
   - шаги 14/15/132 не дают записей в `messages`/`notices`/`checkpoints`.
6. **Фикстуры `.db`:**
   - `open_session_db_from_path` для каждой из шести: `extras` и `parent_cascade_id` равны `extras_golden.json`;
   - `load_session_details_from_roots`: `extras` те же, что при открытии по пути.

**Старые тесты, которые tester правит** (в отчёте — каждая правка с причиной):
- `open_db_test.rs`:
  - `o2_opened_file_has_no_parent_info_even_for_a_subagent` → у сабов родитель из файла (`7363ff4a-…`), у родителя `None`, `parent_missing` false;
  - `o3` — к сравнению добавить `extras`;
  - `o6` — ключи с `"extras"`, `parent_cascade_id` у `SUBS[1]` — id родителя;
- `session_ipc_test.rs`: `details_json_shape_has_exact_keys` — ключ `"extras"`.

Другие старые тесты не меняются.

**Заготовки** (tester), с `CONTRACT-STUB` в каждом изменённом файле кода:
- `extras_decoder.rs`: типы настоящие, `decode_extras` → `todo!("CONTRACT-STUB")`;
- `session_ipc.rs`: поле `extras` в DTO, оба места заполняют `SessionExtras::default()` с комментарием `CONTRACT-STUB`, родитель при открытии по пути пока `None`;
- `mod.rs`: объявление модуля.

## 8. Доказательства (builder)

- Красный прогон на коммите тестов (чистое дерево): `cargo test` через evidence.
- Гейты на последнем коммите с кодом: `cargo test`, `cargo fmt --check`, `cargo clippy --all-targets -- -D warnings`. `npm test` и `npm run typecheck` — если их требует evidence для изменённых путей.
- Мутации, не меньше 4 KILLED на файл: `extras_decoder.rs`, `session_ipc.rs`.
- `Mutation-Exempt` — только `src-tauri/src/engine/mod.rs` (одно объявление модуля), трейлер в коммите auditor.
- `verify_task` без `--solo` → TASK DONE.

## 9. Проверка верификатора (не делает агент)

- Свой эталон на копии репо и мутации по коду агента.
- `aoi_dump` из копии репо по копиям всех сессий `conversations` — `extras` совпадает с независимым разбором верификатора. Ни одной ошибки, `unknown` пуст.
- Разбор сессии исследования `dc0d1073`: отчёт саба `f432d122` («AOI-NONCE-7F3K9») виден в `messages`.
