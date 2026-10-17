# Отчёт о проверке спецификации Part 09: Frontend Foundation

## 1. Сводка находок по категориям (пункты 1–6)

| № | Категория проверки | Число находок | Краткое описание |
|---|---|:---:|---|
| 1 | **Пропуски** | **14** | Пропущены 7 интерфейсов сигналов слоев L0–L6, `DeceptionAssessment`, детали `ConfidenceBreakdown`, `LayerMetadata`, `LayerHealthScore`, `DeceptionIpcEvent`, `ExportReportResult`, подробные DTO-структуры роя, памяти, статусов БД, IPC-команды Antigravity в таблице, интерфейсы `TestSlopAuditResult`, `SlopDiagnosticReport`, DTO уведомлений, методы и типы логгера. |
| 2 | **Выдумки** | **3** | Утверждение о возврате no-op `() => {}` всеми слушателями вне Tauri (в `deceptionIpc` бросаются исключения); неточный порог анти-флуда; формулировка о статусе реализации старого кода. |
| 3 | **Неточности** | **5** | Поведение слушателей детекции обмана при отсутствии Tauri; сигнатура и логирование в `subscribeToCriticalHazard`; поведение при сбоях в `getAllSessions` и `getSessionAggregate`; fallback `getTrayBadgeStatus`. |
| 4 | **Расплывчатость** | **4** | Не были детально расписаны алгоритм и формулы нормализации радара `normalizeRadarSummary`, двухфазный алгоритм схлопывания анти-флуда в логгере, предикаты фильтрации вкладок в `clearTab`, строгие типы DTO. |
| 5 | **Заглушки** | **3** | Мок-шаблоны отчетов с фейковым SHA-256 seal в `opencodeIpc`; статус `{ status: 'not_implemented' }` для слоя L2 Sandbox; заглушка `activeSessions: 1` в `getTrayBadgeStatus`. |
| 6 | **Подозрения на ошибки в коде** | **3** | Возврат `activeSessions: 1` вместо `0` в `getTrayBadgeStatus`; использование ненулевых чисел `costUsd` в тестах/фикстурах вместо `null` (INV-12); пропуск логирования в `logger.log` в `getSessionAggregate`. |

---

## 2. Список исправлений (что было → что стало)

1. **Заголовок и статус спецификации (п. 7)**:
   - *Было*: «Статус подсистемы: Реализовано и верифицировано (18 файлов, 2 380 LOC TypeScript/JSON...)».
   - *Стало*: статус старого кода удален, зафиксировано назначение документа как эталонного руководства для реализации части с нуля.
2. **Контракты моделей обмана L0–L6 (п. 1)**:
   - *Было*: упоминались только общие типы `DeceptionRadarSummary` и `DeceptionIncident`.
   - *Стало*: добавлены полные определения интерфейсов `Layer0LexicalSignal`, `Layer1AstSignal`, `Layer2SandboxSignal`, `Layer3StatisticalSignal`, `Layer4CotSemanticResult`, `Layer5BlindDiffResult`, `Layer6CanarySignal`, `DeceptionAssessment`, `ConfidenceBreakdown`, `LayerMetadata`, `LayerHealthScore`, `DeceptionIpcEvent`.
3. **DTO и функции сервиса `opencodeIpc` (п. 1, 3)**:
   - *Было*: пропущен интерфейс `ExportReportResult`, не расписаны поля `SwarmConflictDto`, `FileBlastRadiusDto`, `BlastRadiusMatrixDto`, `ProcessMemoryDto`, `OpenCodeDbStatus`, `AntigravityDbStatus`, `HostProcessesStatus`, `SessionAggregateResponse`. В таблице IPC отсутствовали `get_antigravity_session_aggregate`, `poll_antigravity_session_events`, `load_session_events`.
   - *Стало*: добавлены все DTO с точными типами полей, внесены недостающие команды в таблицу 5.1, уточнена обработка ошибок и логирование в `logger.log`.
4. **Поведение слушателей детекции обмана при отсутствии Tauri (п. 2, 3)**:
   - *Было*: указано, что при отсутствии Tauri слушатели событий возвращают `() => {}`.
   - *Стало*: исправлено на строгое выбрасывание исключений `throw new Error('Tauri environment is unavailable: ...')` для `subscribeToDeceptionRadar`, `subscribeToDeceptionIncidents`, `subscribeToDeceptionTrap`, `subscribeToCriticalHazard` (в строгом соответствии с Fail Loudly и тестами `deceptionIpc.test.ts`).
5. **Нормализация радара `normalizeRadarSummary` (п. 4)**:
   - *Было*: общее описание шагов без математических формул и правил деления.
   - *Стало*: детально описан алгоритм: деление `riskScore` и `compositeRiskScore` на 100 при значениях `> 1.0`, вычисление `(100 - score) / 100`, пороги определения `HazardLevel` (0.85, 0.70, 0.50, 0.25), подсчет запущенных слоев и статус по умолчанию.
