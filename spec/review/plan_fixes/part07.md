# Анализ расхождений плана реализации для Part 07 (Diagnostics & Notifications)

> **Цель документа**: Детальная фиксация всех искажений, пропусков, выдумок и самовольно утверждённых решений в существующем плане реализации (`implementation_plan.md`) применительно к подсистеме **Part 07: Diagnostics & Notifications**.  
> **Первичные нормативные источники**:
> 1. `spec/parts/part07_diagnostics_notifications.md` (Эталонная спецификация подсистемы)
> 2. `spec/SPEC.md` (§5.1, §5.2, §7.3, §7.4, §10.4, §11)
> 3. `spec/review/TARGETED_FIXES.md` (§3: контракт `audit_test_slop_adhoc`)
> 4. `spec/review/sync_part07.md` и `spec/review/SYNC.md` (Реестр подтверждённых решений и синхронизации)
> 5. Проверяемый план: `C:\Users\Admin\.gemini\antigravity\brain\125288ef-52b7-4b06-9f09-a63eb274a5bb\implementation_plan.md`

---

## 1. Сверка IPC-команд Tauri

Подсистема Part 07 согласно нормативной спецификации экспортирует ровно **8 IPC-команд Tauri**:
1. `get_anti_slop_report`
2. `audit_test_slop_adhoc`
3. `get_swarm_conflicts`
4. `get_blast_radius_matrix`
5. `get_tray_badge_status`
6. `acknowledge_stagnation_alert`
7. `silence_notifications`
8. `simulate_stagnation_alert`

### 1.1. Команды, потерянные планом (Lost Commands)

В общем реестре из 34 IPC-команд плана реализации (`implementation_plan.md`, §6.2, строки 423–459) **полностью потеряны 4 команды** Part 07, а 1 команда самовольно переименована:

| № | Потерянная команда | Где должна быть | Что сделал план | Последствия пропуска |
|---|---|---|---|---|
| 1 | `acknowledge_stagnation_alert(sessionId: String) -> Result<(), String>` | SPEC.md §5.1 № 30, Part 07 §5.3.2 | Полностью отсутствует в таблице 34 команд плана | Невозможно квитировать тревогу стагнации оператором ни из трея, ни из UI |
| 2 | `silence_notifications(durationSecs: u64) -> Result<(), String>` | SPEC.md §5.1 № 31, Part 07 §5.3.3 | Полностью отсутствует в таблице 34 команд плана | Ломается пункт контекстного меню трея «Silence Toasts (30 min)» и DND-режим |
| 3 | `simulate_stagnation_alert(sessionId: String, reason: String) -> Result<(), String>` | SPEC.md §5.1 № 32, Part 07 §5.3.4, SYNC.md §2 № 11 | Полностью отсутствует в таблице 34 команд плана | Невозможно протестировать нативные WinRT-тосты и трей в dev-режиме |
| 4 | `get_blast_radius_matrix() -> Result<BlastRadiusMatrix, String>` | SPEC.md §5.1 № 34, Part 07 §5.2.2 | Полностью отсутствует как самостоятельная команда | Ломается компонент `SwarmConflictRadar`, лишаясь матрицы затронутых файлов и флагов `RACE` |
| 5 | `get_tray_badge_status() -> Result<TrayStatusResponse, String>` | SPEC.md §5.1 № 29, Part 07 §5.3.1 | Заменена на выдуманное имя `get_tray_status` (строка 450) | Рассинхронизация с контрактом Tauri IPC и хуком `useNotificationSupervisor` |

---

### 1.2. Команды, выдуманные или искажённые планом (Fabricated & Distorted Commands)

#### 1. `get_diagnostics` — Полная выдумка несуществующей команды
- **Фрагмент плана**:
  - Раздел 2, строка 90:
    ```markdown
    | 5 | IPC get_diagnostics | SPEC.md заявлял get_diagnostics без аргументов, Part 08 требовал session_id: Option<String>. | Сигнатура утверждена с аргументом: get_diagnostics(session_id: Option<String>) -> Result<DiagnosticsReport, String>. |
    ```
  - Раздел 6.2, строка 451:
    ```markdown
    | 27 | get_diagnostics | Сводная системная диагностика и проблемы | Фаза 3 / Фаза 4 |
    ```
