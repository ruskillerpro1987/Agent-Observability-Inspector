# Спецификация Part 11: Frontend Reactive Hooks — Live Sync, Telemetry, Autoscroll & Windowing

> **Состав подсистемы**: 16 файлов (7 модулей реализации хуков и утилит, 9 тестовых сьютов Vitest; `src/hooks/useLiveOpenCodeSync.ts`, `useAppTelemetrySnapshot.ts`, `useStickyAutoscroll.ts`, `useFps.ts`, `useMemoryTelemetry.ts`, `useNotificationSupervisor.ts`, `useDetachedWindow.ts`).  
> **Назначение документа**: Исчерпывающее техническое руководство и эталонная спецификация для реализации реактивного слоя хуков приложения **Agent Observability Inspector** с нуля.

---

## 1. Назначение части и архитектурный контекст

Подсистема **Part 11 (Frontend Reactive Hooks)** представляет собой центральный связующий мост между низкоуровневыми сервисами IPC (Part 09), глобальным хранилищем состояния Zustand (Part 10) и визуальными компонентами пользовательского интерфейса (Parts 12–17).

В архитектуре настольного приложения Tauri v2 реактивные хуки берут на себя ответственность за:
1. **Синхронизацию данных в реальном времени (Live Sync Loop)**: опрос Zero-Lock SQLite WAL бэкенда через IPC с микро-интервалами, инкрементальную доставку дельт, защиту от перегрузки главного потока UI (чанкование с уступкой кадра `requestAnimationFrame`), обработку жизненного цикла сессий (`active` / `idle` / `archived`) и периодическую дифференциальную сверку (pull-reconciliation).
2. **Аппаратную и процессную телеметрию (System Telemetry & Performance)**: честный замер реального FPS и задержки отрисовки кадров без жестко закодированных констант, периодический опрос Resident Set Size (RSS) процесса хоста через Win32/Tauri IPC с прозрачным фоллбэком на `performance.memory.usedJSHeapSize`.
3. **Мониторинг контекстного окна модели (Context Health Snapshot)**: расчет насыщения активного контекста шага относительно емкости окна без гадания по имени модели (инвариант Model-Agnostic Telemetry), классификацию зоны риска и расчет оставшегося безопасного времени работы до компакции.
4. **Умный залипающий автоскролл (Sticky Autoscroll & Layout Compensation)**: удержание пользователя у нижнего края высокоскоростного потока вывода (терминал ANSI, цепочка рассуждений CoT), защиту от срыва скролла при выделении текста пользователем, подсчет непрочитанных строк и компенсацию смещений макета при раскрытии аккордеонов.
5. **Диспетчеризацию системных оповещений (Notification & Tray Supervisor)**: подписку на статус значка в трее операционной системы, интерактивные deep-link переходы по клику на уведомления и перехват критических предупреждений о зависании роя агентов (Swarm Stagnation Alerts).
6. **Многооконную изоляцию и Picture-in-Picture (Detached Windowing / Открепленные окна)**: открепление карточки агента в отдельное нативное окно Tauri (`WebviewWindow`) с нулевым копированием через HTML5 `BroadcastChannel`, поддержку компактного режима "картинка в картинке" (PiP) с закреплением поверх всех окон (`alwaysOnTop`), синхронизацию переприкрепления (re-dock) и защиту от рассинхронизации состояния.

---

## 2. Архитектурные требования и инварианты

При реализации реактивных хуков с нуля обязательно соблюдение следующих архитектурных инвариантов проекта:

| ID | Название | Суть требования и инварианта | Реализация в Part 11 |
|---|---|---|---|
| **INV-03** | Fail Loudly & No Silent Fallbacks | Никаких фиктивных значений по умолчанию (`\|\| 'default'`), замалчивания ошибок и скрытых заглушек на критических путях. Если данные отсутствуют — возвращать строго `null` или `'N/A'`. | `useMemoryTelemetry.ts`, `useAppTelemetrySnapshot.ts`, `useDetachedWindow.ts` |
| **INV-04** | Honest Empty State & Zero-Fake-Stub | Категорический запрет на генерацию синтетических данных, таймеров или фиктивных метрик (запрет хардкода 60 FPS, 50MB RAM и т.д.). UI должен отражать истинное состояние бэкенда и оборудования. | `useFps.ts`, `useMemoryTelemetry.ts`, `useLiveOpenCodeSync.ts` |
| **INV-06** | Causal Event Monotonicity (HLC) | Порядковые номера последовательностей (`sequenceId`) должны строго возрастать. Сброс `maxSeqRef` в 0 допустим только при явной смене сессии; при обновлении текущей активной сессии указатель последовательности сбрасывать запрещено. | `useLiveOpenCodeSync.ts` |
| **INV-12** | Model-Agnostic Telemetry | Окно контекста, цена и семантика токенов **никогда не выводятся из названия модели**. Контекстное окно берется только из атрибутов сессии (`contextWindow`). Если параметр не задан — процент насыщения `saturationPct = null`, статус `'unknown'`. | `useAppTelemetrySnapshot.ts` |
| **ACT-01** | Unified Activity Predicate (TD-06) | Разделение событий на «реальную активность исполнения» и «пассивную телеметрию» выполняется исключительно через общую чистую функцию `isExecutionActivity(event)`. Запрещены inline-проверки типов событий. | `useLiveOpenCodeSync.ts`, `src/domain/activityPredicate.ts` |
| **LIFE-01** | Three-State Lifecycle Demotion | Сессия в статусе `active` автоматически переходит в `idle`, если в течение 60 000 мс не поступало событий реальной активности. Любое новое событие активности мгновенно возвращает сессию в `active`. Пассивные события (`metricsTick`) не продлевают активность. | `useLiveOpenCodeSync.ts` |
| **CHUNK-01** | Non-Blocking Ingestion (BUG-010) | Первичная загрузка крупных батчей событий (>100 штук) обязана разбиваться на порции по 100 элементов с отдачей управления браузеру через `requestAnimationFrame` для сохранения отзывчивости UI (60 FPS). | `useLiveOpenCodeSync.ts` (`ingestEventsChunked`) |
| **SCROLL-01** | User Selection Immunity | Автоматический скролл к концу потока не должен прерывать пользовательское выделение текста мышиным курсором внутри контейнера или сбрасывать выделенный диапазон DOM Range. | `useStickyAutoscroll.ts` |
| **WIN-01** | Single-Source Popout Isolation | При открытии отдельного окна агента главное окно переходит в режим ожидания/заглушки («Viewing in Native Window»), а синхронизация шагов выполняется через изолированный `BroadcastChannel`. Закрытие нативного окна мгновенно возвращает рендеринг в главное окно. | `useDetachedWindow.ts` |

---

## 3. Модели данных, интерфейсы и DTO (Data Structures & Types)

Все типы данных строго типизированы на TypeScript. При взаимодействии с Tauri IPC они соответствуют сериализованным DTO Rust бэкенда (`camelCase`).

### 3.1. Типы синхронизации сессий и батчинга (`useLiveOpenCodeSync`)

```typescript
export interface UseLiveOpenCodeSyncResult {
  /** Список всех обнаруженных в системе сессий (из SQLite баз адаптеров) */
  availableSessions: AgentSession[];
  /** Идентификатор текущей выбранной сессии или null */
  activeSessionId: SessionId | null;
  /** Функция программного переключения активной сессии */
  setActiveSessionId: (id: SessionId) => void;
  /** Функция принудительного повторного сканирования баз и процессов хоста */
  refreshSessions: () => Promise<void>;
  /** Импорт исторической сессии из JSON-файла */
  importSessionJson: (file: File) => Promise<SessionId>;
  /** Флаг состояния загрузки агрегата или обновления списка */
  isLoading: boolean;
  /** Диагностический статус SQLite базы данных OpenCode */
  dbStatus: OpenCodeDbStatus | null;
  /** Статус активности процессов хост-агентов (OpenCode, Antigravity, Cursor и т.д.) */
  hostProcessesStatus: HostProcessesStatus | null;
}

export interface IngestChunkedOptions {
  /** Порог количества событий, выше которого включается нарезка на чанки (по умолчанию 100) */
  chunkThreshold?: number;
  /** Размер одного квантового чанка (по умолчанию 100) */
  chunkSize?: number;
  /** Функция прерывания: возвращает true, если операция потеряла актуальность (например, сессия переключена) */
  shouldAbort?: () => boolean;
  /** Колбэк, вызываемый синхронно сразу после применения первого чанка (для немедленного выбора агента в UI) */
  onFirstChunk?: () => void;
  /** Функция уступки потока браузеру (по умолчанию yieldToNextFrame на базе requestAnimationFrame) */
  yieldFn?: () => Promise<void>;
}

export interface OpenCodeDbStatus {
  found: boolean;
  path: string | null;
  sessionCount: number;
}

export interface HostProcessesStatus {
  opencodeRunning: boolean;
  antigravityRunning: boolean;
  cursorRunning: boolean;
  clineRunning: boolean;
  rooRunning: boolean;
  claudeCodeRunning?: boolean;
  totalRunningAgents: number;
}

export interface SessionAggregateResponse {
  session: AgentSession;
  subagents: AgentSession[];
  events: AgentEvent[];
  totalTokens: TokenUsage;
}
```

### 3.2. Типы системной телеметрии (`useFps`, `useMemoryTelemetry`)

```typescript
export interface FpsMetrics {
  /** Текущая частота кадров (кадров в секунду), вычисленная по скользящему окну rAF */
  fps: number;
  /** Среднее время доставки кадра в миллисекундах (frame duration latency) */
  frameTimeMs: number;
}

export interface MemoryTelemetry {
  /** Отформатированная строка потребления памяти (например, "88MB") или "N/A" */
  formattedMb: string;
  /** Источник полученной метрики:
   * - 'process_rss': системный замер RSS процесса Tauri через Win32 API
   * - 'js_heap': замер кучи браузера window.performance.memory.usedJSHeapSize
   * - 'unavailable': метрика недоступна (честный статус отсутствия данных)
   */
  source: 'process_rss' | 'js_heap' | 'unavailable';
}

export interface ProcessMemoryDto {
  residentSetBytes: number;
  formattedMb: string;
}
```

### 3.3. Типы автоскролла и компенсации макета (`useStickyAutoscroll`)

