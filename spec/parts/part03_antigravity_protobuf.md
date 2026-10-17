# Спецификация Part 03: Ingestion Adapter — Antigravity & Protobuf Wire-Format

> **Назначение документа**: Исчерпывающее техническое руководство и эталонная спецификация для реализации с нуля подсистемы сбора, декодирования и нормализации данных AI-агента Google Gemini Antigravity. Документ содержит исчерпывающее описание протоколов, структур данных, алгоритмов и контрактов без необходимости обращения к сторонним исходным кодам.

---

## 1. Назначение части и архитектурный контекст

Подсистема **Part 03 (Ingestion Adapter: Antigravity & Protobuf Wire-Format)** отвечает за интеграцию инспектора наблюдаемости с локальной средой выполнения агента **Google Gemini Antigravity** (кодовые имена: Antigravity, Gemini CLI, Cascade). 

В отличие от агентов с простым текстовым логированием (JSONL или SQLite с открытыми строками), архитектура Antigravity сочетает:
1. **Каскадное гибридное хранилище**: локальные базы SQLite для траекторий шагов (`conversations/*.db`) и метаданных каталога (`conversation_summaries.db`).
2. **Низкоуровневый бинарный wire-формат Protocol Buffers (Protobuf)**: шаги, вызовы инструментов, мысли и результаты выполнения команд упакованы в бинарные BLOB-поля `step_payload` внутри SQLite без внешних `.proto` файлов схемы.
3. **Хронологические потоковые транскрипты**: каталоги `brain/<cascade_id>/.system_generated/logs/transcript_full.jsonl` и `transcript.jsonl`, содержащие сырые рассуждения модели (CoT) и RFC-3339 таймстемпы.
4. **Асинхронные логи субагентов и задач**: каталоги `brain/<cascade_id>/.system_generated/tasks/*.log`, где параллельные субагенты фиксируют мысли и промежуточные шаги.

### Ключевые зоны ответственности:
1. **Автоматическое обнаружение (Zero-Config Auto-Discovery)**: кроссплатформенный поиск каталогов Antigravity (`conversations/`, `brain/`, `conversation_summaries.db`) с поддержкой Windows `%USERPROFILE%`, macOS/Linux `$HOME`, `%APPDATA%` и переопределений через переменные окружения.
2. **Автономный декодер и энкодер Protobuf Wire-Format (`proto.rs`)**: легковесная реализация чтения/записи Protobuf без внешних зависимостей компилятора `protoc`, устойчивая к повреждениям стрима, неизвестным полям и с поддержкой глубоко вложенных структур тегов.
3. **Канонический парсинг транскриптов (`transcript.rs`)**: извлечение мыслей CoT, запросов пользователя (`<USER_REQUEST>`), вызовов инструментов и их сопоставление с результатами команд и кодами возврата (exit code).
4. **Сканирование задач субагентов с подавлением шума (`tasks.rs`)**: извлечение CoT субагентов из файлов задач с гарантированным фильтрованием служебных таймеров фонового планировщика (`is_service_timer_noise`).
5. **Строгое разделение метрик токенов (Token Accounting Invariant)**: математическое разделение накопительных токенов сессии (`session_cumulative_tokens`) и токенов активного контекстного окна (`active_context_tokens`) последнего шага.
6. **Разрешение графа сессий и наследование контекста (`mod.rs`)**: выявление связей «родительская сессия — дочерние субагенты» (`parent_id`, `subagent_ids`), декодирование рабочих директорий из `file:///` URI и устранение петель самореференции.
7. **Tauri IPC Command Handlers (`commands/antigravity.rs`)**: кэширование путей к базам сессий (`LazyLock<RwLock<HashMap>>`), агрегированная выгрузка (`get_antigravity_session_aggregate`) и инкрементальный опрос событий (`poll_antigravity_session_events`).

---

## 2. Архитектурные требования, инварианты и правила

При реализации подсистемы с нуля должны строго соблюдаться следующие проектные инварианты:

| ID | Название | Формулировка инварианта | Реализация в Part 03 |
|---|---|---|---|
| **INV-01** | Zero-Lock SQLite Concurrency | Все подключения к базам `conversations/*.db` и `conversation_summaries.db` открываются исключительно в режиме чтения `mode=ro` (`SQLITE_OPEN_READ_ONLY \| SQLITE_OPEN_URI \| SQLITE_OPEN_NO_MUTEX`). Для баз сессий применяются прагмы `query_only = ON; wal_autocheckpoint = 0; busy_timeout = 3000; read_uncommitted = ON; mmap_size = 0;`, для базы сводок — `query_only = ON; busy_timeout = 3000; read_uncommitted = ON;`. Эксклюзивные блокировки запрещены. | `adapters/antigravity/mod.rs` (`open_ro`), `discovery.rs` (`read_conversation_summaries_metadata`) |
| **INV-03** | Fail Loudly on Malformed Protobuf | При строгом декодировании бинарных кадров Protobuf (`decode`) любые повреждения структуры, переполнение varint (>10 байт) или недопустимые wire types обязаны выбрасывать явную ошибку `ProtobufError`. Глушение ошибок запрещено. | `adapters/antigravity/proto.rs` (`ProtobufReader`) |
| **INV-04** | Honest Empty State | Если на рабочей машине отсутствуют каталоги или сессии Antigravity, адаптер обязан возвращать пустые списки `[]` и `found: false`. Запрещено инжектировать синтетические или моковые сессии при отсутствии данных. | `adapters/antigravity/discovery.rs`, `commands/antigravity.rs` |
| **INV-06** | Causal Event Monotonicity & Sequence Integrity | Все события сессии сортируются строго хронологически (`timestamp_ms`, tie-break по `card.step_id`), после чего их `sequence_id` и `card.step_index` перенумеровываются в непрерывную строго возрастающую последовательность `1..N`. | `adapters/antigravity/mod.rs` (`poll_events_after`) |
| **INV-08** | Self-Loop Parent Guard | Сессия не может быть родителем самой себя. Извлекаемый UUID родителя обязан иметь ровно 36 символов с 4 дефисами и не совпадать с собственным `id` или `cascade_id` сессии, иначе ссылка отбрасывается (`parent_id = None`). | `adapters/antigravity/mod.rs` (`load_trajectories_with_meta`) |
| **INV-12** | Model-Agnostic Telemetry & Honest Context | Токены и размер контекста вычисляются только из реальных данных базы (`gen_metadata`). Цена в долларах не рассчитывается по имени модели (`cost_usd = None`). Окно контекста не хардкодится. | `adapters/antigravity/mod.rs` (`calculate_token_metrics`) |
| **TD-05** | Resilient Wire-Format Tool Call Recovery | Декодер обязан корректно извлекать имя инструмента и аргументы из глубоко вложенных полей Protobuf: `(5, 2) -> (4, 2) -> {2: tool_name, 3: tool_input}` и `(20, 2) -> (7, 2)`. | `adapters/antigravity/proto.rs` (`decode_resilient`) |
| **NOISE-01** | Service Timer Elimination | Служебные логи однократных таймеров планировщика Antigravity (подстроки `"check if "`, `"has completed"`, `"scheduled one-shot timer"`, `"expected to fire at"`, `"early termination:"`, `"still waiting. remaining time:"`) обязаны отсекаться и ни при каких условиях не должны попадать в поток мыслей CoT. Файлы с заголовками планирования отбрасываются целиком. | `adapters/antigravity/tasks.rs` (`is_service_timer_noise`, `parse_task_file`) |
| **ABORT-01** | Aborted Cascade Discard | Сессии Antigravity с нулевым количеством шагов (`step_count == 0`), оставшиеся после прерванных или пустых инициализаций Gemini, отбрасываются при сканировании и не отображаются в интерфейсе. | `adapters/antigravity/mod.rs` (`load_trajectories_with_meta`) |

---

## 3. Структуры данных и сущности (Data Structures & DTOs)

### 3.1. SQLite схемы баз данных

