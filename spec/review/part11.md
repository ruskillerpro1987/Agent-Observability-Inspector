# Ревью и аудит спецификации Part 11: Frontend Reactive Hooks

> **Проверенная спецификация**: `spec/parts/part11_frontend_hooks.md`  
> **Часть**: Part 11 — Frontend Reactive Hooks: Live Sync, Telemetry, Autoscroll & Windowing  
> **Файлы реализации и тестов**: 16 файлов в `src/hooks/` (7 модулей реализации, 9 тестовых сьютов Vitest).

---

## 1. Сводка находок по категориям (Пункты 1–6)

| № | Категория | Число находок | Краткое описание |
|---|---|:---:|---|
| 1 | **Пропуски** | **7** | Недостающие типы нарушений в `SlopViolationType`, пропущенное поле `offendingSnippet` в `SlopAlert`, опущенное поле `recommendation` в `DEFAULT_SLOP_REPORT`, отсутствие указания на то, что `useAppTelemetrySnapshot.ts` является модулем с чистой функцией, а не React-хуком, захардкоженный `sequenceId: 1` в снимке, отправка двух сообщений в `BroadcastChannel` при `redock()`, генерация `sessionDiscovered` для списка агентов. |
| 2 | **Выдумки** | **2** | Несуществующее свойство `delta.sequenceIds` в цикле обновления `maxSeqRef`, некорректное указание дефолтного значения `activeSessions: 1` в начальном состоянии хука `useNotificationSupervisor` (в коде `0`). |
| 3 | **Неточности** | **3** | Опечатка регистра в названии инварианта `CHUNk-01` (`CHUNK-01`), неточный тип возврата для IPC-команды `get_all_sessions` в таблице вызовов, неточное название подраздела 4.7 как хука. |
| 4 | **Расплывчатость** | **2** | Недостаточная детализация условий фильтрации событий при pull-реконсиляции, нераскрытое поведение `togglePip()` при отсутствии нативного окна Tauri в веб/тест окружении. |
| 5 | **Заглушки** | **4** | Статический отчет `DEFAULT_SLOP_REPORT`, захардкоженный `sequenceId: 1` в `createContextSnapshot`, fallback на JS Heap / `'N/A'` в `useMemoryTelemetry`, mock-открепление в `useDetachedWindow` вне Tauri. |
| 6 | **Подозрения на ошибки в коде** | **4** | Критическое зацикливание счётчика тиков `pollCountRef.current` в `useLiveOpenCodeSync.ts`, неиспользуемая опция `autoScrollOnMount` в `useStickyAutoscroll.ts`, мёртвые селекторы `ingestBatch`/`flushPendingEvents` в `useLiveOpenCodeSync.ts`, гонка поколений при инициализации `targetSessionId`. |

---

## 2. Список исправлений в спецификации (Что было → Что стало)

1. **Шапка документа и статус**:
   - *Было*: Утверждение о статусе: `Статус подсистемы: Реализовано и верифицировано (16 файлов...)`.
   - *Стало*: Нейтральное описание состава подсистемы (`Состав подсистемы: 16 файлов...`) без утверждений о статусе реализации старого кода.
2. **Инвариант CHUNK-01**:
   - *Было*: Опечатка в идентификаторе `CHUNk-01`.
   - *Стало*: Исправлено на канонический `CHUNK-01`.
3. **Типы анти-слоп диагностики (`SlopViolationType`, `SlopAlert`)**:
   - *Было*: `kind: 'tautological_assertion' | 'stagnation_loop' | 'perimeter_breach'`, отсутствовало поле `offendingSnippet`.
   - *Стало*: Полный союз из 5 вариантов: `'tautological_assertion' | 'zero_assertion' | 'stagnation_loop' | 'perimeter_breach' | 'repetition'`, добавлено поле `offendingSnippet?: string`.
4. **Статус модуля `src/hooks/useAppTelemetrySnapshot.ts`**:
   - *Было*: Описан как React-хук `useAppTelemetrySnapshot`.
   - *Стало*: Явно указано, что файл не экспортирует React-хук, а содержит чистую функцию `createContextSnapshot(selectedAgent, steps)` и статическую константу `DEFAULT_SLOP_REPORT`. Типы импортируются из `src/components/telemetry` и `src/components/diagnostics`.
5. **Обновление `maxSeqRef` в `pollSessionEvents`**:
   - *Было*: `maxSeqRef.current = Math.max(maxSeqRef.current, ...delta.sequenceIds)`.
   - *Стало*: Циклическая итерация по событиям `delta` с извлечением `payload.sequenceId` и монотонным сравнением `if (seq > maxSeqRef.current) maxSeqRef.current = seq`.
6. **Начальный статус трея в `useNotificationSupervisor`**:
   - *Было*: Указано, что начальное состояние инициализируется с `activeSessions: 1`.
   - *Стало*: Уточнено, что начальное состояние хука строго `activeSessions: 0`. Значение `1` возвращается сервисом `getTrayBadgeStatus` при вызове вне Tauri, а при ошибке IPC — `0`.
7. **Сигналы переприкрепления в `useDetachedWindow.redock`**:
   - *Было*: Указана отправка одного сигнала `REDOCK`.
   - *Стало*: Отражена отправка обоих сигналов в BroadcastChannel: `{ type: 'REDOCK', agentId }` и `{ type: 'agent:redock', agentId }`.
8. **Поведение `togglePip` в веб/тест окружении**:
   - *Было*: Описано только поведение при наличии объекта окна `WebviewWindow`.
   - *Стало*: Добавлен fallback: если окно не найдено или произошла ошибка, хук инвертирует локальное состояние `setIsPip((prev) => !prev)`.
