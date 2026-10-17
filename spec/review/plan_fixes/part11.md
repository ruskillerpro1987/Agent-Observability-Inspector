# Аудит и исправления плана реализации для Part 11: Frontend Reactive Hooks

> **Объект аудита**: `C:\Users\Admin\.gemini\antigravity\brain\125288ef-52b7-4b06-9f09-a63eb274a5bb\implementation_plan.md` (Разделы 1.2, 5 (Фаза 5), 6.1, 6.2, 6.3)  
> **Первичные эталонные источники**:
> 1. `f:\AI\Verification\spec\parts\part11_frontend_hooks.md`
> 2. `f:\AI\Verification\spec\SPEC.md` (§5.1, §5.2, §9, §10.29, §10.35–§10.38, §10.49, §11.11, §11.13, §11.14)
> 3. `f:\AI\Verification\spec\review\part11.md` и `f:\AI\Verification\spec\review\sync_part11.md`
> 4. `f:\AI\Verification\spec\review\SYNC.md` (§1.1, §2 расхождение №25)
>
> **Назначение документа**: Детальная фиксация всех требований Part 11, которые план реализации исказил, потерял или добавил от себя, а также предложений, которые план самовольно объявил утверждёнными решениями.

---

## 1. Требования Part 11, искажённые, потерянные или дополненные планом

### Находка 1: Потеря событий Tauri `popout_closed` и `popout_redock_requested`, подмена выдуманным событием `popout:state-sync`

- **Фрагмент плана**:
  - Раздел 6.3 («Реестр всех 11 каналов событий (Tauri Event Bus)»), строка 475:
    `| 10 | popout:state-sync | UI <-> UI | Синхронизация состояния между основным и popout-окнами |`
  - Раздел 5 (Фаза 5, строка 314):
    `- useDetachedWindow.ts: создание и синхронизация открепленных popout-окон.`
  - Раздел 5 (Фаза 7, строка 375):
    `- DetachedApp.tsx: легковесный контейнер для открепленных popout-окон (отдельный виртуальный терминал или инспектор CoT), синхронизируемый через события Tauri.`
- **Источник**:
  - `spec/parts/part11_frontend_hooks.md` §2 (WIN-01), §4.6 (п. 3, 6, 8), §5.2, §5.3
  - `spec/SPEC.md` §5.2 (строки 1056–1057)
  - `spec/review/sync_part11.md` §4 (Расхождение №1)
  - `spec/review/SYNC.md` §2 (Расхождение №25)
- **Что неверно**:
  1. План полностью потерял в таблице 6.3 нативные события Tauri:
     - `popout_closed` (Tauri -> UI): системное событие закрытия окна поп-аута через крестик ОС или диспетчер окон. Хук `useDetachedWindow.ts` слушает его и немедленно возвращает карточку агента в сетку главного окна (`isDetached = false`).
     - `popout_redock_requested` (UI -> Tauri -> UI): системное событие запроса возврата в сетку, эмиттируемое из поп-аута при клике на кнопку «Re-dock to Main Grid».
  2. План выдумал несуществующее событие Tauri `popout:state-sync` с направлением `UI <-> UI`. Прямой обмен потоковыми шагами и чанками между окнами осуществляется через нативный HTML5 `BroadcastChannel('agent-stream-' + agentId)` с сообщениями `{ type: 'agent:events', ... }` и `{ type: 'REDOCK', agentId }`, а не через Tauri Event Bus (что обеспечивает нулевую задержку и отсутствие сериализации на стороне Rust-бэкенда).
- **Замена в плане**:
  - В таблице 6.3 удалить выдуманное событие `popout:state-sync`.
  - Внести в таблицу 6.3 события:
    - `popout_closed` (Rust -> UI, payload: `agentId: string`): закрытие отдельного окна агента оператором в ОС;
    - `popout_redock_requested` (UI -> Rust -> UI, payload: `agentId: string`): программный запрос переприкрепления окна обратно в общий грид.
  - В описании Фазы 5 (`useDetachedWindow.ts`) и Фазы 7 (`DetachedApp.tsx`) явно зафиксировать двухшинную модель POPOUT-02: шина управления на системных событиях Tauri (`popout_closed`, `popout_redock_requested`) + шина потоковых данных на Web BroadcastChannel (`agent-stream-${agentId}`).
