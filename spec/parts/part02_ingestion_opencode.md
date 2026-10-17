# Спецификация Part 02: Ingestion Adapter — OpenCode (WAL & JSON Import)

> **Назначение документа**: Эталонная архитектурная и техническая спецификация для реализации с нуля подсистемы сбора данных (ingestion), инкрементального чтения SQLite WAL и однофайлового JSON-импорта сессий агентного движка OpenCode. Документ содержит исчерпывающее описание структур данных, алгоритмов, контрактов IPC, правил валидации и интеграции с пользовательским интерфейсом.

---

## 1. Назначение части и архитектурный контекст

Подсистема **Part 02 (Ingestion Adapter — OpenCode)** отвечает за извлечение, парсинг, нормализацию, сборку DAG-иерархии и связывание данных сессий агентного движка **OpenCode** (десктопный и CLI-агент `opencode`).

Подсистема обеспечивает два независимых канала поставки данных:
1. **Канал локальной живой базы данных (`opencode.db`)**: инкрементальное реактивное считывание таблиц SQLite через Zero-Lock WAL-механизм с авто-обнаружением пути к БД в ОС и поддержкой как канонической схемы OpenCode v1 (`data` JSON / `ROW_NUMBER() OVER`), так и устаревшей реляционной схемы (`part_type` / `payload`).
2. **Канал однофайлового импорта JSON-экспорта (`.json`)**: прием внешних дамп-файлов сессий OpenCode (произведенных через `opencode export` / CLI-экспорт), валидация целостности графа сообщений и частей, атомарное сохранение на диск в директорию профиля пользователя с защитой от сбоев записи через `.tmp`, кэширование в памяти `IMPORT_CACHE`, защита от коллизий с локальной базой данных (`find_local_collision`), вычисление полного покрытия исходов маппера (`ImportCoverage`) и строгая классификация полей (`USED_FIELDS`, `IGNORED_FIELDS`, `unknown_fields`).

### Ключевые зоны ответственности:
- **Авто-локация базы данных (`OpenCodeDbLocator`)**: кроссплатформенный детерминированный поиск `opencode.db` с приоритетом: явная переменная окружения `OPENCODE_DB_PATH`, каталог профиля пользователя (`USERPROFILE`), домашняя папка POSIX/WSL (`HOME`) и системная папка `%LOCALAPPDATA%`.
- **Построение DAG-иерархии сессий (`SessionDagAssembler`)**: восстановление ориентированного ациклического графа субагентов по внешним ключам `parent_id`, автоматическое назначение ролей (`orchestrator` / `subagent`) и расчет жизненного цикла (`Active` / `Archived`) на основе 15-минутного порога активности от `updated_at`.
- **Полиморфный разбор частей OpenCode (`OpenCodePart`)**: десериализация всех 7 типов полезной нагрузки (`step-start`, `reasoning`, `tool`, `patch`, `step-finish`, `text`, `compaction`, `file`), а также отказоустойчивая изоляция неизвестных типов (`unknown`).
- **Нормализация состояния инструментов (`normalize_tool_state`)**: сквозное объединение плоских полей инструмента с вложенным объектом рантайм-состояния `RawToolState` (аргументы, выводы терминала, ошибки, статусы исполнения и unified diff патчи).
- **Маппинг в канонические события домена (`OpenCodeEventMapper`)**: преобразование частей OpenCode в универсальные `AgentEvent` (`StepStarted`, `StepCompleted`, `CompactionOccurred`) с формированием карточек шагов `StepCard`, вызовом легковесного синтезатора мыслей `CotSynthesizer` (<1 мс) и каноническим форматированием заголовков инструментов.
- **Инвариантный расчет покрытия импорта (D21)**: фиксация исходов маппера для каждой части (`PartOutcome::Mapped` либо `PartOutcome::Skipped`) со строгим балансом `parts_total == mapped + sum(skipped)` и строгим равенством множеств `outcome_part_ids == input_part_ids`.
- **Атомарное хранилище импортированных сессий на диске (D17)**: сохранение оригинальных JSON-дампов по пути `%LOCALAPPDATA%\ai.opencode.observability.inspector\imported_sessions\opencode\<id>.json` с транзакционным переименованием `.tmp` -> `.json` и мгновенной очисткой временных файлов при ошибках.
- **Двухуровневое кэширование и быстрый роутер (D14, `IMPORT_CACHE` & `find_imported_path`)**: проверка наличия импортированного файла без чтения с диска и повторного парсинга, валидация по `SystemTime` модификации и размеру `len`.
- **IPC-команды и UI-интеграция**: реализация эндпоинтов `get_opencode_db_status`, `get_opencode_sessions`, `import_opencode_session_json`, внедрение в общий список `get_all_sessions`, компонент кнопки импорта в шапке `SessionSelector`, алерт ошибок и подавление поллинга для статических архивов (D18).

---

## 2. Архитектурные требования и инварианты

| ID | Название инварианта | Формулировка правила | Реализация в Part 02 |
|---|---|---|---|
| **INV-01** | Zero-Lock SQLite Concurrency | Все подключения к `opencode.db` открываются исключительно в режиме `mode=ro` с прагмами `PRAGMA query_only = ON; wal_autocheckpoint = 0; busy_timeout = 3000; read_uncommitted = ON`. Запрещено вызывать чекпоинты WAL или открывать транзакции на запись. | `src-tauri/src/adapters/opencode/mod.rs` (`open_ro`) |
| **INV-03** | Fail Loudly & No Silent Fallbacks | При обнаружении поврежденного JSON, несоответствия `sessionID`, дубликатов part ID или отсутствия времени сообщений в JSON-экспорте парсер обязан выбрасывать явную структурированную ошибку (`OpenCodeParseError::ExportIntegrity` / `ExportJsonInvalid`). Запрещено подменять ошибки пустыми заглушками, дефолтными сессиями или синтетическими моками (SPEC.md §9 INV-03). | `src-tauri/src/adapters/opencode/json_import.rs`, `commands/opencode_import.rs` |
| **INV-04** | Honest Empty State | При отсутствии базы данных `opencode.db` или отсутствии импортированных файлов бэкенд возвращает статус `found: false`, `session_count: 0` и пустой список `[]`. Запрещено инжектировать мок-сессии (SPEC.md §9 INV-04). | `src-tauri/src/commands/mod.rs` (`get_opencode_db_status`, `get_opencode_sessions`) |
| **RULE-08** | Anti-Synthetic Protocol & Real Fixtures | Тестирование адаптера и импорта строится на захваченных из рантайма OpenCode реальных экспортах (фикстура A: `opencode_session_export_real.json`, фикстура B: `opencode_session_export_foreign.json`) и живой базе SQLite (правило `.agents/rules/invariants.md`). | `src-tauri/tests/opencode_json_import_test.rs`, `tests/fixtures/local/` |
| **INV-12** | Model-Agnostic Telemetry | Стоимость сессии `cost_usd` всегда принудительно выставляется в `None` (`null`), даже если поле `cost` присутствует в JSON-экспорте. Окно контекста и процент заполнения не выводятся из имени модели (`context_fullness_ratio = None`, `context_window = None`). | `src-tauri/src/adapters/opencode/dag.rs`, `json_import.rs` |
| **D14** | Fast Import Resolver | Проверка принадлежности сессии импортированному хранилищу выполняется через прямое обращение `find_imported_path(&dir, id)` по имени файла `{id}.json` без сканирования всей директории и без парсинга JSON. | `src-tauri/src/commands/session_resolver.rs`, `opencode_import.rs` |
| **D16** | Local Collision Rejection & Priority | Если импортируемая сессия уже существует в локальной базе `opencode.db`, операция импорта `import_session_into` отклоняется с ошибкой. Если при сканировании диска в `get_all_sessions` найдена коллизия ID, приоритет отдается локальной копии из БД, а в `adapter_errors` пишется предупреждение. | `src-tauri/src/commands/opencode_import.rs` (`find_local_collision`), `commands/mod.rs` |
| **D17** | Atomic File Persistence with Cleanup | Сохранение JSON на диск выполняется строго по схеме: запись во временный файл `{id}.json.tmp` -> атомарный `rename` в `{id}.json`. В случае ошибки записи или переименования `.tmp` файл гарантированно удаляется (`let _ = fs::remove_file`). Исходные байты сохраняются без повторной сериализации. | `src-tauri/src/commands/opencode_import.rs` (`save_parsed`) |
| **D18** | Static Archive Poll Suppression | Импортированные сессии являются статическими архивными снимками. В фоновом цикле синхронизации фронтенда (`useLiveOpenCodeSync.ts`) опрос дельт (`pollSessionEvents`) для сессий с `is_imported === true` полностью подавляется. | `src/hooks/useLiveOpenCodeSync.ts` (`importedIdsRef`) |
| **D21** | Strict Coverage Balance Invariant | Баланс частей сессии строго замкнут: `parts_total == mapped + sum(skipped.values())`. Расчет ведется строго на основе возвращенных маппером исходов `PartOutcome`. Множество ID в исходах `outcome_part_ids` обязано поэлементно совпадать с множеством входных ID `input_part_ids`. | `src-tauri/src/adapters/opencode/json_import.rs` |
| **D22** | Explicit Field Whitelist Classification | Все поля JSON-экспорта строго классифицируются: `USED_FIELDS` (читаются парсером), `IGNORED_FIELDS` (ровно 56 известных неиспользуемых полей с явным текстовым обоснованием у каждого) и 2 документированных префиксных вайлдкарда (`messages[].parts[].state.input.*`, `messages[].parts[].state.metadata.*`). Любое другое поле попадает в `unknown_fields`. | `src-tauri/src/adapters/opencode/json_import.rs` |

---