```typescript
export interface UseStickyAutoscrollOptions {
  /** Порог расстояния от нижнего края (в пикселях), при котором скролл считается залипшим (по умолчанию 40px) */
  threshold?: number;
  /** Признак принудительного скролла вниз при первом монтировании компонента */
  autoScrollOnMount?: boolean;
}

export interface UseStickyAutoscrollResult<T extends HTMLElement = HTMLDivElement> {
  /** React Ref для привязки к скроллируемому DOM-контейнеру */
  containerRef: React.RefObject<T | null>;
  /** Флаг: находится ли контейнер в залипшем состоянии у нижнего края */
  isSticky: boolean;
  /** Счетчик новых элементов/строк, поступивших с момента открепления скролла пользователем */
  unreadCount: number;
  /** Обработчик нативного DOM-события onScroll контейнера */
  handleScroll: () => void;
  /** Метод возврата к автоскроллу (плавный скролл вниз, сброс unreadCount в 0, перевод isSticky в true) */
  resumeScroll: () => void;
  /** Уведомление хука о добавлении N новых строк/событий в список */
  notifyItemAdded: (count?: number) => void;
  /** Метод сохранения относительного положения скролла при мутациях макета (раскрытие спойлеров/аккордеонов) */
  preserveScrollPosition: (action: () => void, targetElement?: HTMLElement | null) => void;
  /** Программный скролл вниз с защитой от срыва пользовательского выделения текста */
  scrollToBottom: (smooth?: boolean, force?: boolean) => void;
  /** Внутренний Ref флага программного выполнения скролла */
  isAutoScrollingRef: React.MutableRefObject<boolean>;
  /** Внутренний Ref нажатия кнопки мыши в контейнере (drag-selection) */
  isMouseDownRef: React.MutableRefObject<boolean>;
  /** Метод проверки наличия активного выделения текста в DOM-дереве контейнера */
  isUserSelecting: () => boolean;
}
```

### 3.4. Типы уведомлений и супервизора трея (`useNotificationSupervisor`)

```typescript
export interface UseNotificationSupervisorOptions {
  /** Обработчик клика по интерактивному системному уведомлению (переход к сессии и шагу) */
  onInspectSession?: (sessionId: string, stepId?: string) => void;
}

export interface TrayStatusResponse {
  /** Общий статус индикатора: 'idle' (норма), 'attention' (требуется внимание), 'critical' (авария) */
  status: 'idle' | 'attention' | 'critical';
  /** Количество активных сессий агентов на хосте */
  activeSessions: number;
  /** Количество непрочитанных/активных предупреждений */
  alertCount: number;
  /** Максимальная скорость сжигания токенов среди агентов */
  maxVelocity: number;
  /** Признак временного заглушения звуковых/всплывающих уведомлений оператором */
  silenced: boolean;
}

export interface NotificationActionPayload {
  sessionId: string;
  stepId?: string;
  action: string;
}

export interface SwarmFailureReport {
  /** Идентификаторы агентов, у которых зафиксирован сбой или циклическая стагнация */
  failedAgents: string[];
  /** Причины ошибок (loop, timeout, token_exhaustion и др.) */
  errorReasons: string[];
  /** Временное окно детекции стагнации */
  windowStartMs: number;
  windowEndMs: number;
}
```

### 3.5. Типы открепляемых окон и Picture-in-Picture (`useDetachedWindow`)

```typescript
export interface UseDetachedWindowOptions {
  /** Идентификатор открепляемого агента */
  agentId: string;
  /** Идентификатор сессии агента */
  sessionId: string;
}

export interface UseDetachedWindowResult {
  /** Флаг: откреплен ли данный агент в отдельное нативное окно */
  isDetached: boolean;
  /** Флаг: находится ли нативное окно в режиме PiP (миниатюра 360x240 поверх всех окон) */
  isPip: boolean;
  /** Метод открытия отдельного окна через Tauri IPC */
  detach: () => Promise<void>;
  /** Метод возврата окна обратно в главный грид приложения (re-dock) */
  redock: () => Promise<void>;
  /** Метод переключения режима Picture-in-Picture */
  togglePip: () => Promise<void>;
  /** Ссылка на HTML5 BroadcastChannel для прямой передачи сообщений между окнами */
  channel: BroadcastChannel | null;
}
```

### 3.6. Типы снимка здоровья контекста и инспектора Anti-Slop Guardian (`useAppTelemetrySnapshot.ts`)

> *Примечание*: модуль `src/hooks/useAppTelemetrySnapshot.ts` импортирует доменные типы телеметрии из `src/components/telemetry` (Part 14) и типы диагностики Anti-Slop Guardian из `src/domain/antiSlopTypes.ts` (решение SPEC.md §11.11, устраняющее обратную зависимость от UI-компонентов).

```typescript
export type ContextZone = 'unknown' | 'nominal' | 'caution' | 'imminent' | 'critical';

export interface DetailedTokens {
  system: number;
  messages: number;
  toolCalls: number;
  thinking: number;
  total: number;
}

export interface ContextHealthSnapshot {
  sessionId: string;
  timestamp: number;
  sequenceId: number;
  /** Предельная емкость окна модели в токенах (null если модель неизвестна) */
  maxTokens: number | null;
  /** Детализированная разбивка токенов активного шага (null если нет данных) */
  currentTokens: DetailedTokens | null;
  /** Процент насыщения окна активным шагом (0..100%+, null если окно неизвестно) */
  saturationPct: number | null;
  /** Скорость сжигания контекста (токенов в секунду по EMA) */
  burnVelocityTokPerSec: number;
  /** Прогнозируемое число секунд до достижения порога компакции 85% */
  projectedSecondsRemaining: number | null;
  /** Цветовая зона риска контекста */
  status: ContextZone;
  /** Количество выполненных компакций (из сессии или шагов) */
  compactionCount: number | null;
}

export type SlopSeverity = 'low' | 'medium' | 'high' | 'critical';

export type SlopViolationType =
  | 'tautological_assertion'
  | 'zero_assertion'
  | 'stagnation_loop'
  | 'perimeter_breach'
  | 'repetition';

export interface SlopAlert {
  id: string;
  kind: SlopViolationType;
  severity: SlopSeverity;
  timestamp: number;
  title: string;
  details: string;
  offendingSnippet?: string;
  recommendation: string;
}

export interface SlopDiagnosticReport {
  compositeScore: number;
  tautologyCount: number;
  stagnationLoopCount: number;
  perimeterBreachCount: number;
  alerts: SlopAlert[];
}
```

---

## 4. Детальная спецификация хуков и функций

### 4.1. `useLiveOpenCodeSync` — Реактивная синхронизация сессий, событий и жизненного цикла

#### Назначение
Главный оркестратор взаимодействия клиентского интерфейса с SQLite WAL бэкендом. Отвечает за:
- Первичное и периодическое обнаружение всех агентных сессий в хранилище.
- Загрузку полного агрегата активной сессии (корневой агент, субагенты, история событий, счетчики токенов).
- Неблокирующую порционную загрузку истории шагов (чанкование с уступкой кадра).
- Фоновый поллинг новых дельт событий каждые 750 мс с контролем монотонности указателя последовательности `sequenceId`.
- Периодическую дифференциальную сверку (pull-reconciliation раз в 3000 мс) для синхронизации незавершенных шагов, диффов и мыслей CoT.
- Управление трехфазным жизненным циклом сессии (`active` / `idle` / `archived`) на основе чистой функции `isExecutionActivity`.
- Импорт архивных JSON-сессий и подавление поллинга для статических архивов (инвариант D18).

#### Сигнатура
```typescript
export function useLiveOpenCodeSync(targetSessionId?: string | null): UseLiveOpenCodeSyncResult
```

#### Параметры входа
- `targetSessionId` (опционально, `string | null`): Если передан (например, в изолированном окне `DetachedApp`), хук работает в режиме целевой сессии: немедленно загружает только указанную сессию и фиксирует ее в качестве активной без автоматического переключения на первую сессию из общего списка.

#### Возвращаемое значение
Объект `UseLiveOpenCodeSyncResult` с полным набором реактивных данных и методов управления.

---

#### Вспомогательная функция `yieldToNextFrame`
```typescript
export const yieldToNextFrame = (): Promise<void>
```
- **Назначение**: Уступка выполнения главному потоку браузера для отрисовки кадра анимации перед обработкой следующей порции событий.
- **Алгоритм**:
  1. Проверяет наличие глобальной функции `window.requestAnimationFrame`.
  2. Если доступна, возвращает Promise, разрешающийся внутри колбэка `requestAnimationFrame(() => resolve())`.
  3. В тестовом/SSR окружении без DOM выполняет фоллбэк на `setTimeout(resolve, 0)`.

---

#### Вспомогательная функция `ingestEventsChunked`
```typescript
export async function ingestEventsChunked(
  events: AgentEvent[],
  ingestBatchSync: (batch: AgentEvent[]) => void,
  options?: IngestChunkedOptions
): Promise<void>
```
- **Назначение**: Защита пользовательского интерфейса от блокировки главного потока (UI freeze) при первичной загрузке длинных сессий (сотни и тысячи шагов/чанков).
- **Константы по умолчанию**:
  - `INITIAL_BATCH_CHUNK_THRESHOLD = 100`: Порог, до которого события передаются в хранилище единым синхронным вызовом.
  - `INITIAL_BATCH_CHUNK_SIZE = 100`: Размер порции при разбиении.
- **Алгоритм**:
  1. Если `events.length <= chunkThreshold` (по умолчанию ≤ 100):
     - Вызывается `ingestBatchSync(events)`.
     - Вызывается колбэк `options.onFirstChunk?.()`.
     - Завершение выполнения.
  2. Если `events.length > chunkThreshold`:
     - Цикл по событиям с шагом `chunkSize` (`i = 0; i < events.length; i += chunkSize`).
     - Перед каждым чанком проверяется `options.shouldAbort?.()`. Если `true` (сессия сменилась в процессе загрузки) — немедленный выход.
     - Отрезается срез `chunk = events.slice(i, i + chunkSize)`.
     - Вызывается `ingestBatchSync(chunk)`.
     - При обработке нулевого чанка (`i === 0`) вызывается `options.onFirstChunk?.()` (чтобы немедленно сделать сессию выбранной в UI).
     - Если после текущего чанка еще остались элементы (`i + chunkSize < events.length`), вызывается `await yieldFn()`, позволяя браузеру выполнить композитинг кадра (60 FPS).

---

#### Внутреннее состояние и ссылки (Refs) хука
1. `maxSeqRef = useRef<number>(0)`: Хранит наивысший подтвержденный порядковый номер события (`high-water mark sequenceId`).
2. `activeSessionRef = useRef<SessionId | null>(activeSessionId)`: Ссылка на текущий `activeSessionId` для защиты от race conditions в асинхронных замыканиях.
3. `isPollingRef = useRef<boolean>(false)`: Concurrency Guard — защищает от наложения параллельных тиков опроса, если IPC-запрос выполняется дольше 750 мс.
4. `pollCountRef = useRef<number>(0)`: Счетчик тиков поллинга для распределения периодических фоновых задач (реконсиляция и статус хост-процессов).
5. `loadGenerationRef = useRef<number>(0)`: Поколение загрузки (Generation Counter) для атомарного прерывания устаревших запросов при быстром переключении сессий (Race Condition Ping-Pong Guard).
6. `loadedSessionIdRef = useRef<SessionId | null>(null)`: Идентификатор последней полностью загруженной сессии для предотвращения лишнего сброса хранилища.
7. `importedIdsRef = useRef<Set<SessionId>>(new Set())`: Множество ID импортированных архивов для полного отключения сетевого/IPC поллинга (Инвариант D18).