- **Статус решения пользователя**:
  Утверждено в SPEC.md §5.2, Part 11 §5.2 и SYNC.md (расхождение №25).

---

### Находка 2: Искажение команды опроса `poll_session_events` в `get_session_events`, потеря `get_opencode_db_status` и деталей монотонности `maxSeqRef` в `useLiveOpenCodeSync.ts`

- **Фрагмент плана**:
  - Раздел 5 (Фаза 5, строка 309):
    `- useLiveOpenCodeSync.ts: цикл опроса бэкенда (750 мс) с периодической сверкой сессии (pull-reconciliation раз в 3000 мс). Исправление бага мутации pollCountRef (устранение зацикливания счетчика тиков).`
  - Раздел 6.2 («Реестр всех 34 IPC-команд Tauri»), строки 427, 428:
    `| 3 | get_session_events | Получение событий сессии с фильтрацией по seq | Фаза 2 / Фаза 4 |`  
    `| 4 | get_session_aggregate | Получение полного агрегата сессии OpenCode | Фаза 2 / Фаза 4 |`
- **Источник**:
  - `spec/parts/part11_frontend_hooks.md` §2 (INV-06), §3.1, §4.1 (п. 1, 3, 5), §5.1 (строка 815), §9.2 (п. 3), §9.3
  - `spec/SPEC.md` §5.1, §10.35, §10.37, §10.38, §11.13
  - `spec/review/sync_part11.md` §2.1, §2.3, §2.4, §3
  - `spec/review/SYNC.md` §1 (пункт 1)
- **Что неверно**:
  1. В таблице IPC-команд плана команда названа `get_session_events`. В реальном бэкенде Rust и спецификации Part 11 §5.1 команда называется строго `poll_session_events` (принимает `{ sessionId: string, afterSequenceId: number }`, возвращает `AgentEvent[]`). Использование имени `get_session_events` приведёт к сбою IPC-вызова в рантайме.
  2. В таблице 34 IPC-команд плана полностью отсутствует команда `get_opencode_db_status` (вызывается в `refreshSessions` для проверки существования БД и числа сессий).
  3. План упустил спецификацию работы с указателем `maxSeqRef`:
     - Реф `maxSeqRef = useRef<number>(0)` сбрасывается в 0 **строго при смене** `sessionId` на другой.
     - При обновлении или перезагрузке текущей сессии `maxSeqRef` не сбрасывается (защита от потери инкрементов).
     - При загрузке деталей сессии (`loadSessionDetails`) `maxSeqRef.current` синхронно выставляется в максимальный `sequenceId` из полученного агрегата сессии `agg.events` **до запуска первого фонового тика опроса**. Это полностью закрывает проблему двухуровневой дедупликации без загрязнения DTO `AgentSession` фиктивными полями (решение SPEC.md §11.13, подтверждённое кодом).
- **Замена в плане**:
  - В таблице 6.2 заменить `get_session_events` на каноническое `poll_session_events`.
  - Включить в таблицу 6.2 команду `get_opencode_db_status`.
  - В описании `useLiveOpenCodeSync.ts` Фазы 5 зафиксировать:
    - Фоновый опрос дельт каждые 750 мс через IPC `poll_session_events(sessionId, maxSeqRef.current)`.
    - Дифференциальная сверка агрегата каждые 3000 мс (каждый 4-й тик: `pollTickCountRef.current % 4 === 0`) через `get_session_aggregate(sessionId)`.
    - Опрос процессов хоста каждые 3750 мс (каждый 5-й тик: `pollTickCountRef.current % 5 === 0`) через `get_host_processes_status()`.
    - Защита монотонности `maxSeqRef`: сброс в 0 только при переключении сессии, синхронная инициализация из `agg.events` перед поллингом.
    - Очистка неиспользуемых селекторов `ingestBatch` и `flushPendingEvents` (SPEC.md §10.37).
    - Устранение гонки инициализации при `targetSessionId` (SPEC.md §10.38): подавление загрузки дефолтной сессии в `refreshSessions()`.
- **Статус решения пользователя**:
  Утверждено в SPEC.md §5.1, §10.35, §10.37, §10.38, §11.13 и Part 11 §4.1.

---

### Находка 3: Потеря неблокирующего чанкования `ingestEventsChunked` (CHUNK-01), предиката активности `isExecutionActivity` (ACT-01) и таймаута перехода в `idle` (LIFE-01)

