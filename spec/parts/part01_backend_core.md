# Спецификация Part 01: Backend Core — Storage WAL, Resilient Win32 IO & Low-Level Streaming

> **Назначение документа**: Исчерпывающее техническое руководство и эталонная спецификация для реализации фундаментального слоя бэкенда Agent Observability Inspector (`ai.opencode.observability.inspector`) с нуля, без доступа к исходному коду.

---

## 1. Назначение части и архитектурный контекст

Подсистема **Part 01 (Backend Core)** является базовым фундаментом всего десктопного приложения **Agent Observability Inspector**. Она предоставляет низкоуровневые механизмы доступа к данным внешних AI-агентов (OpenCode, Antigravity, Claude Code, Cline, Roo Code, Cursor), монотонную синхронизацию распределенных событий, высокопроизводительный потоковый конвейер доставки телеметрии в UI (60 FPS) и движок перемотки истории (Time-Travel).

### Ключевые зоны ответственности:
1. **Каноническая доменная модель (Unified Domain Model)**: строго типизированные структуры сессий (`AgentSession`), карточек шагов (`StepCard`), вызовов инструментов (`ToolCallRecord`), рассуждений CoT (`StructuredStepContext`), записей сжатия контекста (`CompactionRecord`) и полиморфных событий (`AgentEvent`).
2. **Гибридные логические часы (Hybrid Logical Clock — HLC)**: обеспечение строгого монотонного каузального порядка распределенных событий между родительским агентом и роем субагентов при сетевых рассинхронизациях и скачках системного времени ОС назад.
3. **Безопасное чтение SQLite WAL без блокировок (Zero-Lock WAL Storage)**: прозрачное инкрементальное чтение баз данных активных процессов агентов без захвата эксклюзивных блокировок, исключающее взаимоблокировки (`SQLITE_BUSY`) и не мешающее пишущим процессам агентов.
4. **Отказоустойчивый разделяемый ввод-вывод Windows (Resilient Win32 IO)**: открытие дескрипторов файлов с нативными флагами `FILE_SHARE_READ | FILE_SHARE_WRITE | FILE_SHARE_DELETE` для предотвращения системных сбоев `ERROR_SHARING_VIOLATION` (код ошибки 32 Win32) при ротации логов, сжатии баз и параллельной записи.
5. **Низкопроцессорный файловый наблюдатель (Debounced Filesystem Watcher)**: отслеживание модификаций WAL-файлов с дебаунсом через системный API `notify` (`ReadDirectoryChangesW` на Windows).
6. **Высокопроизводительный микро-батчер 60 FPS (Streaming Micro-Batcher)**: пакетирование потоковых событий (ANSI-терминал, мысли CoT, изменения состояния) в кванты по 16 мс, защита UI от перегрузки (Backpressure), отбрасывание промежуточных кадров при перегрузке (>25 000 событий в очереди) с гарантированным сохранением управляющих событий (Control Plane).
7. **Кольцевой буфер дедупликации Blake3 (Dedup Ring Buffer)**: скользящее окно LRU на 200 000 криптографических хэшей Blake3 для отсечения дублирующихся событий.
8. **Обнаружение процессов и отслеживание завершения (Process Discovery & Kernel Exit Watching)**: мониторинг запущенных хост-процессов агентов с потреблением CPU <0.1% и мгновенная асинхронная фиксация их завершения по сигналам ядра Windows (`WaitForSingleObject`).
9. **Движок перемотки истории (Time-Travel Engine)**: гибридная схема восстановления исторических состояний (периодические полные снимки + воспроизведение дельт) с защитой монотонности эпохи перемотки истории (`Monotonic Epoch Guard`) и контролем верхней границы шагов (`Sequence History Bound Guard`).
10. **Потоковые метрики без привязки к модели (Model-Agnostic Telemetry)**: расчет скорости генерации токенов по формуле экспоненциального скользящего среднего (EMA), честная оценка заполненности контекстного окна без гадания по имени модели и явный запрет на расчет стоимости (`costUsd = null`).

---

## 2. Архитектурные требования и инварианты

При реализации части с нуля должны строго соблюдаться следующие обязательные инварианты:

| ID | Название | Формулировка инварианта | Реализация в Part 01 |
|---|---|---|---|
| **INV-01** | Zero-Lock SQLite Concurrency | Запрещено захватывать эксклюзивные блокировки на базах агентов или инициировать чекпоинты WAL. Соединения открываются только в режиме `mode=ro` с прагмами `query_only = ON; wal_autocheckpoint = 0; busy_timeout = 3000; read_uncommitted = ON`. Соединение закрывается сразу после транзакции. | `src-tauri/src/storage/sqlite_wal.rs` |
| **INV-02** | Win32 Resilient File Sharing | Открытие файлов на Windows обязано использовать флаги `FILE_SHARE_READ \| FILE_SHARE_WRITE \| FILE_SHARE_DELETE` через `windows-sys` во избежание `ERROR_SHARING_VIOLATION`. | `src-tauri/src/storage/windows_fs.rs` |
| **INV-03** | Fail Loudly & No Silent Fallbacks | Ошибки IPC, Protobuf wire-format или структуры JSON обязаны выбрасывать типизированные исключения с логированием. Запрещены пустые заглушки `catch {}` и фиктивные фоллбэки вида `\|\| 'default'`. | `src-tauri/src/domain/`, IPC-шлюзы |
| **INV-04** | Honest Empty State | При отсутствии баз данных агентов на хосте UI обязан отображать реальное пустое состояние (0 сессий, 0 токенов). Запрещено инжектировать синтетические или моковые данные. | `src-tauri/src/process/detector.rs` |
| **INV-05** | Zero-Fake-Stub Invariant | Запрещены фейковые заглушки, имитирующие работу в проде. Запрещены хардкод-константы для метрик рантайма (FPS, память, CPU). | `src-tauri/src/metrics/`, `process/` |
| **INV-06** | Causal Event Monotonicity (HLC) | События распределенных агентов упорядочиваются через гибридные часы HLC. При скачке системного времени назад физическое время HLC фиксируется на верхней границе (`high-water mark`), а логический счетчик инкрементируется. | `src-tauri/src/domain/hlc.rs` |
| **INV-07** | Bounded LRU Dedup Buffer | Потоковый буфер дедупликации на базе хэшей Blake3 строго ограничен емкостью 200 000 записей (LRU eviction). Емкость не может быть равна нулю (`capacity.max(1)`). | `src-tauri/src/streaming/dedup.rs` |
| **INV-11** | Process Lifecycle Isolation | Отслеживание завершения процессов выполняется строго по PID через системный хэндл Windows `OpenProcess` с ожиданием `WaitForSingleObject`. Категорически запрещено убивать процессы по имени (`taskkill /IM`). | `src-tauri/src/process/exit_watcher.rs` |
| **INV-12** | Model-Agnostic Telemetry | Окно контекста, цена и семантика токенов никогда не выводятся из имени модели (так как агент может работать через proxy combo). Нет явных данных в сессии -> `context_fullness_ratio = None`, `cost_usd = None`. Прайс-таблицы запрещены. | `src-tauri/src/metrics/pricing.rs`, `context.rs` |
| **STREAM-01** | 60 FPS Micro-Batching | События накапливаются и эмитируются в окно 16 мс (`DEFAULT_FRAME_DURATION_MS = 16`, до 500 событий на кадр `DEFAULT_MAX_EVENTS_PER_FRAME = 500`). | `src-tauri/src/streaming/batcher.rs` |
| **STREAM-02** | Lossless Control Plane | При превышении порога бэкпрешера (>25 000 событий в очереди) отбрасываются только сырые текстовые чанки (`TerminalChunk`, `CotChunk`). Управляющие события (`StateChange`, `Compaction`, `DropWarning`, `StreamLifecycle`, `Ping`) отбрасывать строго запрещено. | `src-tauri/src/streaming/batcher.rs` |
| **STREAM-03** | Dual-Target Emission | Батчи событий эмитируются одновременно в целевое окно агента `subagent-{id}` и в главное окно `main`. | `src-tauri/src/streaming/batcher.rs` |
| **TT-01** | Monotonic Epoch Guard | Движок Time-Travel отклоняет любые запросы перемотки с эпохой ниже текущей активной (`epoch < current_epoch`) для защиты от out-of-order сетевых гонок. | `src-tauri/src/timetravel/engine.rs` |
| **TT-02** | Sequence History Bound Guard | Движок Time-Travel отклоняет запросы перемотки в несуществующее будущее (`seq > self.current_state.sequence_id`) строгой ошибкой `TimeTravelError::SequenceOutOfRange(seq)` (решение SPEC.md §11.1). | `src-tauri/src/timetravel/engine.rs` |
| **CONTRACT-01** | Step Kind Canonical JSON Contract | Сериализация `StepKind` строго соответствует `src/contracts/stepKinds.json`: `start`, `reasoning`, `tool_call`, `tool_result`, `assistant_text`, `user_text`, `compaction_boundary`, `error`. При десериализации поддерживается legacy-алиас `user_prompt`. | `src-tauri/src/domain/model.rs` |

