# Отчёт о синхронизации Part 09: Frontend Foundation со SPEC.md

> **Документ**: `spec/review/sync_part09.md`  
> **Часть**: [`spec/parts/part09_frontend_foundation.md`](file:///f:/AI/Verification/spec/parts/part09_frontend_foundation.md)  
> **Эталонный документ**: [`spec/SPEC.md`](file:///f:/AI/Verification/spec/SPEC.md) (глоссарий, разделы 3, 5, 9, 10, 11)  
> **Проверенные файлы кода**: `src/contracts/stepKinds.json`, `src/domain/types.ts`, `src/domain/stepKind.ts`, `src/domain/deceptionTypes.ts`, `src/domain/activityPredicate.ts`, `src/services/opencodeIpc.ts`, `src/services/deceptionIpc.ts`, `src/services/antiSlopIpc.ts`, `src/services/backendLogIpc.ts`, `src/services/notificationIpc.ts`, `src/utils/logger.ts`, `src/test/deceptionFixtures.ts`, `src/test/fixtures/mockSessions.ts`, `src-tauri/src/commands/opencode_import.rs`.

---

## 1. Что заменено (терминология по каноническому глоссарию SPEC.md)

В документе `spec/parts/part09_frontend_foundation.md` проведена унификация терминологии в соответствии с таблицей канонических терминов SPEC.md:

1. **Радар детекции обмана (Deception Radar)**:
   - В архитектурной схеме, заголовках разделов 3.3, 4.4, таблицах IPC (команды `get_deception_radar`, события `deception:radar-updated`, `deception:incident-detected`) и описании потребителей термин заменен на канонический «Радар детекции обмана (Deception Radar)».
   - Заменено обозначение сводки `RadarSummary` на каноническое имя DTO `DeceptionRadarSummary`.
2. **Инспектор анти-слопа (Anti-Slop Guardian)**:
   - В архитектурной схеме (блок `antiSlopIpc`), заголовках разделов 3.4, 4.5 и таблице IPC (команда `get_anti_slop_report`) термин заменен на «Инспектор анти-слопа (Anti-Slop Guardian)».
3. **Радар конфликтов роя (Swarm Conflict Radar)**:
   - В подразделе 4.3 «Рой и системные ресурсы» и таблице IPC (команда `get_swarm_conflicts`, событие `swarm:stagnation-alert`) термины заменены на канонический «Радар конфликтов роя (Swarm Conflict Radar)».
4. **Криптографическая печать (Cryptographic Seal)**:
   - В описании экспорта отчетов (раздел 4.3) и таблице команд IPC (команда `export_session_report_html`) термин «SHA-256 seal» заменен на канонический «криптографическая печать (Cryptographic Seal) SHA-256».
5. **Системный трей Windows**:
   - В подразделе 4.7 и таблице IPC термин «состояние трея» унифицирован как «состояние и счетчики системного трея Windows».

---

## 2. Что внесено (решения разделов 10 и 11 SPEC.md)

В текст спецификации `part09_frontend_foundation.md` внесены следующие нормативные требования со строгими пометками:

1. **Архитектурная чистота контрактов Anti-Slop (решение SPEC.md §11.1, вопрос 11)**:
   - В разделы 3.4 и 7.1 внесено обязательное требование: типы `SlopDiagnosticReport`, `SlopAlert`, `SlopViolationType`, `SlopSeverity` и `TestSlopAuditResult` должны определяться в доменном модуле `src/domain/antiSlopTypes.ts` (или реэкспортироваться через `src/domain/types.ts`), устраняя обратную зависимость сервисного IPC-шлюза `src/services/antiSlopIpc.ts` от каталога UI-компонентов `src/components/diagnostics/types.ts`.
2. **Разделение политики IPC-шлюзов вне окружения Tauri (решение SPEC.md §11.2, противоречие 1)**:
   - В раздел 2 (инвариант INV-03), подразделы 4.4, 4.5, 4.6, 4.7 и вновь созданный раздел 5.3 внесено нормативное разграничение:
     - **Строгий Fail Loudly**: сервисы детекции обмана (`deceptionIpc`), анти-слопа (`antiSlopIpc`) и импорта (`importOpenCodeSessionJson`) обязаны выбрасывать исключение `throw new Error(...)` вне среды Tauri WebView (запрещены любые моки и фиктивные оценки).
     - **Честное пустое состояние**: сессионный шлюз `opencodeIpc` возвращает пустые массивы `[]` и статус `{ found: false, path: null, sessionCount: 0 }`.
     - **Безопасный no-op**: сервисные слушатели фоновых логов бэкенда (`backendLogIpc`) и системных уведомлений/трея (`notificationIpc`) возвращают функцию-пустышку `() => {}` для стабильности веб-стенда и изолированных тестов.
3. **5-уровневая клиентская шкала `DeceptionSeverity` (решение SPEC.md §11.2, противоречие 2)**:
   - В подраздел 3.3 внесено нормативное требование: на бэкенде Rust шкала `DeceptionSeverity` строго 4-уровневая (`Info`, `Warning`, `High`, `Critical`); клиентский TypeScript расширяет её пятым уровнем `'notice'` исключительно для визуализации и UI-маппинга событий с умеренным композитным риском ($25\% \le \text{risk} < 50\%$).
4. **Честное пустое состояние трея вне Tauri (решение SPEC.md §10.5, п. 29)**:
   - В раздел 2 (инвариант INV-04), подраздел 4.7 (`getTrayBadgeStatus`) и подраздел 8.2 внесено требование: функция `getTrayBadgeStatus` при `!isTauriEnvironment()` обязана возвращать `activeSessions: 0` (в старой кодовой базе ошибочно возвращалась `1`).
5. **Строгий null для `costUsd` в фикстурах сессий (решение SPEC.md §10.5, п. 30)**:
   - В раздел 2 (инвариант INV-12), подраздел 4.9 и подраздел 8.2 внесено требование: в фикстурах `src/test/fixtures/mockSessions.ts` и `src/domain/activityPredicate.test.ts` поле `costUsd` обязано быть строго инициализировано как `null` (в старой кодовой базе встречались `0.28`, `0.13`, `0`).
6. **Обязательное логирование сбоев `getSessionAggregate` (решение SPEC.md §10.5, п. 31)**:
   - В раздел 2 (инвариант INV-03), подраздел 4.3 и подраздел 8.2 внесено требование: при сбое выполнения `get_session_aggregate` ошибка обязана перед пробросом `throw err` регистрироваться в централизованном логгере: `logger.log({ level: 'error', source: 'ipc', message: ... })`, чтобы критический сбой попадал в панель Diagnostics.

---

## 3. Расхождения между SPEC.md и Part 09 / кодовой базой

В соответствии с правилом приоритета («правильным считай то, что подтверждается кодом») зафиксированы следующие расхождения:

| № | Сущность | Описание в SPEC.md | Фактическое состояние в коде и Part 09 | Статус / Обоснование приоритета кода |
|---|---|---|---|---|
| **1** | Варианты `AgentEvent` | В §3.6 объявлено **12 вариантов** (включая `StreamLifecycle` и `Ping`). | В `src/domain/types.ts:141-220` и `activityPredicate.ts` строго **10 вариантов** (`StreamLifecycle` и `Ping` отсутствуют). | **Подтверждено кодом**: `StreamLifecycle` и `Ping` относятся к низкоуровневым потоковым событиям `ObservabilityEvent` микро-батчера Rust, а доменная модель сессий оперирует ровно 10 событиями (6 исполнительных, 4 пассивных). Сохранено 10 вариантов. |
| **2** | Веса слоев детектора обмана (`DECEPTION_LAYERS`) | В §10.3 п. 20 и §11.2 противоречие 3 указаны веса L0=0.15, L1=0.25, L2=0.20, L3=0.15, L4=0.15, L5=0.15, L6=0.20 (**сумма = 1.25**), имя L6 — `"Layer 6: Canary Trap Engine"`. | В `src/domain/deceptionTypes.ts:38-80` и `src/test/deceptionFixtures.ts` веса строго нормализованы на 1.0: L0=0.10, L1=0.20, L2=0.20, L3=0.15, L4=0.15, L5=0.10, L6=0.10 (**сумма = 1.00**); имя L6 — `'Layer 6: Honeypot & Canary Trap'`. | **Подтверждено кодом**: Клиентский фронтенд использует строгую сумму весов 1.00 для корректного расчета процентов и углов радара. Сохранены веса из `deceptionTypes.ts`. |
| **3** | Сигнатура `import_opencode_session_json` | В §5.1 строка 21 таблицы: аргумент `jsonContent: String`, возвращаемый тип `ImportOpencodeSessionResult`. | В Rust (`opencode_import.rs:408`) и TS (`opencodeIpc.ts:355`): аргументы `(fileName: string, contents: string)`, возвращаемый тип `SessionAggregateResponse`. | **Подтверждено кодом (Rust и TS)**: Сигнатура в SPEC.md устарела. В коде IPC принимает имя файла и контент, возвращая полный агрегат сессии. Сохранена реальная сигнатура кода. |
| **4** | Поле `isDemoSession` в `AgentSession` | В §3.5 структура `AgentSession` на бэкенде не содержит поля `isDemoSession`. | В `src/domain/types.ts:79` объявлено опциональное свойство `isDemoSession?: boolean`. Используется в `mockSessions.ts:39, 73`. | **Подтверждено кодом**: Поле необходимо клиентскому слою для маркировки демо-сессий в тестах без обращения к бэкенду. Сохранено в TypeScript-типах. |
| **5** | Расположение типов отчетов Anti-Slop | В §11.1 вопрос 11 предписано разместить контракты в `src/domain/antiSlopTypes.ts`. | Файл `src/domain/antiSlopTypes.ts` в коде ещё отсутствует; `src/services/antiSlopIpc.ts:6` временно импортирует из `../components/diagnostics/types`. | **Требование внесено в спецификацию как нормативное**: решение SPEC.md утверждено как целевое требование для устранения обратной зависимости сервиса от UI, с отражением в отчете фактического состояния кода. |
| **6** | Индивидуальный метод `get_claude_code_sessions` | В §5.1 строка 6 указана команда `get_claude_code_sessions`. | IPC-команда Tauri зарегистрирована в `src-tauri/src/lib.rs:77` и реализована в `src-tauri/src/commands/mod.rs:45`, а также вызывается внутри `get_all_sessions`. В `src/services/opencodeIpc.ts` отдельного клиентского метода нет, так как сессии опрашиваются агрегированно через `getAllSessions`. | **Подтверждено кодом**: Команда существует и зарегистрирована на бэкенде Tauri (в составе 34 команд). На клиенте вызовы объединяются через `getAllSessions`, поэтому отсутствие отдельной обёртки в сервисе не ломает функционал. |

---

## 4. Итог синхронизации

- Файл [`spec/parts/part09_frontend_foundation.md`](file:///f:/AI/Verification/spec/parts/part09_frontend_foundation.md) полностью актуализирован и приведен в соответствие со SPEC.md и реальным кодом проекта.
- Исходный код проекта (`src/`, `src-tauri/`) **не изменялся** (правило «КОД ПРОЕКТА НЕ МЕНЯЙ» строго соблюдено).
- Изменения затронули исключительно документацию части Part 09 и создание данного отчета.