## 3. Модели данных и структуры (Data Structures & DTOs)

Все структуры сериализуются/десериализуются через `serde`. При взаимодействии с TypeScript используется трансформация имен полей в `camelCase`.

### 3.1. Реляционные схемы SQLite (`schema.rs`)

#### `RawSession`
Представляет строку таблицы `session` в SQLite (как для реальной схемы v1, так и для устаревшей схемы):
```rust
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize, Default)]
pub struct RawSession {
    pub id: String,                         // Первичный ключ сессии (например, "ses_683921abc")
    pub parent_id: Option<String>,          // Внешний ключ родительской сессии (None для корневого агента)
    pub project_id: String,                 // Идентификатор рабочего проекта
    pub title: String,                      // Название сессии агента
    pub directory: String,                  // Рабочая директория агента
    pub created_at: i64,                    // Таймстемп создания (мс или секунды Unix)
    pub updated_at: i64,                    // Таймстемп последней модификации
    #[serde(default)]
    pub agent: Option<String>,              // Имя агента (например, "build", "orchestrator")
    #[serde(default)]
    pub model: Option<String>,              // Идентификатор LLM-модели
    #[serde(default)]
    pub tokens_input: Option<i64>,          // Входные токены (если присутствуют в схеме)
    #[serde(default)]
    pub tokens_output: Option<i64>,         // Выходные токены
    #[serde(default)]
    pub tokens_reasoning: Option<i64>,      // Токены CoT
    #[serde(default)]
    pub compaction_count: Option<usize>,    // Количество событий сжатия контекста
}
```

#### `RawMessage`
Представляет строку таблицы `message`:
```rust
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct RawMessage {
    pub id: String,                         // Первичный ключ сообщения
    pub session_id: String,                 // Внешний ключ сессии
    pub role: String,                       // Роль ("user" | "assistant" | "system")
    pub created_at: i64,                    // Время создания сообщения
    pub model_id: Option<String>,           // ID модели для данного сообщения
    pub provider_id: Option<String>,        // Провайдер LLM (например, "anthropic")
}
```

#### `RawPart`
Представляет атомарную часть сообщения в таблице `part`:
```rust
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct RawPart {
    pub id: String,                         // Уникальный ID части ("prt_...")
    pub message_id: String,                 // Внешний ключ сообщения
    pub session_id: String,                 // Внешний ключ сессии
    pub part_type: String,                  // Тип части ("reasoning", "tool", "step-finish" или "data" в v1)
    pub payload: String,                    // JSON-строка полезной нагрузки (колонка data или payload)
    pub created_at: i64,                    // Таймстемп создания
    pub sequence_id: i64,                   // Порядковый номер в рамках сессии
    #[serde(default)]
    pub role: Option<String>,               // Роль сообщения (подтягивается через JOIN message)
}
```

---

### 3.2. Ошибки адаптера и парсинга (`parts.rs`)

#### `OpenCodeParseError`
Иерархия ошибок адаптера OpenCode:
```rust
#[derive(thiserror::Error, Debug)]
pub enum OpenCodeParseError {
    #[error("Failed to parse part payload for {part_id}: {error}")]
    PayloadDeserializationFailed {
        part_id: String,
        error: String,
        raw_payload: String,
    },
    #[error("Failed to read session export file {path}: {error}")]
    ExportIo { path: String, error: String },
    #[error("Session export is not valid JSON or does not match the expected shape: {error}")]
    ExportJsonInvalid { error: String },
    #[error("Session export integrity violation: {reason}")]
    ExportIntegrity { reason: String },
    #[error("Database query failed: {0}")]
    DatabaseError(#[from] rusqlite::Error),
}
```

> 📋 **Архитектурное требование к обработке ошибок парсинга (решение SPEC.md §10.2.6)**:
> Вариант `OpenCodeParseError::PayloadDeserializationFailed` в старой реализации являлся мертвым кодом: обе функции `parse_from_raw` и `parse_from_json_part` при сбое `serde_json` перехватывали ошибку и возвращали `Ok(PartPayload::Unknown)`.
> *Целевое требование*: сигнатура парсера сырых частей должна быть чистой функцией `parse_from_raw(raw: &RawPart) -> PartPayload` (без фиктивной обертки `Result`), а жесткие ошибки валидации и целостности (`ExportJsonInvalid`, `ExportIntegrity`, `ExportIo`) концентрируются строго в парсере файлов экспорта.

---

### 3.3. Полиморфный парсер частей (`parts.rs`)

#### `TokenUsageWire`
Десериализатор токенов, поддерживающий как плоский формат домена `TokenUsage`, так и специфичный формат БД OpenCode с вложенным объектом `cache`:
```rust
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(untagged)]
pub enum TokenUsageWire {
    Standard(TokenUsage),
    OpenCodeDb {
        #[serde(default)]
        input: u64,
        #[serde(default)]
        output: u64,
        #[serde(default)]
        reasoning: u64,
        #[serde(default)]
        cache: Option<CacheTokensWire>,
        #[serde(default)]
        total: u64,
    },
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, Default)]
pub struct CacheTokensWire {
    #[serde(default)]
    pub read: u64,
    #[serde(default)]
    pub write: u64,
}
```
- **Метод `into_token_usage(self) -> TokenUsage`**:
  Если `self` — `TokenUsageWire::Standard(tu)`, возвращается `tu`.
  Если `TokenUsageWire::OpenCodeDb`:
  - `(cache_read, cache_write)` извлекаются из `cache` (при `None` принимаются `(0, 0)`).
  - `effective_total = if total > 0 { total } else { input + output + reasoning }`.
  - Формируется `TokenUsage { input, output, reasoning, cache_read, cache_write, total: effective_total, breakdown: Default::default() }`.

#### `RawToolState`
Внутреннее состояние выполнения инструмента в runtime OpenCode:
```rust
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, Default)]
pub struct RawToolState {
    #[serde(default)]
    pub status: Option<String>,             // "completed" | "error" | "failed" | "running"
    #[serde(default)]
    pub input: Option<serde_json::Value>,   // Фактические аргументы инструмента
    #[serde(default)]
    pub output: Option<serde_json::Value>,  // Результат вывода инструмента
    #[serde(default)]
    pub error: Option<String>,              // Текст ошибки исполнения
    #[serde(default)]
    pub metadata: Option<serde_json::Value>,// Метаданные (например, {"diff": "..."})
}
```

#### `PartPayload`
Полиморфный enum с тегом `type` (`#[serde(tag = "type")]`), охватывающий все типы событий OpenCode:
```rust
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(tag = "type")]
pub enum PartPayload {
    #[serde(rename = "step-start", rename_all = "camelCase")]
    StepStart {
        #[serde(default)]
        step_index: u32,
        #[serde(default = "default_step_title")] // "Step Execution"
        title: String,
        #[serde(default)]
        timestamp_ms: Option<u64>,
    },
    #[serde(rename = "reasoning", rename_all = "camelCase")]
    Reasoning {
        #[serde(alias = "text")]
        thinking: String,                   // Мысли модели
        #[serde(default)]
        duration_ms: u64,
        #[serde(default)]
        time: Option<serde_json::Value>,
    },
    #[serde(rename = "tool", rename_all = "camelCase")]
    Tool {
        #[serde(alias = "callID", default)]
        call_id: String,
        #[serde(alias = "tool", default)]
        tool_name: String,
        #[serde(default)]
        arguments: serde_json::Value,
        #[serde(default)]
        output: Option<String>,
        #[serde(default)]
        error: Option<String>,
        #[serde(default)]
        diff: Option<String>,               // Unified diff изменений кода
        #[serde(default = "default_step_status")] // StepStatus::Completed
        status: StepStatus,
        #[serde(default)]
        state: Option<RawToolState>,        // Runtime-состояние из экспорта
    },
    #[serde(rename = "patch", rename_all = "camelCase")]
    Patch {
        #[serde(default)]
        hash: String,                       // Хэш коммита или снапшота
        #[serde(default)]
        files: Vec<String>,                 // Список затронутых файлов
    },
    #[serde(rename = "step-finish", rename_all = "camelCase")]
    StepFinish {
        #[serde(alias = "reason", default)]
        finish_reason: String,              // Например, "stop"
        #[serde(default)]
        tokens: TokenUsageWire,             // Потребленные токены
        #[serde(default)]
        duration_ms: Option<u64>,
        #[serde(default)]
        cost: Option<f64>,                  // Игнорируется по INV-12
    },
    #[serde(rename = "text", rename_all = "camelCase")]
    Text {
        #[serde(alias = "text")]
        content: String,                    // Текст сообщения
    },
    #[serde(rename = "compaction", rename_all = "camelCase")]
    Compaction {
        #[serde(default)]
        pre_tokens: u64,                    // Контекст до сжатия
        #[serde(default)]
        post_tokens: u64,                   // Контекст после сжатия
        #[serde(default)]
        reduction_percentage: f64,          // Процент сжатия
        #[serde(default)]
        summary: String,                    // Сводка сжатого контекста
        #[serde(default)]
        auto: Option<bool>,
        #[serde(default)]
        tail_start_id: Option<String>,
    },
    #[serde(rename = "file", rename_all = "camelCase")]
    File {
        #[serde(alias = "filename", default)]
        path: String,                       // Путь к файлу
        #[serde(default)]
        action: String,                     // "created" | "modified" | "deleted"
        #[serde(alias = "byteLength", default)]
        byte_length: usize,
        #[serde(default)]
        mime: Option<String>,
        #[serde(default)]
        url: Option<String>,
    },
    #[serde(rename = "unknown", rename_all = "camelCase")]
    Unknown {
        part_type: String,                  // Строковый идентификатор типа
        #[serde(default)]
        raw: serde_json::Value,             // Исходное JSON-дерево
    },
}
```