Адаптер Antigravity поддерживает как **реальную продакшен-схему Google Gemini Antigravity**, так и **синтетическую схему для изолированных модульных тестов**. Определение схемы выполняется динамически методом `AntigravityAdapter::is_real_schema(conn)` через проверку наличия колонки `cascade_id` в таблице `trajectory_meta`.

#### Реальная производственная схема (Google Gemini Antigravity):
```sql
-- Таблица метаданных траектории
CREATE TABLE trajectory_meta (
    trajectory_id TEXT,
    cascade_id TEXT,
    trajectory_type INTEGER,
    source INTEGER
);

-- Таблица бинарных метаданных окружения и рабочего каталога
CREATE TABLE trajectory_metadata_blob (
    id TEXT PRIMARY KEY,   -- 'main'
    data BLOB              -- Бинарный блоб, содержащий 'file:///<workspace_path>'
);

-- Таблица связей с родительскими сессиями
CREATE TABLE parent_references (
    data BLOB              -- Бинарный блоб со строкой '2$<parent_uuid>'
);

-- Таблица шагов выполнения
CREATE TABLE steps (
    idx INTEGER PRIMARY KEY, -- Порядковый индекс шага в сессии
    step_type INTEGER,       -- Тип шага (числовой код внутреннего протокола)
    status INTEGER,          -- Статус шага
    step_payload BLOB        -- Бинарный Protobuf wire-payload шага
);

-- Таблица телеметрии генерации токенов (полная схема реальной SQLite БД Antigravity)
CREATE TABLE gen_metadata (
    idx INTEGER PRIMARY KEY,
    data BLOB,               -- Бинарный блоб шага генерации (внутренняя структура не исследована; извлечение имени модели не подтверждено)
    size INTEGER NOT NULL DEFAULT 0 -- Размер полезной нагрузки генерации в байтах
);
-- Примечание: SQL-запросы текущего адаптера выбирают только (idx, size) для вычисления токенов.
```

#### Мета-каталог сессий (`conversation_summaries.db`):
Файл располагается в родительском каталоге над `conversations/` (`~/.gemini/antigravity/conversation_summaries.db`):
```sql
CREATE TABLE conversation_summaries (
    conversation_id TEXT PRIMARY KEY,       -- UUID сессии (соответствует cascade_id / имени файла .db)
    title TEXT,                             -- Человекочитаемый заголовок (в т.ч. на русском языке)
    preview TEXT,                           -- Текстовое превью первого сообщения
    workspace_uris TEXT,                    -- JSON массив: ["file:///F%3A/AI/Verification"]
    parent_conversation_id TEXT,            -- UUID родительской сессии (при наличии)
    project_id TEXT                         -- Идентификатор проекта или "outside-of-project"
);
```

#### Синтетическая схема для автономных тестов:
```sql
CREATE TABLE trajectory_meta (
    trajectory_id TEXT PRIMARY KEY,
    agent_id TEXT NOT NULL,
    title TEXT NOT NULL,
    status TEXT NOT NULL,
    created_at_ms INTEGER NOT NULL,
    updated_at_ms INTEGER NOT NULL
);

CREATE TABLE steps (
    step_id TEXT PRIMARY KEY,
    trajectory_id TEXT NOT NULL,
    step_index INTEGER NOT NULL,
    step_type TEXT NOT NULL,
    status TEXT NOT NULL,
    step_payload BLOB NOT NULL,
    created_at_ms INTEGER NOT NULL,
    duration_ms INTEGER NOT NULL
);

CREATE TABLE gen_metadata (
    step_id TEXT PRIMARY KEY,
    model TEXT NOT NULL,
    prompt_tokens INTEGER NOT NULL,
    completion_tokens INTEGER NOT NULL,
    cached_tokens INTEGER NOT NULL,
    cost_usd REAL NOT NULL
);
```

### 3.2. Доменные DTO для чтения строк SQLite (`schema.rs`)

```rust
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct RawTrajectoryMeta {
    pub trajectory_id: String,
    pub agent_id: String,
    pub title: String,
    pub status: String,
    pub created_at_ms: i64,
    pub updated_at_ms: i64,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct RawAntigravityStep {
    pub step_id: String,
    pub trajectory_id: String,
    pub step_index: i32,
    pub step_type: String,
    pub status: String,
    pub step_payload: Vec<u8>,
    pub created_at_ms: i64,
    pub duration_ms: i64,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct RawGenMetadata {
    pub step_id: String,
    pub model: String,
    pub prompt_tokens: i64,
    pub completion_tokens: i64,
    pub cached_tokens: i64,
    pub cost_usd: f64,
}
```

### 3.3. DTO метаданных сессии (`discovery.rs`)

```rust
#[derive(Debug, Clone, Default)]
pub struct AntigravityConversationMeta {
    pub title: String,
    pub parent_id: Option<String>,
    pub working_directory: String,
    pub project_id: String,
}
```

### 3.4. DTO Protobuf Wire-Format (`proto.rs`)

```rust
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum ProtoFrameKind {
    Step,
    StreamLifecycle(String),
    Ping,
}

#[derive(Debug, Clone, PartialEq)]
pub struct AntigravityStepProto {
    pub title: String,
    pub thought: Option<String>,
    pub status: StepStatus,
    pub tool_name: Option<String>,
    pub tool_input: Option<String>,
    pub tool_output: Option<String>,
    pub exit_code: Option<i32>,
    pub frame_kind: ProtoFrameKind,
}

#[derive(Error, Debug)]
pub enum ProtobufError {
    #[error("Varint exceeded 64-bit capacity (more than 10 bytes)")]
    VarintOverflow,
    #[error("Unexpected end of buffer while decoding wire payload")]
    UnexpectedEof,
    #[error("Invalid protobuf wire type: {0}")]
    InvalidWireType(u8),
    #[error("Invalid UTF-8 string in protobuf payload: {0}")]
    Utf8Error(#[from] std::str::Utf8Error),
}
```

### 3.5. DTO потокового транскрипта (`transcript.rs`)

Соответствует формату JSON Lines из `transcript.jsonl` / `transcript_full.jsonl`:
```rust
#[derive(Debug, Deserialize, Default)]
pub struct RawTranscriptEntry {
    #[serde(default)]
    pub step_index: u64,
    #[serde(default)]
    pub source: Option<String>,
    #[serde(rename = "type", default)]
    pub entry_type: Option<String>,
    #[serde(default)]
    pub status: Option<String>,
    #[serde(default)]
    pub created_at: Option<String>,
    #[serde(default)]
    pub thinking: Option<String>,
    #[serde(default)]
    pub content: Option<String>,
    #[serde(default)]
    pub tool_calls: Option<Vec<RawTranscriptToolCall>>,
}

#[derive(Debug, Deserialize, Default)]
pub struct RawTranscriptToolCall {
    #[serde(default)]
    pub name: String,
    #[serde(default)]
    pub args: Option<serde_json::Value>,
}
```

### 3.6. DTO статуса базы данных и IPC (`commands/types.rs`)

```rust
#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AntigravityDbStatus {
    pub found: bool,
    pub path: Option<String>,
    pub session_count: usize,
}
```

### 3.7. Ошибки адаптера Antigravity (`adapters/antigravity/mod.rs`)

```rust
#[derive(Error, Debug)]
pub enum AntigravityError {
    #[error("Database error: {0}")]
    Database(#[from] rusqlite::Error),
    #[error("Protobuf error: {0}")]
    Protobuf(#[from] ProtobufError),
}
```

### 3.8. DTO агрегированного ответа сессии (`commands/types.rs`)

```rust
#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SessionAggregateResponse {
    pub session: AgentSession,
    pub subagents: Vec<AgentSession>,
    pub events: Vec<AgentEvent>,
    pub total_tokens: TokenUsage,
    #[serde(default)]
    pub export_stats: Option<SessionExportStats>,
}
```

---

## 4. Детальная спецификация модулей и функций

### 4.1. Модуль Protobuf Wire-Format (`proto.rs`)

Модуль реализует автономный, свободный от внешних зависимостей кодек Protocol Buffers спецификации Google. Поддерживает wire types: `0` (Varint), `1` (64-bit fixed), `2` (Length-delimited: строки, байты, вложенные сообщения), `5` (32-bit fixed). Wire types `3`, `4`, `6`, `7` считаются недопустимыми и вызывают `InvalidWireType`.

