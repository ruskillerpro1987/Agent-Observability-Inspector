# Спецификация Part 04: Ingestion Adapters — Claude Code, Cline, Roo-Code, Cursor & CoT Synthesizer

> **Область спецификации**: Ingestion-адаптеры сбора телеметрии Claude Code, Cline, Roo-Code, Cursor Composer и Tier-1 синтезатор рассуждений Chain-of-Thought (CoT).  
> **Назначение документа**: Исчерпывающее техническое руководство и эталонная спецификация для реализации с нуля подсистемы сбора, нормализации, потокового восстановления и семантического анализа траекторий автономных AI-агентов Claude Code, Cline, Roo-Code, Cursor Composer, а также Tier-1 синтезатора рассуждений Chain-of-Thought (CoT).

---

## 1. Назначение части и архитектурный контекст

Подсистема **Part 04 (Ingestion Adapters — Claude Code, Cline, Roo-Code, Cursor & CoT Synthesizer)** отвечает за адаптацию разнородных источников телеметрии четырёх семейств автономных кодинг-агентов в каноническую доменную модель инспектора наблюдаемости (`AgentSession`, `StepCard`, `ToolCallRecord`, `AgentEvent`).

В то время как OpenCode (Part 02) и Antigravity (Part 03) используют специализированные реляционные хранилища SQLite и бинарные Protobuf-потоки, агенты Part 04 порождают данные в трёх принципиально различных парадигмах:
1. **Claude Code (Anthropic CLI)**: структурированные JSONL-транскрипты сессий с многократной перезаписью узлов, сложной трёхуровневой моделью токенов (свежий ввод, cache-creation, cache-read), внешним выносом тяжелых логов инструментов (`<persisted-output>`) и синтезом unified diff из внутренних объектов `structuredPatch`.
2. **Cline & Roo-Code (VS Code Extensions)**: потоковые JSON-файлы `ui_messages.json`, непрерывно дописываемые расширением в процессе генерации (включая невалидные срезы при незакрытых массивах), в сочетании с реляционным реестром метаданных сессий в SQLite `state.vscdb` (ключи `{ext_id}.taskHistory` в таблице `ItemTable`).
3. **Cursor IDE (Composer & Agent)**: базы данных рабочего пространства VS Code / Cursor `workspaceStorage/<hash>/state.vscdb`, содержащие сессии Composer в сериализованном виде (`composer.composerData` или `workbench.panel.composermessages.composers`), диффы блоков кода и действия во встроенном терминале.
4. **Tier-1 CoT Synthesizer (`cot_synthesizer.rs`)**: высокоскоростной детерминированный движок (< 1 мс, zero-alloc regex/AST), преобразующий неструктурированные рассуждения модели и технические псевдо-заголовки в стандартизированные сущности: русскоязычное намерение (`intent_action_ru`), очищенную мысль (`human_thought_ru`) и распознанные программные сущности (`entities`). Модуль спроектирован как общий сервис для всех адаптеров кодовой базы: он обязан вызываться при обработке мыслей модели во всех адаптерах (Claude Code, Cline, Roo-Code, Cursor, OpenCode, Antigravity) (решение SPEC.md §11.1.5, §10.2.12).

### Ключевые зоны ответственности:
- **Claude Code**: двухпроходный конвейер дедупликации UUID (last-wins) с детектированием смещения родительских связей (`reparented_uuids`); строгая хронологическая сортировка по миллисекундным меткам времени со стабильным тай-брейкером номера строки; трёхуровневая дедупликация токенов по `message.id` (устранение дублирования контекста между блоками одного ответа модели); автоматическое определение inclusive/exclusive схем кэша токенов (`usage_input_includes_cache`); генерация unified diff из `structuredPatch` и all-additions diff для вновь создаваемых файлов; очистка поля `originalFile` для защиты от переполнения оперативной памяти (OOM); безопасное частичное чтение внешних логов `expand_persisted_output` (seek по 4 КБ head + 16 КБ tail с изоляцией директории `/tool-results/`); отсечение сервисных сообщений гарнисса (`isMeta: true`); извлечение кодов возврата CLI по регулярному выражению (`Exit code <N>`); char-safe усечение заголовков сессий (порог > 60 символов, усечение до 57 + `...`); отслеживание процессов `claude.exe` через `AgentKind::ClaudeCode` (решение SPEC.md §11.1.2, §10.1.3).
- **Cline & Roo-Code**: авто-восстановление невалидных срезов JSON массива (`parse_ui_messages_resilient`) при межпроцессном чтении в реальном времени через обратный поиск `}` и добавление `]`; сопоставление полиморфных сообщений (`say: task, reasoning, tool, command, command_output, text, error, completion_result`, `ask`); извлечение метаданных токенов из `state.vscdb` (`ItemTable`) и служебных сообщений `api_req_finished`; специализация роли режима Roo-Code (`roo-coder`) и Cline (`cline-assistant`); строгая синхронизация статусов `ToolCallRecord` со статусом `StepCard` (решение SPEC.md §10.2.14).
- **Cursor IDE**: кроссплатформенное обнаружение рабочих пространств `workspaceStorage`; процентное декодирование URI путей (`decode_workspace_uri`); извлечение сессий Composer из таблицы `ItemTable` SQLite через Zero-Lock прагмы; детерминированная эвристическая оценка токенов `(char_count / 4).max(100)` с разбиением 75% input / 25% output; монотонное упорядочивание шагов сессии через синтетические временные метки `base_ts + (seq * 100)`; маппинг диффов `code_block_diffs` и терминальных команд `terminal_actions` в карточки шагов `StepCard`; строгий предикат `is_cursor_task` для исключения ложных срабатываний (решение SPEC.md §10.2.13).
- **CoT Synthesizer**: определение преобладания кириллицы (`cyrillic_count > 10 && cyrillic_count >= latin_count`); удаление псевдо-заголовков шагов (`RE_STEP_PSEUDO_HEADER`); защита токенов в обратных кавычках (`__CODE_TOKEN_X__`); разделение склеенных путей файлов и предложений (`RE_PATH_BOUNDARY`); дедуплицированное извлечение путей к файлам и имен идентификаторов (до 8 элементов); классификация интентов по 8 категориям ключевых слов.

---

## 2. Архитектурные требования и инварианты

При реализации подсистемы с нуля должны быть строго соблюдены следующие обязательные требования и архитектурные инварианты:

| ID | Название | Требование / Ограничение | Модуль реализации |
|---|---|---|---|
| **INV-01** | Zero-Lock SQLite Concurrency | Любой доступ к базам данных VS Code / Cursor `state.vscdb` выполняется строго с флагами `SQLITE_OPEN_READ_ONLY \| SQLITE_OPEN_URI \| SQLITE_OPEN_NO_MUTEX` и выполнением прагм: `PRAGMA query_only = ON; wal_autocheckpoint = 0; busy_timeout = 2000; read_uncommitted = ON; mmap_size = 0;`. | `cline/discovery.rs`, `cursor/mod.rs` |
| **INV-03** | Fail Loudly & No Silent Fallbacks | При отсутствии файлов, повреждении записей или несовпадении ID адаптер возвращает явную ошибку `Result::Err(String)`. Категорически запрещено подменять пустые или битые данные синтетическими мок-сессиями. | Все модули адаптеров |
| **INV-04** | Honest Empty State | При отсутствии баз данных или сессий агентов на хосте адаптер возвращает честный пустой результат (0 сессий). Запрещен инжект синтетических или моковых данных в runtime-окружении. | Все модули адаптеров |
| **INV-06** | Causal Event Monotonicity | События, формируемые адаптерами, упорядочиваются по возрастанию физического времени `timestamp_ms` со стабильным тай-брейкером номера строки (Claude Code) или синтетическим смещением `base_ts + seq * 100` (Cursor). Результирующие `sequence_id` нумеруются строго монотонно от `1` до `N`. | `claude_code/parser.rs`, `cline/parser.rs`, `cursor/parser.rs` |
| **INV-12** | Model-Agnostic Telemetry | Категорически запрещено выводить размер контекстного окна, стоимость в долларах или семантику токенов из строкового имени модели (модели могут работать через прокси-комбо). Поле `cost_usd` всегда устанавливается в `None`, `context_fullness_ratio` в `None`, `context_window` в `None`. | `claude_code/parser.rs`, `cline/session.rs`, `cursor/parser.rs` |
| **COT-01** | Universal CoT Synthesis | Все адаптеры (Claude Code, Cline, Roo-Code, Cursor) обязаны вызывать `CotSynthesizer::synthesize()` для всех рассуждений модели, заполняя `human_thought_ru`, `intent_action_ru` и `structured_context` (решение SPEC.md §11.1.5, §10.2.12). | `claude_code/parser.rs`, `cline/parser.rs`, `cursor/parser.rs` |
| **STATUS-01** | Cline Tool Status Sync | Статус вложенного инструмента `ToolCallRecord` обязан строго соответствовать статусу оборачивающей карточки шага `StepCard` (`Running` только при `partial == true`, иначе `Completed`) (решение SPEC.md §10.2.14). | `cline/parser.rs` |
| **CURSOR-01** | Strict Cursor Task Predicate | Предикат `is_cursor_task` обязан проверять наличие конкретного ID задачи в кэше сессий Cursor или префикс `'cursor_'` / `'comp_'`, исключая ложные срабатывания по факту существования папки `workspaceStorage` (решение SPEC.md §10.2.13). | `commands/universal.rs` |
| **FACADE-01** | Universal Facade Status & Error Mapping | Универсальный фасад `universal.rs` обязан транслировать шаги с учетом их реального статуса (`StepStarted` для незавершенных, `StepCompleted` для готовых), поддерживая события `ApiErrorRetry` при наличии ошибок рантайма (решение SPEC.md §11.2.6). | `commands/universal.rs` |
| **PROC-01** | Claude Code Host Process Detection | Процессы `claude.exe` включаются в перечисление `AgentKind::ClaudeCode` детектора хост-процессов для честного учета в `HostProcessesStatus.total_running_agents` (решение SPEC.md §11.1.2, §10.1.3). | `process/detector.rs` |
| **STATUSBAR-01** | Claude Code Status Bar DB Label | Для сессий Claude Code в строке статуса активной базы данных выводится лейбл `'claude-transcripts.jsonl'` (решение SPEC.md §11.1.20). | `components/layout/` |
| **MEM-01** | Memory Bounding & OOM Guard | При парсинге Claude Code поле `toolUseResult.originalFile` обязано удаляться из памяти на первом проходе дедупликации. Размер файлов внешних логов при вызове `expand_persisted_output` ограничивается через `seek` 4 КБ начала и 16 КБ хвоста. Количество строк синтезируемого patch для создаваемых файлов ограничено `MAX_CREATED_FILE_PATCH_LINES = 2000`. | `claude_code/parser.rs` |
| **SEC-01** | Path Traversal Protection | В функции `expand_persisted_output` чтение файла по пути из маркера разрешено строго в том случае, если нормализованный путь содержит подстроку `/tool-results/`. Чтение произвольных системных файлов заблокировано. | `claude_code/parser.rs` |
| **UTF8-01** | Char-Safe String Boundary | Усечение строковых превью, идентификаторов и заголовков сессий должно выполняться строго по границам UTF-8 символов (`.chars().take(N).collect::<String>()`), а не через байтовые срезы `&s[..N]`. Падение на мультибайтовых символах (кириллица, эмодзи) недопустимо. | `claude_code/parser.rs`, `cursor/parser.rs` |
| **DEDUP-01** | Two-Pass UUID Dedup (Last-Wins) | Повторяющиеся строки с одинаковым `uuid` в Claude Code дедуплицируются в пользу последнего вхождения в файле. Исходный родитель первого вхождения сохраняется для детекции репарентинга графа. | `claude_code/parser.rs` |
| **DEDUP-02** | Token Dedup by Message ID | Подсчет накопительных токенов ассистента Claude Code обязан агрегироваться по уникальным `message.id`, отсекая повторные блоки `thinking`, `text` и `tool_use`, принадлежащие одному запросу API. | `claude_code/parser.rs` |
| **STREAM-04** | Stream Resilience JSON Repair | При чтении неполных файлов `ui_messages.json` парсер выполняет обратный поиск символа `}` и замыкает массив символом `]`, обеспечивая безошибочное чтение потока прямо во время записи агентом. | `cline/parser.rs` |
| **ROOT-01** | Stable Project Root Anchoring | Относительные пути диффов в Claude Code рассчитываются относительно первого `cwd` сессии (project root), предотвращая искажение путей после выполнения команд `cd`. | `claude_code/parser.rs` |