- **Источник**: `spec/SPEC.md` (§5.1), `spec/parts/part07_diagnostics_notifications.md` (§5), `spec/parts/part08_backend_app.md`.
- **Что неверно**: В архитектуре проекта и нормативных спецификациях нет команды `get_diagnostics`. Ни в перечне из 34 команд `SPEC.md` §5.1, ни в `part07_diagnostics_notifications.md`, ни в `part08_backend_app.md` такой команды не существует. План выдумал несуществующее противоречие, выдумал команду и самовольно объявил её «утверждённой», вытеснив из реестра реальные команды Part 07.
- **Замена**: Полностью удалить `get_diagnostics` из реестра 34 IPC-команд и каталога противоречий.
- **Статус решения пользователя**: Выдумка плана без согласования.

#### 2. `get_tray_status` — Искажение канонического имени команды
- **Фрагмент плана**:
  - Раздел 6.2, строка 450:
    ```markdown
    | 26 | get_tray_status | Состояние системного трея и бейджей | Фаза 3 / Фаза 4 |
    ```
- **Источник**: `spec/parts/part07_diagnostics_notifications.md` (§5.3.1), `spec/SPEC.md` (§5.1, строка 1026).
- **Что неверно**: Каноническое зарегистрированное имя команды на бэкенде Rust и клиенте фронтенда — `get_tray_badge_status`.
- **Замена**: Восстановить `get_tray_badge_status() -> Result<TrayStatusResponse, String>`.
- **Статус решения пользователя**: Утверждено в SPEC.md §5.1 и Part 07 §5.3.1.

---

### 1.3. Сверка аргументов и типов IPC-команд

#### 1. `audit_test_slop_adhoc`
- **Фрагмент плана**:
  - Раздел 2, строка 89:
    ```markdown
    | 4 | TestSlopAudit DTO | Рассинхронизация названий: TestSlopAudit (Rust) vs TestSlopAuditResult (TS). | Установлено номинальное соответствие: поля сериализуются 1:1 в JSON snake_case без промежуточных runtime-трансформаций. |
    ```
  - Раздел 6.2, строка 447: `audit_test_slop_adhoc | Ad-hoc проверка тестов на тавтологию (Anti-Slop)`.
- **Источник**: `spec/review/TARGETED_FIXES.md` (§3, строки 111–195), `spec/parts/part07_diagnostics_notifications.md` (§5.1.3), `spec/SPEC.md` (§5.1 № 28).
- **Что неверно**: В плане опущена строгая сигнатура бэкенда Rust и лимиты безопасности:
  1. Бэкенд Rust возвращает `Result<TestSlopAudit, String>`, а не сырой `TestSlopAudit` и не `TestSlopAuditResult`.
  2. На клиенте TypeScript контракт типизируется как `TestSlopAuditResult`. Различие чисто номинальное, JSON wire-формат передаёт поля `is_slop`, `violation_kind`, `details` 1:1 без runtime-трансформации.
  3. Входные аргументы: `file_path: String, code_diff: String, is_red_phase: Option<bool>`.
  4. Лимит payload: жесткий порог `MAX_AUDIT_DIFF_BYTES = 524288` (512 КБ), превышение которого вызывает немедленный `Err`.
- **Замена**: Зафиксировать полную сигнатуру Rust:
  ```rust
  pub fn audit_test_slop_adhoc(
      file_path: String,
      code_diff: String,
      is_red_phase: Option<bool>,
  ) -> Result<TestSlopAudit, String>
  ```
  и тип на клиенте TypeScript: `Promise<TestSlopAuditResult>`.
- **Статус решения пользователя**: Утверждено в TARGETED_FIXES.md §3 и Part 07 §5.1.3.

#### 2. `simulate_stagnation_alert`
- **Фрагмент плана**: Команда полностью потеряна в таблице 34 команд плана.
- **Источник**: `spec/parts/part07_diagnostics_notifications.md` (§5.3.4), `spec/review/SYNC.md` (§2, № 11), `spec/SPEC.md` (§5.1 № 32).
- **Что неверно**: План потерял команду. Кроме того, в ранних черновиках SPEC.md ошибочно указывался 1 аргумент, тогда как в реальном коде и нормативной спецификации команда принимает **строго 2 строковых аргумента**:
  ```rust
  pub fn simulate_stagnation_alert(session_id: String, reason: String) -> Result<(), String>
  ```
  В production-сборках (`#[cfg(not(debug_assertions))]`) команда возвращает `Err("simulate_stagnation_alert is disabled in production builds (DEV-ONLY)")`.