#### `ProtobufReader`
- `read_varint(buf: &mut &[u8]) -> Result<u64, ProtobufError>`:
  - **Алгоритм**: последовательное чтение 7-битных фрагментов байтов с флагом продолжения в старшем бите (`0x80`).
  - **Лимит**: максимум 10 байт (защита от переполнения 64-битного целого). Если `count > 10`, возвращает `ProtobufError::VarintOverflow`. При преждевременном исчерпании буфера — `ProtobufError::UnexpectedEof`.
- `read_tag(buf: &mut &[u8]) -> Result<(u32, u8), ProtobufError>`:
  - **Алгоритм**: декодирует varint, извлекает `wire_type = raw & 0x07` и `field_number = (raw >> 3) as u32`.
  - **Валидация**: допускаются только `0, 1, 2, 5`. Прочие значения вызывают ошибку.
- `read_bytes<'a>(buf: &mut &'a [u8]) -> Result<&'a [u8], ProtobufError>`:
  - **Алгоритм**: декодирует длину через `read_varint`, проверяет `buf.len() >= len`, отщепляет срез нулевого копирования (`split_at`) и продвигает указатель буфера.
- `read_string(buf: &mut &[u8]) -> Result<String, ProtobufError>`:
  - Читает срез байт и валидирует UTF-8 через `std::str::from_utf8`. При ошибке кодировки возвращает `ProtobufError::Utf8Error`.
- `skip_field(buf: &mut &[u8], wire_type: u8) -> Result<(), ProtobufError>`:
  - Пропускает произвольное поле неизвестного тега в зависимости от его wire type:
    - `0`: считывает varint.
    - `1`: продвигает буфер на 8 байт.
    - `2`: считывает длину и пропускает N байт.
    - `5`: продвигает буфер на 4 байта.

#### `ProtobufWriter`
- Вспомогательный сериализатор для тестов и генерации синтетических полезных нагрузок.
- `new() -> Self` / `Default::default()`: инициализирует буфер с емкостью 128 байт (`Vec::with_capacity(128)`).
- `write_raw_varint(&mut self, mut val: u64)`: кодирует LEB128 varint.
- `write_tag(&mut self, field_number: u32, wire_type: u8)`: пишет тег `(field_number << 3) | (wire_type & 7)`.
- `write_varint(&mut self, field_number: u32, val: u64)`: пишет тег и varint значение.
- `write_string(&mut self, field_number: u32, s: &str)`: пишет тег, длину строки и UTF-8 байты.
- `into_bytes(self) -> Vec<u8>`: возвращает накопленный буфер.

#### Вспомогательные функции распознавания текста и ошибок:
- `contains_binary_control_chars(s: &str) -> bool`:
  - **Правило**: проверяет наличие недопустимых бинарных символов: `b <= 0x08`, `b == 0x0B`, `b == 0x0C`, `0x0E..=0x1F`, `b == 0x7F`.
  - **Исключение**: стандартные пробельные управляющие символы `0x09` (Tab), `0x0A` (LF), `0x0D` (CR) считаются валидными.
- `is_valid_thought_chunk(s: &str) -> bool`:
  - Возвращает `true`, если строка после `trim()` не пуста и не содержит бинарных управляющих символов. Используется для предотвращения засорения CoT фрагментами бинарных протокольных пакетов.
- `extract_exit_code_from_output(s: &str) -> Option<i32>`:
  - Ищет в тексте маркер: `"The command exited with code "`.
  - Считывает числовую подстроку (включая знак минуса) до первого нечислового символа и парсит в `i32`. При успехе возвращает код возврата, иначе `None`.

#### Декодирование шага `AntigravityStepProto`:
- `decode(bytes: &[u8]) -> Result<Self, ProtobufError>`:
  - Строгий режим: вызывает `decode_resilient(bytes, false)`. При любом повреждении или неполном кадре выбрасывает ошибку.
- `decode_lossy(bytes: &[u8]) -> Self`:
  - Нестрогий режим для потокового отображения и восстановления поврежденных кадров: вызывает `decode_resilient(bytes, true)`. В случае фатальной ошибки возвращает структуру по умолчанию с заголовком `"[Streaming Step]"`, статусом `StepStatus::Running`, `frame_kind: ProtoFrameKind::Step`. Если заголовок получен пустой, восстанавливает его по шаблону `"Execute {tool_name}"` или первым 50 символам размышлений (`th.chars().take(50)`), либо `"[Streaming Step]"`.
- `decode_resilient(mut bytes: &[u8], allow_partial: bool) -> Result<Self, ProtobufError>`:
  - **Маппинг бинарных тегов Protobuf**:
    - `(1, 0)`: тип шага (varint, считывается и пропускается).
    - `(1, 2)`: заголовок шага `title` (строка).
    - `(2, 2)`: байты размышлений / вывода. Парсится как вложенное сообщение с полем `(1, 2)`.
      - **Нормативное требование (решение SPEC.md §10.2, пункт 11)**: многострочные рассуждения модели обязаны конкатенироваться в `thought` (при валидности через `is_valid_thought_chunk(&s)`), а поле `tool_output` и `exit_code` заполняются **строго** при наличии маркеров завершения CLI-команды (`"The command exited with code"`). Запрещено безусловно записывать первую попавшуюся строку поля `(2, 2)` в `tool_output` при `tool_output.is_none()`. При неудаче разбора как подсообщения выполняется fallback на срез как UTF-8 строку с соблюдением того же правила разделения мыслей и вывода.
    - `(3, 0)`: числовой статус выполнения (varint):
      - `0` $\rightarrow$ `StepStatus::Pending`
      - `1` $\rightarrow$ `StepStatus::Running`
      - `2` $\rightarrow$ `StepStatus::Completed`
      - прочее $\rightarrow$ `StepStatus::Failed`
    - `(4, 0)`: альтернативный числовой статус выполнения:
      - `1` $\rightarrow$ `StepStatus::Running`
      - `2` $\rightarrow$ `StepStatus::Pending`
      - `3` $\rightarrow$ `StepStatus::Completed`
      - `4` $\rightarrow$ `StepStatus::Failed`
      - прочее $\rightarrow$ `StepStatus::Completed`
    - `(4, 2)`: имя инструмента `tool_name` (строка).
    - `(5, 2)`: **вложенное сообщение вызова инструмента** (TD-05). Внутри ищется подполе `(4, 2)`, в котором парсятся:
      - `(1, 2)`: ID вызова инструмента (пропускается).
      - `(2, 2)`: имя инструмента `tool_name`.
      - `(3, 2)`: аргументы вызова `tool_input` (JSON-строка).
      - Fallback: если структура подсообщения не распознана, но срез является валидным UTF-8 без бинарного шума — сохраняется в `tool_input`.
    - `(6, 2)`: вывод инструмента `tool_output` (строка), с попутным извлечением `exit_code`.
    - `(10, 2)`: имя события жизненного цикла стрима `lifecycle_event`.
    - `(11, 0)`: маркер пинга `is_ping = true`.
    - `(20, 2)`: **вложенное сообщение шага модели (`StepExecution`)**:
      - `(3, 2)`: текст рассуждений `thought` (если валиден через `is_valid_thought_chunk`).
      - `(7, 2)`: вложенный вызов инструмента: `(1, 2)` — call ID, `(2, 2)` — `tool_name`, `(3, 2)` — `tool_input`.
    - `(114, 2)`: служебное подсообщение, содержащее в `(1, 2)` строку с `"The command exited with code "`.
    - `(140, 2)`: **вложенное сообщение результата инструмента (`ToolExecutionResult`)**:
      - `(2, 2)` $\rightarrow$ подсообщение $\rightarrow$ `(1, 2)` — текстовый вывод инструмента `tool_output` и извлечение `exit_code`. Fallback: если `(2, 2)` не содержит подсообщения, но является валидной UTF-8 строкой без бинарного шума (`!contains_binary_control_chars`), срез напрямую сохраняется в `tool_output` с извлечением `exit_code`.
    - Все остальные теги: пропускаются через `ProtobufReader::skip_field`.
  - **Классификация типа кадра (`frame_kind`)**:
    - Если задан `lifecycle_event` $\rightarrow$ `ProtoFrameKind::StreamLifecycle(lifecycle)`.
    - Иначе если `is_ping` или `title == "ping"` (без учета регистра) $\rightarrow$ `ProtoFrameKind::Ping`.
    - Иначе если заголовок `"heartbeat"` или начинается с `"stream_lifecycle"` / `"[lifecycle]"` $\rightarrow$ `ProtoFrameKind::StreamLifecycle(title)`.
    - Иначе $\rightarrow$ `ProtoFrameKind::Step`.
  - **Автоматический заголовок**: если `title` пуст, восстанавливается как `"Execute {tool_name}"`, либо первыми 50 символами мыслей (`thought.chars().take(50)`).