---

#### Детальный алгоритм работы `useLiveOpenCodeSync`

##### 1. Загрузка деталей сессии (`loadSessionDetails(sessionId)`)
- **Вход**: Идентификатор сессии `sessionId`.
- **Шаги**:
  1. Инкрементирует поколение `currentGen = ++loadGenerationRef.current`.
  2. Выставляет флаг `isLoading = true`.
  3. Вызывает IPC команду `getSessionAggregate(sessionId)`.
  4. Проверяет актуальность поколения: если `currentGen !== loadGenerationRef.current`, загрузка отменяется без мутаций состояния.
  5. Проверяет смену сессии: если `loadedSessionIdRef.current !== sessionId` (произошло переключение на другую сессию):
     - Вызывает `useAgentStore.getState().reset()` для очистки шагов, логов и диффов предыдущей сессии.
     - Сбрасывает `maxSeqRef.current = 0`.
     - Запоминает `loadedSessionIdRef.current = sessionId`.
     *(Если же это перезагрузка той же самой активной сессии, `reset()` не вызывается, а `maxSeqRef` не обнуляется — защита от потери инкрементов)*.
  6. Формирует плоский список всех агентов: корневая сессия `agg.session` + все дочерние субагенты `agg.subagents`.
  7. Генерирует системные события `sessionDiscovered` для каждого найденного агента.
  8. Объединяет события `sessionDiscovered` с историческими событиями `agg.events`.
  9. Обновляет `maxSeqRef.current`, находя максимальный `sequenceId` среди всех событий агрегата.
  10. Запускает `ingestEventsChunked` с колбэком `onFirstChunk: () => selectAgent(rootSessionId)` и проверкой отмены по `currentGen`.
  11. В блоке `finally`: если поколение актуально, сбрасывает `isLoading = false`.

##### 2. Обновление списка сессий (`refreshSessions()`)
- **Шаги**:
  1. Запрашивает статус базы данных: `getOpencodeDbStatus()`.
  2. Запрашивает статус процессов хоста: `getHostProcessesStatus()`.
  3. Запрашивает список сессий: `getAllSessions()`.
  4. Если сессии найдены:
     - Обновляет `availableSessions`.
     - Вычисляет следующий `activeSessionId`: предпочитает `targetSessionId` или текущий выбранный ID, если он присутствует в списке; иначе берет первую сессию из списка `list[0].sessionId`.
     - Загружает детали выбранной сессии через `loadSessionDetails(nextId)`.
  5. Если список пуст, но передан `targetSessionId`: пытается загрузить его.
  6. Если список от IPC пуст: проверяет наличие сессий в глобальном хранилище Zustand. При наличии берет их, при отсутствии переходит в честное пустое состояние (`availableSessions = []`, `activeSessionId = null`).

##### 3. Фоновый реактивный цикл поллинга (Интервал 750 мс)
Запускается по эффекту, привязанному к `activeSessionId`.
Каждый тик (750 мс) выполняет следующую последовательность:
1. **Защита от параллелизма**: Если `isPollingRef.current === true` или компонент размонтирован — тик пропускается. Устанавливается `isPollingRef.current = true`.
2. **Инвариант D18 (Статические архивы)**: Если `importedIdsRef.current.has(activeSessionId)` (сессия является импортированным JSON-файлом) — поллинг пропускается, цикл переходит в `finally`.
3. **Опрос дельты событий**: Вызывает `pollSessionEvents(activeSessionId, maxSeqRef.current)`.
4. **Проверка актуальности**: Если после завершения асинхронного вызова активная сессия изменилась — полученная дельта отбрасывается.
5. **Обработка дельты**:
   - При наличии новых событий вызывает `ingestBatchSync(delta)`.
   - Итерирует поступившие события и монотонно обновляет указатель:  
     `for (const ev of delta) { const seq = ev?.payload?.sequenceId ?? 0; if (seq > maxSeqRef.current) maxSeqRef.current = seq; }`
   - **Фильтрация активности (TD-06, ACT-01)**: Проверяет наличие реальной активности исполнения через единый предикат:  
     `const hasRealActivity = delta.some((ev) => isExecutionActivity(ev));`
   - Если `hasRealActivity === true`:
     - Фиксирует флаг тика `hadActivityThisTick = true`.
     - Извлекает максимальный физический таймстемп события `latestEventMs`.
     - Переводит сессию в статус `'active'` в хранилище через `updateSessionLifecycle(currentSession, 'active', latestEventMs > 0 ? latestEventMs : undefined)`.
     - Обновляет `lifecycle: 'active'` и `updatedAtMs` в локальном состоянии `availableSessions`.
   - Если дельта содержит только пассивную телеметрию (`metricsTick`): сессия **НЕ** переводится в `active`, а ее временные метки не модифицируются.
6. **Периодическая сверка агрегата (Pull-Reconciliation раз в ~3000 мс)**:
   - Задумывалась для срабатывания каждый 4-й тик (`(count + 1) % 4 === 0`).
   - Вызывает `getSessionAggregate(currentSession)`.
   - Сравнивает полученные карточки шагов с текущими карточками в хранилище Zustand по `stepId`.
   - Выделяет только те события, которые несут реальное обновление состояния (новый шаг, изменившийся `status`, `textContent`, `humanThoughtRu`, `toolCall.output` или `toolCall.status`).
   - Избыточные чанки `stepStreamingChunk` в процессе реконсиляции отфильтровываются.
   - Изменившиеся события синхронно передаются в `ingestBatchSync`, а `maxSeqRef.current` обновляется.
7. **Периодический опрос процессов хоста (раз в ~3750 мс)**:
   - Задумывался для срабатывания каждый 5-й тик (`(count + 1) % 5 === 0`).
   - Вызывает `getHostProcessesStatus()` и обновляет `hostProcessesStatus`.
   - **Устранение зацикливания счетчика тиков (решение SPEC.md §10.35)**: В старой реализации `useLiveOpenCodeSync.ts` (строки 313 и 354) одна и та же переменная `pollCountRef.current` мутировалась дважды за один и тот же тик (`(c+1)%4`, затем `(c+1)%5`), из-за чего значение зацикливалось как `2 -> 4 -> 2 -> 4` и **никогда не становилось равным 0** после начального запуска, навсегда останавливая как pull-reconciliation (~3с), так и опрос процессов хоста (~3.75с).  
     *Нормативное требование*: реализовать единый монотонный счётчик тиков `pollTickCountRef.current++` с независимыми условиями `tick % 4 === 0` (реконсиляция) и `tick % 5 === 0` (опрос процессов).
   - **Очистка мертвых зависимостей (решение SPEC.md §10.37)**: В старой реализации `useLiveOpenCodeSync.ts` из `useAgentStore` извлекались `ingestBatch` и `flushPendingEvents` и добавлялись в зависимости `useEffect` (строка 398), но внутри эффекта и хука использовался исключительно синхронный `ingestBatchSync`. **Нормативное требование**: Удалить неиспользуемые переменные `ingestBatch` и `flushPendingEvents` из селекторов и зависимостей `useEffect`.
   - **Устранение гонки инициализации целевой сессии (решение SPEC.md §10.38)**: В первичном `useEffect` при наличии `targetSessionId` (строки 227–234) параллельный вызов `loadSessionDetails(targetSessionId)` и `refreshSessions()` инкрементировал `loadGenerationRef.current`, из-за чего первый запрос мог отменяться вторым. **Нормативное требование**: При наличии `targetSessionId` подавлять вызов загрузки сессии внутри `refreshSessions`, гарантируя детерминированный приоритет целевой сессии.
8. **Понижение активности до IDLE (Инвариант LIFE-01, таймаут 60 сек)**:
   - Выполняется, только если в текущем тике не было реальной активности (`!hadActivityThisTick`).
   - Если текущая сессия имеет `lifecycle === 'active'`, у неё задан `updatedAtMs` и `Date.now() - session.updatedAtMs >= 60_000`:
     - Переводит сессию в статус `'idle'` в хранилище через `updateSessionLifecycle(activeSessionId, 'idle')`.
     - Обновляет `lifecycle: 'idle'` в `availableSessions`.
9. В блоке `finally` сбрасывает `isPollingRef.current = false`.

##### 4. Импорт архивной сессии (`importSessionJson(file)`)
- **Вход**: Объект `File` из input file браузера.
- **Шаги**:
  1. Читает текст файла через `await file.text()`.
  2. Вызывает IPC команду `importOpenCodeSessionJson(file.name, contents)`.
  3. Запускает `await refreshSessions()`.
  4. Переключает активную сессию на импортированную `agg.session.sessionId` (`handleSelectSession`).
  5. Возвращает строковый ID импортированной сессии.

---

### 4.2. `useFps` — Честный замер производительности рендеринга и частоты кадров

#### Назначение
Реализует инвариант **Zero-Fake-Stub**: выполняет реальный математический замер частоты отрисовки кадров окна приложения на базе нативного скользящего окна `window.requestAnimationFrame`. Вычисляет среднюю задержку между кадрами (frame latency duration) и троттлит обновление состояния React (по умолчанию раз в 500 мс) для предотвращения каскадных повторных рендеров дочерних компонентов.

#### Сигнатура
```typescript
export function useFps(sampleIntervalMs: number = 500): FpsMetrics
```

#### Параметры входа
- `sampleIntervalMs` (`number`, по умолчанию `500`): Интервал сэмплирования в миллисекундах. Определяет, как часто накопленная статистика кадров пересчитывается и передается в состояние React.

#### Возвращаемое значение
Объект `FpsMetrics`:
- `fps` (`number`): Округлённая частота кадров в секунду (от 1 до максимума дисплея, номинально 60).
- `frameTimeMs` (`number`): Средняя длительность кадра в миллисекундах с точностью до одного знака (номинально 16.6 мс).

#### Внутреннее состояние и ссылки (Refs)
- `frameCountRef = useRef<number>(0)`: Счётчик кадров, прошедших за текущий интервал сэмплирования.
- `lastSampleTimeRef = useRef<number | null>(null)`: Временная метка начала текущего окна сэмплирования.
- `totalFrameDeltaRef = useRef<number>(0)`: Сумма дельт времени между последовательными кадрами внутри окна.
- `lastFrameTimeRef = useRef<number | null>(null)`: Временная метка предыдущего кадра rAF.

