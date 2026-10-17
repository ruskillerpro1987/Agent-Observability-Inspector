# Аудит плана реализации для Part 10: Frontend State Management (Zustand Stores & Reducers)

> **Статус документа**: Отчёт сверки плана реализации с требованиями Part 10  
> **Целевой документ**: `C:\Users\Admin\.gemini\antigravity\brain\125288ef-52b7-4b06-9f09-a63eb274a5bb\implementation_plan.md`  
> **Первичные нормативные источники**:
> - `spec/parts/part10_frontend_state.md`
> - `spec/SPEC.md` (§7.6, §9, §10.5, §11.1, §11.2)
> - `spec/review/part10.md`
> - `spec/review/sync_part10.md`
> - `spec/review/SYNC.md` (§1.1, §2 п. 17)

---

## 1. Сводка выявленных дефектов плана по Part 10

В ходе детальной сверки комплексного плана реализации (`implementation_plan.md`) со спецификацией Part 10 (`spec/parts/part10_frontend_state.md`), эталонным документом `SPEC.md` и актами синхронизации `SYNC.md` выявлено **9 существенных дефектов**:

1. **Самовольное принятие решения по персистентности открепленных окон (Строка 73 плана)**: План самовольно объявил утвержденным решением сохранение состояния открытых popout-окон в `sessionStorage`, проигнорировав, что этот вопрос не утвержден пользователем, а спецификация Part 10 (инвариант `DETACHED-MEM-ONLY`) и `SPEC.md` §11.1.14 требуют строгого in-memory реестра с валидацией через нативное Tauri API.
2. **Искажение логики in-place дедупликации шагов (Строка 306 плана)**: План заявляет дедупликацию шагов «по `stepId` и `kind`», что приведёт к затиранию шагов внутри хода; нормативный контракт требует поиска по `stepId` ИЛИ паре `(sequenceId > 0 && normalizeStepKind(s.kind) === normalizeStepKind(card.kind))`.
3. **Потеря полного спектра 10 вариантов событий и ключевых инвариантов редьюсера (Строка 306 плана)**: Упомянуты лишь 2 события из 10, утеряны инвариант TD-06 (`isExecutionActivity`), пассивность телеметрии `metricsTick` (`INV-PASSIVE`), 3 канала стриминговой склейки текста, кумулятивные диффы и дедупликация ANSI-логов терминала.
4. **Неопределённость статуса `maxSequenceId` в DTO `AgentSession`**: План не зафиксировал отклонение идеи персистить `maxSequenceId` на уровне сессии (решение `SYNC.md` §1.1); указатель монотонности отслеживается строго через React-реф `maxSeqRef` в `useLiveOpenCodeSync.ts`.
5. **Усечение архитектурных механизмов хранилища `useAgentStore.ts` (Строка 305 плана)**: Не описаны потоковый микро-батчер 60 FPS через `requestAnimationFrame` (`ingestBatch`), атомарная синхронная вставка `ingestBatchSync` для pull-реконсилиации и защита от регресса времени в `updateSessionLifecycle`.
6. **Усечение инвариантов надежности хранилища `useDeceptionStore.ts` (Строка 307 плана)**: Не отражены лимит буфера инцидентов в 1 000 элементов (`MAX_INCIDENTS_BUFFER`), защита от гонок Stale Response Guard в `fetchRadar`, принцип Fail Loudly без синтетических моков и синглтон-подписки для React StrictMode.
7. **Искажение параметров стресс-теста (Строка 320 плана)**: План заявляет тест на «10 000 событий», ошибочно перепутав лимит кольцевого кэша дедупликации `dedupKeys` (10 000) с нормативной нагрузкой стресс-сьюта (ровно 4 000 стриминговых чанков за <1500 мс в JSDOM).
8. **Потеря контракта типов шагов `StepKind Contract` в зоне Part 10 (Строки 301, 407 плана)**: Контракт `stepKinds.json` и сьют `stepKindContract.test.ts` (14 тестов) ошибочно оторваны от Part 10 либо опущены.
9. **Недостоверный состав файлов и тестов Part 10 (Строка 407 плана)**: Заявлено 9 файлов вместо 11 (5 файлов кода/контрактов + 6 тестовых сьютов, ровно 51 тест Vitest).