---

---

### 4.2. Модуль авто-дискавери и путей (`discovery.rs`)

`AntigravityLocator` реализует обнаружение файлов Antigravity без жесткой привязки к путям пользователя:

1. `locate_conversations_dir() -> Option<PathBuf>`:
   - Проверяет по очереди:
     1. Переменная окружения `ANTIGRAVITY_CONVERSATIONS_DIR` (явный оверрайд).
     2. `%USERPROFILE%\.gemini\antigravity\conversations` (стандартное расположение Windows).
     3. `$HOME/.gemini/antigravity/conversations` (POSIX: macOS, Linux, WSL).
     4. `%APPDATA%\Antigravity\conversations` (резервное расположение Windows).
   - Возвращает путь только если директория реально существует на диске.

2. `list_recent_conversation_dbs(limit: usize) -> Vec<PathBuf>`:
   - Сканирует найденную директорию `conversations/`.
   - **Фильтрация**: отбирает только файлы с расширением `.db`. Временные файлы, `.db-shm` и `.db-wal` игнорируются при первичном отборе файлов.
   - **Учет mtime WAL**: для каждого `session.db` проверяет наличие парного `session.db-wal`. Время изменения базы принимается как $\max(\text{mtime}(db), \text{mtime}(wal))$. **Важное правило**: mtime WAL учитывается только если его размер строго больше 0 байт (`len > 0`), так как нулевой WAL — это артефакт контрольной точки ОС, не содержащий свежих записей.
   - Сортирует пути по убыванию времени модификации (самые свежие первыми).
   - При `limit > 0` возвращает первые `limit` элементов, при `limit == 0` — полный список всех баз.

3. `locate_summaries_db() -> Option<PathBuf>`:
   - Проверяет `ANTIGRAVITY_SUMMARIES_DB`.
   - Иначе берет родительский каталог от `conversations/` и проверяет наличие файла `conversation_summaries.db`.

4. `read_conversation_summaries_metadata() -> HashMap<String, AntigravityConversationMeta>`:
   - Открывает `conversation_summaries.db` в режиме Zero-Lock SQLite (`mode=ro`).
   - Выполняет запрос:
     ```sql
     SELECT conversation_id, title, preview, workspace_uris, parent_conversation_id, project_id
     FROM conversation_summaries
     ```
   - **Выбор заголовка**: берет `title.trim()`, если он не пуст и не равен служебной заглушке `"<original_task>"`. Иначе берет `preview.trim()`. Если оба пусты или заглушки — оставляет пустым.
   - **Декодирование родителя**: триммит `parent_conversation_id`, пустую строку переводит в `None`.
   - **Рабочая директория**: вызывает `decode_workspace_folder(&workspace_uris, &project_id)`.

5. `decode_workspace_folder(workspace_uris: &str, project_id: &str) -> String`:
   - Если `workspace_uris` пуст или `project_id == "outside-of-project"`, возвращает `"Conversations"`.
   - Парсит JSON-массив URI. Извлекает первый элемент.
   - Срезает префикс `"file:///"`.
   - Декодирует URL-символы (`urlencoding::decode`, например `%3A` $\rightarrow$ `:`).
   - Заменяет обратные слэши `\` на `/`.
   - Приводит букву диска Windows к верхнему регистру (`c:/...` $\rightarrow$ `C:/...`).
   - При неудаче возвращает `"Conversations"`.

6. `read_conversation_summaries_titles() -> HashMap<String, String>`:
   - Возвращает карту `conversation_id -> title`, отфильтрованную от пустых заголовков.

7. `locate_brain_dir() -> Option<PathBuf>`:
   - Возвращает путь `<conversations_dir>/../brain`.

8. `locate_transcript(cascade_id: &str) -> Option<PathBuf>`:
   - Формирует путь `<brain>/<cascade_id>/.system_generated/logs/`.
   - **Приоритет**: сначала проверяет наличие полного транскрипта `transcript_full.jsonl`. Если он существует — возвращает его. Иначе проверяет компактный `transcript.jsonl`.

9. `locate_tasks_dir(cascade_id: &str) -> Option<PathBuf>`:
   - Проверяет существование каталога `<brain>/<cascade_id>/.system_generated/tasks/`.

---

### 4.3. Модуль парсинга транскриптов (`transcript.rs`)

`AntigravityTranscriptParser` читает транскрипты JSON Lines и строит канонические карточки `StepCard` для UI:

- `parse_file(path: &Path, trajectory_id: &str, after_seq: u64) -> Result<Vec<AgentEvent>, std::io::Error>`:
  - **Базовое время**: время создания или изменения файла транскрипта в миллисекундах от UNIX эпохи (`created().or_else(modified)`).
  - Построчно читает файл через `BufReader`. Каждая непустая строка десериализуется в `RawTranscriptEntry`.
  - Пропускает строки с `seq <= after_seq`.
  - **Расчет таймстемпа**: парсит RFC-3339 строку `created_at`. Если поле отсутствует или некорректно — вычисляет расчетное время: $\text{base\_time} + (\text{seq} \times 300\text{ ms})$.
  
  - **1. Генерация карточки рассуждений (Reasoning Card, высший приоритет)**:
    - Срабатывает, если присутствует поле `thinking`.
    - Очищает первую строку от псевдо-заголовков через `CotSynthesizer::strip_pseudo_headers`. Если строка после очистки пуста, пробует вторую строку (`lines().nth(1)`).
    - Извлекает превью: первые 60 символов очищенной строки (`preview_src.chars().take(60)`).
    - Вычисляет длительность размышлений: $\text{duration\_ms} = \text{timestamp\_ms} - \text{prev\_step\_time\_ms}$ (с ограничением снизу `duration_ms.max(100)` в карточке).
    - **Формирование заголовка**:
      - Если $\text{duration\_sec} > 0$: `"Thought for Xs: <preview>"` (при пустом превью: `"Thought for Xs"`)
      - Иначе если превью не пусто: `"Thought: <preview>"`
      - Fallback: `"Gemini Reasoning"`
    - Вызывает синтезатор CoT: `CotSynthesizer::synthesize(trimmed_th)` для генерации мыслей на русском языке (`human_thought_ru`), намерения (`intent_action_ru`) и извлечения сущностей (`entities`).
    - Создает `StepCard` со статусом `Completed`, типом `StepKind::Reasoning`, шагом `step_id = "{trajectory_id}_{seq}_think"`, `start_ms = timestamp_ms`, `end_ms = timestamp_ms + duration_ms.max(100)`, `duration_ms = duration_ms.max(100)` и эмитирует `AgentEvent::StepCompleted`.

  - **2. Генерация карточек вызова инструментов (ToolCall Cards)**:
    - Срабатывает, если в строке присутствует массив `tool_calls`.
    - Для каждого вызова анализирует аргументы инструмента `args`:
      - Если есть `CommandLine` $\rightarrow$ заголовок `"BASH: <первая_строка_команды_до_60_символов>"`, текст карточки сохраняет чистую команду.
      - Если есть `AbsolutePath` или `DirectoryPath` $\rightarrow$ заголовок `"<TOOL_NAME_UPPERCASE>: <путь>"`.
      - Если есть `toolAction` $\rightarrow$ берет текст действия `toolAction`.
      - Иначе $\rightarrow$ `"TOOL: <имя_инструмента>"`.
    - Формирует `ToolCallRecord`: `call_id = "{trajectory_id}_{seq}_call"`, `tool_name = tc.name`, статус `Completed`, `start_ms = timestamp_ms`, `end_ms = timestamp_ms + 150`, `duration_ms = 150`.
    - Создает `StepCard`: `step_id = "{trajectory_id}_{seq}_tool"`, тип `StepKind::ToolCall`, статус `Completed`, `intent_action_ru = "Инструмент: {tc.name}"`, `start_ms = timestamp_ms`, `end_ms = timestamp_ms + 150`, `duration_ms = 150` и эмитирует `AgentEvent::StepCompleted`.

  - **3. Запрос пользователя (UserPrompt)**:
    - Срабатывает при `entry_type == "USER_INPUT"`.
    - **Нормативное требование (решение SPEC.md §10.2, пункт 9)**: функция очистки пользовательского запроса обязана срезать **оба** служебных XML-тега — как открывающий `<USER_REQUEST>`, так и закрывающий `</USER_REQUEST>` (`content.trim().trim_start_matches("<USER_REQUEST>").trim_end_matches("</USER_REQUEST>").trim()`), чтобы исключить попадание закрывающего тега в заголовок и тело карточки пользователя `StepCard`.
    - Заголовок: `"User: <первые_50_символов>"`.
    - Создает `StepCard`: `step_id = "{trajectory_id}_{seq}_user"`, тип `StepKind::UserPrompt`, статус `Completed`, нулевая длительность (`duration_ms = 0`), `intent_action_ru = "Запрос пользователя"` и эмитирует событие.

  - **4. Вывод инструментов и фоновых задач (ToolResult)**:
    - Срабатывает при `entry_type == "GENERIC"` или `"SYSTEM_MESSAGE"`.
    - **Обнаружение завершения фоновых задач**:
      - Распознает паттерн уведомления планировщика: `Task id "..." finished with result:\n\n<result>\n\nLog: file:///...`
      - Вырезает чистый результат между маркером завершения и ссылкой на лог или закрывающим тегом `</SYSTEM_MESSAGE>`.
    - **Подгрузка усеченных логов**:
      - Если вывод содержит ссылки на логи задач: `Task logs are available at: file:///...` или `Log: file:///...`, извлекает путь к файлу.
      - Если файл существует на диске, считывает его полное содержимое и заменяет им усеченный результат.
    - Извлекает код возврата через `extract_exit_code_from_output`.
    - **Обогащение предыдущей карточки вызова (Tool Call Enrichment)**:
      - Проходит по ранее сгенерированным событиям в обратном порядке (`events.iter_mut().rev()`).
      - Находит последнюю карточку `ToolCall`, у которой `tool_call.output.is_none()`.
      - Заполняет `output`, проставляет `exit_code`. Если `exit_code != 0`, переводит статус инструмента и самой карточки в `StepStatus::Failed`.
    - Создает отдельную карточку `StepKind::ToolResult`: `step_id = "{trajectory_id}_{seq}_out"`, статус `Completed` (при `exit_code == 0` или отсутствии) либо `Failed`, заголовок `"Tool Output"`, нулевая длительность (`duration_ms = 0`), `intent_action_ru = "Результат инструмента"`.

  - **5. Ответ ассистента (AssistantText)**:
    - Срабатывает при `entry_type` равном `"PLANNER_RESPONSE"` или `"CHAT_MESSAGE"`, при наличии `content` и отсутствии `tool_calls`.
    - Заголовок: `"Assistant: <первые_50_символов>"`.
    - Создает карточку `StepKind::AssistantText`: `step_id = "{trajectory_id}_{seq}_msg"`, статус `Completed`, нулевая длительность (`duration_ms = 0`), `intent_action_ru = "Ответ ассистента"`.
  - Обновляет `prev_step_time_ms = Some(timestamp_ms)` для расчета времени размышлений следующего шага.