#### Алгоритм
1. **Инициализация**: Возвращает номинальное стартовое состояние `{ fps: 60, frameTimeMs: 16.6 }`.
2. **Проверка окружения**: Если `typeof window === 'undefined'` или `window.requestAnimationFrame` отсутствует (SSR или headless тесты), завершает эффект без ошибок.
3. **Функция тика (`tick(now)`):**
   - Вычисляет дельту относительно предыдущего кадра: `delta = now - lastFrameTimeRef.current`.
   - Накапливает дельту: `totalFrameDeltaRef.current += delta`.
   - Запоминает `lastFrameTimeRef.current = now`.
   - Если окно сэмплирования еще не началось (`lastSampleTimeRef.current === null`), инициализирует его `now` и обнуляет счетчики.
   - Иначе инкрементирует `frameCountRef.current += 1`.
   - Проверяет истечение интервала: `elapsed = now - lastSampleTimeRef.current`.
   - Если `elapsed >= sampleIntervalMs`:
     - Вычисляет реальный FPS: `Math.max(1, Math.round((frameCount * 1000) / elapsed))`.
     - Вычисляет среднюю задержку кадра: `frameCount > 0 ? Number((totalFrameDelta / frameCount).toFixed(1)) : 16.6`.
     - Передает вычисленные значения в `setMetrics({ fps, frameTimeMs })`.
     - Сбрасывает счетчики `frameCount = 0`, `totalFrameDelta = 0` и фиксирует `lastSampleTime = now`.
   - Запрашивает следующий кадр через `rafId = window.requestAnimationFrame(tick)`.
4. **Очистка (Cleanup)**: При размонтировании вызывает `window.cancelAnimationFrame(rafId)`.

---

### 4.3. `useMemoryTelemetry` — Опрос Resident Set Size (RSS) и браузерной кучи

#### Назначение
Предоставляет системную телеметрию потребления оперативной памяти десктопным приложением. В соответствии с инвариантом **Fail Loudly & No Silent Fallbacks** честно опрашивает нативный бэкенд Tauri через Win32 API (`get_process_memory_info`), при недоступности обращается к `performance.memory.usedJSHeapSize`, а при полном отсутствии данных возвращает `"N/A"` со статусом `'unavailable'`.

#### Вспомогательная функция `getBrowserJsHeapMb`
```typescript
export function getBrowserJsHeapMb(): string | null
```
- **Назначение**: Безопасное чтение размера используемой кучи JavaScript из нестандартного API браузера Chromium (`performance.memory.usedJSHeapSize`).
- **Алгоритм**:
  1. Проверяет наличие `window.performance.memory.usedJSHeapSize`.
  2. Если значение является положительным числом, переводит байты в мегабайты: `Math.round(heapBytes / (1024 * 1024))`.
  3. Возвращает форматированную строку вида `"${mb}MB"`.
  4. Если API не поддерживается (Firefox, WebKit, SSR), возвращает `null`.

#### Сигнатура `useMemoryTelemetry`
```typescript
export function useMemoryTelemetry(intervalMs: number = 2500): MemoryTelemetry
```

#### Параметры входа
- `intervalMs` (`number`, по умолчанию `2500`): Интервал между последовательными замерами памяти в миллисекундах.

#### Возвращаемое значение
Объект `MemoryTelemetry`:
- `formattedMb` (`string`): Например `"88MB"` или `"N/A"`.
- `source` (`'process_rss' | 'js_heap' | 'unavailable'`).

#### Алгоритм
1. **Ленивая начальная инициализация**: Пытается сразу синхронно прочитать `getBrowserJsHeapMb()`. Если доступно — `{ formattedMb, source: 'js_heap' }`, иначе `{ formattedMb: 'N/A', source: 'unavailable' }`.
2. **Асинхронная процедура сэмплирования (`sample()`):**
   - Проверяет признак нативного окружения Tauri: `isTauriEnvironment()`.
   - Если в Tauri: вызывает IPC команду `getProcessMemoryInfo()`.
   - При успешном ответе устанавливает `{ formattedMb: info.formattedMb, source: 'process_rss' }` и завершает сэмплирование.
   - При ошибке IPC (или вне Tauri) переходит к фоллбэку: вызывает `getBrowserJsHeapMb()`.
   - Если куча браузера вернула строку: устанавливает `{ formattedMb: heap, source: 'js_heap' }`.
   - Если и куча недоступна: устанавливает `{ formattedMb: 'N/A', source: 'unavailable' }`.
3. **Запуск**: Немедленно выполняет первый вызов `sample()`, затем устанавливает периодический таймер `setInterval(sample, intervalMs)`.
4. **Очистка**: Очищает интервал и выставляет флаг `isMounted = false` для предотвращения утечек памяти и обновления состояния размонтированного компонента.

---

### 4.4. `useStickyAutoscroll` — Умный залипающий автоскролл и компенсация макета

#### Назначение
Реализует специализированный UX-инвариант для высокоскоростных потоковых компонентов (VirtualTerminal с ANSI-выводом и CotStreamView с цепочкой рассуждений модели):
- Автоматически удерживает скролл у нижнего края при поступлении новых данных, пока пользователь находится в «залипшей» зоне (до 40px от дна).
- Мгновенно открепляет скролл, если пользователь прокрутил содержимое вверх, и начинает подсчет поступивших непрочитанных строк (`unreadCount`).
- Автоматически возвращает залипание, если пользователь вручную доскроллил обратно до нижнего края (без обязательного нажатия на кнопку).
- Предоставляет защищенный механизм компенсации смещения макета (`preserveScrollPosition`) при раскрытии и сворачивании аккордеонов.
- **Инвариант SCROLL-01**: Автоматический скролл строго подавляется, если пользователь удерживает кнопку мыши нажатой внутри контейнера (`isMouseDownRef`) или если в DOM выделен текст (`window.getSelection()`).

#### Сигнатура
```typescript
export function useStickyAutoscroll<T extends HTMLElement = HTMLDivElement>(
  options: UseStickyAutoscrollOptions = {}
): UseStickyAutoscrollResult<T>
```

#### Параметры входа
- `options.threshold` (`number`, по умолчанию `40`): Порог расстояния от нижнего края контейнера в пикселях.
- `options.autoScrollOnMount` (`boolean`, по умолчанию `undefined`): Флаг принудительной прокрутки вниз при монтировании.  
  **Нормативное требование (решение SPEC.md §10.36)**: В старой реализации опция `autoScrollOnMount` была объявлена в интерфейсе `UseStickyAutoscrollOptions`, но игнорировалась в теле `useStickyAutoscroll.ts` (строка 28). По спецификации, если передан `autoScrollOnMount === true`, при монтировании хук обязан вызвать `scrollToBottom(false, true)`.

#### Возвращаемое значение
Объект `UseStickyAutoscrollResult<T>` (см. раздел 3.3).

#### Внутреннее состояние и ссылки (Refs)
- `containerRef = useRef<T | null>(null)`: Ref для целевого DOM-элемента.
- `[isSticky, setIsSticky] = useState<boolean>(true)`: Флаг залипания.
- `[unreadCount, setUnreadCount] = useState<number>(0)`: Счётчик непрочитанных элементов.
- `isAutoScrollingRef = useRef<boolean>(false)`: Флаг активного программного скролла (защищает от ложного открепления залипания из-за промежуточных событий `onScroll`).
- `isMouseDownRef = useRef<boolean>(false)`: Флаг зажатия кнопки мыши в контейнере.
- `scrollTimeoutRef = useRef<any>(null)`: Таймаут сброса флага автоскролла.

#### Алгоритмы ключевых методов

##### 1. Отслеживание зажатия мыши (Mouse Press Tracking)
- При монтировании вешает глобальные слушатели `mousedown` и `mouseup` на `window`.
- При `mousedown`: если событие произошло внутри `containerRef.current` (`container.contains(e.target)`), выставляет `isMouseDownRef.current = true`.
- При `mouseup`: сбрасывает `isMouseDownRef.current = false`.

##### 2. Проверка активного пользовательского выделения (`isUserSelecting()`)
- Получает текущее выделение `window.getSelection()`.
- Если выделение отсутствует, свернуто в точку (`selection.isCollapsed`) или `rangeCount === 0`, возвращает `false`.
- Извлекает `range = selection.getRangeAt(0)`.
- Проверяет, пересекается ли контейнер с `commonAncestorContainer`, `startContainer` или `endContainer`.
- Возвращает `true`, если пользователь выделил любой фрагмент текста внутри скроллируемой области.

##### 3. Обработка скролла (`handleScroll()`)
- Вычисляет расстояние до нижнего края:  
  `distanceToBottom = el.scrollHeight - el.scrollTop - el.clientHeight`
- Определяет близость к дну: `atBottom = distanceToBottom <= threshold`.
- **Защита программного скролла**: Если `isAutoScrollingRef.current === true`:
  - При достижении дна (`atBottom`) сбрасывает `isAutoScrollingRef.current = false`, выставляет `isSticky = true`, обнуляет `unreadCount = 0`.
  - Завершает выполнение без изменения `isSticky` на промежуточных позициях.
- **Пользовательский скролл**:
  - Если `atBottom === true`: пользователь вручную вернулся вниз -> выставляет `isSticky = true`, сбрасывает `unreadCount = 0`.
  - Если `atBottom === false`: пользователь отдалился от дна -> если было `isSticky === true`, выставляет `isSticky = false`.

##### 4. Программный скролл вниз (`scrollToBottom(smooth, force)`)
- Если `!force` и при этом зажата мышь (`isMouseDownRef.current`) или выделен текст (`isUserSelecting()`) -> **отменяет скролл** во избежание срыва курсора пользователя.
- Устанавливает `isAutoScrollingRef.current = true`.
- Очищает предыдущий защитный таймаут.
- Вызывает `el.scrollTo({ top: el.scrollHeight, behavior: smooth ? 'smooth' : 'auto' })` с фоллбэком на прямую запись `el.scrollTop = el.scrollHeight`.
- Запускает защитный таймаут (450 мс для плавного скролла, 50 мс для мгновенного): после завершения анимации сбрасывает `isAutoScrollingRef.current = false` и проверяет, что при достижении порога `isSticky` зафиксирован в `true`, а `unreadCount` сброшен в `0`.

##### 5. Возврат к потоку (`resumeScroll()`)
- Вызывается по клику на плавающую плашку "Scroll to bottom / N new lines".
- Синхронно устанавливает `isSticky = true` и `unreadCount = 0`.
- Принудительно вызывает `scrollToBottom(true, true)` (`force = true`), игнорируя блокировку выделения.

##### 6. Уведомление о новых строках (`notifyItemAdded(count = 1)`)
- Если `isSticky === true`: немедленно прокручивает контейнер вниз через `scrollToBottom(false)`.
- Если `isSticky === false`: инкрементирует `unreadCount = prev + count`.

##### 7. Компенсация смещений макета (`preserveScrollPosition(action, targetElement)`)
- Фиксирует начальную координату элемента относительно вьюпорта:  
  `prevTargetTop = targetElement.getBoundingClientRect().top`.