---

## 2. Предложения, самовольно объявленные утверждёнными решениями

| № | Место в плане | Что объявлено решением в плане | Реальный статус в SPEC.md и Part 10 | Статус решения пользователя |
|---|---|---|---|---|
| **1** | Раздел 1.2, строка 73 | «7. **Персистентность открепленных окон (Part 10, 17, Фазы 5, 7)**: Сохранение состояния открытых popout-окон в `sessionStorage` для устойчивости при перезагрузке (F5).» | В `spec/parts/part10_frontend_state.md` действует инвариант **`DETACHED-MEM-ONLY`** (строки 77, 725): реестр хранится **строго in-memory** (`detachedAgentIds: Record<SessionId, boolean>`), сохранение в `sessionStorage`/`localStorage` **прямо запрещено** во избежание «фантомных окон» (ghost-states). В `spec/SPEC.md` §11.1 (вопрос 14) предложено решение: «Нет, надежнее опрашивать реально открытые окна через Tauri API `WebviewWindow.getByLabel` при монтировании хука» с явной пометкой «решение координатора, не проверено по коду — утвердить пользователю». В `spec/review/part10.md` (§4 п. 3) использование `sessionStorage` зафиксировано как открытая рекомендация. | **НЕ УТВЕРЖДЕНО (Открытый вопрос / Нарушение Zero Guessing)**. План не имел права самовольно вносить `sessionStorage` в список принятых решений. |

---

## 3. Требования Part 10, искажённые или потерянные в плане

### Находка 1: Самовольное утверждение персистентности открепленных окон в `sessionStorage`
- **Фрагмент плана**:
  > Раздел 1.2, строка 73:  
  > `7. **Персистентность открепленных окон (Part 10, 17, Фазы 5, 7)**: Сохранение состояния открытых popout-окон в sessionStorage для устойчивости при перезагрузке (F5).`
- **Источник**:
  - `spec/parts/part10_frontend_state.md` (§2, инвариант `DETACHED-MEM-ONLY`, строка 77; §5.2.3, строка 725);
  - `spec/SPEC.md` (§11.1, вопрос 14, строка 1705);
  - `spec/review/part10.md` (§4, п. 3, строки 157–160);
  - `spec/review/sync_part10.md` (§2, п. 5, строка 39).
- **Что неверно**:
  План самовольно объявил персистирование в `sessionStorage` утвержденным архитектурным решением. Однако:
  1. Пользователь не утверждал использование `sessionStorage`.
  2. Инвариант `DETACHED-MEM-ONLY` в Part 10 прямо запрещает сохранение состояния открепленных окон в `sessionStorage` или `localStorage`: при внезапном падении дочернего процесса Tauri Webview или его закрытии через панель задач операционной системы ключ в `sessionStorage` остаётся `true`, порождая рассинхрон стейта («фантомные окна»).
  3. По спецификации реестр хранится исключительно in-memory (`detachedAgentIds: Record<SessionId, boolean>`), а фактическое наличие открытых окон валидируется при монтировании через нативное API Tauri: `WebviewWindow.getByLabel` (или `getAllWebviewWindows()`).
- **Замена для плана**:
  > `7. **Реестр открепленных окон (Part 10, 17, Фазы 5, 7)**: Хранение реестра открепленных окон строго in-memory в useAgentStore (инвариант DETACHED-MEM-ONLY) с верификацией фактического наличия окон через нативное API Tauri (WebviewWindow.getByLabel / getAllWebviewWindows) при монтировании хука useDetachedWindow. Персистирование в sessionStorage не утверждено пользователем и отклонено инвариантом во избежание фантомных окон при сбоях.`
- **Статус решения пользователя**:
  Открытый вопрос / В спецификации Part 10 утвержден инвариант `DETACHED-MEM-ONLY` (in-memory only).