---

## 3. Модели данных и структуры (Data Structures & DTOs)

Все структуры данных поддерживают сериализацию/десериализацию через `serde` с правилом преобразования полей в `camelCase` для 100% совместимости с TypeScript-фронтендом (если не указано иное).

### 3.1. Базовые перечисления и типы идентификаторов

```rust
pub type SessionId = String;
pub type MessageId = String;
pub type EventId = String;
pub type ToolCallId = String;
```

#### `AgentEngine`
Движок агента, породивший сессию:
- `OpenCode` (в JSON `"open_code"`)
- `Antigravity` (`"antigravity"`)
- `Cline` (`"cline"`)
- `Roo` (`"roo"`)
- `Cursor` (`"cursor"`)
- `ClaudeCode` (`"claude_code"`)

#### `SessionLifecycle`
Жизненный цикл сессии:
- `Active` (`"active"`) — агент выполняет задачу или ожидает ввода.
- `Compacting` (`"compacting"`) — контекст находится в процессе компакции/суммаризации.
- `Archived` (`"archived"`) — сессия завершена и закрыта.
- `Crashed` (`"crashed"`) — процесс агента аварийно завершился.

#### `StepKind`
Канонические разновидности карточки шага агента:
- `Start` (`"start"`)
- `Reasoning` (`"reasoning"`) — скрытые мысли (Chain-of-Thought).
- `ToolCall` (`"tool_call"`) — вызов инструмента/команды.
- `ToolResult` (`"tool_result"`) — вывод инструмента.
- `AssistantText` (`"assistant_text"`) — видимый ответ пользователю.
- `UserPrompt` (`"user_text"`, alias `"user_prompt"`) — запрос пользователя.
- `CompactionBoundary` (`"compaction_boundary"`) — маркер сжатия контекста.
- `Error` (`"error"`) — ошибка исполнения.

#### `StepStatus`
Статус выполнения шага:
- `Pending` (`"pending"`)
- `Running` (`"running"`)
- `Completed` (`"completed"`)
- `Failed` (`"failed"`)

#### `StreamingChannel`
Канал передачи потоковых данных (в JSON `snake_case`):
- `RawThinking` (`"raw_thinking"`, дефолтное значение `#[default]`) — сырой поток мыслей модели.
- `HumanThoughtRu` (`"human_thought_ru"`) — синтезированная или переведенная мысль на русском языке.
- `IntentActionRu` (`"intent_action_ru"`) — краткое описание текущего намерения.
- `AssistantText` (`"assistant_text"`) — текст ассистента.
- `ToolOutput` (`"tool_output"`) — вывод терминала/инструмента.

---

### 3.2. Токены и метрики сессии

#### `DetailedTokenBreakdown`
Детализация токенов по функциональным сегментам (`Default` инициализирует все поля нулями):
- `system: u64` — токены системного промпта.
- `messages: u64` — токены истории сообщений диалога.
- `tool_calls: u64` — токены схем и аргументов инструментов.
- `thinking: u64` — токены CoT рассуждений модели.
- `total: u64` — сумма по всем сегментам.

#### `TokenUsage`
Полный баланс токенов за шаг или сессию (`Default` инициализирует все поля нулями):
- `input: u64` — входящие токены промпта.
- `output: u64` — исходящие токены генерации.
- `reasoning: u64` — токены промежуточных рассуждений.
- `cache_read: u64` — токены, прочитанные из кэша провайдера.
- `cache_write: u64` — токены, записанные в кэш провайдера.
- `total: u64` — рассчитывается как `input + output + reasoning`.
- `breakdown: DetailedTokenBreakdown` — детализация по сегментам.

**Метод аккумуляции**:
```rust
pub fn accumulate(&mut self, other: &TokenUsage) {
    self.input += other.input;
    self.output += other.output;
    self.reasoning += other.reasoning;
    self.cache_read += other.cache_read;
    self.cache_write += other.cache_write;
    self.total = self.input + self.output + self.reasoning;
    self.breakdown.system += other.breakdown.system;
    self.breakdown.messages += other.breakdown.messages;
    self.breakdown.tool_calls += other.breakdown.tool_calls;
    self.breakdown.thinking += other.breakdown.thinking;
    self.breakdown.total += other.breakdown.total;
}
```

---

### 3.3. Сущности вызова инструментов и структурированного контекста

#### `ToolCallRecord`
Запись выполнения внешнего инструмента:
- `call_id: ToolCallId` — уникальный ID вызова.
- `tool_name: String` — имя инструмента (`bash`, `write_to_file`, `grep_app`, `run_command` и т.д.).
- `arguments: serde_json::Value` — переданные аргументы вызова.
- `output: Option<String>` — стандартный вывод (stdout).
- `error: Option<String>` — стандартная ошибка (stderr).
- `error_signature: Option<String>` — нормализованная сигнатура ошибки для группировки.
- `exit_code: Option<i32>` — код возврата процесса.
- `status: StepStatus` — статус выполнения.
- `start_ms: u64` — временная метка старта (UTC миллисекунды).
- `end_ms: Option<u64>` — временная метка завершения.
- `duration_ms: Option<u64>` — продолжительность вызова.
- `diff: Option<String>` (serde: `default, skip_serializing_if = "Option::is_none"`) — diff изменений кода, если инструмент модифицировал файлы.

#### `StructuredStepContext`
Семантический контекст намерения агента (`Default` инициализирует пустой структурой):
- `intent: String` — что агент пытается сделать на данном шаге.
- `tool: Option<String>` (serde: `default, skip_serializing_if = "Option::is_none"`) — предполагаемый инструмент.
- `entities: Vec<String>` (serde: `default`) — пути к файлам, имена функций, классов или переменных, на которые направлено внимание.
- `motivation: Option<String>` (serde: `default, skip_serializing_if = "Option::is_none"`) — обоснование необходимости действия.
- `next_checkpoint: Option<String>` (serde: `default, skip_serializing_if = "Option::is_none"`) — следующий контрольный пункт верификации.

---

### 3.4. Карточка шага (`StepCard`) и запись сжатия контекста (`CompactionRecord`)

#### `StepCard`
Универсальное представление одного атомарного шага работы агента:
- `sequence_id: u64` — строго монотонный порядковый номер события в сессии.
- `step_id: String` — уникальный строковый идентификатор шага.
- `session_id: SessionId` — идентификатор сессии.
- `message_id: Option<MessageId>` — опциональный ID родительского сообщения.
- `step_index: u32` — относительный индекс шага в текущем ходе.
- `kind: StepKind` — тип шага.
- `status: StepStatus` — текущий статус шага.
- `title: String` — заголовок для отображения в ленте UI.
- `text_content: Option<String>` — текстовый контент шага.
- `tool_call: Option<ToolCallRecord>` — ассоциированный вызов инструмента.
- `token_delta: Option<TokenUsage>` — приращение токенов на этом шаге.
- `cost_delta_usd: Option<f64>` — приращение стоимости (всегда `None` по инварианту INV-12).
- `start_ms: u64` — время начала шага.
- `end_ms: Option<u64>` — время окончания шага.
- `duration_ms: Option<u64>` — продолжительность в миллисекундах.
- `human_thought_ru: Option<String>` (serde: `default, skip_serializing_if = "Option::is_none"`) — объяснение рассуждений на русском языке.
- `intent_action_ru: Option<String>` (serde: `default, skip_serializing_if = "Option::is_none"`) — краткое действие на русском языке.
- `structured_context: Option<StructuredStepContext>` (serde: `default, skip_serializing_if = "Option::is_none"`) — разобранный контекст шага.

#### `CompactionRecord`
Запись события сжатия контекста (`CompactionRecord`):
- `id: String` — идентификатор записи сжатия.
- `sequence_id: u64` — порядковый номер события.
- `timestamp_ms: u64` — временная метка сжатия.
- `pre_tokens: u64` — объем контекста до сжатия (в токенах).
- `post_tokens: u64` — объем контекста после сжатия (в токенах).
- `reduction_percentage: f64` — процент сокращения: `((pre - post) / pre) * 100.0`.
- `summary_text: String` — сгенерированная суммаризация вытесненного контекста.
- `evicted_keys: Vec<String>` — список ключей или файлов, удаленных из оперативной памяти.

---

### 3.5. Сессия агента (`AgentSession`) и статистика импорта

#### `ImportCoverage`
Метрики покрытия при импорте архивных сессий:
- `parts_total: usize` — общее число распарсенных составных частей сообщений.
- `mapped: usize` — число частей, успешно преобразованных в канонические события.
- `skipped: BTreeMap<String, usize>` — словарь пропущенных типов частей с их количеством.
- `unknown_fields: Vec<String>` — список нераспознанных полей формата JSON.