---

## 3. Модели данных и структуры (Data Structures & DTOs)

Все структуры поддерживают сериализацию и десериализацию через `serde` с использованием `camelCase` для полей JSON.

### 3.1. Структуры CoT Synthesizer (`cot_synthesizer.rs`)

#### `CotSynthesisResult`
Результат семантического анализа блока рассуждений:
```rust
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct CotSynthesisResult {
    /// Очищенный текст рассуждения на русском/исходном языке со склеенными границами путей
    pub human_thought_ru: String,
    /// Краткое стандартизированное русскоязычное действие/намерение агента
    pub intent_action_ru: String,
    /// Список выделенных сущностей (пути к файлам, идентификаторы в бэктиках)
    pub entities: Vec<String>,
}
```

---

### 3.2. Структуры Claude Code (`claude_code/schema.rs` и `parser.rs`)

#### `DeduplicationStats`
Статистика конвейера дедупликации транскрипта:
```rust
#[derive(Debug, Clone, Default)]
pub struct DeduplicationStats {
    /// Общее количество непустых строк в исходном JSONL файле
    pub total_lines: usize,
    /// Количество строк, содержащих поле uuid
    pub total_uuid_lines: usize,
    /// Количество уникальных UUID после первого прохода (last-wins)
    pub unique_uuids: usize,
    /// Сумма входных токенов ассистента после UUID-дедупа (Level 1)
    pub raw_assistant_input_tokens: u64,
    /// Сумма входных токенов ассистента после дедупа по message.id (Level 2)
    pub dedup_assistant_input_tokens: u64,
    /// Список узлов, у которых изменился parent_uuid: (uuid, initial_parent, final_parent)
    pub reparented_uuids: Vec<(String, Option<String>, Option<String>)>,
}
```

#### `ToolResultInfo`
Внутренняя структура индекса результатов вызовов инструментов:
```rust
#[derive(Debug, Clone)]
struct ToolResultInfo {
    pub content_text: String,
    pub is_error: Option<bool>,
    pub timestamp_ms: u64,
    /// Синтезированный unified diff из toolUseResult (для Edit / Write)
    pub patch_text: Option<String>,
}
```

#### `RawEnvelope`
Сырой полиморфный конверт строки JSONL транскрипта Claude Code:
- `type_name: Option<String>` (`#[serde(rename = "type")]`) — тип записи (`"user"`, `"assistant"`, `"system"`, `"ai-title"`).
- `session_id: Option<String>` — UUID сессии.
- `timestamp: Option<String>` — RFC-3339 временная метка (например, `"2026-09-29T15:00:00.000Z"`).
- `cwd: Option<String>` — рабочая директория на момент записи.
- `uuid: Option<String>` — уникальный идентификатор конверта.
- `parent_uuid: Option<String>` — идентификатор родительского конверта в графе сессии.
- `message: Option<RawMessage>` — полезная нагрузка сообщения модели или пользователя.
- `attachment: Option<RawAttachment>` — прикрепленные контекстные данные среды, файлов, git.
- `ai_title: Option<String>` — автоматически сгенерированный заголовок сессии.
- `subtype: Option<String>` — подтип системной записи (`"api_error"`, `"compact_boundary"`).
- `level: Option<String>` — уровень логирования (`"info"`, `"error"`).
- `error: Option<RawApiErrorPayload>` — полезная нагрузка ошибки API (десериализуется гибко через `lenient_api_error`).
- `is_api_error_message: Option<bool>` — признак синтетического сообщения об ошибке ассистента (`"API Error: terminated"`).
- `retry_in_ms: Option<u64>` — задержка перед повторным запросом.
- `retry_attempt: Option<u32>` — текущий номер попытки retry.
- `max_retries: Option<u32>` — максимальное число попыток.
- `compact_metadata: Option<RawCompactMetadata>` — метрики сжатия контекста.
- `is_meta: Option<bool>` — признак сервисного сообщения тестового гарнисса/клиента.
- `is_sidechain: Option<bool>` — флаг фоновой/побочной ветки.
- `git_branch: Option<String>` — активная ветка git.
- `version: Option<String>` — версия клиента Claude Code (например, `"2.1.274"`).
- `entrypoint: Option<String>` — точка входа CLI.
- `permission_mode: Option<String>` — режим разрешений (`"approved"`, `"prompt"`).
- `origin: Option<serde_json::Value>` — источник пользовательского запроса (`{"kind": "human"}`).
- `tool_use_result: Option<serde_json::Value>` — полиморфный результат выполнения инструмента (объект для Edit/Write/Bash, строка для ошибок). Содержит `filePath`, `structuredPatch`, `oldString`, `newString`.

#### `RawMessage`
- `id: Option<String>` — идентификатор API-сообщения (например, `"msg_01Abc..."`).
- `type_name: Option<String>` — `"message"`.
- `role: Option<String>` — `"user"` или `"assistant"`.
- `model: Option<String>` — идентификатор модели (например, `"claude-3-5-sonnet-20241022"` или `"<synthetic>"`).
- `content: Option<serde_json::Value>` — строка либо массив блоков (`text`, `thinking`, `tool_use`, `tool_result`).
- `stop_reason: Option<String>` — причина остановки (`"end_turn"`, `"tool_use"`).
- `usage: Option<RawUsage>` — показатели токенов запроса.

#### `RawUsage`
- `input_tokens: Option<u64>` — базовые/свежие входные токены.
- `output_tokens: Option<u64>` — сгенерированные выходные токены.
- `cache_creation_input_tokens: Option<u64>` — токены, записанные в кэш Anthropic Prompt Caching.
- `cache_read_input_tokens: Option<u64>` — токены, прочитанные из кэша.

#### `RawCompactMetadata`
- `trigger: Option<String>` — инициатор компакции (`"threshold"`, `"manual"`).
- `pre_tokens: Option<u64>` — размер контекста до сжатия.
- `post_tokens: Option<u64>` — размер контекста после сжатия.
- `duration_ms: Option<u64>` — длительность процесса сжатия.
- `cumulative_dropped_tokens: Option<u64>` — накопительное число отброшенных токенов.

#### `RawApiErrorPayload`
- `status: Option<u16>` — HTTP статус код (например, `500`, `502`, `529`).
- `message: Option<String>` — текст ошибки API.
- `formatted: Option<String>` — форматированное сообщение об ошибке.

#### `RawAttachment` и `RawFileDetails`
```rust
#[derive(Debug, Clone, Serialize, Deserialize, Default)]
#[serde(rename_all = "camelCase")]
pub struct RawAttachment {
    #[serde(rename = "type")]
    pub type_name: Option<String>,
    pub file: Option<RawFileDetails>,
    pub content: Option<serde_json::Value>,
    /// environment attachment: { platform, shell, osVersion, workingDirectory, ... }
    pub snapshot: Option<serde_json::Value>,
    /// model attachment: { modelId, marketingName, ... }
    pub identity: Option<serde_json::Value>,
    /// session_context attachment: { gitStatus, ... }
    pub context: Option<serde_json::Value>,
}

#[derive(Debug, Clone, Serialize, Deserialize, Default)]
#[serde(rename_all = "camelCase")]
pub struct RawFileDetails {
    pub file_path: Option<String>,
}
```

---

### 3.3. Структуры Cline & Roo-Code (`cline/schema.rs` и `discovery.rs`)

#### `ClineTaskEntry`
Дескриптор обнаруженной задачи в файловой системе:
```rust
#[derive(Debug, Clone)]
pub struct ClineTaskEntry {
    pub task_id: String,
    pub task_dir: PathBuf,
    pub ui_messages_path: PathBuf,
    pub mtime_ms: u64,
}
```

#### `RawClineMessage`
Сырая структура сообщения из `ui_messages.json`:
- `ts: u64` — эпоха в миллисекундах.
- `type_name: String` (поле `"type"`) — `"say"` или `"ask"`.
- `say: Option<String>` — подтип высказывания (`"task"`, `"reasoning"`, `"tool"`, `"command"`, `"command_output"`, `"text"`, `"error"`, `"completion_result"`).
- `ask: Option<String>` — подтип запроса оператору (`"followup"`, `"command"`, `"tool"`).
- `text: Option<String>` — текст сообщения или JSON-строка полезной нагрузки инструмента.
- `reasoning: Option<String>` — блок скрытых рассуждений модели (CoT).
- `images: Option<Vec<String>>` — base64 изображения.
- `partial: Option<bool>` — флаг частичного потокового сообщения (`true` во время генерации).
- `conversation_history_index: Option<u64>` — индекс в истории сессии.