---

### Находка 2: Искажение логики in-place дедупликации шагов в редьюсере
- **Фрагмент плана**:
  > Раздел 5, Фаза 5, строка 306:  
  > `- agentEventReducer.ts: чистый редьюсер событий с in-place дедупликацией шагов по stepId и kind.`
- **Источник**:
  - `spec/parts/part10_frontend_state.md` (§2, инвариант `DEDUP-STEP`, строка 64; §4.3, п. 3, строки 579–583, 607);
  - `src/store/agentEventReducer.ts`.
- **Что неверно**:
  Формулировка плана «дедупликация шагов по `stepId` и `kind`» содержит критическую логическую ошибку:
  1. Если сопоставлять по конъюнкции `stepId` и `kind`, то шаги с совпадающим `sequenceId`, но сгенерированные разными генераторами идентификаторов, будут дублироваться в ленте.
  2. Если сопоставлять по `kind`, то каждый последующий шаг того же типа (например, любой новый `reasoning` или `tool_call`) будет затирать предыдущий шаг того же типа внутри всей сессии.
  3. Нормативный инвариант `DEDUP-STEP` требует поиска существующего шага по дизъюнкции:
     $$\text{stepFound} \iff (s.\text{stepId} \equiv \text{card}.\text{stepId}) \lor (\text{card}.\text{sequenceId} > 0 \land s.\text{sequenceId} \equiv \text{card}.\text{sequenceId} \land \text{normalizeStepKind}(s.\text{kind}) \equiv \text{normalizeStepKind}(\text{card}.\text{kind}))$$
     При этом нормализация `normalizeStepKind` обязательна для поддержки legacy-алиасов (`user_prompt` $\to$ `user_text`).
- **Замена для плана**:
  > `- agentEventReducer.ts: чистый функциональный редьюсер событий с in-place дедупликацией шагов по stepId либо по составному ключу (sequenceId > 0 && normalizeStepKind(s.kind) === normalizeStepKind(card.kind)) (инвариант DEDUP-STEP), исключающий каскадное размножение карточек.`
- **Статус решения пользователя**:
  Нормативное архитектурное требование спецификации Part 10.

---

### Находка 3: Потеря полного спектра 10 доменных вариантов событий и ключевых инвариантов редьюсера
- **Фрагмент плана**:
  > Раздел 5, Фаза 5, строка 306:  
  > `- agentEventReducer.ts: чистый редьюсер событий с in-place дедупликацией шагов по stepId и kind. Корректное формирование ключа для apiErrorRetry с учетом sessionId. Сохранение накопленной телеметрии при повторном sessionDiscovered.`
- **Источник**:
  - `spec/parts/part10_frontend_state.md` (§1 п. 2, §2 инварианты TD-06, INV-PASSIVE, INV-DIFF, DEDUP-LOG; §3.3; §4.3);
  - `spec/SPEC.md` (§3.6, строки 547–548);
  - `spec/review/sync_part10.md` (§2 п. 2, 3, 7; §3 п. 2).