#### `AgentSession`
Корневая сущность сессии агента:
- `id: SessionId` (в JSON `"sessionId"`) — уникальный ID сессии.
- `parent_id: Option<SessionId>` — ID родительской сессии (если агент запущен как субагент).
- `project_id: String` — идентификатор или хэш проекта.
- `engine: AgentEngine` — тип движка агента.
- `title: String` — пользовательское название задачи/сессии.
- `agent_role: String` — роль агента (например, `"Coder"`, `"Architect"`, `"Sisyphus-Junior"`).
- `model_id: String` — идентификатор используемой языковой модели.
- `provider_id: String` — провайдер модели (`anthropic`, `google`, `openai`, `custom`).
- `working_directory: String` — абсолютный путь к рабочей директории проекта.
- `lifecycle: SessionLifecycle` — текущий жизненный статус сессии.
- `tokens: TokenUsage` — накопительные токены сессии.
- `cost_usd: Option<f64>` — расчетная стоимость сессии (всегда `None` по инварианту INV-12).
- `tokens_per_sec: f64` — текущая скорость генерации токенов (EMA).
- `context_fullness_ratio: Option<f64>` — коэффициент заполненности контекста (0.0..1.0+, либо `None`).
- `created_at_ms: u64` — время создания сессии (миллисекунды UTC).
- `updated_at_ms: u64` — время последнего обновления сессии.
- `subagent_ids: Vec<SessionId>` — список ID дочерних субагентов.
- `session_cumulative_tokens: TokenUsage` (serde: `default`) — суммарные токены всех шагов сессии.
- `active_context_tokens: TokenUsage` (serde: `default`) — токены, находящиеся в активном окне контекста на последнем шаге.
- `is_imported: bool` (serde: `default`) — флаг, указывающий, загружена ли сессия из файла экспорта.
- `import_coverage: Option<ImportCoverage>` (serde: `default, skip_serializing_if = "Option::is_none"`) — статистика маппинга (если `is_imported == true`).
- `compaction_count: Option<usize>` (serde: `default, skip_serializing_if = "Option::is_none"`) — количество выполненных компакций за сессию.
- `context_window: Option<u64>` (serde: `default, skip_serializing_if = "Option::is_none"`) — размер окна контекста (только если явно указан в источнике, иначе `None`).

---

### 3.6. Сырая запись SQLite WAL (`RawAgentRecord`) и архитектура запросов

```rust
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct RawAgentRecord {
    pub id: i64,
    pub session_id: String,
    pub event_type: String,
    pub payload_json: String,
    pub timestamp_ms: i64,
}
```

> [!NOTE] Архитектурное уточнение (решение SPEC.md §10.1.1)
> Структура `RawAgentRecord` и жесткий SQL-запрос `SELECT id, session_id, event_type, payload, created_at FROM agent_events WHERE id > ?1` являлись фикцией раннего прототипа: таблицы `agent_events` не существует ни в одном реальном источнике данных (OpenCode использует таблицы `session`/`part`, Antigravity — `trajectory_meta`, Cursor — `ItemTable`).
> В целевой архитектуре универсальный модуль `storage::sqlite_wal` предоставляет низкоуровневые механизмы открытия соединений в режиме Zero-Lock (`open_connection_with_retry`) и генерацию URI (`build_sqlite_wal_uri`), а конкретные запросы к таблицам баз данных выполняются внутри специализированных адаптеров источников (`adapters/opencode/`, `adapters/cursor/` и др.).

---

### 3.7. Гибридные логические часы (HLC)

```rust
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Hash, Serialize, Deserialize)]
pub struct HlcTimestamp {
    pub physical_time_ms: u64,
    pub logical_counter: u32,
    pub node_id: u16,
}
```

- Форматирование через `Display`: `"{physical_time_ms}-{logical_counter:04x}-{node_id:04x}"`.
- Лексикографическое сравнение: сначала по `physical_time_ms`, затем по `logical_counter`, затем по `node_id`.

```rust
pub struct HlcClock {
    node_id: u16,
    latest: HlcTimestamp,
}
```

---

### 3.8. Полиморфная модель событий (`AgentEvent`)

Все события между бэкендом и фронтендом упаковываются в перечисление `AgentEvent` со структурой `{ "type": "...", "payload": { ... } }`:

```rust
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(tag = "type", content = "payload", rename_all = "camelCase", rename_all_fields = "camelCase")]
pub enum AgentEvent {
    SessionDiscovered(AgentSession),
    SessionUpdated(AgentSession),
    StepStarted {
        sequence_id: u64,
        timestamp_ms: u64,
        card: StepCard,
    },
    StepStreamingChunk {
        sequence_id: u64,
        timestamp_ms: u64,
        session_id: SessionId,
        step_id: String,
        #[serde(default)]
        channel: StreamingChannel,
        delta_text: String,
        #[serde(default)]
        chunk_index: u32,
        #[serde(default)]
        is_final: bool,
    },
    StepContextUpdated {
        sequence_id: u64,
        timestamp_ms: u64,
        session_id: SessionId,
        step_id: String,
        #[serde(default, skip_serializing_if = "Option::is_none")]
        intent_action_ru: Option<String>,
        structured_context: StructuredStepContext,
    },
    StepCompleted {
        sequence_id: u64,
        timestamp_ms: u64,
        card: StepCard,
    },
    StreamLifecycle {
        sequence_id: u64,
        timestamp_ms: u64,
        session_id: SessionId,
        lifecycle_event: String,
    },
    Ping {
        sequence_id: u64,
        timestamp_ms: u64,
        session_id: SessionId,
    },
    CompactionOccurred {
        sequence_id: u64,
        timestamp_ms: u64,
        session_id: SessionId,
        compacted_prior_to_msg: MessageId,
        record: CompactionRecord,
    },
    MetricsTick {
        sequence_id: u64,
        timestamp_ms: u64,
        session_id: SessionId,
        tokens_per_sec: f64,
        context_fullness_ratio: Option<f64>,
        cumulative_tokens: TokenUsage,
        cumulative_cost_usd: Option<f64>,
    },
    CausalLinkDetected {
        sequence_id: u64,
        timestamp_ms: u64,
        parent_session_id: SessionId,
        child_session_id: SessionId,
        trigger_tool_call_id: ToolCallId,
    },
    ApiErrorRetry {
        sequence_id: u64,
        timestamp_ms: u64,
        session_id: SessionId,
        status: u16,
        retry_attempt: u32,
        max_retries: u32,
        retry_in_ms: u64,
        message: Option<String>,
    },
}
```

**Методы `AgentEvent`**:
- `pub fn timestamp_ms(&self) -> u64`: возвращает временную метку события. Для `SessionDiscovered` возвращает `s.created_at_ms`, для `SessionUpdated` — `s.updated_at_ms`, для всех остальных вариантов — значение внутреннего поля `timestamp_ms`.
- `pub fn sequence_id(&self) -> Option<u64>`: возвращает `Some(sequence_id)` для 10 вариантов событий, имеющих поле `sequence_id`, и `None` для `SessionDiscovered` и `SessionUpdated`.

> [!IMPORTANT] Правило трансляции карточек шагов в события AgentEvent (решение SPEC.md §11.2.6)
> При преобразовании карточек шагов (`StepCard`) в события шины `AgentEvent` фасадом `universal.rs` или адаптерами строго учитывается реальный статус шага (`card.status`):
> - Если `card.status == StepStatus::Running` или `StepStatus::Pending` $\implies$ формируется `AgentEvent::StepStarted { sequence_id, timestamp_ms, card }`.
> - Если `card.status == StepStatus::Completed` или `StepStatus::Failed` $\implies$ формируется `AgentEvent::StepCompleted { sequence_id, timestamp_ms, card }`.
> - Ошибки рантайма и повторные попытки транслируются в `AgentEvent::ApiErrorRetry`.
> Запрещено безусловно оборачивать все карточки подряд исключительно в `StepCompleted`.

---

### 3.9. События потокового микро-батчера (`ObservabilityEvent`)

События для высокоскоростной передачи в UI через Tauri Event `agent:stream-batch`:

```rust
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(tag = "type", content = "payload")]
pub enum ObservabilityEvent {
    #[serde(rename = "agent:terminal_chunk")]
    TerminalChunk { agent_id: String, stream: String, data: String, timestamp: i64 },
    #[serde(rename = "agent:cot_chunk")]
    CotChunk { agent_id: String, chunk: String, step_id: String, timestamp: i64 },
    #[serde(rename = "agent:state")]
    StateChange { agent_id: String, status: String, timestamp: i64 },
    #[serde(rename = "agent:compact")]
    Compaction {
        agent_id: String,
        before_tokens: u64,
        after_tokens: u64,
        summary: String,
        timestamp: i64,
    },
    #[serde(rename = "agent:drop_warning")]
    DropWarning { agent_id: String, dropped_count: usize, timestamp: i64 },
    #[serde(rename = "agent:stream_lifecycle")]
    StreamLifecycle { agent_id: String, lifecycle_event: String, timestamp: i64 },
    #[serde(rename = "agent:ping")]
    Ping { agent_id: String, timestamp: i64 },
}
```

- Метод `agent_id(&self) -> &str`: возвращает идентификатор целевого агента.
- Метод `is_control_plane(&self) -> bool`: возвращает `true` для `StateChange`, `Compaction`, `DropWarning`, `StreamLifecycle`, `Ping`. Возвращает `false` для текстовых чанков `TerminalChunk` и `CotChunk`.

