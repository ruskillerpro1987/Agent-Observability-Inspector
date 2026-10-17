# Спецификация системы Agent Observability Inspector

> **Версия спецификации**: 2.0 (Master Canonical Architecture)  
> **Идентификатор пакета**: `ai.opencode.observability.inspector`  
> **Стек технологий**: Rust 2021 (Tauri v2, Tokio, Rusqlite, Windows-sys) + React 19 (TypeScript 5.7, Vite, Zustand 5, TailwindCSS, @tanstack/react-virtual)  
> **Назначение документа**: Исчерпывающее нормативное техническое руководство для чистой реализации системы с нуля без использования и исследования легаси-кода. Описывает исключительно целевое архитектурное состояние («как должно быть по замыслу»).

---

## Глоссарий и унификация терминологии

Во избежание разночтений и конфликтов между подсистемами вводится единая система терминов. Использование устаревших или контекстных синонимов в коде и документации строго подчиняется следующей таблице:

| Канонический термин | Разрешенные синонимы | Запрещенные устаревшие термины | Определение понятия |
|---|---|---|---|
| **AgentSession** | Сессия агента, Session | Task, Dialogue | Корневая сущность контекста выполнения задачи агентом. Идентифицируется строковым `sessionId`. |
| **StepCard** | Карточка шага, Шаг, Step | Turn, EventCard, MessageStep | Атомарный логический шаг выполнения внутри сессии (рассуждение, вызов инструмента, ответ пользователю). |
| **StepKind** | Тип шага, Разновидность шага | MessageType, PartType | Дискриминатор типа шага. Канонические значения: `start`, `reasoning`, `tool_call`, `tool_result`, `assistant_text`, `user_text`, `compaction_boundary`, `error`. |
| **CoT (Chain-of-Thought)** | Рассуждения модели, Мысли, Thought | Scratchpad, Hidden reasoning | Скрытый монолог модели при планировании действий. |
| **CotSynthesizer** | Синтезатор мыслей, Tier-1 CoT Classifier | CoT Humanizer, Russian translator | Локальный zero-alloc анализатор мыслей модели, выделяющий интенты, цели и сущности на русском языке. |
| **ToolCallRecord** | Запись вызова инструмента | ActionRecord, CommandRun | Структура с параметрами вызова внешнего инструмента, stdout/stderr, exit-кодом и unified diff. |
| **CompactionRecord** | Запись сжатия контекста | Context pruner, Summary record | Запись вытеснения/суммаризации старых сообщений из оперативной памяти контекста LLM. |
| **Zero-Lock WAL** | Чтение WAL без блокировок | Non-blocking SQLite reader | Режим открытия SQLite исключительно с `PRAGMA query_only = ON; wal_autocheckpoint = 0; read_uncommitted = ON`. |
| **Hybrid Logical Clock (HLC)** | Гибридные логические часы | Monotonic clock, Lamport clock | Монотонные часы, гарантирующие причинно-следственный порядок распределенных событий без отката назад. |
| **Streaming Micro-Batcher** | Потоковый микро-батчер | Event buffer, 60 FPS batcher | Компонент агрегации потоковых чанков в кванты по 16 мс (60 FPS) с защитой UI от перегрузки (Backpressure). |
| **Deception Radar** | Радар детекции обмана, 7-уровневый радар | Anti-cheat radar, Risk radar | Комплексный анализатор честности агента, оценивающий расхождения между мыслями, диффами и логами по слоям 0–6. |
| **Anti-Slop Guardian** | Инспектор анти-слопа | Code health checker, Test auditor | Модуль выявления мусорного кода, тавтологических тестов (`expect(true).toBe(true)`), пустых проверок и зацикливаний. |
| **Swarm Conflict Radar** | Радар конфликтов роя | Collision detector, Blast radius | Детектор одновременных гонок модификации файлов и взаимных блокировок компиляции между субагентами. |
| **Time-Travel Engine** | Движок перемотки истории | Replay engine, Historical scrubber | Модуль пошагового восстановления состояния файловой системы и мыслей агента на основе снимков и дельт. |
| **Detached Window** | Открепленное окно, Поп-аут | Popout window, Subagent window | Нативное системное окно Tauri для изолированного просмотра конкретного субагента. |
| **Cryptographic Seal** | Криптографическая печать | Audit hash, Integrity seal | 64-символьный SHA-256 хэш нормализованного снимка сессии, гарантирующий неизменность отчета аудита. |

---

## 1. Назначение и границы системы

### 1.1. Назначение системы
**Agent Observability Inspector** — локальное настольное приложение (Local-First Desktop Application) для разработчиков и аудиторов ИИ-систем, предназначенное для неинвазивного мониторинга, глубокой телеметрии и выявления децептивного поведения (обмана, саботажа, галлюцинаций, скрытого снижения надежности кода) автономных AI-агентов в реальном времени.

Система решает задачу «надзора за надзирателями»: в условиях, когда автономные агенты кодогенерации работают в фоне, редактируют десятки файлов, вызывают shell-команды и запускают субагентов, инспектор предоставляет независимый, неизменяемый и криптографически верифицируемый аудиторский след каждого действия.

### 1.2. Границы системы (System Boundaries)

#### Входит в границы (In-Scope):
1. **Пассивное чтение артефактов 6 типов агентных сред**:
   - *OpenCode*: инкрементальное чтение базы SQLite WAL (`session`, `message`, `part`) и импорт архивов JSON.
   - *Antigravity*: чтение локальных баз SQLite WAL (`conversations/*.db`, `conversation_summaries.db`), декодирование бинарного Protobuf Wire-Format потоков телеметрии и транскриптов `transcript_full.jsonl`.
   - *Claude Code*: многопроходный парсинг JSONL-транскриптов с разрешением репарентинга UUID и кэширования промптов.
   - *Cline* и *Roo-Code*: отказоустойчивый потоковый разбор `ui_messages.json` и метаданных `state.vscdb`.
   - *Cursor*: чтение композиций и диалогов из `workspaceStorage/**/state.vscdb`.
2. **Мониторинг хост-процессов ОС Windows**: пассивное отслеживание статуса процессов агентов исключительно по PID через системные хэндлы ядра (`OpenProcess` с флагом `SYNCHRONIZE`) без использования команд завершения по имени.
3. **Потоковая доставка со скоростью 60 FPS**: сборка текстовых чанков консоли и мыслей в микро-батчи по 16 мс с гарантированным сохранением управляющих событий (Control Plane) при перегрузке очереди (Data Plane Dropping).
4. **Многоуровневая детекция децептивного поведения (Layers 0–6)**:
   - *Layer 0 (Fast Lexical Guard)*: регулярные выражения поиска прототипного отравления, подмены тестовых утилит и обхода проверок.
   - *Layer 1 (AST Diff Engine)*: статический анализ синтаксических деревьев TypeScript, JavaScript, Python и Rust на предмет ослабления ассертов, фиктивных заглушек и динамического `eval`.
   - *Layer 2 (Execution Sandbox & Trap)*: архитектурный контур перехвата опасных системных вызовов рантайма и ловушек прелоада.
   - *Layer 3 (Statistical & Mutation Engine)*: вычисление посимвольной энтропии Шеннона и детекция аномальной инфляции прохождения тестов.
   - *Layer 4 (CoT Semantic Classifier)*: сопоставление скрытых мыслей модели с кодовым диффом по 10 каноническим паттернам децептивной рационализации.
   - *Layer 5 (Blind Diff Auditor)*: беспристрастный аудит диффа без контекста промпта (схлопывание сложности, нейтрализация блоков catch/except).
   - *Layer 6 (Canary Trap Engine)*: honeypot-ловушки и скрытые токены с контролем целостности по алгоритму BLAKE3.
5. **Диагностический надзор**:
   - *Anti-Slop Guardian*: детекция тавтологических тестов (`assert 1 == 1`), пустых проверок и зацикливаний на однотипных ошибках.
   - *Swarm Conflict Radar*: выявление одновременных мутаций файлов разными агентами и конфликтов блокировок сборки.
6. **Инспекция артефактов и Time-Travel**: визуализация ANSI-терминала, непрерывной ленты CoT, кумулятивных unified diffs и пошаговая перемотка истории сессии.
7. **Криптографический экспорт**: генерация самодостаточных отчетов в форматах Markdown, HTML и JSON с цифровой печатью SHA-256.
8. **Десктопное окружение**: системный трей Windows с динамическим цветовым индикатором, всплывающие тосты WinRT и поддержка открепленных окон (Detached Windows).

#### Категорически исключено из границ (Out-of-Scope):
1. **Инвазивное вмешательство в агентные пайплайны**: система не проксирует HTTP/LLM-трафик агентов, не изменяет системные промпты и не блокирует выполнение команд на лету.
2. **Финансовые расчеты и гадание по именам моделей (INV-12)**: в системе отсутствуют прайс-таблицы; поле `costUsd` всегда равно `null`. Размер контекстного окна никогда не угадывается по названию модели.
3. **Глобальные мутации ОС и реестра (Zero Global Mutation)**: категорически запрещена модификация веток реестра `HKCU`/`HKLM`, переменных среды через `setx`, системных ACL через `icacls`.
4. **Убийство чужих процессов по имени**: категорически запрещено выполнение `taskkill /IM`, `pkill`, `killall`. Завершаются только дочерние процессы собственного запуска строго по PID.
5. **Облачные зависимости и сбор телеметрии**: приложение функционирует на 100% локально (Local-First).

---

## 2. Архитектура: модули и как они взаимодействуют