- **Что неверно**:
  В плане потеряно описание обработки 8 из 10 доменных вариантов объединения `AgentEvent` (в Rust на бэкенде 12 вариантов, а на фронтенде ровно 10, так как `StreamLifecycle` и `Ping` обрабатываются на уровне микро-батчера Tauri). Полностью утеряны фундаментальные требования:
  1. **Инвариант TD-06 (Single Source of Truth Activity Promotion)**: Перевод сессии в `lifecycle: 'active'` и продвижение `updatedAtMs` обязаны выполняться исключительно в едином пост-блоке через внешний предикат `isExecutionActivity(event)`. Прямые inline-мутации статуса в case-ветках редьюсера категорически запрещены и контролируются мутационным тестом.
  2. **Инвариант INV-PASSIVE (Passive Telemetry Invariance)**: События `metricsTick` категорически не имеют права менять `lifecycle` или `updatedAtMs`; они обновляют только токены, скорость и стоимость.
  3. **Стриминговая склейка текста (`stepStreamingChunk`)**: Поканальное накопление (`human_thought_ru`, `intent_action_ru`, `textContent`) с защитой от дублирования фрагментов (`!current.endsWith(deltaText)`).
  4. **Кумулятивные диффы (`stepCompleted`)**: Автоматическое извлечение и пополнение стека ревизий `diffHistory` через `extractDiffHistoryFromSteps` без затирания истории файлов (`INV-DIFF`).
  5. **ANSI-форматирование логов терминала (`DEDUP-LOG`, `LOG-LIMIT`)**: Форматирование заголовков и команд с ANSI-раскраской, скользящее окно дедупликации (20 строк для старта, 50 строк для финиша), сворачивание вывода команд свыше 20 строк (`... (+N lines)`) и ограничение буфера 5 000 строк (`slice(-5000)`).
  6. **Обработка границы контекста (`compactionOccurred`)**: Автоматический пересчет `contextFullnessRatio = 1.0 - record.reductionPercentage / 100`.
  7. **Связи субагентов (`causalLinkDetected`)**: Добавление `childSessionId` в массив `subagentIds` родительской сессии без дублирования.
- **Замена для плана**:
  > `- agentEventReducer.ts: чистый функциональный процессор 10 доменных вариантов событий AgentEvent (sessionDiscovered с неразрушающим слиянием, sessionUpdated, stepStarted, stepStreamingChunk с 3-канальной склейкой без повторов, stepContextUpdated, stepCompleted с кумулятивной сборкой diffHistory, compactionOccurred с пересчетом заполненности, metricsTick со строгим сохранением пассивности INV-PASSIVE, causalLinkDetected, apiErrorRetry с детерминированным ключом sessionId:sequenceId:retryAttempt). Единая точка промоушена сессии в active через предикат isExecutionActivity (TD-06). ANSI-форматирование логов терминала с окнами дедупликации 20/50 строк и ограничением 5 000 строк.`
- **Статус решения пользователя**:
  Нормативное архитектурное требование спецификации Part 10.

---

### Находка 4: Отсутствие поля `maxSequenceId` в DTO `AgentSession` (отклонено в SYNC.md §1.1)
- **Фрагмент плана**:
  > Раздел 5, Фаза 5 (строки 304–315) и Таблица 2 (строки 80–94).  
  > В плане полностью отсутствует явное упоминание статуса предложения §11.1.13 о `maxSequenceId`.
- **Источник**:
  - `spec/review/SYNC.md` (§1.1, строки 14–20);
  - `spec/review/sync_part10.md` (§3 п. 1, строка 58);
  - `spec/parts/part10_frontend_state.md` (§5.2.4, строка 760);
  - `spec/SPEC.md` (§11.1, вопрос 13, строка 1704).
- **Что неверно**:
  В ранних заметках архитектора (SPEC.md §11.1, вопрос 13; `spec/review/part10.md` §4 п. 2) предлагалось внедрить поле `session.maxSequenceId` в структуру `AgentSession` для защиты от повторного применения событий при длительных сессиях (>10k).  
  Акт синхронизации `SYNC.md` (§1.1) доказал несостоятельность этого предложения:
  1. В реальных DTO `AgentSession` (как в Rust `model.rs`, так и в TypeScript `types.ts`) этого поля нет.
  2. Метод `reset()` в Zustand-хранилище очищает весь словарь `sessions: {}`, поэтому персистирование указателя в объекте сессии стиралось бы при переключении.
  3. Монотонность указателя событий обеспечивается локальным React-рефом `maxSeqRef` в хуке `useLiveOpenCodeSync.ts`, который инициализируется максимальным `sequenceId` из полученного агрегата до запуска фонового поллинга.
  План должен явно зафиксировать, что в DTO `AgentSession` поле `maxSequenceId` отсутствует, а хранилища Part 10 не содержат мутаций этого поля.