---

### 3.10. Структуры мониторинга процессов и Time-Travel

#### `AgentKind` (в JSON `snake_case`)
- `OpenCodeDesktop`
- `OpenCodeCli`
- `OpenCodeNodeRuntime`
- `AntigravityIde`
- `AntigravityLanguageServer`
- `Cursor`
- `VSCode`
- `ClaudeCode` — (решение SPEC.md §11.2) вариант для процессов Claude Code (`claude.exe`, `claude-code.exe` и `node.exe` с аргументами `@anthropic-ai`/`claude-code`).

#### `DetectedAgent`
- `pid: u32` — идентификатор процесса ОС.
- `kind: AgentKind` — классификация агента.
- `exe_path: PathBuf` — путь к исполняемому файлу.
- `cmd: Vec<String>` — аргументы командной строки.
- `cwd: Option<PathBuf>` — текущая рабочая директория.
- `root_db_path: Option<PathBuf>` — обнаруженный путь к БД агента.

#### `HostProcessesStatus`
- `opencode_running: bool`
- `antigravity_running: bool`
- `cursor_running: bool`
- `cline_running: bool` (определяется наличием VSCode)
- `roo_running: bool` (определяется наличием VSCode)
- `claude_code_running: bool` (в коде Rust `src-tauri/src/process/detector.rs:29` строго `bool`, в отличие от расхождения `Option<bool>` в SPEC.md §3.9; правильным считается значение из кода)
- `total_running_agents: usize`

#### `ProcessMemoryDto`
- `resident_set_bytes: u64` — размер резидентной памяти процесса в байтах.
- `formatted_mb: String` — строковое представление, округленное до мегабайт (формат `"{:.0}MB"`).

#### `HistoricalSnapshot`
Снимок состояния сессии в конкретный момент (`Default` инициализирует `sequence_id: 0`, `timestamp_ms: 0`, пустыми коллекциями и `active_tool: None`):
- `sequence_id: u64` — контрольный порядковый номер.
- `timestamp_ms: u64` — временная метка.
- `files: HashMap<String, String>` — карта файлов (путь -> содержимое/патч).
- `thoughts: Vec<String>` — накопленные мысли CoT.
- `active_tool: Option<String>` — выполняющийся в данный момент инструмент.
- `active_subagents: Vec<String>` — список активных субагентов.

#### `StateDelta`
Инкрементальные дельты изменения состояния:
- `FileModified { path: String, patch: String }`
- `FileCreated { path: String, content: String }`
- `FileDeleted { path: String }`
- `ThoughtAppended { content: String }`
- `ToolStarted { tool_name: String, args: serde_json::Value }`
- `ToolFinished { tool_name: String, exit_code: i32, result: String }`
- `SubagentSpawned { subagent_id: String, role: String }`
- `SubagentTerminated { subagent_id: String }`

#### `MilestoneKind` и `TimelineMilestone`
- `MilestoneKind`: `FileWrite`, `TestExecution`, `Compaction`, `UserPrompt`, `SubagentSpawn`.
- `TimelineMilestone`:
  - `sequence_id: u64`
  - `kind: MilestoneKind`
  - `label: String`
  - `is_failure: bool`

---

## 4. Детальная спецификация алгоритмов и функций

### 4.1. Гибридные логические часы (`domain::hlc`)

#### `HlcClock::new(node_id: u16) -> Self`
- Инициализирует часы с заданным идентификатором узла `node_id` и начальным значением `latest = HlcTimestamp { physical_time_ms: 0, logical_counter: 0, node_id }`.

#### `HlcClock::system_now_ms() -> u64`
- Возвращает системное время в миллисекундах от эпохи UNIX: `SystemTime::now().duration_since(UNIX_EPOCH)`. При сбое часов возвращает `0`.

#### `HlcClock::now(&mut self) -> HlcTimestamp`
- Обновляет часы по текущему системному времени: `self.now_with_physical_time(Self::system_now_ms())`.

#### `HlcClock::now_with_physical_time(&mut self, physical_now_ms: u64) -> HlcTimestamp`
- **Алгоритм защиты от сдвига времени назад**:
  1. Пусть $l_{\text{old}} = \text{self.latest.physical\_time\_ms}$, $c_{\text{old}} = \text{self.latest.logical\_counter}$.
  2. $l_{\text{new}} = \max(l_{\text{old}}, \text{physical\_now\_ms})$.
  3. Если $l_{\text{new}} == l_{\text{old}}$, то $c_{\text{new}} = c_{\text{old}} + 1$, иначе $c_{\text{new}} = 0$.
  4. Обновляет `self.latest` и возвращает новый `HlcTimestamp`.
  - **Гарантия**: монотонно строго возрастающий таймштамп даже при переводе системных часов назад.

#### `HlcClock::receive_event(&mut self, remote: &HlcTimestamp, physical_now_ms: u64) -> HlcTimestamp`
- **Алгоритм каузального согласования с внешним событием**:
  1. $l_{\text{old}} = \text{self.latest.physical\_time\_ms}$, $l_{\text{remote}} = \text{remote.physical\_time\_ms}$.
  2. $l_{\text{new}} = \max(\max(l_{\text{old}}, \text{physical\_now\_ms}), l_{\text{remote}})$.
  3. Расчет $c_{\text{new}}$:
     - Если $l_{\text{new}} == l_{\text{old}}$ и $l_{\text{new}} == l_{\text{remote}}$: $c_{\text{new}} = \max(c_{\text{old}}, \text{remote.logical\_counter}) + 1$.
     - Иначе если $l_{\text{new}} == l_{\text{old}}$: $c_{\text{new}} = c_{\text{old}} + 1$.
     - Иначе если $l_{\text{new}} == l_{\text{remote}}$: $c_{\text{new}} = \text{remote.logical\_counter} + 1$.
     - Иначе: $c_{\text{new}} = 0$.
  4. Сохраняет и возвращает новый `HlcTimestamp`.
  - **Гарантия**: полученный таймштамп строго превосходит как локальный, так и удаленный.

---

### 4.2. Zero-Lock SQLite WAL Storage (`storage::sqlite_wal`)

#### `build_sqlite_wal_uri(path: &Path) -> String`
- Преобразует относительный или абсолютный путь к SQLite-файлу в URI-строку:
  - Если путь относительный, дополняет текущей рабочей директорией `env::current_dir()`.
  - Нормализует разделители: заменяет `\` на `/`.
  - Удаляет префикс Windows verbatim `//?/` или `\\?\`.
  - **Нормализация с учетом ОС (решение SPEC.md §10.1.5)**:
    - Для Windows сохраняется префикс диска с тремя слэшами: `file:///C:/...`.
    - Для POSIX сохраняется нативный абсолютный путь с тремя слэшами: `file:///path/...`, избегая хрупкого срезания ведущих слэшей через `trim_start_matches('/')`.
  - Результирующий формат: `file:///{clean_path}?mode=ro&_journal_mode=WAL&_busy_timeout=3000`.

#### `SqliteWalReader::new(db_path: &Path) -> Self`
- Создает ридер с сохраненным путем `db_path`.

#### `SqliteWalReader::build_uri(&self) -> String`
- Вызывает `build_sqlite_wal_uri(&self.db_path)`.

#### `SqliteWalReader::open_connection_with_retry(&self) -> Result<Connection, rusqlite::Error>`
- **Параметры повторов**: `max_attempts = 5`, начальный `backoff = Duration::from_millis(15)`.
- **Флаги открытия SQLite**:
  - `SQLITE_OPEN_READ_ONLY`
  - `SQLITE_OPEN_URI`
  - `SQLITE_OPEN_NO_MUTEX`
- **Обязательные PRAGMA запросы**:
  ```sql
  PRAGMA query_only = ON;
  PRAGMA wal_autocheckpoint = 0;
  PRAGMA busy_timeout = 3000;
  PRAGMA read_uncommitted = ON;
  ```
- **Цикл попыток**:
  - На каждой попытке пытается открыть соединение и выполнить батч PRAGMA.
  - При успехе возвращает `Ok(conn)`.
  - При ошибке инкрементирует `attempts`. Если `attempts >= max_attempts` (после 5 неудач), логирует `error!` и возвращает исходную ошибку `Err(err)`.
  - Если попытка не последняя, логирует `warn!`, засыпает на текущий `backoff` (`std::thread::sleep(backoff)`), после чего удваивает `backoff *= 2` (задержки между попытками: 15 мс, 30 мс, 60 мс, 120 мс).

#### `SqliteWalReader::query_incremental_records(&self, last_seen_id: i64, limit: usize) -> Result<Vec<RawAgentRecord>, rusqlite::Error>`
> [!NOTE] Устаревший прототипный метод (решение SPEC.md §10.1.1)
> Метод сохранен в прототипе для обратной совместимости, однако в целевой архитектуре выборки данных осуществляются специализированными адаптерами источников (`adapters/opencode/`, `adapters/cursor/`) через `open_connection_with_retry()`, так как таблицы `agent_events` не существует в реальных агентных средах.