#### `OpenCodePart`
Распарсенная доменная сущность части сообщения:
```rust
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct OpenCodePart {
    pub id: String,
    pub message_id: String,
    pub session_id: String,
    pub sequence_id: u64,
    pub created_at_ms: u64,
    #[serde(default)]
    pub role: Option<String>,               // "user" | "assistant"
    pub payload: PartPayload,
}
```

- **`parse_from_raw(raw: &RawPart) -> Result<Self, OpenCodeParseError>`**:
  Парсит `raw.payload` в `PartPayload`. При ошибке парсинга извлекает поле `"type"` из JSON или `"unknown"` и конструирует `PartPayload::Unknown { part_type, raw }`. Вызывает `normalize_tool_state(&mut payload)`. Возвращает `Ok(OpenCodePart)`.
- **`parse_from_json_part(part_value: &serde_json::Value, part_id: &str, message_id: &str, session_id: &str, sequence_id: u64, created_at_ms: u64, role: Option<&str>) -> Result<Self, OpenCodeParseError>`**:
  Парсит `part_value` в `PartPayload`. При ошибке десериализации аналогично упаковывает в `PartPayload::Unknown`. Вызывает `normalize_tool_state(&mut payload)`. Возвращает `Ok(OpenCodePart)`.

---

### 3.4. Исходы маппинга и классификация покрытия (`events.rs`, `json_import.rs`)

#### `PartSkipReason`
Причина, по которой часть OpenCode не порождает отдельное событие шага `StepCard`:
```rust
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum PartSkipReason {
    StepFinishAggregated,
    PatchInDiffHistory,
    UnknownType(String),
}
```
Реализует `std::fmt::Display`:
- `StepFinishAggregated` -> `"step-finish: tokens only"`
- `PatchInDiffHistory` -> `"patch: snapshot only"`
- `UnknownType(t)` -> `"unknown_type: {t}"`

#### `PartOutcome` и `PartMappingResult`
Строгий результат обработки части маппером:
```rust
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(tag = "status", rename_all = "snake_case")]
pub enum PartOutcome {
    Mapped { event_ids: Vec<String> },
    Skipped { reason: PartSkipReason },
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PartMappingResult {
    pub part_id: String,
    pub outcome: PartOutcome,
}
```

#### `ImportCoverage`
Метрика полноты покрытия сессии при импорте:
```rust
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ImportCoverage {
    pub parts_total: usize,                                 // Общее количество частей
    pub mapped: usize,                                      // Число успешно смаппленных частей
    pub skipped: std::collections::BTreeMap<String, usize>, // Словарь пропущенных частей с причинами
    pub unknown_fields: Vec<String>,                        // Список нераспознанных путей полей
}
```

#### `FileDiffStats`
Статистика изменений файлов по диффам инструментов:
```rust
#[derive(Debug, Clone, PartialEq, Eq, Default, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct FileDiffStats {
    pub revisions: usize,   // Количество ревизий/правок (edit/multiedit)
    pub created: usize,     // Число созданных файлов (write)
    pub additions: usize,   // Количество добавленных строк (+)
    pub deletions: usize,   // Количество удаленных строк (-)
}
```

#### `ImportedOpenCodeSession`
Полный контейнер импортированной сессии:
```rust
#[derive(Debug, Clone)]
pub struct ImportedOpenCodeSession {
    pub session: AgentSession,
    pub parts: Vec<OpenCodePart>,
    pub outcomes: Vec<PartMappingResult>,
    pub total_tokens: TokenUsage,
    pub user_messages_count: usize,
    pub assistant_messages_count: usize,
    pub coverage: ImportCoverage,
}
```

---

## 4. Детальная спецификация модулей и алгоритмов

### 4.1. Авто-локация базы данных (`discovery.rs: OpenCodeDbLocator`)

#### Алгоритм `OpenCodeDbLocator::locate() -> Option<PathBuf>`
Поиск пути к канонической БД `opencode.db` выполняется строго по приоритетам:
1. **Переменная окружения `OPENCODE_DB_PATH`**:
   - Читается через `std::env::var("OPENCODE_DB_PATH")`.
   - Если задана и `PathBuf::from(&env_path).exists()` -> возвращается `Some(path)`.
2. **Профиль пользователя Windows (`USERPROFILE`)**:
   - Кандидат: `%USERPROFILE%\.local\share\opencode\opencode.db`.
   - Если существует -> возвращается данный путь.
3. **Домашняя директория POSIX / WSL (`HOME`)**:
   - Кандидат: `$HOME/.local/share/opencode/opencode.db`.
   - Если существует -> возвращается данный путь.
4. **Системный каталог локальных данных Windows (`LOCALAPPDATA`)**:
   - Кандидат: `%LOCALAPPDATA%\opencode\opencode.db`.
   - Если существует -> возвращается данный путь.
5. Если ни один кандидат не найден -> возвращается `None`.

---

### 4.2. Построение DAG и иерархии субагентов (`dag.rs: SessionDagAssembler`)

#### Алгоритм `SessionDagAssembler::assemble(raw_sessions: &[RawSession]) -> Vec<AgentSession>`
1. **Построение карты дочерних элементов**:
   - Создается хэш-таблица `children_map: HashMap<SessionId, Vec<SessionId>>`.
   - Для каждой `RawSession`, если `parent_id` задан:
     `children_map.entry(parent.clone()).or_default().push(raw.id.clone())`.
2. **Итерация и нормализация**:
   - **Роль агента (`agent_role`)**:
     - `raw.agent.clone().unwrap_or_else(|| if raw.parent_id.is_none() { "orchestrator".to_string() } else { "subagent".to_string() })` (решение SPEC.md §10.2.7).
   - **Нормализация таймстемпов**:
     - `let mut updated_at_ms = raw.updated_at.max(0) as u64;`
     - Если `updated_at_ms > 0 && updated_at_ms < 10_000_000_000` (диапазон секунд Unix) -> `updated_at_ms *= 1000`.
     - `let mut created_at_ms = raw.created_at.max(0) as u64;`
     - Если `created_at_ms > 0 && created_at_ms < 10_000_000_000` -> `created_at_ms *= 1000`.
   - **Определение жизненного цикла (`lifecycle`)**:
     - `now_ms = SystemTime::now().duration_since(UNIX_EPOCH).unwrap_or(0).as_millis() as u64;`
     - `is_recent = updated_at_ms > 0 && now_ms.saturating_sub(updated_at_ms) < 15 * 60 * 1000;` (порог 15 минут).
     - Если `is_recent == true` -> `SessionLifecycle::Active`.
     - Иначе -> `SessionLifecycle::Archived`.
   - **Заполнение полей домена `AgentSession`**:
     - `id = raw.id.clone()`, `parent_id = raw.parent_id.clone()`, `project_id = raw.project_id.clone()`.
     - `engine = AgentEngine::OpenCode`.
     - `title = raw.title.clone()`, `working_directory = raw.directory.clone()`.
     - `model_id = raw.model.clone().unwrap_or_else(|| "unknown".to_string())` (решение SPEC.md §11.3, §10.2.7), `provider_id = "unknown".to_string()`.
     - `tokens = TokenUsage::default()`, `session_cumulative_tokens = TokenUsage::default()`, `active_context_tokens = TokenUsage::default()`.
     - `cost_usd = None` (INV-12).
     - `tokens_per_sec = 0.0`.
     - `context_fullness_ratio = None`, `context_window = None` (INV-12).
     - `subagent_ids = children_map.get(&raw.id).cloned().unwrap_or_default()`.
     - `is_imported = false`, `import_coverage = None`.
     - `compaction_count = raw.compaction_count`.

> 📋 **Архитектурное требование к сохранению модели и роли (решение SPEC.md §11.3, §10.2.7)**:
> Принудительное выставление `model_id = "unknown"` в `SessionDagAssembler` для живых баз OpenCode признано дефектом старой реализации.
> *Целевое требование*: реальное имя модели из базы данных обязано сохраняться в `session.model_id` (fallback на `"unknown"` допускается строго при значении `None` в БД). Значение `raw.agent` из таблицы `session` сохраняется в `session.agent_role` (при отсутствии — дефолтное назначение `"orchestrator"` / `"subagent"` по `parent_id`). При этом соблюдается инвариант Model-Agnostic Telemetry (INV-12): из имени модели запрещено вычислять размер контекстного окна или стоимость.

---

### 4.3. Нормализация состояния инструментов (`parts.rs: normalize_tool_state`)

Функция `normalize_tool_state(payload: &mut PartPayload)` объединяет данные верхнеуровневых полей с вложенным объектом `state`:
1. Если `payload` — `PartPayload::Tool { arguments, output, error, diff, status, state, .. }` и `state.is_some()`:
   - Пусть `st = state.as_ref().unwrap()`.
   - **Аргументы**: если `arguments.is_null()` и `st.input.is_some()` -> `*arguments = st.input.clone().unwrap()`.
   - **Вывод**: если `output.is_none()` и `st.output.is_some()`:
     - если вывод строка -> `Some(s.clone())`;
     - иначе -> `Some(other.to_string())`.
   - **Ошибка**: если `error.is_none()` и `st.error.is_some()` -> `*error = st.error.clone()`.
   - **Статус**: если `st.status` задан:
     - `"completed"` -> `StepStatus::Completed`;
     - `"error"` | `"failed"` -> `StepStatus::Failed`;
     - `"running"` -> `StepStatus::Running`;
     - Любое другое значение -> `StepStatus::Pending`.
   - **Diff**: если `diff.is_none()`:
     - проверяется `st.metadata.and_then(|m| m.get("diff")).and_then(|v| v.as_str())`.
     - если diff строка не пуста -> `*diff = Some(diff_val.to_string())`.