- **Замена для плана**:
  Внести в Раздел 2 («Каталог устранённых противоречий») или в Фазу 5 плана явный пункт:
  > `Отслеживание maxSequenceId: в соответствии с SYNC.md §1.1, поле maxSequenceId в DTO AgentSession отсутствует. Хранилище useAgentStore оперирует кольцевым кэшем dedupKeys (10 000 ключей, инвариант INV-07 / MEM-2), а монотонность инкрементального опроса обеспечивается локальным рефом maxSeqRef в хуке useLiveOpenCodeSync, исключая лишние изменения доменных схем.`
- **Статус решения пользователя**:
  Отклонено по результатам сверки с кодом (SYNC.md §1.1).

---

### Находка 5: Усечение архитектурных обязанностей хранилища `useAgentStore.ts`
- **Фрагмент плана**:
  > Раздел 5, Фаза 5, строка 305:  
  > `- useAgentStore.ts: список сессий, активная сессия, лента событий, терминальные строки, диффы. Пакетная вставка ingestSessionsBatch. Лимит дедупликации до 10 000 ключей.`
- **Источник**:
  - `spec/parts/part10_frontend_state.md` (§1 п. 1; §2 инварианты `INV-07`, `STREAM-FPS`, `SYNC-ATOMIC`, `DETACHED-MEM-ONLY`; §5.1, §5.2);
  - `src/store/useAgentStore.ts`.
- **Что неверно**:
  Описание в плане упускает ключевые механизмы реактивного рантайма Zustand 5:
  1. **Микро-батчинг 60 FPS (`STREAM-FPS`)**: Метод `ingestBatch` накапливает события в `bufferedEvents` и квантует их обработку через браузерный `requestAnimationFrame` (`rafHandle`), предотвращая просадку FPS при пиковом стриминге.
  2. **Атомарная синхронная вставка (`SYNC-ATOMIC`)**: Метод `ingestBatchSync` отменяет активный `rafHandle`, объединяет накопленный буфер с новыми событиями и атомарно применяет стейт без кадровой задержки, исключая мерцание UI при pull-реконсилиации и смене сессий.
  3. **Защита от регресса времени и холостых рендеров**: Метод `updateSessionLifecycle` обновляет `lifecycle` и продвигает `updatedAtMs` только при строгом возрастании `sourceTimestampMs > session.updatedAtMs`, возвращая существующий объект состояния при отсутствии изменений.
  4. **Strictly In-Memory реестр открепленных окон (`DETACHED-MEM-ONLY`)**: Метод `setAgentDetached` управляет словарем `detachedAgentIds: Record<SessionId, boolean>` строго в памяти процесса React без обращения к Web Storage.
  5. **FIFO-вытеснение кэша дедупликации (`INV-07 / MEM-2`)**: Кэш `dedupKeys` (Set) при превышении 10 000 записей обрезается по правилу FIFO: `new Set(Array.from(updatedKeys).slice(size - 10000))`.
- **Замена для плана**:
  > `- useAgentStore.ts: реактивное хранилище Zustand 5 с middleware subscribeWithSelector. Состояние: sessions, selectedAgentId, bufferedEvents, steps, terminalLogs, diffHistory, detachedAgentIds (in-memory), dedupKeys (лимит 10 000 по FIFO, INV-07). Экшены: ingestBatch с 60 FPS rAF микро-батчингом (STREAM-FPS), ingestBatchSync для атомарной pull-реконсилиации без мигания UI (SYNC-ATOMIC), selectAgent, updateSessionLifecycle с защитой от регресса времени, setAgentDetached, flushPendingEvents, ingestSessionsBatch, reset.`
- **Статус решения пользователя**:
  Нормативное архитектурное требование спецификации Part 10.

---

### Находка 6: Усечение механизмов надежности и инвариантов хранилища `useDeceptionStore.ts`
- **Фрагмент плана**:
  > Раздел 5, Фаза 5, строка 307:  
  > `- useDeceptionStore.ts: срез радара обмана, инциденты, ловушки. Надежное формирование ID ловушек с защитой от коллизий в одну миллисекунду.`