- **Замена**: Включить команду в реестр с сигнатурой `(sessionId: String, reason: String) -> Result<(), String>` и пометкой DEV-ONLY.
- **Статус решения пользователя**: Утверждено в SYNC.md §2 № 11 и Part 07 §5.3.4.

#### 3. `get_swarm_conflicts`
- **Фрагмент плана**:
  - Раздел 6.2, строка 449: `25 | get_swarm_conflicts | Матрица конфликтов роя агентов (blast radius) | Фаза 3 / Фаза 4`.
- **Источник**: `spec/parts/part07_diagnostics_notifications.md` (§5.2.1), `spec/review/SYNC.md` (§2, № 13), `spec/SPEC.md` (§5.1 № 33).
- **Что неверно**:
  1. Опущен входной параметр: команда принимает `window_ms: Option<u64>` (окно одновременности в мс; по умолчанию 30 000 мс для записи файлов, 5 000 мс для сборщиков; 0 или None = полный период).
  2. Описание в плане искажено: `get_swarm_conflicts` возвращает список конфликтов `Vec<SwarmConflict>`, а не матрицу радиуса поражения (матрицу возвращает отдельная команда `get_blast_radius_matrix`).
- **Замена**: Сигнатура `get_swarm_conflicts(window_ms: Option<u64>) -> Result<Vec<SwarmConflict>, String>`.
- **Статус решения пользователя**: Утверждено в SYNC.md §2 № 13 и Part 07 §5.2.1.

#### 4. `get_anti_slop_report`
- **Фрагмент плана**:
  - Раздел 6.2, строка 448: `24 | get_anti_slop_report | Сводный отчет Anti-Slop Guardian | Фаза 3 / Фаза 4`.
- **Источник**: `spec/parts/part07_diagnostics_notifications.md` (§5.1.1), `spec/SPEC.md` (§5.1 № 27).
- **Что неверно**: В плане опущен входной аргумент и инварианты отказоустойчивости:
  1. Сигнатура принимает `sessionId: Option<String>`.
  2. Поведение Fail Loudly (INV-SLOP-02): при передаче несуществующего `sessionId` возвращается строгий `Err("Failed to load events for session '...': session not found")` — возврат фиктивных 100% отчетов запрещен.
  3. При пустом `sessionId`: отчёт строится по первой активной сессии, а при отсутствии сессий — возвращается номинальный отчет (score: 100, пустые алерты).
  4. Защита от ложного Perimeter Breach (INV-SLOP-04): при поиске по `project_id` рабочая директория берется строго из `working_directory` найденной сессии (`s.working_directory`), предотвращая откат корня к папке процесса.
- **Замена**: `get_anti_slop_report(sessionId: Option<String>) -> Result<SlopDiagnosticReportDto, String>`.
- **Статус решения пользователя**: Утверждено в SPEC.md §5.1, §10.4.23, Part 07 §5.1.1.

---

## 2. Сверка событий шины Tauri (Tauri Event Bus)

В разделе 6.3 плана реализации (`implementation_plan.md`, строки 463–477) допущены критические искажения состава и назначения системных событий:

### 2.1. Искажение: `stagnation:alert` вместо `swarm:stagnation-alert`
- **Фрагмент плана**:
  ```markdown
  | 6 | `stagnation:alert` | Rust -> UI | Детекция зависания хода агента |
  ```
- **Источник**: `spec/parts/part07_diagnostics_notifications.md` (§5.4, строка 844), `spec/SPEC.md` (§5.2, строка 1053).
- **Что неверно**: План самовольно переименовал системное событие. Каноническое имя — `swarm:stagnation-alert`. Событие несёт полезную нагрузку `SwarmFailureReport { failed_agents, error_reasons, window_start_ms, window_end_ms }` и эмитируется агрегатором сбоев роя при одновременной стагнации двух и более агентов в 2-секундном окне коалесценции.
- **Замена**:
  - Имя канала: `swarm:stagnation-alert`.
  - Полезная нагрузка: `SwarmFailureReport`.
- **Статус решения пользователя**: Утверждено в SPEC.md §5.2 и Part 07 §5.4.