- **Фрагмент плана**:
  - Раздел 5 (Фаза 5, строка 309): общее упоминание `useLiveOpenCodeSync.ts` без алгоритмических деталей загрузки и жизненного цикла.
- **Источник**:
  - `spec/parts/part11_frontend_hooks.md` §2 (ACT-01, LIFE-01, CHUNK-01), §4.1 (алгоритмы `yieldToNextFrame`, `ingestEventsChunked`, п. 3.5, 3.8), §10 (чеклист)
- **Что неверно**:
  1. Потерян инвариант **CHUNK-01 (Non-Blocking Ingestion / BUG-010)**: первичная загрузка длинных сессий (>100 событий) обязана нарезаться порциями по 100 элементов с отдачей кадра браузеру через `yieldToNextFrame` (`requestAnimationFrame`). Без этого загрузка крупных сессий вызывает зависание UI (0 FPS) при монтировании.
  2. Потерян инвариант **ACT-01 (Unified Activity Predicate / TD-06)**: разделение поступающих событий дельты на реальную активность и пассивную телеметрию выполняется исключительно через чистую функцию `isExecutionActivity(event)`. Запрещены inline-проверки.
  3. Потерян инвариант **LIFE-01 (Three-State Lifecycle Demotion)**: автоматический переход сессии из `active` в `idle` ровно через 60 000 мс отсутствия событий реальной активности. Пассивные события `metricsTick` не продлевают активность и не обновляют таймстемп `updatedAtMs`.
  4. Потерян инвариант **D18**: полное подавление сетевого и IPC поллинга для архивных импортированных JSON-сессий (`importedIdsRef.current.has(activeSessionId)`).
- **Замена в плане**:
  - Дополнить описание `useLiveOpenCodeSync.ts` в Фазе 5 явными пунктами:
    - Алгоритм неблокирующего чанкования: вспомогательные функции `yieldToNextFrame()` и `ingestEventsChunked()` с квантом 100 событий и колбэком `onFirstChunk` (CHUNK-01).
    - Фильтрация активности через модульный предикат `isExecutionActivity(ev)` (ACT-01, TD-06).
    - Перевод сессии в статус `idle` по истечении 60 секунд отсутствия активности (LIFE-01).
    - Подавление опроса для импортированных JSON-сессий (D18).
- **Статус решения пользователя**:
  Утверждено в Part 11 §2 и §4.1.

---

### Находка 4: Неполнота контракта и алгоритма `useFps.ts`

- **Фрагмент плана**:
  - Раздел 5 (Фаза 5, строка 310):
    `- useFps.ts: честный замер FPS через скользящее среднее requestAnimationFrame с измерением задержки кадров и троттлингом 500 мс.`
- **Источник**:
  - `spec/parts/part11_frontend_hooks.md` §2 (INV-04, INV-05), §3.2, §4.2, §7.2, §10
- **Что неверно**:
  План не зафиксировал возвращаемый тип и математические контракты хука:
  1. Возвращаемый интерфейс `FpsMetrics { fps: number, frameTimeMs: number }`.
  2. Номинальное начальное состояние: `{ fps: 60, frameTimeMs: 16.6 }`.
  3. Алгоритм скользящего окна rAF: вычисление дельты между кадрами `delta = now - lastFrameTime`, накопление дельт за интервал сэмплирования `sampleIntervalMs` (по умолчанию 500 мс), формулы:
     - `fps = Math.max(1, Math.round((frameCount * 1000) / elapsed))`
     - `frameTimeMs = Number((totalFrameDelta / frameCount).toFixed(1))`
  4. Очистка анимации: обязательный вызов `window.cancelAnimationFrame(rafId)` при размонтировании.
  5. Безопасность в тестах и SSR: graceful no-op при отсутствии `window.requestAnimationFrame`.
- **Замена в плане**:
  Зафиксировать в описании Фазы 5 сигнатуру `useFps(sampleIntervalMs = 500): FpsMetrics`, формулы вычисления FPS и `frameTimeMs`, троттлинг обновления React-стейта раз в 500 мс и гарантированный `cancelAnimationFrame`.
- **Статус решения пользователя**:
  Утверждено в Part 11 §4.2 и SPEC.md §9 (INV-05).

---

### Находка 5: Неполнота контракта и отказоустойчивости `useMemoryTelemetry.ts`