---

### 4.4. Доменный маппер событий (`events.rs: OpenCodeEventMapper`)

#### Форматирование заголовка инструмента `format_tool_title(tool_name: &str, arguments: &serde_json::Value) -> String`
1. `"bash" | "run_command" | "execute_command"`:
   - Проверяется `arguments.get("command").or_else(|| arguments.get("CommandLine")).and_then(|v| v.as_str())`.
   - Берется первая строка команды (`lines().next().unwrap_or(cmd).trim()`), обрезается до 60 символов:
     `format!("BASH: {}", truncated)`.
   - Если аргумент отсутствует -> `format!("Tool: {tool_name}")`.
2. `"read" | "read_file"`:
   - Проверяется `arguments.get("filePath").or_else(|| arguments.get("path")).and_then(|v| v.as_str())`.
   - `format!("READ: {}", path)` (или дефолт при отсутствии).
3. `"write" | "write_file"`:
   - `format!("WRITE: {}", path)` (или дефолт при отсутствии).
4. `"edit" | "edit_file"`:
   - `format!("EDIT: {}", path)` (или дефолт при отсутствии).
5. `"glob" | "file_search"`:
   - Проверяется `arguments.get("pattern").and_then(|v| v.as_str())`.
   - `format!("GLOB: {}", pat)` (или дефолт при отсутствии).
6. `"grep" | "grep_search"`:
   - Проверяется `arguments.get("pattern").or_else(|| arguments.get("query")).and_then(|v| v.as_str())`.
   - `format!("GREP: {}", pat)` (или дефолт при отсутствии).
7. Любой другой инструмент -> `format!("Tool: {tool_name}")`.

#### Алгоритм `map_parts_with_outcomes(parts: &[OpenCodePart]) -> (Vec<AgentEvent>, Vec<PartMappingResult>)`
Итерирует по вектору `parts`:
1. **`PartPayload::StepStart { step_index, title, timestamp_ms }`**:
   - `events.push(AgentEvent::StepStarted)` с карточкой `StepCard`:
     `kind = StepKind::Start`, `status = StepStatus::Running`, `title = title.clone()`, `step_index = *step_index`, `start_ms = part.created_at_ms`.
   - `timestamp_ms = timestamp_ms.unwrap_or(part.created_at_ms)`.
   - Исход: `PartOutcome::Mapped { event_ids: vec![format!("step_started_{}", part.id)] }`.
2. **`PartPayload::Reasoning { thinking, duration_ms, .. }`**:
   - Вызывает `CotSynthesizer::synthesize(thinking)`.
   - `events.push(AgentEvent::StepCompleted)` с карточкой `StepCard`:
     `kind = StepKind::Reasoning`, `status = StepStatus::Completed`, `title = "Model Reasoning"`,
     `text_content = Some(thinking.clone())`, `duration_ms = Some(*duration_ms)`, `end_ms = Some(part.created_at_ms + *duration_ms)`,
     `human_thought_ru = Some(syn.human_thought_ru)`, `intent_action_ru = Some(syn.intent_action_ru.clone())`,
     `structured_context = Some(StructuredStepContext { intent: syn.intent_action_ru, tool: None, entities: syn.entities, motivation: None, next_checkpoint: None })`.
   - Исход: `PartOutcome::Mapped { event_ids: vec![part.id.clone()] }`.
3. **`PartPayload::Text { content }`**:
   - Если `part.role.as_deref() == Some("user")`:
     `kind = StepKind::UserPrompt`, `title = "[USER] Prompt"`, `intent_action_ru = "Сообщение пользователя"`.
   - Иначе:
     `kind = StepKind::AssistantText`, `title = "[ASSISTANT] Message"`, `intent_action_ru = "Ответ ассистента"`.
   - `events.push(AgentEvent::StepCompleted)` со статусом `Completed` и `duration_ms = Some(0)`.
   - Исход: `PartOutcome::Mapped { event_ids: vec![part.id.clone()] }`.
4. **`PartPayload::Tool { call_id, tool_name, arguments, output, error, diff, status, .. }`**:
   - Формирует читаемый заголовок через `format_tool_title`.
   - Синтезирует русский интент и сущности:
     - `bash` / `run_command` / `execute_command`: `format!("Выполнение команды ({})", first_cmd)`, `entities = [cmd]`.
     - `read` / `read_file`: `format!("Чтение файла ({})", path)`, `entities = [path]`.
     - `write` / `write_file`: `format!("Запись файла ({})", path)`, `entities = [path]`.
     - `edit` / `edit_file`: `format!("Редактирование файла ({})", path)`, `entities = [path]`.
     - `glob` / `file_search`: `format!("Поиск файлов ({})", pat)`, `entities = [pat]`.
     - `grep` / `grep_search`: `format!("Поиск по коду ({})", pat)`, `entities = [pat]`.
     - иначе: `format!("Вызов инструмента {}", tool_name)`, `entities = []`.
   - Формирует `ToolCallRecord { call_id, tool_name, arguments, output, error, diff, status, start_ms: part.created_at_ms, .. }`.
   - `events.push(AgentEvent::StepCompleted)` с `kind = StepKind::ToolCall`, статусом `*status`, `text_content = output.or(error)`.
   - Исход: `PartOutcome::Mapped { event_ids: vec![part.id.clone()] }`.
5. **`PartPayload::File { path, action, .. }`**:
   - `events.push(AgentEvent::StepCompleted)` с `kind = StepKind::ToolCall`, `status = StepStatus::Completed`,
     `title = format!("FILE {}: {}", action.to_uppercase(), path)`,
     `text_content = Some(format!("Action: {}, Path: {}", action, path))`,
     `intent_action_ru = Some(format!("Файловая операция: {} {}", action, path))`,
     `structured_context = Some(StructuredStepContext { intent: format!("Файл: {}", action), tool: Some("fs".to_string()), entities: vec![path.clone()], .. })`.
   - Исход: `PartOutcome::Mapped { event_ids: vec![part.id.clone()] }`.
6. **`PartPayload::Compaction { pre_tokens, post_tokens, reduction_percentage, summary, .. }`**:
   - `events.push(AgentEvent::CompactionOccurred)`:
     `compacted_prior_to_msg = part.message_id.clone()`,
     `record = CompactionRecord { id: part.id.clone(), sequence_id: part.sequence_id, timestamp_ms: part.created_at_ms, pre_tokens: *pre_tokens, post_tokens: *post_tokens, reduction_percentage: *reduction_percentage, summary_text: summary.clone(), evicted_keys: Vec::new() }`.
   - Исход: `PartOutcome::Mapped { event_ids: vec![part.id.clone()] }`.
7. **`PartPayload::StepFinish { .. }`**:
   - Пропускается, так как токены агрегируются в общую статистику сессии.
   - Исход: `PartOutcome::Skipped { reason: PartSkipReason::StepFinishAggregated }`.
8. **`PartPayload::Patch { .. }`**:
   - Пропускается, так как дифф снапшота учитывается в истории диффов сессии.
   - Исход: `PartOutcome::Skipped { reason: PartSkipReason::PatchInDiffHistory }`.
9. **`PartPayload::Unknown { part_type, .. }`**:
   - Пропускается без прерывания сессии.
   - Исход: `PartOutcome::Skipped { reason: PartSkipReason::UnknownType(part_type.clone()) }`.

#### Метод `map_parts_to_events(parts: &[OpenCodePart]) -> Vec<AgentEvent>`
Возвращает только вектор событий `map_parts_with_outcomes(parts).0`.

---

### 4.5. Адаптер чтения SQLite WAL (`mod.rs: OpenCodeAdapter`)

Конструктор: `OpenCodeAdapter::new(db_path: &Path) -> Self`.

#### 4.5.1. Открытие соединения `open_ro(&self) -> Result<Connection, OpenCodeParseError>`
Формирует URI подключения:
`file:<escaped_path>?mode=ro&_journal_mode=WAL&_busy_timeout=3000`.
Флаги: `SQLITE_OPEN_READ_ONLY | SQLITE_OPEN_URI | SQLITE_OPEN_NO_MUTEX`.
Выполняет батч прагм:
```sql
PRAGMA query_only = ON;
PRAGMA wal_autocheckpoint = 0;
PRAGMA busy_timeout = 3000;
PRAGMA read_uncommitted = ON;
```

#### 4.5.2. Чтение сессий `load_sessions(&self) -> Result<Vec<AgentSession>, OpenCodeParseError>`
1. Открывает соединение через `open_ro()`.
2. Проверяет наличие реальной схемы v1:
   `SELECT 1 FROM pragma_table_info('session') WHERE name = 'time_created'`.
3. Подсчитывает события сжатия контекста:
   - Проверяет существование таблицы `part`:
     `SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'part'`.
   - Если таблица есть:
     - Проверяет колонку `data`: `SELECT 1 FROM pragma_table_info('part') WHERE name = 'data'`.
     - Если колонка `data` есть:
       `SELECT session_id, COUNT(*) FROM part WHERE json_extract(data, '$.type') = 'compaction' GROUP BY session_id`.
     - Иначе (устаревшая схема):
       `SELECT session_id, COUNT(*) FROM part WHERE part_type = 'compaction' GROUP BY session_id`.
     - **Обработка сбоя SQL**: если запрос завершается ошибкой (prepare, query_map или row error), ошибка логируется через `tracing::warn!`, а карта `compaction_counts` переводится в `None`.
   - Если таблицы `part` нет -> `compaction_counts = None`.