---

### 2.2. Потеря: Событие `tray:status-changed`
- **Фрагмент плана**: Полностью отсутствует в таблице 11 событий раздела 6.3.
- **Источник**: `spec/parts/part07_diagnostics_notifications.md` (§5.4 строка 843, §4.3.7 строка 733), `spec/SPEC.md` (§5.2 строка 1054).
- **Что неверно**: План потерял ключевое событие обновления статуса системного трея. Без события `tray:status-changed` фронтенд (`useNotificationSupervisor.ts`, статус-бар в Footer) не может синхронизировать цветовую индикацию (`idle` / `attention` / `critical`) при изменении состояния агентов.
- **Замена**: Добавить в реестр событий канала:
  - Имя канала: `tray:status-changed`.
  - Направление: `Rust -> UI`.
  - Полезная нагрузка: `TrayStatusResponse { status, activeSessions, alertCount, maxVelocity, silenced }`.
- **Статус решения пользователя**: Утверждено в SPEC.md §5.2 и Part 07 §5.4.

---

### 2.3. Выдумка: Событие `swarm:conflict-detected`
- **Фрагмент плана**:
  ```markdown
  | 7 | `swarm:conflict-detected` | Rust -> UI | Детекция межсессионного конфликта файлов |
  ```
- **Источник**: `spec/parts/part07_diagnostics_notifications.md` (§5.2, §5.4), `spec/SPEC.md` (§5.1, §5.2).
- **Что неверно**: В архитектуре Part 07 и SPEC.md события `swarm:conflict-detected` **не существует**. Конфликты роя (коллизии одновременной записи в файлы и блокировки компиляторов) вычисляются по требованию (on-demand) через IPC-команды `get_swarm_conflicts` и `get_blast_radius_matrix` при открытии компонента `SwarmConflictRadar`. Фонового вещания каждого конфликта в шину событий не предусмотрено.
- **Замена**: Удалить вымышленное событие `swarm:conflict-detected` из перечня каналов шины Tauri.
- **Статус решения пользователя**: Выдумка плана, не предусмотренная спецификацией.

---

### 2.4. Статус заглушки: `notification:action-clicked`
- **Фрагмент плана**:
  ```markdown
  | 9 | `notification:action-clicked` | Rust -> UI | Клик пользователя по нативному тосту Windows |
  ```
- **Источник**: `spec/parts/part07_diagnostics_notifications.md` (§5.4 строка 847, §9.1 пункт 4, §9.3 пункт 1), `spec/SPEC.md` (§5.2 строка 1058, §11.1 вопрос 8).
- **Что неверно**: План преподносит `notification:action-clicked` как готовую штатную шину событий, умалчивая, что это **архитектурная заглушка / нерешённый открытый вопрос (SPEC.md §11.1.8)**. Фронтенд слушает этот канал для навигации deep-link к проблемному шагу сессии, однако бэкенд Rust генерирует XML-аргументы тоста (`action=inspect&sessionId=...`), но не имеет механизма перехвата обратного клика из Windows Shell (требуется реализация COM CLSID `NotificationActivator` либо перехват аргументов запуска процесса через single-instance IPC).
- **Замена**: Пометить событие как `(в коде заглушка: требует реализации активатора WinRT по SPEC.md §11.1.8)`.
- **Статус решения пользователя**: Архитектурный вопрос оставлен на утверждение пользователю.

---

## 3. Предложения, которые план самовольно объявил утверждёнными решениями

В соответствии с правилом **Think before coding & Zero Guessing (Запрет догадок и самовольной фильтрации)** выявлены следующие факты превышения полномочий составителем плана:

### 3.1. Самовольное утверждение выдуманной команды `get_diagnostics`
- **Фрагмент плана**: Раздел 2, строка 90 (`Сигнатура утверждена с аргументом: get_diagnostics(session_id: Option<String>) -> Result<DiagnosticsReport, String>`).
- **Суть нарушения**: Составитель плана сам придумал фиктивное противоречие между несуществующими требованиями, сам выдумал команду и сам себе её «утвердил» в качестве канонического решения.
- **Вердикт**: Аннулировать. Команда не существует.