9. **Константа `DEFAULT_SLOP_REPORT`**:
   - *Было*: Опущены поля `id` и `recommendation` в объекте алерта.
   - *Стало*: Полная структура: `id: 'alert-1'`, `title: 'Clean Workspace Perimeter'`, `recommendation: 'Maintain strict TDD invariants and process isolation.'`.
10. **Поле `sequenceId` в `createContextSnapshot`**:
    - *Было*: Не было указано происхождение `sequenceId: 1`.
    - *Стало*: Задокументировано как статическое значение-заглушка `(в коде заглушка)` для UI-снимков.
11. **Таблица IPC вызовов (`get_all_sessions`)**:
    - *Было*: Возвращаемый тип указан как `{ sessions: AgentSession[], adapterErrors: string[] }`.
    - *Стало*: Уточнено, что клиентская функция-обёртка `getAllSessions()` возвращает `AgentSession[]`, логируя ошибки адаптеров внутри сервиса.

---

## 3. Выявленные подозрения на ошибки в коде

### ⚠️ Ошибка 1 (КРИТИЧЕСКАЯ): Взаимное затирание счётчика тиков `pollCountRef.current` в `useLiveOpenCodeSync.ts`
- **Локация**: `src/hooks/useLiveOpenCodeSync.ts:313, 354`.
- **Суть проблемы**: Переменная `pollCountRef.current` мутируется дважды за один проход интервала (750 мс):
  ```typescript
  // Строка 313:
  pollCountRef.current = (pollCountRef.current + 1) % 4;
  if (pollCountRef.current === 0) { /* pull-reconciliation */ }
  ...
  // Строка 354:
  pollCountRef.current = (pollCountRef.current + 1) % 5;
  if (pollCountRef.current === 0) { /* getHostProcessesStatus */ }
  ```
- **Последствия**: Математическая траектория счётчика зацикливается между значениями 2 и 4 (`(0+1)%4=1 -> (1+1)%5=2; (2+1)%4=3 -> (3+1)%5=4; (4+1)%4=1 -> (1+1)%5=2`). Счётчик **никогда не становится равным 0** после начального тика! В результате навсегда прекращаются вызовы как pull-реконсиляции сессии (каждые ~3с), так и опроса процессов хоста (каждые ~3.75с).
- **Как должно быть по замыслу**: Использовать два независимых счётчика (`reconciliationCountRef` и `hostProcessesCountRef`) либо один монотонный тикер `pollTickCountRef.current++` с независимыми условиями `tick % 4 === 0` и `tick % 5 === 0`.

### ⚠️ Ошибка 2: Неиспользуемая опция `autoScrollOnMount` в `useStickyAutoscroll.ts`
- **Локация**: `src/hooks/useStickyAutoscroll.ts:8, 28`.
- **Суть проблемы**: Опция `autoScrollOnMount?: boolean` объявлена в интерфейсе `UseStickyAutoscrollOptions`, но нигде не деструктурируется и не используется в коде хука (в строке 28 извлекается только `const { threshold = 40 } = options;`).
- **Как должно быть по замыслу**: При наличии флага `autoScrollOnMount === true` хук обязан выполнять `scrollToBottom(false, true)` при первом монтировании контейнера.

### ⚠️ Ошибка 3: Мёртвые селекторы Zustand `ingestBatch` и `flushPendingEvents` в `useLiveOpenCodeSync.ts`
- **Локация**: `src/hooks/useLiveOpenCodeSync.ts:86, 88, 398`.
- **Суть проблемы**: Хук извлекает из хранилища `ingestBatch` и `flushPendingEvents` и помещает их в массив зависимостей `useEffect`, но ни разу не вызывает их (вместо этого везде синхронно вызывается `ingestBatchSync`).
- **Как должно быть по замыслу**: Удалить неиспользуемые переменные из зависимостей и селекторов, чтобы не провоцировать лишние переподписки эффекта.

### ⚠️ Ошибка 4: Конкурентная гонка инициализации при передаче `targetSessionId`
- **Локация**: `src/hooks/useLiveOpenCodeSync.ts:227-234`.
- **Суть проблемы**: В эффекте монтирования при наличии `targetSessionId` одновременно запускаются `loadSessionDetails(targetSessionId)` и `refreshSessions()`. Поскольку `refreshSessions()` также асинхронно вызывает `loadSessionDetails(nextId)`, происходит инкремент `loadGenerationRef.current`, из-за чего первый вызов отменяется вторым.
- **Как должно быть по замыслу**: Выполнять загрузку последовательно, либо подавлять вызов `loadSessionDetails` внутри `refreshSessions` при целевом режиме.

---

## 4. Нерешённые вопросы и связи с другими частями

- **Связи проверены и согласованы**:
  - `Part 01` (Backend Core): доменные типы `AgentEvent`, `AgentSession`, `StepCard`, `TokenUsage`.
  - `Part 07 / Part 16` (Anti-Slop): `SlopDiagnosticReport`, `SlopAlert`, `SlopViolationType`.
  - `Part 09` (IPC Bridges): сервисы `opencodeIpc`, `notificationIpc`, предикат `isExecutionActivity`.
  - `Part 10` (Zustand State): хранилище `useAgentStore` и методы мутации.
  - `Part 14` (Telemetry): математические утилиты `calculateProjectedSafeSeconds`, `classifyContextZone`.
  - `Parts 12, 13, 17` (UI Consumers): приём хуков компонентами `SessionSelector`, `VirtualTerminal`, `CotStreamView`, `AgentTile`, `AppHeader`, `App`, `DetachedApp`.
- **Нерешённых вопросов по связям нет**: все контракты DTO, IPC вызовы и механизмы межоконной синхронизации BroadcastChannel полностью детерминированы.