- **Источник**:
  - `spec/parts/part10_frontend_state.md` (§1 п. 3; §2 инварианты `INC-LIMIT`, `STALE-GUARD`, `STRICT-SUB`, `FAIL-LOUD`, `TRAP-ID-UNIQUE`; §6.1, §6.2);
  - `spec/SPEC.md` (§10.5 п. 34, §11.2 п. 1);
  - `src/store/useDeceptionStore.ts`.
- **Что неверно**:
  План упомянул только уникальность ID ловушек, потеряв фундаментальные инварианты отказоустойчивости стора:
  1. **Кольцевой буфер инцидентов (`INC-LIMIT`)**: Буфер `incidents` жестко ограничен константой `MAX_INCIDENTS_BUFFER = 1000`. При переполнении старые записи вытесняются с хвоста.
  2. **Stale Response Guard (`STALE-GUARD`)**: Асинхронный вызов `fetchRadar(sessionId)` перед записью данных проверяет `get().activeSessionId !== sessionId` (как в ветке успеха, так и в `catch`). Быстрое переключение сессий пользователем отбрасывает запоздавшие ответы IPC.
  3. **Принцип Fail Loudly (`FAIL-LOUD`)**: При ошибках IPC-запроса радара ошибка фиксируется в `radarError: string | null` с выводом предупреждения в консоль. Запрещено подставлять синтетические моки взамен упавшего бэкенда.
  4. **React StrictMode Resilient Subscriptions (`STRICT-SUB`)**: Синглтон-управление IPC-подписками (`initializeSubscriptions`) через счетчик активных потребителей `activeSubscriptionCount`, массив замыканий `sharedCleanups` и синглтон-промис `subscriptionPromise` (Single-Flight). Повторные монтирования StrictMode не плодят каналы и не отписывают живых слушателей.
  5. **Номинальный радарный базис**: До поступления данных от бэкенда инициализируется номинальная сводка `createNominalRadarSummary(activeId)`, где `activeId = get().activeSessionId || 'live-session'`.
  6. **Обработка рантайм-ловушек (`subscribeToDeceptionTrap`)**: Перехват мутаций глобальных объектов песочницы L2 автоматически преобразуется в `DeceptionIncident` с категорией `DEC01_RuntimePoisoning`, критичностью `critical`, уверенностью `0.99` и уникальным ключом `trap-${trap.timestampMs}-${trap.trapName}` (`TRAP-ID-UNIQUE`).
- **Замена для плана**:
  > `- useDeceptionStore.ts: реактивное хранилище телеметрии детектора обмана. Буфер инцидентов до 1 000 элементов (MAX_INCIDENTS_BUFFER, INC-LIMIT). Асинхронный fetchRadar со Stale Response Guard для защиты от состояний гонки и фиксацией ошибок в radarError по принципу Fail Loudly (FAIL-LOUD). Синглтон-подписки initializeSubscriptions с подсчетом ссылок activeSubscriptionCount, устойчивые к React StrictMode (STRICT-SUB). Автоконвертация рантайм-ловушек песочницы L2 в критические инциденты DEC01_RuntimePoisoning с уникальными ключами trap-${ts}-${name} (TRAP-ID-UNIQUE). Номинальный базис createNominalRadarSummary.`
- **Статус решения пользователя**:
  Нормативное архитектурное требование спецификации Part 10.

---

### Находка 7: Искажение параметров и природы стресс-теста `useAgentStore.stress.test.ts`
- **Фрагмент плана**:
  > Раздел 5, Фаза 5, строка 320:  
  > `- store/*.test.ts (включая useAgentStore.stress.test.ts на 10 000 событий и agentEventReducer.mutation.test.ts).`
- **Источник**:
  - `spec/parts/part10_frontend_state.md` (§9, строка 1196; §9.2, строки 1223–1238; §11.1, строка 1292; §12 шаг 5, строка 1339);
  - `src/store/useAgentStore.stress.test.ts`.
