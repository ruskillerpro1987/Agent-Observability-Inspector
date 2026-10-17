# Отчёт о проверке и аудите спецификации Part 10: Frontend State Management

> **Проверенная спецификация**: `spec/parts/part10_frontend_state.md`  
> **Часть**: Part 10 — Frontend State Management: Stores, Reducers & Step Contracts  
> **Файлы реализации и тестов**:
> - `src/store/agentEventReducer.ts` (327 LOC)
> - `src/store/useAgentStore.ts` (231 LOC)
> - `src/store/useDeceptionStore.ts` (275 LOC)
> - `src/contracts/stepKinds.json` (71 LOC)
> - `src/domain/stepKind.ts` (46 LOC)
> - `src/store/agentEventReducer.integration.test.ts` (87 LOC, 4 теста)
> - `src/store/agentEventReducer.mutation.test.ts` (95 LOC, 4 теста)
> - `src/store/stepKindContract.test.ts` (265 LOC, 14 тестов)
> - `src/store/useAgentStore.test.ts` (565 LOC, 14 тестов)
> - `src/store/useAgentStore.stress.test.ts` (122 LOC, 2 теста)
> - `src/store/useDeceptionStore.test.ts` (296 LOC, 13 тестов)

---

## 1. Сводка находок по категориям (пункты 1–6)

| № | Категория проверки | Число находок | Краткое описание |
|---|---|:---:|---|
| 1 | **Пропуски** | **6** | Отсутствие `case 'apiErrorRetry'` в `getEventDedupKey`; пропуск условия `!card.title.includes(cmd.slice(0, 20))` при обновлении title шага; пропуск формата усечения строк вывода тула `... (+${outputLines.length - 20} lines)`; пропуск fallback `activeId = get().activeSessionId || 'live-session'` в `initNominalBaseline`; пропуск Stale Response Guard в блоке `catch` `loadSessionDetails`; пропуск монотонной фильтрации в `updateSessionLifecycle` и edge cases `setAgentDetached`. |
| 2 | **Выдумки** | **3** | Именование констант `MAX_DEDUP_KEYS`, `TERMINAL_LOGS_LIMIT`, `TOOL_OUTPUT_MAX_LINES` как экспортируемых const вместо встроенных числовых литералов; включение внешних параметров (`WS_RECONNECT_MAX_ATTEMPTS`, `WAL_BUSY_TIMEOUT_MS`, `HLC_MAX_DRIFT_MS`) в раздел констант Part 10; победные утверждения о статусе реализации («Реализовано и верифицировано... 100% GREEN»). |
| 3 | **Неточности** | **4** | Опечатка в имени канала стриминга (`intentActionRu` вместо `intent_action_ru`); формула слияния в `sessionDiscovered` (в спецификации описывалось безопасное слияние, а в коде перезапись объекта); условие `sequenceId > 0` при поиске шагов; неточный шаблон строки плашки усечения вывода консоли. |
| 4 | **Расплывчатость** | **2** | Механизм FIFO-ротации `dedupKeys` (описан как LRU-буфер, хотя реализован через очередь удаления первых N ключей из `Set`); обработка ошибок отписки в `subscribeToDeceptionTrap` (`unlistenPromise.catch`). |
| 5 | **Заглушки** | **1** | Слой L2 Sandbox в детекции обмана: в бэкенде заглушка со статусом `not_implemented`, во фронтенде реализован полный контур подписки `subscribeToDeceptionTrap` и инжеста инцидентов. |
| 6 | **Подозрения на ошибки в коде** | **3** | Отсутствие `sessionId` в ключе дедупликации `apiErrorRetry` в `agentEventReducer.ts`; затирание накопленной телеметрии при повторном `sessionDiscovered`; миллисекундные коллизии идентификаторов ловушек `trap-${trap.timestampMs}` в `useDeceptionStore.ts`. |

---

## 2. Список исправлений (что было → что стало)

1. **Заголовок и статус спецификации (п. 7 задания)**:
   - *Было*: «Статус подсистемы: Реализовано и верифицировано (18 файлов, 2 380 LOC TypeScript/JSON...)».
   - *Стало*: статус старого кода полностью удалён. Документ переведён в статус эталонного нормативного руководства для реализации подсистемы с нуля.

2. **Имя стримингового канала `StreamingChannel`**:
   - *Было*: использовался camelCase `intentActionRu` (строки 33, 114, 586).
   - *Стало*: исправлено на канонический snake_case `intent_action_ru` в строгом соответствии с контрактом `src/domain/types.ts`.

3. **Дедупликация событий повтора ошибок API (`getEventDedupKey`)**:
   - *Было*: случай `apiErrorRetry` вообще не упоминался в ветках формирования ключа.
   - *Стало*: добавлен случай `case 'apiErrorRetry'` с формулой формирования ключа и явной пометкой подозрения на ошибку (⚠️ отсутствие `sessionId`).