- Выполняет мутационное действие `action()` (например, раскрытие спойлера блока мыслей).
- В следующем кадре через `requestAnimationFrame`:
  - Измеряет новую координату: `newTargetTop = targetElement.getBoundingClientRect().top`.
  - Вычисляет смещение: `delta = newTargetTop - prevTargetTop`.
  - Если `Math.abs(delta) > 1`: компенсирует смещение прямой коррекцией `currentContainer.scrollTop += delta`.

---

### 4.5. `useNotificationSupervisor` — Супервизор системных уведомлений и трея

#### Назначение
Связывает состояние десктопного значка в системном трее Windows и интерактивные системные уведомления (WinRT / Windows Toast) с состоянием React-приложения:
- Опрашивает начальный статус индикатора трея (`get_tray_badge_status`).
- Слушает асинхронные события изменения статуса трея (`tray:status-changed`).
- Обрабатывает действия оператора по клику на всплывающее уведомление (`notification:action-clicked`), вызывая deep-link переход к нужной сессии и шагу.
- Перехватывает критические предупреждения роя агентов (`swarm:stagnation-alert`) и предоставляет возможность их закрытия в UI.

#### Сигнатура
```typescript
export function useNotificationSupervisor(
  options: UseNotificationSupervisorOptions = {}
): {
  trayStatus: TrayStatusResponse;
  activeAlert: SwarmFailureReport | null;
  dismissActiveAlert: () => void;
}
```

#### Параметры входа
- `options.onInspectSession` (`(sessionId: string, stepId?: string) => void`): Колбэк deep-link перехода к инспекции сессии. Сохраняется в `useRef` для исключения переподписок при изменении ссылки на функцию.

#### Алгоритм
1. **Начальный запрос**: Начальное состояние хука инициализируется как `{ status: 'idle', activeSessions: 0, alertCount: 0, maxVelocity: 0, silenced: false }`. Затем асинхронно вызывается `getTrayBadgeStatus().then(setTrayStatus)`. По инварианту **Honest Empty State (INV-04, решение SPEC.md §10.29)** вне окружения Tauri (`!isTauriEnvironment()`) сервис обязан возвращать честный пустой статус с `activeSessions: 0` (в старой реализации ошибочно возвращалась 1 активная сессия). При ошибке IPC также возвращается `{ status: 'idle', activeSessions: 0, alertCount: 0, maxVelocity: 0, silenced: false }`.
2. **Подписка на статус трея**: Подписывается на событие Tauri `tray:status-changed`. При получении обновляет стейт `trayStatus`.
3. **Подписка на действия уведомлений**: Подписывается на `notification:action-clicked`. Если получено действие `payload.action === 'inspect'`, вызывает `onInspectSessionRef.current(payload.sessionId, payload.stepId)`.
4. **Подписка на алерты роя**: Подписывается на `swarm:stagnation-alert`. При получении отчета о сбое роя сохраняет его в `activeAlert`.
5. **Закрытие алерта**: Метод `dismissActiveAlert = useCallback(() => setActiveAlert(null), [])`.
6. **Очистка**: При размонтировании вызывает все сохраненные функции отписки (`unlisten()`).

---

### 4.6. `useDetachedWindow` — Открепляемые окна агентов и Picture-in-Picture

#### Назначение
Обеспечивает управление жизненным циклом отдельных нативных окон вебвью (`agent-popout-{agentId}`):
- Открытие нативного окна через команду бэкенда `open_popout_window`.
- Возврат агента в главное окно (re-dock) через `close_popout_window`.
- Синхронизация статуса открепления с глобальным хранилищем Zustand (`detachedAgentIds[agentId]`).
- Двусторонняя коммуникация между главным окном и открепленным окном через HTML5 `BroadcastChannel` (`agent-stream-{agentId}`).
- Прямая потоковая трансляция новых завершенных шагов (`stepCompleted`) из Zustand в открепленное окно без промежуточных обращений к базе данных.
- Поддержка компактного режима «картинка в картинке» (PiP): изменение размера на 360x240 и включение флага «поверх всех окон» (`setAlwaysOnTop(true)`).
- Инвариант **Fail Loudly**: Если вызов открытия окна в нативном окружении Tauri терпит неудачу, хук строго сбрасывает статус открепления в `false` и не вводит пользователя в заблуждение сообщением «Viewing in Native Window».

#### Сигнатура
```typescript
export function useDetachedWindow(options: UseDetachedWindowOptions): UseDetachedWindowResult
```

#### Параметры входа
- `agentId` (`string`): Идентификатор открепляемого агента.
- `sessionId` (`string`): Идентификатор родительской сессии.

#### Алгоритм
1. **Идентификация окна**: Формирует метку окна `windowLabel = agent-popout-${agentId}` и имя канала `channelName = agent-stream-${agentId}`.
2. **Проверка собственного окна**: Проверяет, не является ли текущее окно уже открепленным (по параметру URL `mode=detached` в `window.location.search`/`hash`). Если текущее окно само является поп-аутом, хук деактивирует режим открепления для самого себя (`isDetached = false`).
3. **Инициализация `BroadcastChannel`**:
   - Создает `new BroadcastChannel(channelName)`.
   - Навешивает обработчик `onmessage`: при получении сообщений типа `'agent:redock'` или `'REDOCK'` (адресованных текущему агенту) сбрасывает локальные флаги `isDetached = false`, `isPip = false` и синхронизирует состояние в хранилище через `setAgentDetached(agentId, false)`.
4. **Трансляция шагов в канал**:
   - Подписывается на шаги сессии в Zustand (`state.steps[agentId] || state.steps[sessionId]`).
   - Отслеживает максимальный отправленный `sequenceId` (`lastMaxSeq`).
   - При появлении новых шагов отправляет их в канал:  
     `channel.postMessage({ type: 'agent:events', events: [...] })`.
5. **Проверка существующего окна в Tauri (решение SPEC.md §11.14)**:
   - Проверяет через `WebviewWindow.getByLabel(windowLabel)`.
   - Если окно уже существует в системе — автоматически поднимает флаг `isDetached = true`. Состояние открепления не сохраняется в `sessionStorage` (вопрос SPEC.md §11.14), надежным источником истины является прямой опрос API Tauri `WebviewWindow.getByLabel`.
6. **Слушатели системных событий закрытия**:
   - Подписывается на события Tauri `popout_closed` и `popout_redock_requested`.
   - При совпадении `agentId` немедленно переводит агента в прикрепленный режим.
7. **Метод `detach()`**:
   - Вызывает `await invoke('open_popout_window', { agentId, sessionId })`.
   - При успехе переводит `localIsDetached = true` и `setAgentDetached(agentId, true)`.
   - При ошибке: в чистом браузере/тестах переводит в мок-режим, а в нативном Tauri логирует ошибку и строго выставляет `false` (Fail Loudly).
8. **Метод `redock()`**:
   - Вызывает `invoke('close_popout_window', { agentId })`.
   - Отправляет в `BroadcastChannel` оба сигнала: `{ type: 'REDOCK', agentId }` и `{ type: 'agent:redock', agentId }`.
   - Сбрасывает `localIsDetached = false`, `isPip = false` и удаляет ID из хранилища.
9. **Метод `togglePip()`**:
   - Получает объект окна через `WebviewWindow.getByLabel(windowLabel)`.
   - Если окно найдено:
     - При переходе в PiP: вызывает `win.setAlwaysOnTop(true)` и `win.setSize({ type: 'Logical', width: 360, height: 240 })`.
     - При возврате из PiP: вызывает `win.setAlwaysOnTop(false)` и `win.setSize({ type: 'Logical', width: 1100, height: 800 })`.
     - Инвертирует флаг `isPip`.
   - Если окно не найдено или произошла ошибка (веб/тестовый режим): переключает локальное состояние `setIsPip((prev) => !prev)`.

---

### 4.7. `useAppTelemetrySnapshot.ts`: `createContextSnapshot` и константа `DEFAULT_SLOP_REPORT`

#### Назначение
Модуль `src/hooks/useAppTelemetrySnapshot.ts` **не экспортирует React-хук** `useAppTelemetrySnapshot`, а содержит:
1. Чистую функцию синтеза снимка здоровья контекстного окна модели (`createContextSnapshot`).
2. Дефолтный статический отчет анти-слоп диагностики (`DEFAULT_SLOP_REPORT`).

Реализует строгие инварианты телеметрии проекта:
- **Инвариант Model-Agnostic Telemetry (INV-12)**: Емкость контекстного окна берется строго из сессии (`contextWindow`). Вычисление емкости по имени модели («claude-3-5-sonnet значит 200k») категорически запрещено.
- **Инвариант Active vs Cumulative**: Процент насыщения рассчитывается исключительно по токенам **активного шага** (`activeContextTokens`), а не по накопительному итогу всей сессии (`tokens.total`). Откат к `tokens.total` строго запрещен (иначе в длинных сессиях насыщение отображалось бы как 5000%).
- **Инвариант Unclamped Saturation**: Насыщение свыше 100% не обрезается, а отображается как есть (например, 125%), являясь прямым визуальным сигналом переполнения окна или неверной конфигурации.

#### Сигнатура `createContextSnapshot`
```typescript
export function createContextSnapshot(
  selectedAgent: AgentSession | undefined,
  steps?: StepCard[]
): ContextHealthSnapshot
```

#### Параметры входа
- `selectedAgent` (`AgentSession | undefined`): Активная сессия агента.
- `steps` (`StepCard[] | undefined`): Массив шагов сессии для подсчета компакций при отсутствии прямого поля в сессии.

#### Возвращаемое значение
Объект `ContextHealthSnapshot` (см. раздел 3.6).

#### Алгоритм
1. **Предельная емкость (`maxTokens`)**:  
   `const maxTok = agent?.contextWindow ?? null;`
2. **Токены активного шага (`stepContextTokens`)**:
   - Берет `activeTokens = agent?.activeContextTokens`.
   - Если `activeTokens` заданы и `total > 0 || input > 0`:
     - Если `total > 0`, использует `total`.
     - Иначе суммирует `input + (cacheRead || 0)`.
   - Иначе возвращает `null` (откат к кумулятивным `tokens.total` запрещен!).
3. **Разбивка активных токенов (`currentTokens`)**:  
   `const currTok = activeTokens?.breakdown ?? null;` (если нет разбивки активного шага — строго `null`, отображается как `"n/a"`).
4. **Процент насыщения (`saturationPct`)**:  
   - Если `maxTok !== null` и `stepContextTokens !== null`:  
     `satPct = (stepContextTokens / maxTok) * 100;`  
     Округляется через `Math.round(satPct)`.
   - Иначе `null` (в UI отображается `"n/a"`).
   - Не обрезается сверху: значения >100% сохраняются как есть.
