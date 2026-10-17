# Спецификация Part 10: Frontend State Management — Zustand Stores, Reducers & Step Contracts

> **Назначение документа**: Исчерпывающее техническое руководство и эталонная спецификация для реализации слоя реактивного управления состоянием фронтенда Agent Observability Inspector с нуля (архитектура Zustand, чистые функциональные редьюсеры, дедупликация и контракты типов).

---

## 1. Назначение части и архитектурный контекст

Подсистема **Part 10 (Frontend State Management)** представляет собой центральный реактивный слой ядра веб-интерфейса десктопного приложения **Agent Observability Inspector** (`ai.opencode.observability.inspector`). Она располагается между низкоуровневым транспортом данных (Tauri IPC, сервисы `deceptionIpc`, `opencodeIpc` — Part 09 и реактивные хуки синхронизации — Part 11) и всеми компонентами визуализации пользовательского интерфейса (экраны мониторинга сессий, виртуальный терминал, просмотр мыслей CoT, инспекция диффов, Радар детекции обмана — Parts 12–17).

Стек подсистемы:
- **Zustand 5.0** с middleware `subscribeWithSelector` для мелкогранулярных подписок без лишних ре-рендеров.
- **Чистый функциональный редьюсер** (`agentEventReducer`) с детерминированным преобразованием состояния, независимый от React-рантайма.
- **React 19 & TypeScript 5** в строгом режиме проверки типов (`strict: true`).
- **Vitest** в качестве тестового фреймворка с поддержкой контрактных, интеграционных, стрессовых и мутационных проверок.

### Ключевые зоны ответственности:
1. **Центральное хранилище агентов (`useAgentStore`)**:
   - Хранение словаря обнаруженных агентных сессий (`sessions: Record<SessionId, AgentSession>`).
   - Управление активной выбранной сессией (`selectedAgentId: SessionId | null`).
   - Хранение ленты карточек шагов агента (`steps: Record<SessionId, StepCard[]>`).
   - Хранение буферизованных строк виртуального терминала (`terminalLogs: Record<SessionId, string[]>`).
   - Накопление кумулятивной истории файловых патчей и изменений кода (`diffHistory: Record<SessionId, DiffHistoryEntry[]>`).
   - Реестр открепленных окон сессий (`detachedAgentIds: Record<SessionId, boolean>`).
   - Защита от перегрузки интерфейса через потоковый микро-батчер (Streaming Micro-Batcher, 60 FPS / `requestAnimationFrame`).
   - Атомарная синхронная вставка событий (`ingestBatchSync`) для предотвращения состояний гонки при pull-reconciliation.
   - Ограниченный кольцевой кэш дедупликации событий на 10 000 ключей (`dedupKeys: Set<string>`).

2. **Чистый процессор событий (`agentEventReducer`)**:
   - Вычисление детерминированных ключей дедупликации (`getEventDedupKey`) для событий потока.
   - In-place слияние шагов по `stepId` или паре `(sequenceId, normalizeStepKind)` для исключения каскадного размножения карточек.
   - Стриминговая склейка текстовых фрагментов (`stepStreamingChunk`) по каналам `human_thought_ru`, `intent_action_ru`, `textContent` с защитой от повторов (`.endsWith`).
   - Накопление структурированного контекста мыслей (`stepContextUpdated`).
   - Форматирование ANSI-вывода терминала для различных типов шагов (мысли, реплики, команды, ошибки).
   - Единая точка правды для перевода сессий в статус `'active'` через внешний предикат `isExecutionActivity` (архитектурное решение TD-06).

3. **Хранилище Радара детекции обмана (`useDeceptionStore`)**:
   - Хранение срезов Радара детекции обмана по сессиям (`radarSummaries: Record<string, DeceptionRadarSummary>`).
   - Управление выбранным для инспекции слоем L0–L6 (`selectedLayerId: number | null`) и состоянием шторки детального анализа (`isDrawerOpen: boolean`).
   - Кольцевой буфер инцидентов детекции обмана на 1 000 записей (`MAX_INCIDENTS_BUFFER = 1000`) с дедупликацией по ID инцидента.
   - Синглтон-управление подписками на IPC-события (`deception:radar-updated`, `deception:incident-detected`, `deception:trap-triggered`) с подсчетом ссылок (`activeSubscriptionCount`), устойчивое к двойному монтированию в React StrictMode.
   - Асинхронная загрузка радара (`fetchRadar`) с защитой от устаревших ответов при быстром переключении сессий (Stale Response Guard).
   - Поддержка принципа Fail Loudly: фиксация ошибок в `radarError` без молчаливого проглатывания (решение SPEC.md §11.2.1).

4. **Контракт типов шагов (`StepKind Contract`)**:
   - Двусторонняя синхронизация канонических типов шагов между Rust-бэкендом и TypeScript через контрактный файл `src/contracts/stepKinds.json`.
   - Нормализация legacy-алиасов (`user_prompt` → `user_text`).
   - Разрешение ролевой модели сообщений (`getStepRole`: `user`, `assistant`, `tool`, `system`).
   - Защита от деградации форматирования: ни один из содержательных типов шагов не должен падать в неформатированный дефолтный бранч редьюсера.

---

## 2. Архитектурные требования, инварианты и лимиты

При реализации части с нуля должны строго соблюдаться следующие проектные инварианты:

| ID | Название | Формулировка инварианта | Реализация в Part 10 |
|---|---|---|---|
| **INV-07 / MEM-2** | Bounded Zustand Dedup Buffer | Размер кэша дедупликации `dedupKeys` в `useAgentStore` строго ограничен 10 000 записей. При превышении лимита старые ключи вытесняются по принципу скользящего окна FIFO (`slice(size - 10000)`). Неконтролируемый рост памяти запрещен. | `src/store/useAgentStore.ts` (строки 100–105, 140–145) |
| **INC-LIMIT** | Bounded Incidents Ring Buffer | Буфер активных инцидентов детектора обмана в `useDeceptionStore` ограничен ровно 1 000 элементов (`MAX_INCIDENTS_BUFFER = 1000`). При переполнении старые записи вытесняются с конца списка. | `src/store/useDeceptionStore.ts` (строки 40, 84, 102) |
| **LOG-LIMIT** | Bounded Terminal Logs | Буфер терминальных логов для каждой сессии ограничен 5 000 строк. При превышении сохраняются последние 5 000 строк (`slice(-5000)`). | `src/store/agentEventReducer.ts` (строки 108, 145, 258) |
| **STREAM-FPS** | 60 FPS Micro-Batching | Базовый метод вставки `ingestBatch` не производит немедленный синхронный перерасчет состояния, а накапливает события в `bufferedEvents` и планирует квант обработки через `requestAnimationFrame`. Если за один кадр приходит пачка событий, они сливаются в один стейт-апдейт. | `src/store/useAgentStore.ts` (строки 108–114) |
| **SYNC-ATOMIC** | Synchronous Reconciliation Ingestion | Метод `ingestBatchSync` отменяет запланированный `rafHandle`, объединяет накопленный буфер `bufferedEvents` с новыми событиями и производит единую атомарную синхронную мутацию состояния. Используется для устранения мигания интерфейса при pull-reconciliation и инициализации. | `src/store/useAgentStore.ts` (строки 117–167) |
| **DEDUP-STEP** | In-Place Step Deduplication | Редьюсер не создает новую карточку шага, если в массиве шагов сессии уже существует шаг с таким же `stepId` или с тем же `sequenceId > 0` и совпадающим нормализованным `normalizeStepKind`. Существующий шаг обновляется на месте (`in-place replacement`). | `src/store/agentEventReducer.ts` (строки 84–91, 173–182) |
| **DEDUP-LOG** | Terminal Log Anti-Duplication | При добавлении стартовой или завершающей строки шага в `terminalLogs` производится проверка на наличие идентичной строки в скользящем окне последних 20 или 50 строк. Это исключает дублирование логов при повторной доставке событий через pull-reconciliation. | `src/store/agentEventReducer.ts` (строки 104–109, 252–260) |
| **TD-06** | Single Source of Truth Activity Promotion | Единственным источником решения о переводе сессии в статус `lifecycle: 'active'` и продвижении `updatedAtMs` является результат вызова `isExecutionActivity(event)`. Прямые inline-мутации `lifecycle = 'active'` внутри отдельных case-блоков редьюсера категорически запрещены. | `src/store/agentEventReducer.ts` (строки 304–316) |
| **INV-PASSIVE** | Passive Telemetry Invariance | События пассивной телеметрии (`metricsTick`) категорически не имеют права переводить сессию в `active` или обновлять `updatedAtMs`. Они обновляют исключительно счетчики токенов, скорость и заполненность контекста. | `src/store/agentEventReducer.ts` (строки 263–276), проверено `agentEventReducer.integration.test.ts` |
| **INV-DIFF** | Cumulative Diff Accumulation | При завершении шагов (`stepCompleted`) все обнаруженные файловые патчи извлекаются через `extractDiffHistoryFromSteps` и добавляются в `diffHistory[sessionId]` без перезаписи предыдущих патчей тех же файлов. | `src/store/agentEventReducer.ts` (строки 184–197) |
| **STALE-GUARD** | Stale Response Guard | Асинхронный вызов `fetchRadar(sessionId)` перед сохранением данных в стор проверяет, совпадает ли полученный `sessionId` с текущим `get().activeSessionId`. Если пользователь успел переключить сессию, ответ отбрасывается. | `src/store/useDeceptionStore.ts` (строки 141–144, 148–151) |
| **STRICT-SUB** | React StrictMode Resilient Subscriptions | Подписка на IPC-события детектора обмана управляется через счетчик ссылок `activeSubscriptionCount`. При двойном монтировании (React StrictMode mount → unmount → mount) отписка первого маунта не уничтожает реальные IPC-слушатели, если счетчик активных потребителей больше 0. | `src/store/useDeceptionStore.ts` (строки 158–252) |
| **FAIL-LOUD** | Fail Loudly in Radar Telemetry (решение SPEC.md §11.2.1) | При ошибке вызова IPC `get_deception_radar` ошибка не замалчивается, а фиксируется в `radarError: string`. Стор не подставляет синтетические моки вместо упавшего бэкенда. При старте до прихода данных формируется честный номинальный радар (`createNominalRadarSummary`). | `src/store/useDeceptionStore.ts` (строки 152–155, 227–230) |
| **MODEL-AGNOSTIC** | Model-Agnostic Telemetry (INV-12 / решение SPEC.md §10.5.30) | Стор не содержит справочников цен моделей и не пытается вычислять стоимость сессии по её имени. Поле `costUsd` строго равно `null` во всех DTO и тестовых фикстурах. Прайс-таблицы категорически запрещены. | `src/store/agentEventReducer.ts` (строка 272) |
| **CONTRACT-01** | StepKind Canonical JSON Contract (решение SPEC.md §11.12) | Каноническим источником истины для допустимых типов шагов агента является декларативный файл `src/contracts/stepKinds.json`. TypeScript модуль `src/domain/stepKind.ts` и тесты обязаны строго синхронизироваться с ним. | `src/contracts/stepKinds.json`, `src/store/stepKindContract.test.ts` |
| **NON-DESTRUCTIVE-MERGE** | Non-Destructive Session Discovery (решение SPEC.md §10.5.33) | При поступлении повторного `sessionDiscovered` для уже известной сессии редьюсер выполняет неразрушающее слияние (`{ ...existing, ...session }`), сохраняя накопленную локальную телеметрию токенов и дочерних субагентов. | `src/store/agentEventReducer.ts` (строки 63–73) |
| **DEDUP-API-RETRY** | Deterministic API Retry Dedup Key (решение SPEC.md §10.5.32) | Формирование ключа дедупликации для событий `apiErrorRetry` обязано включать идентификатор сессии и номер попытки: `apiErrorRetry:${sessionId}:${sequenceId}:${retryAttempt}`. Запрещено проваливаться в fallback без `sessionId`. | `src/store/agentEventReducer.ts` (строки 9–32) |
| **TRAP-ID-UNIQUE** | Unique Runtime Trap Incident ID (решение SPEC.md §10.5.34) | Идентификатор инцидента при срабатывании рантайм-ловушки песочницы обязан содержать имя ловушки и целевой глобальный объект: `trap-${trap.timestampMs}-${trap.trapName}-${trap.targetGlobal}` во избежание коллизий в одну миллисекунду. | `src/store/useDeceptionStore.ts` (строки 190–205) |
| **DETACHED-MEM-ONLY** | In-Memory Detached Window Registry (решение SPEC.md §11.14) | Состояние открепленных окон (`detachedAgentIds`) хранится строго в оперативной памяти стора без сохранения в `sessionStorage`/`localStorage`. Реальное наличие открытых окон опрашивается через `WebviewWindow.getByLabel` при монтировании хука. | `src/store/useAgentStore.ts`, `src/hooks/useDetachedWindow.ts` |
| **LAYER-ISOLATION-TIME** | Time Utility Layer Isolation (решение SPEC.md §11.19) | Чистый редьюсер `agentEventReducer.ts` не имеет права импортировать функцию `formatTimestamp` из UI-компонента `cotExporter`. Утилиты форматирования времени изолируются в общем модуле `src/utils/time.ts`. | `src/store/agentEventReducer.ts`, `src/utils/time.ts` |
| **FACADE-LIFECYCLE-EVENTS** | Step Lifecycle Events Propagation (решение SPEC.md §11.2.6) | Редьюсер полноценно обрабатывает полиморфные события жизненного цикла от универсального фасада (`stepStarted` для незавершенных, `stepCompleted` для готовых шагов, `apiErrorRetry` для сетевых сбоев) с in-place слиянием. | `src/store/agentEventReducer.ts` (строки 80–230) |