4. **Логика обработки `sessionDiscovered` в `agentEventReducer`**:
   - *Было*: описывалось идеальное неразрушающее слияние существующей сессии с новыми метаданными.
   - *Стало*: задокументировано реальное поведение кода (прямое присваивание `nextSessions[session.sessionId] = session;`) с пометкой подозрения на баг затирания полей телеметрии.

5. **Правила обновления командной строки и вывода в `stepCompleted`**:
   - *Было*: общее описание добавления команды и усечения вывода до 20 строк.
   - *Стало*: добавлены точные предикаты: условие `!card.title.includes(cmd.slice(0, 20))` перед добавлением команды в title, а также строгий шаблон плашки `\n... (+${outputLines.length - 20} lines)`.

6. **Инициализация номинального базиса в `useDeceptionStore`**:
   - *Было*: указано, что базис создаётся только для `activeSessionId`.
   - *Стало*: добавлен fallback `const activeId = get().activeSessionId || 'live-session'`, предотвращающий падение при отсутствии выбранной сессии.

7. **Изоляция и статус констант (раздел 10.1)**:
   - *Было*: константы `MAX_DEDUP_KEYS`, `TERMINAL_LOGS_LIMIT`, `TOOL_OUTPUT_MAX_LINES` были объявлены как экспортируемые константы модуля, рядом находились несвязанные константы WebSocket и WAL.
   - *Стало*: раздел разделен на две части: внутренние числовые литералы Part 10 и внешние справочные параметры. Литералы задокументированы как встроенные значения с пояснением их роли.

8. **Генерация идентификаторов ловушек в `subscribeToDeceptionTrap`**:
   - *Было*: указана генерация произвольного UUID.
   - *Стало*: задокументирован реальный шаблон `trap-${trap.timestampMs}` с пометкой риска коллизий при пакетной доставке.

9. **Очистка победных формулировок в таблице тестов**:
   - *Было*: заголовки и ячейки с «100% GREEN», «Статус верификации».
   - *Стало*: нейтральная сводная таблица тестового покрытия и инвариантов с указанием проверяемых контрактов.

10. **Ревизия раздела 11 (Требования к реализации)**:
    - *Было*: отчёт о завершённых задачах проекта.
    - *Стало*: пошаговые критерии приёмки для разработчика, реализующего слой управления состоянием с нуля (TDD-порядок, изоляция Zustand-хранилищ, обработка граничных состояний, статус L2 Sandbox).

---

## 3. Подозрения на ошибки в коде

### ⚠️ Подозрение на ошибку №1: Пропуск `case 'apiErrorRetry'` в функции `getEventDedupKey`
- **Локация**: `src/store/agentEventReducer.ts:51-78`.
- **Суть проблемы**:
  ```typescript
  export function getEventDedupKey(event: AgentEvent): string {
    switch (event.type) {
      case 'tokenUsage':
        return `event:tokenUsage:${event.sessionId}:${event.sequenceId}`;
      case 'toolInvoked':
      case 'toolOutput':
      case 'stepCompleted':
        return `event:${event.type}:${event.sessionId}:${event.sequenceId}`;
      // case 'apiErrorRetry' отсутствует!
      default:
        return `event:${(event as any).type}:${event.sequenceId}`;
    }
  }
  ```
  Для события `apiErrorRetry` ключ попадает в `default:` и формируется в виде `event:apiErrorRetry:${event.sequenceId}` без включения `sessionId`.
- **Последствия**: Если две параллельные сессии агентов одновременно генерируют событие `apiErrorRetry` с одинаковым порядковым номером `sequenceId` (например, `sequenceId: 1` при первом сбое обращения к модели), то событие второй сессии будет ошибочно отброшено дедупликатором `dedupKeys.has(key)` в `agentEventReducer`. В результате одна из сессий не отобразит в UI карточку попытки восстановления.
- **Как должно быть по замыслу**: Включить `case 'apiErrorRetry'` в общий блок с `toolInvoked`, `toolOutput`, `stepCompleted` с возвратом ключа вида:
  `event:apiErrorRetry:${event.sessionId}:${event.sequenceId}`.

---

### ⚠️ Подозрение на ошибку №2: Затирание накопленной телеметрии в `case 'sessionDiscovered'`
- **Локация**: `src/store/agentEventReducer.ts:98-106`.
- **Суть проблемы**:
  ```typescript
  case 'sessionDiscovered': {
    const session = event.payload?.session;
    if (!session || !session.sessionId) return state;
    const nextSessions = { ...state.sessions };
    nextSessions[session.sessionId] = session; // Полное перезаписывание!
    ...
  }
  ```