5. **Скорость сжигания контекста (`burnVelocityTokPerSec`)**:  
   `agent?.tokensPerSec && agent.tokensPerSec > 0 ? Math.round(agent.tokensPerSec) : 0;`
6. **Число компакций (`compactionCount`)**:
   - Если в объекте сессии задано `agent.compactionCount != null`, берет его.
   - Иначе, если передан массив `steps` с элементами:  
     считает количество шагов с `kind === 'compaction_boundary'`.
   - Иначе возвращает `null`.
7. **Прогноз безопасного времени работы (`projectedSecondsRemaining`)**:
   - Вычисляется только при условии `burnVelocity > 0 && maxTok !== null && stepContextTokens !== null`:  
     `calculateProjectedSafeSeconds(maxTok, stepContextTokens, burnVelocity)`.
   - Формула: `floor((0.85 * maxTok - stepContextTokens) / burnVelocity)`.
   - Если запас до 85% исчерпан (`stepContextTokens >= 0.85 * maxTok`), возвращает `0`.
   - Если скорость нулевая или отрицательная ($V_{\text{burn}} \le 0$) при наличии запаса емкости, возвращает маркер бесконечности `Infinity` для отображения в UI символа `"∞"` (**решение SPEC.md §10.49**; возврат `null` в старой реализации с выводом `"n/a"` являлся дефектом).
8. **Классификация зоны риска (`status`)**:
   - Вызывает `classifyContextZone(satPct)`:
     - `satPct === null` -> `'unknown'` (серый цвет `#71717a`)
     - `satPct < 70` -> `'nominal'` (изумрудный `#10b981`)
     - `70 <= satPct < 85` -> `'caution'` (янтарный `#f59e0b`)
     - `85 <= satPct < 95` -> `'imminent'` (оранжевый `#f97316`, компакция неизбежна)
     - `satPct >= 95` -> `'critical'` (малиново-красный `#ef4444`, критическое насыщение)
9. **Поле sequenceId**:
   - Всегда выставляется в `1` **(в коде заглушка)**: снимки генерируются реактивно по состоянию UI и не привязаны к конкретному порядковому номеру события в WAL.

#### Константа `DEFAULT_SLOP_REPORT` (в коде заглушка начального состояния)
Статический объект типа `SlopDiagnosticReport`:
- `compositeScore`: 98
- `tautologyCount`: 0
- `stagnationLoopCount`: 0
- `perimeterBreachCount`: 0
- `alerts`: один алерт низкой важности:
  - `id`: `'alert-1'`
  - `kind`: `'tautological_assertion'`
  - `severity`: `'low'`
  - `timestamp`: `Date.now()`
  - `title`: `'Clean Workspace Perimeter'`
  - `details`: `'Zero unauthorized parent path mutations or environment leaks detected.'`
  - `recommendation`: `'Maintain strict TDD invariants and process isolation.'`  
*(В коде заглушка)*: используется как временное валидное состояние диагностической панели до завершения асинхронного сканирования эвристиками Anti-Slop Guardian.

---

## 5. Взаимодействие с IPC, событиями Tauri и BroadcastChannel

Хуки Part 11 активно взаимодействуют с бэкендом через IPC команды Tauri v2, подписку на системные шины событий и обмен сообщениями между окнами через Web BroadcastChannel.

### 5.1. Команды Tauri IPC (Invoke)

| Команда IPC | Источник вызова | Параметры (Payload) | Возвращаемый тип | Описание поведения и отказоустойчивость |
|---|---|---|---|---|
| `get_opencode_db_status` | `refreshSessions` | Нет | `OpenCodeDbStatus` | Проверяет существование SQLite файла OpenCode и число сессий. При ошибке выбрасывает исключение. |
| `get_host_processes_status` | `refreshSessions`, фоновый поллер | Нет | `HostProcessesStatus` | Опрашивает статус процессов OpenCode, Antigravity, Cursor, Cline, Roo, Claude Code. При ошибке логирует `warn` и возвращает все флаги в `false`. |
| `get_all_sessions` | `refreshSessions` | Нет | `{ sessions: AgentSession[], adapterErrors: string[] }` (клиентская функция `getAllSessions` возвращает `AgentSession[]`) | Возвращает сессии всех поддерживаемых адаптеров. Ошибки адаптеров логируются в сервисе `opencodeIpc.ts`, не прерывая загрузку остальных сессий. |
| `get_session_aggregate` | `loadSessionDetails`, фоновая реконсиляция | `{ sessionId: string }` | `SessionAggregateResponse \| null` | Загружает корневую сессию, список дочерних субагентов, все исторические события и баланс токенов. При ошибке выбрасывает исключение. |
| `poll_session_events` | Фоновый поллер (каждые 750 мс) | `{ sessionId: string, afterSequenceId: number }` | `AgentEvent[]` | Извлекает инкрементальные дельты событий после `afterSequenceId`. При ошибке логирует `warn` и возвращает пустой массив `[]`. |
| `import_opencode_session_json` | `importSessionJson` | `{ fileName: string, contents: string }` | `SessionAggregateResponse` | Парсит и валидирует исторический JSON-дамп сессии. Вне Tauri выбрасывает строгую ошибку. |
| `get_process_memory_info` | `useMemoryTelemetry` | Нет | `ProcessMemoryDto \| null` | Считывает системный Working Set / RSS процесса приложения через Win32 API. При ошибке переключается на JS Heap. |
| `get_tray_badge_status` | `useNotificationSupervisor` | Нет | `TrayStatusResponse` | Запрашивает начальное состояние счетчиков и индикатора системного трея. Вне Tauri возвращает строго `activeSessions: 0` (INV-04, решение SPEC.md §10.29), при ошибке IPC — `activeSessions: 0`. |
| `open_popout_window` | `useDetachedWindow.detach` | `{ agentId: string, sessionId: string }` | `void` | Создает и отображает отдельное нативное окно Tauri `WebviewWindow` с лейблом `agent-popout-{agentId}`. |
| `close_popout_window` | `useDetachedWindow.redock` | `{ agentId: string }` | `void` | Закрывает нативное окно агента и освобождает его системные ресурсы. |

---

### 5.2. Системные события Tauri (Event Listeners)

Хуки подписываются на шину событий Tauri через `@tauri-apps/api/event.listen`:

1. `tray:status-changed`:
   - **Payload**: `TrayStatusResponse` (`{ status, activeSessions, alertCount, maxVelocity, silenced }`).
   - **Действие**: Обновляет стейт `trayStatus` в `useNotificationSupervisor`.
2. `notification:action-clicked`:
   - **Payload**: `NotificationActionPayload` (`{ sessionId, stepId, action }`).
   - **Действие**: При `action === 'inspect'` инициирует глубокий переход в интерфейсе (`onInspectSession(sessionId, stepId)`).
3. `swarm:stagnation-alert`:
   - **Payload**: `SwarmFailureReport` (`{ failedAgents, errorReasons, windowStartMs, windowEndMs }`).
   - **Действие**: Поднимает тревожное диалоговое окно / баннер в UI с возможностью закрытия через `dismissActiveAlert`.
4. `popout_closed`:
   - **Payload**: `string` (ID агента) или объект `{ agentId: string }`.
   - **Действие**: Сбрасывает флаг открепления в `useDetachedWindow`, возвращая рендеринг агента в общий грид главного окна.
5. `popout_redock_requested`:
   - **Payload**: `string` (ID агента) или объект `{ agentId: string }`.
   - **Действие**: Обрабатывает программный запрос переприкрепления из отдельного окна.

---

### 5.3. Межоконная шина BroadcastChannel (`agent-stream-${agentId}`)

Для обмена данными между главным окном `main` и отдельными окнами поп-аутов используется нативный HTML5 `BroadcastChannel`, гарантирующий нулевое копирование и отсутствие задержек на IPC-сериализацию бэкенда:
- **Имя канала**: `agent-stream-${agentId}`
- **Исходящие сообщения из главного окна**:
  - `agent:events`: Трансляция пачки новых завершенных шагов (`StepCard[]`), поступивших в хранилище Zustand. Каждое событие оборачивается в `{ type: 'stepCompleted', payload: { sequenceId, timestampMs, card } }`.
- **Входящие сообщения из открепленного окна**:
  - `REDOCK` или `agent:redock`: Запрос на немедленный возврат агента в главное окно. При получении главное окно сбрасывает статус открепления в `useAgentStore` и локальном стейте хука.

---

## 6. Интеграция с UI: Экраны, компоненты и пользовательские действия

Хуки Part 11 являются непосредственными поставщиками реактивных данных для основных экранов приложения:

### 6.1. Главное окно приложения (`App.tsx`, Part 17)

| Хук / Функция | Что передает в экран | Где отображается | Пользовательские действия и реакции |
|---|---|---|---|
| `useLiveOpenCodeSync()` | `availableSessions`, `activeSessionId`, `setActiveSessionId`, `refreshSessions`, `importSessionJson`, `isLoading`, `dbStatus`, `hostProcessesStatus` | Селектор сессий `SessionSelector`, верхний бар `AppHeader`, индикатор загрузки | - Клик по сессии в селекторе переключает `activeSessionId` и загружает агрегат.<br>- Перетаскивание или выбор `.json` файла вызывает `importSessionJson` с автоматическим открытием импортированной сессии.<br>- Кнопка «Обновить» вызывает `refreshSessions()`. |
| `useNotificationSupervisor()` | `trayStatus`, `activeAlert`, `dismissActiveAlert` | Всплывающий модальный баннер сбоя роя, значок статуса трея в `AppHeader` | - Клик по кнопке «Закрыть» на баннере вызывает `dismissActiveAlert()`.<br>- Клик по системному тосту в Windows переключает активную сессию и подсвечивает карточку шага `stepId`. |
| `useFps(500)` | `fps`, `frameTimeMs` | Виджет телеметрии в `AppHeader` (`TelemetryBadge`) | Отображает зелёный/жёлтый/красный индикатор частоты кадров (например, `60 FPS / 16.6ms`) без задержек и фризов. |
| `useMemoryTelemetry(2500)` | `formattedMb` (`memoryMb`) | Виджет памяти в `AppHeader` (`TelemetryBadge`) | Отображает реальный расход памяти приложением (например, `88MB RAM`), предупреждая о росте утечек памяти. |
| `createContextSnapshot()` | `ContextHealthSnapshot` | Панель телеметрии `ContextGaugeSvg`, радар `ContextHealthRadar`, реестр сжатия `CompactionLedger` | Отображает круговой спидометр насыщения контекста (0–100%+), расчет оставшихся секунд до компакции и историю компакций. |

---

### 6.2. Изолированное нативное окно поп-аута (`DetachedApp.tsx`, Part 17)