- **Что неверно**:
  План допустил фактическую ошибку, указав объем нагрузки в стресс-тесте «10 000 событий»:
  1. В стресс-тесте `useAgentStore.stress.test.ts` генерируется ровно **4 000 событий** `stepStreamingChunk` со смешанными RU/EN токенами.
  2. Критерий успешности теста — выполнение пачки и сброса буфера `flushPendingEvents` строго быстрее **1 500 мс** в среде JSDOM (`expect(elapsed).toBeLessThan(1500)`).
  3. Число 10 000 в Part 10 относится исключительно к емкости кольцевого кэша дедупликации `dedupKeys` (инвариант `INV-07 / MEM-2`). Составитель плана перепутал лимит кэша дедупликации с объемом нагрузки стресс-теста.
- **Замена для плана**:
  > `- store/*.test.ts: модульные и интеграционные проверки хранилищ, включая стресс-тест useAgentStore.stress.test.ts на 4 000 потоковых чанков (<1500 мс в JSDOM) и мутационный аудит agentEventReducer.mutation.test.ts с моком предиката активности (TD-06).`
- **Статус решения пользователя**:
  Нормативное требование спецификации Part 10.

---

### Находка 8: Потеря контракта типов шагов `StepKind Contract` в зоне Part 10
- **Фрагмент плана**:
  > Раздел 5, Фаза 5, строка 301 (отнесено к Part 09) и Таблица 6.1, строка 407:  
  > `| **Part 10** | Frontend State: Zustand Stores | **Фаза 5** | 9 | useAgentStore, agentEventReducer (in-place dedup), useDeceptionStore |`
- **Источник**:
  - `spec/parts/part10_frontend_state.md` (§1 п. 4; §2 инвариант `CONTRACT-01`; §7; §9; §11.1; §12 шаг 1);
  - `spec/SPEC.md` (§9 инвариант `CONTRACT-01`, §11.1 вопрос 12);
  - `src/contracts/stepKinds.json`;
  - `src/domain/stepKind.ts`;
  - `src/store/stepKindContract.test.ts`.
- **Что неверно**:
  Контракт допустимых разновидностей шагов `StepKind` является неотъемлемой зоной ответственности Part 10:
  1. Файл `src/contracts/stepKinds.json` зафиксирован решением SPEC.md §11.1.12 как **Single Source of Truth** (8 канонических типов: `start`, `reasoning`, `tool_call`, `tool_result`, `assistant_text`, `user_text`, `compaction_boundary`, `error`).
  2. Модуль `src/domain/stepKind.ts` обеспечивает нормализацию legacy-алиасов (`user_prompt` $\to$ `user_text`) и ролевую модель `getStepRole`.
  3. Контрактный сьют `stepKindContract.test.ts` (14 тестов) проверяет инвариант полноты форматирования: ни один содержательный тип шага из `stepKinds.json` не имеет права падать в дефолтный неформатированный бранч редьюсера.
  В плане эти артефакты либо оторваны от Part 10, либо опущены.
- **Замена для плана**:
  Включить в описание Part 10 Фазы 5:
  > `- Канонический контракт видов шагов: src/contracts/stepKinds.json (8 типов), нормализатор src/domain/stepKind.ts (normalizeStepKind, getStepRole) и контрактный тестовый сьют stepKindContract.test.ts (14 тестов на запрет деградации форматирования и мультидвижковую поддержку по 5 движкам).`
- **Статус решения пользователя**:
  Нормативное архитектурное требование спецификации Part 10.

---

### Находка 9: Недостоверный состав файлов и отсутствие структуры тестов Part 10
- **Фрагмент плана**:
  > Раздел 6.1, Таблица 6.1, строка 407:  
  > `| **Part 10** | Frontend State: Zustand Stores | **Фаза 5** | 9 | useAgentStore, agentEventReducer (in-place dedup), useDeceptionStore |`
- **Источник**:
  - `spec/parts/part10_frontend_state.md` (§9, строки 1191–1201);
  - `spec/review/part10.md` (строки 5–17).