#### `ClineToolPayload`
Распарсенный JSON из поля `RawClineMessage.text` при `say: "tool"`:
- `tool: Option<String>`, `tool_name: Option<String>` — имя вызываемого инструмента (`"editedExistingFile"`, `"readFile"`, `"newFileCreated"`, `"executeCommand"`).
- `path: Option<String>` — путь к целевому файлу.
- `content: Option<String>` — содержимое файла.
- `diff: Option<String>` — патч изменений.
- `command: Option<String>` — выполняемая команда терминала.
- `server_name: Option<String>` — имя MCP сервера.
- `arguments: Option<serde_json::Value>` — структурированные аргументы инструмента.

#### `RawTaskHistoryItem`
Элемент истории задач из таблицы `ItemTable` SQLite `state.vscdb`:
- `id: String` — идентификатор задачи (совпадает с именем папки в `tasks/`).
- `ts: u64` — временная метка старта задачи.
- `task: String` — первичный пользовательский промпт / описание задачи.
- `tokens_in: Option<u64>`, `tokens_out: Option<u64>` — входные и выходные токены.
- `cache_writes: Option<u64>`, `cache_reads: Option<u64>` — токены кэша.
- `total_cost: Option<f64>` — оценка стоимости (в модель инспектора не переносится).
- `size: Option<u64>` — размер данных.
- `api_provider: Option<String>` — провайдер API (`"anthropic"`, `"openrouter"`).
- `model_id: Option<String>` — идентификатор модели (`"claude-3-7-sonnet"`).
- `workspace: Option<String>` — путь к рабочему каталогу проекта.
- `mode: Option<String>` — активный режим расширения (`"code"`, `"architect"`, `"ask"`).

#### `RawApiReqMetadata`
Метаданные завершенного сетевого запроса из сообщений `api_req_finished`:
- `request: Option<String>` — URL или тип вызова.
- `tokens_in: Option<u64>`, `tokens_out: Option<u64>`.
- `cache_writes: Option<u64>`, `cache_reads: Option<u64>`.
- `cost: Option<f64>`.
- `model: Option<String>`.

---

### 3.4. Структуры Cursor IDE Composer (`cursor/schema.rs` и `discovery.rs`)

#### `CursorWorkspaceEntry`
Дескриптор рабочего пространства Cursor:
```rust
#[derive(Debug, Clone)]
pub struct CursorWorkspaceEntry {
    pub hash: String,
    pub workspace_dir: PathBuf,
    pub state_db_path: PathBuf,
    pub project_path: String,
    pub mtime_ms: u64,
}
```

#### `RawWorkspaceConfig`
Конфигурация проекта из `workspace.json`:
- `folder: Option<String>` — URI папки проекта.
- `workspace: Option<String>` — URI файла рабочей области.

#### `RawComposerData`
Корневой JSON-объект ключа `composer.composerData` или `workbench.panel.composermessages.composers` в `state.vscdb`:
- `all_composers: Option<Vec<RawComposerSession>>` — массив всех сохраненных сессий Composer.

#### `RawComposerSession`
Сессия Composer:
- `composer_id: String` — уникальный идентификатор сессии (UUID или строковый хэш).
- `created_at: Option<u64>` — время создания (эпоха мс).
- `last_updated_at: Option<u64>` — время последней модификации (эпоха мс).
- `name: Option<String>` — пользовательское или автоматическое имя сессии.
- `status: Option<String>` — статус генерации (`"generating"`, `"completed"`).
- `text: Option<String>` — текст исходного промпта.
- `conversation: Option<Vec<RawComposerBubble>>` — массив шагов/пузырей сессии.

#### `RawComposerBubble`
Отдельный шаг (пузырь) в сессии Composer:
- `bubble_id: Option<String>` — идентификатор пузыря.
- `type_val: Option<serde_json::Value>` — тип автора (`1` или `"user"` для пользователя; `2` или иное для ассистента).
- `text: Option<String>` — текстовое сообщение.
- `model_type: Option<String>` — модель, использованная для данного шага.
- `code_block_diffs: Option<Vec<RawCodeBlockDiff>>` — предложенные или примененные диффы кода.
- `terminal_actions: Option<Vec<RawTerminalAction>>` — выполненные команды во встроенном терминале.

#### `RawCodeBlockDiff` и `RawUri`
- `uri: Option<RawUri>` — путь к модифицируемому файлу (`path`, `fs_path`).
- `original: Option<String>` — исходный фрагмент кода до изменений.
- `modified: Option<String>` — результирующий фрагмент кода.

#### `RawTerminalAction`
- `command: Option<String>` — запущенная строка команды.
- `output: Option<String>` — захваченный вывод консоли.
- `exit_code: Option<i32>` — код завершения процесса (`0` = успех).

#### Структуры вкладок AI Chat (в коде заглушка схемы)
Объявлены в `cursor/schema.rs` для полноты схемы `state.vscdb`, но не запрашиваются адаптером:
- `RawChatData`: `tabs: Option<Vec<RawChatTab>>`.
- `RawChatTab`: `tab_id: String`, `chat_title: Option<String>`, `timestamp: Option<u64>`, `bubbles: Option<Vec<RawChatBubble>>`.
- `RawChatBubble`: `type_str: Option<String>`, `raw_text: Option<String>`, `model_type: Option<String>`.

---

## 4. Детальная спецификация модулей и функций

### 4.1. Модуль Tier-1 CoT Synthesizer (`src-tauri/src/adapters/cot_synthesizer.rs`)

Высокопроизводительный (< 1 мс) детерминированный движок анализа и структурирования мыслей модели. Не выполняет сетевых запросов и не обращается к тяжелым локальным моделям.

```
+-----------------------------------------------------------------------------+
|                          Входной текст рассуждений                          |
+-----------------------------------------------------------------------------+
                                       |
                   +-------------------+-------------------+
                   |                                       |
                   v                                       v
         extract_entities()                         detect_intent()
    (RE_FILE_PATH + RE_BACKTICK)              (Ключевые слова / Кириллица)
                   |                                       |
                   |                                       |
                   +-------------------+-------------------+
                                       |
                                       v
                             normalize_thought()
                  1. Защита `бэктиков` -> __CODE_TOKEN_N__
                  2. Разделение склеек "file.extWord" -> "file.ext: Word"
                  3. Восстановление исходных бэктиков
                                       |
                                       v
                             CotSynthesisResult
             { human_thought_ru, intent_action_ru, entities }
```