| Хук | Что передает в экран | Поведение компонента |
|---|---|---|
| `useLiveOpenCodeSync(sessionId)` | Целевая синхронизация одной конкретной сессии | Окно поп-аута монтируется с параметром URL `?sessionId=...&mode=detached`. Хук работает в режиме точечной сессии: игнорирует другие сессии, запускает поллинг только для данного агента и транслирует обновления в локальный терминал. |

---

### 6.3. Карточка агента в мультиагентном гриде (`AgentTile.tsx`, Part 12)

| Хук | Отображение в UI | Пользовательские действия |
|---|---|---|
| `useDetachedWindow({ agentId, sessionId })` | - Иконка "Открепить окно" в заголовке тайла.<br>- Иконка "Picture-in-Picture" (PiP).<br>- Заглушка «Viewing in Native Window» вместо терминала, если агент откреплен.<br>- Кнопка «Re-dock to Main Grid» на заглушке. | - Клик по "Открепить": вызывает `detach()`, скрывая рендеринг в тайле и открывая нативное окно Tauri.<br>- Клик по "Re-dock": вызывает `redock()`, закрывая нативное окно и возвращая рендеринг в тайл.<br>- Клик по "PiP": вызывает `togglePip()`, уменьшая окно до 360x240 и закрепляя его поверх всех окон ОС. |

---

### 6.4. Виртуальный терминал ANSI (`VirtualTerminal.tsx`, Part 13)

| Хук | Элементы управления в UI | Поведение и пользовательские сценарии |
|---|---|---|
| `useStickyAutoscroll({ threshold: 40 })` | - Скроллируемый контейнер `@tanstack/react-virtual`.<br>- Плавающая кнопка-плашка «↓ Scroll to bottom (N new lines)». | - При живом выводе команд терминал плавно скроллится вниз.<br>- Если пользователь колесом мыши отмотал лог вверх, скролл открепляется, а на плавающей кнопке начинает расти счетчик `N`.<br>- Клик по плавающей кнопке вызывает `resumeScroll()`, плавно возвращая к дну.<br>- Выделение текста мышью временно подавляет скролл (не сбивая выделение). |

---

### 6.5. Просмотрщик мыслей модели (`CotStreamView.tsx`, Part 13)

| Хук | Элементы управления в UI | Поведение при взаимодействии |
|---|---|---|
| `useStickyAutoscroll({ threshold: 40 })` | - Список аккордеонов шагов рассуждения (Thinking Accordion).<br>- Кнопки разворачивания/сворачивания блоков CoT. | - При клике на аккордеон вызывается `preserveScrollPosition`: хук замеряет вертикальное смещение элемента и компенсирует его в следующем кадре, исключая «прыжок» страницы перед глазами пользователя. |

---

## 7. Конфигурация, тайминги и особенности операционных систем

### 7.1. Сетевые порты, параметры вебвью и размеры окон
- **Порт локального dev-сервера**: `1430`, принудительно зафиксирован (`strictPort: true` в `vite.config.ts`).
- **Схема адресации окон**:
  - Главное окно: `http://localhost:1430/index.html` (в режиме разработки) или нативная схема Tauri `tauri://localhost/index.html` (в сборке).
  - Открепленное нативное окно: `.../index.html?sessionId=<id>&mode=detached`.
- **Идентификаторы окон Tauri**:
  - Главное окно: `main`
  - Окна поп-аутов: `agent-popout-${agentId}`
- **Габариты окон**:
  - Стандартное окно поп-аута: ширина `1100px`, высота `800px` (`LogicalSize`).
  - Компактный режим Picture-in-Picture: ширина `360px`, высота `240px`, флаг `alwaysOnTop: true`.

### 7.2. Тайминги, интервалы и пороговые константы

| Параметр | Значение | Где используется | Назначение |
|---|---|---|---|
| Интервал поллинга дельт | `750 мс` | `useLiveOpenCodeSync` | Баланс между отзывчивостью live-стриминга и нагрузкой на SQLite WAL. |
| Период pull-реконсиляции | `3 000 мс` (4 тика) | `useLiveOpenCodeSync` | Периодическая проверка незавершенных шагов и CoT-блоков. |
| Период опроса хост-процессов | `3 750 мс` (5 тиков) | `useLiveOpenCodeSync` | Мониторинг фоновых процессов агентов. |
| Таймаут перехода в IDLE | `60 000 мс` (60 сек) | `useLiveOpenCodeSync` | Автоматический перевод зависшего/ожидающего агента из `active` в `idle`. |
| Порог чанкования батча | `100 событий` | `ingestEventsChunked` | Предотвращение блокировки UI при загрузке длинных сессий. |
| Размер чанка батча | `100 событий` | `ingestEventsChunked` | Квант обработки событий за один кадр анимации. |
| Интервал сэмплирования FPS | `500 мс` | `useFps` | Троттлинг обновлений частоты кадров для защиты от ре-рендеров. |
| Интервал опроса памяти | `2 500 мс` | `useMemoryTelemetry` | Опрос системного RSS без создания избыточного IPC-трафика. |
| Порог залипания скролла | `40 px` | `useStickyAutoscroll` | Максимальное расстояние от дна контейнера, при котором скролл считается залипшим. |
| Таймаут сброса плавного скролла | `450 мс` | `useStickyAutoscroll` | Задержка сброса флага `isAutoScrollingRef` после плавной прокрутки. |
| Порог безопасного окна контекста | `85%` | `calculateProjectedSafeSeconds` | Точка отсчета для прогнозирования оставшегося времени работы модели до сжатия. |

### 7.3. Специфика операционных систем (Windows / Linux / macOS)
- **Windows (Основная целевая платформа проекта)**:
  - Webview работает на базе движка Microsoft Edge WebView2.
  - Потребление памяти измеряется через Win32 API (`GetProcessMemoryInfo` -> Working Set / RSS).
  - Уведомления передаются через подсистему WinRT / Windows Action Center.
- **Linux / macOS**:
  - Webview базируется на WebKitGTK (Linux) или WKWebView (macOS).
  - При отсутствии нативной реализации команды `get_process_memory_info` хук прозрачно переключается на чтение `performance.memory.usedJSHeapSize` (Chromium) либо возвращает честный статус `'unavailable'`.

---

## 8. Связи с другими частями (Dependencies & Consumers)

```mermaid
flowchart TD
    subgraph Part09["Part 09: IPC Services & Domain Foundation"]
        IPC_OpenCode["opencodeIpc (getSessions, pollEvents, getAggregate)"]
        IPC_Notif["notificationIpc (getTrayStatus, subscribeAlerts)"]
        Domain_Pred["activityPredicate (isExecutionActivity)"]
    end

    subgraph Part10["Part 10: Zustand State Layer"]
        Store["useAgentStore (ingestBatchSync, updateLifecycle, steps, sessions)"]
    end

    subgraph Part11["Part 11: Frontend Reactive Hooks"]
        H_Sync["useLiveOpenCodeSync"]
        H_Fps["useFps"]
        H_Mem["useMemoryTelemetry"]
        H_Scroll["useStickyAutoscroll"]
        H_Notif["useNotificationSupervisor"]
        H_Win["useDetachedWindow"]
        H_Snap["useAppTelemetrySnapshot / createContextSnapshot"]
    end

    subgraph UI_Consumers["UI Consumers (Parts 12–17)"]
        App["App.tsx & AppHeader (Part 17)"]
        Detached["DetachedApp.tsx (Part 17)"]
        Grid["AgentTile.tsx & AgentGrid (Part 12)"]
        Terminal["VirtualTerminal.tsx (Part 13)"]
        Cot["CotStreamView.tsx (Part 13)"]
        Telem["ContextGaugeSvg & TelemetryDeck (Part 14)"]
        Radar["ContextHealthRadar & BottomPanel (Part 15)"]
    end

    IPC_OpenCode --> H_Sync
    IPC_OpenCode --> H_Mem
    IPC_Notif --> H_Notif
    Domain_Pred --> H_Sync

    H_Sync <--> Store
    H_Win <--> Store

    H_Sync --> App
    H_Sync --> Detached
    H_Notif --> App
    H_Fps --> App
    H_Mem --> App
    H_Snap --> Telem
    H_Snap --> Radar
    H_Win --> Grid
    H_Scroll --> Terminal
    H_Scroll --> Cot
```

### Что принимает Part 11:
1. **Из Part 01 (Backend Core & Domain Models)**:
   - Контракты событий `AgentEvent`, сущности сессий `AgentSession`, карточки шагов `StepCard`, учет токенов `TokenUsage`, жизненный цикл `SessionLifecycle`.
2. **Из Part 09 (IPC Bridge & Services)**:
   - Клиентские IPC функции: `getOpencodeDbStatus`, `getHostProcessesStatus`, `getAllSessions`, `getSessionAggregate`, `pollSessionEvents`, `importOpenCodeSessionJson`, `getProcessMemoryInfo`, `isTauriEnvironment`.
   - Клиентские службы оповещений: `getTrayBadgeStatus`, `subscribeToTrayStatus`, `subscribeToNotificationActions`, `subscribeToSwarmAlerts`.
   - Чистый предикат активности: `isExecutionActivity`.
3. **Из Part 10 (Global Zustand Store)**:
   - Методы мутации хранилища: `ingestBatchSync`, `ingestBatch`, `updateSessionLifecycle`, `setAgentDetached`, `reset`, `selectAgent`.
   - Подписку на селекторы: `state.sessions`, `state.steps`, `state.detachedAgentIds`.
4. **Из нативного окружения браузера и Tauri**:
   - `window.requestAnimationFrame`, `window.cancelAnimationFrame`.
   - `window.performance.memory`.
   - `window.getSelection()`.
   - HTML5 `BroadcastChannel`.
   - `@tauri-apps/api/core` (`invoke`), `@tauri-apps/api/event` (`listen`), `@tauri-apps/api/webviewWindow`.

### Что отдаёт Part 11:
1. **В Part 12 (UI Shell & Multi-Agent Grid)**:
   - `useDetachedWindow`: состояние открепления тайлов, переключение PiP, триггеры открепления и возврата в грид.
2. **В Part 13 (UI Stream: Terminal & CoT Viewer)**:
   - `useStickyAutoscroll`: реактивное управление прокруткой виртуального терминала и потока мыслей, подсчет непрочитанных строк, компенсация скачков макета при разворачивании шагов.
3. **В Parts 14 & 15 (Telemetry, Gauge, Compaction Ledger & Radar)**:
   - `createContextSnapshot`: синтезированный снимок здоровья контекстного окна модели (`ContextHealthSnapshot`) с расчетом скорости сжигания, процента насыщения и прогноза безопасного времени.
4. **В Part 17 (App Root & Detached Windows)**:
   - `useLiveOpenCodeSync`: реактивный список сессий, выбор активного агента, статус баз и процессов хоста, импорт JSON.
   - `useFps` и `useMemoryTelemetry`: метрики частоты кадров и оперативной памяти в шапку приложения.
   - `useNotificationSupervisor`: индикация системного трея и обработка кликов по системным уведомлениям.