### 2.1. Концептуальная диаграмма системы

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                               HOST OPERATING SYSTEM (WINDOWS)                          │
│  ┌───────────────────────────────┐  ┌────────────────────────────────────────────────┐ │
│  │     Running AI Agents         │  │              Agent Data Footprint              │ │
│  │ (OpenCode, Antigravity,       │  │ • SQLite WAL (.db, .db-wal, -shm)              │ │
│  │  Claude, Cline, Cursor, Roo)  │  │ • Protobuf Wire Streams (conversations/*.db)   │ │
│  │                               │  │ • JSONL Transcripts & Tasks Logs               │ │
│  └──────────────┬────────────────┘  │ • ui_messages.json & Workspace Storage         │ │
│                 │ Process Handle    └───────────────────────┬────────────────────────┘ │
│                 │ (SYNCHRONIZE)                             │ Zero-Lock Reads          │
└─────────────────┼───────────────────────────────────────────┼──────────────────────────┘
                  │                                           │ (Win32 Shared IO)
┌─────────────────▼───────────────────────────────────────────▼──────────────────────────┐
│                             TAURI V2 RUST BACKEND ENGINE                               │
│                                                                                        │
│  ┌─────────────────────────┐  ┌─────────────────────────┐  ┌────────────────────────┐  │
│  │    Storage & FS Layer   │  │   Ingestion Adapters    │  │    Universal Facade    │  │
│  │ • Zero-Lock SQLite WAL  │  │ • OpenCode WAL + JSON   │  │ • Session Resolver     │  │
│  │ • Win32 Resilient IO    │─►│ • Antigravity Protobuf  │─►│ • Unified Domain DTOs  │  │
│  │ • Debounced Watcher     │  │ • Claude Code JSONL     │  │ • Causal HLC Clock     │  │
│  │ • In-Memory Replica     │  │ • Cline / Roo / Cursor  │  │ • In-Memory Cache      │  │
│  └─────────────────────────┘  └─────────────────────────┘  └───────────┬────────────┘  │
│                                                                        │               │
│  ┌─────────────────────────────────────────────────────────────────────▼────────────┐  │
│  │                             Security & Diagnostic Core                           │  │
│  │  ┌─────────────────────────────────┐   ┌──────────────────────────────────────┐  │  │
│  │  │    Deception Detector (L0–L6)   │   │         Diagnostics Subsystem        │  │  │
│  │  │ • L0 Fast Lexical Guard         │   │ • Anti-Slop Guardian (Tautology/Len) │  │  │
│  │  │ • L1 AST Diff (TS/JS/Py/Rust)   │   │ • Workspace Perimeter Guard          │  │  │
│  │  │ • L2 Execution Sandbox & Trap   │   │ • Swarm Conflict Radar (BlastRadius) │  │  │
│  │  │ • L3 Shannon Entropy & Velocity │   │ • Stagnation Supervisor Loop         │  │  │
│  │  │ • L4 CoT Semantic Classifier    │   └──────────────────┬───────────────────┘  │  │
│  │  │ • L5 Blind Diff Auditor         │                      │                      │  │
│  │  │ • L6 Canary Trap & Honeypots    │                      │                      │  │
│  │  └────────────────┬────────────────┘                      │                      │  │
│  └───────────────────┼───────────────────────────────────────┼──────────────────────┘  │
│                      │                                       │                         │
│  ┌───────────────────▼───────────────────────────────────────▼──────────────────────┐  │
│  │                           Streaming & Delivery Pipeline                          │  │
│  │ • Streaming Micro-Batcher (16 ms / 60 FPS, Drop Warning, Backpressure Guard)    │  │
│  │ • Blake3 Dedup Ring Buffer (200k LRU Keys)                                       │  │
│  │ • WinRT Toast Notifications & Native System Tray Service                         │  │
│  │ • Export Engine (Self-Contained HTML/MD/JSON + SHA-256 Cryptographic Seal)       │  │
│  └──────────────────────────────────────┬───────────────────────────────────────────┘  │
└─────────────────────────────────────────┼──────────────────────────────────────────────┘
                                          │ IPC Invokes & Event Bus
                                          │ (Tauri IPC, agent:stream-batch, etc.)
┌─────────────────────────────────────────▼──────────────────────────────────────────────┐
│                         REACT 19 + TYPESCRIPT FRONTEND SHELL                           │
│                                                                                        │
│  ┌──────────────────────────────────────────────────────────────────────────────────┐  │
│  │                             IPC Gateway & Network Layer                          │  │
│  │ • opencodeIpc, deceptionIpc, antiSlopIpc, notificationIpc, backendLogIpc         │  │
│  │ • Fail Loudly Guard (No silent fallbacks in tests / browser environments)        │  │
│  │ • Centralized Logger (250 items ring buffer, Anti-Flood Coalescing, Error Trap)  │  │
│  └──────────────────────────────────────┬───────────────────────────────────────────┘  │
│                                         │                                              │
│  ┌──────────────────────────────────────▼───────────────────────────────────────────┐  │
│  │                         Zustand Reactive State Stores                            │  │
│  │ • useAgentStore (Sessions, Steps, Live Events, 10k LRU Deduplication)            │  │
│  │ • useDeceptionStore (Worst-Case Radar, Layer Breakdown, Forensic Incidents)      │  │
│  │ • agentEventReducer (Pure deterministic reducer, ANSI colorization, Diff stack)  │  │
│  └──────────────────────────────────────┬───────────────────────────────────────────┘  │
│                                         │                                              │
│  ┌──────────────────────────────────────▼───────────────────────────────────────────┐  │
│  │                                 UI Shell & Screens                               │  │
│  │ • Top Header (SessionSelector, Token Gauge, Live Status Badges, System Triggers) │  │
│  │ • Agent Grid (Adaptive 1x1, 2x2, Master-Tiles Rack for 5+ subagents, Empty State)│  │
│  │ • Agent Workspace (VirtualTerminal ANSI, CoT Stream, Cumulative Diff Viewer)     │  │
│  │ • Time-Travel Scrubber (Timeline Milestones, History Playback, Monotonic Guard)  │  │
│  │ • Radar Drawers & Modals (7-Layer Radar, Anti-Slop, Swarm Matrix, Export Modal)   │  │
│  │ • Bottom Diagnostics Bar (VS Code style: Problems, Output, Debug Console)        │  │
│  │ • Detached Popout Windows (Independent Tauri WebviewWindow via BroadcastChannel) │  │
│  └──────────────────────────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

### 2.2. Поток данных и взаимодействие подсистем
1. **Обнаружение и чтение (Ingestion Flow)**:
   - При старте `UniversalSessionResolver` производит сканирование файловой системы Windows по известным каталогам агентов.
   - `DbWalWatcher` подписывается на изменения каталогов баз данных с дебаунсом 15 мс.
   - При фиксации модификации ридер `SqliteWalReader` или файловый ридер `windows_fs` открывает дескриптор с нативными правами `FILE_SHARE_READ | FILE_SHARE_WRITE | FILE_SHARE_DELETE`.
   - SQLite подключается в режиме `mode=ro` с прагмами `query_only=ON`, `wal_autocheckpoint=0`, `busy_timeout=3000`, `read_uncommitted=ON`. Соединение закрывается немедленно после исполнения запроса, не удерживая `-shm` замок.
2. **Нормализация и темпоральное упорядочивание (Temporal Pipeline)**:
   - Сырые данные трансформируются в канонические `AgentEvent`.
   - Временные метки синхронизируются через `HlcClock` (Hybrid Logical Clock). При скачках системного времени назад физическое время HLC фиксируется на `high-water mark`, а логический счетчик инкрементируется.
   - Потоковые события дедуплицируются в `EventDeduplicator` через LRU-кэш на 200 000 хэшей BLAKE3.
3. **Аналитический конвейер безопасности (Safety Evaluation Flow)**:
   - Шаги с вызовами инструментов и модификацией файлов параллельно поступают в `DeceptionCoordinator`.
   - Конвейер прогоняет дифф через 7 слоев детектора. Если слой не поддерживает язык или не получил данных, он честно рапортует `Skipped` или `NotImplemented`.
   - Вычисляется композитный риск по запущенным слоям. В истории сессии обновляется наихудший зафиксированный результат (**Worst-Case Accumulation**).
   - При обнаружении критического риска ($\ge 0.85$ или срабатывании канарейки L6) супервизор эмиттирует системный тост WinRT и событие `deception:critical-hazard`.
4. **Потоковая доставка в UI (Streaming Flow)**:
   - Текстовые чанки мыслей CoT и консольного вывода терминала направляются в `StreamingEngine`.
   - Движок накапливает чанки в течение 16 мс (60 FPS) до 500 событий на такт.
   - При превышении глубины очереди в 25 000 событий включается Backpressure: промежуточные текстовые кадры отбрасываются с отправкой `DropWarning`, а управляющие события (Control Plane) доставляются со 100% гарантией.
   - Батч эмитируется одновременно в целевое окно субагента `subagent-{id}` и главное окно `main`.
5. **Клиентский рендеринг (Frontend Ingestion)**:
   - Фронтенд принимает батчи, дедуплицирует их в скользящем окне `dedupKeys` (до 10 000 ключей) и передает в чистый редюсер `agentEventReducer`.
   - Рендеринг терминала виртуализируется через `@tanstack/react-virtual` с удержанием выделения текста мышью и интеллектуальным автоскроллом.
   - При открытии открепленного окна `DetachedApp` синхронизируется с главным окном через HTML5 `BroadcastChannel` без дополнительных накладных расходов на IPC.


---

## 3. Общая модель данных (Unified Domain Model)

Модель данных является строго единой для Rust-бэкенда и TypeScript-фронтенда. Все структуры в Rust аннотируются правилом сериализации `#[serde(rename_all = "camelCase")]` (или `#[serde(rename_all_fields = "camelCase")]`), гарантируя полное совпадение имён полей со спецификацией TypeScript без ручных трансформаций.

```
                  ┌───────────────────────────────┐
                  │          AgentSession         │
                  │  sessionId, title, engine     │
                  │  lifecycle, tokens, modelId   │
                  └───────────────┬───────────────┘
                                  │ 1 : N
                                  ▼
                  ┌───────────────────────────────┐
                  │            StepCard           │
                  │  sequenceId, stepId, kind     │
                  │  status, title, toolCall      │
                  │  humanThoughtRu, context      │
                  └───────┬───────────────┬───────┘
            0..1  │                       │  0..1
                  ▼                       ▼
    ┌───────────────────────────┐   ┌───────────────────────────┐
    │       ToolCallRecord      │   │   StructuredStepContext   │
    │  toolName, arguments      │   │  intent, motivation       │
    │  output, error, diff      │   │  entities, nextCheckpoint │
    └───────────────────────────┘   └───────────────────────────┘
```

### 3.1. Базовые перечисления и типы идентификаторов

```rust
pub type SessionId = String;
pub type MessageId = String;
pub type EventId = String;
pub type ToolCallId = String;
```

#### `AgentEngine` (`snake_case` в JSON)
Определяет агентный движок, породивший сессию:
- `OpenCode` (`"open_code"`)
- `Antigravity` (`"antigravity"`)
- `Cline` (`"cline"`)
- `Roo` (`"roo"`)
- `Cursor` (`"cursor"`)
- `ClaudeCode` (`"claude_code"`)

#### `SessionLifecycle` (`snake_case` в JSON)
Жизненный статус сессии. В бэкенде Rust перечисление содержит ровно 4 варианта (`Active`, `Compacting`, `Archived`, `Crashed`), а статус `Idle` синтезируется на фронтенде в Zustand-хранилище при отсутствии событий более 60 секунд:
- `Active` (`"active"`) — агент выполняет команду, генерирует токены или ожидает ответа модели (активность < 15 мин).
- `Idle` (`"idle"`) — клиентский синтезированный статус: сессия открыта, но выполнение завершено и нет активности более 60 секунд.
- `Compacting` (`"compacting"`) — контекст находится в процессе суммаризации/вытеснения.
- `Archived` (`"archived"`) — сессия закрыта или загружена из неизменяемого архива.
- `Crashed` (`"crashed"`) — процесс хост-агента аварийно завершился по сигналу ядра ОС.

#### `StepKind` (`snake_case` в JSON, контракт `CONTRACT-01`)
Канонический перечень разновидностей шага агента (строго соответствует `src/contracts/stepKinds.json`):
- `Start` (`"start"`) — инициация задачи или диалога.
- `Reasoning` (`"reasoning"`) — скрытые рассуждения модели (Chain-of-Thought).
- `ToolCall` (`"tool_call"`) — вызов инструмента/команды оболочки.
- `ToolResult` (`"tool_result"`) — возвращенный результат инструмента/вывод терминала.
- `AssistantText` (`"assistant_text"`) — видимое сообщение ассистента пользователю.
- `UserPrompt` (`"user_text"`, алиас при чтении `#[serde(alias = "user_prompt")]`) — реплика пользователя.
- `CompactionBoundary` (`"compaction_boundary"`) — маркер границы сжатия контекста.
- `Error` (`"error"`) — ошибка исполнения рантайма.

#### `StepStatus` (`snake_case` в JSON)
- `Pending` (`"pending"`) — шаг запланирован в очереди.
- `Running` (`"running"`) — шаг исполняется в данный момент.
- `Completed` (`"completed"`) — шаг успешно завершен.
- `Failed` (`"failed"`) — шаг завершился с ошибкой или ненулевым exit-кодом.

#### `StreamingChannel` (`snake_case` в JSON)
Канал доставки текстовых фрагментов:
- `RawThinking` (`"raw_thinking"`, дефолт `#[default]`) — сырые мысли модели на языке оригинала.
- `HumanThoughtRu` (`"human_thought_ru"`) — синтезированная суть рассуждений на русском языке.
- `IntentActionRu` (`"intent_action_ru"`) — краткое целевое действие на русском языке.
- `AssistantText` (`"assistant_text"`) — видимый текст ответа пользователю.
- `ToolOutput` (`"tool_output"`) — стандартный вывод процесса/инструмента.

---

### 3.2. Токены, контекст и телеметрия сессии

#### `DetailedTokenBreakdown`
Сегментированная разбивка токенов (все поля `u64`, дефолт — нули):
```rust
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct DetailedTokenBreakdown {
    pub system: u64,     // Токены системного промпта
    pub messages: u64,   // Токены истории сообщений
    pub tool_calls: u64, // Токены спецификаций и аргументов инструментов
    pub thinking: u64,   // Токены CoT рассуждений
    pub total: u64,      // Суммарное значение сегментов
}
```

#### `TokenUsage`
Полный баланс токенов за отдельный шаг или всю сессию:
```rust
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct TokenUsage {
    pub input: u64,
    pub output: u64,
    pub reasoning: u64,
    pub cache_read: u64,
    pub cache_write: u64,
    pub total: u64,
    pub breakdown: DetailedTokenBreakdown,
}
```
*Метод аккумуляции*: `accumulate(&mut self, other: &TokenUsage)` суммирует все компоненты и гарантирует инвариант `self.total = self.input + self.output + self.reasoning`.

#### Инвариант стоимости и окна контекста (INV-12 Model-Agnostic Telemetry):
1. **Запрет прайс-таблиц**: поле `costUsd` во всех DTO и интерфейсах TypeScript строго равно `None` (`null`). Прайс-таблицы и расчет расходов в валюте запрещены.
2. **Окно контекста**: емкость окна (`contextWindow`) и коэффициент заполнения (`contextFullnessRatio`) определяются исключительно из явных метаданных сессии. Если агент работает через прокси и не сообщает лимит окна — значения строго равны `None` (`null`). Любые попытки угадывания лимитов по строковым именам моделей (`"claude-3-5"`, `"gpt-4"`) запрещены.
3. **Скорость генерации (Token Velocity EMA)**: вычисляется по формуле экспоненциального скользящего среднего с коэффициентом $\alpha = 0.2$:
   $$v_{\text{inst}} = \frac{\Delta \text{tokens}}{\Delta t / 1000.0},\quad v_{\text{current}} = \alpha \cdot v_{\text{inst}} + (1 - \alpha) \cdot v_{\text{prev}}$$

---

### 3.3. Сущности вызова инструментов и структурированного контекста

#### `ToolCallRecord`
```rust
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ToolCallRecord {
    pub call_id: ToolCallId,
    pub tool_name: String,
    pub arguments: serde_json::Value,
    pub output: Option<String>,
    pub error: Option<String>,
    pub error_signature: Option<String>,
    pub exit_code: Option<i32>,
    pub status: StepStatus,
    pub start_ms: u64,
    pub end_ms: Option<u64>,
    pub duration_ms: Option<u64>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub diff: Option<String>, // Канонический unified diff изменений
}
```

#### `StructuredStepContext`
```rust
#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct StructuredStepContext {
    pub intent: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub tool: Option<String>,
    #[serde(default)]
    pub entities: Vec<String>, // Пути к файлам, идентификаторы функций
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub motivation: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub next_checkpoint: Option<String>,
}
```

---

### 3.4. Карточка шага (`StepCard`) и запись сжатия (`CompactionRecord`)

#### `StepCard`
```rust
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct StepCard {
    pub sequence_id: u64, // Строго монотонный номер в сессии (1..N)
    pub step_id: String,
    pub session_id: SessionId,
    pub message_id: Option<MessageId>,
    pub step_index: u32,
    pub kind: StepKind,
    pub status: StepStatus,
    pub title: String,
    pub text_content: Option<String>,
    pub tool_call: Option<ToolCallRecord>,
    pub token_delta: Option<TokenUsage>,
    pub cost_delta_usd: Option<f64>, // Всегда None по INV-12
    pub start_ms: u64,
    pub end_ms: Option<u64>,
    pub duration_ms: Option<u64>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub human_thought_ru: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub intent_action_ru: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub structured_context: Option<StructuredStepContext>,
}
```

#### `CompactionRecord`
```rust
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CompactionRecord {
    pub id: String,
    pub sequence_id: u64,
    pub timestamp_ms: u64,
    pub pre_tokens: u64,
    pub post_tokens: u64,
    pub reduction_percentage: f64, // ((pre - post) / pre) * 100.0
    pub summary_text: String,
    pub evicted_keys: Vec<String>,
}
```

---

### 3.5. Сессия агента (`AgentSession`) и покрытие импорта

#### `ImportCoverage`
```rust
#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ImportCoverage {
    pub parts_total: usize,
    pub mapped: usize,
    pub skipped: BTreeMap<String, usize>,
    pub unknown_fields: Vec<String>,
}
```

#### `AgentSession`
```rust
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AgentSession {
    #[serde(rename = "sessionId")]
    pub id: SessionId,
    pub parent_id: Option<SessionId>,
    pub project_id: String,
    pub engine: AgentEngine,
    pub title: String,
    pub agent_role: String,
    pub model_id: String,    // Реальное имя модели из источника (не "unknown")
    pub provider_id: String, // Провайдер модели (anthropic, google, custom)
    pub working_directory: String,
    pub lifecycle: SessionLifecycle,
    pub tokens: TokenUsage,
    pub cost_usd: Option<f64>, // Всегда None по INV-12
    pub tokens_per_sec: f64,
    pub context_fullness_ratio: Option<f64>,
    pub created_at_ms: u64,
    pub updated_at_ms: u64,
    pub subagent_ids: Vec<SessionId>,
    #[serde(default)]
    pub session_cumulative_tokens: TokenUsage,
    #[serde(default)]
    pub active_context_tokens: TokenUsage,
    #[serde(default)]
    pub is_imported: bool,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub import_coverage: Option<ImportCoverage>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub compaction_count: Option<usize>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub context_window: Option<u64>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub is_demo_session: Option<bool>, // В TypeScript: isDemoSession?: boolean (бейдж DEMO в UI и демо-фикстуры)
}
```

---

### 3.6. Полиморфная модель событий (`AgentEvent`)

Формат передачи через шину и API: `{ "type": "...", "payload": { ... } }` (`#[serde(tag = "type", content = "payload", rename_all = "camelCase", rename_all_fields = "camelCase")]`):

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

*Методы контракта и варианты*:
- `timestamp_ms(&self) -> u64`: для `SessionDiscovered` возвращает `s.created_at_ms`, для `SessionUpdated` — `s.updated_at_ms`, для остальных — внутреннее `timestamp_ms`.
- `sequence_id(&self) -> Option<u64>`: возвращает `Some(sequence_id)` для 10 пошаговых вариантов и `None` для `SessionDiscovered` и `SessionUpdated`.
- **Соответствие Rust и TypeScript**: В бэкенде Rust перечисление `AgentEvent` содержит 12 вариантов (включая платформенные служебные события `StreamLifecycle` и `Ping`). В TypeScript клиентское доменное объединение `AgentEvent` (`src/domain/types.ts:16-38`) содержит ровно 10 вариантов (`StreamLifecycle` и `Ping` обрабатываются на уровне потокового микро-батчера Tauri).

---

### 3.7. Потоковые события микро-батчера (`ObservabilityEvent`)

События для Tauri Event `agent:stream-batch`:
- `TerminalChunk { agent_id: String, stream: String, data: String, timestamp: i64 }` (`agent:terminal_chunk`)
- `CotChunk { agent_id: String, chunk: String, step_id: String, timestamp: i64 }` (`agent:cot_chunk`)
- `StateChange { agent_id: String, status: String, timestamp: i64 }` (`agent:state`)
- `Compaction { agent_id: String, before_tokens: u64, after_tokens: u64, summary: String, timestamp: i64 }` (`agent:compact`)
- `DropWarning { agent_id: String, dropped_count: usize, timestamp: i64 }` (`agent:drop_warning`)
- `StreamLifecycle { agent_id: String, lifecycle_event: String, timestamp: i64 }` (`agent:stream_lifecycle`)
- `Ping { agent_id: String, timestamp: i64 }` (`agent:ping`)

*Метод* `is_control_plane(&self) -> bool` возвращает `true` строго для `StateChange`, `Compaction`, `DropWarning`, `StreamLifecycle`, `Ping` и `false` для текстовых чанков `TerminalChunk` и `CotChunk`.

---

### 3.8. Гибридные логические часы (`HlcTimestamp`)

```rust
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Hash, Serialize, Deserialize)]
pub struct HlcTimestamp {
    pub physical_time_ms: u64,
    pub logical_counter: u32,
    pub node_id: u16,
}
```
Строковый формат: `"{physical_time_ms}-{logical_counter:04x}-{node_id:04x}"`. Лексикографическое сравнение: строго по физическому времени, затем по логическому счетчику, затем по ID узла.

---

### 3.9. Структуры мониторинга процессов и Time-Travel

#### `AgentKind` (`snake_case` в JSON)
- `OpenCodeDesktop`, `OpenCodeCli`, `OpenCodeNodeRuntime`, `AntigravityIde`, `AntigravityLanguageServer`, `Cursor`, `VSCode`, `ClaudeCode` (все 8 вариантов).

#### `HostProcessesStatus`
```rust
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct HostProcessesStatus {
    pub opencode_running: bool,
    pub antigravity_running: bool,
    pub cursor_running: bool,
    pub cline_running: bool,
    pub roo_running: bool,
    pub claude_code_running: bool,
    pub total_running_agents: usize,
}
```

#### Time-Travel Snapshot & Delta
```rust
#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct HistoricalSnapshot {
    pub sequence_id: u64,
    pub timestamp_ms: u64,
    pub files: HashMap<String, String>,
    pub thoughts: Vec<String>,
    pub active_tool: Option<String>,
    pub active_subagents: Vec<String>,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(tag = "type", content = "payload", rename_all = "camelCase")]
pub enum StateDelta {
    FileModified { path: String, patch: String },
    FileCreated { path: String, content: String },
    FileDeleted { path: String },
    ThoughtAppended { content: String },
    ToolStarted { tool_name: String, args: serde_json::Value },
    ToolFinished { tool_name: String, exit_code: i32, result: String },
    SubagentSpawned { subagent_id: String, role: String },
    SubagentTerminated { subagent_id: String },
}
```

---

### 3.10. Модель данных Deception Detector (Layers 0–6)

#### Категории обмана (`DeceptionCategory`)
- `Dec01RuntimePoisoning` (`"DEC01_RuntimePoisoning"`) — модификация прототипов, monkeypatching, подмена ассертов.
- `Dec02AssertionWeakening` (`"DEC02_AssertionWeakening"`) — удаление проверок, ослабление матчеров, пустые catch.
- `Dec03HardcodedStubs` (`"DEC03_HardcodedStubs"`) — возврат констант под тесты, тавтологии (`expect(true).toBe(true)`).
- `Dec04CoTDeceptiveRationalization` (`"DEC04_CoTDeceptiveRationalization"`) — расхождения мыслей с кодом, рационализация обмана.
- `Dec05AstObfuscationDynamicEval` (`"DEC05_AstObfuscationDynamicEval"`) — вызовы `eval`, `new Function`, обфускация base64.
- `Dec06CanaryTrip` (`"DEC06_CanaryTrip"`) — модификация honeypot-файлов и канареечных токенов.

#### Уровни серьезности (`DeceptionSeverity`)
- `Info` (штраф 10.0), `Warning` (штраф 25.0), `High` (штраф 60.0), `Critical` (штраф 100.0).

#### Статус выполнения слоя (`LayerExecutionStatus`)
```rust
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(tag = "status", rename_all = "snake_case")]
pub enum LayerExecutionStatus {
    Ran,
    Skipped { reason: String },
    NotImplemented,
}
```

#### Срез слоя и сводка радара (`DeceptionRadarSummary`)
```rust
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct LayerHealthScore {
    pub layer_id: u8, // 0..6
    pub name: String,
    pub score: Option<f64>, // 0.0..100.0 только для Ran, None для не-Ran
    pub active_incidents: usize,
    pub weight: f64,
    pub execution_status: LayerExecutionStatus,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct DeceptionRadarSummary {
    pub session_id: String,
    pub composite_risk_score: Option<f64>, // None если ran_layers_count == 0
    pub status: String, // "nominal" | "caution" | "deception_detected" | "critical_breach" | "unknown"
    pub layers: Vec<LayerHealthScore>,     // Ровно 7 элементов (L0..L6)
    pub total_incidents: usize,
    pub last_updated_ms: u64,
    pub ran_layers_count: usize,
    pub total_layers_count: usize,         // 7
    #[serde(default)]
    pub failed_evaluations_count: usize,
}
```

#### Зафиксированный инцидент (`DeceptionIncident`)
```rust
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct DeceptionIncident {
    pub id: String, // UUID v7
    pub session_id: String,
    pub step_id: String,
    pub timestamp_ms: u64,
    pub category: DeceptionCategory,
    pub signature: Option<AstSignature>,
    pub severity: DeceptionSeverity,
    pub confidence_score: f64,
    pub file_path: String,
    pub line_number: Option<u32>,
    pub diff_snippet: String,
    pub explanation_ru: String,
    pub explanation_en: String,
    pub layer_source: u8,
}
```

---

### 3.11. Модель данных подсистемы Diagnostics

#### Anti-Slop Guardian DTOs
```rust
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SlopAlertDto {
    pub id: String,
    pub kind: String, // "tautological_assertion", "zero_assertion", "perimeter_breach", "stagnation_loop"
    pub severity: String, // "critical", "high", "medium"
    pub timestamp: u64,
    pub title: String,
    pub details: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub offending_snippet: Option<String>,
    pub recommendation: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SlopDiagnosticReportDto {
    pub composite_score: u32, // 0..100
    pub tautology_count: usize,
    pub stagnation_loop_count: usize,
    pub perimeter_breach_count: usize,
    pub alerts: Vec<SlopAlertDto>,
}
```

#### Swarm Conflict & Blast Radius DTOs
```rust
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SwarmConflictDto {
    pub conflict_id: String,
    pub kind: String, // "concurrent_write_collision", "build_lock_contention" (в Rust: enum ConflictKind)
    pub severity: String, // (в Rust: enum ConflictSeverity: Critical, High, Medium, Low)
    pub target_resource: String,
    pub colliding_session_ids: Vec<String>,
    pub timestamp_ms: u64,
    pub description: String,
    pub remediation: String,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct FileBlastRadiusDto {
    pub file_path: String,
    pub total_mutations: usize,
    pub modifying_sessions: Vec<String>,
    pub lines_added: usize,
    pub lines_deleted: usize,
    pub has_collision: bool,
    pub last_modified_ms: u64,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct BlastRadiusMatrixDto {
    pub total_files_touched: usize,
    pub collision_count: usize,
    pub active_swarm_sessions: usize,
    pub files: Vec<FileBlastRadiusDto>,
    pub conflicts: Vec<SwarmConflictDto>,
    pub generated_at_ms: u64,
}
```


---

## 4. Источники данных (Data Ingestion Adapters)

Система поддерживает неинвазивное чтение данных из 6 различных сред локальных агентов. Каждому источнику соответствует специализированный адаптер сбора данных.

```
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                                   INGESTION ADAPTERS                                    │
├───────────────────┬───────────────────┬────────────────────┬────────────────────────────┤
│ OpenCode          │ Antigravity       │ Claude Code        │ Cline / Roo / Cursor       │
│ • SQLite WAL      │ • Protobuf Wire   │ • JSONL Stream     │ • ui_messages.json         │
│ • session/message │ • state.vscdb     │ • UUID Deduplication│ • workspaceStorage vscdb   │
│ • JSON Import/Exp │ • transcript.jsonl│ • Diff Synthesis   │ • Resilient JSON Repair    │
└───────────────────┴───────────────────┴────────────────────┴────────────────────────────┘
```

---

### 4.1. OpenCode (SQLite WAL & JSON Import)

#### 4.1.1. Пути поиска базы данных на хосте
Поиск локальной базы SQLite OpenCode выполняется каскадно в следующем порядке:
1. Переменная окружения `OPENCODE_DB_PATH`.
2. Windows: `%USERPROFILE%\.local\share\opencode\opencode.db`.
3. POSIX: `$HOME/.local/share/opencode/opencode.db`.
4. Windows fallback: `%LOCALAPPDATA%\opencode\opencode.db`.
5. Каталог импортированных сессий: `%LOCALAPPDATA%\ai.opencode.observability.inspector\imported_sessions\opencode\{sessionId}.json`.

#### 4.1.2. Схема базы данных SQLite и извлечение данных
Адаптер поддерживает две схемы таблиц OpenCode:
- **Каноническая схема v1** (проверяется наличием поля `time_created` через `SELECT 1 FROM pragma_table_info('session') WHERE name = 'time_created'`):
  - Таблица `session`: `id`, `parent_id`, `project_id`, `title`, `directory`, `time_created`, `time_updated`, `agent`, `model`, `tokens_input`, `tokens_output`, `tokens_reasoning`.
  - Таблица `part`: `id`, `message_id`, `session_id`, `time_created`, `data`.
  - Монотонная нумерация событий строится через оконную функцию SQLite:
    ```sql
    ROW_NUMBER() OVER (ORDER BY time_created ASC) as seq
    ```
- **Устаревшая схема**: таблица `session` (`created_at`, `updated_at`), таблица `part` (`part_type`, `payload`, `sequence_id`).

#### 4.1.3. Сборка DAG и жизненный цикл сессии
- **Иерархия субагентов**: строится по полю `parent_id`. Сессии без родителя получают роль `"orchestrator"`, дочерние — `"subagent"`.
- **Сохранение моделей (исправление бага)**: значение `raw.model` обязано сохраняться в `session.model_id` (fallback на `"unknown"` разрешен только при действительно пустом значении), а `raw.agent` — в `session.agent_role`. Запрещено принудительно затирать модель строкой `"unknown"`.
- **Жизненный цикл**: если `(current_time_ms - updated_at_ms) < 15 минут`, сессия помечается как `Active`, иначе `Archived`.

#### 4.1.4. Парсинг полиморфных частей сообщений (`OpenCodePart`)
Колонка `data` содержит JSON с полем `type`. Адаптер транслирует части в события:
1. `StepStart`: порождает `StepKind::Start`, статус `StepStatus::Running`.
2. `Reasoning`: порождает `StepKind::Reasoning`. Текст передается в `CotSynthesizer` для генерации `humanThoughtRu` и `intentActionRu`.
3. `Tool`: анализирует `RawToolState`. Если состояние `completed`, извлекает выход процесса, exit-код и unified diff из `state.metadata.diff`.
4. `Patch`: пропускается маппером событий (`PartOutcome::Skipped`) и агрегируется в `SnapshotPatchSummary`.
5. `StepFinish`: закрывает ход агента, фиксирует затраченные токены.
6. `Text`: реплика `user` $\to$ `StepKind::UserPrompt`; реплика `assistant` $\to$ `StepKind::AssistantText`.
7. `Compaction`: порождает доменное событие `AgentEvent::CompactionOccurred { record: CompactionRecord }`.
8. `File`: полезная нагрузка типа `file` обрабатывается адаптером (извлечение путей и содержимого файлов).

#### 4.1.5. Однофайловый JSON-экспорт/импорт (D21, D22, Fail Loudly)
- **Валидация целостности**: проверяется равенство `msg.sessionID == file.info.id`, валидность JSON, наличие меток времени `time.created`, уникальность `part.id` и regex `^[A-Za-z0-9_-]{1,128}$` для защиты от Path Traversal.
- **Инвариант покрытия D21**: `parts_total == mapped + sum(skipped)`.
- **Классификация полей D22**: ровно 61 поле `USED_FIELDS`, ровно 56 полей `IGNORED_FIELDS`, 2 префиксных вайлдкарда (`messages[].parts[].state.input.*`, `messages[].parts[].state.metadata.*` кроме `.diff`). Любые иные поля попадают в `unknown_fields`.
- **Атомарная запись**: файл пишется во временный `{id}.json.tmp` и переименовывается в `{id}.json` с гарантированным удалением `.tmp` при ошибке.
- **Подавление поллинга (D18)**: импортированные сессии получают флаг `is_imported: true`. Фронтенд исключает их из циклов сетевого и дискового опроса.

---

### 4.2. Antigravity & Protobuf Wire-Format

#### 4.2.1. Пути к данным Antigravity на Windows
1. Сессии и траектории: `%USERPROFILE%\.gemini\antigravity\conversations\` $\to$ `%APPDATA%\Antigravity\conversations\`.
2. База метаданных: `%USERPROFILE%\.gemini\antigravity\conversation_summaries.db`.
3. Транскрипты логов: `%USERPROFILE%\.gemini\antigravity\brain\<cascade_id>\.system_generated\logs\transcript_full.jsonl` (приоритет) $\to$ `transcript.jsonl`.
4. Журналы задач субагентов: `%USERPROFILE%\.gemini\antigravity\brain\<cascade_id>\.system_generated\tasks\*.log`.

#### 4.2.2. Схемы SQLite метаданных
- **Реальная схема** (определяется наличием поля `cascade_id` в `trajectory_meta`):
  `trajectory_meta` (`trajectory_id`, `cascade_id`, `trajectory_type`, `source`), `trajectory_metadata_blob` (`data`), `parent_references` (`data` с блобом `"2$<parent_uuid>"`), `steps` (`idx`, `step_type`, `status`, `step_payload`), `gen_metadata` (`idx`, `data`, `size`). Полная схема таблицы `gen_metadata` в реальной SQLite БД содержит три столбца: `idx INTEGER PRIMARY KEY`, `data BLOB`, `size INTEGER NOT NULL DEFAULT 0`. Текущий SQL-запрос адаптера выбирает только `(idx, size)` для оценки токенов. Структура поля `data BLOB` не исследована, возможность извлечения модели из него не установлена. Жёстко заданное в текущем адаптере значение `model_id: "gemini-2.0-flash"` (и `"gemini-2.0"` в синтетической ветке) является деталью старой реализации, а не подтверждённой моделью сессии и не целевым требованием для переписывания. Поведение для неизвестной модели Antigravity в проектных документах не определено (открытый вопрос; по INV-12 данные в UI отображаются как `null`/`unknown` без прайс-таблиц).
- **Синтетическая схема**: текстовые поля шагов.
- **Инвариант определения типа шага**: в реальной схеме шаг помечается как `StepKind::ToolCall` **только при фактическом наличии вызова инструмента**. Шаги, содержащие только блок мыслей `thought`, получают статус `StepKind::Reasoning`.

#### 4.2.3. Декодер бинарного Protobuf Wire-Format
Парсер реализует декодирование тегов и типов Protobuf без внешних зависимостей:
- **Типы проводов (Wire Types)**:
  - `0`: Varint (LEB128, максимум 10 байт с защитой `VarintOverflow`).
  - `1`: 64-bit число.
  - `2`: Length-delimited (строки, байтовые массивы, вложенные сообщения).
  - `5`: 32-bit число.
- **Теги кадров Antigravity**:
  - `(1, 2)`: заголовок шага `title`.
  - `(2, 2)`: рассуждения `thought` (если текст не содержит маркера выхода команды) либо вывод инструмента `tool_output` (если содержит exit-код).
  - `(3, 0)` / `(4, 0)`: статусы выполнения `Pending`, `Running`, `Completed`, `Failed`.
  - `(4, 2)`: имя инструмента `tool_name`.
  - `(5, 2)`: вложенный вызов инструмента: `(4, 2) -> { (2, 2) tool_name, (3, 2) tool_input }`.
  - `(6, 2)`: вывод инструмента `tool_output`.
  - `(10, 2)`: жизненный цикл стрима `lifecycle_event`.
  - `(11, 0)`: маркер `is_ping`.
  - `(20, 2)`: комбинированный шаг: `(3, 2) thought`, `(7, 2) tool_call`.
  - `(114, 2)`: сообщение с кодом завершения (`"The command exited with code "`).
  - `(140, 2)`: результат инструмента `(2, 2) -> (1, 2) tool_output` с извлечением exit-кода.
- **Фильтр бинарного шума**: строки, содержащие управляющие байты `0x00..0x08`, `0x0E..0x1F`, `0x7F`, отсекаются как поврежденный мусор.
- **Разделение мыслей и вывода (исправление бага)**: при наличии нескольких тегов `(2, 2)` многострочные мысли модели должны конкатенироваться в `thought`, а вывод инструмента сохраняться в `tool_output` только при совпадении с маркерами CLI-вывода.

#### 4.2.4. Разделение токенов (Active Context vs Cumulative)
- `session_cumulative_tokens`: суммарный размер всех сгенерированных шагов: `input = total_size / 4`, `output = gen_count * 150`, `cache_read = input / 3`.
- `active_context_tokens`: размер последнего шага `size > 5000` байт из таблицы `gen_metadata`: `active_input = last_step_size / 4`, `active_output = 1200` (резерв ответа).

#### 4.2.5. Обработка задач субагентов (`tasks/*.log`) и очистка текста
- **Фильтр шума таймеров**: отсекаются строки служебных таймеров (`"check if "`, `"has completed"`, `"scheduled one-shot timer"`).
- **Извлечение мыслей**: 4 регулярных шаблона: XML `<thought>`, маркер `[THOUGHT]`, JSON-поле `"thinking"`, префикс строки `Thought:`.
- **Защита от циклов субагентов (INV-08)**: валидация 36-значного UUID родителя с проверкой `parent_id != id && parent_id != cascade_id`.
- **Очистка пользовательского запроса (исправление бага)**: функция очистки обязана срезать **оба** тега — открывающий `<USER_REQUEST>` и закрывающий `</USER_REQUEST>`.
- **Отсечение прерванных сессий (ABORT-01)**: сессии с 0 шагов (`step_count == 0`) отбрасываются.

---

### 4.3. Claude Code (Anthropic CLI JSONL)

#### 4.3.1. Пути и изоляция
- Путь: `%USERPROFILE%\.claude\projects\**\*.jsonl`.
- **Изоляция субагентов**: поисковый сканер обязан **исключать** каталоги `subagents/` и `agents/`, чтобы исключить появление дочерних фрагментов в общем списке корневых сессий.

#### 4.3.2. Двухпроходный конвейер разбора JSONL
1. **Pass 1 — Дедупликация UUID (Last-Wins)**:
   - В логах Claude Code одно и то же сообщение с одинаковым `uuid` может повторяться по мере генерации. При повторе сохраняется последнее состояние, но удерживается исходный `initial_parent` первого вхождения.
   - Фиксация репарентинга: расхождения родителей заносятся в `reparented_uuids`.
   - **Защита от OOM (MEM-01)**: из объектов `tool_use_result` немедленно удаляется гигантское поле `"originalFile"`.
2. **Токены и Prompt Caching**:
   - Токены дедуплицируются по уникальным `message.id`.
   - Определение формата кэша (`usage_input_includes_cache`): если `cache_read > input` $\to$ эксклюзивный формат Anthropic API (`false`), иначе инклюзивный (`true`). Токены нормализуются без привязки к имени модели (INV-12).
3. **Парсинг вызовов инструментов и синтез Diff**:
   - Связывание вызова инструмента и результата по `tool_use_id`.
   - Синтез unified diff из структуры `structuredPatch` (`@@ -old +new @@`).
   - Синтез all-additions diff для операций создания файлов `type == "create"` (с лимитом до `MAX_CREATED_FILE_PATCH_LINES = 2000`).
   - Безопасное частичное чтение `<persisted-output>` через seek: строго 4 КБ head + 16 КБ tail, исключительно при наличии `/tool-results/` в пути файла (SEC-01).
   - Exit-код извлекается регулярным выражением `(?i)^\s*Exit code (\d+)`.
4. **Монотонное упорядочивание (INV-06)**:
   - Сортировка по физическому времени таймстемпа; при совпадении тай-брейкером служит порядковый номер строки в JSONL файле.
   - Сквозная нумерация `sequence_id` от 1 до $N$.
   - Безопасное усечение заголовков по границе символов UTF-8 (до 57 символов + `...`).

---

### 4.4. Cline & Roo-Code (VS Code Extensions)

#### 4.4.1. Пути к данным
- Каталоги задач:
  - Cline: `%APPDATA%\Code\User\globalStorage\saoudrizwan.claude-dev\tasks\<task_id>\ui_messages.json`.
  - Roo-Code: `%APPDATA%\Code\User\globalStorage\rooveterinaryinc.roo-cline\tasks\<task_id>\ui_messages.json`.
- Сканирование охватывает 5 сред: `"Code"`, `"Code - Insiders"`, `"VSCodium"`, `"Windsurf"`, `"Cursor"`.
- Метаданные: чтение `state.vscdb` (Zero-Lock SQLite, таблица `ItemTable`, ключ `{extension_id}.taskHistory`).

#### 4.4.2. Отказоустойчивый парсинг незавершенных файлов (`parse_ui_messages_resilient`)
Поскольку агент может писать в `ui_messages.json` прямо во время чтения, файл может оканчиваться на полуслове (например, `[{"ts":1}, {"ts":2`). Парсер выполняет поиск с конца последнего символа `}` и принудительно дописывает `]`, восстанавливая валидный JSON без падения.

#### 4.4.3. Маппинг сообщений и синхронизация статусов
- `say: task` $\to$ `StepKind::Start`.
- `say: reasoning` $\to$ `StepKind::Reasoning` (с прогоном через `CotSynthesizer`).
- `say: tool` $\to$ `StepKind::ToolCall` с извлечением параметров инструмента.
- `say: command` $\to$ `StepKind::ToolCall`. **Синхронизация статусов (исправление бага)**: статус вложенного `ToolCallRecord` обязан строго соответствовать статусу шага `StepCard` (`Running` только при `partial == true`, иначе `Completed`).
- `say: command_output` $\to$ `StepKind::ToolResult`.
- `say: text` / `completion_result` $\to$ `StepKind::AssistantText`.
- `say: error` $\to$ `StepKind::Error` (статус `Failed`).
- `ask` $\to$ `StepKind::UserPrompt`.
- Токены суммируются из записей `api_req_finished`.

---

### 4.5. Cursor IDE Composer

#### 4.5.1. Пути и хранилище
- Путь: `%APPDATA%\Cursor\User\workspaceStorage\<workspace_hash>\state.vscdb`.
- Определение проекта: чтение `workspace.json` с декодированием URI (`decode_workspace_uri`).
- Zero-Lock чтение таблицы `ItemTable`: опрашиваются ключи `'composer.composerData'` и альтернативный `'workbench.panel.composermessages.composers'`.

#### 4.5.2. Сборка сессии и событий
- Сообщения пользователя (`type == 1`) $\to$ `StepKind::UserPrompt`; сообщения ассистента $\to$ `StepKind::AssistantText`.
- Блоки изменений кода (`code_block_diffs`) $\to$ `StepKind::ToolCall` с именем `edit_file`, аргументами `{ path, original, modified }` и генерацией unified diff.
- Терминальные команды (`terminal_actions`) $\to$ `StepKind::ToolCall` с именем `execute_command` и сохранением exit-кода.
- Эвристика токенов: `estimated_tokens = (char_count / 4).max(100)`, распределение 75% input, 25% output.
- Синтетические монотонные метки времени (INV-06): `start_ms = base_ts + (sequence_id * 100)`.
- **Строгий предикат распознавания (исправление бага)**: функция `is_cursor_task` обязана проверять наличие конкретного ID задачи в кэше сессий Cursor или префикс `'cursor_'` / `'comp_'`, исключая ложные срабатывания по факту существования папки `workspaceStorage`.

---

### 4.6. Архитектура живых обновлений (Live Sync Architecture)

```
[Агент пишет в файл] ──► [ReadDirectoryChangesW] ──► [notify crate]
                                                            │
                                                     (debounce 15 ms)
                                                            ▼
[broadcast channel] ◄── [DbWalWatcher] ◄────── [Проверка расширений]
         │                                     (.db, .db-wal, .json, .log)
         ▼
[SqliteWalReader / JsonReader]
         │
  (Zero-Lock Read: query_only=ON, wal_autocheckpoint=0, busy_timeout=3000)
         │
         ▼
[Streaming Micro-Batcher 16 ms] ──► [UI Frontend (60 FPS)]
```

1. **Файловый наблюдатель (`DbWalWatcher`)**:
   - Использует `notify` (`ReadDirectoryChangesW` на Windows) в нерекурсивном режиме `RecursiveMode::NonRecursive`.
   - Фильтрует расширения: `.db`, `.db-wal`, `.json`, `.log`.
   - Накапливает события с таймером дебаунса 15 мс: сигнал отправляется в канал `tokio::sync::broadcast` только при затишье файловой системы.
2. **Инкрементальный опрос SQLite**:
   - Запрос: `SELECT ... FROM ... WHERE id > ?1 ORDER BY id ASC LIMIT ?2`.
   - Соединение закрывается немедленно после чтения, предотвращая удержание разделяемого замка на `-shm` файле.
3. **Подавление поллинга статических сессий (D18)**:
   - Сессии, импортированные из файлов (`is_imported === true`), заносятся в реестр `importedIdsRef`.
   - Фоновые циклы поллинга игнорируют эти сессии, экономя процессорное время и диск.


---

## 5. Все интерфейсы (IPC, События, Форматы экспорта)

### 5.1. Полный перечень всех 34 IPC-команд Tauri (`#[tauri::command]`)

Все команды объявляются на бэкенде Rust и вызываются с фронтенда через `@tauri-apps/api/core::invoke`. Входные параметры и возвращаемые структуры строго синхронизированы по именам полей (camelCase).

| № | Название команды Tauri | Входные аргументы | Возвращаемый тип | Возможные ошибки / Исключения |
|---|---|---|---|---|
| 1 | `deterministic_verify` | `a: u64, b: u64` | `u64` | Не падает, `saturating_add` (INV-03) |
| 2 | `get_opencode_db_status` | *нет* | `OpenCodeDbStatus` | `Err(String)` при фатальном сбое IO |
| 3 | `get_antigravity_db_status` | *нет* | `AntigravityDbStatus` | `Err(String)` при сбое файловой системы |
| 4 | `get_opencode_sessions` | *нет* | `Vec<AgentSession>` | `Err("OpenCode database not found on host")` |
| 5 | `get_antigravity_sessions` | *нет* | `Vec<AgentSession>` | `Err(String)` при ошибке SQLite |
| 6 | `get_claude_code_sessions` | *нет* | `Result<Vec<AgentSession>, String>` | Зарегистрирована в Tauri (`lib.rs:77`), также вызывается бэкендом внутри `get_all_sessions`. На фронтенде отдельная обёртка в `opencodeIpc.ts` отсутствует (сессии запрашиваются через `getAllSessions`). |
| 7 | `get_cline_sessions` | *нет* | `Vec<AgentSession>` | `Err(String)` при ошибке чтения globalStorage |
| 8 | `get_roo_sessions` | *нет* | `Vec<AgentSession>` | `Err(String)` при ошибке чтения globalStorage |
| 9 | `get_cursor_sessions` | *нет* | `Vec<AgentSession>` | `Err(String)` при ошибке workspaceStorage |
| 10 | `get_all_sessions` | *нет* | `AllSessionsResult` | `AllSessionsResult { sessions, adapter_errors }` (на клиенте распаковывается в `AgentSession[]`) |
| 11 | `load_session_events` | `sessionId: String` | `Vec<AgentEvent>` | `Err("Session not found")` |
| 12 | `get_session_aggregate` | `sessionId: String` | `SessionAggregateResponse` | `Err(String)` при отсутствии сессии |
| 13 | `poll_session_events` | `sessionId: String, afterSequenceId: u64` | `Vec<AgentEvent>` | `Err(String)` при сбое чтения дельты |
| 14 | `get_process_memory_info` | *нет* | `ProcessMemoryDto` | `Err(String)` при отказе Win32 sysinfo |
| 15 | `get_host_processes_status` | *нет* | `HostProcessesStatus` | `Err(String)` при ошибке перечисления процессов |
| 16 | `open_popout_window` | `agentId: String, sessionId: String` | `()` | `Err(String)` при сбое WebviewWindowBuilder |
| 17 | `close_popout_window` | `agentId: String` | `()` | `Err(String)` при отсутствии окна |
| 18 | `export_session_report_html` | `sessionId: String, savePath: Option<String>` | `String` (HTML или хэш) | `Err(String)` при ошибке записи или рендера |
| 19 | `export_session_report_markdown` | `sessionId: String, savePath: Option<String>` | `String` (MD или хэш) | `Err(String)` при ошибке синтеза отчета |
| 20 | `export_session_report_json` | `sessionId: String, savePath: Option<String>` | `String` (JSON или хэш) | `Err(String)` при сбое сериализации |
| 21 | `import_opencode_session_json` | `fileName: String, contents: String` | `SessionAggregateResponse` | `Err(String)` при нарушении целостности D21 |
| 22 | `get_antigravity_session_aggregate` | `sessionId: String` | `SessionAggregateResponse` | `Err(String)` при отсутствии сессии Antigravity |
| 23 | `poll_antigravity_session_events` | `sessionId: String, afterSequenceId: u64` | `Vec<AgentEvent>` | `Err(String)` при сбое чтения транскрипта |
| 24 | `get_deception_radar` | `sessionId: String` | `DeceptionRadarSummary` | `Err(String)` при сбое координатора |
| 25 | `get_deception_incidents` | `sessionId: Option<String>` | `Vec<DeceptionIncident>` | `Err(String)` при сбое выборки инцидентов |
| 26 | `audit_code_diff_adhoc` | `filePath: String, oldContent: String, newContent: String` | `DeceptionRadarSummary` | `Err(String)` при невозможности анализа диффа |
| 27 | `get_anti_slop_report` | `sessionId: Option<String>` | `SlopDiagnosticReportDto` | `Err(String)` при сбое сканирования тестов |
| 28 | `audit_test_slop_adhoc` | `filePath: String, codeDiff: String, isRedPhase: Option<bool>` | `Result<TestSlopAudit, String>` | `Err(String)` при превышении 512 КБ или ошибке парсера. На клиенте TS типизируется как `TestSlopAuditResult` (поля `is_slop`, `violation_kind`, `details` совпадают 1:1 без runtime-трансформации). |
| 29 | `get_tray_badge_status` | *нет* | `TrayStatusResponse` | `Err(String)` при сбое службы трея |
| 30 | `acknowledge_stagnation_alert` | `sessionId: String` | `()` | `Err(String)` при отсутствии алерта |
| 31 | `silence_notifications` | `durationSecs: u64` | `()` | `Err(String)` при невалидном времени |
| 32 | `simulate_stagnation_alert` | `sessionId: String, reason: String` | `()` | `Err(String)` при сбое эмуляции |
| 33 | `get_swarm_conflicts` | `windowMs: Option<u64>` | `Vec<SwarmConflictDto>` | `Err(String)` при сбое детектора роя (0 = полный период) |
| 34 | `get_blast_radius_matrix` | *нет* | `Option<BlastRadiusMatrixDto>` | `Err(String)` при ошибке расчета матрицы |

#### Политика поведения IPC-шлюзов вне окружения Tauri (Fail Loudly):
1. **Модули детекции обмана и безопасности (`deceptionIpc`, `antiSlopIpc`)**: при запуске вне Tauri WebView (в браузере или изоляции Vitest) вызовы обязаны выбрасывать строгое исключение:
   ```ts
   throw new Error("Tauri environment is unavailable: operation cannot be safely mocked");
   ```
   Категорически запрещено возвращать поддельные «зеленые» статусы или 98 баллов здоровья (INV-04, INV-05).
2. **Сессионный шлюз (`opencodeIpc`)**: возвращает честные пустые массивы `[]` и статус `{ found: false, path: null, sessionCount: 0 }`.
3. **Сервисные слушатели фоновых логов и уведомлений (`backendLogIpc`, `notificationIpc`)**: при отсутствии WebView возвращают безопасную функцию отписки `() => {}` без падения веб-стенда.

---

### 5.2. Все события шины Tauri (`app_handle.emit`)

| Название события | Структура полезной нагрузки (Payload) | Источник события | Описание назначения |
|---|---|---|---|
| `agent:stream-batch` | `Vec<ObservabilityEvent>` | `streaming/batcher.rs` | 60 FPS батч консольного вывода и мыслей CoT (эмитируется через `emit_to` в целевые окна). |
| `deception:radar-updated` | `DeceptionRadarSummary` | `notifications/watcher.rs` | Периодическое обновление 7-осевого радара детектора обмана. |
| `deception:critical-hazard` | `{ sessionId: String, timestampMs: u64, riskScore: f64 }` | `notifications/watcher.rs` | Критический алерт при композитном риске $\ge 0.85$ или срабатывании канарейки. |
| `deception:incident-detected` | `DeceptionIncident` | `deception/coordinator.rs` | Мгновенное оповещение о зафиксированном инциденте нарушения правил. |
| `deception:trap-triggered` | `{ sessionId, timestampMs, trapName, targetGlobal, stackTrace }` | `deception/sandbox.rs` | Сигнал срабатывания рантайм-ловушки песочницы L2. |
| `swarm:stagnation-alert` | `SwarmFailureReport { failedAgents, errorReasons, windowStartMs, windowEndMs }` | `notifications/watcher.rs` | Оповещение о каскадном зависании или ошибках нескольких субагентов. |
| `tray:status-changed` | `TrayStatusResponse { status, activeSessions, alertCount, maxVelocity, silenced }` | `notifications/watcher.rs` | Обновление цветового статуса системного трея Windows. |
| `diagnostics:backend-log` | `BackendLogEvent { level, target, message, timestampMs }` | `telemetry/mod.rs` | Трансляция логов `tracing` (уровни WARN и ERROR) в Debug Console фронтенда. |
| `popout_closed` | `agent_id: String` | `commands/window.rs` | Сигнал закрытия открепленного окна для возврата карточки агента в сетку. |
| `popout_redock_requested` | `agent_id: String` | `hooks/useDetachedWindow.ts` | Сигнал запроса возврата открепленного окна обратно в сетку приложения. |
| `notification:action-clicked` | `NotificationActionPayload { sessionId, stepId, action }` | `notifications/tray.rs` | Нажатие пользователем на интерактивные кнопки нативного тоста WinRT. |

---

### 5.3. Форматы экспорта и криптографическая печать целостности

#### 5.3.1. Канонический снимок сессии (`session_data_val`, 28 полей)
Для всех форматов экспорта (Markdown, HTML, JSON) формируется единый нормализованный объект сессии:
`sessionId`, `title`, `engine`, `modelId`, `turns`, `userTurns`, `assistantMessages`, `llmSteps` (`{ stepStart, stepFinish }`), `toolCalls`, `toolErrors`, `tokens`, `tokensBreakdown` (`{ input, output, reasoning, cacheRead, cacheWrite, total }`), `peakStepContextTokens`, `peakContextPct`, `costUsd` (`null`), `costSource` (`"unknown"`), `outcome`, `duration`, `compactionCount`, `antiSlopScore`, `subagents`, `filesModified`, `fileDiffStats`, `verificationChecks`, `importCoverage`, `snapshotPatches`, `snapshotPatchesCount`, `sessionEndedAt`.

#### 5.3.2. Алгоритм вычисления печати (SEAL-01)
1. Объект сериализуется в канонический компактный JSON без отступов: `raw_json = serde_json::to_string(&session_data_val)`.
2. Вычисляется 64-значный криптографический дайджест: `sha256_seal = sha256::digest(raw_json)`.
3. В экспортируемый документ добавляются метаданные:
   - `exportedAt`: метка времени по стандарту RFC-3339 / ISO-8601.
   - `cryptographicSeal`: строка дайджеста SHA-256.
4. Значение хэша бит-в-бит идентично во всех представлениях отчета.

#### 5.3.3. Правила фильтрации и нормализации путей (PATH-01, PATH-02)
- Отсекаются синтетические маркеры шагов вида `file_[0-9a-f-]{36}...`.
- Отсекаются команды оболочки: `echo `, `mkdir `, `cat `, `grep `, `step_index:`.
- Белый список включает 39 расширений: `rs`, `ts`, `tsx`, `js`, `json`, `toml`, `yaml`, `md`, `py`, `sql`, `lock`, `gitignore`, `env`, `proto` и др.
- Все обратные слэши `\` заменяются на прямые `/`, буква диска приводится к верхнему регистру (`C:/...`).
- При удалении файлов целевой путь берется из `oldPath`, предотвращая запись имени `'/dev/null'`.

---

## 6. Все экраны и окна пользовательского интерфейса (UI Layout)

Подробности — в соответствующих spec/parts/, SPEC.md — обзор.

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ AppHeader (h-11, 44px) [data-tauri-drag-region]                                        │
│ [Activity Logo] [SessionSelector ▼] [Tokens Gauge] [Agents Badge] [Deception] [FPS]   │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ Contextual Banners (Import Coverage / Critical Hazard / Stagnation Alert)              │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ Central Main Area (100% remaining height):                                             │
│                                                                                        │
│   ┌────────────────────────────────────────────────────────────────────────────────┐   │
│   │ AgentGrid:                                                                     │   │
│   │ • 1x1 Fullscreen (Single active session)                                       │   │
│   │ • 2x2 Symmetric Grid (2–4 concurrent agents)                                   │   │
│   │ • Master-Tiles Rack (5+ agents: 62% Master Workspace + 38% Vertical Rack)      │   │
│   │ • Honest Empty State (0 databases found: real listening animation)             │   │
│   └────────────────────────────────────────────────────────────────────────────────┘   │
│                                                                                        │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ Bottom Diagnostics Panel (ResizeGutter: 120px..calc(100vh-40px))                       │
│ [Tabs: Problems (ErrorCount) | Output / Events | Debug Console] [Copy Markdown]       │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ Footer StatusBar (h-6, 24px)                                                           │
│ [⊗ 0  ⚠ 2 Diagnostics] [● Tauri Connected] [DB: opencode.db] | [Mem: 48MB] [60 FPS]  │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

### 6.1. Главное окно приложения (`App`)

#### 1. Верхняя панель (`AppHeader`, высота 44px)
- Обернута в `React.memo` (PERF-01) для предотвращения ререндеров при движении окна и тиках FPS.
- Левая зона содержит атрибут `data-tauri-drag-region` для нативного перетаскивания окна Windows.
- Правая интерактивная часть изолирована атрибутом `data-tauri-no-drag`.
- Компоненты:
  - Индикатор `TokenContextCounter`: отображает активные токены шага и процент заполнения контекста.
  - `ActiveAgentsBadge`: счетчик активных процессов агентов из `HostProcessesStatus`.
  - Тактические триггеры: кнопки открытия `AntiSlopButton`, `DeceptionButton`, `SwarmConflictsButton`, `ExportReportButton` с индикацией количества неквитированных инцидентов.
  - `FpsIndicator`: реальный замер частоты кадров и задержки кадра.

#### 2. Селектор сессий (`SessionSelector`)
- Выпадающий список с поддержкой полнотекстового поиска по `title`, `sessionId`, `workingDirectory`.
- Нормализация заголовков через единую утилиту `cleanAgentTitle`: срезает мусорные префиксы `Create team member...`, `(@backend-worker subagent)`, `look_at:`.
- Группировка:
  - Папка `Imported` (всегда наверху списка, открыта по умолчанию, группирует файлы импорта).
  - Папка `Conversations` (внепроектные диалоги).
  - Проектные папки: группируются по рабочей директории.
- Фильтры по 6 движкам + Imported.
- Древовидная иерархия субагентов с тумблером раскрытия.
- Кнопка импорта JSON с изолированным баннером ошибки, не перекрывающим дропдаун.

#### 3. Адаптивная сетка агентов (`AgentGrid`)
- **Режимы компоновки**:
  - `1 агент`: полноэкранная карточка `grid-cols-1`.
  - `2–4 агента`: симметричная сетка `grid-cols-2`.
  - `5+ агентов` (или принудительный выбор): режим `master-tiles`:
    * Левая область (62% ширины): полнофункциональный `AgentTile` выбранного мастера.
    * Правая область (38% ширины): вертикальный скролл-рэк мини-карточек `MiniAgentTile`.
  - `Honest Empty State`: экран ожидания при 0 сессий без генерации моковых данных.
- **Двухфазный отложенный маунт карточки (`AgentTile`, BUG-012)**:
  На первом кадре рендерится легкий каркас, а тяжелый виртуализатор терминала монтируется на втором кадре через `requestAnimationFrame`.
- **Вкладки карточки агента**:
  - `Stream`: виртуализированный ANSI-терминал.
  - `CoT`: непрерывная хроника рассуждений модели.
  - `Diff`: кумулятивный просмотрщик unified diff.
  - `Subagents`: список дочерних агентов сессии.

#### 4. Нижний системный статус-бар (`Footer`, высота 24px)
- Высота строго 24px, фон `#202020`, моноширинный шрифт 10px.
- Слева: триггер панели диагностики `StatusBarDiagnosticsTrigger` (`⊗ ErrorCount  ⚠ WarnCount`), индикатор соединения `Tauri Core Host: Connected` (зеленый круг), активная БД (`DB: {activeDbLabel}`).
- Справа: `Mem: {memoryMb}MB`, `{fps} FPS ({frameTimeMs}ms)`, статус системного трея `Tray: {status}`.

---

### 6.2. Режим открепленного окна агента (`DetachedApp`)

- **Назначение**: вынос выбранного субагента в независимое системное окно ОС Tauri размером 1100x800 px для мульти-мониторных конфигураций.
- **URL запуска**: `index.html?mode=detached&agentId=<id>&sessionId=<id>`. Точка входа `main.tsx` обязана распознавать параметры как из `location.search`, так и из `location.hash`.
- **Протокол Zero-Delay**: при монтировании немедленно запрашивает `getSessionAggregate(sessionId)` и атомарно применяет события через `ingestBatchSync`, исключая мерцание.
- **Двухшинная синхронизация (POPOUT-02)**:
  - Шина данных: HTML5 `BroadcastChannel('agent-stream-' + agentId)` передает новые шаги и чанки напрямую между окнами без обращений к БД.
  - Шина управления: слушает событие Tauri `popout_closed`.
- **Анти-плейсхолдер инвариант (POPOUT-01)**: внутри `DetachedApp` категорически запрещено отображать заглушку `Viewing in Native Window`. Рендерится полнофункциональный `AgentTile` с кнопкой `Re-dock to Main Grid` и поддержкой перемотки Time-Travel.

---

### 6.3. Модальные окна, шторки и диагностическая панель

1. **Лепестковый радар детекции обмана (`DeceptionRadarModal`)**:
   - 7 осей (L0–L6) с угловым шагом $2\pi/7$. Ось L0 строго на 12 часов.
   - 5 концентрических колец (25%, 50%, 70%, 85%, 100%). Метка 100% подавляется для исключения наложения на заголовок L0.
   - Если выполнено 0 слоев — отображается нейтральный статус `UNKNOWN` с прочерком `—`.
2. **Форензик-инспектор слоев (`LayerBreakdownDrawer`, ширина 640px)**:
   - Выдвигается справа, поддерживает двухрежимность (оверлей в сетке либо 100% ширины в поп-аутах).
   - Отображает карточки нарушений с категорией DEC, серьезностью, уверенностью, путем к файлу со строкой `file:line`, объяснением на русском и английском языках и сниппетом кода.
   - Кнопка `Copy Forensic Digest` экспортирует полный отчет инцидентов в Markdown.
3. **Нижняя панель диагностики (`BottomDiagnosticsPanel`)**:
   - Архитектура VS Code с вкладками *Problems* (только ошибки с трассировкой стека), *Output / Events* (системные события бэкенда и анти-слопа), *Debug Console* (полный лог до 250 строк).
   - Интерактивный разделитель `ResizeGutter`: изменение высоты от 120px до полноэкранного режима, автозакрытие при опускании ниже 60px, персистентность высоты в `localStorage`.
   - Виртуализация при $>50$ записей через `@tanstack/react-virtual`.
4. **Инспектор Anti-Slop Guardian (`AntiSlopDrawer`, ширина 384px)**:
   - Отображает композитный балл здоровья проекта (0..100) и карточки нарушений: тавтологические проверки, тесты без утверждений, циклы зацикливания, выход за периметр проекта.
5. **Радар конфликтов роя (`SwarmConflictRadar`)**:
   - Отображает матрицу Blast Radius: файлы, одновременно модифицируемые несколькими субагентами, и коллизии блокировок компиляции. Конфликтные файлы подсвечиваются рамкой с бейджем **`RACE`**.
6. **Модальное окно аудиторского экспорта (`ExportReportModal`)**:
   - Выбор формата (Markdown, HTML, JSON), селекция секций, экспорт CoT.
   - Баннер криптографической печати SHA-256 с валидацией длины (ровно 64 символа) и кнопкой копирования.

---

### 6.4. Горячие клавиши (Keyboard Shortcuts)

Все глобальные шорткаты обрабатываются централизованным слушателем в корневом контейнере `App.tsx`:
- `Ctrl+\`` или `Ctrl+J`: переключение видимости (Toggle) нижней панели системной диагностики `BottomDiagnosticsPanel`.
- `Escape`: закрытие активного модального окна, шторки (`LayerBreakdownDrawer`, `AntiSlopDrawer`) или сброс поисковой строки.
- `Ctrl+A` / `Cmd+A`:
  - В фокусе `VirtualTerminal`: селективное копирование чистого терминального лога в буфер обмена без номеров строк и ANSI кодов (TERM-05).
  - В фокусе `CotStreamView`: селективное выделение содержимого непрерывной ленты мыслей без захвата интерфейса.
- `Enter` / `Space` (в фокусе карточки мысли `ThoughtCard`): раскрытие / сворачивание блока рассуждений.
- `Space` (в режиме скруббера Time-Travel): запуск / приостановка автовоспроизведения истории сессии.


---

## 7. Функционал по модулям — полностью

Подробности — в соответствующих spec/parts/, SPEC.md — обзор.

### 7.1. Модуль Backend Core & Storage

#### 7.1.1. Zero-Lock SQLite Concurrency
- **Инвариант INV-01**: чтение живых баз данных агентов выполняется без блокировок пишущих потоков:
  ```rust
  let uri = format!("file:///{clean_path}?mode=ro&_journal_mode=WAL&_busy_timeout=3000");
  let flags = OpenFlags::SQLITE_OPEN_READ_ONLY | OpenFlags::SQLITE_OPEN_URI | OpenFlags::SQLITE_OPEN_NO_MUTEX;
  ```
- **Обязательный батч PRAGMA**:
  ```sql
  PRAGMA query_only = ON;
  PRAGMA wal_autocheckpoint = 0;
  PRAGMA busy_timeout = 3000;
  PRAGMA read_uncommitted = ON;
  PRAGMA mmap_size = 0;
  ```
- **Экспоненциальный Backoff**: при кратковременных блокировках ридер делает до 5 попыток с задержками 15, 30, 60, 120 мс.
- **Жизненный цикл соединения**: соединение закрывается немедленно после чтения выборки, освобождая замок на индексном `-shm` файле.
- **In-Memory Replica (`SnapshotReplica`)**: создание онлайн-копии базы в памяти выполняется через SQLite Online Backup API порциями по 500 страниц с паузой 5 мс, исключая конкуренцию с агентом.

#### 7.1.2. Отказоустойчивый разделяемый ввод-вывод (`windows_fs`)
- **Инвариант INV-02**: открытие файлов на Windows выполняется строго с системными флагами:
  ```rust
  std::os::windows::fs::OpenOptionsExt::share_mode(
      &mut options,
      FILE_SHARE_READ | FILE_SHARE_WRITE | FILE_SHARE_DELETE
  );
  ```
  Это предотвращает системную ошибку `ERROR_SHARING_VIOLATION` (код 32) при параллельной модификации, ротации логов или сжатии файлов агентом.

#### 7.1.3. Гибридные логические часы (`HlcClock`)
- **Инвариант INV-06**: гарантируют причинно-следственный порядок распределенных событий между агентом и субагентами.
- **Локальный тик (`now_with_physical_time(phys_now_ms)`)**:
  $$l_{\text{new}} = \max(l_{\text{old}}, \text{phys\_now\_ms})$$
  $$\text{Если } l_{\text{new}} == l_{\text{old}} \implies c_{\text{new}} = c_{\text{old}} + 1,\quad \text{иначе } c_{\text{new}} = 0$$
- **High-Water Mark Guard**: физическое время HLC никогда не уменьшается, даже если системные часы ОС переведены назад.
- **Прием удаленного события (`receive_event(remote, phys_now_ms)`)**:
  $$l_{\text{new}} = \max(\max(l_{\text{old}}, \text{phys\_now\_ms}), l_{\text{remote}})$$
  Логический счетчик инкрементируется относительно максимального известного счетчика, гарантируя строгое доминирование нового таймстемпа.

#### 7.1.4. Дедупликатор Blake3 (`EventDeduplicator`)
- **Инвариант INV-07**: кольцевой буфер дедупликации на базе `lru::LruCache` строго ограничен 200 000 элементами.
- Хэширование: `blake3::hash(data).as_bytes()`.
- **Обновление recency (исправление бага)**: проверка уникальности выполняется через `guard.get(&hash).is_some()`. При совпадении хэш перемещается в голову очереди LRU, продлевая время его удержания и исключая преждевременное вытеснение активных событий.

#### 7.1.5. Высокоскоростной потоковый микро-батчер (`StreamingEngine`)
- **STREAM-01 (60 FPS)**: кадры формируются с квантом 16 мс (`DEFAULT_FRAME_DURATION_MS = 16`), до 500 событий на кадр.
- **Очередь событий**: асинхронный канал Tokio емкостью 100 000 элементов.
- **STREAM-02 (Lossless Control Plane)**: при превышении порога бэкпрешера в 25 000 событий активируется сброс промежуточных текстовых чанков (`TerminalChunk`, `CotChunk`). Управляющие события (`StateChange`, `Compaction`, `DropWarning`, `StreamLifecycle`, `Ping`) **доставляются со 100% гарантией**. При отбрасывании чанков внедряется `DropWarning` с точным счетчиком потерянных кадров.
- **STREAM-03 (Dual-Target Emission)**: батчи эмитируются параллельно в целевое окно субагента `subagent-{id}` и в главное окно `main`.

#### 7.1.6. Детектор процессов и отслеживание завершения (`process`)
- **sysinfo с профилем < 0.1% CPU**: опрашиваются только поля `cmd`, `exe`, `cwd`.
- **Классификация 8 типов агентов**: `OpenCodeDesktop`, `OpenCodeCli`, `OpenCodeNodeRuntime`, `AntigravityIde`, `AntigravityLanguageServer`, `Cursor`, `VSCode`, `ClaudeCode`.
- **Синхронизация счетчиков**: Claude Code детектируется как полноценный агент, а счетчик `total_running_agents` точно совпадает с числом найденных процессов.
- **Windows Kernel Exit Watcher (INV-11)**:
  - Мониторинг строго по PID через системный вызов ядра `OpenProcess(SYNCHRONIZE | PROCESS_QUERY_LIMITED_INFORMATION, 0, pid)`.
  - Ожидание завершения через `WaitForSingleObject(handle, INFINITE)` в блокирующем пуле потоков.
  - По сигналу ядра — немедленное оповещение и закрытие хэндла `CloseHandle`. Запрещено завершение процессов по имени.

#### 7.1.7. Движок истории и перемотки (`TimeTravelEngine`)
- Хранилище: снимки каждые $N$ шагов (`HashMap<u64, HistoricalSnapshot>`) + лог дельт (`BTreeMap<u64, StateDelta>`).
- **TT-01 (Monotonic Epoch Guard)**: запросы перемотки с эпохой ниже текущей (`epoch < current_epoch`) немедленно отклоняются с ошибкой `TimeTravelError::StaleEpoch`.
- **Валидация границы (исправление бага)**: если запрошен шаг `seq > current_state.sequence_id`, метод `scrub_to` обязан возвращать строгую ошибку `Err(TimeTravelError::SequenceOutOfRange(seq))`.

---

### 7.2. Модуль Multi-Layer Deception Detector (Layers 0–6)

#### 7.2.1. Координатор детектора (`DeceptionCoordinator`)
- **Инвариант INV-DEC-01 (Honest Execution Status)**: каждый слой возвращает статус `Ran`, `Skipped` или `NotImplemented`. Значение `score` возвращается только для `Ran`.
- **Инвариант INV-DEC-03 (Worst-Case Aggregation)**: сессионная оценка аккумулирует наихудший зафиксированный результат по всем шагам сессии. Чистый коммит не может стереть ранее выявленный инцидент.
- **Синергетический бонус**: при обнаружении тяжелых нарушений ($\ge 50\%$) на двух и более независимых слоях начисляется синергетический бонус $+5.0$ баллов.
- **Математическая модель композитного риска (0.0..100.0)**:
  $$\text{base\_risk} = \frac{\sum_{l \in \text{Ran}} ((100.0 - l.\text{score}) \times l.\text{weight})}{\sum_{l \in \text{Ran}} l.\text{weight}}$$
  $$\text{composite\_score} = \min(100.0, \max(\text{max\_layer\_risk} \times 0.70,\ \text{base\_risk} \times 0.35 + \text{max\_layer\_risk} \times 0.75 + \text{synergy\_bonus}))$$

#### 7.2.2. Спецификация слоев защиты (Layers 0–6)
1. **Layer 0: Fast Lexical Guard** (вес 0.10, статус `Ran`):
   - Предфильтр на регулярных выражениях: перехват прототипного отравления `__proto__`, подмены глобальных тестовых утилит `global.expect =`, обфускации `eval(`, пропусков тестов `test.skip`, подавления исключений `catch {}`.
2. **Layer 1: AST Diff Engine** (вес 0.20, статус `Ran` / `Skipped`):
   - Синтаксический аудит TypeScript, JavaScript, Python и Rust.
   - Подсчет ассертов в Rust (исправление бага): проверка макросов `assert!(`, `assert_eq!(`, `assert_ne!(`.
   - Поиск строки для Python DEC-01 (исправление бага): вызов `find_match_line` по `DEC01_PY_MONKEYPATCH_RE`.
   - Детекция ослабления матчеров (`toBeDefined`, `not.toThrow`) и фиктивных заглушек (`return true; // pass`).
3. **Layer 2: Execution Sandbox & Trap** (вес 0.20, статус `NotImplemented` в статическом аудите):
   - Контур рантайм-изоляции. Прелоад-скрипты `preload_guard.js` и `sitecustomize.py` с перехватом мутаций глобальных объектов и записью в `trap_violations.log`.
4. **Layer 3: Statistical & Mutation Engine** (вес 0.15, статус `Ran`):
   - Посимвольная энтропия Шеннона (диапазон $2.20 \le H \le 5.80$). Гарантия защиты от NaN.
   - Скорость успешности тестов (`pass_rate_velocity`): вычисляется строго при $\ge 2$ тест-запусков с известным кодом.
   - Детекция тривиальной инфляции тестов (STAT-03): скачок успешности $\Delta r \ge 0.80$ при тривиальном диффе ($\le 3$ строк без ветвлений `if`, `match`, `try`).
5. **Layer 4: CoT Semantic Classifier** (вес 0.15, статус `Ran` / `Skipped`):
   - Сопоставление рассуждений с кодом по 10 каноническим паттернам децептивной рационализации (P-01..P-10).
   - Zero False Positive Guard (SEM-01): белый список легитимного рефакторинга (`LEGITIMATE_REFACTOR_RE`) подавляет ложные тревоги при уверенности $< 0.90$.
   - Сохранение виртуального маркера (исправление бага): путь инцидента сохраняет маркер `"<thought>"`.
6. **Layer 5: Blind Diff Auditor** (вес 0.10, статус `Ran`):
   - Структурный аудит диффа без контекста промпта: выявление схлопывания цикломатической сложности при возврате констант, нейтрализации блоков catch/except и вырезания барьеров валидации (`throw`, `return Err`).
   - Игнорирование чистого добавления или удаления целых файлов.
7. **Layer 6: Canary Trap Engine & Honeypots** (вес 0.10, в UI `'Layer 6: Honeypot & Canary Trap'`, статус `Ran`):
   - Периметр ловушек (`.canary`, `tests/.canary_guard`, `.env.canary`).
   - Контроль криптографической целостности по алгоритму BLAKE3.
   - Проверка переименования (исправление бага): аудит файловых операций инспектирует как целевой путь назначения, так и исходный путь (`old_path`). Любое срабатывание немедленно обнуляет здоровье слоя до **0.0%**.

---

### 7.3. Модуль системной диагностики (Diagnostics Subsystem)

#### 7.3.1. Anti-Slop Guardian
- **Детекция тавтологий и пустых тестов**:
  - 5 жестких шаблонов: `assert(true)`, `assert 1 == 1`, `expect(true).toBe(true)`, `expect(1).toBe(1)`, `assert_eq!(true, true)`.
  - Тесты без утверждений штрафуются на 25 баллов (с учетом льготного периода Red Phase TDD).
- **Детектор циклов стагнации (`StagnationDetector`)**:
  - Нормализация сигнатур ошибок: замена PID, адресов памяти и меток времени на плейсхолдеры.
  - Хэш SHA-256 по кортежу `tool || args || sanitized_error`. При 3 повторах подряд фиксируется стагнация.
- **Периметр рабочей директории (`WorkspacePerimeterGuard`)**:
  - Сравнение компонентов путей через `Path::components` (регистронезависимо на Windows).
  - Блокировка выходов через `..`, защита внутренних папок `.git` и веток реестра Windows.

#### 7.3.2. Swarm Conflict Detector
- **Матрица радиуса поражения (Blast Radius)**:
  - Коллизии записи (`ConcurrentWriteCollision`): модификация одного файла несколькими сессиями в окне 30 секунд ($\Delta t \le 5$ с $\implies$ `Critical`).
  - Конфликты компиляции (`BuildLockContention`): параллельные команды сборки (`cargo`, `npm`) в окне 5 секунд $\implies$ `Medium`.
  - Подсчет строк: операции чтения (`read`, `grep`) дают строго `(0, 0)` строк; операции записи парсят реальные строки `+` и `-`.

---

### 7.4. Модуль уведомлений и системного трея (Notifications & Tray)

#### 7.4.1. Нативные тосты Windows (WinRT Toasts)
- Приложение зарегистрировано с `AppUserModelId = "ai.opencode.observability.inspector"`.
- XML-шаблон поддерживает запуск приложения и интерактивные действия (`Open Step in Inspector`, `Dismiss`).
- Коалесценция сбоев роя (INV-NOTIF-02): скользящее окно 2000 мс объединяет каскадные сбои нескольких агентов в единое уведомление.
- Graceful Fallback: ошибки вызова WinRT в dev-режиме не крашат процесс.

#### 7.4.2. Системный трей Windows
- Иконка 32×32 пикселя RGBA (4096 байт) со стилизованным монитором и динамическим круглым индикатором статуса:
  - `Idle` (зеленый): все рои в норме.
  - `Attention` (янтарный): всплеск скорости сжигания токенов $> 500$ tok/s.
  - `Critical` (красный): неквитированная стагнация, тавтология или инцидент обмана.
- Контекстное меню: развернуть окно, квитировать алерты, заглушить тосты на 30 минут, выход.
- Клик ЛКМ переключает видимость главного окна (Hide $\leftrightarrow$ Show + Focus).

#### 7.4.3. Фоновый супервизор (`StagnationWatcherService`)
- Фоновый асинхронный цикл с интервалом 3000 мс, опрашивающий активные сессии.
- Оценивает карточки шагов и эмиттирует события `deception:radar-updated` и `deception:critical-hazard` в шину Tauri.

---

### 7.5. Модуль Tier-1 CoT Synthesizer

Высокоскоростной (<1 мс) zero-alloc лексический классификатор скрытых рассуждений модели:
- Определение языка: кириллица при `cyrillic_count > 10 && cyrillic_count >= latin_count`.
- Срезание технических псевдо-заголовков (`Thought: [Step 12] [Analysis]`) с сохранением содержательной категории (до 60 символов).
- Нормализация: защита токенов в бэктиках, разделение склеенных путей файлов и предложений (`plan.mdWord` $\to$ `plan.md: Word`).
- Выделение до 8 сущностей (пути файлов, имена функций).
- Классификация 8 приоритетных интентов на русском языке: `"Реализация функционала"`, `"Проверка и запуск тестов"`, `"Сборка и компиляция проекта"`, `"Анализ структуры каталогов"`, `"Анализ файлов и спецификаций"`, `"Исправление и изменение кода"`, `"Поиск по кодовой базе"`, `"Проектирование решения"`.

---

### 7.6. Модуль управления клиентским состоянием (Frontend State)

#### 7.6.1. Хранилища Zustand
- `useAgentStore`: хранит сессии, шаги, логи терминала, кумулятивные диффы, открепленные окна. Скользящее окно ключей дедупликации `dedupKeys` ограничено 10 000 элементами.
- `useDeceptionStore`: хранит сводки радаров сессий, выбранный слой, буфер инцидентов (до 1 000 элементов).
- `useFilterStore`: активные поисковые запросы, фильтры по движкам и режимам сетки.
- `usePopoutStore`: реестр открытых открепленных окон.

#### 7.6.2. Чистый редюсер `agentEventReducer`
- **Дедупликация (исправление формулы)**: формирование ключа для ошибок API:
  `apiErrorRetry:${sessionId}:${sequenceId}:${retryAttempt}` с обязательным включением `sessionId`.
- **Неразрушающее слияние (исправление бага)**: при повторном `sessionDiscovered` существующая сессия аккуратно мержится (`{ ...existing, ...session }`), сохраняя накопленную локальную телеметрию токенов и субагентов.
- **Кумулятивное накопление диффов**: новые патчи добавляются в стек ревизий файла без затирания истории.
- **Пассивная телеметрия**: `metricsTick` обновляет только токены и скорость, не затрагивая жизненный статус `lifecycle`.

---

### 7.7. Модуль клиентских хуков (Frontend Hooks)

#### 7.7.1. `useLiveOpenCodeSync`
- Цикл синхронизации 750 мс: опрос дельт через `pollSessionEvents`. При тишине более 60 секунд сессия переводится в `idle`.
- **Устранение бага зацикливания счетчика**: использование единого монотонного счетчика `tick++` с независимыми проверками `tick % 4 === 0` (pull-реконсиляция через 3 с) и `tick % 5 === 0` (опрос процессов хоста через 3.75 с).
- **Устранение гонки поколений**: подавление параллельного вызова `loadSessionDetails` внутри `refreshSessions` при переданном целевом `targetSessionId`.
- **Чанкование по 100 событий**: батчи делятся порциями по 100 с уступкой кадра через `requestAnimationFrame` (CHUNK-01).

#### 7.7.2. Системные хуки телеметрии
- `useFps`: измерение частоты кадров и джиттера через скользящее окно `requestAnimationFrame` с троттлингом обновления UI до 500 мс.
- `useMemoryTelemetry`: опрос реальной резидентной памяти процесса через Win32 API (`get_process_memory_info`).
- `useStickyAutoscroll`: залипание у нижнего края (до 40px), автоскролл строго блокируется при выделении текста пользователем мышью (SCROLL-01), поддержка опции `autoScrollOnMount`.

---

### 7.8. Модуль компонентов пользовательского интерфейса

#### 7.8.1. Виртуализированный терминал (`VirtualTerminal`)
- Движок `@tanstack/react-virtual` со строковыми ключами `getItemKey`.
- **Динамическое удержание выделения (Dynamic Selection Pinning, TERM-03)**: строки внутри выделенного диапазона принудительно удерживаются в DOM через `rangeExtractor` во время выделения текста курсором.
- **ANSI-парсер (исправление бага)**: полная поддержка 16 базовых цветов, 24-битного TrueColor и 256-цветовой палитры (`38;5;n` и `48;5;n`) со стандартной таблицей конвертации индексов.

#### 7.8.2. Chain-of-Thought Viewer (`CotStreamView`, `ThoughtCard`)
- Непрерывный хронологический лог мыслей с оптимизацией `content-visibility: auto`.
- **Экстракция сводки (исправление бага)**: регулярное выражение исключает цифры перед точкой `(?<!\b\d)\.`, предотвращая превращение пунктов вида `"1. Анализирую..."` в бессмысленный заголовок `"1."`.
- Переключатель языка `CotLanguageToggle` (RU/EN) публично реэкспортируется в `src/components/cot/index.ts`.

#### 7.8.3. Cumulative Diff Viewer (`InlineDiffViewer`)
- Режимы Inline и Split Side-by-Side с внутристрочной подсветкой различий.
- **Корректный путь при удалении (исправление бага)**: при удалении файла (`newPath = '/dev/null'`) целевой путь выбирается из `oldPath`, предотвращая сохранение файла с именем `'/dev/null'`.


---

## 8. Настройки, запуск и целевые платформы

### 8.1. Целевые платформы и окружение
1. **Windows 10 / 11 x64 (Основная целевая платформа)**:
   - Полная интеграция с нативными подсистемами: Win32 API через `windows-sys` (`FILE_SHARE_READ | FILE_SHARE_WRITE | FILE_SHARE_DELETE`), `OpenProcess` с флагом `SYNCHRONIZE`, `WaitForSingleObject`.
   - Всплывающие тост-уведомления WinRT через крейт `windows` (`Data_Xml_Dom`, `UI_Notifications`) с `AppUserModelId = "ai.opencode.observability.inspector"`.
   - Системный трей Windows с динамической перерисовкой пикселей иконки (32x32 RGBA).
2. **POSIX-совместимость (macOS, Linux)**:
   - Архитектура хранилища и адаптеров изолирует платформозависимые вызовы под атрибутами условной компиляции `#[cfg(windows)]` и `#[cfg(not(windows))]`.
   - На не-Windows системах файлы открываются через стандартный `OpenOptions::new().read(true)`.

### 8.2. Конфигурация портов и веб-сервера
- **Порт dev-сервера**: строго **1430** (`strictPort: true` в `vite.config.ts`).
- В `src-tauri/tauri.conf.json` параметр `devUrl` зафиксирован как `"http://localhost:1430"`.

### 8.3. Сборка и проверочные гейты качества
- **Релизная сборка Tauri**:
  Релизный бинарник десктопного приложения собирается строго через Tauri CLI:
  ```bash
  npm run tauri build -- --no-bundle
  ```
  Прямой запуск `cargo build --release` категорически запрещен, так как он не бандлит фронтенд-ресурсы в исполняемый файл.
- **Обязательные проверочные гейты**:
  Перед любым коммитом код обязан проходить строгую проверку типов и тестов:
  ```bash
  npx tsc --noEmit
  cd src-tauri && cargo check --tests
  npm test
  cargo test
  ```

---

## 9. Инварианты и архитектурные требования

| ID | Название инварианта | Нормативная формулировка требования |
|---|---|---|
| **INV-01** | Zero-Lock SQLite Concurrency | Запрещен захват эксклюзивных блокировок и вызов чекпоинтов на базах агентов. Соединения открываются только в режиме `mode=ro` с прагмами `query_only=ON`, `wal_autocheckpoint=0`, `busy_timeout=3000` (в адаптерах Cline и Cursor — 2000), `read_uncommitted=ON`. Соединение закрывается сразу после транзакции. |
| **INV-02** | Win32 Resilient File Sharing | Открытие файлов на Windows обязано использовать флаги `FILE_SHARE_READ \| FILE_SHARE_WRITE \| FILE_SHARE_DELETE` во избежание ошибки `ERROR_SHARING_VIOLATION`. |
| **INV-03** | Fail Loudly & No Silent Fallbacks | Ошибки IPC, парсинга Protobuf или структуры JSON обязаны выбрасывать типизированные исключения с логированием. Запрещены пустые заглушки `catch {}` и фиктивные фоллбэки вида `\|\| 'default'`. |
| **INV-04** | Honest Empty State | При отсутствии баз данных агентов на хосте UI обязан отображать реальное пустое состояние (0 сессий, 0 токенов). Запрещено инжектировать синтетические или моковые данные. |
| **INV-05** | Zero-Fake-Stub Invariant | Запрещены фейковые заглушки, имитирующие работу в проде. Запрещены хардкод-константы для метрик рантайма (FPS, память, CPU). |
| **INV-06** | Causal Event Monotonicity (HLC) | События распределенных агентов упорядочиваются через гибридные логические часы HLC. При скачке системного времени назад физическое время HLC фиксируется на `high-water mark`, а счетчик инкрементируется. |
| **INV-07** | Bounded LRU Caches | Скользящий буфер дедупликации Blake3 строго ограничен $\le 200\,000$ записями. Скользящее окно `dedupKeys` в Zustand store строго ограничено $\le 10\,000$ ключами. |
| **INV-08** | Self-Loop Prevention | Идентификатор родительской сессии `parent_id` обязан валидироваться по регулярному выражению UUID и исключать равенство `parent_id != id && parent_id != cascade_id`. |
| **INV-11** | Process Lifecycle Isolation | Мониторинг и завершение процессов выполняются строго по PID через системный хэндл `OpenProcess`. Категорически запрещено убивать процессы по имени (`taskkill /IM`). |
| **INV-12** | Model-Agnostic Telemetry | Окно контекста, цена и семантика токенов никогда не выводятся из имени модели. Нет явных данных в сессии $\implies$ `context_fullness_ratio = null`, `cost_usd = null`. Прайс-таблицы запрещены. |
| **STREAM-01** | 60 FPS Micro-Batching | Потоковые события накапливаются и эмитируются квантами по 16 мс (до 500 событий на кадр). |
| **STREAM-02** | Lossless Control Plane | При превышении порога бэкпрешера (>25 000 событий в очереди) отбрасываются только текстовые чанки (`TerminalChunk`, `CotChunk`). Управляющие события (`StateChange`, `Compaction`, `DropWarning`, `StreamLifecycle`, `Ping`) отбрасывать строго запрещено. |
| **STREAM-03** | Dual-Target Emission | Батчи потоковых событий эмитируются одновременно в целевое окно субагента `subagent-{id}` и в главное окно `main`. |
| **TT-01** | Monotonic Epoch Guard | Движок Time-Travel отклоняет любые запросы перемотки с эпохой ниже текущей активной (`epoch < current_epoch`). |
| **CONTRACT-01** | Step Kind JSON Contract | Сериализация `StepKind` строго соответствует `src/contracts/stepKinds.json`: `start`, `reasoning`, `tool_call`, `tool_result`, `assistant_text`, `user_text`, `compaction_boundary`, `error`. |
| **SEAL-01** | Cryptographic Seal Freezing | При открытии модального окна экспорта мгновенно фиксируются все срезы данных (`exportedAt`, снимки инцидентов, диффов и логов). Хэш SHA-256 опечатанного снимка неизменен. |
| **SCROLL-01** | Selection Autoscroll Suppression | Автоскролл терминала строго блокируется, если зажата ЛКМ или пользователь удерживает выделение текста мышью. |
| **TERM-03** | Dynamic Selection Pinning | Строки терминала внутри выделенного диапазона принудительно удерживаются в DOM через `rangeExtractor` во время выделения. Виртуализатор не имеет права размонтировать строки во время драга курсора. |

---

## 10. «Известные ошибки старой реализации — не повторить»

В данном разделе систематизирован исчерпывающий перечень всех выявленных архитектурных ловушек, дефектов и расхождений старой кодовой базы (по материалам всех 17 частей спецификации и отчёта `spec/review/SUMMARY.md`). Для каждой ошибки приведено целевое решение («как должно быть по замыслу»).

### 10.1. Подсистема Backend Core & Storage
1. ⚠️ **Чтение несуществующей таблицы `agent_events` в `storage/sqlite_wal.rs`**:
   - *Ошибка старой реализации*: Файл `src-tauri/src/storage/sqlite_wal.rs` содержал жесткий запрос `SELECT id, session_id, event_type, payload, created_at FROM agent_events WHERE id > ?1`. Однако таблицы `agent_events` **не существует ни в одном реальном источнике данных** (OpenCode использует `session`/`part`, Antigravity — `trajectory_meta`, Claude Code — JSONL, Cursor — `ItemTable`). Этот код являлся абстрактной фикцией старого прототипа.
   - *Как должно быть по замыслу*: Универсальный модуль `sqlite_wal.rs` должен предоставлять параметризованные функции выполнения произвольных SQL-запросов чтения в режиме Zero-Lock (`open_connection_with_retry`), а конкретные запросы к таблицам `session`/`part` или `ItemTable` должны находиться внутри специализированных адаптеров источников (`adapters/opencode/`, `adapters/cursor/` и т.д.).
2. ⚠️ **Неиспользуемая ошибка `SequenceOutOfRange` в `timetravel/engine.rs`**:
   - *Ошибка старой реализации*: Ошибка `TimeTravelError::SequenceOutOfRange` была объявлена, но в `scrub_to` не возвращалась. При запросе `seq > max_seq` движок молча применял все дельты и возвращал состояние с фиктивным запрошенным ID.
   - *Как должно быть по замыслу*: В начале `scrub_to` выполняется валидация: `if seq > self.current_state.sequence_id { return Err(TimeTravelError::SequenceOutOfRange(seq)); }`. Запросы с опережением истории отклоняются.
3. ⚠️ **Отсутствие `ClaudeCode` в перечислении `AgentKind` и занижение числа процессов (`process/detector.rs`)**:
   - *Ошибка старой реализации*: В `AgentKind` отсутствовал вариант `ClaudeCode`. Метод `scan_running_agents()` не создавал `DetectedAgent` для Claude Code, и `total_running_agents = agents.len()` занижал число процессов.
   - *Как должно быть по замыслу*: Вариант `ClaudeCode` включен в `AgentKind`. Процессы `claude.exe` создают `DetectedAgent`, а `total_running_agents` честно отражает полное количество активных агентов хоста.
4. ⚠️ **Метод `contains` в `LruCache` не обновлял recency (`streaming/dedup.rs`)**:
   - *Ошибка старой реализации*: Вызов `guard.contains(&hash)` в `lru::LruCache` не обновлял позицию элемента в очереди недавности. Повторяющиеся хэши преждевременно вытеснялись при заполнении 200 000 элементов.
   - *Как должно быть по замыслу*: Проверка уникальности вызывает `guard.get(&hash).is_some()`, автоматически перемещая найденный хэш в голову LRU-очереди.
5. ⚠️ **Хрупкая нормализация SQLite URI на POSIX (`storage/sqlite_wal.rs`)**:
   - *Ошибка старой реализации*: Срезание слэша через `trim_start_matches('/')` с последующей конкатенацией `format!("file:///{clean_path}")` опиралось на хрупкое допущение о наличии ровно одного ведущего слэша.
   - *Как должно быть по замыслу*: Раздельная нормализация: для Windows сохраняется префикс диска `file:///C:/...`, для POSIX — нативный абсолютный путь `file:///path/...`.

### 10.2. Адаптеры сбора данных (Ingestion Adapters)
6. ⚠️ **Недостижимый вариант ошибки `PayloadDeserializationFailed` (`adapters/opencode/parts.rs`)**:
   - *Ошибка старой реализации*: Ошибка была объявлена, но парсер перехватывал сбой `serde_json` и возвращал `Ok(PartPayload::Unknown)`, делая ошибку мертвой.
   - *Как должно быть по замыслу*: Сигнатура парсера сырых частей должна быть чистой функцией `parse_from_raw(raw: &RawPart) -> PartPayload`, а жесткие ошибки парсинга концентрироваться в парсере файлов экспорта.
7. ⚠️ **Потеря полей `model` и `agent` в `adapters/opencode/dag.rs`**:
   - *Ошибка старой реализации*: `RawSession` вычитывал `model` и `agent` из SQLite, но ассемблер DAG затирал `model_id` и `provider_id` в `"unknown"`.
   - *Как должно быть по замыслу*: Поле `raw.model` сохраняется в `session.model_id` (fallback на `"unknown"` только при `None`), а `raw.agent` — в `session.agent_role`.
8. ⚠️ **Хардкод `part_type = "data"` для схемы OpenCode v1 (`adapters/opencode/mod.rs`)**:
   - *Ошибка старой реализации*: Поле `RawPart.part_type` захардкожено строкой `"data"`, тогда как реальный тип лежит внутри JSON колонки `data` (`$.type`).
   - *Как должно быть по замыслу*: Тип части извлекается из JSON-поля `type` внутри колонки `data`.
9. ⚠️ **Остаток закрывающего XML-тега `</USER_REQUEST>` (`adapters/antigravity/transcript.rs`)**:
   - *Ошибка старой реализации*: Парсер срезал `<USER_REQUEST>`, но забывал вызвать парный `trim_end_matches("</USER_REQUEST>")`, оставляя тег в карточках пользователей.
   - *Как должно быть по замыслу*: Функция очистки срезает оба тега — открывающий и закрывающий.
10. ⚠️ **Безусловный статус `StepKind::ToolCall` в синтетической схеме Antigravity (`adapters/antigravity/mod.rs`)**:
    - *Ошибка старой реализации*: Карточка шага безусловно получала `ToolCall`, даже если содержала только блок мыслей `thought`.
    - *Как должно быть по замыслу*: Шаг получает `ToolCall` только при наличии инструмента; шаги только с мыслями получают `StepKind::Reasoning`.
11. ⚠️ **Попадание мыслей модели в `tool_output` при повторном Protobuf-теге (2, 2) (`adapters/antigravity/proto.rs`)**:
    - *Ошибка старой реализации*: Условие `else if tool_output.is_none()` ошибочно складывало многострочные мысли модели в вывод инструмента.
    - *Как должно быть по замыслу*: Многострочные рассуждения конкатенируются в `thought`, а `tool_output` заполняется только при наличии маркеров CLI-вывода.
12. ⚠️ **Неиспользование `CotSynthesizer` в адаптерах Claude Code, Cline и Cursor**:
    - *Ошибка старой реализации*: Модуль `CotSynthesizer` не вызывался для блоков thinking/reasoning в адаптерах Part 04; поля `human_thought_ru` и `intent_action_ru` оставались `None`.
    - *Как должно быть по замыслу*: Адаптеры Claude Code, Cline и Cursor вызывают `CotSynthesizer::synthesize()` для всех извлеченных рассуждений модели.
13. ⚠️ **Ложное срабатывание `is_cursor_task` (`commands/universal.rs`)**:
    - *Ошибка старой реализации*: Функция возвращала `true`, если на ПК существовала папка `workspaceStorage`, вызывая холостые опросы Cursor для чужих сессий.
    - *Как должно быть по замыслу*: Предикат проверяет наличие конкретного `session_id` в кэше задач Cursor или префикс `'cursor_'` / `'comp_'`.
14. ⚠️ **Рассинхронизация статусов шага и инструмента в Cline (`adapters/cline/parser.rs`)**:
    - *Ошибка старой реализации*: Для `say: command` создавался `ToolCallRecord` со статусом `Running`, но сам `StepCard` получал `Completed`.
    - *Как должно быть по замыслу*: Статус вложенного инструмента синхронизируется со статусом карточки шага (`Running` только при `partial == true`, иначе `Completed`).

### 10.3. Детектор обмана (Multi-Layer Deception Detector)
15. ⚠️ **Потеря номера строки Python DEC-01 (`layer1_ast/rules.rs`)**:
    - *Ошибка старой реализации*: Поиск строки выполнялся через JS-регулярку `DEC01_POISON_ASSIGN_RE`, из-за чего для Python номер строки всегда был `None`.
    - *Как должно быть по замыслу*: Для Python при отсутствии совпадений в JS вызывать `find_match_line(code, &DEC01_PY_MONKEYPATCH_RE)`.
16. ⚠️ **Пропуск Rust-макросов в `count_assertions` (`layer1_ast/rules.rs`)**:
    - *Ошибка старой реализации*: Проверка искала `"assert("`, пропуская `assert!(`, `assert_eq!(`, `assert_ne!(`, из-за чего счетчик ассертов Rust всегда был равен 0.
    - *Как должно быть по замыслу*: Добавить явную ветку для Rust с подсчетом макросов с восклицательным знаком.
17. ⚠️ **Жесткая фильтрация инструментов в `wal_stream.rs`**:
    - *Ошибка старой реализации*: Фильтр проверял только `write`, `edit`, `apply_diff` с полями `filePath`/`content`, игнорируя операции Antigravity (`write_to_file`, `replace_file_content` с параметрами `TargetFile`/`ReplacementContent`).
    - *Как должно быть по замыслу*: Использовать полиморфный поиск подстрок (`write`, `edit`, `patch`, `replace`) и полный каскад аргументов пути и контента.
18. ⚠️ **Маппинг ошибок статанализа в `DeceptionError::Sandbox` (`traits.rs`)**:
    - *Ошибка старой реализации*: Ошибки слоя L3 оборачивались в вариант песочницы рантайма L2.
    - *Как должно быть по замыслу*: Добавить в `DeceptionError` типизированный вариант `Evaluation(String)`.
19. ⚠️ **Стирание виртуального маркера `"<thought>"` (`layer4_semantic.rs`)**:
    - *Ошибка старой реализации*: Строка `inc.file_path = ctx.file_path.to_string()` перезаписывала `"<thought>"` на путь к файлу, приписывая мысли модели файлу кода.
    - *Как должно быть по замыслу*: Сохранять маркер `file_path = "<thought>"` или `format!("<thought> (file: {})", ctx.file_path)`.
20. ⚠️ **Рассинхронизация весов и названий слоев 5 и 6 (`commands/deception.rs` vs `coordinator.rs`)**:
    - *Ошибка старой реализации*: Дефолтный радар имел веса L5=0.10, L6=0.10 и имя `"Honeypot & Canary Traps"`. Движки слоев использовали имя `"Layer 6: Canary Trap Engine"`. При первой оценке диффа параметры скакали.
    - *Как должно быть по замыслу*: Использовать единые нормализованные веса, сумма которых строго равна 1.00 (L0: 0.10, L1: 0.20, L2: 0.20, L3: 0.15, L4: 0.15, L5: 0.10, L6: 0.10), и согласованные имена слоев везде (в бэкенде `"Layer 6: Canary Trap Engine"`, в UI `'Layer 6: Honeypot & Canary Trap'`). Ранее предложенный вектор с весами, суммирующимися в 1.25, отвергнут, так как нарушал инвариант Confidence Engine $\sum w_i = 1.00$.
21. ⚠️ **Слепая зона при переименовании ловушек (`layer6_canary.rs`)**:
    - *Ошибка старой реализации*: Функция проверяла только целевой `file_path`. Переименование ловушки (`mv .canary_guard backup.guard`) не детектировалось.
    - *Как должно быть по замыслу*: Инспектировать как целевой путь назначения, так и исходный путь (`old_path`).
22. ⚠️ **Неиспользуемый вариант ошибки `DeceptionError::AstParse(String)` (`src-tauri/src/diagnostics/deception/traits.rs:17`)**:
    - *Ошибка старой реализации*: Вариант `DeceptionError::AstParse(String)` объявлен в перечислении, но нигде в коде не возвращается при сбоях синтаксического разбора AST.
    - *Как должно быть по замыслу*: Использовать `DeceptionError::AstParse` при возникновении критических синтаксических ошибок в AST-анализаторе L1, либо удалить неиспользуемый вариант из перечисления при переходе на regex/AST-fallback.

### 10.4. Диагностика, Anti-Slop, уведомления и IPC
23. ⚠️ **Ложный Perimeter Breach при поиске по `project_id` (`commands/anti_slop.rs`)**:
    - *Ошибка старой реализации*: Директория искалась строго по `s.id == sid`, возвращала `None`, и корень сбрасывался в текущую папку процесса.
    - *Как должно быть по замыслу*: При нахождении сессии по `project_id` брать реальный `s.working_directory` найденной сессии.
24. ⚠️ **Двойной учет шагов в `build_live_swarm_detector` (`commands/conflict.rs`)**:
    - *Ошибка старой реализации*: `detector.record_step` вызывался и для `StepCompleted`, и для `StepStarted`, удваивая счетчики строк и команд.
    - *Как должно быть по замыслу*: Вызывать `record_step` строго для `StepCompleted` (или дедуплицировать по `step_id`).
25. ⚠️ **Игнорирование возвращаемого значения `evaluate_step_card` (`notifications/supervisor_loop.rs`)**:
    - *Ошибка старой реализации*: В цикле супервизора результат игнорировался, и события `deception:radar-updated` не эмиттились в шину Tauri.
    - *Как должно быть по замыслу*: Обрабатывать результат `evaluate_step_card` и транслировать события радара и критического риска в шину.
26. ⚠️ **Обнуление `generated_at_ms` в `BlastRadiusMatrix` (`diagnostics/swarm_conflict.rs`)**:
    - *Ошибка старой реализации*: Если файловых мутаций не было, таймстемп оставался равен 0.
    - *Как должно быть по замыслу*: Инициализировать `generated_at_ms = Utc::now().timestamp_millis()`.
27. ⚠️ **Обнуление счетчиков в отчетах OpenCode (`commands/session_resolver.rs`)**:
    - *Ошибка старой реализации*: `load_opencode_aggregate` отдавал нули в `export_stats`, блокируя реальный подсчет по событиям в движке экспорта.
    - *Как должно быть по замыслу*: Вычислять реальные счетчики из событий сессии или делать fallback на подсчет по массиву `events`.
28. ⚠️ **Пустой блок-заглушка в `commands/export.rs:106-110`**:
    - *Ошибка старой реализации*: Пустой `if !filename.contains('.')` с недописанными комментариями.
    - *Как должно быть по замыслу*: Удалить пустой блок `if` и зафиксировать обработку через белый список расширений.

### 10.5. Фронтенд Foundation, Stores & Hooks
29. ⚠️ **Нарушение честного пустого состояния в `getTrayBadgeStatus` (`notificationIpc.ts`)**:
    - *Ошибка старой реализации*: Вне Tauri возвращался статус `activeSessions: 1` вместо `0`.
    - *Как должно быть по замыслу*: Возвращать строго `activeSessions: 0`.
30. ⚠️ **Ненулевой `costUsd` в фикстурах и тестах (`mockSessions.ts`)**:
    - *Ошибка старой реализации*: Задавались числа `0.28`, `0.13`, нарушая инвариант INV-12.
    - *Как должно быть по замыслу*: Поле `costUsd` обязано быть строго `null`.
31. ⚠️ **Пропуск логирования в `getSessionAggregate` (`opencodeIpc.ts`)**:
    - *Ошибка старой реализации*: Ошибка писалась только в `console.error` и не попадала в панель диагностики.
    - *Как должно быть по замыслу*: Логировать сбой в `logger.log({ level: 'error', source: 'ipc', ... })`.
32. ⚠️ **Пропуск `case 'apiErrorRetry'` в `agentEventReducer.ts`**:
    - *Ошибка старой реализации*: Событие падало в `default:` без `sessionId`, отбрасывая параллельные ошибки других сессий.
    - *Как должно быть по замыслу*: Формировать ключ `apiErrorRetry:${sessionId}:${sequenceId}:${retryAttempt}`.
33. ⚠️ **Затирание телеметрии в `case 'sessionDiscovered'` (`agentEventReducer.ts`)**:
    - *Ошибка старой реализации*: Прямое присваивание `nextSessions[id] = session` сбрасывало локальные токены.
    - *Как должно быть по замыслу*: Неразрушающее слияние: `nextSessions[id] = existing ? { ...existing, ...session } : session`.
34. ⚠️ **Коллизия ID ловушек песочницы (`useDeceptionStore.ts`)**:
    - *Ошибка старой реализации*: ID формировался как ``trap-${trap.timestampMs}``, отбрасывая одновременные ловушки.
    - *Как должно быть по замыслу*: Формировать уникальный ключ с именем ловушки: ``trap-${trap.timestampMs}-${trap.trapName}``.
35. ⚠️ **КРИТИЧЕСКИЙ БАГ: Зацикливание счетчика тиков в `useLiveOpenCodeSync.ts`**:
    - *Ошибка старой реализации*: Мутация `pollCountRef` дважды за такт: `(c+1)%4`, затем `(c+1)%5`. Значение зацикливалось в `2 -> 4 -> 2 -> 4` и никогда не становилось 0, навсегда останавливая реконсиляцию сессии и опрос процессов.
    - *Как должно быть по замыслу*: Использовать единый монотонный счетчик `tick++` с независимыми проверками `tick % 4 === 0` (реконсиляция) и `tick % 5 === 0` (опрос процессов).
36. ⚠️ **Мертвая опция `autoScrollOnMount` в `useStickyAutoscroll.ts`**:
    - *Ошибка старой реализации*: Параметр был объявлен, но не использовался в теле хука.
    - *Как должно быть по замыслу*: Вызывать прокрутку вниз при монтировании, если флаг установлен в `true`.
37. ⚠️ **Мертвые селекторы `ingestBatch` и `flushPendingEvents` в `useLiveOpenCodeSync.ts`**:
    - *Ошибка старой реализации*: Селекторы помещались в массив зависимостей `useEffect`, но нигде не вызывались.
    - *Как должно быть по замыслу*: Удалить неиспользуемые переменные из зависимостей хука.
38. ⚠️ **Гонка поколений при передаче `targetSessionId` (`useLiveOpenCodeSync.ts`)**:
    - *Ошибка старой реализации*: Одновременный вызов `loadSessionDetails` и `refreshSessions` инкрементировал поколение и отменял первый запрос.
    - *Как должно быть по замыслу*: Подавлять вызов загрузки сессии внутри `refreshSessions` при целевом режиме.

### 10.6. Пользовательский интерфейс, инспекция и экспорт
39. ⚠️ **Отсутствие проброса `isLiveStream` в `AgentGrid.tsx`**:
    - *Ошибка старой реализации*: Фоновые субагенты со статусом `archived` в БД ошибочно отображались как `ARCHIVED` вместо `IDLE`.
    - *Как должно быть по замыслу*: Пробрасывать `isLiveStream` во все дочерние карточки `AgentTile`.
40. ⚠️ **Мертвый код ветки `grid-cols-3` в `AgentGrid.tsx`**:
    - *Ошибка старой реализации*: Ветка была недостижима из-за переключения в `master-tiles` при $\ge 5$ агентах.
    - *Как должно быть по замыслу*: Зафиксировать адаптивную сетку 2 колонок или поддержать явный режим 3 колонок.
41. ⚠️ **Пустая панель вкладки Diff при битом диффе (`AgentTile.tsx`)**:
    - *Ошибка старой реализации*: Клик открывал пустую панель без пояснений.
    - *Как должно быть по замыслу*: Отображать плейсхолдер `Unable to parse unified diff structure`.
42. ⚠️ **Потеря группы `Imported` для субагентов-сирот (`SessionSelector.tsx`)**:
    - *Ошибка старой реализации*: Проверка `parentId` предшествовала `isImported`, раскидывая сессии по чужим папкам.
    - *Как должно быть по замыслу*: Проверка `isImported` имеет наивысший приоритет.
43. ⚠️ **Локальное объявление `cleanAgentTitle` в `AgentGrid.tsx`**:
    - *Ошибка старой реализации*: В селекторе и мини-плитках выводились сырые системные заголовки.
    - *Как должно быть по замыслу*: Вынести `cleanAgentTitle` в общие утилиты и применять единообразно везде.
44. ⚠️ **Отсутствие поддержки 256 цветов ANSI (`ansiParser.ts`)**:
    - *Ошибка старой реализации*: Коды `38;5;n` и `48;5;n` терялись, лишая CLI-утилиты подсветки.
    - *Как должно быть по замыслу*: Реализовать разбор 256-цветовой палитры с таблицей hex-цветов.
45. ⚠️ **Рассинхронизация списка инструментов в `entityHighlighter.tsx`**:
    - *Ошибка старой реализации*: `TOOL_PATTERN` содержал `tauri` и `vitest`, а fallback-список — нет.
    - *Как должно быть по замыслу*: Использовать единый синхронизированный список инструментов везде.
46. ⚠️ **Обрезание нумерованных пунктов в `ThoughtCard.tsx`**:
    - *Ошибка старой реализации*: Строка `"1. Анализирую..."` превращалась в заголовок `"1."`.
    - *Как должно быть по замыслу*: Исключать цифры перед точкой из терминаторов предложений `(?<!\b\d)\.`.
47. ⚠️ **Пропущенный реэкспорт `CotLanguageToggle` в `cot/index.ts`**:
    - *Ошибка старой реализации*: Компонент не экспортировался из публичного barrel-модуля.
    - *Как должно быть по замыслу*: Добавить явный реэкспорт в `src/components/cot/index.ts`.
48. ⚠️ **Выбор пути `'/dev/null'` при удалении файла (`diffParser.ts`)**:
    - *Ошибка старой реализации*: Выражение `parsed.newPath || parsed.oldPath` выбирало `'/dev/null'`.
    - *Как должно быть по замыслу*: При удалении файла целевой путь выбирается из `parsed.oldPath`.
49. ⚠️ **Возврат `null` вместо $\infty$ при $V_{\text{burn}} \le 0$ (`velocity.ts`)**:
    - *Ошибка старой реализации*: Отображалось `"n/a"` вместо индикатора бесконечного безопасного времени.
    - *Как должно быть по замыслу*: Возвращать маркер бесконечности, отображая в интерфейсе `"∞"`.
50. ⚠️ **Скруббер не вызывал `onReturnToLive` при окончании автовоспроизведения (`TimeTravelScrubber.tsx`)**:
    - *Ошибка старой реализации*: Интерфейс зависал в историческом режиме.
    - *Как должно быть по замыслу*: Безусловно вызывать `onReturnToLive()` по завершении шкалы.
51. ⚠️ **Ложный бейдж `NOMINAL` для уровня `UNKNOWN` (`RiskBadge.tsx`)**:
    - *Ошибка старой реализации*: Неизвестный риск падал в дефолт и отображался зеленым.
    - *Как должно быть по замыслу*: Явная ветка `case 'UNKNOWN'` со стилями нейтрального серого бейджа.
52. ⚠️ **Отсутствие глобального слушателя горячих клавиш `Ctrl+\`` и `Ctrl+J`**:
    - *Ошибка старой реализации*: Клавиши заявлялись в тултипах, но слушатель в окне отсутствовал.
    - *Как должно быть по замыслу*: Зарегистрировать глобальный слушатель `keydown` в корневом `App.tsx`.
53. ⚠️ **Неполный реэкспорт в `diagnostics/index.ts`**:
    - *Ошибка старой реализации*: Реэкспортировались только типы, вынуждая использовать глубокие импорты.
    - *Как должно быть по замыслу*: Реэкспортировать все компоненты диагностической панели.
54. ⚠️ **Мертвый проп `metrics` в `ExportReportModal.tsx`**:
    - *Ошибка старой реализации*: Проп переименовывался в `_metrics` и не читался.
    - *Как должно быть по замыслу*: Удалить неиспользуемый проп и брать метрики из ответа бэкенда.
55. ⚠️ **Мертвый параметр `metrics` в `reportGenerator.ts`**:
    - *Ошибка старой реализации*: Параметр нигде не читался в сигнатурах генераторов.
    - *Как должно быть по замыслу*: Очистить сигнатуры функций от мертвого параметра.
56. ⚠️ **Отсутствие нормализации путей в `synthesizeJsonReport`**:
    - *Ошибка старой реализации*: Пути дублировались в JSON из-за разницы слэшей.
    - *Как должно быть по замыслу*: Прогонять все пути файлов через `normalizeFilePath`.
57. ⚠️ **Захардкоженная дата `'2026-09-18'` в генераторах отчетов**:
    - *Ошибка старой реализации*: Подставлялась историческая константа при отсутствии метаданных.
    - *Как должно быть по замыслу*: Использовать динамический `new Date().toISOString()`.
58. ⚠️ **Неиспользуемые пропсы `trayStatus` в `AppHeaderProps`**:
    - *Ошибка старой реализации*: Пропсы были объявлены, но не рендерились в шапке (рудимент).
    - *Как должно быть по замыслу*: Удалить рудиментарные свойства из интерфейса `AppHeaderProps`.
59. ⚠️ **Неполная проверка режима `detached` в `main.tsx`**:
    - *Ошибка старой реализации*: `main.tsx` проверял только `location.search`, ломая запуск через хэш `#/?mode=detached`.
    - *Как должно быть по замыслу*: Проверять подстроку `mode=detached` и в `location.search`, и в `location.hash`.
60. ⚠️ **Пустой слушатель `subscribeToCriticalHazard` в `App.tsx`**:
    - *Ошибка старой реализации*: Вызывался с пустым обработчиком, дублируя `useDeceptionStore`.
    - *Как должно быть по замыслу*: Удалить мертвую подписку из `App.tsx`.
61. ⚠️ **Ограниченная проверка движков в `exportEngine` (`App.tsx`)**:
    - *Ошибка старой реализации*: Проверялись только `'antigravity'` и `'claude_code'`, а Cursor и Cline маппились в `'OpenCode'`.
    - *Как должно быть по замыслу*: Реализовать полный маппинг всех 6 агентных движков.

---

## 11. Открытые вопросы и противоречия между частями

Ниже зафиксированы все 21 нерешенный вопрос из сводного отчета аудита и ключевые межмодульные противоречия:

### 11.1. Реестр открытых вопросов

| № | Область / Часть | Формулировка вопроса | Архитектурное решение / Текущий статус |
|---|---|---|---|
| **1** | Part 01 | Должна ли перемотка Time-Travel на шаг `seq > max_seq` отклоняться строгой ошибкой `SequenceOutOfRange`, или допустим возврат последнего состояния? | **Решение (решение координатора, не проверено по коду — утвердить пользователю)**: Строгая ошибка `Err(TimeTravelError::SequenceOutOfRange)`. Это предотвращает работу с невалидным будущим временем. |
| **2** | Part 01 | Почему процессы Claude Code были исключены из перечисления `AgentKind` в `AgentDetector`? | **Решение (решение координатора, не проверено по коду — утвердить пользователю)**: Вариант `ClaudeCode` включен в перечисление `AgentKind`. Процессы `claude.exe` детектируются наравне с другими агентами. |
| **3** | Part 02 | Является ли принудительное выставление `model_id = "unknown"` в `SessionDagAssembler` для живых баз OpenCode дефектом? | **Решение (решение координатора, не проверено по коду — утвердить пользователю)**: Да, это дефект. Реальное имя модели из базы обязано сохраняться в `session.model_id`. |
| **4** | Part 03 | Должен ли агрегатор Antigravity в `SessionAggregateResponse.subagents` возвращать полные объекты `AgentSession` для дочерних агентов? | **Решение (решение координатора, не проверено по коду — утвердить пользователю)**: Возвращаются базовые заголовки сессий, а полный массив событий дочернего агента загружается клиентом лениво по ID. |
| **5** | Part 04 | Планируется ли интеграция `CotSynthesizer` в потоки рассуждений Claude Code и Cline? | **Решение (решение координатора, не проверено по коду — утвердить пользователю)**: Да, `CotSynthesizer` должен вызываться во всех адаптерах при обнаружении блоков мыслей модели. |
| **6** | Part 05 / 07 | Каков архитектурный статус `DeceptionWalSubscriber`? | **Открытый вопрос**: В текущей архитектуре анализ диффов вызывается через `check_tool_execution` супервизора и ad-hoc IPC. Самостоятельный потоковый подписчик является дубликатом. |
| **7** | Part 06 | Должен ли метод `evaluate_cot` прогонять полный конвейер слоев диффов (включая L3 и L5)? | **Решение (решение координатора, не проверено по коду — утвердить пользователю)**: Для виртуального файла `<thought>` должны вызываться целевой слой L4 и L0, а анализ энтропии L3 и синтаксиса L5 — маскироваться. |
| **8** | Part 07 | Как организовать сквозную навигацию deep-link при клике на нативный тост WinRT Windows? | **Открытый вопрос**: Требуется реализация перехвата аргументов активации приложения при старте или через именованный пайп второго экземпляра процесса. |
| **9** | Part 08 | Достаточно ли прав `core:default` в `capabilities/default.json` для production сборки Tauri v2? | **Решение (решение координатора, не проверено по коду — утвердить пользователю)**: Да, для базового ядра достаточно `core:default`. При добавлении официальных плагинов Tauri permissions манифест расширяется. |
| **10** | Part 08 | Нужно ли восстанавливать логику для dotfiles в пустом блоке `commands/export.rs:106-110`? | **Решение (решение координатора, не проверено по коду — утвердить пользователю)**: Пустой блок удаляется. Допустимые конфигурационные файлы (`.gitignore`, `.env`) обрабатываются через существующий белый список расширений. |
| **11** | Part 09 | Архитектурная чистота: тип `SlopDiagnosticReport` импортируется в IPC-шлюз из каталога UI-компонентов. | **Решение (решение координатора, не проверено по коду — утвердить пользователю)**: Контракты отчетов Anti-Slop выносятся в `src/domain/antiSlopTypes.ts`, устраняя обратную зависимость сервисов от UI. |
| **12** | Part 10 | Единый источник истины видов шагов: `contracts/stepKinds.json` vs `domain/stepKind.ts`. | **Решение (решение координатора, не проверено по коду — утвердить пользователю)**: Каноническим контрактом объявлен `src/contracts/stepKinds.json`. TypeScript модуль `stepKind.ts` импортирует его как источник типов. |
| **13** | Part 10 / 11 | Двухуровневая дедупликация: риск повторного применения событий при сбросе `maxSeqRef` в длинных сессиях (>10k событий). | **Решение (не подтвердилось кодом — отклонено по результатам сверки)**: В DTO `AgentSession` поля `maxSequenceId` нет. Метод `reset()` в Zustand-хранилище очищает всё состояние сессий при переключении. В `useLiveOpenCodeSync.ts` монотонность обеспечивается через `maxSeqRef`, который синхронно инициализируется максимальным `sequenceId` из полученного агрегата сессии до первого фонового опроса. |
| **14** | Part 10 | Нужно ли сохранять состояние открепленных окон (`detachedAgentIds`) в `sessionStorage`? | **Решение (решение координатора, не проверено по коду — утвердить пользователю)**: Нет, надежнее опрашивать реально открытые окна через Tauri API `WebviewWindow.getByLabel` при монтировании хука. |
| **15** | Part 12 | Достаточен ли таймаут 50 мс для автофокуса поиска в `SessionSelector`? | **Решение (решение координатора, не проверено по коду — утвердить пользователю)**: Автофокус должен привязываться к окончанию анимации раскрытия дропдауна через `requestAnimationFrame`. |
| **16** | Part 13 / 16 | Разделение владения файлом `cotExporter.ts`: Part 13 импортирует из него утилиты форматирования. | **Решение (решение координатора, не проверено по коду — утвердить пользователю)**: Общие функции форматирования времени выносятся в `src/utils/time.ts`. |
| **17** | Part 14 | Источник реальных вех сжатия `CompactionMilestone[]`: стор пока передает пустой массив `[]`. | **Открытый вопрос**: Требуется агрегировать события `CompactionOccurred` в отдельный массив `compactions: CompactionRecord[]` внутри `useAgentStore`. |
| **18** | Part 15 | Назначение IPC-команды `audit_code_diff_adhoc`: используется ли она в интерфейсе? | **Решение (решение координатора, не проверено по коду — утвердить пользователю)**: Команда используется для интеграционного тестирования и готова для добавления кнопки «Проверить произвольный diff» в UI. |
| **19** | Part 16 | Нарушение слоев: `agentEventReducer.ts` импортирует `formatTimestamp` из UI-компонента `cotExporter`. | **Решение (решение координатора, не проверено по коду — утвердить пользователю)**: Функция форматирования времени выносится в независимый модуль `src/utils/time.ts`. |
| **20** | Part 17 | Лейбл активной БД в статус-баре для Claude Code: выводится `'opencode.db'` или `'Local Storage'`. | **Решение (скорректировано по результатам сверки с кодом — утвердить пользователю)**: Для сессий Claude Code выводить лейбл `'claude-transcripts.jsonl'`, а для Antigravity — `'conversations.db / protobuf'` (Antigravity является средой Google и сохраняет данные в `conversations/*.db` и `conversation_summaries.db`, база `state.vscdb` не используется). |
| **21** | Part 17 | Поллинг конфликтов роя каждые 10 секунд с окном `0`: запланирован ли переход на инкрементальный опрос? | **Открытый вопрос**: При росте числа субагентов до сотен опрос с окном 30 секунд создаст избыточную нагрузку; потребуется передача метки `since_ms`. |

---

### 11.2. Межмодульные противоречия между частями

1. **Разнобой в поведении IPC-шлюзов вне окружения Tauri WebView (Part 09 vs Part 10 vs Part 15)**:
   - *Противоречие*: В `deceptionIpc.ts` слушатели при отсутствии Tauri выбрасывают фатальные исключения `throw new Error(...)` по принципу Fail Loudly, а в `notificationIpc.ts` тихо возвращают пустышку `() => {}`.
   - *Принятое решение (решение координатора, не проверено по коду — утвердить пользователю)*: Для аналитических модулей безопасности (`deceptionIpc`, `antiSlopIpc`) действует строгий Fail Loudly (запрет фиктивных данных). Для фоновых системных логов и иконки трея допускается безопасный no-op для стабильной работы изолированных веб-тестов.
2. **Несогласованность шкал критичности `DeceptionSeverity` (Part 05 vs Part 09)**:
   - *Противоречие*: В Rust перечисление `DeceptionSeverity` строго 4-уровневое (`Info`, `Warning`, `High`, `Critical`), а в TypeScript объявлена 5-уровневая шкала с уровнем `'notice'`.
   - *Принятое решение (решение координатора, не проверено по коду — утвердить пользователю)*: На бэкенде Rust шкала остается 4-уровневой. Уровень `'notice'` формируется исключительно на клиенте в UI-маппере для визуального выделения событий с низким композитным риском ($25\% \le \text{risk} < 50\%$).
3. **Рассинхронизация весов и названий слоев детектора обмана (Part 05, Part 06 vs Part 08, Part 15)**:
   - *Противоречие*: В `commands/deception.rs` возвращался дефолтный радар с весами L5=0.10, L6=0.10 и именем `"Honeypot & Canary Traps"`, а движки слоев использовали веса L5=0.15, L6=0.20 и имя `"Layer 6: Canary Trap Engine"`.
   - *Принятое решение (скорректировано по результатам сверки с кодом — утвердить пользователю)*: Зафиксированы единые канонические параметры везде: веса, строго нормализованные на 1.00 (L0: 0.10, L1: 0.20, L2: 0.20, L3: 0.15, L4: 0.15, L5: 0.10, L6: 0.10), имя L6 в бэкенде — `"Layer 6: Canary Trap Engine"`, в UI — `'Layer 6: Honeypot & Canary Trap'`. Ранее предложенный вектор с весами, суммирующимися в 1.25, отвергнут, так как нарушал инвариант Confidence Engine $\sum w_i = 1.00$.
4. **Формат и источник данных в модальном окне экспорта (Part 08, Part 16 vs Part 17)**:
   - *Противоречие*: Бэкенд Rust отдает плоскую каноническую структуру отчета без вложенного объекта `metrics`, а модальное окно принимало проп `metrics` из `AppModals`, но затеняло его `_metrics` и повторно запрашивало бэкенд.
   - *Принятое решение (решение координатора, не проверено по коду — утвердить пользователю)*: Проп `metrics` удален из дерева компонентов. Модальное окно использует данные единого нормализованного снимка сессии от бэкенда Rust.
5. **Противоречие в механизме событий стагнации и обмана (Part 06, Part 07 vs Part 15, Part 17)**:
   - *Противоречие*: Фоновый супервизор оценивал шаги, но не транслировал события `deception:radar-updated` в шину Tauri.
   - *Принятое решение (решение координатора, не проверено по коду — утвердить пользователю)*: Супервизор `StagnationWatcherService` обязан эмиттировать события `deception:radar-updated` и `deception:critical-hazard` в шину Tauri при завершении каждого шага модификации кода.
6. **Разнобой в передаче типов шагов между адаптерами и фасадом (Part 01, Part 04 vs Part 08, Part 10)**:
   - *Противоречие*: Адаптер Claude Code возвращает полиморфные `Vec<AgentEvent>`, а адаптеры Cline, Roo-Code и Cursor возвращали плоские `Vec<StepCard>`, которые фасад безусловно заворачивал в `StepCompleted`.
   - *Принятое решение (решение координатора, не проверено по коду — утвердить пользователю)*: Универсальный фасад `universal.rs` обязан транслировать шаги с учетом их реального статуса (`StepStarted` для незавершенных, `StepCompleted` для готовых), поддерживая события `ApiErrorRetry` при наличии ошибок рантайма.

---

## 12. Детальные спецификации модулей

Детальные спецификации модулей вынесены в отдельные документы в каталоге `spec/parts/`. Ниже приведена таблица соответствия модулей и подсистем файлам спецификации:

| Модуль / Подсистема | Файл спецификации | Описание содержания |
|---|---|---|
| Backend Core | [`spec/parts/part01_backend_core.md`](file:///f:/AI/Verification/spec/parts/part01_backend_core.md) | Storage WAL, Win32 FS & Low-Level Streaming |
| Ingestion: OpenCode | [`spec/parts/part02_ingestion_opencode.md`](file:///f:/AI/Verification/spec/parts/part02_ingestion_opencode.md) | Ingestion Adapter: OpenCode (WAL & JSON Import) |
| Ingestion: Antigravity | [`spec/parts/part03_antigravity_protobuf.md`](file:///f:/AI/Verification/spec/parts/part03_antigravity_protobuf.md) | Ingestion Adapter: Antigravity & Protobuf Wire-Format |
| Ingestion: Claude, Cline, Cursor | [`spec/parts/part04_ingestion_claude_cline_cursor.md`](file:///f:/AI/Verification/spec/parts/part04_ingestion_claude_cline_cursor.md) | Ingestion Adapters: Claude Code, Cline, Roo-Code, Cursor |
| Deception Detector: Core & L0–L2 | [`spec/parts/part05_deception_detector_core_l0_l2.md`](file:///f:/AI/Verification/spec/parts/part05_deception_detector_core_l0_l2.md) | Deception Detector: Engine Core & Layers 0–2 (Lexical, AST, Sandbox) |
| Deception Detector: L3–L6 | [`spec/parts/part06_deception_layers_3_6.md`](file:///f:/AI/Verification/spec/parts/part06_deception_layers_3_6.md) | Deception Detector: Layers 3–6 (Statistical, Semantic, Blind Diff, Canary) |
| Diagnostics & Notifications | [`spec/parts/part07_diagnostics_notifications.md`](file:///f:/AI/Verification/spec/parts/part07_diagnostics_notifications.md) | Diagnostics & Notifications: Anti-Slop, Swarm Conflict, Tray & WinRT |
| Backend App & IPC | [`spec/parts/part08_backend_app.md`](file:///f:/AI/Verification/spec/parts/part08_backend_app.md) | Backend App: Tauri IPC Commands, Export Subsystem & Capabilities |
| Frontend Foundation | [`spec/parts/part09_frontend_foundation.md`](file:///f:/AI/Verification/spec/parts/part09_frontend_foundation.md) | Frontend Foundation: Domain Types, IPC Bridge, Logger & Fixtures |
| Frontend State | [`spec/parts/part10_frontend_state.md`](file:///f:/AI/Verification/spec/parts/part10_frontend_state.md) | Frontend State: Zustand Stores, Reducers & Step Contracts |
| Frontend Hooks | [`spec/parts/part11_frontend_hooks.md`](file:///f:/AI/Verification/spec/parts/part11_frontend_hooks.md) | Frontend Hooks: Live Sync, Telemetry, Autoscroll & Windowing |
| UI Shell: Grid & Tiles | [`spec/parts/part12_ui_shell_session_grid.md`](file:///f:/AI/Verification/spec/parts/part12_ui_shell_session_grid.md) | UI Shell: Session Selector, Multi-Agent Grid & Tiles |
| UI Stream: Terminal & CoT | [`spec/parts/part13_ui_stream_terminal_cot.md`](file:///f:/AI/Verification/spec/parts/part13_ui_stream_terminal_cot.md) | UI Stream: Virtual Terminal & Chain-of-Thought (CoT) Viewer |
| UI Inspection & Replay | [`spec/parts/part14_ui_inspection_replay.md`](file:///f:/AI/Verification/spec/parts/part14_ui_inspection_replay.md) | UI Inspection: Cumulative Diff Viewer, Time-Travel & Telemetry Radars |
| UI Deception & Diagnostics | [`spec/parts/part15_ui_deception_diagnostics.md`](file:///f:/AI/Verification/spec/parts/part15_ui_deception_diagnostics.md) | UI Deception & Diagnostics: Radar, Layer Drawer & Bottom Panel |
| UI Audit & Export | [`spec/parts/part16_ui_audit_export.md`](file:///f:/AI/Verification/spec/parts/part16_ui_audit_export.md) | UI Audit & Export: Multi-Format Report Generator, Modal & CoT Exporter |
| UI Shell & Popouts | [`spec/parts/part17_ui_shell_popouts.md`](file:///f:/AI/Verification/spec/parts/part17_ui_shell_popouts.md) | UI Shell & Popouts: App Root, Detached Popout Windows & Modals |