### 3.2. Распространение жесткого Fail Loudly на системный трей и логи
- **Фрагмент плана**: Раздел 1.1, вопрос Б-1, строки 23–27 (`Строго утвердить инвариант INV-03 (Fail Loudly & Honest Empty State) для всех сервисов без исключений... выбрасывать типизированную ошибку TauriUnavailableError`).
- **Суть нарушения**: План произвольно обобщил требование Fail Loudly «на все сервисы без исключений». В то же время по утверждённому решению SPEC.md §11.2 (противоречие 1) и инварианту Part 07 `INV-NOTIF-04` чётко разграничено:
  - Аналитические модули безопасности (`deceptionIpc`, `antiSlopIpc`): строгий Fail Loudly (бросать исключение при отсутствии Tauri).
  - Фоновые системные слушатели трея и логов (`notificationIpc`, `backendLogIpc`): безопасный no-op (`() => {}`), предотвращающий падение тестов и UI при работе вне окна Tauri.
- **Вердикт**: Отклонить универсализацию; сохранить утверждённый баланс `INV-NOTIF-04`.

### 3.3. Объявление эвента `swarm:conflict-detected` утверждённым решением
- **Фрагмент плана**: Раздел 6.3, строка 472.
- **Суть нарушения**: План объявил шину событий средством доставки конфликтов роя, проигнорировав, что детекция коллизий в Part 07 работает строго по IPC pull-модели (`get_swarm_conflicts`, `get_blast_radius_matrix`).
- **Вердикт**: Аннулировать выдуманный канал событий.

---

## 4. Сводная таблица конкретных находок и исправлений для плана