- Открывает соединение через `open_connection_with_retry()`.
- Выполняет параметризованный запрос:
  ```sql
  SELECT id, session_id, event_type, payload, created_at
  FROM agent_events
  WHERE id > ?1
  ORDER BY id ASC
  LIMIT ?2
  ```
- Преобразует строки в структуры `RawAgentRecord` (`id: row.get(0)?`, `session_id: row.get(1)?`, `event_type: row.get(2)?`, `payload_json: row.get(3)?`, `timestamp_ms: row.get(4)?`).
- Соединение автоматически закрывается (`drop`) при выходе из функции, немедленно освобождая разделяемый замок чтения на `-shm` индексе.

---

### 4.3. Отказоустойчивый разделяемый ввод-вывод (`storage::windows_fs`)

#### `open_resilient_read(path: &Path) -> std::io::Result<File>`
- **На Windows (`#[cfg(windows)]`)**:
  - Использует расширение `std::os::windows::fs::OpenOptionsExt`.
  - Вызывает `.share_mode(FILE_SHARE_READ | FILE_SHARE_WRITE | FILE_SHARE_DELETE)`.
  - Открывает файл в режиме чтения `.read(true)`.
  - **Эффект**: файл может параллельно модифицироваться, дополняться, переименовываться или удаляться другим процессом без вызова `ERROR_SHARING_VIOLATION`.
- **На не-Windows (`#[cfg(not(windows))]`)**:
  - Использует стандартный `OpenOptions::new().read(true).open(path)`.

---

### 4.4. Низкопроцессорный файловый наблюдатель (`storage::watcher`)

#### Тип ошибки `WatcherError`:
- `WatcherError::Notify(notify::Error)` (с `#[from]`)
- `WatcherError::DirectoryNotFound(PathBuf)`

#### Структура `WatcherHandle`:
- `_watcher: RecommendedWatcher`
- `stop_flag: Arc<AtomicBool>`
- Реализует трейт `Drop`: при уничтожении выставляет `stop_flag.store(true, Ordering::Relaxed)`, сигнализируя рабочему потоку о завершении.

#### `DbWalWatcher`:
- Поля: `target_dir: PathBuf`, `allowed_extensions: Vec<String>`.
- Конструктор `DbWalWatcher::new(target_dir: impl Into<PathBuf>) -> Self`: список расширений по умолчанию: `[".db", ".db-wal", ".json", ".log"]`.
- Конструктор `DbWalWatcher::for_db_file(db_file_path: &Path) -> Self`: берет родительский каталог файла (`db_file_path.parent().unwrap_or(Path::new("."))`).
- Метод `with_extensions(mut self, extensions: Vec<String>) -> Self`: нормализует расширения (добавляет ведущую точку при отсутствии, переводит в нижний регистр).

#### `DbWalWatcher::start_debounced_watcher(self, change_tx: broadcast::Sender<()>, debounce_duration: Duration) -> Result<WatcherHandle, WatcherError>`
- Проверяет существование каталога `target_dir` (при отсутствии возвращает `WatcherError::DirectoryNotFound`).
- Создает системный наблюдатель `RecommendedWatcher` в нерекурсивном режиме (`RecursiveMode::NonRecursive`).
- Запускает фоновый поток обработки событий `std::thread::spawn`:
  - Опрашивает канал событий `notify_rx` с таймаутом `poll_step = Duration::from_millis(15)`.
  - При получении события: проверяет, оканчивается ли имя любого пути из события на одно из разрешенных расширений. При совпадении выставляет `pending_change = true`, сбрасывает `last_event_time = Instant::now()`.
  - По таймауту ожидания (ветка `RecvTimeoutError::Timeout`): если `pending_change == true` и прошло $\ge \text{debounce\_duration}$, сбрасывает `pending_change = false` и эмитирует уведомление `change_tx.send(())`.
  - При отключении канала (`RecvTimeoutError::Disconnected`): завершает цикл потока.
- Возвращает `WatcherHandle`.

---

### 4.5. Онлайн-реплика в памяти (`storage::snapshot_replica`)

#### `SnapshotReplica::create_in_memory_replica(src_db_path: &Path) -> rusqlite::Result<Connection>`
- Открывает исходную базу через `SqliteWalReader::open_connection_with_retry()`.
- Создает целевую базу данных в оперативной памяти: `Connection::open_in_memory()?`.
- Инициализирует SQLite Online Backup API: `rusqlite::backup::Backup::new(&src_conn, &mut dst_conn)?`.
- Выполняет пошаговое копирование: `backup.run_to_completion(500, Duration::from_millis(5), None)?`:
  - Копирует порциями по 500 страниц.
  - Делает паузу 5 мс между порциями, чтобы не создавать конкуренции с пишущими потоками агента.
- Возвращает независимое соединение с in-memory репликой.

---

### 4.6. Дедупликация Blake3 (`streaming::dedup`)

#### `EventDeduplicator::new(capacity: usize) -> Self`
- Создает кольцевой буфер дедупликации емкостью `capacity.max(1)` (по инварианту INV-07: до 200 000 элементов) на базе `lru::LruCache`, обернутый в `std::sync::Mutex`.

#### `EventDeduplicator::hash_blake3(data: &[u8]) -> [u8; 32]`
- Вычисляет криптографический хэш Blake3: `*blake3::hash(data).as_bytes()`.

#### `EventDeduplicator::is_unique_hash(&self, hash: [u8; 32]) -> bool`
- Захватывает Mutex (с безопасной обработкой `poisoned.into_inner()`).
- **Обновление recency в LRU-буфере (решение SPEC.md §10.1.4)**:
  - Для проверки уникальности и одновременного обновления позиции элемента в голове очереди LRU используется метод `guard.get(&hash).is_some()` (вместо `.contains(&hash)`, который не обновляет позицию недавности в `lru::LruCache`).
  - Если `guard.get(&hash).is_some()` -> возвращает `false` (дубликат, recency обновлен).
  - Иначе -> выполняет `guard.put(hash, ())` и возвращает `true` (уникальное событие).

#### `EventDeduplicator::is_unique_bytes(&self, data: &[u8]) -> bool` / `is_unique_str(&self, id: &str) -> bool`
- Хэширует входные данные и проверяет уникальность через `is_unique_hash`.

#### `EventDeduplicator::generate_uuidv7() -> uuid::Uuid`
- Генерирует время-упорядоченный идентификатор через `uuid::Uuid::now_v7()`.

---

### 4.7. Микро-батчер и защита от перегрузки (`streaming::batcher`)

#### Константы подсистемы:
- `DEFAULT_FRAME_DURATION_MS: u64 = 16` (соответствует частоте кадров 60 FPS).
- `DEFAULT_MAX_EVENTS_PER_FRAME: usize = 500` (максимальное число событий, обрабатываемых за один такт таймера).
- `DEFAULT_BACKPRESSURE_THRESHOLD: usize = 25_000` (глубина очереди канала, при превышении которой активируется сброс промежуточных кадров).

#### Трейт `BatchSink`:
```rust
pub trait BatchSink: Send + Sync + 'static {
    fn emit_batch(&self, target_label: &str, batch: &[ObservabilityEvent]);
}
```

#### Реализация `TauriAppSink`:
- Структура: `pub struct TauriAppSink { app: AppHandle }`.
- Конструктор: `TauriAppSink::new(app: AppHandle) -> Self`.
- Метод `emit_batch`: вызывает `self.app.emit_to(target_label, "agent:stream-batch", batch)`.

#### Конструкторы `StreamingEngine`:
- `StreamingEngine::new(app: AppHandle) -> Self`: вызывает `with_sink(Box::new(TauriAppSink::new(app)), DEFAULT_FRAME_DURATION_MS, DEFAULT_MAX_EVENTS_PER_FRAME, DEFAULT_BACKPRESSURE_THRESHOLD)`.
- `StreamingEngine::with_sink(sink: Box<dyn BatchSink>, frame_duration_ms: u64, max_events_per_frame: usize, backpressure_threshold: usize) -> Self`:
  1. Создает канал `tokio::sync::mpsc::channel` с емкостью `100_000.max(backpressure_threshold.saturating_mul(4))`.
  2. Порождает асинхронную задачу `tokio::spawn`:
     - Настраивает таймер `tokio::time::interval(Duration::from_millis(frame_duration_ms))` с поведением `MissedTickBehavior::Skip`.
     - На каждом тике таймера проверяет глубину очереди `rx.len()`.
     - Если `queue_depth > backpressure_threshold`, флаг `drop_intermediate` становится `true`.
     - В цикле вычитывает до `max_events_per_frame` (500) событий через `rx.try_recv()`.
     - Для каждого события:
       * Если `(drop_intermediate || rx.len() > backpressure_threshold) && !event.is_control_plane()`, событие отбрасывается, а счетчик `dropped_counters[agent_id]` инкрементируется.
       * Иначе событие добавляется в `frame_batches[agent_id]`.
     - Если для агента были отброшены события (`count > 0`), в его батч внедряется `ObservabilityEvent::DropWarning { agent_id, dropped_count: count, timestamp: Utc::now().timestamp_millis() }`.
     - Пачки событий группируются по агентам и отправляются через `sink`:
       * В целевое окно агента: `sink.emit_batch(&format!("subagent-{}", agent_id), &batch)`.
       * В главное окно: `sink.emit_batch("main", &batch)`.
     - При закрытии канала (`Disconnected`) сбрасывает все оставшиеся в буфере события в целевые окна и главное окно, после чего завершает задачу.