---

### 4.4. Модуль сканирования задач субагентов (`tasks.rs`)

`AntigravityTaskScanner` отвечает за сбор CoT-рассуждений, выполняемых субагентами в фоновых потоках:

- `is_service_timer_noise(s: &str) -> bool`:
  - Проверяет подстроки: `"check if "`, `"has completed"`, `"scheduled one-shot timer"`, `"expected to fire at"`, `"early termination:"`, `"still waiting. remaining time:"`.
  - При обнаружении возвращает `true` — такой фрагмент категорически отбрасывается.

- `scan_dir(tasks_dir: &Path, trajectory_id: &str) -> Vec<AgentEvent>`:
  - Сканирует все файлы с расширением `.log` в папке `.system_generated/tasks/`.
  - Вызывает `parse_task_file` для каждого файла и объединяет события.

- `parse_task_file(path: &Path, trajectory_id: &str) -> Vec<AgentEvent>`:
  - Читает файл целиком. Если пуст — возвращает пустой список.
  - **Жесткий фильтр таймеров**: если файл содержит `"Successfully scheduled one-shot timer"` или одновременно `"Expected to fire at:"` и `"Prompt:"`, файл полностью отбрасывается без генерации событий.
  - Определяет временную метку: ищет самый ранний RFC-3339 таймстемп в тексте через `extract_earliest_timestamp`. Если не найден — берет время изменения файла (`mtime`).
  - **Сбор мыслей субагентов (4 шаблона парсинга)**:
    1. XML-теги: `(?s)<(?:thought|thinking)>(.*?)</(?:thought|thinking)>`
    2. Скобочные теги: `(?s)\[THOUGHT\](.*?)\[/THOUGHT\]`
    3. JSON-строки: строки `{...}`, содержащие поле `"thinking"` или `"thought"` (с извлечением `created_at` строки, если доступно).
    4. Префиксы в начале строки: `(?m)^(?:Thought|Thinking|Thinking Process):\s*(.+)$`
  - Для каждой уникальной мысли:
    - Проверяет `!is_service_timer_noise(th)`.
    - Заголовок: `"Подзадача CoT: <первые_50_символов>"`.
    - Синтезирует русский контекст через `CotSynthesizer`.
    - Создает `StepCard` с типом `StepKind::Reasoning`, шагом `step_id = "{trajectory_id}_{file_stem}_{idx}"` и эмитирует `AgentEvent::StepCompleted`.

---

### 4.5. Основной адаптер (`mod.rs`)

`AntigravityAdapter` координирует чтение баз SQLite, десериализацию Protobuf, слияние событий транскрипта и расчет телеметрии:

1. `new(db_path: &Path) -> Self`: создает экземпляр адаптера для указанной SQLite базы данных.
2. `open_ro(&self) -> Result<Connection, AntigravityError>`:
   - Открывает соединение SQLite в режиме чтения: `file:<path>?mode=ro&_journal_mode=WAL&_busy_timeout=3000`.
   - Флаги открытия: `SQLITE_OPEN_READ_ONLY | SQLITE_OPEN_URI | SQLITE_OPEN_NO_MUTEX`.
   - Выставляет прагмы инварианта INV-01: `query_only = ON; wal_autocheckpoint = 0; busy_timeout = 3000; read_uncommitted = ON; mmap_size = 0;`.
3. `is_real_schema(conn: &Connection) -> bool`:
   - Выполняет `PRAGMA table_info(trajectory_meta)` и проверяет наличие столбца `cascade_id`.
4. `scan_recent_sessions(limit: usize) -> Result<Vec<AgentSession>, AntigravityError>`:
   - Получает список баз через `AntigravityLocator::list_recent_conversation_dbs(limit)`.
   - Загружает метаданные из `conversation_summaries.db` через `AntigravityLocator::read_conversation_summaries_metadata()`.
   - Загружает сессии через `load_trajectories_with_meta`.
   - **Сборка графа субагентов**: группирует дочерние сессии по их `parent_id` и заполняет массив `subagent_ids` у родительской сессии.
   - **Наследование рабочего каталога**: если у дочерней сессии рабочая директория равна дефолтному `"Conversations"`, а у ее родителя задан конкретный путь проекта — дочерняя сессия наследует путь родителя.