- **Фрагмент плана**:
  - Раздел 5 (Фаза 5, строка 311):
    `- useMemoryTelemetry.ts: опрос RSS процесса через IPC команду get_process_memory_info с fallback на performance.memory и троттлингом 2500 мс.`
- **Источник**:
  - `spec/parts/part11_frontend_hooks.md` §2 (INV-03, INV-04), §3.2, §4.3, §7.2
- **Что неверно**:
  1. Не указан возвращаемый тип: `MemoryTelemetry { formattedMb: string, source: 'process_rss' | 'js_heap' | 'unavailable' }`.
  2. Не указано соблюдение инварианта **Fail Loudly & Honest Empty State (INV-03, INV-04)**: при недоступности обоих источников (вне Tauri и без Chromium memory API) хук обязан возвращать честный статус `{ formattedMb: 'N/A', source: 'unavailable' }`, категорически запрещая подстановку синтетических констант (например, «50MB»).
  3. Не указана синхронная первичная инициализация из `getBrowserJsHeapMb()` до первого тика интервала 2500 мс.
- **Замена в плане**:
  Уточнить в Фазе 5 сигнатуру `useMemoryTelemetry(intervalMs = 2500): MemoryTelemetry`, статус источника `source` и честный фоллбэк `'N/A'` / `'unavailable'`.
- **Статус решения пользователя**:
  Утверждено в Part 11 §4.3 и SPEC.md §9 (INV-03).

---

### Находка 6: Неполнота контракта `useStickyAutoscroll.ts` (подавление скролла SCROLL-01, компенсация `preserveScrollPosition`)

- **Фрагмент плана**:
  - Раздел 5 (Фаза 5, строка 312):
    `- useStickyAutoscroll.ts: автоскролл терминала с сохранением позиции при выделении текста пользователем. Корректная поддержка autoScrollOnMount.`
- **Источник**:
  - `spec/parts/part11_frontend_hooks.md` §2 (SCROLL-01), §3.3, §4.4, §7.2, §9.3
  - `spec/SPEC.md` §9 (SCROLL-01), §10.36
  - `spec/review/sync_part11.md` §2.2
- **Что неверно**:
  План упомянул решение §10.36 (`autoScrollOnMount`), но потерял ключевой функционал контракта:
  1. Опции: `UseStickyAutoscrollOptions { threshold?: number, autoScrollOnMount?: boolean }` (порог по умолчанию 40px).
  2. Инвариант **SCROLL-01 (User Selection Immunity)**: автоскролл строго блокируется, если зажата ЛКМ (`isMouseDownRef`) или в DOM-дереве контейнера есть активное текстовое выделение (`isUserSelecting()`).
  3. Метод компенсации скачков макета при разворачивании блоков CoT:  
     `preserveScrollPosition(action: () => void, targetElement?: HTMLElement | null)` — замеряет `getBoundingClientRect().top` до выполнения `action()` и компенсирует `scrollTop += delta` в следующем кадре rAF.
  4. Счётчик непрочитанных строк `unreadCount`: инкрементируется при `notifyItemAdded`, когда пользователь отмотал скролл вверх (`!isSticky`).
  5. Метод возврата к потоку `resumeScroll()`: принудительный скролл вниз (`force = true`), игнорирующий выделение, сброс `unreadCount = 0` и перевод `isSticky = true`.
- **Замена в плане**:
  Дополнить описание хука в Фазе 5 полным контрактом `UseStickyAutoscrollResult`, методами `preserveScrollPosition`, `resumeScroll`, защитой драг-выделения (SCROLL-01) и вызовом `scrollToBottom(false, true)` при монтировании с `autoScrollOnMount === true` (решение SPEC.md §10.36).
- **Статус решения пользователя**:
  Утверждено в SPEC.md §9 (SCROLL-01), §10.36 и Part 11 §4.4.

---

### Находка 7: Искажение имени команды трея `get_tray_badge_status` в `get_tray_status`, потеря подписок на события `tray:status-changed` и `swarm:stagnation-alert`

- **Фрагмент плана**:
  - Раздел 5 (Фаза 5, строка 313):
    `- useNotificationSupervisor.ts: опрос уведомлений трея.`
  - Раздел 6.2 (строка 450):
    `| 26 | get_tray_status | Состояние системного трея и бейджей | Фаза 3 / Фаза 4 |`