#### Метод `dispatch(&self, event: ObservabilityEvent) -> Result<(), String>`:
- Асинхронно отправляет событие в канал `self.tx.send(event).await`.

---

### 4.8. Детектор процессов и наблюдатель завершения (`process`)

#### `AgentDetector::new() -> Self`
- Реализует `Default`.
- Инициализирует структуру `sysinfo::System` с минимальным профилем опроса: только `cmd`, `exe`, `cwd` (потребление CPU < 0.1%):
  ```rust
  let refresh_kind = RefreshKind::nothing().with_processes(
      ProcessRefreshKind::nothing()
          .with_cmd(UpdateKind::Always)
          .with_exe(UpdateKind::Always)
          .with_cwd(UpdateKind::Always),
  );
  ```

#### `AgentDetector::scan_running_agents(&mut self) -> Vec<DetectedAgent>`
- Обновляет процессы через `self.system.refresh_processes_specifics(ProcessesToUpdate::All, true, ...)`.
- Обходит процессы и применяет эвристики:
  1. **OpenCode Desktop**: имя исполняемого файла `OpenCode.exe`. Отсекает вспомогательные процессы Electron/Chromium, содержащие в аргументах `--type=renderer`, `--type=gpu-process`, `--type=utility`, `--type=crashpad-handler`. Находит БД через `locate_opencode_db()`.
  2. **OpenCode CLI**: имя файла `opencode.exe`. Находит БД через `locate_opencode_db()`.
  3. **OpenCode Node Runtime**: имя файла `node.exe`, аргументы содержат `opencode`, `oh-my-opencode` или `@opencode-ai`. Находит БД через `locate_opencode_db()`.
  4. **Antigravity IDE**: имя файла `Antigravity IDE.exe` или `Antigravity.exe` без флага `--type=`.
  5. **Antigravity Language Server**: имя файла `language_server.exe`, в пути к исполняемому файлу содержится `"antigravity"`.
  6. **Cursor IDE**: имя файла `Cursor.exe` без флага `--type=`.
  7. **VSCode**: имя файла `Code.exe` без флага `--type=`.
  8. **Claude Code (решение SPEC.md §11.2)**: исполняемый файл `claude.exe` или `claude-code.exe`, либо имя `node.exe` и в аргументах содержится `@anthropic-ai`, `claude-code` или (`claude` и не содержит `opencode`). Включается в вектор `detected` с типом `AgentKind::ClaudeCode`.
- Возвращает вектор обнаруженных агентов `Vec<DetectedAgent>`.

#### `AgentDetector::get_host_processes_status(&mut self) -> HostProcessesStatus`
- Вызывает `scan_running_agents()`.
- Вычисляет флаги:
  - `opencode_running`: наличие агентов с типами `OpenCodeDesktop`, `OpenCodeCli`, `OpenCodeNodeRuntime`.
  - `antigravity_running`: наличие агентов с типами `AntigravityIde`, `AntigravityLanguageServer`.
  - `cursor_running`: наличие агента с типом `Cursor`.
  - `vscode_running`: наличие агента с типом `VSCode`.
  - `cline_running`: равно значению `vscode_running`.
  - `roo_running`: равно значению `vscode_running`.
  - `claude_code_running`: наличие агента с типом `ClaudeCode` (либо отдельная проверка процессов системы: исполняемый файл `"claude.exe"` / `"claude-code.exe"`, либо `"node.exe"` с `@anthropic-ai` / `claude-code`).
  - `total_running_agents`: длина вектора `agents.len()` (честно включает процессы Claude Code, гарантируя `total_running_agents > 0` при работе только Claude Code согласно решению SPEC.md §11.2).

#### `AgentDetector::locate_opencode_db() -> Option<PathBuf>`
- Поиск пути к базе OpenCode (проверяется физическое существование файла на диске):
  1. Windows: `%USERPROFILE%\.local\share\opencode\opencode.db`
  2. Windows: `%LOCALAPPDATA%\opencode\opencode.db`
  3. Кроссплатформенный fallback: `$HOME/.local/share/opencode\opencode.db`

#### `ProcessExitWatcher::watch_pid(pid: u32, exit_tx: mpsc::Sender<u32>)`
- **На Windows (`#[cfg(windows)]`)**:
  - Выполняется в блокирующем пуле задач Tokio: `tokio::task::spawn_blocking`.
  - Открывает дескриптор процесса через Win32 API:
    ```rust
    let handle: HANDLE = OpenProcess(SYNCHRONIZE | PROCESS_QUERY_LIMITED_INFORMATION, 0, pid);
    ```
  - Если `handle.is_null()`: логирует `warn!`, немедленно отправляет `exit_tx.blocking_send(pid)` и выходит.
  - Блокирует поток ОС на объекте ядра: `WaitForSingleObject(handle, INFINITE)`.
  - По сигналу ядра (процесс завершился): отправляет `exit_tx.blocking_send(pid)` и закрывает хэндл `CloseHandle(handle)`.
- **На не-Windows (`#[cfg(not(windows))]`)**:
  - Асинхронный поллинг через `sysinfo`: опрашивает `system.refresh_processes_specifics(ProcessesToUpdate::Some(&[pid_sys]), ...)` каждые 50 мс. При исчезновении процесса отправляет `exit_tx.send(pid).await` и завершает цикл.

---

### 4.9. Движок истории Time-Travel (`timetravel`)

#### Ошибки `TimeTravelError`:
- `StaleEpoch(u64, u64)` — входящая эпоха перемотки истории меньше активной эпохи движка (`incoming, active`).
- `SequenceOutOfRange(u64)` — запрошенный порядковый номер превышает известную историю сессии.

#### Структура `TimeTravelEngine`:
- `snapshot_interval: u64` — шаг создания полных снимков.
- `current_epoch: u64` — текущая активная эпоха перемотки (начинается с 0).
- `current_state: HistoricalSnapshot` — актуальное состояние ленты.
- `snapshots: HashMap<u64, HistoricalSnapshot>` — словарь контрольных снимков.
- `deltas: BTreeMap<u64, StateDelta>` — упорядоченный реестр изменений.
- `milestones: Vec<TimelineMilestone>` — список ключевых вех сессии.

#### Конструктор `TimeTravelEngine::new(snapshot_interval: u64) -> Self`:
- Создает движок с `snapshot_interval: snapshot_interval.max(1)`.

#### Методы `TimeTravelEngine`:
- `append_event(&mut self, seq: u64, delta: StateDelta)`:
  1. Применяет дельту к `current_state` через `apply_delta_to_state(&mut self.current_state, seq, &delta)`.
  2. Сохраняет дельту в `self.deltas.insert(seq, delta)`.
  3. Если `seq % self.snapshot_interval == 0`, создает полный снимок: `self.snapshots.insert(seq, self.current_state.clone())`.
- `has_snapshot_at(&self, seq: u64) -> bool`: проверяет наличие снимка по ключу `seq`.
- `record_milestone(&mut self, milestone: TimelineMilestone)`: сохраняет веху в `self.milestones`.
- `get_milestones(&self) -> Vec<TimelineMilestone>`: возвращает копию списка вех.
- `scrub_to(&mut self, seq: u64, epoch: u64) -> Result<HistoricalSnapshot, TimeTravelError>`:
  1. **Monotonic Epoch Guard**: проверяет `if epoch < self.current_epoch => return Err(TimeTravelError::StaleEpoch(epoch, self.current_epoch))`. Обновляет `self.current_epoch = epoch`.
  2. **Sequence History Bound Guard (решение SPEC.md §11.1)**: проверяет верхнюю границу известной истории событий: `if seq > self.current_state.sequence_id { return Err(TimeTravelError::SequenceOutOfRange(seq)); }`. Запросы перемотки в несуществующее будущее отклоняются строгой ошибкой, исключая возврат последнего состояния с подменой sequence ID.
  3. Если `seq == 0`, возвращает дефолтный снимок `HistoricalSnapshot::default()`.
  4. Находит ближайший предшествующий снимок: `nearest_base = (seq / self.snapshot_interval) * self.snapshot_interval`.
  5. Загружает базовое состояние: снимок из `self.snapshots.get(&nearest_base)` (или дефолтное, если `nearest_base == 0` или снимок отсутствует).
  6. Быстрая перемотка дельт (fast-forward): обходит диапазон дельт `self.deltas.range((nearest_base + 1)..=seq)` и последовательно накладывает их на состояние.
  7. Устанавливает результирующий `state.sequence_id = seq` и возвращает снимок.