5. `load_trajectories(&self) -> Result<Vec<AgentSession>, AntigravityError>`:
   - Загружает метаданные из `conversation_summaries.db` и вызывает `self.load_trajectories_with_meta(&meta_map)`.
6. `load_trajectories_with_titles(&self, _titles_map: &std::collections::HashMap<String, String>) -> Result<Vec<AgentSession>, AntigravityError>`:
   - *(в коде заглушка)*: игнорирует переданный `_titles_map` и напрямую делегирует вызов в `self.load_trajectories()`.
7. `load_trajectories_with_meta(&self, meta_map: &std::collections::HashMap<String, crate::adapters::antigravity::discovery::AntigravityConversationMeta>) -> Result<Vec<AgentSession>, AntigravityError>`:
   - Если путь указывает на директорию — вызывает `scan_recent_sessions(0)`.
   - **В реальной схеме Antigravity**:
     - Читает `trajectory_id` и `cascade_id` из `trajectory_meta`.
     - **Идентификатор сессии `id`**: строго разрешается в следующем приоритете:
       1. Непустой `cascade_id` из базы.
       2. Имя `.db` файла на диске (`file_stem`).
       3. Непустой `trajectory_id`.
       4. Fallback: `"cascade"`.
     - Извлекает метаданные из `meta_map` по ключам `cascade_id`, `id`, `trajectory_id`.
     - **Поиск родителя для побочных вопросов**: если `parent_id` не найден в `conversation_summaries`, читает бинарный блоб из `parent_references`. Ищет подстроку `"2$"`, извлекает 36-символьный UUID и валидирует наличие ровно 4 дефисов (`'-'`) и длину 36 символов.
     - **Защита от петель самореференции (INV-08)**: если извлеченный UUID родителя совпадает с собственным `id` или `cascade_id`, он отбрасывается (`parent_id = None`).
     - **Извлечение рабочей директории**: читает блоб `trajectory_metadata_blob` с `id = 'main'`, ищет подстроку `"file:///"`. Приоритет отдается декодированному пути из `conversation_summaries`, затем пути из блоба, затем `"Conversations"`.
     - **Человекочитаемый заголовок**:
       1. Заголовок/превью из `conversation_summaries.db`.
       2. Первая строка первого пользовательского запроса из `transcript.jsonl`.
       3. Заголовок первого декодированного Protobuf-шага из таблицы `steps` (исключая `[Streaming Step]` и начинающиеся с `"Execute "`).
       4. Fallback: `"Cascade <первые_8_символов_cascade_id>"`.
       - **Очистка побочных сессий (Side Questions)**: если заголовок содержит `"This is a side question from the user"`, вырезает суть вопроса после `"Here is the question:"`, берет первую строку до 60 символов и формирует заголовок `"Вопрос: <текст>"`. Если строка вопроса пуста или разделитель не найден, возвращается fallback-заголовок `"Уточняющий вопрос"`.
     - **Временные метки**: берет $\max(\text{mtime}(db), \text{mtime}(wal_{>0}))$. При этом `wal_path` учитывается только если размер файла больше 0 байт (нулевой файл WAL после чекпоинта игнорируется). Время создания — из метаданных файловой системы (`created() || modified() || updated_at_ms`).
     - **Жизненный цикл `lifecycle`**: если $\text{now} - \text{updated\_at\_ms} < 15\text{ минут}$, сессия считается `SessionLifecycle::Active`, иначе `SessionLifecycle::Archived`.
     - **Фильтр прерванных каскадов (ABORT-01)**: проверяет `SELECT COUNT(*) FROM steps`. Если `step_count == 0`, сессия отбрасывается (возвращается пустой вектор).
     - Вычисляет метрики токенов через `calculate_token_metrics(&id)`.
     - Создает и возвращает `AgentSession` (`engine = AgentEngine::Antigravity`, `agent_role = "gemini-antigravity"`, `model_id = "gemini-2.0-flash"`, `provider_id = "google"`, `cost_usd = None`, `tokens_per_sec = 0.0`, `context_fullness_ratio = None`, `subagent_ids = Vec::new()`). *Примечание:* значение `model_id: "gemini-2.0-flash"` (как и `"gemini-2.0"` в синтетической ветке) является деталью старой реализации адаптера, а не подтверждённым именем модели из сессии и не нормативным требованием для переписывания. Целевое поведение `model_id` при неизвестной модели в Antigravity остаётся открытым вопросом.
   - **В синтетической схеме для тестов**:
     - Читает строки `trajectory_meta`: `trajectory_id`, `agent_id`, `title`, `status`, `created_at_ms`, `updated_at_ms`.
     - Создает `AgentSession` (`agent_role = "antigravity-agent"`, `model_id = "gemini-2.0"`, `provider_id = "google"`, `working_directory = ""`).
8. `calculate_trajectory_tokens(&self, trajectory_id: &str) -> Result<TokenUsage, AntigravityError>`:
   - Вызывает `calculate_token_metrics(trajectory_id)` и возвращает накопительную структуру `TokenUsage` (`cumulative`).
9. `calculate_token_metrics(&self, trajectory_id: &str) -> Result<(TokenUsage, TokenUsage), AntigravityError>`:
   - Возвращает кортеж: `(session_cumulative_tokens, active_context_tokens)`.
   - **Реальная схема Antigravity**:
     - Читает общий размер и количество шагов: `SELECT COALESCE(SUM(size), 0), COUNT(*) FROM gen_metadata`.
     - **Накопительные токены (`cumulative`)**:
       - `input = total_size / 4` (эвристика 4 байта на токен)
       - `output = gen_count * 150`
       - `cache_read = input / 3`
       - `total = input + output`
       - `breakdown = DetailedTokenBreakdown { system: 0, messages: input, tool_calls: 0, thinking: 0, total: total }`
     - **Токены активного контекста (`active_context`)**:
       - Ищет размер шага с системным контекстом: `SELECT COALESCE(size, 0) FROM gen_metadata WHERE size > 5000 ORDER BY idx DESC LIMIT 1`. Если таких шагов нет — берет последний шаг: `SELECT COALESCE(size, 0) FROM gen_metadata ORDER BY idx DESC LIMIT 1`.
       - `active_input = if last_step_size > 0 { last_step_size / 4 } else { cum_input / gen_count.max(1) }`
       - `active_output = 1200` (фиксированный резерв буфера генерации ответа)
       - `active_total = active_input + active_output`
       - `active_cache = active_input / 3`
       - `breakdown = DetailedTokenBreakdown { system: 0, messages: active_input, tool_calls: 0, thinking: 0, total: active_total }`
   - **Синтетическая схема для тестов**:
     - `cumulative`: `SUM(prompt_tokens)`, `SUM(completion_tokens)`, `SUM(cached_tokens)` по шагам траектории из `gen_metadata JOIN steps`.
     - `active_context`: те же поля для шага с максимальным `step_index` траектории (`ORDER BY s.step_index DESC, s.created_at_ms DESC LIMIT 1`).
10. `load_events_for_trajectory(&self, trajectory_id: &str) -> Result<Vec<AgentEvent>, AntigravityError>`:
    - Вызывает `self.poll_events_after(trajectory_id, 0)`.
11. `resolve_tasks_dir(&self, cascade_id: &str) -> Option<PathBuf>`:
    - Разрешает путь к каталогу фоновых задач субагентов, проверяя 4 кандидата:
      1. `AntigravityLocator::locate_tasks_dir(cascade_id)`
      2. `self.db_path.parent().and_then(|p| p.parent()).map(|gp| gp.join("brain").join(cascade_id).join(".system_generated").join("tasks"))`
      3. `self.db_path.parent().map(|p| p.join(".system_generated").join("tasks"))`
      4. `self.db_path.parent().map(|p| p.join(cascade_id).join(".system_generated").join("tasks"))`