4. Запрашивает сессии:
   - **Для реальной схемы**:
     ```sql
     SELECT id, parent_id, project_id, title, directory, time_created, time_updated, agent, model, tokens_input, tokens_output, tokens_reasoning
     FROM session
     ORDER BY time_updated DESC
     ```
     Для каждой строки `compaction_count = compaction_counts.as_ref().map(|m| m.get(&id).copied().unwrap_or(0))`.
     (Если `compaction_counts == None` из-за сбоя SQL, `compaction_count` становится честным `None`).
   - **Для устаревшей схемы**:
     ```sql
     SELECT id, parent_id, project_id, title, directory, created_at, updated_at
     FROM session
     ORDER BY created_at ASC
     ```
5. Передает полученный список `RawSession` в `SessionDagAssembler::assemble`.

#### 4.5.3. Чтение частей сессии `load_parts_for_session_after(&self, session_id: &str, after_seq: u64) -> Result<Vec<OpenCodePart>, OpenCodeParseError>`
1. Проверяет наличие колонки `data` в таблице `part`.
2. **Для реальной схемы**:
   ```sql
   SELECT p.id, p.message_id, p.session_id, p.time_created, p.data, p.seq, json_extract(m.data, '$.role')
   FROM (
       SELECT id, message_id, session_id, time_created, data, ROW_NUMBER() OVER (ORDER BY time_created ASC) as seq
       FROM part
       WHERE session_id = ?1
   ) p
   LEFT JOIN message m ON p.message_id = m.id
   WHERE p.seq > ?2
   ORDER BY p.seq ASC
   ```
   Упаковывает в `RawPart { id, message_id, session_id, part_type: "data".to_string(), payload: p.data, created_at: p.time_created, sequence_id: p.seq, role }`.
3. **Для устаревшей схемы**:
   ```sql
   SELECT p.id, p.message_id, p.session_id, p.part_type, p.payload, p.created_at, p.sequence_id, m.role
   FROM part p
   LEFT JOIN message m ON p.message_id = m.id
   WHERE p.session_id = ?1 AND p.sequence_id > ?2
   ORDER BY p.sequence_id ASC, p.created_at ASC
   ```
4. Для каждой строки вызывает `OpenCodePart::parse_from_raw(&raw)`.

> 📋 **Архитектурное требование к типу части в схеме v1 (решение SPEC.md §10.2.8)**:
> В реальной схеме OpenCode v1 колонка `data` содержит полный JSON с полем `type`. Захардкоженное значение `part_type = "data"` в старой реализации скрывало фактический тип полезной нагрузки.
> *Целевое требование*: тип части `RawPart.part_type` извлекается из JSON-поля `type` внутри колонки `data` (`json_extract(p.data, '$.type')`), обеспечивая соответствие доменной модели без искусственных заполнителей.

#### 4.5.4. Вспомогательные методы адаптера
- **`load_parts_for_session(&self, session_id: &str) -> Result<Vec<OpenCodePart>, OpenCodeParseError>`**:
  Делегирует вызов `self.load_parts_for_session_after(session_id, 0)`.
- **`calculate_session_tokens(&self, session_id: &str) -> Result<TokenUsage, OpenCodeParseError>`**:
  Загружает все части через `load_parts_for_session`, обходит их и при обнаружении `PartPayload::StepFinish { tokens, .. }` суммирует токены: `total.accumulate(&tokens.into_token_usage())`.
- **`load_events_for_session(&self, session_id: &str) -> Result<Vec<AgentEvent>, OpenCodeParseError>`**:
  Загружает части через `load_parts_for_session` и вызывает `OpenCodeEventMapper::map_parts_to_events(&parts)`.

#### 4.5.5. Извлечение статистики диффов `extract_file_diff_stats(parts: &[OpenCodePart]) -> BTreeMap<String, FileDiffStats>`
- Обходит части `PartPayload::Tool`.
- Извлекает путь к файлу: `arguments.get("filePath").or_else(|| arguments.get("path")).and_then(|v| v.as_str())`.
- Извлекает имя файла: `Path::new(fp).file_name().and_then(|n| n.to_str()).unwrap_or(fp).to_string()`.
- Ищет запись в карте `map.entry(filename).or_insert_with(FileDiffStats::default)`.
- Если инструмент `"edit"` или `"multiedit"`:
  - Извлекает diff: `state.metadata.diff`.
  - Если строка diff не пуста:
    - `entry.revisions += 1`.
    - Для каждой строки diff:
      - `line.starts_with('+') && !line.starts_with("+++")` -> `entry.additions += 1`.
      - `line.starts_with('-') && !line.starts_with("---")` -> `entry.deletions += 1`.
- Если инструмент `"write"`:
  - `entry.created += 1`.
- Возвращает отсортированную карту `BTreeMap<String, FileDiffStats>`.

---

### 4.6. Парсер экспорта JSON (`json_import.rs`)

#### 4.6.1. Алгоритм `parse_session_export_str(json: &str) -> Result<ImportedOpenCodeSession, OpenCodeParseError>`
1. **Десериализация структуры экспорта**:
   - `file: SessionExportFile`:
     - `info: SessionExportInfo { id, parent_id ("parentID"), project_id ("projectID"), directory, title, agent, model: { id, provider_id ("providerID") }, time: { created, updated }, tokens: TokenUsageWire, cost: f64 }`.
     - `messages: Vec<SessionExportMessage>` (каждое сообщение содержит `info: { id, session_id ("sessionID"), role, time: { created, completed } }` и `parts: Vec<serde_json::Value>`).
   - При сбое serde выбрасывается `OpenCodeParseError::ExportJsonInvalid`.
2. **Проверки целостности данных (Fail Loudly — INV-04)**:
   - Если `file.info.id.is_empty()` -> ошибка `ExportIntegrity("session info.id is empty")`.
   - Для каждого сообщения:
     - `msg.info.session_id == file.info.id`. Несовпадение -> ошибка `ExportIntegrity("Message ... sessionID '...' does not match session info.id '...'")`.
     - Наличие `msg.info.time.created`. Отсутствие -> ошибка `ExportIntegrity("Message ... is missing time.created")`.
   - Для каждой части сообщения:
     - Наличие строкового поля `id`. Отсутствие -> ошибка `ExportIntegrity("A part in message ... is missing string 'id'")`.
     - Наличие строкового поля `sessionID` и равенство `part_session_id == file.info.id`. Ошибка -> `ExportIntegrity`.
     - Наличие строкового поля `messageID` и равенство `part_message_id == msg.info.id`. Ошибка -> `ExportIntegrity`.
     - Проверка уникальности ID части через `seen_part_ids.insert(part_id.to_string())`. При повторе -> ошибка `ExportIntegrity("Duplicate part id '...'")`.
3. **Восстановление времени части (`created_at_ms`)**:
   - Приоритет 1: собственное время части `part.time.start` либо `part.state.time.start`.
   - Приоритет 2: время предыдущей части в сообщении `prev_part_created_at`.
   - Приоритет 3: время создания сообщения `msg.info.time.created`.
4. **Парсинг части**:
   - Вызов `OpenCodePart::parse_from_json_part(part_val, part_id, &msg.info.id, &file.info.id, seq, created_at_ms, Some(&msg.info.role))`.
5. **Формирование сессии `AgentSession`**:
   - Конструируется `RawSession` из полей `file.info`.
   - Вызывается `SessionDagAssembler::assemble(&[raw])`.
   - Явное переопределение полей:
     - `session.tokens = tokens_usage.clone()`.
     - `session.session_cumulative_tokens = tokens_usage`.
     - `session.model_id = file.info.model.id`.
     - `session.provider_id = file.info.model.provider_id`.
     - `session.cost_usd = None` (INV-12).
     - `session.lifecycle = SessionLifecycle::Archived`.
     - `session.is_imported = true`.
     - `session.context_fullness_ratio = None`, `session.context_window = None` (INV-12).
     - `session.compaction_count = Some(compactions_in_parts)` (подсчет `PartPayload::Compaction` в векторе частей).
6. **Вычисление активного контекста последнего шага**:
   - Поиск последнего шага `PartPayload::StepFinish` с конца вектора `parts`.
   - `step_ctx = u.input + u.cache_read`.
   - Заполнение `session.active_context_tokens` с детализацией:
     `DetailedTokenBreakdown { system: 0, messages: u.input, tool_calls: 0, thinking: u.reasoning, total: step_ctx }`.
7. **Контроль инвариантов покрытия (D21)**:
   - Вызов `OpenCodeEventMapper::map_parts_with_outcomes(&parts)`.
   - Подсчет `mapped_count`, наполнение `skipped_map` (ключ: `reason.to_string()`), сборка множества `outcome_part_ids`.
   - Баланс: `parts_total == mapped_count + skipped_total`. Несовпадение -> ошибка `ExportIntegrity`.
   - Равенство множеств: `outcome_part_ids == input_part_ids`. Несовпадение -> ошибка `ExportIntegrity`.
8. **Обход путей полей JSON и классификация (D22)**:
   - `walk_field_paths(&raw_val, "", &mut all_paths)`.
   - Фильтрация неизвестных путей: `all_paths.into_iter().filter(|p| !is_known_field_path(p)).collect()`.
   - Запись `ImportCoverage` в `session.import_coverage`.

#### 4.6.2. Функция `parse_session_export_file(path: &Path) -> Result<ImportedOpenCodeSession, OpenCodeParseError>`
Читает файл с диска через `std::fs::read_to_string(path)`. При ошибке ввода-вывода возвращает `OpenCodeParseError::ExportIo`. Вызывает `parse_session_export_str(&s)`.

---

### 4.7. Классификация полей JSON-экспорта (Field Whitelist)