#### Логика применения дельт `apply_delta_to_state(state: &mut HistoricalSnapshot, seq: u64, delta: &StateDelta)`:
- `state.sequence_id = seq`.
- `StateDelta::FileCreated { path, content }`: `state.files.insert(path.clone(), content.clone())`.
- `StateDelta::FileModified { path, patch }`: `state.files.insert(path.clone(), patch.clone())` (в коде упрощенная модель/заглушка: сохраняет строку патча как значение).
- `StateDelta::FileDeleted { path }`: `state.files.remove(path)`.
- `StateDelta::ThoughtAppended { content }`: `state.thoughts.push(content.clone())`.
- `StateDelta::ToolStarted { tool_name, .. }`: `state.active_tool = Some(tool_name.clone())`.
- `StateDelta::ToolFinished { .. }`: `state.active_tool = None`.
- `StateDelta::SubagentSpawned { subagent_id, .. }`: если отсутствует в `active_subagents`, добавляет `state.active_subagents.push(subagent_id.clone())`.
- `StateDelta::SubagentTerminated { subagent_id }`: удаляет из `active_subagents` через `retain(|id| id != subagent_id)`.

---

### 4.10. Телеметрические метрики (`metrics`)

#### `ContextWindowGauge`
- Реализует `Default`. Конструктор `new() -> Self`.
- Метод `calculate(&self, capacity: Option<u64>, current_tokens: u64) -> Option<(f64, ContextHealthZone)>`:
  - Если `capacity` равно `None` или `0` -> возвращает `None` (честный отказ от угадывания).
  - Иначе: `ratio = (current_tokens as f64) / (cap as f64)`.
  - Границы зон здоровья:
    * `ratio < 0.70` -> `ContextHealthZone::Safe`
    * `0.70 <= ratio < 0.85` -> `ContextHealthZone::Moderate`
    * `0.85 <= ratio < 0.95` -> `ContextHealthZone::Warning`
    * `ratio >= 0.95` -> `ContextHealthZone::Critical`
  - **Инвариант**: значение `ratio` не зажимается искусственно (no clamping); при превышении окна оно честно превышает `1.0`.

#### `RequestCostCalculator`
- Реализует `Default`. Конструктор `new() -> Self`.
- Метод `calculate(&self, _model_id: &str, _tokens: &TokenUsage) -> Option<f64>`:
  - Всегда возвращает `None` (в коде заглушка / архитектурный инвариант INV-12).
  - **Обоснование**: агент работает через proxy-комбо (OmniRoute), фактическая модель на бэкенде может динамически подменяться, поэтому имя модели не определяет тарифную сетку. Расчет стоимости по имени модели запрещен.

#### `TokenVelocityEma`
- Экспоненциальное скользящее среднее скорости генерации (токенов в секунду).
- Поля: `alpha: f64`, `current_velocity: f64`, `initialized: bool`.
- `Default`: инициализирует со сглаживанием $\alpha = 0.2$ (`TokenVelocityEma::new(0.2)`).
- Конструктор `new(alpha: f64) -> Self`: с ограничением `alpha.clamp(0.01, 1.0)`, `current_velocity = 0.0`, `initialized = false`.
- Метод `update(&mut self, delta_tokens: u64, delta_time_ms: u64) -> f64`:
  - Если `delta_time_ms == 0`, возвращает `self.current_velocity` без изменений.
  - Мгновенная скорость: $v_{\text{inst}} = \frac{\text{delta\_tokens}}{\text{delta\_time\_ms} / 1000.0}$.
  - Если не инициализировано: $v_{\text{curr}} = v_{\text{inst}}$, `self.initialized = true`.
  - Иначе: $v_{\text{curr}} = \alpha \cdot v_{\text{inst}} + (1.0 - \alpha) \cdot v_{\text{curr}}$.
  - Возвращает $v_{\text{curr}}$.
- Метод `current(&self) -> f64`: возвращает текущую скорость `self.current_velocity`.
- Метод `reset(&mut self)`: сбрасывает `self.current_velocity = 0.0`, `self.initialized = false`.

---

## 5. Внешние интерфейсы, IPC и форматы взаимодействия

### 5.1. Команды Tauri IPC (вызываемые из Frontend)

Службы и типы Part 01 предоставляют основу для системных IPC-команд (регистрируемых в invoke-handler приложения):

| Название команды | Сигнатура в Rust | Параметры | Возвращаемое значение | Назначение |
|---|---|---|---|---|
| `get_host_processes_status` | `pub fn get_host_processes_status() -> Result<HostProcessesStatus, String>` | Нет | `HostProcessesStatus` | Быстрый срез статуса запущенных процессов AI-агентов в ОС через `AgentDetector` |
| `get_process_memory_info` | `pub fn get_process_memory_info() -> Result<ProcessMemoryDto, String>` | Нет | `ProcessMemoryDto` (`residentSetBytes: u64`, `formattedMb: String`) | Честный замер RSS памяти текущего десктоп-процесса через `sysinfo` |
| `deterministic_verify` | `pub fn deterministic_verify(a: u64, b: u64) -> u64` | `a: u64, b: u64` | `u64` (результат `a.saturating_add(b)`) | Арифметический nonce-гейт проверки целостности IPC канала |

### 5.2. Потоковые события Tauri (Server -> Client)

- **Название события**: `"agent:stream-batch"`
- **Целевые окна**: `"main"` и `"subagent-{agent_id}"`
- **Тело события**: JSON-массив объектов `ObservabilityEvent`:
  ```json
  [
    {
      "type": "agent:terminal_chunk",
      "payload": {
        "agent_id": "ses_123",
        "stream": "stdout",
        "data": "Running cargo check...\n",
        "timestamp": 1789272719500
      }
    },
    {
      "type": "agent:cot_chunk",
      "payload": {
        "agent_id": "ses_123",
        "chunk": "Checking compiler diagnostics",
        "step_id": "step_004",
        "timestamp": 1789272719510
      }
    }
  ]
  ```

---

## 6. Взаимодействие с другими частями системы