---

## 9. Заглушки, крайние случаи и обработка ошибок

### 9.1. Выявленные заглушки и эмуляции (в коде заглушка)

| Компонент / Место в коде | Что делает сейчас | Замысел спецификации (что должно делать в продакшене) |
|---|---|---|
| `DEFAULT_SLOP_REPORT` в `useAppTelemetrySnapshot.ts` | **(в коде заглушка)** Статический объект с `compositeScore: 98` и фиктивным алертом "Clean Workspace Perimeter". | Служит временным валидным заполнителем до завершения первичного сканирования сессии бэкенд-эвристиками Anti-Slop Guardian (Part 07). В продакшене при наличии реальных нарушений (тавтологические тесты, утечки директорий, зацикливания) этот объект полностью замещается реальным отчетом из бэкенда. |
| `sequenceId: 1` в `createContextSnapshot` | **(в коде заглушка)** Захардкожено статическое значение `sequenceId: 1`. | В снимке UI привязка к конкретному номеру последовательности WAL отсутствует, так как снимок рассчитывается реактивно для всего текущего состояния сессии. |
| Фоллбэк вне Tauri в `useMemoryTelemetry.ts` | **(в коде заглушка)** Возвращает `usedJSHeapSize` браузера или `'N/A'`. | В среде рабочего стола Tauri опрашивается нативный системный RSS через Win32 API. Фоллбэк предназначен исключительно для изолированной разработки веб-версии и автоматических тестов Vitest. |
| Фоллбэк вне Tauri в `useDetachedWindow.ts` | **(в коде заглушка)** При отсутствии `__TAURI_INTERNALS__` имитирует открытие окна выставлением локального стейта `isDetached = true`. | В продакшене под управлением Tauri при сбое открытия нативного окна хук соблюдает инвариант **Fail Loudly** — выставляет `isDetached = false` и выводит ошибку в консоль, исключая ложную индикацию «Viewing in Native Window». |

---

### 9.2. Крайние случаи и защитные механизмы

1. **Быстрое переключение сессий (Race Condition Ping-Pong Loop Guard)**:
   - *Сценарий*: Пользователь быстро кликает по разным сессиям (Сессия А -> Сессия Б -> Сессия А).
   - *Защита*: Счётчик поколений `loadGenerationRef.current`. При каждом переключении поколение инкрементируется. Ответы от медленных IPC-запросов, чье поколение не совпадает с актуальным, немедленно и бесследно отбрасываются. Вызов `getAllSessions` при переключении сессий не инициируется повторно.
2. **Наложение тиков поллинга (IPC Concurrency Guard)**:
   - *Сценарий*: Медленный диск или блокировка SQLite WAL приводит к задержке ответа `poll_session_events` более 750 мс.
   - *Защита*: Флаг `isPollingRef.current`. Новый тик не запускается, пока не завершился предыдущий, исключая лавинообразное накопление параллельных IPC-запросов.
3. **Защита указателя последовательности от сброса (Monotonic Sequence Guard)**:
   - *Сценарий*: Фоновая реконсиляция или обновление текущей сессии перезапрашивает агрегат.
   - *Защита*: `maxSeqRef.current` сбрасывается в 0 строго при смене `sessionId` на другой. При обновлении той же самой сессии `maxSeqRef` сохраняет наивысший зафиксированный номер, исключая повторное получение уже обработанных дельт.
4. **Пассивные события телеметрии (Passive Telemetry Immunity, TD-06)**:
   - *Сценарий*: Агент бездействует, но бэкенд регулярно шлет события `metricsTick` с обновлением загрузки CPU или памяти.
   - *Защита*: Единый предикат `isExecutionActivity(event)`. Пассивный `metricsTick` не признается активностью, не переводит сессию в статус `active` и не обновляет таймстемп `updatedAtMs`.
5. **Таймаут неактивности 60 секунд (Active -> Idle Demotion)**:
   - *Сценарий*: Агент завершил работу или ожидает подтверждения пользователя, но процесс не закрыт.
   - *Защита*: Если за последние 60 000 мс не поступало событий реальной активности, сессия автоматически понижается до `'idle'`. При поступлении первого же события исполнения (`stepStarted`, `stepStreamingChunk` и др.) сессия мгновенно возвращается в статус `'active'`.
6. **Выделение текста пользователем в потоке (Text Drag-Selection Immunity)**:
   - *Сценарий*: Пользователь выделяет фрагмент кода в терминале или мыслях модели во время непрерывной генерации новых строк со скоростью 60 FPS.
   - *Защита*: Отслеживание зажатой кнопки мыши (`isMouseDownRef`) и проверка `window.getSelection()`. Автоматический скролл подавляется до тех пор, пока выделение активно. Принудительный скролл возможен только по клику на кнопку `resumeScroll`.
7. **Переполнение контекстного окна свыше 100% (Unclamped Saturation Guard)**:
   - *Сценарий*: Модель потребила 250 000 токенов при лимите окна 200 000 токенов (неверная конфигурация или проксирование).
   - *Защита*: Процент насыщения не ограничивается через `Math.min(100, satPct)`, а отображается честно (`125%`), сигнализируя об аномалии оператору.
8. **Отсутствие емкости контекстного окна (Model-Agnostic Telemetry)**:
   - *Сценарий*: Сессия запущена через прокси OmniRoute с неизвестной моделью, у которой в данных не указан `contextWindow`.
   - *Защита*: Хук не пытается угадать размер окна по имени модели. Возвращает `maxTokens = null`, `saturationPct = null`, `status = 'unknown'`. В интерфейсе честно отображается `"n/a"`.

---

### 9.3. Известные дефекты старой реализации и целевые решения (SPEC.md §10)

| Файл и строки | Суть проблемы | Поведение в текущем коде | Целевое решение (SPEC.md §10) |
|---|---|---|---|
| `src/hooks/useLiveOpenCodeSync.ts:313, 354` | Взаимное затирание счётчика тиков `pollCountRef.current` | За один тик переменная мутируется дважды: сначала `(c + 1) % 4`, затем `(c + 1) % 5`. Значение зацикливается между 2 и 4 (`2 -> 4 -> 2 -> 4`) и никогда не становится равным 0. | **Решение SPEC.md §10.35**: Единый монотонный счётчик тиков `pollTickCountRef.current++` с независимыми проверками `tick % 4 === 0` (реконсиляция каждые 3 с) и `tick % 5 === 0` (опрос процессов каждые 3.75 с). |
| `src/hooks/useStickyAutoscroll.ts:8, 28` | Неиспользуемая опция `autoScrollOnMount` | Опция объявлена в интерфейсе `UseStickyAutoscrollOptions`, но нигде не деструктурируется и не используется в теле хука. | **Решение SPEC.md §10.36**: При наличии флага `autoScrollOnMount === true` при первом монтировании контейнера хук обязан вызывать скролл вниз `scrollToBottom(false, true)`. |
| `src/hooks/useLiveOpenCodeSync.ts:86, 88, 398` | Неиспользуемые селекторы хранилища `ingestBatch` и `flushPendingEvents` | Извлекаются из Zustand store и передаются в массив зависимостей `useEffect`, но никогда не вызываются (используется только `ingestBatchSync`). | **Решение SPEC.md §10.37**: Удалить неиспользуемые переменные `ingestBatch` и `flushPendingEvents` из селекторов и массива зависимостей `useEffect`. |
| `src/hooks/useLiveOpenCodeSync.ts:227-234` | Гонка инициализации при наличии `targetSessionId` | В первичном `useEffect` одновременно вызываются `loadSessionDetails(targetSessionId)` и `refreshSessions()`. Второй вызов инкрементирует `loadGenerationRef` и отменяет первый. | **Решение SPEC.md §10.38**: При наличии `targetSessionId` подавлять вызов загрузки сессии внутри `refreshSessions`, обеспечивая приоритет целевой сессии. |
| `src/services/notificationIpc.ts:33`, `useNotificationSupervisor` | Нарушение Honest Empty State (INV-04) | Вне Tauri сервис возвращает статус `activeSessions: 1` вместо `0`. | **Решение SPEC.md §10.29**: Вне Tauri сервис обязан возвращать строго `activeSessions: 0`. |

---

## 10. Контрольный чеклист верификации для реализации с нуля

При независимой реализации подсистемы Part 11 разработчик обязан убедиться в прохождении всех контрольных критериев:

- [ ] **Чанкование батчей**: Батчи >100 событий нарезаются порциями по 100 с уступкой кадра через `requestAnimationFrame` (`useLiveOpenCodeSync.chunking.test.ts`).
- [ ] **Изоляция смены сессий**: Переключение между сессиями А и Б не инициирует повторный вызов `getAllSessions` и очищает хранилище ровно один раз (`useLiveOpenCodeSync.test.ts`).
- [ ] **Мутационный аудит активности**: Подмена предиката `isExecutionActivity` на `() => true` приводит к тому, что пассивный `metricsTick` начинает переводить сессию в `active`, доказывая использование модульного предиката вместо инлайн-проверок (`useLiveOpenCodeSync.mutation.test.ts`).
- [ ] **Трехфазный жизненный цикл**: Сессия корректно переходит из `active` в `idle` ровно через 60 секунд тишины и мгновенно просыпается при получении любого события активности (`useLiveOpenCodeSync.test.ts`).
- [ ] **Честный замер FPS**: `useFps` корректно вычисляет как 60 FPS (при интервале 16.6 мс), так и 30 FPS (при интервале 33.3 мс) по реальным тикам rAF без жестко зашитых значений (`useFps.test.ts`).
- [ ] **Отказоустойчивость телеметрии памяти**: При отсутствии Tauri IPC и `performance.memory` возвращается строго `'N/A'` со статусом `'unavailable'` (`useMemoryTelemetry.test.ts`).
- [ ] **Защита выделения в скролле**: Нажатие мыши или выделение фрагмента текста в контейнере надежно блокирует программный автоскролл вниз до отпускания мыши или вызова `resumeScroll` (`useStickyAutoscroll.test.ts`).
- [ ] **Компенсация смещений аккордеонов**: Вызов `preserveScrollPosition` замеряет изменение положения элемента и компенсирует `scrollTop` в следующем кадре (`useStickyAutoscroll.test.ts`).
- [ ] **Двусторонняя синхронизация поп-аутов**: Вызовы `detach()` и `redock()` корректно обновляют `detachedAgentIds` в Zustand и взаимодействуют с IPC Tauri и BroadcastChannel (`useDetachedWindow.test.ts`).
- [ ] **Чистый расчет контекста**: `createContextSnapshot` рассчитывает насыщение исключительно по токенам активного шага, не подмешивает кумулятивные токены сессии и оставляет значения >100% без обрезания (`useAppTelemetrySnapshot.test.ts`).