- **Источник**:
  - `spec/parts/part11_frontend_hooks.md` §3.4, §4.5, §5.1 (строка 818), §5.2, §9.3
  - `spec/SPEC.md` §5.1, §5.2, §10.29
  - `spec/review/sync_part11.md` §2.5, §4 (Расхождение №2)
- **Что неверно**:
  1. Команда IPC бэкенда названа `get_tray_status` вместо канонического `get_tray_badge_status` (SPEC.md §5.1, §10.29, Part 11 §5.1).
  2. Потерян инвариант **Honest Empty State (INV-04, решение SPEC.md §10.29)**: вне Tauri сервис обязан возвращать строго `activeSessions: 0` (в старом коде ошибочно возвращалась 1).
  3. План потерял контракт возвращаемого значения хука:
     `{ trayStatus: TrayStatusResponse, activeAlert: SwarmFailureReport | null, dismissActiveAlert: () => void }`.
  4. Потеряны подписки на системные события Tauri:
     - `tray:status-changed`: обновление стейта трея (`TrayStatusResponse`).
     - `notification:action-clicked`: глубокая навигация (`onInspectSession(sessionId, stepId)`).
     - `swarm:stagnation-alert`: сохранение алерта сбоя роя в `activeAlert` с возможностью закрытия через `dismissActiveAlert()`.
- **Замена в плане**:
  - В таблице 6.2 заменить `get_tray_status` на `get_tray_badge_status`.
  - В описании Фазы 5 зафиксировать начальный опрос через `get_tray_badge_status` с честным нулём `activeSessions: 0` вне Tauri (решение SPEC.md §10.29), подписки на `tray:status-changed`, `notification:action-clicked`, `swarm:stagnation-alert` и deep-link маршрутизацию.
- **Статус решения пользователя**:
  Утверждено в SPEC.md §5.1, §10.29 и Part 11 §4.5.

---

### Находка 8: Полная потеря модуля `src/hooks/useAppTelemetrySnapshot.ts` в плане!

- **Фрагмент плана**:
  - Раздел 5 (Фаза 5, строки 308–315): модуль `useAppTelemetrySnapshot.ts` отсутствует в перечне файлов.
  - Раздел 6.1 (строка 408):
    `| **Part 11** | Frontend Reactive Hooks | **Фаза 5** | 16 | useLiveOpenCodeSync, useFps, useMemoryTelemetry, useStickyAutoscroll, useDetached |`
- **Источник**:
  - `spec/parts/part11_frontend_hooks.md` §3, §3.6, §4.7, §7.2, §8, §9.1, §10
  - `spec/SPEC.md` §10.49, §11.11
  - `spec/review/part11.md` §2 (п. 4, 9, 10)
  - `spec/review/sync_part11.md` §2.6, §2.7
- **Что неверно**:
  План полностью потерял один из 7 модулей реализации Part 11 — `src/hooks/useAppTelemetrySnapshot.ts`. Этот модуль является критически важным связующим звеном между состоянием сессии и панелями телеметрии (Parts 14, 15):
  1. Экспортирует чистую функцию `createContextSnapshot(selectedAgent, steps): ContextHealthSnapshot`.
  2. Реализует инвариант **Active vs Cumulative**: процент насыщения `saturationPct` рассчитывается строго по токенам активного шага (`activeContextTokens`), подмешивание кумулятивных `tokens.total` сессии запрещено.
  3. Реализует инвариант **Unclamped Saturation**: насыщение свыше 100% не клампится, отображается как есть (например, 125%).
  4. Реализует инвариант **Model-Agnostic Telemetry (INV-12)**: если `contextWindow` неизвестен — `maxTokens = null`, `saturationPct = null`, `status = 'unknown'`.
  5. Реализует **решение SPEC.md §10.49**: функция расчета безопасного времени до компакции `calculateProjectedSafeSeconds` при скорости сжигания $V_{\text{burn}} \le 0$ возвращает маркер `Infinity` для отображения в UI знака `"∞"` (в старом коде ошибочно возвращался `null` с выводом `"n/a"`).
  6. Экспортирует статическую константу `DEFAULT_SLOP_REPORT: SlopDiagnosticReport` начального состояния анти-слоп диагностики (заглушка до завершения асинхронного сканирования бэкендом).