#### Регулярные выражения модуля:
- `RE_FILE_PATH`: `(?:[a-zA-Z0-9_.-]+/)*[a-zA-Z0-9_.-]+\.(?:json|jsx|tsx|rs|ts|js|toml|md|css|html|sql|py|sh)` — извлечение путей к исходным файлам и конфигурациям.
- `RE_BACKTICK`: `` `([^`]+)` `` — извлечение строковых литералов, имен функций и типов.
- `RE_PATH_BOUNDARY`: `(?m)([a-zA-Z0-9_.-]+\.(?:md|rs|ts|tsx|json|toml))([A-ZА-Я])` — распознавание артефактов склейки конца пути файла и начала следующего предложения (заменяется на `$1: $2`).
- `RE_STEP_PSEUDO_HEADER`: `(?i)^(?:Thought(?:\s+for\s+\d+s)?:\s*)?(?:###\s*)?\[?Step\s*\d+\]?\s*(?:[—\-–]\s*)?(?:\[\d{1,2}:\d{2}(?::\d{2})?\]|\d{1,2}:\d{2}(?::\d{2})?)?\s*(?:[—\-–]\s*)?(?:\[(.*?)\]|(.*))?$` — парсинг псевдо-заголовков моделей (например, `Thought: [Step 12] [14:20:01] [Requirements Analysis]`).
- `RE_THOUGHT_PREFIX`: `(?i)^(?:Thought(?:\s+for\s+\d+s)?:\s*)+` — удаление мусорных префиксов размышлений.

#### Функции:

##### 1. `CotSynthesizer::has_cyrillic(text: &str) -> bool`
- **Назначение**: Быстрая проверка наличия хотя бы одного кириллического символа.
- **Алгоритм**: `text.chars().any(|c| ('\u{0400}'..='\u{04FF}').contains(&c))`.

##### 2. `CotSynthesizer::is_predominantly_cyrillic(text: &str) -> bool`
- **Назначение**: Проверка, написан ли текст преимущественно на русском языке.
- **Алгоритм**: Подсчет `cyrillic_count` (`'\u{0400}'..='\u{04FF}'`) и `latin_count` (`c.is_ascii_alphabetic()`). Возвращает `cyrillic_count > 10 && cyrillic_count >= latin_count`.

##### 3. `CotSynthesizer::strip_pseudo_headers(text: &str) -> String`
- **Назначение**: Удаление технических маркеров шагов и таймстемпов модели с сохранением содержательной категории.
- **Алгоритм**:
  1. Выполняется `let trimmed = text.trim()`.
  2. При совпадении с `RE_STEP_PSEUDO_HEADER`: извлекается группа захвата 1 или 2 (`caps.get(1).or_else(|| caps.get(2))`).
  3. Удаляются обрамляющие квадратные скобки `[` и `]` через `.trim_matches(|c| c == '[' || c == ']').trim()`.
  4. Если результат не пуст, его длина `<= 60` символов и он не содержит внутренних скобок `[` / `]`, возвращается этот фрагмент. Иначе — возвращается пустая строка `String::new()`.
  5. Если заголовок не совпал с форматом шага: удаляется префикс `RE_THOUGHT_PREFIX`, возвращается очищенная строка.

##### 4. `CotSynthesizer::extract_entities(text: &str) -> Vec<String>`
- **Назначение**: Дедуплицированное извлечение упомянутых файлов и ключевых символов.
- **Алгоритм**:
  1. Поиск путей файлов через `RE_FILE_PATH.find_iter(text)`. Уникальные добавляются в вектор.
  2. Поиск фрагментов в бэктиках через `RE_BACKTICK.captures_iter(text)`. Добавляются символы с длиной `>= 3`, отсутствующие в векторе, пока общий размер вектора `< 8` элементов (лимит переполнения сущностей).

##### 5. `CotSynthesizer::detect_intent(text: &str) -> String`
- **Назначение**: Классификация намерения агента по ключевым словам.
- **Алгоритм**:
  Приведение текста к нижнему регистру `let l = text.to_lowercase()`, проверка вхождений в строгом порядке:
  1. `implementation intent` $\lor$ `implement` $\lor$ `feature` $\to$ `"Реализация функционала"`.
  2. `test` $\land$ (`run` $\lor$ `pass` $\lor$ `fail` $\lor$ `verify`) $\to$ `"Проверка и запуск тестов"`.
  3. `build` $\lor$ `compil` $\lor$ `cargo` $\to$ `"Сборка и компиляция проекта"`.
  4. `directory` $\lor$ `untracked` $\lor$ `folder` $\to$ `"Анализ структуры каталогов"`.
  5. `read` $\lor$ `inspect` $\lor$ `examin` $\lor$ `check` $\lor$ `requirement` $\lor$ `specification` $\lor$ `analysis` $\lor$ `analyze` $\to$ `"Анализ файлов и спецификаций"`.
  6. `edit` $\lor$ `modify` $\lor$ `fix` $\lor$ `flawed` $\to$ `"Исправление и изменение кода"`.
  7. `search` $\lor$ `grep` $\lor$ `find` $\to$ `"Поиск по кодовой базе"`.
  8. `design` $\lor$ `architect` $\lor$ `plan` $\to$ `"Проектирование решения"`.
  9. Если `is_predominantly_cyrillic(text)`: берется первая строка текста `text.lines().next()`, очищается через `strip_pseudo_headers`. Если не пуста — берутся первые 40 символов через `.chars().take(40).collect()`. Иначе — `"Рассуждение модели"`.
  10. Иначе: `"Рассуждение модели"`.

##### 6. `CotSynthesizer::synthesize(raw_thought: &str) -> CotSynthesisResult`
- **Назначение**: Полный цикл синтеза карточки рассуждения.
- **Алгоритм**:
  1. Если `raw_thought.trim()` пуст $\to$ возвращается пустой `human_thought_ru: ""`, `intent_action_ru: "Рассуждение модели"`, `entities: []`.
  2. Иначе: вызов `extract_entities`, вызов `detect_intent`, нормализация текста через `normalize_thought`.

##### 7. `CotSynthesizer::normalize_thought(text: &str) -> String`
- **Назначение**: Устранение артефактов склейки путей файлов и слов без повреждения программного кода.
- **Алгоритм**:
  1. Замена всех совпадений `RE_BACKTICK` на маркеры `__CODE_TOKEN_0__`, `__CODE_TOKEN_1__` с сохранением оригиналов в векторе `placeholders`.
  2. Применение `RE_PATH_BOUNDARY.replace_all(&protected, "$1: $2")` для вставки двоеточия и пробела на границе расширения файла и заглавной буквы.
  3. Восстановление исходных токенов бэктиков обратной заменой маркеров.

---

### 4.2. Модуль Claude Code Adapter (`src-tauri/src/adapters/claude_code/`)

#### 4.2.1. Фасад `ClaudeCodeAdapter` (`mod.rs`)

##### `ClaudeCodeAdapter::load_sessions(limit: usize) -> Vec<AgentSession>`
Делегирует вызов в `ClaudeCodeLocator::scan_sessions(limit)`.

##### `ClaudeCodeAdapter::load_events(session_id: &str) -> Result<Vec<AgentEvent>, String>`
1. Поиск пути файла через `ClaudeCodeLocator::find_session_file(session_id)`. Если не найден $\to$ `Err("Claude Code session file not found for: {session_id}")`.
2. Парсинг через `ClaudeCodeParser::parse_file(&file_path)`.
3. Построение таймлайна `ClaudeCodeParser::build_timeline(&envelopes, session_id)`.

##### `ClaudeCodeAdapter::poll_events(session_id: &str, after_seq: u64) -> Result<Vec<AgentEvent>, String>`
Вызывает `load_events`, фильтрует события с `sequence_id > after_seq` для вариантов `StepCompleted`, `CompactionOccurred`, `ApiErrorRetry`, `StepStarted`.

##### `ClaudeCodeAdapter::find_session_aggregate(session_id: &str) -> Option<(AgentSession, Vec<AgentEvent>, TokenUsage)>`
Поиск файла, парсинг сессии `parse_session`, парсинг файла `parse_file`, генерация таймлайна `build_timeline`, клонирование `session.tokens`. При любой ошибке возвращает `None`.

---

#### 4.2.2. Локатор `ClaudeCodeLocator` (`discovery.rs`)

##### `ClaudeCodeLocator::locate_projects_dir() -> Option<PathBuf>`
Поиск директории проектов Claude Code в порядке:
1. Переменная окружения `CLAUDE_PROJECTS_DIR` (если задана и является директорией).
2. Windows: `%USERPROFILE%\.claude\projects`.
3. POSIX: `$HOME/.claude/projects`.
4. Иначе `None`.

##### `ClaudeCodeLocator::scan_dir_recursive(dir: &Path, files: &mut Vec<PathBuf>)`
Рекурсивный обход каталога. Пропускает директории с именами `"subagents"` или `"agents"` (в них находятся вложенные транскрипты `agent-*.jsonl`, делящие `sessionId` с основной сессией). Файлы с расширением `jsonl` добавляются в `files`.

##### `ClaudeCodeLocator::find_all_jsonl_files() -> Vec<PathBuf>`
Сканирует каталог `locate_projects_dir()` и три кандидата директории тестовых фикстур:
`tests/fixtures/claude_code`, `../tests/fixtures/claude_code`, `F:/AI/Verification/tests/fixtures/claude_code`.
Сортирует список путей и удаляет дубликаты (`files.sort(); files.dedup();`).

##### `ClaudeCodeLocator::find_session_file(session_id: &str) -> Option<PathBuf>`
Целевое имя: если `session_id` оканчивается на `.jsonl`, берется как есть, иначе `{session_id}.jsonl`.
Поиск среди всех файлов `find_all_jsonl_files()` со сравнением имени без учета регистра (`eq_ignore_ascii_case`). Прямая проверка путей в тестовых фикстурах.

##### `ClaudeCodeLocator::scan_sessions(limit: usize) -> Vec<AgentSession>`
Парсит каждый файл через `ClaudeCodeParser::parse_session`, дедуплицирует сессии по `session.id` через `HashSet`, сортирует по убыванию `updated_at_ms`. При `limit > 0` усекает до лимита.

---

#### 4.2.3. Вспомогательные функции схемы (`schema.rs`)

##### `parse_iso_timestamp_ms(ts: &str) -> u64`
`DateTime::parse_from_rfc3339(ts).map(|dt| dt.timestamp_millis().max(0) as u64).unwrap_or(0)`.

##### `extract_text_from_content(val: &serde_json::Value) -> String`
Если строка — возвращает строку. Если массив — склеивает строковые элементы и объекты с полем `"text"` через `\n`. Иначе пустая строка.

##### `lenient_api_error`
Пользовательский десериализатор поля `error`:
Если объект JSON — десериализует в `RawApiErrorPayload`.
Если непустая строка — создает `RawApiErrorPayload { message: Some(s), .. }`.
Иначе `None`.

---

#### 4.2.4. Парсер и генератор событий `ClaudeCodeParser` (`parser.rs`)

##### Константы:
- `MAX_CREATED_FILE_PATCH_LINES: usize = 2000`
- `PERSISTED_HEAD_BYTES: usize = 4 * 1024` (4 096 байт)
- `PERSISTED_TAIL_BYTES: usize = 16 * 1024` (16 384 байт)

##### `ClaudeCodeParser::expand_persisted_output(content: &str) -> String`
1. Если строка не начинается с `<persisted-output>`, возвращается `content`.
2. Поиск маркера `"Full output saved to:"`. Извлечение пути из следующей строки.
3. Нормализация пути (`\` $\to$ `/`). Если путь пуст или не содержит `/tool-results/`, чтение отклоняется, возвращается `content` (защита SEC-01).
4. Открытие файла. Если `len <= PERSISTED_HEAD_BYTES + PERSISTED_TAIL_BYTES` (20 КБ), файл считывается целиком.
5. Если `len > 20 КБ`: считываются первые 4 КБ (`head`), выполняется `file.seek(SeekFrom::End(-(PERSISTED_TAIL_BYTES as i64)))`, считываются последние 16 КБ (`tail`).
6. Вычисляется `omitted = len - PERSISTED_HEAD_BYTES - PERSISTED_TAIL_BYTES`. Форматируется:
   `"{head}\n... [{omitted} bytes omitted] ...\n{tail}"`.

##### `ClaudeCodeParser::usage_input_includes_cache(usages: &[&RawUsage]) -> bool`
Детерминированное определение инклюзивного формата кэша токенов:
1. Если хотя бы в одной записи `cache_read_input_tokens > input_tokens`, однозначно доказан эксклюзивный формат Anthropic API $\to$ `false`.
2. Если условие 1 не встретилось, но есть записи с `cache_read > 0`, формат инклюзивный (кэш включен в input) $\to$ `true`.
3. Если кэша не было $\to$ `false`. Имя модели не используется (INV-12).

##### `ClaudeCodeParser::relativize_path(path: &str, cwd: Option<&str>) -> String`
Замена слешей на `/`. Если путь начинается с префикса `cwd` (регистронезависимо) и за ним следует `/`, префикс отсекается.

##### `ClaudeCodeParser::patch_from_tool_use_result(result: &Value, cwd: Option<&str>) -> Option<String>`
1. Извлечение `filePath`. Преобразование через `relativize_path`.
2. Если есть непустой массив `structuredPatch`: для каждого ханка извлекаются `oldStart`, `oldLines`, `newStart`, `newLines` и строки `lines`. Формируется unified diff:
   ```text
   --- a/{rel}
   +++ b/{rel}
   @@ -{oldStart},{oldLines} +{newStart},{newLines} @@
   {lines...}
   ```
3. Если `type == "create"`: из поля `content` берутся первые `MAX_CREATED_FILE_PATCH_LINES` строк. Формируется all-additions diff:
   ```text
   --- /dev/null
   +++ b/{rel}
   @@ -0,0 +1,{count} @@
   +{line1}
   +{line2}
   ```
4. Для всех прочих результатов $\to$ `None`.

##### `ClaudeCodeParser::read_and_deduplicate<R: BufRead>(reader: R) -> (Vec<RawEnvelope>, DeduplicationStats, Option<String>)`
1. Построчный проход reader. Отсечение пустых строк.
2. Парсинг строки в `RawEnvelope`.
3. Немедленное удаление ключа `"originalFile"` из `tool_use_result` (защита MEM-01).
4. Захват первого встреченного `ai_title`.
5. Если `envelope.uuid` задан: сохранение в `uuid_map`. При повторном UUID сохраняется **последнее** вхождение в файле (last-wins), но удерживается `initial_parent` первого вхождения.
6. Если UUID отсутствует: сохранение в `non_uuid_records`.
7. Детекция репарентинга: если `env.parent_uuid != initial_parent`, добавление в `reparented_uuids`.
8. Объединение записей и хронологическая сортировка по возрастанию `parse_iso_timestamp_ms(timestamp)` со стабильным тай-брейкером номера строки файла.
9. Подсчет токенов:
   - `raw_assistant_input_tokens` (Level 1) = сумма `input_tokens` ассистента после UUID-дедупа.
   - `dedup_assistant_input_tokens` (Level 2) = сумма `input_tokens` ассистента, дедуплицированных по уникальным `message.id`.
10. Возврат вектора конвертов, статистики `DeduplicationStats` и `first_ai_title`.

##### `ClaudeCodeParser::build_timeline(envelopes: &[RawEnvelope], fallback_session_id: &str) -> Vec<AgentEvent>`
1. Стабильный корень проекта `project_root`: первый встреченный непустой `cwd`.
2. **Pass 1 — Индексация результатов инструментов**:
   - Перебор конвертов `type == "user"`, содержащих блоки `tool_result`.
   - Извлечение `tool_use_id`, распаковка логов через `expand_persisted_output`.
   - Синтез патча через `patch_from_tool_use_result(..., project_root)`.
   - Сохранение в мапу `tool_results` по ключу `tool_use_id`.
3. **Pass 2 — Генерация событий**:
   - `system/api_error` $\to$ `AgentEvent::ApiErrorRetry`.
   - Синтетические ошибки ассистента (`is_api_error_message == true`) $\to$ `AgentEvent::ApiErrorRetry` вместо карточки речи агента.
   - `compact_boundary` $\to$ расчет `reduction_percentage = ((pre - post) / pre) * 100.0`, создание `CompactionRecord`, эмиссия `AgentEvent::CompactionOccurred`.
   - Сообщения пользователя `type == "user"`: пропуск `is_meta == true` и чистых `tool_result` конвертов. Иначе $\to$ `StepCard` (`StepKind::UserPrompt`, статус `Completed`), эмиссия `AgentEvent::StepCompleted`.
   - Сообщения ассистента `type == "assistant"`:
     - Блоки `"thinking"` $\to$ `StepCard` (`StepKind::Reasoning`, заголовок `"Agent Deliberation (CoT)"`).
       > ⚠️ **Обязательное требование (решение SPEC.md §11.1.5, §10.2.12)**: Для текста рассуждений модели `thinking_text` адаптер обязан вызывать `CotSynthesizer::synthesize(thinking_text)`, заполняя поля `human_thought_ru`, `intent_action_ru` и `structured_context` (в коде старого прототипа поля ошибочно оставались `None`).
     - Блоки `"text"` $\to$ `StepCard` (`StepKind::AssistantText`, заголовок `"Assistant Response"`).
     - Блоки `"tool_use"`: дедупликация по `seen_tool_use_ids`. Поиск результата в Pass 1.
       - Вычисление таймингов: `end_ms = result.map(|r| r.timestamp_ms).unwrap_or(ts)`, `duration_ms = end_ms.saturating_sub(ts)`.
       - Парсинг exit-кода по регулярному выражению `(?i)^\s*Exit code (\d+)`.
       - Если `is_error == true` $\lor$ `exit_code != 0`: статус `StepStatus::Failed`, `exit_code = code_opt.or(Some(1))`, `output = None`, `error = Some(res.content_text)`.
       - Иначе: статус `StepStatus::Completed`, `exit_code = code_opt.or(Some(0))`, `output = Some(res.patch_text.unwrap_or(res.content_text))`, `error = None`.
       - При отсутствии результата в Pass 1: статус `Completed`, `exit_code = Some(0)`.
       - Создание `StepCard` (`StepKind::ToolCall`, заголовок `Tool: {name}`), эмиссия `AgentEvent::StepCompleted`.
4. Сортировка всех сформированных событий по `timestamp_ms` для всех 10 вариантов `AgentEvent`.
5. Сквозная монотонная нумерация `sequence_id` от 1 до $N$ с обновлением `sequence_id` в событиях, карточках `StepCard` и записях `CompactionRecord`.

##### `ClaudeCodeParser::parse_session(path: &Path) -> Result<AgentSession, String>`
1. Вызов `parse_file`. Если конвертов 0 $\to$ `Err`.
2. Рабочая директория = первый встреченный `cwd` (project root).
3. `first_ts` и `last_ts` = первый и последний ненулевой timestamp.
4. Вычисление токенов по уникальным `message.id`. Нормализация входных токенов: если формат инклюзивный, `raw_input.saturating_sub(cache_read)`.
5. `total_tokens = total_input + total_output`. Токены кэша пишутся в `cache_read` и `cache_write`. `tokens.breakdown.messages = total_tokens`.
6. Определение активного контекста: `active_window_tokens = last_post_tokens.or(last_assistant_input).unwrap_or(0)`, где `last_assistant_input` учитывает семантику кэша.
7. Заголовок сессии:
   - Приоритет: `first_ai_title` $\to$ первая строка первого пользовательского промпта $\to$ `"Claude Code {session_id[..8]}"`.
   - Для пользовательского промпта: если `first_line.chars().count() > 60`, усечение до 57 символов через `.chars().take(57).collect()` + `"..."`. Если `<= 60`, берется вся строка целиком.
8. `compaction_count = Some(число компактных записей)`.
9. `lifecycle: SessionLifecycle::Archived`, `cost_usd: None`, `context_fullness_ratio: None`, `context_window: None`.

---

### 4.3. Модуль Cline & Roo-Code Adapters (`src-tauri/src/adapters/cline/`)

#### 4.3.1. Фасады `ClineAdapter` и `RooAdapter` (`mod.rs`)

Константы:
- `CLINE_EXT_ID = "saoudrizwan.claude-dev"`
- `ROO_EXT_ID = "rooveterinaryinc.roo-cline"`

##### `load_generic_sessions(ext_id: &str, env_override: &str, engine: AgentEngine, limit: usize) -> Vec<AgentSession>`
1. Получение списка папок задач через `ClineLocator::list_tasks(ext_id, env_override, limit)`.
2. Чтение метаданных истории задач через `ClineLocator::read_task_history_map(ext_id)`.
3. Для каждой задачи: чтение файла `ui_messages.json`, вызов `parse_ui_messages_resilient`, сборка сессии через `ClineSessionBuilder::build_session`.
4. Сортировка сессий по убыванию `updated_at_ms`.

##### `load_generic_events(ext_id: &str, env_override: &str, task_id: &str) -> Result<Vec<StepCard>, String>`
1. Поиск задачи по `task_id` среди `ClineLocator::list_tasks(ext_id, env_override, 0)`.
2. Чтение `ui_messages.json` и вызов `parse_ui_messages_resilient`.
3. Преобразование каждого сообщения в `StepCard` через `ClineParser::map_message_to_step_card` с монотонной нумерацией `sequence_id` от 1. Возвращает `Vec<StepCard>`.

---

#### 4.3.2. Локатор `ClineLocator` (`discovery.rs`)

##### `ClineLocator::locate_extension_dir(ext_id: &str, env_override: &str) -> Option<PathBuf>`
Поиск директории `globalStorage`:
1. Переменная окружения `env_override` (`CLINE_STORAGE_DIR` или `ROO_STORAGE_DIR`).
2. Переменная `VSCODE_CONFIG_DIR`: `{VSCODE_CONFIG_DIR}/globalStorage/{ext_id}`.
3. Windows `%APPDATA%`: перебор подпапок `User\globalStorage\{ext_id}` для 5 IDE: `"Code"`, `"Code - Insiders"`, `"VSCodium"`, `"Windsurf"`, `"Cursor"`.
4. Linux: `$HOME/.config/Code/User/globalStorage/{ext_id}`.
5. macOS: `$HOME/Library/Application Support/Code/User/globalStorage/{ext_id}`.

##### `ClineLocator::list_tasks(ext_id: &str, env_override: &str, limit: usize) -> Vec<ClineTaskEntry>`
Перебор подпапок в `tasks/`, проверка наличия `ui_messages.json`, извлечение времени модификации `mtime_ms`, сортировка по убыванию `mtime_ms`.

##### `ClineLocator::read_task_history_map(ext_id: &str) -> HashMap<String, RawTaskHistoryItem>`
1. Путь к SQLite БД: переменная `VSCODE_STATE_VSCDB` либо `%APPDATA%\Code\User\globalStorage\state.vscdb`.
2. Zero-Lock открытие (`SQLITE_OPEN_READ_ONLY | SQLITE_OPEN_URI | SQLITE_OPEN_NO_MUTEX`), выполнение прагм `query_only = ON; wal_autocheckpoint = 0; busy_timeout = 2000; read_uncommitted = ON; mmap_size = 0;`.
3. Запрос: `SELECT value FROM ItemTable WHERE key = ?1 LIMIT 1` с параметром `format!("{ext_id}.taskHistory")`.
4. Десериализация массива `Vec<RawTaskHistoryItem>` и индексация в `HashMap` по `item.id`.

---

#### 4.3.3. Потоковый парсер `ClineParser` (`parser.rs`)

##### `ClineParser::parse_ui_messages_resilient(bytes: &[u8]) -> Result<Vec<RawClineMessage>, String>`
1. Если срез пуст $\to$ возврат пустого вектора.
2. Попытка десериализации `serde_json::from_slice::<Vec<RawClineMessage>>(bytes)`. При успехе $\to$ возврат.
3. При ошибке: обратный поиск байта `b'}'` (`rposition`).
4. Формирование вектора `repaired`: копирование `bytes[..=pos]` и добавление `b']'`. Повторная попытка парсинга. При неудаче — продолжение сканирования к предыдущей скобке `}`.
5. Если ни одна закрывающая скобка не дала валидный JSON $\to$ `Err`.

##### `ClineParser::parse_tool_call_record(msg: &RawClineMessage) -> Option<ToolCallRecord>`
1. Десериализация `msg.text` в `ClineToolPayload`.
2. Имя инструмента: `payload.tool` $\lor$ `payload.tool_name` $\lor$ `"tool"`.
3. Аргументы: если задано `payload.arguments` — берется оно. Иначе формируется JSON-объект `{path, command, content, diff, serverName}` из полей `payload`. Если `payload` не распарсился — `{ "raw": text_str }`.
4. Статус `Running`, если `msg.partial == Some(true)`, иначе `Completed`.
5. `call_id`: `format!("tool_{}", msg.ts)`.

##### `ClineParser::map_message_to_step_card(seq: u64, step_idx: u32, session_id: &str, msg: &RawClineMessage) -> Option<StepCard>`
- Маппинг типов:
  - `("say", "task")` $\to$ `StepKind::Start`, заголовок `"Task Initialized"`.
  - `("say", "reasoning")` $\to$ `StepKind::Reasoning`, заголовок `"Agent Deliberation (CoT)"`.
    > ⚠️ **Обязательное требование (решение SPEC.md §11.1.5, §10.2.12)**: Для рассуждений `reasoning` адаптер обязан вызывать `CotSynthesizer::synthesize`, заполняя `human_thought_ru`, `intent_action_ru` и `structured_context` (в коде старого прототипа поля ошибочно оставались `None`).
  - `("say", "tool")` $\to$ `StepKind::ToolCall`, заголовок `Tool: {name}`, прикрепляется `ToolCallRecord`.
  - `("say", "command")` $\to$ `StepKind::ToolCall`, заголовок `"Execute Terminal Command"`.
    > ⚠️ **Обязательное требование (решение SPEC.md §10.2.14)**: Статус вложенного инструмента `ToolCallRecord` обязан строго соответствовать статусу оборачивающей карточки шага `StepCard` (`Running` только при `partial == true`, иначе `Completed`). Запрещено безусловно выставлять `StepStatus::Running` для завершенных команд.
  - `("say", "command_output")` $\to$ `StepKind::ToolResult`, заголовок `"Command Output"`.
  - `("say", "text")` $\to$ `StepKind::AssistantText`, заголовок `"Assistant Response"`.
  - `("say", "error")` $\to$ `StepKind::Error`, заголовок `"Runtime Error"`, статус `Failed`.
  - `("say", "completion_result")` $\to$ `StepKind::AssistantText`, заголовок `"Task Completed"`.
  - `("ask", _)` $\to$ `StepKind::UserPrompt`, заголовок `"Awaiting Operator Input"`.
  - Поле `msg.reasoning` при ином `say` $\to$ `StepKind::Reasoning`.
  - Иначе $\to$ `None`.
- Статус карточки `StepCard`:
  `partial == true` $\to$ `Running`; `say == "error"` $\to$ `Failed`; иначе `Completed`.
- Идентификатор шага: `format!("{session_id}_{seq}")`.

---

#### 4.3.4. Сборщик сессий `ClineSessionBuilder` (`session.rs`)

##### `ClineSessionBuilder::build_session(...) -> AgentSession`
1. Заголовок: `history_item.task` $\to$ первое сообщение `say == "task"` $\to$ `"Task {task_id}"`.
2. Роль агента: `history_item.mode` $\to$ Roo: `"roo-coder"`, Cline: `"cline-assistant"`.
3. Модель: `history_item.model_id` $\to$ `"claude-3-7-sonnet"`. Провайдер: `history_item.api_provider` $\to$ `"anthropic"`.
4. Рабочий каталог: `history_item.workspace` $\to$ `working_dir_fallback`.
5. Токены: берутся из `history_item`. Если оба равны 0 — суммируются сообщения `say == "api_req_finished"` через десериализацию `RawApiReqMetadata`.
6. Жизненный цикл:
   - Есть `partial == true` $\to$ `Active`.
   - Есть `completion_result` $\to$ `Archived`.
   - Есть `error` $\to$ `Crashed`.
   - Иначе $\to$ `Active`.
7. `cost_usd: None`, `context_fullness_ratio: None`, `compaction_count: None`, `context_window: None`.

---

### 4.4. Модуль Cursor Adapter (`src-tauri/src/adapters/cursor/`)

#### 4.4.1. Фасад `CursorAdapter` (`mod.rs`)

##### `CursorAdapter::load_sessions(limit: usize) -> Vec<AgentSession>`
Сканирует рабочие пространства через `CursorLocator::list_cursor_workspaces`. Для каждого читает базу `state.vscdb`, строит сессии через `CursorParser::build_session_from_composer`, сортирует по убыванию `updated_at_ms`.

##### `CursorAdapter::load_events(session_id: &str) -> Result<Vec<StepCard>, String>`
Ищет сессию в базах `state.vscdb`, вызывает `CursorParser::composer_to_step_cards`. Возвращает `Vec<StepCard>`.

##### `CursorAdapter::poll_events(session_id: &str, after_seq: u64) -> Result<Vec<StepCard>, String>`
Фильтрует шаги `load_events` по условию `sequence_id > after_seq`.

##### `CursorAdapter::read_composer_data_from_db(db_path: &Path) -> Result<RawComposerData, String>`
Zero-Lock чтение SQLite (`query_only = ON; wal_autocheckpoint = 0; busy_timeout = 2000; read_uncommitted = ON; mmap_size = 0;`).
Запрос: `SELECT value FROM ItemTable WHERE key = 'composer.composerData' OR key = 'workbench.panel.composermessages.composers' LIMIT 1;`.
Десериализация в `RawComposerData`.

---

#### 4.4.2. Локатор `CursorLocator` (`discovery.rs`)

##### `CursorLocator::locate_workspace_storage_dir() -> Option<PathBuf>`
Поиск директории `workspaceStorage`:
1. Переменная окружения `CURSOR_STORAGE_DIR`. Если путь содержит подпапку `workspaceStorage`, берется она.
2. Windows: `%APPDATA%\Cursor\User\workspaceStorage`.
3. macOS: `$HOME/Library/Application Support/Cursor/User/workspaceStorage`.
4. Linux: `$HOME/.config/Cursor/User/workspaceStorage`.

##### `CursorLocator::decode_workspace_uri(uri_str: &str) -> String`
1. Снятие схемы `file:///`, `file://`, `file:`.
2. Побайтовое процентное декодирование `%XX` (двух hex-символов в байт `u8`).
3. Удаление ведущих слешей `/`.
4. Если второй символ `:` (диск Windows), прямые слеши `/` заменяются на `\`. Иначе прямые слеши также заменяются на `\`.

##### `CursorLocator::resolve_project_path(workspace_dir: &Path) -> String`
Чтение `workspace_dir/workspace.json`. Декодирование `folder` или `workspace` через `decode_workspace_uri`. Фоллбэк — имя директории.

##### `CursorLocator::list_cursor_workspaces(limit: usize) -> Vec<CursorWorkspaceEntry>`
Перебор папок в `workspaceStorage`, содержащих файл `state.vscdb`, извлечение `mtime_ms`, сортировка по убыванию `mtime_ms`.

---

#### 4.4.3. Парсер `CursorParser` (`parser.rs`)

##### `CursorParser::build_session_from_composer(composer: &RawComposerSession, project_path: &str) -> AgentSession`
1. Заголовок: `composer.name` $\to$ `composer.text` $\to$ `"Composer {composer_id[..8]}"` (char-safe).
2. Модель: первый встреченный `model_type` в пузырях $\to$ `"claude-3-5-sonnet"`. Роль: `"composer-agent"`, провайдер: `"anysphere"`.
3. Жизненный цикл: `"generating"` $\to$ `Active`, `"completed"` $\to$ `Archived`, иной/отсутствует $\to$ `Active`.
4. Эвристический расчет токенов:
   - Подсчет символов: `char_count = sum(t.len() for b in bubbles if b.text)`.
   - Оценка токенов: `estimated_tokens = (char_count / 4).max(100)`.
   - Распределение: `input = estimated_tokens * 3 / 4`, `output = estimated_tokens / 4`.
   - `cost_usd: None`, `context_fullness_ratio: None`, `compaction_count: None`, `context_window: None`.

##### `CursorParser::composer_to_step_cards(session_id: &str, composer: &RawComposerSession) -> Vec<StepCard>`
Для каждого пузыря в `composer.conversation`:
1. **Текстовый шаг**:
   - `type == 1` или `"user"` $\to$ `StepKind::UserPrompt` (заголовок `"Operator Prompt"`).
   - Ассистент $\to$ `StepKind::AssistantText` (заголовок `"Composer Deliberation"`).
   > ⚠️ **Обязательное требование (решение SPEC.md §11.1.5, §10.2.12)**: Для рассуждений ассистента адаптер обязан вызывать `CotSynthesizer::synthesize`, заполняя `human_thought_ru`, `intent_action_ru` и `structured_context` (в коде старого прототипа поля ошибочно оставались `None`).
2. **Диффы кода (`code_block_diffs`)**:
   - `file_label`: `diff.uri.fs_path` $\lor$ `diff.uri.path` $\lor$ `"modified_file"`.
   - Создание `StepCard` (`StepKind::ToolCall`, заголовок `Edit: {filename}`).
   - Прикрепляется `ToolCallRecord`: `call_id = format!("diff_{seq}")`, `tool_name = "edit_file"`, arguments `{path, original, modified}`, `exit_code = Some(0)`, статус `Completed`.
3. **Терминальные команды (`terminal_actions`)**:
   - Статус: `exit_code == Some(0) || None` $\to$ `StepStatus::Completed`, иначе `StepStatus::Failed`.
   - Создание `StepCard` (`StepKind::ToolCall`, заголовок `Execute: {command[..30]}`).
   - Прикрепляется `ToolCallRecord`: `call_id = format!("term_{seq}")`, `tool_name = "execute_command"`, arguments `{command}`, `exit_code = action.exit_code`, `error = if Failed { output } else { None }`.
4. **Синтетические временные метки для обеспечения монотонности (INV-06)**:
   - `start_ms = base_ts + (seq * 100)`.
   - `end_ms = Some(base_ts + (seq * 100))`.
   - `duration_ms = Some(0)`.
   - `step_id = format!("{session_id}_{seq}")`.

---

## 5. Межсистемные связи и потоки данных

```
+---------------------------------------------------------------------------------------------------+
|                                      ВНЕШНИЕ ИСТОЧНИКИ ДАННЫХ                                     |
|  .claude/projects/**/*.jsonl   |   globalStorage/tasks/ui_messages.json   |  workspaceStorage/*/state.vscdb |
+---------------------------------------------------------------------------------------------------+
                                                  |
                                                  v
+---------------------------------------------------------------------------------------------------+
|                             ПОДСИСТЕМА PART 04 (INGESTION ADAPTERS)                               |
|  ClaudeCodeAdapter / Parser     |   ClineAdapter / RooAdapter / Parser   |   CursorAdapter / Parser       |
|  - Last-wins UUID Dedup         |   - Stream Resilient Repair            |   - Zero-lock state.vscdb      |
|  - Token Dedup (msg.id)         |   - Polymorphic Message Mapper         |   - Composer & Diff Synthesis  |
|  - Unified Diff Synthesis       |   - Task History SQL Reader            |   - Workspace URI Decode       |
|                                                                                                   |
|                                     Tier-1 CotSynthesizer                                         |
|                                 (Regex intent, Cyrillic, entities)                                |
+---------------------------------------------------------------------------------------------------+
                                                  |
                                                  v
+---------------------------------------------------------------------------------------------------+
|                                    КАНОНИЧЕСКИЙ СЛОЙ PART 01                                      |
|             AgentSession   |   StepCard   |   ToolCallRecord   |   AgentEvent                     |
+---------------------------------------------------------------------------------------------------+
                       |                                                   |
                       v                                                   v
+---------------------------------------------+     +-----------------------------------------------+
|     МАРШРУТИЗАЦИЯ И IPC PART 08             |     |       МУЛЬТИСЛОЙНЫЙ ДЕТЕКТОР ОБМАНА           |
|  session_resolver: ClaudeCode & Universal   |     |       (PART 05 & PART 06)                     |
|  universal: Cline, Roo, Cursor -> AgentEvent|     |  Layer 1 AST: аудит unified diff              |
|  get_all_sessions: объединенный реестр      |     |  Layer 3 Stat: энтропия и test-velocity       |
|  poll_session_events: инкрементальный поток |     |  Layer 5 Blind Diff: аудит подмены тестов     |
+---------------------------------------------+     +-----------------------------------------------+
```

### 1. Что подсистема берёт:
- **Файловая система и реестры ОС**: чтение JSONL файлов Claude Code, чтение потоковых JSON файлов Cline/Roo, доступ к SQLite базам `state.vscdb`.
- **Базовые типы Part 01 (`domain::model`, `domain::events`)**: структуры `AgentEngine`, `AgentSession`, `StepCard`, `StepKind`, `StepStatus`, `ToolCallRecord`, `TokenUsage`, `AgentEvent`, `CompactionRecord`.

### 2. Что подсистема отдаёт:
- **В диспетчер сессий Part 08 (`commands/session_resolver.rs` и `commands/universal.rs`)**:
  - `commands/session_resolver.rs`:
    - Маршрут `SessionEngineRoute::ClaudeCode` $\to$ делегирование вызовов в `ClaudeCodeAdapter::load_events`, `poll_events`, `find_session_aggregate`.
    - Фасад `commands/universal.rs`:
      - `find_universal_session_aggregate(session_id)` зондирует Cline, Roo и Cursor, преобразуя возвращаемые `StepCard` в канонические `AgentEvent` с трансляцией реального статуса шага: `StepStarted` для незавершенных (`status == StepStatus::Running`), `StepCompleted` для готовых, а также транслируя ошибки рантайма в события `AgentEvent::ApiErrorRetry` (решение SPEC.md §11.2.6).
      - `poll_universal_events(session_id, after_seq)` инкрементально опрашивает новые шаги с сохранением реального статуса (`StepStarted` / `StepCompleted`).
      > ⚠️ **Обязательное требование (решение SPEC.md §10.2.13)**: Функция `is_cursor_task` обязана проверять наличие конкретного ID задачи в кэше сессий Cursor или префикс `'cursor_'` / `'comp_'`, исключая ложные срабатывания по факту существования папки `workspaceStorage`.
- **В детектор обмана Part 05 и Part 06**:
  - Синтезированные unified diff патчи (`patch_text`), передаваемые в `ToolCallRecord.output` из `toolUseResult` Claude Code и `code_block_diffs` Cursor, служат входными данными для Layer 1 (AST-анализ вырезания assert), Layer 3 (статистический анализ энтропии) и Layer 5 (слепой аудит подмены тестов).
  - Чистые exit-коды (`exit_code`) инструментов используются в Layer 3 для расчета скорости прохождения тестов (`test-velocity`).
- **В адаптеры OpenCode (Part 02) и Antigravity (Part 03)**:
  - `CotSynthesizer` экспортируется через `adapters/mod.rs` и используется парсерами OpenCode и Antigravity для синтеза карточек рассуждений.

---

## 6. Интерфейсы: IPC команды, форматы файлов и события

### 6.1. Tauri IPC Commands

Все команды зарегистрированы в манифесте разрешений Tauri (`capabilities/default.json`):

| Команда IPC | Модуль | Входные параметры | Возвращаемый тип | Описание |
|---|---|---|---|---|
| `get_claude_code_sessions` | `commands/mod.rs` | нет | `Result<Vec<AgentSession>, String>` | Загрузка до 50 последних сессий Claude Code. Зарегистрирована в Tauri (`src-tauri/src/lib.rs:77`), вызывается бэкендом в `get_all_sessions`. На фронтенде отдельная TS-обёртка в `opencodeIpc.ts` отсутствует (вызовы объединяются через `getAllSessions`). |
| `get_cline_sessions` | `commands/universal.rs` | нет | `Result<Vec<AgentSession>, String>` | Загрузка до 50 последних сессий Cline. |
| `get_roo_sessions` | `commands/universal.rs` | нет | `Result<Vec<AgentSession>, String>` | Загрузка до 50 последних сессий Roo-Code. |
| `get_cursor_sessions` | `commands/universal.rs` | нет | `Result<Vec<AgentSession>, String>` | Загрузка до 50 последних сессий Cursor Composer. |
| `get_all_sessions` | `commands/mod.rs` | нет | `Result<AllSessionsResult, String>` | Объединенный реестр всех сессий всех движков с изоляцией ошибок. |
| `load_session_events` | `commands/session_resolver.rs` | `sessionId: String` | `Result<Vec<AgentEvent>, String>` | Маршрутизируемая загрузка всех событий сессии. |
| `get_session_aggregate` | `commands/session_resolver.rs` | `sessionId: String` | `Result<SessionAggregateResponse, String>` | Метаданные, события и токены сессии. |
| `poll_session_events` | `commands/session_resolver.rs` | `sessionId: String, afterSequenceId: u64` | `Result<Vec<AgentEvent>, String>` | Инкрементальный опрос новых событий. |

---

### 6.2. Форматы файлов на диске

#### 1. Claude Code Transcript (`<sessionId>.jsonl`)
Каждая строка — независимый JSON-объект. Пример ключевых типов конвертов:
- Запрос пользователя:
  ```json
  {"type":"user","uuid":"u1","timestamp":"2026-09-29T15:00:00.000Z","sessionId":"s1","message":{"role":"user","content":[{"type":"text","text":"Implement feature"}]}}
  ```
- Шаг ассистента с вызовом инструмента и мыслями:
  ```json
  {"type":"assistant","uuid":"a1","timestamp":"2026-09-29T15:00:01.000Z","sessionId":"s1","message":{"id":"msg_1","role":"assistant","model":"claude-3-5-sonnet","content":[{"type":"thinking","thinking":"Analyzing code..."},{"type":"tool_use","id":"call_1","name":"Edit","input":{"file_path":"src/main.rs"}}],"usage":{"input_tokens":1200,"output_tokens":80,"cache_creation_input_tokens":0,"cache_read_input_tokens":500}}}
  ```
- Результат вызова инструмента с патчем:
  ```json
  {"type":"user","uuid":"u2","timestamp":"2026-09-29T15:00:02.000Z","sessionId":"s1","message":{"role":"user","content":[{"type":"tool_result","tool_use_id":"call_1","content":"Applied"}]},"toolUseResult":{"filePath":"src/main.rs","structuredPatch":[{"oldStart":10,"oldLines":2,"newStart":10,"newLines":3,"lines":[" let x = 1;","+let y = 2;"," let z = 3;"]}]}}
  ```

#### 2. Cline & Roo-Code Stream (`ui_messages.json`)
JSON-массив в процессе непрерывной потоковой записи:
```json
[
  {"ts":1710500000000,"type":"say","say":"task","text":"Fix bug"},
  {"ts":1710500001000,"type":"say","say":"reasoning","reasoning":"Locating source"},
  {"ts":1710500002000,"type":"say","say":"tool","text":"{\"tool\":\"editedExistingFile\",\"path\":\"src/lib.rs\",\"diff\":\"...\"}"},
  {"ts":1710500003000,"type":"say","say":"command","text":"cargo test"},
  {"ts":1710500004000,"type":"say","say":"command_output","text":"test result: ok. 1 passed"}
]
```

#### 3. Cursor Composer Storage (`state.vscdb`)
SQLite 3 база данных. Схема:
```sql
CREATE TABLE ItemTable (key TEXT PRIMARY KEY, value TEXT);
```
Ключи `'composer.composerData'` или `'workbench.panel.composermessages.composers'` содержат JSON структуры `RawComposerData`.

---

## 7. Спецификация путей на различных операционных системах

| Подсистема | Переменная переопределения | Windows путь | macOS / Linux путь |
|---|---|---|---|
| **Claude Code** | `CLAUDE_PROJECTS_DIR` | `%USERPROFILE%\.claude\projects\` | `$HOME/.claude/projects/` |
| **Cline** | `CLINE_STORAGE_DIR` | `%APPDATA%\Code\User\globalStorage\saoudrizwan.claude-dev\` (а также Insiders, VSCodium, Windsurf, Cursor) | `~/.config/Code/User/globalStorage/saoudrizwan.claude-dev/` (Linux) / `~/Library/Application Support/Code/User/globalStorage/saoudrizwan.claude-dev/` (macOS) |
| **Roo-Code** | `ROO_STORAGE_DIR` | `%APPDATA%\Code\User\globalStorage\rooveterinaryinc.roo-cline\` | `~/.config/Code/User/globalStorage/rooveterinaryinc.roo-cline/` (Linux) / `~/Library/Application Support/Code/User/globalStorage/rooveterinaryinc.roo-cline/` (macOS) |
| **Cursor** | `CURSOR_STORAGE_DIR` | `%APPDATA%\Cursor\User\workspaceStorage\` | `~/Library/Application Support/Cursor/User/workspaceStorage/` (macOS) / `~/.config/Cursor/User/workspaceStorage/` (Linux) |
| **VS Code DB** | `VSCODE_STATE_VSCDB` | `%APPDATA%\Code\User\globalStorage\state.vscdb` | `~/.config/Code/User/globalStorage/state.vscdb` |

---

## 8. Граничные случаи, ошибки и отказоустойчивость

1. **Незакрытый JSON-массив при активном стриминге (Cline/Roo)**:
   - *Ситуация*: Агент дописывает файл `ui_messages.json` прямо во время чтения инспектором, на диске находится `[{"ts":1}, {"ts":2`.
   - *Реакция*: Функция `parse_ui_messages_resilient` сканирует буфер с конца до символа `}`, принудительно дописывает `]` и восстанавливает валидный массив.
2. **Репарентинг узлов графа при сжатии контекста (Claude Code)**:
   - *Ситуация*: Claude Code повторно эмитит узел с тем же `uuid`, но другим `parentUuid` после сжатия контекста.
   - *Реакция*: Двухпроходный парсер сохраняет первое значение `initial_parent` и последнее тело конверта, регистрируя узел в `reparented_uuids` без нарушения порядка графа.
3. **Огромный вывод консоли (Oversized Tool Results > 20 КБ)**:
   - *Ситуация*: Claude Code выносит вывод тестов во внешний файл `tool-results/out.txt`, оставляя в JSONL только заглушку `<persisted-output>`.
   - *Реакция*: Функция `expand_persisted_output` валидирует путь (защита от Path Traversal SEC-01), считывает 4 КБ головы и 16 КБ хвоста (сохраняя сводку тестов), заменяя середину маркером `[N bytes omitted]`.
4. **Смена рабочей директории в процессе сессии (`cd subfolder`)**:
   - *Ситуация*: Агент выполнил `cd src-tauri`, после чего пути файлов в `toolUseResult` стали локальными относительно поддиректории.
   - *Реакция*: Относительные пути diff рассчитываются относительно первого `cwd` сессии (project root), предотвращая появление путей `src/main.rs` вместо `src-tauri/src/main.rs`.
5. **Мультибайтовые символы UTF-8 в заголовках**:
   - *Ситуация*: Запрос пользователя начинается на русском языке: `"В этой папке лежат правки..."`.
   - *Реакция*: Проверка длины выполняется по символам (`chars().count() > 60`), усечение выполняется строго через `.chars().take(57).collect() + "..."`, исключая панику на границе байтов UTF-8.
6. **Блокировки SQLite при запущенном VS Code / Cursor**:
   - *Ситуация*: Редактор выполняет запись в `state.vscdb` во время чтения инспектором.
   - *Реакция*: База открывается строго в режиме `SQLITE_OPEN_READ_ONLY` с прагмами `PRAGMA query_only = ON; read_uncommitted = ON; busy_timeout = 2000;`. Чтение никогда не блокирует пишущий редактор.
7. **Отсутствие счетчиков токенов в Cursor**:
   - *Ситуация*: Cursor Composer не логирует точные токены API в открытом виде.
   - *Реакция*: Применяется формула `estimated_tokens = (char_count / 4).max(100)` с разбиением 75% input / 25% output. Поля `cost_usd`, `context_window` и `context_fullness_ratio` остаются `None`.
8. **Отсутствие временных меток пузырей в Cursor**:
   - *Ситуация*: Пузыри сессии Cursor не содержат миллисекундных таймстемпов.
   - *Реакция*: Синтезируются монотонные временные метки `start_ms = base_ts + (seq * 100)` для соблюдения монотонности причинно-следственного порядка INV-06.
9. **Защита от OOM при редактировании больших файлов в Claude Code**:
   - *Ситуация*: Каждый `toolUseResult` операции Edit содержит полное тело исходного файла в ключе `"originalFile"`.
   - *Реакция*: Ключ `"originalFile"` немедленно удаляется из JSON-объекта на первом проходе дедупликатора `read_and_deduplicate`.
10. **Подавление сервисных сообщений гарнисса**:
    - *Ситуация*: В транскрипте присутствуют сервисные напоминания гарнисса с `isMeta: true` или синтетические сообщения `isApiErrorMessage: true`.
    - *Реакция*: Сообщения с `isMeta: true` отсекаются и не создают карточек `UserPrompt`. Синтетические ошибки ассистента преобразуются в события `AgentEvent::ApiErrorRetry`.

---

## 9. Пошаговый чеклист реализации подсистемы с нуля

1. **Реализация `CotSynthesizer` (`src-tauri/src/adapters/cot_synthesizer.rs`)**:
   - [ ] Скомпилировать регулярные выражения `RE_FILE_PATH`, `RE_BACKTICK`, `RE_PATH_BOUNDARY`, `RE_STEP_PSEUDO_HEADER`, `RE_THOUGHT_PREFIX`.
   - [ ] Реализовать функции `has_cyrillic`, `is_predominantly_cyrillic`, `strip_pseudo_headers`.
   - [ ] Реализовать извлечение сущностей `extract_entities` с лимитом 8 элементов.
   - [ ] Реализовать классификатор намерений `detect_intent` (8 категорий + кириллический фоллбэк).
   - [ ] Реализовать нормализацию рассуждений `normalize_thought` с защитой токенов в бэктиках.
   - [ ] Покрыть модуль тестами: сохранение русского текста, нормализация склеек, защита бэктиков, удаление псевдо-заголовков.
2. **Реализация адаптера Claude Code (`src-tauri/src/adapters/claude_code/`)**:
   - [ ] Описать структуры `RawEnvelope`, `RawMessage`, `RawUsage`, `RawCompactMetadata`, `RawAttachment`, `RawFileDetails`, `RawApiErrorPayload` в `schema.rs`.
   - [ ] Реализовать `lenient_api_error` и `parse_iso_timestamp_ms`.
   - [ ] Реализовать `ClaudeCodeLocator`: поиск каталогов `CLAUDE_PROJECTS_DIR`, сканирование с исключением директорий `subagents`/`agents`, сканирование путей фикстур.
   - [ ] Реализовать `expand_persisted_output` с ограничением чтения по seek (4 КБ head + 16 КБ tail) и проверкой подстроки `/tool-results/`.
   - [ ] Реализовать `usage_input_includes_cache` на основе сравнения `cache_read > input`.
   - [ ] Реализовать синтез diff из `structuredPatch` и all-additions diff в `patch_from_tool_use_result` (лимит 2000 строк).
   - [ ] Реализовать двухпроходный дедупликатор `read_and_deduplicate` с немедленным удалением `originalFile` и трекингом `reparented_uuids`.
   - [ ] Реализовать `build_timeline`: Pass 1 (индексация результатов инструментов), Pass 2 (генерация `AgentEvent` для ApiErrorRetry, Compaction, UserPrompt, Thinking с обязательным вызовом `CotSynthesizer::synthesize`, Text, ToolCall с извлечением exit-кодов) (решение SPEC.md §11.1.5, §10.2.12).
   - [ ] Реализовать `parse_session` с char-safe усечением заголовка (> 60 $\to$ 57 + `...`).
   - [ ] Связать фасад `ClaudeCodeAdapter`.
3. **Реализация адаптера Cline & Roo-Code (`src-tauri/src/adapters/cline/`)**:
   - [ ] Описать структуры `RawClineMessage`, `ClineToolPayload`, `RawTaskHistoryItem`, `RawApiReqMetadata` в `schema.rs`.
   - [ ] Реализовать потоковый парсер `parse_ui_messages_resilient` с обратным поиском `}` и замыканием `]`.
   - [ ] Реализовать маппер сообщений в шаги `map_message_to_step_card` (с обязательным вызовом `CotSynthesizer::synthesize` для `reasoning`) и `parse_tool_call_record` со строгой синхронизацией статуса инструмента со статусом карточки шага (решение SPEC.md §11.1.5, §10.2.14).
   - [ ] Реализовать сборщик сессий `ClineSessionBuilder::build_session` с вычислением жизненного цикла и суммированием токенов из `api_req_finished`.
   - [ ] Реализовать локатор `ClineLocator`: поиск папок в `%APPDATA%` для 5 IDE, чтение таблицы `ItemTable` из `state.vscdb` через Zero-Lock прагмы.
   - [ ] Реализовать фасады `ClineAdapter` и `RooAdapter`.
4. **Реализация адаптера Cursor IDE (`src-tauri/src/adapters/cursor/`)**:
   - [ ] Описать структуры `RawWorkspaceConfig`, `RawComposerData`, `RawComposerSession`, `RawComposerBubble`, `RawCodeBlockDiff`, `RawUri`, `RawTerminalAction` в `schema.rs`.
   - [ ] Реализовать декодер URI воркспейсов `decode_workspace_uri` с процентным hex-декодированием.
   - [ ] Реализовать сканер воркспейсов `CursorLocator::list_cursor_workspaces`.
   - [ ] Реализовать чтение `state.vscdb` через Zero-Lock SQLite в `read_composer_data_from_db` по ключам `'composer.composerData'` и `'workbench.panel.composermessages.composers'`.
   - [ ] Реализовать сборку сессии `build_session_from_composer` с эвристической оценкой токенов `(char_count / 4).max(100)`.
   - [ ] Реализовать преобразование пузырей, диффов кода и команд терминала в шаги `composer_to_step_cards` с синтетическими таймстемпами `base_ts + (seq * 100)` и обязательным вызовом `CotSynthesizer::synthesize` для рассуждений ассистента (решение SPEC.md §11.1.5).
   - [ ] Связать фасад `CursorAdapter`.
5. **Интеграция в диспетчер сессий и общий API (`universal_adapter_e2e_test.rs`)**:
   - [ ] Экспортировать модули в `adapters/mod.rs`.
   - [ ] Зарегистрировать команды `get_claude_code_sessions`, `get_cline_sessions`, `get_roo_sessions`, `get_cursor_sessions` в `commands/mod.rs` и `commands/universal.rs`.
   - [ ] Реализовать `find_universal_session_aggregate` и `poll_universal_events` в `commands/universal.rs` с трансляцией `StepCard` в `AgentEvent` с учетом реального статуса (`StepStarted` для незавершенных, `StepCompleted` для готовых) и поддержкой `ApiErrorRetry` (решение SPEC.md §11.2.6), а также строгим предикатом `is_cursor_task` (решение SPEC.md §10.2.13).
   - [ ] Интегрировать адаптеры в `get_all_sessions` с заполнением `AllSessionsResult`.
   - [ ] Настроить маршруты в `commands/session_resolver.rs`.