| № | Фрагмент плана (`implementation_plan.md`) | Источник требований | Что неверно | Точная замена (Как должно быть) | Статус решения |
|---|---|---|---|---|---|
| **1** | Раздел 6.2, строка 450: `26 \| get_tray_status \| Состояние системного трея и бейджей` | Part 07 §5.3.1, SPEC.md §5.1 № 29 | Искажено имя IPC-команды | `get_tray_badge_status() -> Result<TrayStatusResponse, String>` | Утверждено нормативно |
| **2** | Раздел 2 строка 90 и раздел 6.2 строка 451: `get_diagnostics` | Part 07 §5, SPEC.md §5.1, Part 08 §5 | Выдумана несуществующая команда и фиктивное противоречие | Исключить `get_diagnostics` из плана и реестра 34 команд | Запрещённая выдумка |
| **3** | Раздел 6.2: потеряна команда `acknowledge_stagnation_alert` | Part 07 §5.3.2, SPEC.md §5.1 № 30 | Команда полностью отсутствует в перечне 34 команд | Добавить `acknowledge_stagnation_alert(sessionId: String) -> Result<(), String>` | Утверждено нормативно |
| **4** | Раздел 6.2: потеряна команда `silence_notifications` | Part 07 §5.3.3, SPEC.md §5.1 № 31 | Команда полностью отсутствует в перечне 34 команд | Добавить `silence_notifications(durationSecs: u64) -> Result<(), String>` | Утверждено нормативно |
| **5** | Раздел 6.2: потеряна команда `simulate_stagnation_alert` | Part 07 §5.3.4, SPEC.md §5.1 № 32, SYNC.md §2 № 11 | Команда полностью отсутствует в перечне 34 команд; не указано 2 аргумента | Добавить `simulate_stagnation_alert(sessionId: String, reason: String) -> Result<(), String>` (DEV-ONLY) | Утверждено нормативно |
| **6** | Раздел 6.2: потеряна команда `get_blast_radius_matrix` | Part 07 §5.2.2, SPEC.md §5.1 № 34 | Команда полностью отсутствует в перечне 34 команд | Добавить `get_blast_radius_matrix() -> Result<BlastRadiusMatrix, String>` | Утверждено нормативно |
| **7** | Раздел 6.2 строка 449: `get_swarm_conflicts` без аргументов | Part 07 §5.2.1, SPEC.md §5.1 № 33, SYNC.md §2 № 13 | Опущен аргумент `window_ms: Option<u64>`; спутано описание | `get_swarm_conflicts(window_ms: Option<u64>) -> Result<Vec<SwarmConflict>, String>` | Утверждено нормативно |
| **8** | Раздел 6.2 строка 448: `get_anti_slop_report` без аргументов | Part 07 §5.1.1, SPEC.md §5.1 № 27 | Опущен аргумент `sessionId: Option<String>` и инварианты Fail Loudly / INV-SLOP-04 | `get_anti_slop_report(sessionId: Option<String>) -> Result<SlopDiagnosticReportDto, String>` | Утверждено нормативно |
| **9** | Раздел 2 строка 89, раздел 6.2 строка 447: `audit_test_slop_adhoc` | TARGETED_FIXES.md §3, Part 07 §5.1.3 | Не указана сигнатура Rust (`Result<TestSlopAudit, String>`), опциональность `is_red_phase` и лимит 512 КБ | Сигнатура `(file_path: String, code_diff: String, is_red_phase: Option<bool>) -> Result<TestSlopAudit, String>`, в TS `TestSlopAuditResult`, лимит 512 КБ | Утверждено нормативно |
| **10** | Раздел 6.3 строка 471: `stagnation:alert` | Part 07 §5.4 строка 844, SPEC.md §5.2 строка 1053 | Искажено имя канала события; не указан payload `SwarmFailureReport` | Канал `swarm:stagnation-alert`, полезная нагрузка `SwarmFailureReport` | Утверждено нормативно |
| **11** | Раздел 6.3: потеряно событие `tray:status-changed` | Part 07 §5.4 строка 843, SPEC.md §5.2 строка 1054 | Событие полностью отсутствует в таблице событий плана | Добавить событие `tray:status-changed`, payload `TrayStatusResponse` | Утверждено нормативно |
| **12** | Раздел 6.3 строка 472: выдуман канал `swarm:conflict-detected` | Part 07 §5.2, §5.4, SPEC.md §5.2 | Выдуман несуществующий эвент; конфликты опрашиваются через IPC | Удалить строку `swarm:conflict-detected` из каналов шины событий | Запрещённая выдумка |
| **13** | Раздел 6.3 строка 474: `notification:action-clicked` как рабочий канал | Part 07 §9.1.4, §9.3.1, SPEC.md §11.1.8 | Не указан статус заглушки: бэкенд не перехватывает клик WinRT тоста | Пометить как заглушку, требующую реализации активатора WinRT по SPEC.md §11.1.8 | Открытый вопрос §11.1.8 |
| **14** | Раздел 1.1 строки 23–27: универсальный Fail Loudly с исключением для всех IPC | Part 07 инвариант INV-NOTIF-04, SPEC.md §11.2.1 | Попытка принудить `notificationIpc` выбрасывать ошибку вместо безопасного `() => {}` | Сохранить `INV-NOTIF-04`: Fail Loudly для детекции, no-op для фонового трея и логов | Утверждено нормативно |
| **15** | Раздел 3.3 Фаза 3 (строки 247–254): пропуск модулей Part 07 | Part 07 §0 (17 файлов Rust) | Пропущены `conflict_types.rs`, `tool_checker.rs`, `swarm_aggregator.rs`, `types.rs`, `watcher.rs` | Добавить полный перечень модулей подсистемы Part 07 в состав Фазы 3 | Утверждено нормативно |

---

## 5. Итоговый статус и рекомендации

1. **Реестр 34 IPC-команд плана требует хирургической правки**:
   - Удалить: `get_diagnostics` (№ 27 плана) и `get_tray_status` (№ 26 плана).
   - Восстановить канонические 5 команд Part 07: `get_tray_badge_status`, `acknowledge_stagnation_alert`, `silence_notifications`, `simulate_stagnation_alert`, `get_blast_radius_matrix`.
   - Уточнить сигнатуры и аргументы: `get_swarm_conflicts(window_ms)`, `get_anti_slop_report(sessionId)`, `audit_test_slop_adhoc(filePath, codeDiff, isRedPhase)` с лимитом 512 КБ и типом возврата `Result<TestSlopAudit, String>`.
2. **Реестр системных событий шины Tauri требует корректировки**:
   - Переименовать `stagnation:alert` в `swarm:stagnation-alert` (payload: `SwarmFailureReport`).
   - Восстановить потерянное событие `tray:status-changed` (payload: `TrayStatusResponse`).
   - Удалить вымышленное событие `swarm:conflict-detected`.
   - Пометить `notification:action-clicked` как архитектурную заглушку, требующую решения по активатору WinRT.
3. **Файл сохранён по указанному пути**: `f:\AI\Verification\spec\review\plan_fixes\part07.md`. Внешний код и тесты не изменялись.