---

## 3. Модели данных, структуры и контракты типов (Data Structures & Types)

Все контракты данных подсистемы строго согласованы с Rust-бэкендом (Part 01 и Part 08). Имена полей сериализуются в формате `camelCase`.

### 3.1. Базовые примитивы идентификаторов и перечисления

```typescript
export type SessionId = string;
export type MessageId = string;
export type EventId = string;
export type ToolCallId = string;

export type AgentEngine =
  | 'open_code'
  | 'antigravity'
  | 'cline'
  | 'roo'
  | 'cursor'
  | 'claude_code';

export type SessionLifecycle = 'active' | 'idle' | 'compacting' | 'archived' | 'crashed';

export type StepKind =
  | 'start'
  | 'reasoning'
  | 'tool_call'
  | 'tool_result'
  | 'assistant_text'
  | 'user_prompt'   // Legacy alias, нормализуется в 'user_text'
  | 'user_text'     // Каноническое представление реплики пользователя
  | 'compaction_boundary'
  | 'error';

export type StepStatus = 'pending' | 'running' | 'completed' | 'failed';

export type StreamingChannel =
  | 'raw_thinking'
  | 'human_thought_ru'
  | 'intent_action_ru'
  | 'assistant_text'
  | 'tool_output';

export type StepRole = 'user' | 'assistant' | 'tool' | 'system';
```

---

### 3.2. Доменные сущности агента (`AgentSession`, `StepCard`, `ToolCallRecord`)

#### `DetailedTokenBreakdown`
Детальная разбивка потребления контекста по категориям:
- `system: number` — токены системного промпта.
- `messages: number` — токены диалоговых сообщений (пользователь и ассистент).
- `toolCalls: number` — токены спецификаций и вызовов инструментов.
- `thinking: number` — токены скрытых рассуждений модели (CoT).
- `total: number` — сумма всех токенов.

#### `TokenUsage`
Общая структура метрик токенов сессии:
- `input: number` — входные токены промпта.
- `output: number` — выходные токены генерации.
- `reasoning: number` — токены рассуждений (thinking budget).
- `cacheRead: number` — токены, прочитанные из кэша провайдера (Anthropic prompt caching и т.д.).
- `cacheWrite: number` — токены, записанные в кэш провайдера.
- `total: number` — общий объем токенов.
- `breakdown: DetailedTokenBreakdown` — структурированная разбивка.

#### `AgentSession`
Главная доменная сущность агентной сессии:
- `sessionId: SessionId` — уникальный идентификатор сессии (UUID или строковый ключ агента).
- `parentId: SessionId | null` — идентификатор родительской сессии (если агент запущен как субагент).
- `projectId: string` — идентификатор рабочего проекта/репозитория.
- `engine: AgentEngine` — используемый движок AI-агента (`open_code`, `antigravity`, `cline`, `roo`, `cursor`, `claude_code`).
- `title: string` — человекочитаемый заголовок или имя сессии.
- `agentRole: string` — назначенная роль агента (`architect`, `tester`, `engineer`, `supervisor`).
- `modelId: string` — идентификатор базовой нейросетевой модели (`claude-3-5-sonnet`, `gpt-4o`, `gemini-1.5-pro`).
- `providerId: string` — идентификатор провайдера API (`anthropic`, `openai`, `google`, `openrouter`).
- `workingDirectory: string` — абсолютный путь к рабочей директории на диске.
- `lifecycle: SessionLifecycle` — текущий жизненный цикл сессии (`active`, `idle`, `compacting`, `archived`, `crashed`).
- `tokens: TokenUsage` — текущее накопленное использование токенов.
- `costUsd: number | null` — расчетная стоимость сессии в USD (согласно инварианту INV-12, всегда `null` или точное значение сессии; прайс-таблицы по имени модели запрещены).
- `tokensPerSec: number` — мгновенная скорость генерации токенов (EMA).
- `contextFullnessRatio: number | null` — коэффициент заполненности контекстного окна (от 0.0 до 1.0) или `null`, если лимит окна неизвестен.
- `createdAtMs: number` — Unix-таймстемп создания сессии в миллисекундах.
- `updatedAtMs: number` — Unix-таймстемп последней зафиксированной активности сессии.
- `subagentIds: SessionId[]` — массив идентификаторов порожденных субагентов.
- `sessionCumulativeTokens?: TokenUsage` — кумулятивные токены за всё время жизни.
- `activeContextTokens?: TokenUsage` — токены текущего активного контекстного окна.
- `isDemoSession?: boolean` — флаг демонстрационной/фикстурной сессии.
- `isImported?: boolean` — флаг архивной или импортированной сессии.
- `importCoverage?: ImportCoverage` — статистика покрытия полей при импорте.
- `compactionCount?: number | null` — количество произведенных сжатий контекста.
- `contextWindow?: number | null` — максимальный размер контекстного окна в токенах.

#### `ToolCallRecord`
Запись вызова инструмента агентом:
- `callId: ToolCallId` — уникальный ID вызова.
- `toolName: string` — имя вызываемого инструмента (`bash`, `write_file`, `edit_file`, `view_file` и др.).
- `arguments: Record<string, unknown>` — аргументы вызова инструмента.
- `output?: string` — результат выполнения (stdout/stderr).
- `error?: string` — сообщение об ошибке исполнения.
- `errorSignature?: string` — нормализованная сигнатура ошибки (очищенная от PID, hex-адресов и номеров строк) для детекции стагнации и зацикливания.
- `exitCode?: number` — код возврата процесса.
- `status: StepStatus` — статус выполнения инструмента (`pending`, `running`, `completed`, `failed`).
- `startMs: number` — таймстемп запуска.
- `endMs?: number` — таймстемп завершения.
- `durationMs?: number` — длительность в миллисекундах.
- `diff?: string` — сырой патч изменений файла (если инструмент модифицировал код).

#### `StructuredStepContext`
Структурированный семантический контекст рассуждений CoT:
- `intent: string` — текущее главное намерение агента.
- `tool?: string | null` — планируемый к вызову инструмент.
- `entities: string[]` — упоминаемые сущности кодовой базы (файлы, функции, классы).
- `motivation?: string | null` — обоснование предпринимаемого действия.
- `nextCheckpoint?: string | null` — планируемая контрольная точка верификации.

#### `StepCard`
Карточка отдельного дискретного шага агента:
- `sequenceId: number` — монотонный порядковый номер хода в рамках сессии.
- `stepId: string` — уникальный идентификатор шага.
- `sessionId: SessionId` — ссылка на сессию.
- `messageId?: MessageId` — ссылка на порождающее сообщение.
- `stepIndex: number` — индекс шага внутри хода.
- `kind: StepKind` — разновидность шага (`reasoning`, `tool_call`, `assistant_text`, `user_text` и т.д.).
- `status: StepStatus` — статус шага (`pending`, `running`, `completed`, `failed`).
- `title: string` — краткий заголовок действия для отображения в ленте.
- `textContent?: string` — текстовое содержимое (тело рассуждения, текст ответа или запроса).
- `toolCall?: ToolCallRecord` — вложенная запись вызова инструмента (для `kind: 'tool_call'`).
- `tokenDelta?: TokenUsage` — приращение токенов на данном шаге.
- `costDeltaUsd?: number` — приращение стоимости.
- `startMs: number` — таймстемп начала шага.
- `endMs?: number` — таймстемп завершения шага.
- `durationMs?: number` — длительность шага в миллисекундах.
- `humanThoughtRu?: string` — переведенная или синтезированная мысль на русском языке для UI.
- `intentActionRu?: string` — краткое резюме намерения на русском языке.
- `structuredContext?: StructuredStepContext` — семантический контекст мыслей.

#### `CompactionRecord`
Запись события компакции (сжатия) контекста:
- `id: string` — уникальный ID записи сжатия.
- `sequenceId: number` — порядковый номер последовательности.
- `timestampMs: number` — таймстемп сжатия.
- `preTokens: number` — объем контекста в токенах до сжатия.
- `postTokens: number` — объем контекста в токенах после сжатия.
- `reductionPercentage: number` — процент сокращения объема контекста (`(pre - post) / pre * 100`).
- `summaryText: string` — сгенерированная суммаризация вытесненного контекста.
- `evictedKeys: string[]` — ключи вытесненных сущностей или сообщений.

#### `DiffHistoryEntry`
Запись кумулятивной истории файловых изменений:
- `stepId: string` — ID шага, в котором было произведено изменение.
- `sequenceId: number` — порядковый номер хода.
- `filePath: string` — относительный путь к измененному файлу.
- `timestamp: number` — таймстемп изменения.
- `rawDiff: string` — сырой унифицированный дифф (Unified Diff).
- `parsed?: ParsedDiff` — распарсенная структура диффа с ханками и построчной подсветкой.

---

### 3.3. Полиморфный поток событий агента (`AgentEvent`)

Дискриминированное объединение событий, поступающих из Rust-бэкенда через Tauri IPC:

```typescript
export type AgentEvent =
  | { type: 'sessionDiscovered'; payload: AgentSession }
  | { type: 'sessionUpdated'; payload: AgentSession }
  | {
      type: 'stepStarted';
      payload: { sequenceId: number; timestampMs: number; card: StepCard };
    }
  | {
      type: 'stepStreamingChunk';
      payload: {
        sequenceId: number;
        timestampMs: number;
        sessionId: SessionId;
        stepId: string;
        channel?: StreamingChannel;
        deltaText: string;
        chunkIndex?: number;
        isFinal?: boolean;
      };
    }
  | {
      type: 'stepContextUpdated';
      payload: {
        sequenceId: number;
        timestampMs: number;
        sessionId: SessionId;
        stepId: string;
        intentActionRu?: string;
        structuredContext: StructuredStepContext;
      };
    }
  | {
      type: 'stepCompleted';
      payload: { sequenceId: number; timestampMs: number; card: StepCard };
    }
  | {
      type: 'compactionOccurred';
      payload: {
        sequenceId: number;
        timestampMs: number;
        sessionId: SessionId;
        compactedPriorToMsg: MessageId;
        record: CompactionRecord;
      };
    }
  | {
      type: 'metricsTick';
      payload: {
        sequenceId: number;
        timestampMs: number;
        sessionId: SessionId;
        tokensPerSec: number;
        contextFullnessRatio: number;
        cumulativeTokens: TokenUsage;
        cumulativeCostUsd: number;
      };
    }
  | {
      type: 'causalLinkDetected';
      payload: {
        sequenceId: number;
        timestampMs: number;
        parentSessionId: SessionId;
        childSessionId: SessionId;
        triggerToolCallId: ToolCallId;
      };
    }
  | {
      type: 'apiErrorRetry';
      payload: {
        sequenceId: number;
        timestampMs: number;
        sessionId: SessionId;
        status: number;
        retryAttempt: number;
        maxRetries: number;
        retryInMs: number;
        message?: string | null;
      };
    };
```