- **Что неверно**:
  В плане указано 9 файлов для Part 10 без расшифровки структуры тестов.  
  Реальный состав Part 10 насчитывает **11 файлов** и **51 тест Vitest**:
  - **Файлы реализации и контрактов (5 файлов)**:
    1. `src/contracts/stepKinds.json` — канонический JSON-контракт видов шагов;
    2. `src/domain/stepKind.ts` — нормализатор видов шагов и ролей;
    3. `src/store/agentEventReducer.ts` — чистый процессор событий и ANSI-логгер;
    4. `src/store/useAgentStore.ts` — центральное реактивное хранилище сессий;
    5. `src/store/useDeceptionStore.ts` — хранилище телеметрии детектора обмана.
  - **Тестовые сьюты (6 файлов, 51 тест)**:
    1. `src/store/useAgentStore.test.ts` — 14 тестов (состояния, rAF-батчинг, дедупликация);
    2. `src/store/useAgentStore.stress.test.ts` — 2 теста (4 000 чанков стриминга);
    3. `src/store/useDeceptionStore.test.ts` — 13 тестов (буфер 1 000 инцидентов, Stale Guard, Fail Loudly);
    4. `src/store/agentEventReducer.integration.test.ts` — 4 теста (промоушен активности по TD-06);
    5. `src/store/agentEventReducer.mutation.test.ts` — 4 теста (мутационный аудит предиката активности);
    6. `src/store/stepKindContract.test.ts` — 14 тестов (контрактная консистентность по 5 движкам).
- **Замена для плана**:
  В Таблице 4.1 и Таблице 6.1 для Part 10 указать:
  > `| Part 10 | Frontend State: Zustand Stores & Step Contracts | Фаза 5 | 11 | useAgentStore, agentEventReducer, useDeceptionStore, stepKinds.json, stepKind.ts (51 тест Vitest) |`
- **Статус решения пользователя**:
  Нормативное архитектурное требование спецификации Part 10.

---

## 4. Сводный чеклист исправлений плана для Part 10

Перед утверждением плана реализации в него должны быть внесены следующие точные правки:

- [ ] **Строка 73 плана**: Заменить самовольное требование `sessionStorage` на in-memory реестр `detachedAgentIds` (инвариант `DETACHED-MEM-ONLY`) с опросом реально существующих окон через Tauri API `WebviewWindow.getByLabel` при монтировании хука.
- [ ] **Строка 305 плана**: Дополнить описание `useAgentStore.ts` микро-батчингом 60 FPS через `requestAnimationFrame`, методом `ingestBatchSync` для pull-реконсилиации и защитой `updateSessionLifecycle` от регресса времени.
- [ ] **Строка 306 плана**: Исправить формулу дедупликации шагов (по `stepId` ИЛИ составному ключу `sequenceId + normalizeStepKind`), перечислить обработку 10 доменных событий `AgentEvent`, зафиксировать предикат `isExecutionActivity` (TD-06), пассивность `metricsTick` (`INV-PASSIVE`), 3-канальную стриминговую склейку и кумулятивные диффы.
- [ ] **Строка 307 плана**: Дополнить описание `useDeceptionStore.ts` лимитом буфера на 1 000 инцидентов (`MAX_INCIDENTS_BUFFER`), защитой Stale Response Guard в `fetchRadar`, принципом Fail Loudly и устойчивостью подписок к React StrictMode.
- [ ] **Строка 320 плана**: Исправить размер стресс-теста `useAgentStore.stress.test.ts` с 10 000 на ровно **4 000 потоковых чанков** (<1500 мс в JSDOM).
- [ ] **Строка 407 плана**: Скорректировать число файлов Part 10 с 9 на **11 файлов** с фиксацией пула из **51 теста Vitest** (включая `stepKindContract.test.ts`).
- [ ] **Раздел 2 плана**: Явно зафиксировать отклонение идеи добавления `maxSequenceId` в DTO `AgentSession` (в соответствии с `SYNC.md` §1.1).