6. **Контракты Anti-Slop (п. 1)**:
   - *Было*: отсутствовал контракт `TestSlopAuditResult` и структуры отчетов `SlopDiagnosticReport`, `SlopAlert`.
   - *Стало*: добавлены точные интерфейсы `TestSlopAuditResult` (с допустимыми строковыми литералами `violation_kind`), `SlopDiagnosticReport`, `SlopAlert`, `SlopSeverity`, `SlopViolationType`.
7. **Архитектура `DiagnosticLogger` (п. 1, 4)**:
   - *Было*: отсутствовали методы `getCountersSnapshot`, `getSnapshot`, `subscribe`, утилита `formatTimestamp`, генератор `generateId`, типы `LogLevel`, `LogSource`, `DiagnosticCounters`. Не был описан точный предикат для вкладки `'output'`.
   - *Стало*: приведены полные типы, константы (`MAX_BUFFER_SIZE = 250`, `FLOOD_WINDOW_MS = 2000`, `FLOOD_THRESHOLD = 5`), пошаговый алгоритм иммутабельного FIFO-вытеснения, двухфазное схлопывание анти-флуда и поведение очистки вкладок.
8. **Пометка заглушек (п. 5)**:
   - *Было*: заглушки экспорта отчетов и слоя L2 не были явно помечены как заглушки.
   - *Стало*: явно указано «(в коде заглушка)» для серверного экспорта вне Tauri, слоя L2 Sandbox и фиктивного статуса трея вне Tauri.

---

## 3. Подозрения на ошибки в коде

1. ⚠️ **Подозрение на ошибку №1**: в `src/services/notificationIpc.ts` (`getTrayBadgeStatus`):
   - *Код*: при `!isTauriEnvironment()` возвращается `{ status: 'idle', activeSessions: 1, alertCount: 0, maxVelocity: 0, silenced: false }`.
   - *Проблема*: возвращение `activeSessions: 1` нарушает архитектурный инвариант **INV-04** (Honest Empty State & Mock Eradication: при отсутствии активных баз данных UI должен показывать 0 сессий). При реальной ошибке IPC в `catch` функция честно возвращает `activeSessions: 0`.
   - *Как должно быть по замыслу*: возвращать `{ status: 'idle', activeSessions: 0, alertCount: 0, maxVelocity: 0, silenced: false }`.

2. ⚠️ **Подозрение на ошибку №2**: в `src/domain/activityPredicate.test.ts` (строка 22) и `src/test/fixtures/mockSessions.ts` (строки 33, 67):
   - *Код*: для сессий заданы числовые значения `costUsd: 0`, `costUsd: 0.28`, `costUsd: 0.13`.
   - *Проблема*: согласно инварианту **INV-12** (Model-Agnostic Telemetry) стоимость не рассчитывается по имени модели и в рантайме всегда равна `null`. Числовые значения остались от устаревшего формата.
   - *Как должно быть по замыслу*: поле `costUsd` в фикстурах и генераторах тестовых данных должно быть инициализировано как `null`.

3. ⚠️ **Подозрение на ошибку №3**: в `src/services/opencodeIpc.ts` (`getSessionAggregate`):
   - *Код*: в блоке `catch` ошибка пишется только в `console.error` и выбрасывается `throw err`.
   - *Проблема*: ошибка не отправляется в `logger.log({ level: 'error', source: 'ipc', ... })`, в отличие от других методов сервиса (`getAntigravitySessions`, `importOpenCodeSessionJson`). В результате сбой агрегата OpenCode не отображается в панели диагностики.
   - *Как должно быть по замыслу*: регистрировать ошибку в `logger.log` перед пробросом исключения.

---

## 4. Нерешённые вопросы и связи с другими частями

1. **Импорт типа `SlopDiagnosticReport`**:
   - `src/services/antiSlopIpc.ts` импортирует тип `SlopDiagnosticReport` из `../components/diagnostics/types` (слой UI, Part 14).
   - *Вопрос архитектуры*: для чистоты слоев доменные типы диагностических отчетов Anti-Slop целесообразно перенести в `src/domain/` (Part 09), чтобы базовые сервисы не зависели от каталога UI-компонентов.
2. **Различие контрактов подписки при отсутствии Tauri**:
   - В `deceptionIpc.ts` слушатели при `!isTauriEnvironment()` бросают исключение `throw new Error(...)`.
   - В `notificationIpc.ts` и `backendLogIpc.ts` слушатели при `!isTauriEnvironment()` возвращают функцию-пустышку `() => {}`.
   - *Статус*: это различие зафиксировано в спецификации и подтверждено существующими тестами, однако разработчикам следует учитывать разное поведение шлюзов при работе вне Tauri WebView.