12. `poll_events_after(&self, trajectory_id: &str, last_seq: u64) -> Result<Vec<AgentEvent>, AntigravityError>`:
    - Извлекает `cascade_id` из `db_path.file_stem()` или `trajectory_meta.cascade_id`.
    - **1. Основной канонический источник**: парсинг транскрипта `transcript_full.jsonl` / `transcript.jsonl` через `AntigravityTranscriptParser::parse_file(&t_path, trajectory_id, 0)`.
    - **2. Инкрементальный SQLite-хвост (Live Tail)**:
      - Считывает шаги из таблицы `steps` с `idx > max_transcript_idx` (`ORDER BY idx ASC`).
      - Временная метка шага: $\text{step\_time} = \text{base\_time\_ms} + (\text{idx} \times 350\text{ мс})$.
      - Декодирует полезную нагрузку Protobuf через `AntigravityStepProto::decode_lossy`.
      - **Карточка рассуждений (`Reasoning`)**: если `proto.thought.is_some()`, очищает строку от псевдо-заголовков (с fallback на строку 2), берет превью до 60 символов, вызывает `CotSynthesizer::synthesize`, формирует `step_id = "{trajectory_id}_{idx}_think"`, `duration_ms = 100` и эмитирует событие `StepCompleted`.
      - **Карточка вызова инструмента (`ToolCall`)**: если `proto.tool_name.is_some()`, создает `ToolCallRecord` (`call_id = "{trajectory_id}_{idx}_call"`, `duration_ms = 150`, интервал `[step_time + 50, step_time + 200]`), создает `StepCard` с `step_id = "{trajectory_id}_{idx}_call"` и эмитирует `StepCompleted`.
      - **Карточка текста (`AssistantText`)**: если нет ни мыслей, ни вызова инструмента, создает карточку `StepKind::AssistantText` (`step_id = "{trajectory_id}_{idx}_text"`, `duration_ms = 150`).
    - **3. Fallback для синтетической схемы (Unit-тесты)**:
      - Загружает шаги `WHERE trajectory_id = ?1 AND step_index >= 0 ORDER BY step_index ASC, created_at_ms ASC`.
      - Декодирует через `AntigravityStepProto::decode(&step.step_payload)`.
      - **Нормативное требование (решение SPEC.md §10.2, пункт 10)**: карточка шага получает `StepKind::ToolCall` **только при фактическом наличии вызова инструмента** (`proto.tool_name.is_some()`). Шаги, содержащие только рассуждения модели (`proto.thought.is_some()`), обязаны получать тип `StepKind::Reasoning`. Шаги без инструментов и мыслей получают `StepKind::AssistantText`. Безусловный статус `ToolCall` запрещен.
    - **4. Подмешивание мыслей субагентов**: ищет каталог задач через `self.resolve_tasks_dir(&cascade_id)` и добавляет события через `AntigravityTaskScanner::scan_dir(&tasks_dir, trajectory_id)`.
    - **5. Хронологическая сортировка (INV-06)**: сортирует события по `timestamp_ms`, а при совпадении таймстемпов — по `card.step_id`.
    - **6. Монотонная переиндексация**: переназначает `sequence_id = 1..N` и `card.step_index = 1..N`.
    - **7. Фильтрация**: отсекает события с `sequence_id <= last_seq`.

---

### 4.6. IPC Команды и маршрутизация (`commands/antigravity.rs`)

Взаимодействие интерфейса Tauri с бэкендом адаптера организовано через специализированные IPC-команды и общий резолвер сессий:

1. `ANTIGRAVITY_CACHE: LazyLock<RwLock<HashMap<String, PathBuf>>>`:
   - Потокобезопасный кэш путей к базам сессий. Позволяет избежать повторного сканирования файловой системы при частых опросах событий.

2. `find_antigravity_db(session_id: &str) -> Option<PathBuf>`:
   - **Guard Clause**: немедленно возвращает `None`, если префикс сессии указывает на другого агента (`ses_`, `session_`, `cline_`, `roo_`, `cursor_`).
   - Проверяет кэш в памяти `ANTIGRAVITY_CACHE`. Если путь существует на диске — возвращает его.
   - Ищет прямой файл `<conversations_dir>/<session_id>.db`. Если найден — кэширует и возвращает.
   - Иначе сканирует все базы через `AntigravityLocator::list_recent_conversation_dbs(0)`, загружает сессии и наполняет кэш по обоим ключам (`s.id` и `s.project_id`).

3. `get_antigravity_session_aggregate(session_id: String) -> Result<SessionAggregateResponse, String>`:
   - IPC-команда Tauri (`#[tauri::command]`).
   - Находит базу через `find_antigravity_db`.
   - Загружает сессию `AgentSession`, полный список событий `events` и расчетные токены `total_tokens`.
   - **Нормативное требование (решение SPEC.md §11.1, вопрос 4)**: в поле `subagents: Vec<AgentSession>` возвращаются базовые заголовки дочерних сессий-субагентов (полученные фильтрацией по `parent_id == session.id` или поиском по `session.subagent_ids`), а полный массив событий каждого дочернего агента не бандлится в общий ответ, а загружается клиентом лениво по его ID при необходимости. Заглушка с пустым `subagents: Vec::new()` подлежит замене на возврат реальных заголовков дочерних сессий. Поле `export_stats` возвращает `None` (заполняется только при процедуре экспорта).

4. `poll_antigravity_session_events(session_id: String, after_sequence_id: u64) -> Result<Vec<AgentEvent>, String>`:
   - IPC-команда инкрементального поллинга.
   - Вызывает `adapter.poll_events_after(&session_id, after_sequence_id)`.

5. Глобальные команды в `src-tauri/src/commands/mod.rs`:
   - `get_antigravity_db_status() -> Result<AntigravityDbStatus, String>`:
     - Проверяет директорию сессий через `AntigravityLocator::locate_conversations_dir()`.
     - При нахождении считает количество баз через `AntigravityLocator::list_recent_conversation_dbs(0).len()`.
     - Возвращает `AntigravityDbStatus { found: bool, path: Option<String>, session_count: usize }`.
   - `get_antigravity_sessions() -> Result<Vec<AgentSession>, String>`: выполняет полный скан и возвращает все сессии Antigravity через `AntigravityAdapter::scan_recent_sessions(0)`.
   - `get_all_sessions()`: объединяет сессии всех агентов, вызывая `get_antigravity_sessions().await` с сохранением частичных ошибок в `errors` без падения общего списка.

6. Интеграция в диспетчер маршрутов `commands/session_resolver.rs`:
   - При регистрации сессии Antigravity создается маршрут `SessionEngineRoute::Antigravity(PathBuf)`.
   - Все вызовы `load_session_events_routed`, `poll_session_events_routed` и универсального разрешения сессий адресуются напрямую к данному адаптеру.

---

## 5. Поведение пользовательского интерфейса (UI Integration)

Хотя Part 03 является серверным Rust-адаптером, он формирует данные под строгие контракты фронтенда:

1. **Отображение карточек сессий (`AgentTile`, `SessionSelector`)**:
   - `engine`: `"antigravity"`.
   - `agentRole`: синий бейдж `gemini-antigravity`.
   - `modelId`: `"gemini-2.0-flash"` (деталь текущей реализации; целевое поведение при невозможности извлечь модель из сессии Antigravity требует решения пользователя).
   - `workingDirectory`: чистый путь к рабочей директории проекта, извлеченный из метаданных `conversation_summaries.db` (либо унаследованный от родительской сессии).
   - `title`: человекочитаемый заголовок каскада (очищенный от технических префиксов и шаблонов побочных вопросов).
   - `lifecycle`: бейджи `ACTIVE` (зеленый пульсирующий) для сессий, обновленных менее 15 минут назад, или `ARCHIVED` (серый).
   - `subagent_ids`: дерево иерархии субагентов формируется на фронтенде по массиву идентификаторов дочерних сессий.

2. **Отображение мыслей CoT (`CotViewer`, `ReasoningCard`)**:
   - Заголовки карточек показывают расчетное время размышления: *"Thought for 15s: Searching the project status file..."*.
   - Краткое резюме на русском языке: поле `humanThoughtRu` выводится акцентным шрифтом над блоком скрытых мыслей.
   - Действие/намерение: `intentActionRu` отображается в виде тега действия (например, *"Анализ статуса проекта"*).