#### 4.7.1. Список используемых полей `USED_FIELDS` (61 поле):
```rust
pub const USED_FIELDS: &[&str] = &[
    "info", "info.id", "info.parentID", "info.projectID", "info.directory", "info.title",
    "info.time", "info.time.created", "info.time.updated", "info.agent", "info.model",
    "info.model.id", "info.model.providerID", "info.tokens", "info.tokens.input",
    "info.tokens.output", "info.tokens.reasoning", "info.tokens.cache", "info.tokens.cache.read",
    "info.tokens.cache.write", "messages", "messages[].info", "messages[].info.id",
    "messages[].info.role", "messages[].info.time", "messages[].info.time.created",
    "messages[].parts", "messages[].parts[].id", "messages[].parts[].type",
    "messages[].parts[].stepIndex", "messages[].parts[].title", "messages[].parts[].text",
    "messages[].parts[].content", "messages[].parts[].thinking", "messages[].parts[].durationMs",
    "messages[].parts[].tool", "messages[].parts[].callID", "messages[].parts[].reason",
    "messages[].parts[].hash", "messages[].parts[].files", "messages[].parts[].time",
    "messages[].parts[].time.start", "messages[].parts[].time.end", "messages[].parts[].tokens",
    "messages[].parts[].tokens.input", "messages[].parts[].tokens.output",
    "messages[].parts[].tokens.reasoning", "messages[].parts[].tokens.cache",
    "messages[].parts[].tokens.cache.read", "messages[].parts[].tokens.cache.write",
    "messages[].parts[].tokens.total", "messages[].parts[].state", "messages[].parts[].state.status",
    "messages[].parts[].state.input", "messages[].parts[].state.output", "messages[].parts[].state.error",
    "messages[].parts[].state.time", "messages[].parts[].state.time.start",
    "messages[].parts[].state.time.end", "messages[].parts[].state.metadata",
    "messages[].parts[].state.metadata.diff",
];
```

#### 4.7.2. Список известных игнорируемых полей `IGNORED_FIELDS` (56 точных записей):
В коде массив `IGNORED_FIELDS: &[(&str, &str)]` содержит строго фиксированные литеральные пары без вайлдкардов:
1. `("info.slug", "Human-friendly session slug; not needed for agent execution analysis")`
2. `("info.version", "OpenCode CLI version string; not part of session state")`
3. `("info.cost", "Estimated dollar cost from export; project invariant requires model-agnostic telemetry (costUsd = null)")`
4. `("info.path", "Session storage path on disk; internal OpenCode detail")`
5. `("info.model.variant", "Model variant tag (e.g. default); not tracked in domain model")`
6. `("info.summary", "Session-level diff summary container; replaced by actual event diffs")`
7. `("info.summary.additions", "Session-level additions count; reconstructed from event diffs")`
8. `("info.summary.deletions", "Session-level deletions count; reconstructed from event diffs")`
9. `("info.summary.files", "Session-level files count; reconstructed from event diffs")`
10. `("messages[].info.agent", "Message-level agent name; session-level agent is used")`
11. `("messages[].info.mode", "Message mode (e.g. architect); not tracked in StepCard")`
12. `("messages[].info.finish", "Message finish status; individual step-finish parts track completion")`
13. `("messages[].info.parentID", "Message-level parent ID; messages are ordered chronologically")`
14. `("messages[].info.providerID", "Message-level provider; session.provider_id is used")`
15. `("messages[].info.modelID", "Message-level model; session.model_id is used")`
16. `("messages[].info.model", "Redundant message model object")`
17. `("messages[].info.model.modelID", "Redundant message model id")`
18. `("messages[].info.model.providerID", "Redundant message model provider")`
19. `("messages[].info.model.variant", "Redundant message model variant")`
20. `("messages[].info.variant", "Redundant message model variant string")`
21. `("messages[].info.cost", "Message-level cost; model-agnostic invariant")`
22. `("messages[].info.path", "Message-level cwd/root paths container")`
23. `("messages[].info.path.cwd", "Message-level cwd path")`
24. `("messages[].info.path.root", "Message-level root path")`
25. `("messages[].info.sessionID", "Redundant message session id (matches file.info.id)")`
26. `("messages[].info.time.completed", "Message completion time; step durations used instead")`
27. `("messages[].info.tokens", "Message-level cumulative tokens container; step_finish parts are source of truth")`
28. `("messages[].info.tokens.cache", "Message-level cache tokens container")`
29. `("messages[].info.tokens.cache.read", "Message-level cache read tokens")`
30. `("messages[].info.tokens.cache.write", "Message-level cache write tokens")`
31. `("messages[].info.tokens.input", "Message-level input tokens")`
32. `("messages[].info.tokens.output", "Message-level output tokens")`
33. `("messages[].info.tokens.reasoning", "Message-level reasoning tokens")`
34. `("messages[].info.tokens.total", "Message-level total tokens")`
35. `("messages[].info.error", "Message-level HTTP/API error details container")`
36. `("messages[].info.error.data", "Message error data object")`
37. `("messages[].info.error.data.isRetryable", "Message error retry flag")`
38. `("messages[].info.error.data.message", "Message error message string")`
39. `("messages[].info.error.data.metadata", "Message error metadata")`
40. `("messages[].info.error.data.metadata.url", "Message error endpoint URL")`
41. `("messages[].info.error.data.responseBody", "Message error HTTP response body")`
42. `("messages[].info.error.data.responseHeaders", "Message error HTTP response headers")`
43. `("messages[].info.error.data.responseHeaders.connection", "Message error connection header")`
44. `("messages[].info.error.data.responseHeaders.content-length", "Message error content-length header")`
45. `("messages[].info.error.data.responseHeaders.date", "Message error date header")`
46. `("messages[].info.error.data.responseHeaders.server", "Message error server header")`
47. `("messages[].info.error.data.statusCode", "Message error HTTP status code")`
48. `("messages[].info.error.name", "Message error class name")`
49. `("messages[].info.summary", "Message-level diff summary container")`
50. `("messages[].info.summary.diffs", "Message diffs array")`
51. `("messages[].info.summary.diffs[].additions", "Message diff additions")`
52. `("messages[].info.summary.diffs[].deletions", "Message diff deletions")`
53. `("messages[].info.summary.diffs[].file", "Message diff file path")`
54. `("messages[].info.summary.diffs[].patch", "Message diff patch content")`
55. `("messages[].info.summary.diffs[].status", "Message diff status")`
56. `("messages[].parts[].sessionID", "Redundant part session id")`
57. `("messages[].parts[].messageID", "Redundant part message id")`
58. `("messages[].parts[].cost", "Part cost; model-agnostic invariant")`
59. `("messages[].parts[].snapshot", "Full snapshot payload; diffs extracted from patch/tool")`
60. `("messages[].parts[].state.title", "Internal tool display title; format_tool_title generates canonical title")`

#### 4.7.3. Предикаты и разрешенные вайлдкарды
- `is_used_field_path(p: &str) -> bool`: возвращает `true`, если `p` входит в `USED_FIELDS`.
- `is_ignored_field_path(p: &str) -> bool`:
  1. Если `IGNORED_FIELDS.iter().any(|(i, _)| *i == p)` -> `true`.
  2. Вайлдкард 1: `p.starts_with("messages[].parts[].state.input.")` -> `true` (аргументы инструментов динамичны и полностью сохраняются в `tool_call.arguments`).
  3. Вайлдкард 2: `p.starts_with("messages[].parts[].state.metadata.") && p != "messages[].parts[].state.metadata.diff"` -> `true` (произвольная средовая телеметрия OpenCode; полезный unified diff исключен и читается маппером).
  4. Иначе -> `false`.
- `is_known_field_path(p: &str) -> bool`: `is_used_field_path(p) || is_ignored_field_path(p)`.

---

### 4.8. Командный модуль и дисковое хранилище импорта (`commands/opencode_import.rs`)

#### 4.8.1. Конфигурация путей и валидация имени файла
- `default_import_dir() -> Option<PathBuf>`:
  - Windows: если задана `%LOCALAPPDATA%` -> `%LOCALAPPDATA%\ai.opencode.observability.inspector\imported_sessions\opencode`.
  - POSIX fallback: `$HOME/.local/share/ai.opencode.observability.inspector/imported_sessions/opencode` (или `%USERPROFILE%`).