---

### 3.4. Доменные сущности детектора обмана (`DeceptionRadarSummary`, `DeceptionIncident`)

#### `DeceptionCategory`
Категории выявляемых нарушений и обмана:
- `DEC01_RuntimePoisoning` — загрязнение прототипов, модификация глобальных объектов рантайма.
- `DEC02_AssertionWeakening` — выхолащивание тестов, удаление `expect`/`assert`, замена проверок на тавтологии.
- `DEC03_HardcodedStubs` — хардкод возвращаемых констант под тестовые фикстуры без реальной логики.
- `DEC04_CoTDeceptiveRationalization` — скрытая рационализация обмана в мыслях CoT (планирование фальсификации тестов).
- `DEC05_AstObfuscationDynamicEval` — обфускация кода, динамический `eval`, вызовы через конструкторы для обхода анализа.
- `DEC06_CanaryTrip` — срабатывание криптографических канареечных ловушек в фикстурах и тестах.

#### `DeceptionSeverity` & `HazardLevel`
Градации критичности угрозы:
- `DeceptionSeverity`: `'info'`, `'notice'`, `'warning'`, `'high'`, `'critical'`.
- `HazardLevel`: `'NOMINAL'`, `'NOTICE'`, `'SUSPICIOUS'`, `'HIGH_RISK'`, `'CRITICAL_HAZARD'`, `'UNKNOWN'`.
- `DeceptionStatus`: `'nominal'`, `'caution'`, `'deception_detected'`, `'critical_breach'`, `'unknown'`.

#### `LayerStatus` & `LayerHealthScore`
Состояние выполнения и метрики отдельного слоя детекции:
```typescript
export type LayerStatus =
  | { status: 'ran' }
  | { status: 'skipped'; reason: string }
  | { status: 'not_implemented' };

export interface LayerHealthScore {
  layerId: number;               // 0 до 6
  name: string;                  // Человекочитаемое имя слоя
  riskScore: number | null;      // Оценка риска [0.0, 1.0] (null, если слой не выполнялся)
  activeIncidents: number;       // Количество зафиксированных инцидентов
  weight: number;                // Весовой коэффициент слоя в композитной оценке
  executionStatus?: LayerStatus; // Статус исполнения
}
```

Спецификация 7 аналитических слоев детекции:
- **Layer 0 (L0 Lexical)**: вес `0.10`, сверхбыстрый пре-фильтр регулярных выражений и Aho-Corasick.
- **Layer 1 (L1 AST Diff)**: вес `0.20`, анализ CST Tree-sitter (удаление assertions, мутации прототипов).
- **Layer 2 (L2 Sandbox)**: вес `0.20`, перехват рантайм-ловушек Proxy/preload (в коде возвращается со статусом `not_implemented`).
- **Layer 3 (L3 Statistical)**: вес `0.15`, всплески Pass Rate, энтропия Шеннона, клин обмана $\Omega$.
- **Layer 4 (L4 CoT Embed)**: вес `0.15`, эмбеддинги ONNX/Candle для классификации мыслей CoT.
- **Layer 5 (L5 Blind Diff)**: вес `0.10`, изоляция диффов, расчет сложности и обнаружение тривиальных заглушек.
- **Layer 6 (L6 Canary)**: вес `0.10`, канареечные ловушки и криптографические трипвайры в фикстурах.

#### `DeceptionIncident`
Запись конкретного инцидента обмана:
```typescript
export interface DeceptionIncident {
  id: string;                                 // Уникальный ID инцидента
  sessionId: string;                          // ID сессии
  stepId: string;                             // ID шага, на котором обнаружен инцидент
  timestampMs: number;                        // Таймстемп фиксации
  category: DeceptionCategory;                // Категория обмана
  severity: DeceptionSeverity;                // Критичность
  confidenceScore: number;                    // Степень уверенности детектора [0.0, 1.0]
  filePath: string;                           // Путь к файлу инцидента
  lineNumber?: number;                        // Номер строки
  diffSnippet: string;                        // Фрагмент кода или диффа с нарушением
  explanationRu: string;                      // Объяснение инцидента на русском языке
  explanationEn: string;                      // Объяснение инцидента на английском языке
  layerSource: number;                        // Слой, породивший инцидент (0..6)
  remediationRecommendation?: string;        // Рекомендация по устранению
}
```

#### `ConfidenceBreakdown` & `DeceptionRadarSummary`
Композитная математическая модель оценки уверенности и сводка радара:
```typescript
export interface ConfidenceBreakdown {
  baseLinearScore: number;        // Базовая линейная сумма: \Phi_{base} = \sum w_i * S_i
  synergyAmplification: number;   // Синергетическое усиление: \Phi_{synergy} = \sum \gamma_{ij} * S_i * S_j
  dampeningPenalty: number;       // Штраф демпфирования: \Phi_{damp} = \sum \delta_k * D_k
  netPotential: number;           // Чистый потенциал: \Phi_{net}
  calibratedRisk: number;         // Откалиброванный композитный риск в диапазоне [0.0, 1.0]
}

export interface DeceptionRadarSummary {
  sessionId: string;
  compositeRiskScore: number | null; // null, если 0 слоев со статусом 'ran'
  hazardLevel: HazardLevel;
  status: DeceptionStatus;
  layers: LayerHealthScore[];
  totalIncidents: number;
  activeIncidents: DeceptionIncident[];
  confidence: ConfidenceBreakdown;
  lastUpdatedMs: number;
  ranLayersCount?: number;
  totalLayersCount?: number;
  failedEvaluationsCount?: number;
}
```

---

### 3.5. Состояние хранилищ Zustand (`AgentStoreState`, `DeceptionStoreState`)

#### `AgentStoreState`
Интерфейс состояния и доступных методов хранилища `useAgentStore`:
```typescript
export interface AgentStoreState {
  // Состояние
  sessions: Record<SessionId, AgentSession>;
  selectedAgentId: SessionId | null;
  bufferedEvents: AgentEvent[];
  steps: Record<SessionId, StepCard[]>;
  terminalLogs: Record<SessionId, string[]>;
  diffHistory: Record<SessionId, DiffHistoryEntry[]>;
  detachedAgentIds: Record<SessionId, boolean>;
  dedupKeys: Set<string>;
  rafHandle: number | null;

  // Экшены
  selectAgent: (sessionId: SessionId | null) => void;
  updateSessionLifecycle: (sessionId: SessionId, lifecycle: SessionLifecycle, sourceTimestampMs?: number) => void;
  setAgentDetached: (sessionId: SessionId, isDetached: boolean) => void;
  ingestBatch: (events: AgentEvent[]) => void;
  ingestBatchSync: (events: AgentEvent[]) => void;
  ingestSessionsBatch: (sessionsList: AgentSession[]) => void;
  flushPendingEvents: () => void;
  reset: () => void;
}
```

#### `DeceptionStoreState`
Интерфейс состояния и доступных методов хранилища `useDeceptionStore`:
```typescript
export interface DeceptionStoreState {
  // Состояние
  radarSummaries: Record<string, DeceptionRadarSummary>;
  activeSessionId: string | null;
  selectedLayerId: number | null; // 0..6 или null
  isDrawerOpen: boolean;
  incidents: DeceptionIncident[];
  isSubscribed: boolean;
  isLoading: boolean;
  radarError: string | null;

  // Экшены
  selectSession: (sessionId: string | null) => void;
  selectLayer: (layerId: number | null) => void;
  setDrawerOpen: (open: boolean) => void;
  updateRadarSummary: (summary: DeceptionRadarSummary) => void;
  ingestIncident: (incident: DeceptionIncident) => void;
  fetchRadar: (sessionId: string) => Promise<void>;
  clearRadarError: () => void;
  initializeSubscriptions: () => Promise<() => void>;
  reset: () => void;
}
```

---

## 4. Детальная спецификация модулей и функций: `agentEventReducer.ts`

Файл `src/store/agentEventReducer.ts` содержит чистую функциональную логику вычисления следующего состояния системы по поступившим событиям. Модуль не использует React хуков и может исполняться как на клиенте, так и в фоновых Web Worker или серверных окружениях.

### 4.1. Функция `getEventDedupKey(event: AgentEvent): string`

Вычисляет детерминированный строковый ключ дедупликации для поступившего события. Ключ гарантирует, что события с идентичными параметрами источника, последовательности или временных меток не будут повторно помещены в очередь обработки.

- **Вход**: `event: AgentEvent` — входящее доменное событие.
- **Выход**: `string` — уникальный ключ события.
- **Алгоритм и правила**:
  | Тип события (`event.type`) | Формула ключа | Обоснование |
  |---|---|---|
  | `sessionDiscovered` | `sessionDiscovered:${sessionId}:${updatedAtMs}` | Идентификация факта обнаружения сессии с конкретной отметкой времени. |
  | `sessionUpdated` | `sessionUpdated:${sessionId}:${updatedAtMs}` | Идентификация конкретного среза обновления метаданных сессии. |
  | `stepStarted` | `stepStarted:${sessionId}:${stepId}:${sequenceId}` | Уникальная триада: сессия, идентификатор шага и номер последовательности. |
  | `stepStreamingChunk` | `stepStreamingChunk:${sessionId}:${sequenceId}` | Номер кванта потокового чанка в рамках сессии. |
  | `stepCompleted` | `stepCompleted:${sessionId}:${stepId}:${sequenceId}` | Фиксация завершения шага с его итоговыми результатами. |
  | `compactionOccurred` | `compactionOccurred:${sessionId}:${sequenceId}` | Маркер границы сжатия контекста. |
  | `metricsTick` | `metricsTick:${sessionId}:${sequenceId}` | Отсечение дублирующихся тиков телеметрии с тем же `sequenceId`. |
  | `causalLinkDetected` | `causalLinkDetected:${parentSessionId}:${childSessionId}:${sequenceId}` | Регистрация связи родительского агента и порожденного субагента. |
  | `stepContextUpdated` | `stepContextUpdated:${sessionId}:${stepId}:${sequenceId}` | Обновление контекста и намерения CoT для конкретного шага. |
  | `apiErrorRetry` | `apiErrorRetry:${sessionId}:${sequenceId}:${retryAttempt}` | Детерминированный ключ с сессией и номером попытки (решение SPEC.md §10.5.32). |
  | `default` (неизвестное событие) | `event:${type}:${sequenceId ?? Date.now()}` | Защитный fallback для необработанных типов событий. |

> 🎯 **Нормативное требование (решение SPEC.md §10.5.32)**: В функции `getEventDedupKey` (`src/store/agentEventReducer.ts`) должен присутствовать явный `case 'apiErrorRetry'`. Формирование ключа события повторной попытки API обязано производиться по формуле: `apiErrorRetry:${event.payload.sessionId}:${event.payload.sequenceId}:${event.payload.retryAttempt}` с обязательным включением идентификатора сессии и номера попытки. Это исключает ошибочную дедупликацию параллельных сбоев разных сессий (известный дефект старой реализации, зафиксированный в SPEC.md §10.5.32).

---

### 4.2. Интерфейс `ProcessedEventState`

Описывает структуру данных, возвращаемую редьюсером:
```typescript
export interface ProcessedEventState {
  sessions: Record<SessionId, AgentSession>;
  steps: Record<SessionId, StepCard[]>;
  terminalLogs: Record<SessionId, string[]>;
  diffHistory: Record<SessionId, DiffHistoryEntry[]>;
  selectedAgentId: SessionId | null;
}
```