- **Замена в плане**:
  - Внести модуль `src/hooks/useAppTelemetrySnapshot.ts` (`createContextSnapshot`, `DEFAULT_SLOP_REPORT`) в перечень модулей Фазы 5.
  - В строке таблицы 6.1 обновить состав ключевых модулей Part 11:  
    `useLiveOpenCodeSync, useFps, useMemoryTelemetry, useStickyAutoscroll, useNotificationSupervisor, useDetachedWindow, useAppTelemetrySnapshot`.
- **Статус решения пользователя**:
  Утверждено в Part 11 §4.7 и SPEC.md §10.49, §11.11.

---

## 2. Предложения, которые план самовольно объявил утверждёнными решениями

### Находка 9: Продвижение персистентности в `sessionStorage` для открепленных окон вопреки решению SPEC.md §11.14

- **Фрагмент плана**:
  - Раздел 1.2 («Неблокирующие вопросы»), строка 73:
    `7. Персистентность открепленных окон (Part 10, 17, Фазы 5, 7): Сохранение состояния открытых popout-окон в sessionStorage для устойчивости при перезагрузке (F5).`
- **Источник**:
  - `spec/SPEC.md` §11.1 (вопрос 14)
  - `spec/parts/part11_frontend_hooks.md` §4.6 (шаг 5, строка 696)
  - `spec/review/sync_part11.md` §2.8
- **Что неверно**:
  План в пункте 1.2.7 самовольно предлагает сохранять состояние открепления в `sessionStorage`. Однако в SPEC.md §11.1 (вопрос 14) координатор и спецификация Part 11 §4.6 прямо зафиксировали нормативное решение:
  > *«Состояние открепления не сохраняется в sessionStorage (вопрос SPEC.md §11.14), надежным источником истины является прямой опрос API Tauri WebviewWindow.getByLabel»*.
  
  Использование `sessionStorage` приводит к рассинхронизации состояния (окно закрыто оператором по Alt+F4 или крестиком, а флаг в `sessionStorage` остался `true`, из-за чего в главном окне навечно зависает заглушка «Viewing in Native Window»).
- **Замена в плане**:
  Удалить пункт 1.2.7 из плана. Зафиксировать, что статус открытых окон определяется исключительно через нативный API `@tauri-apps/api/webviewWindow` методом `WebviewWindow.getByLabel(windowLabel)`.
- **Статус решения пользователя**:
  Предложение плана о `sessionStorage` отклонено в пользу прямого опроса API Tauri (решение SPEC.md §11.14).

---

### Находка 10: Самовольное добавление выдуманного канала `popout:state-sync` в реестр Tauri Event Bus

- **Фрагмент плана**:
  - Раздел 6.3 («Реестр всех 11 каналов событий (Tauri Event Bus)»), строка 475:
    `| 10 | popout:state-sync | UI <-> UI | Синхронизация состояния между основным и popout-окнами |`
- **Источник**:
  - `spec/parts/part11_frontend_hooks.md` §4.6, §5.2, §5.3
  - `spec/SPEC.md` §5.2
  - `spec/review/SYNC.md` §2 (расхождение №25)
- **Что неверно**:
  План самовольно включил выдуманный канал `popout:state-sync` в официальный перечень системных событий Tauri. В спецификации Part 11 и SPEC.md события `popout:state-sync` не существует. Потоковые события между окнами передаются через HTML5 `BroadcastChannel`, а системные сигналы окон идут по каналам `popout_closed` и `popout_redock_requested`.
- **Замена в плане**:
  Удалить `popout:state-sync` из реестра событий Tauri.
- **Статус решения пользователя**:
  Самовольное предложение плана; противоречит SPEC.md §5.2 и Part 11 §5.2.

---

### Находка 11: Самовольное сокращение имени системного события `swarm:stagnation-alert` до `stagnation:alert`

- **Фрагмент плана**:
  - Раздел 6.3 («Реестр всех 11 каналов событий (Tauri Event Bus)»), строка 471:
    `| 6 | stagnation:alert | Rust -> UI | Детекция зависания хода агента |`
- **Источник**:
  - `spec/parts/part11_frontend_hooks.md` §3.4, §4.5, §5.2
  - `spec/SPEC.md` §5.2 (строка 1053)
  - `spec/review/SYNC.md` §2 (расхождение №26)