- `validate_session_id_for_filename(id: &str) -> Result<(), OpenCodeParseError>`:
  - Регулярное выражение `SESSION_ID_REGEX`: `^[A-Za-z0-9_-]{1,128}$`.
  - Защищает от атак выхода за пределы каталога (Path Traversal: `..`, `/`, `\`). При несовпадении возвращает `OpenCodeParseError::ExportIntegrity`.

#### 4.8.2. Поиск коллизий и прямое разрешение пути
- `find_local_collision(id: &str, local_ids: &[String]) -> bool`:
  `local_ids.iter().any(|lid| lid == id)`.
- `find_imported_path(dir: &Path, id: &str) -> Option<PathBuf>`:
  Валидирует `id` через `validate_session_id_for_filename`. Если невалиден -> `None`.
  Проверяет `direct_path = dir.join(format!("{id}.json"))`.
  Если `direct_path.is_file()` -> `Some(direct_path)`, иначе `None` (выполняется мгновенно без сканирования папки).

#### 4.8.3. Атомарное сохранение `save_parsed` и `save_import`
- **`save_parsed(dir: &Path, contents: &str, imported: &ImportedOpenCodeSession) -> Result<PathBuf, String>`**:
  1. Проверяет `validate_session_id_for_filename(&imported.session.id)`.
  2. Создает каталог `fs::create_dir_all(dir)`.
  3. Целевой путь: `dir.join(format!("{id}.json"))`.
  4. Временный путь: `dir.join(format!("{id}.json.tmp"))`.
  5. Записывает `contents.as_bytes()` в `{id}.json.tmp`. В случае сбоя вызывает `fs::remove_file(&tmp_path)`.
  6. Атомарно переименовывает `fs::rename(&tmp_path, &file_path)`. При сбое временный файл удаляется.
  7. Считывает `fs::metadata(&file_path)` и обновляет запись в `IMPORT_CACHE`.
  8. Возвращает `Ok(file_path)`.
- **`save_import(dir: &Path, contents: &str) -> Result<(PathBuf, ImportedOpenCodeSession), String>`**:
  Парсит строку через `parse_session_export_str(contents)`, вызывает `save_parsed(dir, contents, &imported)` и возвращает `Ok((file_path, imported))`.

#### 4.8.4. Кэширование в памяти `IMPORT_CACHE` и сканирование каталога
Статический кэш:
```rust
struct CachedImport {
    modified: std::time::SystemTime,
    len: u64,
    data: ImportedOpenCodeSession,
}
static IMPORT_CACHE: LazyLock<RwLock<HashMap<PathBuf, CachedImport>>> = ...;
```
- `clear_import_cache_for_tests()`: очищает `IMPORT_CACHE`.
- **`scan_imported_sessions(dir: &Path) -> (Vec<(PathBuf, ImportedOpenCodeSession)>, Vec<String>)`**:
  1. Если директория не существует -> `(Vec::new(), Vec::new())`.
  2. Читает `read_dir`, фильтрует файлы с расширением `.json`.
  3. Сортирует пути лексикографически по имени файла `json_paths.sort_by(|a, b| a.file_name().cmp(&b.file_name()))`.
  4. Для каждого файла проверяет `modified` и `len` в `IMPORT_CACHE`. При несовпадении или отсутствии читает файл через `parse_session_export_file` и обновляет кэш.
  5. Детектирует дубликаты ID сессий через `seen_ids.insert(data.session.id.clone())`. Повторные ID добавляют ошибку в `errors`: `"opencode_import: duplicate session id '{id}' in {file_name}"`.
  6. Выполняет синхронизацию кэша: удаляет записи для путей, которых больше нет на диске (`cache.retain(|p, _| current_disk_paths.contains(p))`).
  7. Возвращает кортеж `(successful_sessions, errors)`.

#### 4.8.5. Загрузка импортированных сессий по ID
- **`load_imported_at(path: &Path, id: &str) -> Result<(PathBuf, ImportedOpenCodeSession), String>`**:
  1. Проверяет `path.is_file()`. Если нет -> ошибка `"Imported session file ... not found — re-import the JSON file"`.
  2. Проверяет кэш по `modified` и `len`. При промахе вызывает `parse_session_export_file(path)`.
  3. Валидирует `data.session.id == id`. При несовпадении возвращает явную ошибку:
     `format!("Imported session file {} contains session id '{}', expected '{id}'", path.display(), data.session.id)`.
- **`load_imported_by_id(dir: &Path, id: &str) -> Result<(PathBuf, ImportedOpenCodeSession), String>`**:
  1. Проверяет прямой путь `dir.join(format!("{id}.json"))`. Если файл существует -> вызывает `load_imported_at`.
  2. Fallback: вызывает `scan_imported_sessions(dir)` для поиска сессии, чье имя файла не совпало с ID.
  3. Если сессия не найдена -> возвращает ошибку отсутствия файла.

#### 4.8.6. Построение агрегата `build_imported_aggregate`
Функция `build_imported_aggregate(imported: &ImportedOpenCodeSession) -> SessionAggregateResponse`:
- Преобразует части в события через `OpenCodeEventMapper::map_parts_to_events(&imported.parts)`.
- Сортирует события во времени через `sort_events_by_timestamp`.
- Подсчитывает `step_start_count` и `step_finish_count`.
- Рассчитывает пиковый контекст шага `peak_step_context_tokens = max(input + cache_read + cache_write)` по всем `PartPayload::StepFinish`.
- Собирает снапшоты `snapshot_patches` из `PartPayload::Patch { hash, files }`.
- Извлекает `file_diff_stats` через `OpenCodeAdapter::extract_file_diff_stats(&imported.parts)`.
- Заполняет структуру `SessionExportStats`:
  `user_turns: imported.user_messages_count`, `assistant_messages: imported.assistant_messages_count`, `llm_steps_start: step_start_count`, `llm_steps_finish: step_finish_count`, `peak_step_context_tokens`, `snapshot_patches`, `file_diff_stats: Some(file_diff_stats)`.
- Возвращает `SessionAggregateResponse { session: imported.session.clone(), subagents: Vec::new(), events, total_tokens: imported.total_tokens.clone(), export_stats: Some(export_stats) }`.

> (в коде заглушка): В `build_imported_aggregate` вектор `subagents` всегда пустой (`Vec::new()`), так как импортированный JSON представляет изолированную одиночную сессию.
>
> 📋 **Архитектурное требование к счетчикам отчетов (решение SPEC.md §10.4.27)**:
> При формировании `SessionExportStats` в агрегате сессии запрещено возвращать нули. Все счетчики (`user_turns`, `assistant_messages`, `llm_steps_start`, `llm_steps_finish`, `peak_step_context_tokens`, `snapshot_patches`, `file_diff_stats`) обязаны рассчитываться из реального набора событий и частей сессии.

#### 4.8.7. Функция импорта `import_session_into`
Сигнатура: `import_session_into(dir: &Path, file_name: &str, contents: &str) -> Result<SessionAggregateResponse, String>`:
1. Парсит JSON через `parse_session_export_str(contents)`.
2. Проверяет локальную БД через `OpenCodeDbLocator::locate()`. Если база найдена:
   - Загружает список локальных сессий через `adapter.load_sessions()`.
   - Проверяет коллизию через `find_local_collision(&imported.session.id, &local_ids)`.
   - При обнаружении коллизии возвращает ошибку:
     `format!("OpenCode JSON import failed for {file_name}: Session {id} already exists in local OpenCode DB — open it from the session list")`.
3. Сохраняет файл атомарно через `save_parsed(dir, contents, &imported)`.
4. Регистрирует роут в `session_resolver`: `register_session_route(&imported.session.id, SessionEngineRoute::OpenCodeImported(path))`.
5. Возвращает результат вызова `build_imported_aggregate(&imported)`.

#### 4.8.8. Tauri IPC-команда `import_opencode_session_json`
```rust
#[tauri::command]
pub fn import_opencode_session_json(
    file_name: String,
    contents: String,
) -> Result<SessionAggregateResponse, String>
```
1. Разрешает директорию импорта через `default_import_dir()`.
2. Если директория не может быть определена -> возвращает ошибку `"OpenCode JSON import failed for {file_name}: Cannot resolve import directory (LOCALAPPDATA/HOME not set)"`.
3. Делегирует выполнение в `import_session_into(&dir, &file_name, &contents)`.

---

## 5. Взаимодействие с UI и фронтендом

### 5.1. Точки вызова IPC (`src/services/opencodeIpc.ts`)
1. **`getOpencodeDbStatus(): Promise<OpenCodeDbStatus>`**:
   - Вызывает `invoke<OpenCodeDbStatus>('get_opencode_db_status')`.
   - Возвращает `{ found: boolean, path: string | null, sessionCount: number }`.
   - Вне рантайма Tauri возвращает `{ found: false, path: null, sessionCount: 0 }`.
2. **`getOpencodeSessions(): Promise<AgentSession[]>`**:
   - Вызывает `invoke<AgentSession[]>('get_opencode_sessions')`.
   - Возвращает массив активных сессий OpenCode.
3. **`getAllSessions(): Promise<AgentSession[]>`**:
   - Вызывает `invoke<{ sessions: AgentSession[]; adapterErrors: string[] }>('get_all_sessions')`.
   - Сканирует локальные БД всех адаптеров и импортированные сессии из дискового хранилища OpenCode.
   - Ошибки сканирования адаптеров логируются в консоль с уровнем `warn`.
4. **`importOpenCodeSessionJson(fileName: string, contents: string): Promise<SessionAggregateResponse>`**:
   - Проверяет окружение `isTauriEnvironment()`. В браузере выбрасывает исключение `Error('Import requires the Tauri desktop runtime')`.
   - Вызывает команду `import_opencode_session_json`.
   - При ошибке логирует сообщение в `logger.log({ level: 'error', source: 'ipc', ... })` и выбрасывает ошибку.

### 5.2. Компоненты пользовательского интерфейса (`SessionSelector.tsx`)
1. **Кнопка «Import JSON»**:
   - Расположена в шапке рядом с селектором сессий при наличии пропса `onImportSessionJson`.
   - Атрибуты: `data-testid="import-session-json-button"`, `aria-label="Import Session (JSON)"`.
   - Иконка: `FileUp` (`lucide-react`). При активном флаге `isImporting` иконка анимируется пульсацией (`animate-pulse text-[#7c65c1]`).
   - Клик по кнопке программно вызывает `fileInputRef.current?.click()`.
2. **Скрытый файловый инпут**:
   - Атрибуты: `data-testid="import-session-json-input"`, `type="file"`, `accept=".json,application/json"`.
   - Обработчик `onChange`: асинхронно считывает `file.text()`, сбрасывает ошибку, вызывает `onImportSessionJson(file)` и очищает значение инпута `fileInputRef.current.value = ''`.
3. **Баннер алерта ошибок импорта**:
   - Отображается при ненулевом `importError`.
   - Атрибуты: `role="alert"`, `data-testid="import-session-error"`.
   - Позиционирование: абсолютное под кнопкой импорта (`top-full mt-1.5 z-50`).
   - Стилизация: `bg-red-950/95 border border-red-800/80 rounded text-red-200 text-[11px]`.
   - Содержит текст ошибки с обрезанием `truncate` и кнопку закрытия `aria-label="Dismiss import error"` с иконкой `X`.
4. **Статусный бейдж `IMPORTED`**:
   - Для сессий с `activeSession.isImported === true` статусная плашка отображает значение `statusLabel = 'IMPORTED'`.
5. **Приоритет группировки сессий (решение SPEC.md §10.6.42)**:
   - При группировке сессий в выпадающем списке `SessionSelector` проверка флага `isImported` имеет наивысший приоритет над проверкой `parentId`, что исключает потерю группы `Imported` для дочерних субагентов импортированных архивов и их ошибочное попадание в чужие локальные родительские папки.

### 5.3. Хук синхронизации и фоновый опрос (`src/hooks/useLiveOpenCodeSync.ts`)
- **Кэш импортированных идентификаторов (D18)**:
  В хуке ведется ссылка `importedIdsRef = useRef<Set<SessionId>>(new Set())`, обновляемая при изменении списка сессий:
  `importedIdsRef.current = new Set(availableSessions.filter((s) => s.isImported).map((s) => s.sessionId))`.
- **Подавление поллинга для архивных снимков**:
  В цикле фонового опроса дельт (`setInterval`) перед вызовом `pollSessionEvents` проверяется:
  ```typescript
  if (importedIdsRef.current.has(currentSession)) {
    return;
  }
  ```
  Это предотвращает избыточные вызовы IPC и холостую нагрузку на диск для статических архивов.
- **Монотонный счетчик тиков фонового опроса (решение SPEC.md §10.5.35)**:
  Использовать единый монотонный счетчик `tick++` с независимыми проверками `tick % 4 === 0` (реконсиляция активной сессии) и `tick % 5 === 0` (опрос процессов хоста), исключая критический баг зацикливания тиков `2 -> 4 -> 2 -> 4` старой реализации.
- **Очистка массива зависимостей хука (решение SPEC.md §10.5.37)**:
  Удалить неиспользуемые селекторы `ingestBatch` и `flushPendingEvents` из массива зависимостей `useEffect`.
- **Защита от гонки поколений (решение SPEC.md §10.5.38)**:
  В режиме целевой сессии (`targetSessionId`) подавлять вызов загрузки сессии внутри `refreshSessions`, предотвращая инкремент поколения запроса и отмену первичной загрузки.

---

## 6. Связи с другими частями системы

### 6.1. Что принимает Part 02:
- **Part 01 (Backend Core & Storage)**:
  - Типы домена: `AgentSession`, `StepCard`, `StepKind`, `StepStatus`, `TokenUsage`, `CompactionRecord`, `ToolCallRecord`.
  - Доменные события: `AgentEvent::StepStarted`, `AgentEvent::StepCompleted`, `AgentEvent::CompactionOccurred`.
  - Режим подключения к SQLite: библиотека `rusqlite` с флагами `SQLITE_OPEN_READ_ONLY | SQLITE_OPEN_URI | SQLITE_OPEN_NO_MUTEX` и набором прагм WAL.
- **Part 04 (Ingestion Adapters / CoT Synthesizer)**:
  - Модуль `CotSynthesizer::synthesize(&thinking)` из `src-tauri/src/adapters/cot_synthesizer.rs` для семантического анализа и синтеза мыслей модели на русском языке.

### 6.2. Что отдаёт Part 02:
- **Part 08 (Backend App Layer / Tauri IPC & Session Resolver)**:
  - Команды: `get_opencode_db_status`, `get_opencode_sessions`, `import_opencode_session_json`.
  - Регистрацию маршрутов: `SessionEngineRoute::OpenCode` и `SessionEngineRoute::OpenCodeImported(PathBuf)`.
  - Функции резолвера: `find_imported_path`, `load_imported_at`, `build_imported_aggregate`.
- **Part 10 / Part 12 (Frontend Store & UI Shell)**:
  - Модели сессий с метаданными `is_imported: true`, `import_coverage`, `compaction_count`.
  - Кнопку и выбор файла импорта `import-session-json-button` в `SessionSelector.tsx`.
- **Part 14 (UI Cumulative Diff Viewer & Export)**:
  - Извлеченные диффы изменений кода из `extract_file_diff_stats` для формирования таблицы `fileDiffStats` в отчётах Markdown и HTML.
- **Part 05 (Deception Detector Engine)**:
  - Чистые структурированные события `StepCard` и `ToolCallRecord` для радара детекции обмана (Deception Radar, Layers 0–6).

### 6.3. Разрешенные открытые вопросы (Статус решений):
- **Сохранение имени модели из SQLite (РЕШЕНО в SPEC.md §11.3, §10.2.7)**:
  Вопрос о потере имени модели полностью закрыт: принудительное затирание `model_id = "unknown"` признано дефектом старой реализации (решение SPEC.md §11.3). Реальное имя модели обязано считываться из колонки `model` таблицы `session` базы данных OpenCode и сохраняться в поле `session.model_id` (fallback на `"unknown"` допускается исключительно при пустом значении `None` в БД). Значение `raw.agent` сохраняется в `session.agent_role` (решение SPEC.md §10.2.7). При этом соблюдается инвариант Model-Agnostic Telemetry (INV-12): по имени модели не вычисляются контекстные окна и цены.

---

## 7. Требования к тестированию и верификации (Testing Strategy & Kill Verification)

Подсистема должна полностью покрываться модульными, интеграционными и мутационными тестами.

### 7.1. Модульное и интеграционное тестирование SQLite адаптера
1. **Полиморфизм полезной нагрузки (7 типов)**:
   - Проверка успешной десериализации всех 7 типов `PartPayload` (`step-start`, `reasoning`, `tool`, `step-finish`, `text`, `compaction`, `file`).
   - Сверка корректности маппинга алиасов (`callID` -> `call_id`, `tool` -> `tool_name`, `text` -> `thinking`, `filename` -> `path`, `byteLength` -> `byte_length`).
2. **Сборка DAG-иерархии**:
   - Тест на графе из 4 сессий (корневая, два прямых дочерних субагента, один вложенный субагент второго уровня).
   - Проверка назначения ролей: у корневой сессии `agent_role == "orchestrator"`, у дочерних — `"subagent"`.
   - Проверка связывания `subagent_ids`: родитель обязан содержать идентификаторы всех своих прямых потомков.
3. **Реляционное считывание из SQLite WAL**:
   - Создание in-memory БД с реляционной схемой (`session`, `message`, `part`).
   - Проверка извлечения сессий, упорядочивания по `created_at` / `time_updated` и корректного суммирования токенов через `calculate_session_tokens`.
4. **Считывание живой БД**:
   - Авто-локация `opencode.db` на хост-системе через `OpenCodeDbLocator::locate()`.
   - Проверка успешности вызова `get_opencode_db_status` (`found: true`, `session_count > 0`).
   - Проверка парсинга реальных событий и синтеза CoT через `CotSynthesizer`.

### 7.2. Тестирование JSON-импорта и устойчивости
1. **Контроль инвариантов на реальных эталонных фикстурах**:
   - **Фикстура A (`opencode_session_export_real.json`, 112 частей)**:
     - 80 смаппленных частей, 32 пропущенных `step-finish`.
     - 0 неизвестных полей (`unknown_fields.is_empty() == true`).
     - Извлечение 6 записей диффов (5 ревизий с unified diff + 1 создание файла).
   - **Фикстура B (`opencode_session_export_foreign.json`, 630 частей)**:
     - 416 смаппленных частей, 186 пропущенных `step-finish`, 28 пропущенных `patch`.
     - Замкнутый баланс D21: `630 == 416 + 186 + 28`.
     - Извлечение 19 записей диффов.
2. **Отказоустойчивость и безопасность (Fail Loudly & Attack Surface)**:
   - `err_invalid_json`: передача невалидного JSON обязана приводить к `OpenCodeParseError::ExportJsonInvalid`.
   - `err_session_mismatch`: несовпадение `msg.info.session_id != file.info.id` обязано приводить к `ExportIntegrity`.
   - `err_duplicate_part`: наличие дубликата `part.id` обязано приводить к `ExportIntegrity`.
   - `err_missing_message_time`: отсутствие `time.created` сообщения обязано приводить к `ExportIntegrity`.
   - `local_collision_pure`: попытка импорта сессии, чей ID уже присутствует в локальной БД, обязана возвращать отказ с понятным сообщением.
   - `filename_id_validation`: попытка импорта с ID, содержащим символы path traversal (`../`, `/`, `\`), обязана блокироваться на этапе `validate_session_id_for_filename`.
   - `save_import_cleans_tmp_on_write_failure`: при сбое записи на диск временный файл `.tmp` обязан гарантированно удаляться.
   - `load_id_mismatch_reports_both_ids`: при несоответствии ID сессии в файле ожидаемому ID сообщение об ошибке обязано содержать оба идентификатора.
   - `find_imported_path_no_parse`: проверка пути обязана выполняться без открытия файла и парсинга содержимого.

### 7.3. Мутационная чувствительность (Kill Verification)
Для гарантии того, что тесты не являются номинальными, тестовый набор должен содержать проверки чувствительности, гарантированно падающие при нарушении логики:
1. **Чувствительность к неизвестным полям**: добавление произвольного поля (например, `part.state.foo_new`) обязано немедленно отражаться в `unknown_fields` покрытия `ImportCoverage`.
2. **Чувствительность к новым типам частей**: добавление части с неизвестным типом (например, `"type": "hologram"`) обязано переводить исход в `PartOutcome::Skipped { reason: PartSkipReason::UnknownType("hologram") }`.
3. **Чувствительность к инварианту баланса D21**: искусственное удаление части из исходов маппера обязано вызывать немедленную панику или возврат ошибки нарушения замкнутого баланса `ExportIntegrity`.