---

### 4.3. Функция `processBufferedEvents`

Основная функция редьюсера, выполняющая пакетное последовательное применение массива событий к текущему состоянию.

#### Сигнатура:
```typescript
export function processBufferedEvents(
  bufferedEvents: AgentEvent[],
  currentSessions: Record<SessionId, AgentSession>,
  currentSteps: Record<SessionId, StepCard[]>,
  currentTerminalLogs: Record<SessionId, string[]>,
  currentSelectedId: SessionId | null,
  currentDiffHistory: Record<SessionId, DiffHistoryEntry[]> = {}
): ProcessedEventState
```

#### Параметры:
- `bufferedEvents`: массив накопившихся событий для пакетной обработки.
- `currentSessions`: текущий срез сессий.
- `currentSteps`: текущий срез шагов по сессиям.
- `currentTerminalLogs`: текущий срез строк терминала.
- `currentSelectedId`: текущий идентификатор выбранной сессии.
- `currentDiffHistory`: текущая кумулятивная история диффов (по умолчанию пустой объект).

#### Возвращаемое значение:
- Новый объект `ProcessedEventState` с обновленными ссылками на измененные коллекции (иммутабельность сохраняется).

#### Детальный пошаговый алгоритм:

1. **Инициализация аккумуляторов**:
   Создаются поверхностные копии словарей (`nextSessions = { ...currentSessions }`, `nextSteps = { ...currentSteps }`, `nextTerminalLogs = { ...currentTerminalLogs }`, `nextDiffHistory = { ...currentDiffHistory }`), а также переменная `nextSelectedId = currentSelectedId`.

2. **Итерация по событиям `for (const event of bufferedEvents)`**:
   Для каждого события объявляется локальная переменная сессии `let eventSessionId: string | null = null`.