- **Последствия**: Если сессия уже существовала в `state.sessions` и накопила динамические данные (актуальный счётчик токенов `tokens`, время последнего обновления `updatedAtMs`, рассчитанные стоимости или контекст), а бэкенд повторно присылает событие `sessionDiscovered` (например, при повторном сканировании директорий или смене статуса), то объект `session` полностью затирает существующую запись `nextSessions[session.sessionId]`. Вся накопленная локальная телеметрия сбрасывается к начальному состоянию DTO обнаружения.
- **Как должно быть по замыслу**: Выполнять неразрушающее слияние:
  ```typescript
  const existing = state.sessions[session.sessionId];
  nextSessions[session.sessionId] = existing ? { ...existing, ...session } : session;
  ```

---

### ⚠️ Подозрение на ошибку №3: Коллизия идентификаторов ловушек детекции обмана при пакетной доставке
- **Локация**: `src/store/useDeceptionStore.ts:251`.
- **Суть проблемы**:
  ```typescript
  unlisten = await subscribeToDeceptionTrap((trap) => {
    get().ingestIncident({
      id: `trap-${trap.timestampMs}`,
      sessionId: trap.sessionId || get().activeSessionId || 'global',
      ...
    });
  });
  ```
- **Последствия**: Идентификатор инцидента формируется исключительно из миллисекундного таймстемпа: ``trap-${trap.timestampMs}``. В `ingestIncident` выполняется строгая дедупликация:
  `if (state.incidents.some((item) => item.id === incident.id)) return state;`
  Если бэкенд в рамках одного пакета WAL или пакетного срабатывания правил регистрирует две разные ловушки в одну и ту же миллисекунду (что типично для автоматизированных проверок), вторая ловушка будет иметь одинаковый `id` и будет безвозвратно отброшена хранилищем.
- **Как должно быть по замыслу**: Включать в ID уникальный суффикс, счётчик или имя ловушки:
  ``id: `trap-${trap.timestampMs}-${trap.trapType || Math.random().toString(36).slice(2, 7)}` ``.

---

## 4. Нерешённые вопросы и связи с другими частями

1. **Единый источник истины для контракта видов шагов (`stepKinds`)**:
   - В репозитории одновременно существуют `src/contracts/stepKinds.json` и `src/domain/stepKind.ts`.
   - Тест `src/store/stepKindContract.test.ts` проверяет, что JSON содержит ровно 10 допустимых строковых идентификаторов (`bash_execution`, `file_read`, `file_edit`, `search`, `subagent_spawn`, `orchestration`, `browser_action`, `plan_step`, `error_retry`, `unknown`).
   - *Рекомендация*: Зафиксировать `stepKinds.json` как канонический кроссплатформенный контракт, генерируя TypeScript-типы автоматически либо обеспечивая их валидацию в CI гейтом `npm test`.

2. **Двухуровневая дедупликация между React-хуками (Part 11) и Zustand-редюсером (Part 10)**:
   - В `useLiveOpenCodeSync.ts` (Part 11) поддерживается `maxSeqRef` для фильтрации уже обработанных sequenceId.
   - В `useAgentStore` и `agentEventReducer` (Part 10) поддерживается `dedupKeys: Set<string>` с лимитом 10 000 записей.
   - *Вопрос интеграции*: При длительных сессиях агента (> 10 000 событий) вытеснение старых ключей из `dedupKeys` в сочетании с переподключением или pull-реконсиляцией может приводить к повторному применению событий, если `maxSeqRef` в хуке сбросится при смене сессии. Редюсер должен сохранять `maxSequenceIdPerSession` на уровне сессии в `state.sessions[id]`.

3. **Синхронизация состояния открепления окон (`detachedAgents`)**:
   - `useAgentStore.ts` хранит `detachedAgents: new Set<string>()` исключительно в памяти процесса React.
   - При открытии отдельного Webview-окна для агента (`useDetachedWindow.ts` в Part 11) состояние синхронизируется через `BroadcastChannel`. Однако при перезапуске приложения или обновлении страницы (F5) набор `detachedAgents` очищается.
   - *Рекомендация*: Рассмотреть сохранение `detachedAgents` в сессионном хранилище или опрос состояния окон через Tauri Webview API при монтировании.

4. **Статус слоя L2 Sandbox детекции обмана**:
   - В текущей архитектуре бэкенд IPC возвращает `{ status: 'not_implemented' }` для слоя L2 Sandbox.
   - Во фронтенде Part 10 хранилище `useDeceptionStore` содержит полную логику регистрации ловушек L2.
   - Контракт полностью согласован: фронтенд готов к приёму событий из Tauri без необходимости доработок кода хранилища, когда бэкенд L2 выйдет из статуса заглушки.