- **Что неверно**:
  План самовольно сократил системное имя события до `stagnation:alert`. Каноническое системное имя в SPEC.md §5.2 и Part 11 §5.2: **`swarm:stagnation-alert`** с полезной нагрузкой `SwarmFailureReport { failedAgents, errorReasons, windowStartMs, windowEndMs }`. Несогласованность имени события приведет к тому, что хук `useNotificationSupervisor` никогда не получит оповещение о сбое роя.
- **Замена в плане**:
  В таблице 6.3 заменить `stagnation:alert` на каноническое `swarm:stagnation-alert`.
- **Статус решения пользователя**:
  Утверждено в SPEC.md §5.2 и Part 11 §5.2.

---

## 3. Сводная таблица исправлений плана для Part 11

| № | Место в плане | Что указано в плане | Как должно быть по Part 11 и SPEC.md | Статус решения пользователя |
|:---:|---|---|---|---|
| **1** | Таблица 6.3 (строка 475) | `popout:state-sync` (UI <-> UI) | Удалить. Заменить на `popout_closed` (Rust -> UI) и `popout_redock_requested` (UI -> Rust -> UI). Межоконный транспорт — Web `BroadcastChannel`. | Утверждено в SPEC.md §5.2, Part 11 §5.2, SYNC.md №25 |
| **2** | Таблица 6.3 (строка 471) | `stagnation:alert` | Каноническое имя события: `swarm:stagnation-alert` (Rust -> UI). | Утверждено в SPEC.md §5.2, Part 11 §5.2 |
| **3** | Таблица 6.3 (реестр событий) | Отсутствует `tray:status-changed` | Добавить `tray:status-changed` (Rust -> UI, payload: `TrayStatusResponse`). | Утверждено в SPEC.md §5.2, Part 11 §5.2 |
| **4** | Таблица 6.2 (строка 427) | `get_session_events` | Каноническое имя IPC-команды: `poll_session_events` (`{ sessionId, afterSequenceId } -> AgentEvent[]`). | Утверждено в SPEC.md §5.1, Part 11 §5.1 |
| **5** | Таблица 6.2 (строка 450) | `get_tray_status` | Каноническое имя IPC-команды: `get_tray_badge_status` (Honest Empty State: `activeSessions: 0` вне Tauri). | Утверждено в SPEC.md §5.1, §10.29, Part 11 §5.1 |
| **6** | Таблица 6.2 (реестр команд) | Отсутствует `get_opencode_db_status` | Добавить `get_opencode_db_status` (`() -> OpenCodeDbStatus`). | Утверждено в Part 11 §5.1 |
| **7** | Фаза 5 (строки 308–315), Таблица 6.1 (строка 408) | Потерян файл `useAppTelemetrySnapshot.ts` | Включить `useAppTelemetrySnapshot.ts` (`createContextSnapshot`, `DEFAULT_SLOP_REPORT`, `Infinity` при $V_{\text{burn}} \le 0$). | Утверждено в Part 11 §4.7, SPEC.md §10.49 |
| **8** | Фаза 5 (`useLiveOpenCodeSync.ts`) | Только упоминание pollCountRef | Добавить: монотонность `maxSeqRef` (синхронная инициализация из `agg.events`), чанкование по 100 событий через `yieldToNextFrame` (CHUNK-01), предикат `isExecutionActivity` (ACT-01), таймаут 60 с (LIFE-01), подавление поллинга для JSON-архивов (D18). | Утверждено в Part 11 §4.1, SPEC.md §10.37, §10.38, §11.13 |
| **9** | Фаза 5 (`useStickyAutoscroll.ts`) | Только autoScrollOnMount | Добавить: подавление скролла при выделении текста (SCROLL-01), метод компенсации `preserveScrollPosition`, счетчик `unreadCount` и `resumeScroll`. | Утверждено в Part 11 §4.4, SPEC.md §9 (SCROLL-01), §10.36 |
| **10** | Фаза 5 (`useNotificationSupervisor.ts`) | Кратко «опрос уведомлений трея» | Добавить: `get_tray_badge_status`, слушатели `tray:status-changed`, `notification:action-clicked` (deep-link), `swarm:stagnation-alert`. | Утверждено в Part 11 §4.5, SPEC.md §10.29 |
| **11** | Раздел 1.2 (пункт 7, строка 73) | `sessionStorage` для popout-окон | Удалить `sessionStorage`. Статус открепленных окон валидируется строго через API `WebviewWindow.getByLabel`. | Отклонено координатором и SPEC.md §11.14 |