```
                            ┌────────────────────────────────────────┐
                            │    OS Environment & Agent Processes    │
                            │  (OpenCode, Antigravity, VSCode, etc.) │
                            └───────────────────┬────────────────────┘
                                                │
                     WAL Files on Disk / Win32  │ Process Handles / PIDs
                                                ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                               Part 01: Backend Core                                    │
│  ┌───────────────────────┐ ┌──────────────────────┐ ┌────────────────────────────────┐  │
│  │   storage::sqlite_wal │ │  storage::windows_fs │ │       process::detector        │  │
│  │   Zero-Lock Reads     │ │  FILE_SHARE_*        │ │       process::exit_watcher    │  │
│  └───────────┬───────────┘ └──────────┬───────────┘ └────────────────┬───────────────┘  │
│              │                        │                              │                 │
│              ▼                        ▼                              ▼                 │
│  ┌──────────────────────────────────────────────────────────────────────────────────┐  │
│  │     domain::model, domain::events, domain::hlc, metrics, timetravel, dedup       │  │
│  └──────────────────────────────────────┬───────────────────────────────────────────┘  │
│                                         │                                              │
│                                         ▼                                              │
│                        ┌─────────────────────────────────┐                             │
│                        │       streaming::batcher        │                             │
│                        │   60 FPS (16ms) / Backpressure  │                             │
│                        └────────────────┬────────────────┘                             │
└─────────────────────────────────────────┼──────────────────────────────────────────────┘
                                          │
                   AgentEvent / DTOs      │ "agent:stream-batch" (Tauri IPC)
                                          ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              Потребители в других частях                               │
│  • Part 02–04 (Adapters): используют SqliteWalReader, open_resilient_read, доменные DTO │
│  • Part 05–06 (Deception): анализируют ToolCallRecord.diff, StepCard.human_thought_ru │
│  • Part 07 (Anti-Slop / Tray): вызывают AgentDetector, реагируют на сбои процессов     │
│  • Part 08 (App IPC Commands): регистрируют команды в invoke_handler                   │
│  • Parts 09–17 (Frontend UI): получают stream-batch, рендерят в Terminal / Zustand    │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

- **Что принимает Part 01**:
  - Файлы SQLite WAL (`opencode.db`, `*.db-wal`), транскрипты и логи агентов с файловой системы.
  - Таблицу процессов и системные хэндлы от ядра ОС (Windows API / sysinfo).
  - События от специализированных адаптеров (Parts 02, 03, 04).
- **Что отдает Part 01**:
  - **Для адаптеров (Parts 02–04)**: утилиты бессимптомного чтения SQLite (`SqliteWalReader`), разделяемого чтения файлов (`open_resilient_read`), генератор UUIDv7 и канонические структуры `AgentSession`, `StepCard`, `AgentEvent`, `CompactionRecord`. Универсальный фасад и адаптеры транслируют карточки шагов в события шины с учетом реального статуса (`StepStarted` для незавершенных, `StepCompleted` для готовых, `ApiErrorRetry` для сбоев рантайма — решение SPEC.md §11.2.6).
  - **Для детектора обмана (Parts 05–06)**: дедуплицированные события, распарсенные мысли CoT, структурированные вызовы инструментов и unified диффы.
  - **Для диагностических служб и трея (Part 07)**: статус запущенных процессов (`HostProcessesStatus`), сигналы выхода агентов из `ProcessExitWatcher`.
  - **Для IPC-команд (Part 08)**: типы данных DTO для сериализации, методы перемотки истории Time-Travel.
  - **Для фронтенда (Parts 09–17)**: сгруппированные батчи событий с ограничением 60 FPS, метрики памяти процесса, чистые пустые состояния при отсутствии агентов, события в целевые окна и Detached Windows (открепленные окна).

---

## 7. Крайние случаи, ошибки и устойчивость к сбоям

1. **Конфликт совместного доступа к файлу (`ERROR_SHARING_VIOLATION` / Win32 error 32)**:
   - *Ситуация*: Агент производит ротацию лога или пишет в файл в момент открытия файла инспектором.
   - *Решение*: Использование `open_resilient_read` с флагами `FILE_SHARE_READ | FILE_SHARE_WRITE | FILE_SHARE_DELETE`. Если конфликт все же возник на уровне SQLite, срабатывает экспоненциальный retry в `open_connection_with_retry` (до 5 попыток с задержками 15, 30, 60, 120 мс).
2. **Блокировка базы данных SQLite (`SQLITE_BUSY`)**:
   - *Ситуация*: Пишущий процесс агента удерживает транзакцию записи WAL.
   - *Решение*: `PRAGMA query_only = ON; PRAGMA wal_autocheckpoint = 0; PRAGMA busy_timeout = 3000; PRAGMA read_uncommitted = ON`. Читатель читает незакоммиченные кадры WAL без ожидания контрольной точки и немедленно освобождает соединение.
3. **Лавина потоковых событий (шторм терминального вывода > 25 000 событий)**:
   - *Ситуация*: Инструмент вывел в stdout мегабайты текста (например, `cat` огромного лога).
   - *Решение*: Порог бэкпрешера 25 000 событий. Промежуточные текстовые чанки отбрасываются, генерируется одно сводное предупреждение `ObservabilityEvent::DropWarning`, а управляющие события (`StateChange`, `Compaction`) гарантированно доставляются в UI.
4. **Сдвиг системного времени назад (NTP skew, переход на зимнее время)**:
   - *Ситуация*: Системное время ОС скакнуло назад во время сессии.
   - *Решение*: `HlcClock` отслеживает верхнюю границу (`high-water mark`). Физическое время не откатывается, инкрементируется `logical_counter`, монотонность сохраняется.
5. **Внезапное завершение агента (Crash, OOM, `kill -9`, `taskkill`)**:
   - *Ситуация*: Процесс агента завершен операционной системой без записи финального статуса в БД.
   - *Решение*: `ProcessExitWatcher` ожидает сигнал объекта ядра Windows (`WaitForSingleObject`). При завершении процесса мгновенно отправляется PID в канал завершения, позволяя системе перевести статус сессии в `Crashed` без зависания UI.
6. **Нарушение очередности запросов перемотки истории Time-Travel**:
   - *Ситуация*: Из-за задержек сети/IPC запрос перемотки на шаг 50 (эпоха 1) пришел позже, чем запрос на шаг 100 (эпоха 2).
   - *Решение*: `TimeTravelEngine` сверяет эпоху с `current_epoch`. Устаревший запрос отклоняется с ошибкой `TimeTravelError::StaleEpoch(1, 2)`.
7. **Неизвестная модель или динамический провайдер (Proxy Combo)**:
   - *Ситуация*: Агент использует неизвестную модель или прокси-роутер.
   - *Решение*: Никаких дефолтных эвристик цен и контекста. `RequestCostCalculator` возвращает `None`, `costUsd = null`, `context_fullness_ratio = None`. В UI честно отображается `n/a`.
8. **Попытка перемотки истории в несуществующее будущее (`seq > max_seq`)**:
   - *Ситуация*: Запрос перемотки пришел с порядковым номером `seq`, превышающим последний известный шаг в сессии.
   - *Решение (решение SPEC.md §11.1)*: `TimeTravelEngine` проверяет `seq > self.current_state.sequence_id` и возвращает строгую ошибку `Err(TimeTravelError::SequenceOutOfRange(seq))`. Запрещено возвращать последнее доступное состояние с подменой `sequence_id = seq`.

---

## 8. Подозрения на ошибки в коде и архитектурные несоответствия

1. ⚠️ **Подозрение на ошибку в коде: Неиспользуемый вариант ошибки `TimeTravelError::SequenceOutOfRange`**:
   - *Файл*: `src-tauri/src/timetravel/engine.rs`.
   - *Суть*: Ошибка `TimeTravelError::SequenceOutOfRange(u64)` объявлена в enum, но нигде в `scrub_to` или других методах не возвращается. При запросе `seq`, значительно превышающего последнюю известную дельту в истории, метод `scrub_to` не возвращает ошибку, а молча применяет все существующие дельты и принудительно устанавливает `state.sequence_id = seq`.
   - *Как должно быть по замыслу (решение SPEC.md §11.1)*: Метод `scrub_to` должен проверять верхнюю границу известной последовательности событий: `if seq > self.current_state.sequence_id { return Err(TimeTravelError::SequenceOutOfRange(seq)); }`. Запросы с опережением истории отклоняются строгой ошибкой.
2. ⚠️ **Подозрение на ошибку в коде: Отсутствие `ClaudeCode` в `AgentKind` и занижение `total_running_agents`**:
   - *Файл*: `src-tauri/src/process/detector.rs`.
   - *Суть*: В перечислении `AgentKind` отсутствуют варианты для Claude Code. Метод `scan_running_agents()` не создает записей `DetectedAgent` для процессов Claude Code. При этом метод `get_host_processes_status()` проверяет активность Claude Code отдельным проходом по системным процессам (`claude_code_running = true`). Из-за этого поле `total_running_agents = agents.len()` не учитывает процессы Claude Code (например, если запущен только Claude Code, `claude_code_running == true`, но `total_running_agents == 0`).
   - *Как должно быть по замыслу (решение SPEC.md §11.2)*: В перечисление `AgentKind` должен быть добавлен вариант `ClaudeCode`, метод `scan_running_agents()` должен обнаруживать эти процессы и включать их в вектор `detected`, а `total_running_agents` должен корректно отражать общее число всех запущенных агентов.
3. ⚠️ **Подозрение на ошибку в коде: `LruCache::contains` не обновляет позицию элемента при дедупликации**:
   - *Файл*: `src-tauri/src/streaming/dedup.rs`.
   - *Суть*: В методе `is_unique_hash` выполняется проверка `if guard.contains(&hash) { false } else { guard.put(hash, ()); true }`. В структуре `lru::LruCache` метод `.contains()` намеренно не обновляет recency (позицию недавности) элемента. В результате повторяющиеся хэши событий не передвигаются в начало очереди и могут быть преждевременно вытеснены при заполнении кольцевого буфера в 200 000 элементов.
   - *Как должно быть по замыслу (решение SPEC.md §10.1.4)*: Для корректного обновления позиции при повторном обнаружении следует использовать `guard.get(&hash).is_some()`.
4. ⚠️ **Подозрение на ошибку в коде: Потенциально некорректная нормализация POSIX путей в `build_sqlite_wal_uri`**:
   - *Файл*: `src-tauri/src/storage/sqlite_wal.rs`.
   - *Суть*: Функция выполняет `let clean_path = path_str.trim_start_matches('/');` и затем формирует `format!("file:///{clean_path}...")`. На POSIX абсолютный путь начинается со слэша (`/home/...`), и его удаление с последующей конкатенацией работает только при условии ровно одного ведущего слэша.
   - *Как должно быть по замыслу (решение SPEC.md §10.1.5)*: Форматирование SQLite URI должно явно учитывать различия операционных систем (Windows vs POSIX).
5. ⚠️ **Подозрение на ошибку в коде: Чтение несуществующей таблицы `agent_events` в `storage/sqlite_wal.rs`**:
   - *Файл*: `src-tauri/src/storage/sqlite_wal.rs`.
   - *Суть*: Метод `query_incremental_records` выполняет жесткий SQL-запрос `SELECT id, session_id, event_type, payload, created_at FROM agent_events WHERE id > ?1`. Однако таблицы `agent_events` не существует ни в одном реальном источнике данных (OpenCode использует таблицы `session`/`part`, Antigravity — `trajectory_meta`, Cursor — `ItemTable`). Этот код являлся абстрактной фикцией старого прототипа.
   - *Как должно быть по замыслу (решение SPEC.md §10.1.1)*: Универсальный модуль `sqlite_wal.rs` должен предоставлять функции выполнения произвольных SQL-запросов чтения в режиме Zero-Lock (`open_connection_with_retry`) и построения URI (`build_sqlite_wal_uri`), а конкретные запросы к таблицам баз данных должны находиться внутри специализированных адаптеров источников (`adapters/opencode/`, `adapters/cursor/` и др.).