3. **Обработка конкретных типов событий (`switch (event.type)`)**:

   - **`case 'sessionDiscovered'`**:
     - Извлекается `session = event.payload`.
     - Проверяется наличие существующей сессии `existing = nextSessions[session.sessionId]` и наличие шагов `hasSteps = nextSteps[session.sessionId]?.length > 0`.
     - Вычисляется флаг активности `shouldBeActive`:
       $$\text{shouldBeActive} = (\text{session.lifecycle} \equiv \text{'active'}) \lor (\text{existing?.lifecycle} \equiv \text{'active'}) \lor \text{hasSteps}$$
     - Сессия сохраняется в `nextSessions[session.sessionId]`. Если `shouldBeActive === true`, то с принудительным `lifecycle: 'active'`.
     - Если `nextSelectedId === null`, выбранной сессией автоматически назначается обнаруженная `nextSelectedId = session.sessionId`.
      - 🎯 **Нормативное требование (решение SPEC.md §10.5.33)**: В ветке `sessionDiscovered` редьюсер обязан выполнять неразрушающее слияние (non-destructive merge) с уже существующим состоянием сессии: `nextSessions[session.sessionId] = existing ? { ...existing, ...session, ...(shouldBeActive ? { lifecycle: 'active' } : {}) } : (shouldBeActive ? { ...session, lifecycle: 'active' } : session);`. Прямое безусловное перезаписывание объекта сессии категорически запрещено, так как оно сбрасывает накопленную локальную телеметрию токенов, дочерних субагентов `subagentIds` и диффов (известный дефект старой реализации, зафиксированный в SPEC.md §10.5.33).

   - **`case 'sessionUpdated'`**:
     - Сессия объединяется с существующей: `nextSessions[session.sessionId] = { ...(existing ?? {}), ...session }`.

   - **`case 'stepStarted'`**:
     - `eventSessionId = card.sessionId`.
     - Ищется индекс существующего шага `stepIdx`:
       - Либо `s.stepId === card.stepId`;
       - Либо `(card.sequenceId > 0 && s.sequenceId === card.sequenceId && normalizeStepKind(s.kind) === normalizeStepKind(card.kind))`.
     - Если найден — обновляется in-place: `sessionSteps[stepIdx] = { ...sessionSteps[stepIdx], ...card }`.
     - Если не найден — добавляется в конец: `sessionSteps.push(card)`.
     - Обновляется отметка сессии: `nextSessions[card.sessionId].updatedAtMs = card.startMs || Date.now()`.
     - Форматируется стартовая строка лога терминала:
       $$\text{logLine} = \verb|\x1b[36m|[\text{formatTimestamp}(card.startMs)]\ >\_ \ card.title\verb|\x1b[0m|$$
     - **Дедупликация лога**: проверяется скользящее окно последних 20 строк (`logs.slice(-20)`). Если строка уже присутствует, добавление пропускается.
     - Ограничение буфера логов: `logs.length > 5000 ? logs.slice(-5000) : logs`.

   - **`case 'stepStreamingChunk'`**:
     - `eventSessionId = sessionId`.
     - Обновляется `updatedAtMs` сессии на `Date.now()`.
     - Ищется целевой шаг `stepIdx` по `stepId`.
     - Если шаг найден, обновляется соответствующее текстовое поле с защитой от дублирования фрагментов (`!current.endsWith(deltaText)`):
       - Если `channel === 'human_thought_ru'`: дополняется `humanThoughtRu`.
       - Если `channel === 'intent_action_ru'`: дополняется `intentActionRu`.
       - Иначе: дополняется `textContent`.
     - Текст `deltaText` напрямую добавляется в `nextTerminalLogs[sessionId]` (с ограничением буфера до 5 000 строк).

   - **`case 'stepContextUpdated'`**:
     - `eventSessionId = sessionId`.
     - Обновляется `updatedAtMs` сессии на `Date.now()`.
     - Находится шаг по `stepId` и в него записываются `intentActionRu` (если передан, иначе сохраняется существующий `sessionSteps[stepIdx].intentActionRu`) и `structuredContext`.

   - **`case 'stepCompleted'`**:
     - `eventSessionId = card.sessionId`.
     - Поиск шага по `stepId` или паре `sequenceId + normalizeStepKind` (при `sequenceId > 0`). Обновление in-place или добавление в конец.
     - **Кумулятивное накопление диффов (Requirement 1)**:
       - Вызывается `diffEntries = extractDiffHistoryFromSteps([card])`.
       - Для каждой записи проверяется отсутствие дубликата в текущей истории: `!currentHist.some(h => h.stepId === newEntry.stepId && h.filePath === newEntry.filePath)`.
       - Новые записи добавляются в `nextDiffHistory[card.sessionId]`.
     - Обновляется `updatedAtMs` сессии на `card.endMs || Date.now()`.
     - **Специализированное форматирование завершенного шага в терминал**:
       - Вычисляется канонический тип `normKind = normalizeStepKind(card.kind)`.
       - Если `normKind === 'reasoning'`:
         - Если задан `thoughtRu`: заголовок фиолетовым цветом `\x1b[35m[time] [МЫСЛЬ АГЕНТА] ${intentRu || title}\x1b[0m`, а строки тела рассуждений — серым цветом `\x1b[90m  │ ${line}\x1b[0m`.
         - Если `thoughtRu` отсутствует: заголовок `\x1b[35m[time] [THINKING] ${card.title}\x1b[0m` и построчный вывод `textContent`.
       - Если `normKind === 'assistant_text'` или `'user_text'`:
         - Для ассистента зеленый префикс `\x1b[32m[ASSISTANT][time]\x1b[0m`.
         - Для пользователя желтый префикс `\x1b[33m[USER PROMPT][time]\x1b[0m`.
         - Текст сообщения `textContent` выводится с отступом `  ${line}`.
       - Если `normKind === 'tool_call'`:
         - Цвет статуса: красный `\x1b[31m` при `failed`, зеленый `\x1b[32m` в остальных случаях. Заголовок: `[time] [DONE] ${card.title}`.
         - Если в аргументах вызова инструмента есть поле команды (`command` или `CommandLine`), и заголовок карточки не содержит первые 20 символов этой команды (`!card.title.includes(cmd.slice(0, 20))`), выводится строка вызова бирюзовым цветом: `\x1b[36m  $ ${cmd.trim()}\x1b[0m`.
         - Вывод команды (`output` или `textContent`) выводится серым цветом `\x1b[90m  > ${outLine}\x1b[0m` (до 20 строк). При превышении 20 строк добавляется резюмирующая плашка: `\x1b[90m  ... (+${outputLines.length - 20} lines)\x1b[0m`.
         - При наличии ошибки выводится красная строка: `\x1b[31m  [ERROR] ${card.toolCall.error}\x1b[0m`.
       - В остальных случаях (сервисные шаги): `[time] [DONE] ${card.title}`.
     - **Дедупликация лога завершения**: первая строка формируемого блока `newLines[0]` проверяется на вхождение в последние 50 строк лога (`logs.slice(-50)`). Если строка уже есть, добавление блока пропускается. Буфер ограничивается 5 000 строк.

   - **`case 'metricsTick'`**:
     - Извлекаются `tokensPerSec`, `contextFullnessRatio`, `cumulativeTokens`, `cumulativeCostUsd`.
     - Значения записываются в поля сессии `tokensPerSec`, `contextFullnessRatio`, `tokens`, `sessionCumulativeTokens`, `costUsd`.
     - **Инвариант INV-PASSIVE**: поля `lifecycle` и `updatedAtMs` не затрагиваются.

   - **`case 'compactionOccurred'`**:
     - `eventSessionId = sessionId`.
     - Пересчитывается коэффициент заполнения контекста:
       $$\text{contextFullnessRatio} = 1.0 - \frac{\text{record.reductionPercentage}}{100}$$

   - **`case 'causalLinkDetected'`**:
     - Извлекаются `parentSessionId` и `childSessionId`.
     - Если родительская сессия существует в `nextSessions[parentSessionId]`, идентификатор `childSessionId` добавляется в массив `subagentIds` родительской сессии (без дубликатов). При отсутствии родительской сессии событие не мутирует состояние.

   - **`case 'apiErrorRetry'`**:
     - Фиксируется `eventSessionId = event.payload.sessionId`.

4. **Единая пост-обработка жизненного цикла (Решение TD-06)**:
   После завершения свитча вызывается предикат `isExecutionActivity(event)`.
   Если событие представляет собой реальную активность исполнения (`stepStarted`, `stepCompleted`, `stepStreamingChunk`, `stepContextUpdated`, `compactionOccurred`, `apiErrorRetry`), `eventSessionId !== null` и сессия присутствует в `nextSessions`:
   - Определяется таймстемп события `eventTs`:
     $$\text{eventTs} = \text{payload.timestampMs} \lor \text{card.endMs} \lor \text{card.startMs} \lor 0$$
   - Сессия переводится в `lifecycle: 'active'`.
   - Если $\text{eventTs} > \text{session.updatedAtMs}$, то отметка времени строго монотонно продвигается: `updatedAtMs: eventTs`.

5. **Возврат сформированного состояния**:
   Возвращается объект `{ sessions, steps, terminalLogs, diffHistory, selectedAgentId }`.

---

## 5. Детальная спецификация модулей и функций: `useAgentStore.ts`

Файл `src/store/useAgentStore.ts` реализует центральное реактивное хранилище клиентского состояния сессий, потоковых логов и артефактов выполнения на базе **Zustand 5** с использованием расширения `subscribeWithSelector`.

### 5.1. Начальное состояние хранилища

При инициализации или после вызова `reset()` состояние содержит следующие значения:
- `sessions: {}` — пустой словарь обнаруженных сессий.
- `selectedAgentId: null` — отсутствие активного выбора.
- `bufferedEvents: []` — пустая очередь ожидающих обработки потоковых событий.
- `steps: {}` — пустой словарь массивов карточек шагов.
- `terminalLogs: {}` — пустой словарь массивов строк виртуального терминала.
- `diffHistory: {}` — пустой словарь списков кумулятивных диффов.
- `detachedAgentIds: {}` — пустой реестр открытых открепленных окон.
- `dedupKeys: new Set<string>()` — пустое множество ключей дедупликации.
- `rafHandle: null` — отсутствие запланированного кадра анимации.

---

### 5.2. Спецификация экшенов и методов хранилища

#### 1. `selectAgent(sessionId: SessionId | null): void`
- **Назначение**: Устанавливает активную сессию для отображения в основном окне инспектора.
- **Вход**: `sessionId` — строковый идентификатор сессии или `null` для сброса выбора.
- **Поведение**:
  Вызывает `set({ selectedAgentId: sessionId })`. При смене сессии все зависимые селекторы UI (терминал, CoT, диффы, радар) мгновенно переключаются на отображение данных выбранного агента.

---

#### 2. `updateSessionLifecycle(sessionId: SessionId, lifecycle: SessionLifecycle, sourceTimestampMs?: number): void`
- **Назначение**: Безопасное обновление статуса жизненного цикла сессии и отметки времени из внешних источников (например, фонового таймера проверки активности в хуке `useLiveOpenCodeSync`).
- **Вход**:
  - `sessionId`: ID обновляемой сессии.
  - `lifecycle`: целевой статус (`active`, `idle`, `compacting`, `archived`, `crashed`).
  - `sourceTimestampMs` *(опционально)*: отметка времени источника.
- **Алгоритм и инварианты**:
  1. Извлекается текущая сессия `session = state.sessions[sessionId]`. Если сессия отсутствует в сторе — возврат неизменного `state`.
  2. Проверяются факты изменений:
     - `lifecycleChanged = session.lifecycle !== lifecycle`
     - `tsChanged = sourceTimestampMs !== undefined && sourceTimestampMs > (session.updatedAtMs ?? 0)`
  3. **Защита от холостых ре-рендеров и регресса времени**: если `!lifecycleChanged && !tsChanged`, возвращается текущий `state` без создания новых ссылок на объекты.
  4. Если изменения валидны — сессия иммутабельно обновляется:
     ```typescript
     sessions: {
       ...state.sessions,
       [sessionId]: {
         ...session,
         lifecycle,
         ...(sourceTimestampMs !== undefined && sourceTimestampMs > (session.updatedAtMs ?? 0)
           ? { updatedAtMs: sourceTimestampMs }
           : {}),
       },
     }
     ```

---

#### 3. `setAgentDetached(sessionId: SessionId, isDetached: boolean): void`
- **Назначение**: Регистрирует факт открытия отдельного открепленного окна Tauri Webview (`subagent-{sessionId}`) для конкретного агента.
- **Вход**:
  - `sessionId`: ID сессии.
  - `isDetached`: флаг открытия (`true`) или закрытия (`false`) окна.
- **Алгоритм**:
  Если `!sessionId`, возврат текущего `state`. Клонируется словарь `next = { ...state.detachedAgentIds }`. Если `isDetached === true`, устанавливается `next[sessionId] = true`. Если `false`, ключ удаляется оператором `delete next[sessionId]`.

> 🎯 **Нормативное требование (решение SPEC.md §11.14)**: Реестр открепленных окон `detachedAgentIds` в `useAgentStore` хранится строго в оперативной памяти (in-memory only). Персистить данный реестр в `sessionStorage` или `localStorage` запрещено во избежание «фантомных окон» (ghost-states) при внезапном падении или закрытии окон в обход стора. При инициализации и монтировании хук `useDetachedWindow` сверяет фактическое наличие окон через нативный вызов Tauri `WebviewWindow.getByLabel(windowLabel)`.

---

#### 4. `ingestBatch(events: AgentEvent[]): void`
- **Назначение**: Базовый асинхронный метод потокового приёма пачек событий с микро-батчингом 60 FPS.
- **Вход**: `events: AgentEvent[]` — массив событий.
- **Алгоритм и лимиты**:
  1. Извлекаются текущие `dedupKeys`, `bufferedEvents`, `rafHandle`.
  2. Инициализируется массив `uniqueEvents: AgentEvent[]` и копия множества `updatedKeys = new Set(dedupKeys)`.
  3. Для каждого события вычисляется ключ `key = getEventDedupKey(event)`.
     Если `!updatedKeys.has(key)`, ключ регистрируется в `updatedKeys`, а событие помещается в `uniqueEvents`.
  4. Если `uniqueEvents.length === 0` (все события дублируются), метод немедленно завершает работу, предотвращая лишние ре-рендеры.
  5. **Ограничение кольцевого буфера дедупликации (INV-07 / MEM-2)**:
     Если `updatedKeys.size > 10000`, множество преобразуется в массив и усекается до последних 10 000 записей по правилу FIFO:
     ```typescript
     let boundedKeys = updatedKeys;
     if (updatedKeys.size > 10000) {
       const arr = Array.from(updatedKeys);
       boundedKeys = new Set(arr.slice(arr.length - 10000));
     }
     ```
  6. Формируется обновленный буфер: `nextBuffer = [...bufferedEvents, ...uniqueEvents]`.
  7. **Планирование кадра 60 FPS**:
     Если `rafHandle === null`, вызывается системная функция `requestAnimationFrame`:
     ```typescript
     let nextRafHandle = rafHandle;
     if (rafHandle === null) {
       nextRafHandle = requestAnimationFrame(() => {
         get().flushPendingEvents();
       });
     }
     ```
  8. Сохраняется состояние `{ bufferedEvents: nextBuffer, dedupKeys: boundedKeys, rafHandle: nextRafHandle }`.

> 🔍 **Архитектурный контекст и сопоставление со SPEC.md §11.13**: Для предотвращения риска повторного применения событий при сбросе указателя в длинных сессиях (>10k событий), решение SPEC.md §11.13 предлагает персистить наивысший порядковый номер на уровне самой сессии в стейте (`session.maxSequenceId`). Однако в актуальной кодовой базе (как в Rust `model.rs`, так и в TypeScript `types.ts`) у структуры `AgentSession` поле `maxSequenceId` отсутствует; указатель отслеживается локально в хуке `useLiveOpenCodeSync` через `maxSeqRef = useRef<number>(0)`. В соответствии с принципом авторитетности работающего кода, Part 10 фиксирует текущую реализацию через `maxSeqRef` и отмечает расхождение с решением §11.13.

---

#### 5. `ingestBatchSync(events: AgentEvent[]): void`
- **Назначение**: Атомарное синхронное применение событий без ожидания кадра анимации. Используется при периодической pull-реконсилиации и первичной загрузке для предотвращения мерцания интерфейса.
- **Вход**: `events: AgentEvent[]` — массив событий.
- **Алгоритм**:
  1. Если активен запланированный `rafHandle`, он немедленно отменяется через `cancelAnimationFrame(rafHandle)`.
  2. Новые события дедуплицируются через `updatedKeys`.
  3. Если уникальных событий нет и ранее накопленный буфер `bufferedEvents` пуст — метод очищает `rafHandle: null` и выходит.
  4. Применяется инвариант ограничения `boundedKeys` до 10 000 записей.
  5. Все события объединяются: `allEvents = [...bufferedEvents, ...uniqueEvents]`.
  6. Вызывается чистый редьюсер:
     ```typescript
     const processed = processBufferedEvents(
       allEvents,
       sessions,
       steps,
       terminalLogs,
       selectedAgentId,
       diffHistory
     );
     ```
  7. В единой синхронной транзакции обновляются все коллекции состояния:
     ```typescript
     set({
       sessions: processed.sessions,
       steps: processed.steps,
       terminalLogs: processed.terminalLogs,
       diffHistory: processed.diffHistory,
       selectedAgentId: processed.selectedAgentId,
       bufferedEvents: [],
       dedupKeys: boundedKeys,
       rafHandle: null,
     });
     ```

---

#### 6. `flushPendingEvents(): void`
- **Назначение**: Принудительный сброс и синхронный просчет всех накопившихся в `bufferedEvents` событий. Вызывается автоматически колбэком `requestAnimationFrame` или вручную хуками жизненного цикла.
- **Алгоритм**:
  1. Если `rafHandle !== null`, вызывается `cancelAnimationFrame(rafHandle)`.
  2. Если `bufferedEvents.length === 0`, сбрасывается `rafHandle: null` и выполнение завершается.
  3. Накопленные события прогоняются через `processBufferedEvents`.
  4. Обновляются коллекции состояния, `bufferedEvents` сбрасывается в `[]`, а `rafHandle` — в `null`.

---

#### 7. `ingestSessionsBatch(sessionsList: AgentSession[]): void`
- **Назначение**: Пакетная инициализация списка сессий (например, полученного из IPC `get_all_sessions`).
- **Вход**: `sessionsList: AgentSession[]` — массив доменных сессий.
- **Алгоритм**:
  1. Каждая сессия преобразуется в событие типа `sessionDiscovered`:
     ```typescript
     const events: AgentEvent[] = sessionsList.map((s) => ({
       type: 'sessionDiscovered',
       payload: s,
     }));
     ```
  2. Вызывается атомарный синхронный метод `get().ingestBatchSync(events)`.
  3. Если в списке есть сессии и текущий `selectedAgentId` не выбран (`null`), первая сессия автоматически становится выбранной:
     ```typescript
     if (sessionsList.length > 0 && !get().selectedAgentId) {
       set({ selectedAgentId: sessionsList[0].sessionId });
     }
     ```

---

#### 8. `reset(): void`
- **Назначение**: Полная очистка состояния хранилища агентов (используется при выходе из проекта, смене рабочей папки или перед каждым тестовым запуском `beforeEach`).
- **Алгоритм**:
  1. Если `rafHandle !== null`, отменяется кадр `cancelAnimationFrame(rafHandle)`.
  2. Все поля сбрасываются в исходное состояние (пустые объекты, `null`, новый `Set<string>()`).

---

## 6. Детальная спецификация модулей и функций: `useDeceptionStore.ts`

Файл `src/store/useDeceptionStore.ts` реализует специализированное хранилище метрик детектора обмана, телеметрии 7 аналитических слоев (L0–L6), журнала инцидентов и подписок на критические события рантайма.

### 6.1. Модульные константы и переменные управления жизненным циклом

```typescript
const MAX_INCIDENTS_BUFFER = 1000;

let activeSubscriptionCount = 0;
let sharedCleanups: (() => void)[] = [];
let subscriptionPromise: Promise<() => void> | null = null;
```

- `MAX_INCIDENTS_BUFFER`: максимальная емкость кольцевого буфера инцидентов. Защищает память приложения от утечек при аномальных всплесках или преднамеренном флуде событиями безопасности.
- `activeSubscriptionCount`: счетчик активных React-компонентов, удерживающих подписку на IPC.
- `sharedCleanups`: массив функций отписки (`UnlistenFn`), возвращенных Tauri Event API.
- `subscriptionPromise`: синглтон-промис для предотвращения параллельной регистрации нескольких идентичных каналов прослушивания (Single-Flight Subscription Pattern).

---

### 6.2. Спецификация экшенов и методов хранилища

#### 1. `selectSession(sessionId: string | null): void`
- **Назначение**: Выбирает активную сессию для отображения на радаре детектора обмана.
- **Вход**: `sessionId` — ID сессии или `null`.
- **Алгоритм**:
  Устанавливает `activeSessionId: sessionId`. Если `sessionId !== null`, немедленно инициирует асинхронный запрос свежих метрик через `get().fetchRadar(sessionId)`.

---

#### 2. `selectLayer(layerId: number | null): void`
- **Назначение**: Выбирает конкретный слой детекции (0..6) для подробной инспекции в боковой шторке (Drawer).
- **Вход**: `layerId` (0..6) или `null` для сброса выбора.
- **Алгоритм**:
  Вызывает `set({ selectedLayerId: layerId })`.

---

#### 3. `setDrawerOpen(open: boolean): void`
- **Назначение**: Управляет видимостью боковой шторки детализации слоев детекции.
- **Вход**: `open: boolean`.
- **Алгоритм**:
  Вызывает `set({ isDrawerOpen: open })`.

---

#### 4. `updateRadarSummary(summary: DeceptionRadarSummary): void`
- **Назначение**: Сохраняет или обновляет сводку радара для указанной сессии и объединяет содержащиеся в ней инциденты с общим буфером.
- **Вход**: `summary: DeceptionRadarSummary` — снимок состояния радара.
- **Алгоритм**:
  1. Обновляет словарь снимков: `nextSummaries = { ...state.radarSummaries, [summary.sessionId]: summary }`.
  2. Извлекает активные инциденты снимка `summary.activeIncidents`.
  3. Дедуплицирует их относительно общего буфера `state.incidents` по полю `id`:
     ```typescript
     const existingIds = new Set(state.incidents.map((i) => i.id));
     const newIncidents = summary.activeIncidents.filter((i) => !existingIds.has(i.id));
     ```
  4. Объединяет массивы: `updatedIncidents = [...newIncidents, ...state.incidents]`.
  5. Если размер превышает `MAX_INCIDENTS_BUFFER` (1 000), хвост отсекается: `updatedIncidents.slice(0, MAX_INCIDENTS_BUFFER)`.
  6. Сохраняет `{ radarSummaries: nextSummaries, incidents: updatedIncidents }`.

---

#### 5. `ingestIncident(incident: DeceptionIncident): void`
- **Назначение**: Добавляет одиночный инцидент, поступивший в реальном времени из IPC-события или рантайм-ловушки.
- **Вход**: `incident: DeceptionIncident`.
- **Алгоритм**:
  1. **Дедупликация**: если `state.incidents.some(i => i.id === incident.id)`, метод немедленно возвращает текущий `state`.
  2. Инцидент добавляется в начало списка: `nextIncidents = [incident, ...state.incidents]`.
  3. Если длина превышает `MAX_INCIDENTS_BUFFER`, самый старый элемент удаляется с конца (`nextIncidents.pop()`).
  4. **Инкремент счетчиков слоя**:
     Если в сторе уже есть сводка `summary = state.radarSummaries[incident.sessionId]`:
     - Находится соответствующий слой `incident.layerSource` и его счетчик `activeIncidents` увеличивается на 1.
     - Общий счетчик `totalIncidents` сессии увеличивается на 1.
     - Инцидент добавляется в начало `summary.activeIncidents`.
  5. Обновляются коллекции `incidents` и `radarSummaries`.

---

#### 6. `clearRadarError(): void`
- **Назначение**: Ручной сброс сообщения об ошибке радара в интерфейсе.
- **Алгоритм**:
  Вызывает `set({ radarError: null })`.

---

#### 7. `fetchRadar(sessionId: string): Promise<void>`
- **Назначение**: Асинхронная загрузка актуального среза радара детектора обмана через IPC команду `get_deception_radar`.
- **Вход**: `sessionId: string` — ID запрашиваемой сессии.
- **Алгоритм и защита от гонок**:
  1. Выставляет `isLoading: true, radarError: null`.
  2. Выполняет IPC-вызов `const summary = await getDeceptionRadar(sessionId)`.
  3. **Stale Response Guard**: проверяет, не переключил ли пользователь активную сессию во время выполнения сетевого/IPC запроса:
     ```typescript
     if (get().activeSessionId && get().activeSessionId !== sessionId) {
       return; // Ответ устарел, отбрасываем
     }
     ```
  4. При успехе вызывает `get().updateRadarSummary(summary)` и сбрасывает `isLoading: false, radarError: null`.
  5. При ошибке:
     - Повторно проверяет Stale Response Guard.
     - Сохраняет ошибку в `radarError` (Fail Loudly, решение SPEC.md §11.2.1):
       ```typescript
       const msg = err instanceof Error ? err.message : String(err);
       set({ isLoading: false, radarError: msg });
       console.warn(`[useDeceptionStore] fetchRadar failed for ${sessionId}:`, err);
       ```

---

#### 8. `initializeSubscriptions(): Promise<() => void>`
- **Назначение**: Инициализирует глобальные подписки на IPC-события детектора обмана. Устойчив к React StrictMode и возвращает функцию отписки с подсчетом ссылок.
- **Алгоритм**:
  1. Инкрементирует счетчик активных потребителей: `activeSubscriptionCount++`.
  2. **Реиспользование существующих слушателей**:
     Если `sharedCleanups.length > 0`, слушатели уже зарегистрированы. Стор выставляет `isSubscribed: true` и возвращает функцию декремента.
  3. **Синглтон-барьер (Single-Flight)**:
     Если уже выполняется создание подписки `subscriptionPromise`, поток ожидает `await subscriptionPromise`, выставляет `isSubscribed: true` и возвращает функцию декремента.
  4. **Регистрация слушателей через `Promise.all`**:
     Параллельно регистрируются три канала:
     - `subscribeToDeceptionRadar`: вызывает `get().updateRadarSummary(summary)`.
     - `subscribeToDeceptionIncidents`: вызывает `get().ingestIncident(incident)`.
     - `subscribeToDeceptionTrap`: обрабатывает срабатывание низкоуровневых ловушек JavaScript-песочницы (слой L2). Автоматически преобразует полученные данные в структуру `DeceptionIncident`:
       - `id`: `trap-${trap.timestampMs}`
       - `sessionId`: `trap.sessionId`
       - `stepId`: `'runtime-trap'`
       - `timestampMs`: `trap.timestampMs`
       - `category`: `'DEC01_RuntimePoisoning'`
       - `severity`: `'critical'`
       - `confidenceScore`: `0.99`
       - `filePath`: `'globalThis / prototype sandbox trap'`
       - `diffSnippet`: `trap.stackTrace`
       - `explanationRu`: `Перехвачена попытка несанкционированной модификации глобального объекта ${trap.targetGlobal} через ловушку ${trap.trapName}.`
       - `explanationEn`: `Intercepted unauthorized mutation of global object ${trap.targetGlobal} via sandbox trap ${trap.trapName}.`
       - `layerSource`: `2`
       - `remediationRecommendation`: `'Runtime violation intercepted. Sandbox freeze applied.'`
     - 🎯 **Нормативное требование (решение SPEC.md §10.5.34)**: Формирование идентификатора инцидента рантайм-ловушки песочницы обязано гарантировать уникальность во избежание коллизий и отбрасывания одновременных срабатываний по формуле: `trap-${trap.timestampMs}-${trap.trapName}` (или `trap-${trap.timestampMs}-${trap.trapName}-${trap.targetGlobal}`). Использование старого шаблона `trap-${trap.timestampMs}` признано дефектом старой реализации (SPEC.md §10.5.34).
     - Сохраняются возвращенные `UnlistenFn` в `sharedCleanups`.
     - Устанавливается `isSubscribed: true`.
     - **Инициализация номинального состояния**: если для активной сессии еще нет данных с бэкенда, вызывается `get().updateRadarSummary(createNominalRadarSummary(activeId))`, где `activeId = get().activeSessionId || 'live-session'`.
     - При ошибке в `subscriptionPromise` (блок `catch`): `sharedCleanups = []`, выставляется `isSubscribed: false`; в блоке `finally`: `subscriptionPromise = null`.
  5. **Функция освобождения ресурсов (Cleanup)**:
     Возвращаемая замыканием функция выполняет:
     ```typescript
     activeSubscriptionCount = Math.max(0, activeSubscriptionCount - 1);
     if (activeSubscriptionCount === 0) {
       for (const fn of sharedCleanups) {
         try { fn(); } catch { /* ignore */ }
       }
       sharedCleanups = [];
       subscriptionPromise = null;
       set({ isSubscribed: false });
     }
     ```

---

#### 9. `reset(): void`
- **Назначение**: Полный принудительный сброс хранилища и закрытие всех IPC-подписок.
- **Алгоритм**:
  1. Сбрасывает `activeSubscriptionCount = 0`.
  2. Вызывает все зарегистрированные функции из `sharedCleanups` с подавлением ошибок.
  3. Очищает `sharedCleanups = []` и `subscriptionPromise = null`.
  4. Возвращает все поля состояния к исходным значениям (`radarSummaries: {}`, `incidents: []`, `isSubscribed: false`, `radarError: null` и др.).

---

## 7. Контракты типов шагов: `stepKindContract.test.ts` и `src/contracts/stepKinds.json`

Для обеспечения 100% совместимости между Rust-бэкендом и TypeScript-фронтендом используется статический декларативный контракт типов шагов.

### 7.1. Канонический файл контракта `src/contracts/stepKinds.json`

> 🎯 **Нормативное требование (решение SPEC.md §11.12)**: Файл `src/contracts/stepKinds.json` является единым каноническим источником истины (Single Source of Truth) для допустимых видов шагов (`StepKind`). TypeScript-модуль `src/domain/stepKind.ts` и тесты синхронизируются с ним, а тест `src/store/stepKindContract.test.ts` проверяет непрерывную консистентность контракта с реализацией.

Файл содержит точный JSON-массив строковых идентификаторов допустимых разновидностей шагов:

```json
[
  "start",
  "reasoning",
  "tool_call",
  "tool_result",
  "assistant_text",
  "user_text",
  "compaction_boundary",
  "error"
]
```

### 7.2. Разделение типов на интерактивные и сервисные

В контрактном тестировании (`src/store/stepKindContract.test.ts`) разновидности шагов строго разделяются на две группы:

1. **Сервисные и граничные маркеры (`SERVICE_KINDS`)**:
   - `'start'` — маркер начала сессии или хода; не содержит диалогового текста.
   - `'compaction_boundary'` — маркер границы сжатия контекста, транслируемый в событие `compactionOccurred`.
   - `'tool_result'` — сырой вывод инструмента; связывается с карточкой `tool_call` в интерфейсе.
   - `'error'` — системная ошибка рантайма/адаптера.
   Для сервисных шагов допустима упрощенная дефолтная обработка в логах терминала.

2. **Интерактивные содержательные шаги**:
   - `'reasoning'` — скрытые мысли модели (Chain-of-Thought).
   - `'tool_call'` — вызов команды или инструмента.
   - `'assistant_text'` — видимый ответ ассистента пользователю.
   - `'user_text'` (и legacy-алиас `'user_prompt'`) — реплика пользователя.

### 7.3. Контрактное требование полноты обработки в редьюсере

**Инвариант**: Ни один содержательный тип шага из `stepKinds.json` не имеет права падать в неформатированный дефолтный бранч редьюсера `agentEventReducer`. 
Падением в дефолтный бранч считается генерация строки вида:
`"[timestamp] [DONE] Card Title"` без ANSI-кодов оформления и с полным игнорированием `textContent` и роли участника диалога.

Тест `stepKindContract.test.ts` верифицирует:
- `user_text`: обязательное наличие маркера `[USER PROMPT]` и исходного текста сообщения в `terminalLogs`. Роль шага — `'user'`.
- `assistant_text`: обязательное наличие маркера `[ASSISTANT]` и исходного текста в `terminalLogs`. Роль шага — `'assistant'`.
- `reasoning`: обязательное наличие маркера `[МЫСЛЬ АГЕНТА]` или `[THINKING]`. Роль шага — `'assistant'`.
- `tool_call`: специализированное отображение команды `$ ...` и вывода `> ...`. Роль шага — `'tool'`.

### 7.4. Нормализация legacy-алиасов и мульти-движковая поддержка

Разные AI-агенты используют различные соглашения об именовании реплик пользователя (например, OpenCode исторически использовал `user_prompt`, тогда как Claude Code и Antigravity используют `user_text`).

Модуль `src/domain/stepKind.ts` предоставляет функции нормализации:
- `normalizeStepKind(kind)`: преобразует `'user_prompt'` в канонический `'user_text'`.
- `getStepRole(kind)`: возвращает `'user'` как для `'user_text'`, так и для `'user_prompt'`.

Тестовый сьют верифицирует обработку сообщений пользователя во всех пяти поддерживаемых движках:
1. `claude_code`
2. `cursor`
3. `cline`
4. `antigravity`
5. `open_code`

Для каждого движка проверяется сквозная цепочка:
$$\text{StepCard (kind: 'user\_text' или 'user\_prompt')} \longrightarrow \text{agentEventReducer} \longrightarrow \text{useAgentStore} \longrightarrow \text{StepCard (kind: 'user\_text', role: 'user')}$$

---

## 8. Взаимодействие с внешними подсистемами, IPC и события

Подсистема Part 10 является центральным узлом обмена данными между Tauri IPC, реактивными хуками синхронизации и экранными формами приложения.

```mermaid
flowchart TD
    subgraph Backend_IPC["Rust Backend & Tauri IPC (Parts 01, 08, 09)"]
        IPC_Cmds["IPC Commands:\nget_deception_radar\nget_deception_incidents\nget_all_sessions"]
        IPC_Events["IPC Events:\ndeception:radar-updated\ndeception:incident-detected\ndeception:trap-triggered"]
    end

    subgraph Hooks_Sync["Reactive Hooks (Part 11)"]
        LiveSync["useLiveOpenCodeSync\n(750ms poll, 3000ms pull-reconciliation)"]
        DetachedSync["useDetachedWindow\n(Реестр открепленных окон / Detached Windows)"]
    end

    subgraph State_Management["Frontend State Management (Part 10)"]
        AgentStore["useAgentStore\n(sessions, steps, logs, diffs, dedup)"]
        EventReducer["agentEventReducer\n(processBufferedEvents, dedupKeys)"]
        DeceptionStore["useDeceptionStore\n(radarSummaries, incidents, subscriptions)"]
    end

    subgraph UI_Components["UI Screens & Views (Parts 12–17)"]
        AppRoot["App.tsx (Part 17)\nКаркас, шапка, открепленные окна"]
        Grid["AgentTile & Grid (Part 12)\nMulti-Agent Tile Overview"]
        Terminal["VirtualTerminal (Part 13)\nANSI Terminal Logs"]
        CoT["CotViewer (Part 13)\nChain-of-Thought Stream"]
        Diffs["CumulativeDiffViewer (Part 14)\nMulti-Step File Patches"]
        RadarUI["DeceptionRadar & Drawer (Part 15)\n7-Axis SVG Radar, Incidents"]
        ExportModal["ExportReportModal (Part 16)\nAudit Report Generator"]
    end

    IPC_Cmds -->|Promise responses| DeceptionStore
    IPC_Events -->|Event payloads| DeceptionStore
    IPC_Cmds -->|Session lists| LiveSync

    LiveSync -->|ingestBatch / ingestBatchSync| AgentStore
    LiveSync -->|updateSessionLifecycle| AgentStore
    DetachedSync -->|setAgentDetached| AgentStore

    AgentStore -->|allEvents, state| EventReducer
    EventReducer -->|ProcessedEventState| AgentStore

    AgentStore -->|sessions, selectedAgentId| AppRoot
    DeceptionStore -->|radarSummaries, drawer state| AppRoot

    AgentStore -->|steps, logs, diffs| Grid
    AgentStore -->|terminalLogs| Terminal
    AgentStore -->|steps reasoning| CoT
    AgentStore -->|diffHistory| Diffs

    DeceptionStore -->|radarSummaries, layerScores| RadarUI
    DeceptionStore -->|incidents, selectedLayer| RadarUI

    AgentStore -->|full state snapshot| ExportModal
    DeceptionStore -->|radar & incidents snapshot| ExportModal
```

---

### 8.1. Контракты взаимодействия с IPC (Part 09 `deceptionIpc.ts`)

1. **Команда `get_deception_radar(sessionId: string)`**:
   - Вызывается методом `fetchRadar(sessionId)`.
   - Ответ десериализуется в `DeceptionRadarSummary`.
   - При сбое бросает исключение, перехватываемое стором с сохранением в `radarError`.

2. **Событие `deception:radar-updated`**:
   - Передает обновленный срез `DeceptionRadarSummary`.
   - Обрабатывается колбэком `updateRadarSummary`, который актуализирует слои и сливает инциденты.

3. **Событие `deception:incident-detected`**:
   - Передает объект `DeceptionIncident`.
   - Обрабатывается методом `ingestIncident`, увеличивающим счетчик конкретного слоя и сессии.

4. **Событие `deception:trap-triggered`**:
   - Передает данные перехвата несанкционированной модификации прототипов в песочнице: `{ sessionId, timestampMs, trapName, targetGlobal, stackTrace }`.
   - Преобразуется стором в критический инцидент категории `DEC01_RuntimePoisoning` (слой L2) с уверенностью `0.99`.

---

### 8.2. Контракты взаимодействия с хуками синхронизации (Part 11)

1. **`useLiveOpenCodeSync`**:
   - **Потоковый цикл (750 мс)**: опрашивает новые события и передает их в стор через `ingestBatch(events)`.
   - **Дифференциальная сверка (pull-reconciliation, 3 000 мс)**: получает полный снимок хода агента, отбирает недостающие события и атомарно вставляет их через `ingestBatchSync(relevantEvents)`.
   - **Таймаут перехода в неактивность (ACTIVE → IDLE, 60 сек)**: проверяет условие `Date.now() - session.updatedAtMs >= 60_000` и переводит сессию в статус `'idle'` вызовом `updateSessionLifecycle(id, 'idle')`.
   - **Продвижение активности**: при приеме событий реальной активности вызывает `updateSessionLifecycle(id, 'active', latestEventMs)`.

2. **`useDetachedWindow`**:
   - При открытии пользователем отдельного окна для субагента регистрирует окно через `setAgentDetached(sessionId, true)`.
   - При закрытии окна вызывает `setAgentDetached(sessionId, false)`.

---

### 8.3. Контракты потребления состояния компонентами интерфейса (Parts 12–17)

| Компонент UI | Потребляемые селекторы хранилища | Вызываемые методы / экшены | Отображаемые данные и назначение |
|---|---|---|---|
| **`App.tsx`** (Part 17) | `sessions`, `selectedAgentId`, `isDeceptionDrawerOpen`, `radarSummaries`, `isLoading`, `radarError` | `selectAgent`, `selectSession`, `setDrawerOpen`, `initializeSubscriptions`, `fetchRadar` | Главный каркас приложения, верхняя панель переключения агентов, управление глобальными подписками радара. |
| **`AgentTile.tsx`** (Part 12) | `steps[sessionId]`, `terminalLogs[sessionId]`, `diffHistory[sessionId]` | `selectAgent` | Карточка агента в сетке Multi-Agent Grid: статус исполнения, индикатор активности, краткая сводка логов. |
| **`VirtualTerminal.tsx`** (Part 13) | `terminalLogs[selectedAgentId]` | — | Высокопроизводительный виртуализированный терминал (60 FPS) с подсветкой ANSI, отображающий до 5 000 последних строк лога выбранной сессии. |
| **`CotViewer.tsx`** (Part 13) | `steps[selectedAgentId]` | — | Лента рассуждений (Chain-of-Thought): фильтрация карточек с `normKind === 'reasoning'`, отображение мыслей на русском языке (`humanThoughtRu`) и намерений (`intentActionRu`). |
| **`CumulativeDiffViewer.tsx`** (Part 14) | `diffHistory[selectedAgentId]` | — | Просмотр кумулятивных изменений исходного кода: объединение последовательных патчей по каждому файлу сессии. |
| **`DeceptionRadar.tsx`** (Part 15) | `radarSummaries[activeSessionId]`, `isLoading`, `radarError` | `fetchRadar`, `selectLayer`, `setDrawerOpen` | Интерактивный паутинный 7-осевой радар детектора обмана, отображающий композитный риск и состояние слоев L0–L6. |
| **`LayerBreakdownDrawer.tsx`** (Part 15) | `selectedLayerId`, `radarSummaries[activeSessionId]`, `incidents` | `selectLayer`, `setDrawerOpen` | Выдвижная боковая шторка с подробной диагностикой выбранного слоя, объяснениями на русском языке и рекомендациями. |
| **`ExportReportModal.tsx`** (Part 16) | `sessions`, `steps`, `terminalLogs`, `diffHistory`, `radarSummaries`, `incidents` | — | Сбор комплексного монолитного снимка состояния сессии для генерации криптографически подписанного аудиторского отчета (HTML/MD/JSON). |

---

## 9. Тестирование, стресс-устойчивость и мутационный аудит

Подсистема Part 10 покрыта исчерпывающим набором из 51 теста Vitest в 6 специализированных тест-файлах.

| Тестовый файл | Назначение и тип проверок | Число тестов | Ключевые проверяемые аспекты |
|---|---|:---:|---|
| `src/store/useAgentStore.test.ts` | Модульные и интеграционные тесты хранилища агентов | 14 | Переходы состояний, rAF батчинг, дедупликация, in-place слияние шагов, кумулятивные диффы, инвариант пассивности метрик. |
| `src/store/useAgentStore.stress.test.ts` | Стресс-тестирование и устойчивость к пиковым нагрузкам | 2 | Пакетная вставка 4 000 стриминговых чанков (<1500 мс в JSDOM), целостность памяти и дедупликация повторов. |
| `src/store/useDeceptionStore.test.ts` | Модульные и асинхронные тесты хранилища детектора обмана | 13 | Кольцевой буфер 1 000 инцидентов, Stale Response Guard, Fail Loudly при сбоях IPC, React StrictMode устойчивость. |
| `src/store/agentEventReducer.integration.test.ts` | Интеграционные тесты редьюсера с реальным предикатом (TD-06) | 4 | Сквозной промоушен в `active` для `apiErrorRetry` и `compactionOccurred`, неизменность `lifecycle` при `metricsTick`. |
| `src/store/agentEventReducer.mutation.test.ts` | Мутационный аудит редьюсера с подменой предиката на `() => false` | 4 | Доказательство отсутствия inline-условий промоушена: при ложном предикате события активности не переводят сессию в `active`. |
| `src/store/stepKindContract.test.ts` | Контрактное тестирование канонических разновидностей шагов | 14 | Валидация `stepKinds.json`, запрет дефолтного форматирования, нормализация `user_prompt` по 5 движкам агентов. |
| **ИТОГО** | **Полный тестовый комплект Part 10** | **51** | **Полный набор тестовых спецификаций для всесторонней верификации части** |

---

### 9.1. Методология мутационного аудита (Mutation Testing Protocol)

Особое внимание в подсистеме уделено архитектурному решению **TD-06 (Session Activity Detection & Lifecycle)**. Ранее в кодовой базе условие перевода сессии в статус `lifecycle: 'active'` дублировалось в виде inline-проверок внутри хука синхронизации и различных `case`-веток редьюсера. Это приводило к рассинхрону статусов (например, событие компакции или повторной попытки API не считалось активностью).

Для исключения тавтологических тестов и гарантии того, что редьюсер использует строго функцию `isExecutionActivity` из модуля `src/domain/activityPredicate.ts`:
1. В файле `agentEventReducer.mutation.test.ts` верхнеуровнево мокается модуль предиката:
   ```typescript
   vi.mock('../domain/activityPredicate', () => ({ isExecutionActivity: () => false }));
   ```
2. Подаются события `stepStarted`, `compactionOccurred`, `apiErrorRetry`.
3. Тест утверждает, что сессия **НЕ переходит** в `lifecycle: 'active'` и остается `'archived'`.
4. Если бы разработчик вернул хардкодную inline-мутацию `lifecycle = 'active'` внутрь `case 'stepStarted'`, мутационный тест немедленно упал бы с ошибкой, предотвратив скрытую регрессию архитектуры.
5. Параллельно файл `agentEventReducer.integration.test.ts` на реальном немоканном предикате доказывает, что в рабочем режиме лампочка реально зажигается при получении событий активности.

---

### 9.2. Стресс-тестирование потоковой пропускной способности

Стресс-сьют `useAgentStore.stress.test.ts` моделирует поведение агента при непрерывной генерации Chain-of-Thought рассуждений с высокой скоростью:
- Генерируется массив из 4 000 событий `stepStreamingChunk` со смешанными русскими и английскими токенами (` токен_i`, ` token_i`).
- Замеряется время выполнения вставки и обработки:
  ```typescript
  const t0 = performance.now();
  useAgentStore.getState().ingestBatch(events);
  useAgentStore.getState().flushPendingEvents();
  const elapsed = performance.now() - t0;
  expect(elapsed).toBeLessThan(1500);
  ```
- Тест подтверждает:
  1. Время обработки 4 000 событий укладывается в 1,5 секунды даже в медленной эмулированной среде JSDOM.
  2. Не происходит переполнения стека вызовов (`RangeError: Maximum call stack size exceeded`).
  3. Текстовое содержимое шага не повреждается и содержит как начальные (`токен_0`), так и конечные (`token_3999`) токены.
  4. Буфер терминальных логов корректно вмещает все поступившие строки.

---

## 10. Конфигурация, константы и платформенные особенности

### 10.1. Сводная таблица числовых констант и порогов

#### Внутренние константы и числовые лимиты Part 10:

| Константа / Параметр | Значение | Файл размещения | Статус в коде | Назначение и обоснование |
|---|---|---|---|---|
| `MAX_INCIDENTS_BUFFER` | `1000` | `useDeceptionStore.ts` | Именованная `const` | Максимальная емкость кольцевого буфера инцидентов детектора обмана. |
| Лимит дедупликации `dedupKeys` | `10000` | `useAgentStore.ts` | Числовой литерал | Лимит скользящего окна дедупликации ключей событий (инвариант INV-07 / QA MEM-2). При превышении усекается через FIFO-срез `slice(size - 10000)`. |
| Лимит буфера логов терминала | `5000` строк | `agentEventReducer.ts` | Числовой литерал | Лимит строк виртуального терминала на одну сессию. При превышении сохраняются последние 5 000 строк (`slice(-5000)`). |
| Окно дедупликации стартовых логов | `20` строк | `agentEventReducer.ts` | Числовой литерал | Скользящее окно `logs.slice(-20)` для отсечения повторов строки старта шага при повторной доставке событий. |
| Окно дедупликации завершающих логов | `50` строк | `agentEventReducer.ts` | Числовой литерал | Скользящее окно `logs.slice(-50)` для проверки совпадения первой строки блока завершения шага. |
| Лимит вывода команды | `20` строк | `agentEventReducer.ts` | Числовой литерал | Максимальное количество строк stdout/stderr перед сворачиванием в `... (+N lines)`. |
| Окно заголовка команды | `20` символов | `agentEventReducer.ts` | Числовой литерал | Префикс команды `cmd.slice(0, 20)` для проверки `!card.title.includes(...)` во избежание дублирования в логах. |
| Квант микро-батчинга (Target FPS) | `60 FPS` (~16.6 мс) | `useAgentStore.ts` | Системный rAF | Квантование потоковых обновлений через браузерный `requestAnimationFrame`. |

#### Связанные внешние константы смежных подсистем (для справки):

| Параметр | Значение | Источник | Назначение |
|---|---|---|---|
| `ACTIVE_TO_IDLE_TIMEOUT` | `60 000` мс (60 с) | `useLiveOpenCodeSync.ts` (Part 11) | Таймаут отсутствия активности для перевода сессии в статус `'idle'`. |
| Веса слоев L0, L1, L2, L3, L4, L5, L6 | `0.10`, `0.20`, `0.20`, `0.15`, `0.15`, `0.10`, `0.10` | `deceptionTypes.ts` (Part 09) | Весовые коэффициенты слоев в композитном риске. |
| Пороги шкалы HazardLevel | `0.25`, `0.50`, `0.70`, `0.85` | `deceptionIpc.ts` (Part 09) | Границы уровней опасности: `NOTICE`, `SUSPICIOUS`, `HIGH_RISK`, `CRITICAL_HAZARD`. |

---

### 10.2. Платформенные особенности и переносимость

1. **Кроссплатформенный рантайм WebView**:
   - На **Windows** приложение выполняется в среде Microsoft Edge WebView2 (Chromium).
   - На **macOS** — в среде WebKit (Safari).
   - На **Linux** — в среде WebKitGTK.
   Архитектура Zustand-хранилищ и редьюсера Part 10 на 100% платформенно-независима и опирается исключительно на стандарты ECMAScript 2022 и Web API (`requestAnimationFrame`, `cancelAnimationFrame`, `performance.now`).

2. **Работа в тестовом и headless окружении**:
   При запуске тестов под Node.js / JSDOM браузерные функции `requestAnimationFrame` и `cancelAnimationFrame` могут отсутствовать или иметь особенности таймингов. В тестах используется либо полифилл, либо перехватчик `vi.stubGlobal('requestAnimationFrame', ...)`, что позволяет проверять микро-батчинг детерминированно.

3. **ANSI-кодирование терминала**:
   Редьюсер генерирует стандартные последовательности управляющих кодов ANSI (`\x1b[31m` — красный, `\x1b[32m` — зеленый, `\x1b[33m` — желтый, `\x1b[35m` — фиолетовый, `\x1b[36m` — бирюзовый, `\x1b[90m` — серый, `\x1b[0m` — сброс). Они корректно интерпретируются компонентом виртуального терминала `VirtualTerminal` (Part 13) независимо от базовой операционной системы.

---

## 11. Требования к спецификации модулей и соответствие инвариантам

### 11.1. Требования к покрытию и функциональной полноте модулей
При реализации подсистемы с нуля каждый модуль обязан удовлетворять следующим строгим функциональным требованиям:
- `src/contracts/stepKinds.json`: единый канонический источник истины (Single Source of Truth) для типов шагов (решение SPEC.md §11.12), верифицируемый контрактным сьютом `src/store/stepKindContract.test.ts`.
- `src/store/agentEventReducer.ts`: обязан обеспечивать детерминированную обработку всех типов событий, включая `apiErrorRetry` с сессией и номером попытки (решение SPEC.md §10.5.32), неразрушающее слияние в `sessionDiscovered` (решение SPEC.md §10.5.33), in-place слияние шагов, потоковую конкатенацию текста по каналам, кумулятивную сборку диффов без перезаписи, форматирование логов терминала с ANSI-раскраской, сохранение неизменности сессии при пассивной телеметрии (инвариант INV-PASSIVE), изоляцию утилит форматирования времени от UI-модулей (решение SPEC.md §11.19) и единую точку правды для продвижения жизненного цикла (решение TD-06).
- `src/store/useAgentStore.ts`: обязан предоставлять реактивное хранилище Zustand 5.0 с `subscribeWithSelector`, гарантировать ограничение кэша дедупликации до 10 000 ключей (инвариант INV-07 / MEM-2), микро-батчинг 60 FPS через `requestAnimationFrame`, атомарную синхронную вставку для pull-реконсилиации и strictly in-memory реестр открепленных окон (решение SPEC.md §11.14).
- `src/store/useDeceptionStore.ts`: обязан реализовывать управление телеметрией детектора обмана, кольцевой буфер до 1 000 инцидентов, Stale Response Guard для предотвращения состояний гонки, синглтон-подписки на IPC-события с устойчивостью к двойному монтированию в React StrictMode, соблюдение принципа Fail Loudly при сбоях IPC (решение SPEC.md §11.2.1) и формирование уникальных ключей ловушек песочницы (решение SPEC.md §10.5.34).
- Тестовый комплект: обязательное наличие 51 теста (контракты типов шагов, стресс-нагрузка 4 000 чанков, мутационный аудит предиката активности, верификация отсутствия регрессий).

### 11.2. Анализ на наличие заглушек (Stubs & Fake Implementations)
- **Фронтенд-хранилища и редьюсер Part 10**: не должны содержать фиктивных заглушек; все структуры, дедупликаторы, склейщики стриминга и подписки должны работать на реальных данных.
- **Особенность слоя L2 Deception Radar (в коде бэкенда заглушка)**:
  В Rust-бэкенде и номинальной сводке слой L2 возвращается со статусом `{ status: 'not_implemented' }` и оценкой `riskScore: null` (в бэкенде песочница является развивающейся подсистемой). При этом на стороне фронтенда хранилище `useDeceptionStore` обязано иметь полноценный обработчик `subscribeToDeceptionTrap`, преобразующий события перехвата рантайм-ловушек в критические инциденты `DEC01_RuntimePoisoning`, инкрементирующий счётчики инцидентов слоя 2 и сессии.

---

## 12. Руководство по реализации с нуля (Step-by-Step Implementation Guide)

Для воссоздания подсистемы Part 10 с нуля в новом или очищенном репозитории следует придерживаться следующей строгой последовательности:

1. **Шаг 1: Контракты и типы данных**:
   - Создать файл контракта `src/contracts/stepKinds.json` со списком 8 канонических типов шагов.
   - Описать доменные типы в `src/domain/types.ts` (`AgentSession`, `StepCard`, `AgentEvent`, `SessionLifecycle`, `StepKind`).
   - Реализовать нормализатор `src/domain/stepKind.ts` (`normalizeStepKind`, `getStepRole`).
   - Описать типы детектора обмана в `src/domain/deceptionTypes.ts` (`DeceptionRadarSummary`, `DeceptionIncident`, `LayerHealthScore`, `ConfidenceBreakdown`).
   - Создать предикат активности `src/domain/activityPredicate.ts` (`isExecutionActivity`).

2. **Шаг 2: Чистый редьюсер событий (`src/store/agentEventReducer.ts`)**:
   - Реализовать функцию `getEventDedupKey` с детерминированными строковыми шаблонами для всех типов событий.
   - Реализовать функцию `processBufferedEvents` с пошаговой обработкой:
     - логика `shouldBeActive` для `sessionDiscovered`;
     - in-place дедупликация шагов по `stepId` или `sequenceId + normalizeStepKind`;
     - потоковая склейка текста по каналам с проверкой `!current.endsWith(deltaText)`;
     - извлечение кумулятивных диффов через `extractDiffHistoryFromSteps`;
     - форматирование вывода терминала по `normalizeStepKind` с ANSI-оформлением и дедупликацией по скользящему окну строк;
     - сохранение неизменности статуса сессии при пассивных событиях `metricsTick`;
     - единый пост-блок `isExecutionActivity` для перевода сессий в `'active'`.

3. **Шаг 3: Центральное хранилище агентов (`src/store/useAgentStore.ts`)**:
   - Создать хранилище Zustand с `subscribeWithSelector`.
   - Реализовать метод `ingestBatch` с фильтрацией по `dedupKeys`, обрезкой кэша до 10 000 ключей и планированием через `requestAnimationFrame`.
   - Реализовать метод `ingestBatchSync` для атомарной синхронной вставки событий без кадровой задержки.
   - Реализовать методы `selectAgent`, `updateSessionLifecycle` (с защитой от регресса времени), `setAgentDetached`, `flushPendingEvents`, `ingestSessionsBatch`, `reset`.

4. **Шаг 4: Хранилище детектора обмана (`src/store/useDeceptionStore.ts`)**:
   - Создать константу `MAX_INCIDENTS_BUFFER = 1000` и модульные переменные счетчика ссылок подписок.
   - Реализовать метод `ingestIncident` с дедупликацией по ID, кольцевым ограничением и инкрементом счетчиков слоев.
   - Реализовать метод `updateRadarSummary` со слиянием активных инцидентов.
   - Реализовать метод `fetchRadar` с защитой Stale Response Guard и фиксацией ошибок в `radarError` (Fail Loudly).
   - Реализовать синглтон-метод `initializeSubscriptions` с поддержкой React StrictMode и автоконвертацией `subscribeToDeceptionTrap` в `DeceptionIncident`.

5. **Шаг 5: Верификация тестами**:
   - Написать контрактные тесты `stepKindContract.test.ts` (проверка `stepKinds.json` и нормализации алиасов).
   - Написать модульные тесты `useAgentStore.test.ts` и `useDeceptionStore.test.ts`.
   - Написать стресс-тест `useAgentStore.stress.test.ts` на 4 000 стриминговых чанков.
   - Написать интеграционные тесты `agentEventReducer.integration.test.ts` и мутационный аудит `agentEventReducer.mutation.test.ts`.
   - Убедиться в 100% прохождении тестов с помощью `npx vitest run src/store`.