3. **Отображение терминала и инструментов (`VirtualTerminal`, `InlineDiffViewer`)**:
   - Карточки `ToolCall` для команд терминала получают префикс `BASH: <команда>`.
   - При обнаружении кода возврата (`exit_code != 0`) карточка и вывод инструмента окрашиваются в красный цвет ошибки (`StepStatus::Failed`).

4. **Телеметрия контекстного окна (`ContextGauge`)**:
   - Фронтенд разделяет `activeContextTokens` (текущая загрузка окна модели, рассчитываемая по последнему шагу) и `sessionCumulativeTokens` (накопленный биллинговый трафик за всю историю сессии). Это предотвращает ложную индикацию 100% переполнения контекста для длинных сессий.
   - Инвариант `costUsd = null`: спидометр стоимости в интерфейсе показывает честное значение `—` без галлюцинаций цен.

---

## 6. Конфигурация, пути на файловой системе и окружение

### Пути на различных операционных системах:

| Сущность | Windows | macOS / Linux / WSL | Переменная окружения (Override) |
|---|---|---|---|
| Директория сессий (`conversations/`) | `%USERPROFILE%\.gemini\antigravity\conversations\` | `$HOME/.gemini/antigravity/conversations/` | `ANTIGRAVITY_CONVERSATIONS_DIR` |
| Резервный путь Windows | `%APPDATA%\Antigravity\conversations\` | — | — |
| База сводок (`conversation_summaries.db`) | `%USERPROFILE%\.gemini\antigravity\conversation_summaries.db` | `$HOME/.gemini/antigravity/conversation_summaries.db` | `ANTIGRAVITY_SUMMARIES_DB` |
| Каталог транскриптов (`logs/`) | `%USERPROFILE%\.gemini\antigravity\brain\<cascade_id>\.system_generated\logs\` | `$HOME/.gemini/antigravity/brain/<cascade_id>/.system_generated/logs/` | — |
| Каталог задач субагентов (`tasks/`) | `%USERPROFILE%\.gemini\antigravity\brain\<cascade_id>\.system_generated\tasks\` | `$HOME/.gemini/antigravity/brain/<cascade_id>/.system_generated/tasks/` | — |

---

## 7. Межмодульные связи и зависимости

```
                     ┌────────────────────────────────────────┐
                     │    Antigravity Locator & Discovery     │
                     │  (ENV, %USERPROFILE%, conversation_db) │
                     └───────────────────┬────────────────────┘
                                         │ PathBuf
                                         ▼
                     ┌────────────────────────────────────────┐
                     │          AntigravityAdapter            │
                     └─────┬─────────────┬──────────────┬─────┘
                           │             │              │
        Zero-Lock SQLite   │             │ JSONL        │ .log
                           ▼             ▼              ▼
           ┌──────────────────┐  ┌──────────────┐  ┌──────────────────┐
           │   SQLite Reader  │  │  Transcript  │  │   TaskScanner    │
           │ (steps, meta,    │  │    Parser    │  │ (Noise filter:   │
           │  gen_metadata)   │  │  (CoT, steps)│  │  service timers) │
           └────────┬─────────┘  └───────┬──────┘  └────────┬─────────┘
                    │ BLOB bytes         │                  │
                    ▼                    │                  │
           ┌──────────────────┐          │                  │
           │  Protobuf Wire   │          │                  │
           │     Decoder      │          │                  │
           │ (Tags 5, 20, 140)│          │                  │
           └────────┬─────────┘          │                  │
                    │                    │                  │
                    └──────────────┬─────┴──────────────────┘
                                   │ Raw events
                                   ▼
                     ┌────────────────────────────┐
                     │ Chronological Sort (INV-06)│
                     │ Monotonic Sequence (1..N)  │
                     └─────────────┬──────────────┘
                                   │ AgentEvent / AgentSession
                                   ▼
                     ┌────────────────────────────┐
                     │      Session Resolver      │
                     │   & Tauri IPC (Part 08)    │
                     └─────────────┬──────────────┘
                                   │ IPC JSON
                                   ▼
                     ┌────────────────────────────┐
                     │ React 19 Frontend (Part 09)│
                     └────────────────────────────┘
```

### Зависимости:
- **Что берет из других модулей**:
  - `crate::domain::model` (Part 01): канонические структуры `AgentSession`, `StepCard`, `StepKind`, `StepStatus`, `TokenUsage`, `DetailedTokenBreakdown`, `ToolCallRecord`, `StructuredStepContext`, `SessionLifecycle`, `AgentEngine`.
  - `crate::domain::events::AgentEvent` (Part 01): события жизненного цикла шагов `StepCompleted`.
  - `crate::adapters::cot_synthesizer::CotSynthesizer` (Part 04): модуль эвристического анализа и синтеза мыслей CoT на русском языке.
  - `rusqlite` и `OpenFlags` (Zero-Lock доступ): открытие WAL без захвата блокировок.
  - `crate::commands::types::{AntigravityDbStatus, SessionAggregateResponse}`.
- **Что отдает во внешние модули**:
  - Экспортирует публичный интерфейс `AntigravityAdapter`, `AntigravityLocator`, `AntigravityStepProto`, `AntigravityTranscriptParser`, `AntigravityTaskScanner`.
  - Предоставляет IPC-команды `get_antigravity_session_aggregate`, `poll_antigravity_session_events`, `get_antigravity_db_status`, `get_antigravity_sessions` для регистрации в Tauri builder (`lib.rs`).
  - Регистрирует маршруты `SessionEngineRoute::Antigravity(PathBuf)` в `commands::session_resolver` для универсального доступа к событиям любой сессии.

### Разрешенные архитектурные вопросы и кросс-модульные контракты:
1. **Разрешение дочерних сессий в `SessionAggregateResponse.subagents` (решение SPEC.md §11.1, вопрос 4)**:
   - Вопрос закрыт нормативным решением архитектора: агрегатор Antigravity (`get_antigravity_session_aggregate`) обязан возвращать в поле `subagents: Vec<AgentSession>` базовые заголовки (`AgentSession`) дочерних сессий, зарегистрированных в `session.subagent_ids` (или фильтром по `parent_id == session.id`).
   - Полный массив событий каждого дочернего агента не бандлится принудительно в массив `events` родительской сессии, а загружается клиентом (фронтендом) лениво и независимо по идентификатору дочерней сессии через `load_session_events` / `poll_antigravity_session_events`. Это исключает дублирование данных и перегрузку UI.

---

## 8. Граничные случаи, обработка ошибок и безопасность

1. **Повреждение потока Protobuf (Stream Truncation)**:
   - В процессе работы агента шаг может записываться в WAL порциями. Метод `decode_lossy` перехватывает `UnexpectedEof` и частично считывает поля до точки обрыва, предотвращая краш UI при активной генерации.
2. **Бинарный мусор в мыслях**:
   - Протокольные бинарные пакеты Antigravity могут содержать непечатные байты (`0x00..0x08`, `0x10..0x1F`). Метод `is_valid_thought_chunk` отбрасывает такие строки, предотвращая поломку верстки и ANSI-терминала.
3. **Пустые и прерванные каскады (Zero Steps)**:
   - При сбое старта Gemini создается файл `.db`, но таблица `steps` остается пустой. Адаптер явно проверяет `step_count == 0` и исключает подобные сессии из выдачи (`ABORT-01`).
4. **Конкурентные контрольные точки SQLite WAL**:
   - Если файл `.db-wal` имеет нулевой размер, это означает, что SQLite только что завершил операцию чекпоинта. Адаптер игнорирует нулевой WAL, избегая искажения времени последней модификации сессии.
5. **Безопасность файловой системы**:
   - При чтении путей из `workspace_uris` и логов задач пути валидируются на существование (`path.is_file()`), исключая инъекции произвольных системных файлов.
   - Декодирование URI защищено от сбоев URL-экранирования через fallback на исходную подстроку.
