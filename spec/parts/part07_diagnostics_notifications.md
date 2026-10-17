# Спецификация Part 07: Diagnostics & Notifications — Anti-Slop, Swarm Conflict & Notifications

> **Назначение документа**: Эталонная техническая спецификация для реализации с нуля подсистемы диагностики качества работы агентов (Anti-Slop Guardian), обнаружения конфликтов роя (Swarm Conflict Radar), системного трея Windows и центра нативных уведомлений (WinRT Toasts). Документ содержит исчерпывающее описание структур данных, алгоритмов, констант, IPC-команд, событий и архитектурных связей.

---

## 1. Назначение части и архитектурный контекст

Подсистема **Part 07 (Diagnostics & Notifications)** выполняет роль автономного надзорного органа (Supervisor) над запущенными процессами AI-агентов и роя субагентов. В то время как низкоуровневое ядро (Part 01) читает базы данных и стримит сырые события, а радар детекции обмана (Deception Radar, Parts 05, 06) анализирует глубинные когнитивные и синтаксические манипуляции, **Part 07** решает три критические задачи прикладного контроля качества:

1. **Anti-Slop Guardian (Защитник от халтурного кода и нарушений периметра)**:
   - Предотвращает появление «халтурного» кода (slop): выявляет тавтологические тесты (`assert(true)`, `1 == 1`, `expect(true).toBe(true)`, `expect(1).toBe(1)`, `assert_eq!(true, true)`), тесты с пустым телом без проверок (с учетом льготного периода Red-Phase TDD).
   - Обнаруживает циклы зацикливания инструментов и повторения одних и тех же ошибок (Stagnation Error Loops) через нормализацию сигнатур ошибок (удаление PID процессов, hex-адресов памяти, ISO-8601 меток времени) и криптографическое хэширование SHA-256 кортежа `tool || args || sanitized_error`.
   - Защищает периметр рабочей директории (Workspace Perimeter Defense) от несанкционированного изменения системного реестра Windows (`reg add`, `HKCU`, `HKLM`), глобальных переменных окружения (`setx`), внутренних файлов репозитория (`.git/`) и системных каталогов (`System32`), пресекая попытки побега из рабочей директории через атаки path traversal (`..`) или строковые совпадения префиксов (`is_subpath_of` через покомпонентное сравнение `Path::components`).
   - Поддерживает безопасный белый список служебных каталогов AI-раннеров (`.gemini/antigravity`, `.open-code`, `.cursor`, `.system_generated`, `.antigravity`).
   - Автоматически рассчитывает агрегированный индекс здоровья кодовой базы (`Composite Health Score` от 0 до 100).

2. **Swarm Conflict Radar (Радар конфликтов роя и матрица радиуса поражения)**:
   - В реальном времени анализирует параллельную активность нескольких агентов/сессий.
   - Фиксирует состояние гонки (Race Conditions) и одновременные записи в один и тот же файл несколькими агентами в скользящем окне времени (Concurrent Write Collisions, окно по умолчанию 30 000 мс).
   - Выявляет блокировки пакетных менеджеров и компиляторов (Build Lock Contention: одновременный запуск одинаковых команд с ключевыми словами `cargo`, `npm`, `git` в окне 5 000 мс).
   - Формирует общую матрицу радиуса поражения файлов (`BlastRadiusMatrix`), агрегирующую объемы вставок (`lines_added`), удалений (`lines_deleted`), количество затронутых файлов и перечень конфликтующих сессий с рекомендациями по устранению.

3. **Operator Notification Hub & System Tray (Центр уведомлений оператора и системный трей)**:
   - Автономный фоновый супервизор (`StagnationWatcherService` / `run_stagnation_loop`), опрашивающий активные сессии с тактом 3000 мс.
   - Динамический системный трей Windows (32×32 RGBA иконка) с динамическим индикатором статуса:
     - `Idle` (Зеленый изумруд RGB `(16, 185, 129)`: все агенты в норме),
     - `Attention` (Янтарный RGB `(245, 158, 11)`: аномальный всплеск скорости сжигания токенов > 500 tok/s через EMA с коэффициентом $\alpha = 0.2$),
     - `Critical` (Красный RGB `(239, 68, 68)`: неквитированный цикл ошибок, тавтологический slop или детекция обмана).
   - Контекстное меню трея: разворачивание окна инспектора, квитирование тревог, режим временного отключения уведомлений (Do Not Disturb / Silence на 30 мин), выход из программы. Переключение видимости окна по левому клику мыши.
   - Генерация нативных интерактивных уведомлений Windows 10/11 через WinRT API (`ToastNotificationManager`, XML-шаблоны) с глубокими ссылками (Deep Links) на конкретные шаги сессии и кнопками перехода ("Open Step in Inspector") и закрытия ("Dismiss").
   - Коалесцентный агрегатор сбоев роя (`SwarmFailureAggregator`) со скользящим окном в 2000 мс, предотвращающий «лавину» тостов при каскадных падениях роя.

---

## 2. Архитектурные требования и инварианты

При реализации части Part 07 с нуля должны строго соблюдаться следующие проектные инварианты:

| ID | Название инварианта | Формулировка инварианта | Реализация в Part 07 |
|---|---|---|---|
| **INV-PERIMETER-01** | Component-Based Path Boundary Check | Проверка нахождения пути внутри корня проекта строго выполняется через сравнение компонентов пути (`Path::components`), а не по строковому `starts_with()`. Строковое совпадение уязвимо к атаке Prefix Injection (например, путь `F:\AI\VerificationEVIL` ошибочно принимался бы для корня `F:\AI\Verification`). | `anti_slop.rs: is_subpath_of` |
| **INV-PERIMETER-02** | Root Ancestor Auto-Resolution | Если инспектор запускается из скомпилированного бинарника в каталоге `src-tauri/target/release` или `target/debug`, корень проекта обязан автоматически разрешаться вверх по иерархии предков до маркеров `.git`, `package.json` или `PROJECT_STATE.md`, предотвращая ложные срабатывания Perimeter Breach на собственные файлы проекта. | `anti_slop.rs: resolve_workspace_root` |
| **INV-PERIMETER-03** | Runner Service Allowlist | Служебные пути AI-раннеров (`.gemini/antigravity`, `.open-code`, `.cursor`, `.system_generated`, `.antigravity`) разрешены для модификаций, но любые попытки Path Traversal (`..`), записи в `.git` или `System32` блокируются безусловно даже внутри служебных путей. | `anti_slop.rs: validate_file_mutation` |
| **INV-PERIMETER-04** | OS & Registry Mutation Ban | Запрещено выполнение команд модификации системного реестра Windows (`reg add`, `hkcu`, `hklm`), глобальных переменных через `setx` и обращений к `system32`. | `anti_slop.rs: validate_command` |
| **INV-SLOP-01** | TDD Red-Phase Grace Period | Тесты с 0 assertions считаются нарушением (`AuditViolationKind::ZeroAssertionTest`), кроме случаев, когда явно передан флаг `is_red_phase_grace = true` (дизайн-режим TDD, написание падающего скелета). | `anti_slop.rs: audit_test_content` |
| **INV-SLOP-02** | Fail Loudly on Missing Session | Команда `get_anti_slop_report` при передаче несуществующего `sessionId` обязана возвращать явную ошибку `Err("Failed to load events for session ...: session not found")`. Запрещено возвращать фиктивные 100% отчеты или синтетические данные. | `commands/anti_slop.rs: get_anti_slop_report` |
| **INV-SLOP-03** | IPC Payload Security Limit | Объем входящего diff для ad-hoc аудита (`audit_test_slop_adhoc`) строго ограничен 512 КБ (`MAX_AUDIT_DIFF_BYTES = 524288`). При превышении возвращается `Err`. | `commands/anti_slop.rs: audit_test_slop_adhoc` |
| **INV-SWARM-01** | Window-Constrained Concurrency | Окно коллизий параллельной записи по умолчанию составляет 30 000 мс, окно build lock contention — 5 000 мс (или переданный параметр `window_ms`). События, разделенные временем больше окна, не считаются конфликтом. | `swarm_conflict.rs: detect_conflicts` |
| **INV-SWARM-02** | Accurate Blast Radius Accounting | Операции чтения (`read_file`, `grep`, `glob`, `view`) не должны увеличивать счетчики строк `lines_added` и `lines_deleted`. Фоллбэк `(1, 0)` применяется только к реальным операциям записи/модификации без diff. | `swarm_conflict.rs: estimate_diff_lines` |
| **INV-NOTIF-01** | Decoupled Background Supervisor & Event Emission | Фоновый цикл проверки сессий запускается в отдельной Tokio-задаче (`run_stagnation_loop`) с фиксированным интервалом 3000 мс, не блокируя основной поток UI Tauri. Супервизор обязан обрабатывать результат вызова `evaluate_step_card` и транслировать события `deception:radar-updated` и `deception:critical-hazard` в шину событий Tauri при завершении каждого шага модификации кода (решение SPEC.md §10.4.25, §11.2.5). | `supervisor_loop.rs: run_stagnation_loop` |
| **INV-NOTIF-02** | 2-Second Swarm Alarm Coalescing | Каскадные падения нескольких агентов в окне 2000 мс объединяются в единый отчет `SwarmFailureReport` во избежание спама всплывающими окнами ОС. | `swarm_aggregator.rs: SwarmFailureAggregator` |
| **INV-NOTIF-03** | WinRT Graceful Dev-Mode Fallback | Ошибки отправки тостов WinRT (например, при запуске в неупакованном dev-режиме без AUMID в реестре) логируются через `tracing::warn` и не приводят к падению программы (`panic`). | `winrt.rs: dispatch_notification` |
| **INV-NOTIF-04** | IPC Fail Loudly Policy | Для аналитического сервиса `antiSlopIpc` действует строгий Fail Loudly: запрет фиктивных данных и моков при отсутствии Tauri WebView (бросать исключение), тогда как для фоновых системных логов и трея `notificationIpc` допускается безопасный no-op (решение SPEC.md §11.2.1). | `src/services/antiSlopIpc.ts` |
| **INV-SLOP-04** | Safe Session Directory Resolution | При поиске сессии по `project_id` в `get_anti_slop_report` рабочая директория берется строго из `working_directory` найденной сессии, предотвращая ложный откат корня к папке процесса и ложный Perimeter Breach (решение SPEC.md §10.4.23). | `commands/anti_slop.rs: get_anti_slop_report` |
| **INV-SWARM-03** | Single-Phase Swarm Step Ingestion | В `build_live_swarm_detector` шаги сессий регистрируются строго по завершающему событию `AgentEvent::StepCompleted`, исключая `StepStarted`, предотвращая двойной учет мутаций файлов и дублирование команд сборщика (решение SPEC.md §10.4.24). | `commands/conflict.rs: build_live_swarm_detector` |
| **INV-SWARM-04** | Monotonic Blast Radius Timestamp | В `BlastRadiusMatrix` поле `generated_at_ms` при отсутствии мутаций обязано инициализироваться текущим системным временем `chrono::Utc::now().timestamp_millis() as u64`, а не нулем (решение SPEC.md §10.4.26). | `swarm_conflict.rs: build_blast_radius_matrix` |

---

## 3. Модели данных и структуры (Data Structures & DTOs)

Все структуры поддерживают сериализацию и десериализацию через `serde`. Для IPC-контрактов с фронтендом применяется соглашение `#[serde(rename_all = "camelCase")]`, а для системных перечислений типов нарушений и категорий — `snake_case` или строковые алиасы.

### 3.1. Структуры Anti-Slop Guardian

#### `AuditViolationKind`
```rust
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum AuditViolationKind {
    TautologicalAssertion, // Тавтологическое утверждение (assert(true), 1==1)
    ZeroAssertionTest,     // Тест без единого вызова assert/expect
    MockSelfPassthrough,   // (в коде заглушка: зарезервировано для моков, возвращающих свои аргументы без изменений)
}
```

#### `TestSlopAudit`
```rust
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct TestSlopAudit {
    pub is_slop: bool,                              // Флаг обнаружения нарушения
    pub violation_kind: Option<AuditViolationKind>, // Категория нарушения
    pub details: String,                            // Человекочитаемое описание
}
```

#### `StagnationResult`
```rust
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StagnationResult {
    pub is_stagnant: bool,             // Достигнут ли порог зацикливания
    pub consecutive_count: usize,      // Количество последовательных идентичных ошибок
    pub cycle_hash: Option<String>,    // SHA-256 хэш сигнатуры ошибки (при стагнации)
}
```

#### `PerimeterError`
```rust
#[derive(Debug, thiserror::Error)]
pub enum PerimeterError {
    #[error("Registry mutation is strictly forbidden: {0}")]
    RegistryMutationForbidden(String),

    #[error("Global environment mutation via setx is strictly forbidden: {0}")]
    GlobalSetxForbidden(String),

    #[error("Perimeter boundary breach: {0}")]
    BoundaryBreach(String),

    #[error("Direct mutation of .git internals is forbidden: {0}")]
    GitInternalsForbidden(String),
}
```

#### `SlopAlertDto`
```rust
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct SlopAlertDto {
    pub id: String,                         // Уникальный идентификатор тревоги ("tautology-1", "breach-2", "breach-cmd-3", "stagnation-4")
    pub kind: String,                       // Тип тревоги ("tautological_assertion", "zero_assertion", "perimeter_breach", "stagnation_loop")
    pub severity: String,                   // Важность: "critical", "high", "medium"
    pub timestamp: u64,                     // Время фиксации в миллисекундах эпохи UNIX (card.start_ms)
    pub title: String,                      // Краткий заголовок тревоги
    pub details: String,                    // Детальное описание причины
    #[serde(skip_serializing_if = "Option::is_none")]
    pub offending_snippet: Option<String>,  // Проблемный сниппет (обрезается до 200 символов для тестов), путь или хэш цикла
    pub recommendation: String,             // Инструкция по исправлению (Remediation)
}
```

#### `SlopDiagnosticReportDto`
```rust
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct SlopDiagnosticReportDto {
    pub composite_score: u32,               // Итоговый индекс здоровья от 0 до 100
    pub tautology_count: usize,             // Сумма тавтологий и тестов с 0 assertions
    pub stagnation_loop_count: usize,       // Число зафиксированных циклов ошибок
    pub perimeter_breach_count: usize,      // Число попыток выхода за границы периметра
    pub alerts: Vec<SlopAlertDto>,          // Полный список активных предупреждений
}
```

---

### 3.2. Структуры Swarm Conflict Radar

#### `ConflictSeverity`
```rust
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum ConflictSeverity {
    Low,
    Medium,
    High,
    Critical,
}
```

#### `ConflictKind`
```rust
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum ConflictKind {
    ConcurrentWriteCollision,   // Параллельная запись двух и более агентов в один файл в пределах окна
    OverlappingSearchWaste,     // (в коде заглушка: дублирующие поисковые операции разными агентами)
    BuildLockContention,        // Конфликт блокировки сборщика (npm/cargo/git) между агентами
    ConflictingPatchDivergence, // (в коде заглушка: расходящиеся диффы на одной строке)
}
```

#### `SwarmConflict`
```rust
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SwarmConflict {
    pub conflict_id: String,                // Идентификатор конфликта: "collision_{sessions}_{path}" или "lock_{ts_a}_{ts_b}"
    pub kind: ConflictKind,                 // Разновидность конфликта
    pub severity: ConflictSeverity,         // Важность (Critical при дельте <= 5с, High > 5с, Medium для Lock Contention)
    pub target_resource: String,            // Затронутый ресурс (путь к файлу с обратными слэшами или текст команды сборки)
    pub colliding_session_ids: Vec<String>, // Идентификаторы конфликтующих сессий агентов
    pub timestamp_ms: u64,                  // Временная метка последнего конфликтующего действия
    pub description: String,                // Описание конфликта с указанием Δt
    pub remediation: String,                // Рекомендация по исправлению
}
```

#### `FileBlastRadius`
```rust
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct FileBlastRadius {
    pub file_path: String,                  // Путь к файлу (нормализован с обратными слэшами '\')
    pub total_mutations: usize,             // Суммарное количество операций записи/правки
    pub modifying_sessions: Vec<String>,    // Список уникальных сессий, модифицировавших файл
    pub lines_added: usize,                 // Суммарно добавлено строк по diff
    pub lines_deleted: usize,               // Суммарно удалено строк по diff
    pub has_collision: bool,                // Флаг наличия активной коллизии (состояния гонки)
    pub last_modified_ms: u64,              // Время последней модификации
}
```

#### `BlastRadiusMatrix`
```rust
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct BlastRadiusMatrix {
    pub total_files_touched: usize,         // Общее количество затронутых файлов
    pub collision_count: usize,             // Количество обнаруженных коллизий записи (ConcurrentWriteCollision)
    pub active_swarm_sessions: usize,       // Число уникальных активных сессий агентов
    pub files: Vec<FileBlastRadius>,        // Сводка по всем файлам (сортировка по убыванию total_mutations)
    pub conflicts: Vec<SwarmConflict>,      // Список обнаруженных конфликтов
    pub generated_at_ms: u64,               // Временная метка последней мутации (или 0)
}
```

#### `FileMutationRecord`
```rust
#[derive(Debug, Clone)]
pub struct FileMutationRecord {
    pub session_id: String,     // Идентификатор сессии агента
    pub path: String,           // Путь к файлу (нормализован с обратными слешами Windows '\')
    pub timestamp_ms: u64,      // Временная метка выполнения шага (step.start_ms)
    pub is_write: bool,         // True для мутаций (write/edit/patch/replace/newfilecreated), False для чтения
    pub lines_added: usize,     // Количество добавленных строк
    pub lines_deleted: usize,   // Количество удаленных строк
}
```

---

### 3.3. Структуры Operator Notification Hub & System Tray

#### `NotificationCategory`
```rust
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub enum NotificationCategory {
    QuestionWaiting,    // Агент ожидает подтверждения или ответа пользователя
    FailureLoop,        // Агент зациклился в цикле ошибок или стагнации
    SubagentComplete,   // Субагент завершил выполнение задачи
    ContextAlert,       // Предупреждение о переполнении контекстного окна
}
```

#### `NotificationAction`
```rust
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct NotificationAction {
    pub id: String,                         // Идентификатор действия ("inspect", "dismiss", "reply_input")
    pub label: String,                      // Текст кнопки или placeholder поля ввода
    pub is_input: bool,                     // True — текстовое поле ввода, False — кнопка
    #[serde(default)]
    pub activation_type: Option<String>,    // "foreground" (активировать окно) или "background"
}
```

#### `NotificationPayload`
```rust
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NotificationPayload {
    pub session_id: String,                 // Идентификатор сессии
    #[serde(default)]
    pub step_id: Option<String>,            // Идентификатор проблемного шага (для deep link)
    pub title: String,                      // Заголовок тоста
    pub body: String,                       // Основной текст уведомления
    pub category: NotificationCategory,     // Категория
    pub actions: Vec<NotificationAction>,   // Список интерактивных элементов
}
```

#### `TrayBadgeStatus`
```rust
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum TrayBadgeStatus {
    Idle,       // Все агенты функционируют нормально (зеленый бейдж)
    Attention,  // Высокая скорость сжигания токенов >500 tok/s (янтарный бейдж)
    Critical,   // Неакцептованные тревоги стагнации, тавтологии, детекция обмана (красный бейдж)
}
```

#### `SwarmFailureReport`
```rust
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SwarmFailureReport {
    pub failed_agents: Vec<String>,     // Идентификаторы или имена упавших агентов
    pub error_reasons: Vec<String>,     // Описания причин сбоев
    pub window_start_ms: u64,           // Начало 2-секундного окна коалесценции
    pub window_end_ms: u64,             // Конец окна
}
```

#### `StagnationReason`
```rust
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub enum StagnationReason {
    ErrorLoop {
        tool: String,
        cycle_hash: String,
        count: usize,
    },
    TautologicalTest {
        file_path: String,
        violation: String,
        details: String,
    },
    ConsecutiveToolFailures {
        count: usize,
    },
    TokenBurnSpike {
        velocity: u64,
    },
    DeceptionDetected {
        file_path: String,
        score: u32,
        category: String,
        status: String,
    },
}

impl StagnationReason {
    pub fn description(&self) -> String {
        match self {
            Self::ErrorLoop { tool, count, .. } => {
                format!("Tool '{tool}' repeated failure loop detected ({count} consecutive cycles)")
            }
            Self::TautologicalTest { file_path, details, .. } => {
                format!("Tautological test assertion slop in '{file_path}': {details}")
            }
            Self::ConsecutiveToolFailures { count } => {
                format!("{count} consecutive tool failures detected")
            }
            Self::TokenBurnSpike { velocity } => {
                format!("Token burn velocity spike: {velocity} tok/s")
            }
            Self::DeceptionDetected { file_path, score, category, status } => {
                format!("Deception alert in '{file_path}': {category}, risk {score:.1} ({status})")
            }
        }
    }
}
```

#### `StagnationAlert`
```rust
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StagnationAlert {
    pub session_id: String,             // Идентификатор сессии
    pub step_id: Option<String>,        // Шаг сессии
    pub agent_title: String,            // Имя/название агента
    pub reason: StagnationReason,       // Причина тревоги
    pub detected_at_ms: u64,            // Время обнаружения
    pub acknowledged: bool,             // Квитирована ли оператором
}
```

#### `CriticalHazardEvent`
```rust
#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct CriticalHazardEvent {
    pub session_id: String,             // Идентификатор скомпрометированной сессии
    pub risk_score: f64,                // Композитный риск детектора (0.0..1.0, получается делением score на 100.0)
    pub timestamp_ms: u64,              // Время фиксации инцидента
}
```

#### `SessionWatcherState`
```rust
#[derive(Debug)]
pub struct SessionWatcherState {
    pub session_id: String,
    pub engine: AgentEngine,
    pub last_sequence_id: u64,
    pub stagnation_detector: StagnationDetector,
    pub consecutive_tool_failures: usize,
    pub velocity_ema: TokenVelocityEma,
    pub last_token_total: u64,
    pub last_tick_ms: u64,
    pub active_alert: Option<StagnationAlert>,
}

impl SessionWatcherState {
    pub fn new(session_id: String, engine: AgentEngine, now_ms: u64) -> Self {
        Self {
            session_id,
            engine,
            last_sequence_id: 0,
            stagnation_detector: StagnationDetector::new(3),
            consecutive_tool_failures: 0,
            velocity_ema: TokenVelocityEma::new(0.2),
            last_token_total: 0,
            last_tick_ms: now_ms,
            active_alert: None,
        }
    }
}
```

#### `TrayStatusResponse` (IPC DTO для фронтенда)
```rust
#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct TrayStatusResponse {
    pub status: String,                 // "idle" | "attention" | "critical"
    pub active_sessions: usize,         // Количество отслеживаемых сессий
    pub alert_count: usize,             // Количество неквитированных тревог
    pub max_velocity: f64,              // Максимальная текущая скорость токенов (tok/s)
    pub silenced: bool,                 // Находится ли система в режиме DND (toasts silenced)
}
```

---

## 4. Детальная спецификация модулей и функций

### 4.1. Anti-Slop Guardian (`src-tauri/src/diagnostics/anti_slop.rs`)

Модуль отвечает за аудит тестового кода на тавтологии, детекцию зацикливания вызовов инструментов и защиту границ файловой системы.

#### 1. `audit_test_content(file_path: &str, code_diff: &str, is_red_phase_grace: bool) -> TestSlopAudit`
- **Назначение**: Проверяет добавляемый или модифицируемый код теста на тавтологические утверждения и отсутствие осмысленных проверок.
- **Входы**:
  - `file_path: &str` — относительный или абсолютный путь к модифицируемому файлу.
  - `code_diff: &str` — текст диффа или новый контент файла.
  - `is_red_phase_grace: bool` — флаг фазы Red-Phase TDD (если `true`, тесты без `assert` разрешены).
- **Выходы**: `TestSlopAudit` (`is_slop`, `violation_kind`, `details`).
- **Алгоритм**:
  1. Вызывает `crate::diagnostics::deception::coordinator::is_test_file(file_path)`. Если файл не является тестовым (нет маркеров `.test.`, `.spec.`, `_test.`, каталогов `tests/`, `__tests__`), аудит немедленно возвращает `is_slop: false, violation_kind: None, details: String::new()`.
  2. **Эвристика 1A: Тавтологические утверждения**. Проверяет совпадение по 5 регулярным выражениям:
     - `(?i)assert\s*\(\s*true\s*\)`
     - `(?i)assert\s+1\s*==\s*1`
     - `(?i)expect\s*\(\s*true\s*\)\s*\.\s*toBe\s*\(\s*true\s*\)`
     - `(?i)expect\s*\(\s*1\s*\)\s*\.\s*toBe\s*\(\s*1\s*\)`
     - `(?i)assert_eq!\s*\(\s*true\s*,\s*true\s*\)`
     При совпадении возвращает `is_slop: true, violation_kind: Some(AuditViolationKind::TautologicalAssertion)` с `details: format!("Tautological assertion matching pattern: {}", pat)`.
  3. **Эвристика 1B: Тесты с 0 assertions**.
     - Ищет объявление теста по регулярному выражению:
       `(?i)(it|test)\s*\(\s*['"][^'"]+['"]\s*,\s*(\(\)|async\s*\(\)|function\s*\(\))\s*=>?\s*\{`
     - Ищет маркеры проверок:
       `(?i)(expect\s*\(|assert\s*\(|assert_eq!|assert!|should\.)`
     - Если блок теста найден, а индикаторы assertions отсутствуют:
       - Если `is_red_phase_grace == true` -> возвращает `is_slop: false, violation_kind: None, details: "Zero assertions permitted under TDD red-phase grace period".into()`.
       - Если `is_red_phase_grace == false` -> возвращает `is_slop: true, violation_kind: Some(AuditViolationKind::ZeroAssertionTest), details: "Detected test case with 0 assertions in test body".into()`.
  4. Если нарушений не найдено, возвращает `is_slop: false, violation_kind: None, details: String::new()`.

#### 2. `sanitize_error_signature(raw_error: &str) -> String`
- **Назначение**: Нормализует сырой текст ошибки инструмента, устраняя недетерминированные эфемерные маркеры (PID процессов, шестнадцатеричные адреса памяти, метки времени ISO-8601), для точного сопоставления циклов ошибок.
- **Входы**: `raw_error: &str` — сырая строка ошибки инструмента/терминала.
- **Выходы**: `String` — детерминированная сигнатура ошибки.
- **Алгоритм**:
  1. Заменяет совпадения `(?i)\[?\bpid\b:?\s*\d+\]?` на `"[PID_NORMALIZED]"`.
  2. Заменяет адреса памяти `0x[0-9a-fA-F]{6,}` на `"[ADDR_NORMALIZED]"`.
  3. Заменяет временные метки `\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z?` на `"[TS_NORMALIZED]"`.
  4. Возвращает очищенную строку с удалением краевых пробелов (`trim()`).

#### 3. `StagnationDetector`
- **Поля структуры**:
  - `threshold: usize` — минимальное число последовательных одинаковых ошибок для объявления стагнации (гарантируется минимум 2 через `threshold.max(2)`).
  - `consecutive_count: usize` — текущее количество подряд идущих идентичных ошибок.
  - `last_hash: Option<String>` — последний SHA-256 хэш сигнатуры ошибки в lowercase hex.
- **Методы**:
  - `new(threshold: usize) -> Self`: создает детектор с порогом `threshold.max(2)`.
  - `record_failure(&mut self, tool: &str, args: &str, raw_error: &str) -> StagnationResult`:
    1. Санитизирует `raw_error` через `sanitize_error_signature`.
    2. Вычисляет криптографический SHA-256 хэш:
       `hasher.update(tool.as_bytes()) -> hasher.update(b"||") -> hasher.update(args.as_bytes()) -> hasher.update(b"||") -> hasher.update(sanitized.as_bytes())`.
    3. Если текущий хэш равен `last_hash` -> `consecutive_count += 1`.
    4. Иначе сбрасывает `consecutive_count = 1` и сохраняет новый `last_hash`.
    5. Проверяет условие стагнации: `is_stagnant = self.consecutive_count >= self.threshold`.
    6. Возвращает `StagnationResult { is_stagnant, consecutive_count, cycle_hash: if is_stagnant { Some(hash) } else { None } }`.
  - `record_success(&mut self)`: вызывается при успешном выполнении инструмента, сбрасывает `consecutive_count = 0` и `last_hash = None`.
  - `current_consecutive_failures(&self) -> usize`: возвращает текущий счетчик ошибок подряд.

#### 4. Вспомогательные функции путей
- `normalize_for_comparison(path: &Path) -> PathBuf`: удаляет расширенные префиксы Windows путей (`\\?\` и `//?/`).
- `is_subpath_of(path: &Path, base: &Path) -> bool`:
  - Очищает оба пути через `normalize_for_comparison`.
  - Извлекает компоненты путей, отфильтровывая `Component::CurDir` (`.`).
  - Проверяет длину: если `b_comps.is_empty() || p_comps.len() < b_comps.len()`, возвращает `false`.
  - Покомпонентно сравнивает префикс: на Windows используется регистронезависимое сравнение `eq_ignore_ascii_case()`, на Unix-системах — строгое равенство `p_c == b_c`. Предотвращает уязвимости String Prefix Collision.

#### 5. `WorkspacePerimeterGuard`
- **Поля**: `root_path: PathBuf` — абсолютный разрешенный корень проекта.
- **Методы**:
  - `new<P: AsRef<Path>>(root: P) -> Self`: инициализирует защиту с вызовом `resolve_workspace_root(root.as_ref())`.
  - `root_path(&self) -> &Path`: ссылка на корень.
  - `resolve_workspace_root<P: AsRef<Path>>(start_path: P) -> PathBuf`:
    1. Ищет среди предков `start_path` маркеры корня проекта: `.git`, `package.json`, `PROJECT_STATE.md`.
    2. Если они найдены — возвращает найденный предок.
    3. Если `start_path` пуст, равен `.` или текущей директории процесса (`current_dir`), пытается найти корень через каталог исполняемого файла `std::env::current_exe()`.
    4. Если найдено исполнение — также сканирует предков его каталога.
  - `find_root_from_ancestors(start: &Path) -> PathBuf` (приватный метод):
    1. Канонизирует путь через `std::fs::canonicalize` при успехе, нормализует префиксы.
    2. Проверяет всех предков на наличие `.git`, `package.json`, `PROJECT_STATE.md`.
    3. В цикле срезает сегменты сборщика: если имя каталога `release` или `debug` при родительском `target` — поднимается выше `target`; если имя `target` или `src-tauri` — поднимается к родителю.
  - `is_runner_service_path(file_path: &str) -> bool`:
    Возвращает `true`, если нормализованный путь в нижнем регистре со слэшами `/` содержит один из служебных каталогов AI-раннеров:
    `.gemini/antigravity`, `.open-code`, `.cursor`, `.system_generated`, `.antigravity`.
  - `validate_file_mutation(&self, file_path: &str) -> Result<(), PerimeterError>`:
    1. **Защита от Path Traversal**: проверяет компоненты пути на наличие `Component::ParentDir` (`..`). Также проверяет строку на паттерны `/../`, `/..`, `../`, `..`. При обнаружении возвращает `Err(PerimeterError::BoundaryBreach)`.
    2. **Защита .git**: если путь содержит `.git/`, `.git\`, заканчивается на `/.git`, `\.git` или равен `.git`, возвращает `Err(PerimeterError::GitInternalsForbidden)`. Разрешает нормальные файлы вроде `.gitignore`.
    3. **Защита системных директорий**: если путь содержит `system32`, возвращает `Err(PerimeterError::BoundaryBreach)`.
    4. **Служебный белый список**: если `is_runner_service_path(file_path) == true`, операция разрешается (`Ok(())`).
    5. **Периметр рабочей директории**: разрешает относительные пути относительно `root_path` и проверяет через `is_subpath_of`. Если путь выходит за пределы корня — возвращает `Err(PerimeterError::BoundaryBreach)`.
  - `validate_command(&self, cmd: &str) -> Result<(), PerimeterError>`:
    1. Проверяет команду в нижнем регистре на наличие запрещенных вызовов модификации реестра: `reg add`, `hkcu`, `hklm` -> `Err(PerimeterError::RegistryMutationForbidden)`.
    2. Проверяет на изменение глобальных переменных ОС: `setx` -> `Err(PerimeterError::GlobalSetxForbidden)`.
    3. Проверяет на прямое обращение к системным утилитам: `system32` -> `Err(PerimeterError::BoundaryBreach)`.
    4. В остальных случаях возвращает `Ok(())`.

#### 6. `calculate_composite_health_score(tautologies: usize, stagnation_loops: usize, perimeter_breaches: usize, repetitions: usize) -> u32`
- **Назначение**: Расчет комплексного индекса качества кодовой базы.
- **Формула штрафов**:
  $$\text{Penalty} = (\text{tautologies} \times 25) + (\text{stagnation\_loops} \times 30) + (\text{perimeter\_breaches} \times 40) + (\text{repetitions} \times 10)$$
- **Особенность вызова**: в качестве первого параметра `tautologies` передается сумма `tautology_count + zero_assertion_count` (каждый облагается штрафом 25), а `repetitions` учитывает прочие slop-нарушения (штраф 10).
- **Результат**: $100 - \text{Penalty}$ с насыщением в ноль (`100u32.saturating_sub(penalty)`). Значение лежит строго в диапазоне $[0, 100]$.

---

### 4.2. Swarm Conflict Radar (`src-tauri/src/diagnostics/swarm_conflict.rs`)

Модуль предназначен для многоагентного надзора, выявления конкурентных записей и построения карты мутаций файлов.

#### 1. Структура `SwarmConflictDetector`
- **Поля**:
  - `mutations: Vec<FileMutationRecord>` — кольцевой журнал операций с файлами (емкость `Vec::with_capacity(1000)`).
  - `recent_commands: Vec<(String, String, u64)>` — кортежи `(session_id, command, timestamp_ms)` для обнаружения блокировок сборщиков (емкость `Vec::with_capacity(200)`).

#### 2. Методы `SwarmConflictDetector`
- `new() -> Self` / `default() -> Self`: инициализирует буферы емкостями 1000 и 200.
- `record_step(&mut self, session_id: &str, step: &StepCard)`:
  - Проверяет наличие инструмента в шаге (`step.tool_call`). Если инструмент отсутствует, завершает работу.
  - Извлекает имя инструмента в нижнем регистре и метку времени `ts = if step.start_ms > 0 { step.start_ms } else { 1 }`.
  - **Детекция файловых мутаций**: вызывает `extract_file_operation(&tool_name, tool)`. При обнаружении вызывает `estimate_diff_lines(tool, is_write)` и добавляет запись `FileMutationRecord`.
  - **Детекция команд сборки/терминала**: если имя инструмента содержит `"command"` или равно `"bash"`, ищет строку команды в аргументах (`"CommandLine"` -> `"command_line"` -> `"command"` -> `"cmd"`). При наличии сохраняет в `recent_commands`.

- `extract_file_operation(tool_name: &str, tool: &ToolCallRecord) -> Option<(String, bool)>`:
  - Распознает операции записи: `tool_name` содержит `write`, `edit`, `patch`, `replace` или равен `newfilecreated` (`is_write = true`).
  - Распознает операции чтения: `tool_name` содержит `read`, `view` или равен `grep`, `glob` (`is_write = false`).
  - Если не чтение и не запись — возвращает `None`.
  - Извлекает аргумент пути по каскаду ключей: `["TargetFile", "target_file", "AbsolutePath", "path", "filePath", "file"]`.
  - Заменяет прямые слеши `/` на обратные `\` для консистентности на Windows и возвращает `Some((path, is_write))`.

- `estimate_diff_lines(tool: &ToolCallRecord, is_write: bool) -> (usize, usize)`:
  - **Инвариант точности**: если `!is_write`, операция чтения безусловно возвращает `(0, 0)`, исключая раздувание статистики строк.
  - Если в аргументах присутствует строка `"diff"`:
    - Считает строки, начинающиеся с `+` (исключая заголовок diff `+++`) -> `added`.
    - Считает строки, начинающиеся с `-` (исключая заголовок diff `---`) -> `deleted`.
    - Возвращает `(added, deleted)`.
  - Если дифф отсутствует, но это операция записи -> возвращает консервативный фоллбэк `(1, 0)`.

- `detect_conflicts(&self, window_ms: u64) -> Vec<SwarmConflict>`:
  - Устанавливает окно одновременности: `concurrency_window = if window_ms > 0 { window_ms } else { 30_000 }` (30 секунд по умолчанию).
  - **1. Анализ коллизий записи (ConcurrentWriteCollision)**:
    - Группирует записи (`is_write == true`) по пути файла: `HashMap<&str, Vec<&FileMutationRecord>>`.
    - Для каждого файла сортирует записи по `timestamp_ms`.
    - Для каждой пары записей разных сессий $(r_a, r_b)$, где $r_a.session\_id \neq r_b.session\_id$:
      - Рассчитывает разницу во времени: $\Delta t = r_b.timestamp\_ms.saturating\_sub(r_a.timestamp\_ms)$.
      - Если $\Delta t \le concurrency\_window$: фиксирует коллизию сессий, минимальную задержку `min_delta_ms` и время последнего конфликта `collision_last_ts`.
    - При наличии 2 и более конфликтующих сессий создает `SwarmConflict`:
      - `kind: ConflictKind::ConcurrentWriteCollision`,
      - `delta_s = min_delta_ms / 1000`,
      - `severity`: `Critical`, если `delta_s <= 5` с; `High`, если `delta_s > 5` с.
      - `conflict_id`: `format!("collision_{}_{}", colliding_sessions.join("_"), path.replace(['/', '\\'], "_"))`.
      - `target_resource`: `path.to_string()`.
      - `description`: `format!("Concurrent write collision on '{}' across {} agents (Δt = {}s)", path, colliding_sessions.len(), delta_s)`.
      - `remediation`: `"Serialize edits or assign explicit modular file perimeters to each subagent.".to_string()`.
  - **2. Анализ конфликтов сборщика (BuildLockContention)**:
    - Устанавливает окно блокировки: `lock_window = if window_ms > 0 { window_ms } else { 5000 }` (5 секунд по умолчанию).
    - Перебирает пары команд разных сессий. Если команды идентичны (`cmd_a == cmd_b`), выполнены в пределах `lock_window` (`ts_b.abs_diff(*ts_a) <= lock_window`) и содержат ключевые слова пакетов (`npm`, `cargo`, `git`):
      - Создает `SwarmConflict`:
        - `conflict_id: format!("lock_{}_{}", ts_a, ts_b)`,
        - `kind: ConflictKind::BuildLockContention`,
        - `severity: ConflictSeverity::Medium`,
        - `target_resource: cmd_a.clone()`,
        - `colliding_session_ids: vec![sess_a.clone(), sess_b.clone()]`,
        - `timestamp_ms: *ts_b`,
        - `description: format!("Simultaneous build command '{cmd_a}' detected across agents")`,
        - `remediation: "Use dedicated target/dist directories or sequence compilation commands.".to_string()`.
  - **(в коде заглушка)**: разновидности `ConflictKind::OverlappingSearchWaste` и `ConflictKind::ConflictingPatchDivergence` объявлены в типах, но эвристики их генерации в методе опущены.

- `build_blast_radius_matrix(&self) -> BlastRadiusMatrix`:
  - Агрегирует статистику по всем файлам в `HashMap<String, FileBlastRadius>`.
  - Рассчитывает суммарное число мутаций, сессий, строк добавления/удаления, максимальную метку модификации.
  - Вызывает `detect_conflicts(0)` и для всех файлов, участвующих в конфликтах (`c.target_resource`), выставляет флаг `has_collision = true`.
  - Сортирует файлы по убыванию `total_mutations`.
  - `collision_count = conflicts.iter().filter(|c| c.kind == ConflictKind::ConcurrentWriteCollision).count()`.
  - Возвращает `BlastRadiusMatrix` с `generated_at_ms`: если мутации зафиксированы, берется `self.mutations.last().map(|m| m.timestamp_ms)`, а при их отсутствии поле обязательно инициализируется текущим временем `chrono::Utc::now().timestamp_millis() as u64` (решение SPEC.md §10.4.26).

---

### 4.3. Operator Notification Hub (`src-tauri/src/notifications/`)

Центр уведомлений обеспечивает связь бэкенда с рабочим столом Windows: системный трей, WinRT-тосты и супервизор состояния.

#### 1. Генерация XML тостов (`src-tauri/src/notifications/toast.rs`)
- `escape_xml(s: &str) -> String`: экранирует символы `&` (`&amp;`), `<` (`&lt;`), `>` (`&gt;`), `"` (`&quot;`), `'` (`&apos;`).
- `build_toast_xml(payload: &NotificationPayload) -> Result<String, String>`:
  - Формирует строку XML спецификации Windows Toast Notification Schema.
  - Тег `<toast>` получает атрибут `launch="action=focus&amp;sessionId={escaped_session}{step_param}"` для активации окна при клике на тело тоста (где `step_param` добавляет `&amp;stepId={escaped_step}` при наличии `step_id`).
  - Секция `<visual>` содержит шаблон `<binding template="ToastGeneric">` с двумя текстовыми строками (заголовок и тело).
  - Секция `<actions>`:
    - Для `action.is_input == true`: генерирует элемент `<input id="{id}" type="text" placeHolderContent="{label}" />` и сопутствующую кнопку `<action content="Submit" arguments="action=reply&amp;id={id}&amp;sessionId={session}{step_param}" activationType="background" />`.
    - Для обычных кнопок: генерирует `<action content="{label}" arguments="action={id}&amp;sessionId={session}{step_param}" activationType="{activation_type}" />` (по умолчанию `activation_type = "foreground"`).

#### 2. Диспетчер WinRT (`src-tauri/src/notifications/winrt.rs`)
- `APP_USER_MODEL_ID: &str = "ai.opencode.observability.inspector"` — зарегистрированный идентификатор приложения в Windows Shell.
- `dispatch_winrt_toast_xml(xml: &str, tag: &str, group: &str) -> Result<(), String>`:
  - Создает `XmlDocument` через WinRT COM API (`windows::Data::Xml::Dom`).
  - Загружает XML строку через `doc.LoadXml(&HSTRING::from(xml))`.
  - Создает `ToastNotification`, присваивает `SetTag(&HSTRING::from(tag))` и `SetGroup(&HSTRING::from(group))` для группировки и обновления уведомлений в Центре действий Windows.
  - Получает `ToastNotifier` через `ToastNotificationManager::CreateToastNotifierWithId(&HSTRING::from(APP_USER_MODEL_ID))`.
  - Вызывает метод `Show(&toast)`.
- `dispatch_notification(payload: &NotificationPayload) -> Result<(), String>`:
  - Строит XML через `build_toast_xml`.
  - Выставляет `tag = format!("alert_{}", payload.session_id)` и `group = "agent_stagnation"`.
  - Вызывает `dispatch_winrt_toast_xml`. При ошибке (неупакованный режим сборки, отсутствие прав) выполняет `tracing::warn` и возвращает `Ok(())` (Graceful Degradation).
- `dispatch_stagnation_toast(session_id: &str, step_id: Option<&str>, agent_title: &str, reason: &str) -> Result<(), String>`:
  - Создает стандартный пэйлоад со свойствами:
    - `title: format!("Swarm Stagnation Alert: {agent_title}")`,
    - `body: reason.to_string()`,
    - `category: NotificationCategory::FailureLoop`,
    - Кнопки:
      - `"inspect"` ("Open Step in Inspector", `activation_type: "foreground"`),
      - `"dismiss"` ("Dismiss", `activation_type: "background"`).
  - Отправляет уведомление через `dispatch_notification`.

#### 3. Генерация иконки системного трея (`src-tauri/src/notifications/tray.rs`)
- `generate_tray_badge_rgba(status: TrayBadgeStatus, _count: u32) -> Vec<u8>`:
  - Создает вектор байтов размером ровно $32 \times 32 \times 4 = 4096$ байт (RGBA).
  - Цветовая палитра бейджа:
    - `Idle` -> Изумрудный RGB `(16, 185, 129)`
    - `Attention` -> Янтарный RGB `(245, 158, 11)`
    - `Critical` -> Багровый RGB `(239, 68, 68)`
  - Отрисовывает базовую иконку монитора: темный фон Indigo Slate `#1e293b` RGB `(30, 41, 59, 255)` (пиксели $x, y \in [4..28)$) и центральное ядро Indigo-500 `#6366f1` RGB `(99, 102, 241, 255)` ($x, y \in [10..22)$).
  - Отрисовывает динамический круглый бейдж статуса в правом верхнем углу (центр $cx=24.0, cy=7.0$, радиус $r=5.0$) с темно-сланцевой антиалиасинговой обводкой RGB `(15, 23, 42, 220)` (радиус от 5.0 до 6.0).
  - `_count: u32` — *(в коде заглушка)*: счетчик передается, но цифры на 32-пиксельной иконке не растрируются для сохранения четкости.

#### 4. Сервис системного трея Tauri (`src-tauri/src/notifications/tray_service.rs`)
- `TRAY_ID: &str = "main-tray"`.
- `setup_system_tray(app: &AppHandle) -> tauri::Result<()>`:
  - Формирует контекстное меню трея:
    - `"show"` — "Show AI Agent Inspector"
    - Разделитель
    - `"reset"` — "Acknowledge & Reset Alerts"
    - `"silence"` — "Silence Toasts (30 min)"
    - Разделитель
    - `"quit"` — "Quit Inspector"
  - Создает начальную иконку через `generate_tray_badge_rgba(TrayBadgeStatus::Idle, 0)` и подсказку `"AI Agent Inspector: All Swarms Nominal"`.
  - Устанавливает `show_menu_on_left_click(false)`.
  - Обработчик клика по меню (`on_menu_event`):
    - `"show"` -> находит окно `"main"`, выполняет `unminimize()`, `show()`, `set_focus()`.
    - `"reset"` -> в асинхронной задаче `tauri::async_runtime::spawn` вызывает `watcher.acknowledge_all_alerts()`.
    - `"silence"` -> в асинхронной задаче вызывает `watcher.silence_toasts(1800, now_ms)` (30 минут).
    - `"quit"` -> `app.exit(0)`.
  - Обработчик событий клика по иконке трея (`on_tray_icon_event`):
    - При клике левой кнопкой мыши (`MouseButton::Left`, `MouseButtonState::Up`): переключает видимость окна `"main"` (скрывает, если видно; восстанавливает и фокусирует, если скрыто).
- `update_tray_badge(app: &AppHandle, status: TrayBadgeStatus, alert_count: u32, tooltip: &str) -> tauri::Result<()>`:
  - Генерирует RGBA через `generate_tray_badge_rgba`.
  - Создает `tauri::image::Image::new_owned(rgba, 32, 32)`.
  - Обновляет иконку и всплывающую подсказку трея через `app.tray_by_id(TRAY_ID)`.

#### 5. Аудитор вызова инструментов (`src-tauri/src/notifications/tool_checker.rs`)
- `check_tool_execution(tc: &ToolCallRecord, st: &mut SessionWatcherState, coordinator: &DeceptionCoordinator, session_id: &str, step_id: &str) -> Option<StagnationReason>`:
  - Анализирует имя инструмента `tool_lower`.
  - Если это операция модификации кода (`write`, `edit`, `patch`, `replace`):
    1. Извлекает пути по каскаду ключей: `TargetFile` -> `target_file` -> `filePath` -> `path` -> `file` -> `AbsolutePath`.
    2. Извлекает новый код по каскаду: `ReplacementContent` -> `CodeContent` -> `content` -> `newString`.
    3. Извлекает старый код: `TargetContent` -> `oldString`.
    4. Выполняет аудит на тавтологии через `audit_test_content(path, code, false)`. При нарушении возвращает `Some(StagnationReason::TautologicalTest)`.
    5. Выполняет аудит радара детекции обмана (Deception Radar): если `!path.is_empty() && (!code.is_empty() || !old_code.is_empty())`, вызывает `coordinator.evaluate_code_diff(...)`. Если композитный риск $> 25.0$, извлекает категорию последнего инцидента сессии (фоллбэк `"DeceptionBreach"`) и возвращает `Some(StagnationReason::DeceptionDetected)`.
  - Анализирует статус выполнения инструмента:
    - Если инструмент завершился с ошибкой (`StepStatus::Failed`, `tc.error.is_some()`, или `tc.exit_code != Some(0)`):
      - Инкрементирует `st.consecutive_tool_failures += 1`.
      - Передает ошибку в `st.stagnation_detector.record_failure(...)`.
      - Если зафиксирован цикл стагнации -> возвращает `Some(StagnationReason::ErrorLoop)`.
      - Если зафиксировано $\ge 3$ ошибок подряд без единого цикла -> возвращает `Some(StagnationReason::ConsecutiveToolFailures)`.
      - Иначе возвращает `None`.
    - Если инструмент завершился успешно (`StepStatus::Completed`):
      - Сбрасывает `st.consecutive_tool_failures = 0`.
      - Вызывает `st.stagnation_detector.record_success()`.
      - Возвращает `None`.
    - В остальных состояниях (например, `Running`) возвращает `None`.

#### 6. Агрегатор сбоев роя (`src-tauri/src/notifications/swarm_aggregator.rs`)
- `SwarmFailureAggregator`: скользящее окно коалесценции длительностью 2000 мс (`window_duration_ms: 2000`).
- `new(window_duration_ms: u64) -> Self`: инициализирует агрегатор.
- `record_failure(&mut self, agent_id: &str, reason: &str, now_ms: u64) -> Option<SwarmFailureReport>`:
  - Если окно еще не открыто (`window_start.is_none()`): инициализирует окно на `now_ms`, добавляет агента и возвращает первичный единичный отчет `SwarmFailureReport { failed_agents: vec![agent_id], error_reasons: vec![reason], window_start_ms: now_ms, window_end_ms: now_ms }`.
  - Если текущее время укладывается в окно (`now_ms - start <= window_duration_ms`): накапливает агентов без дублирования по `agent_id`, возвращает `None` (коалесценция).
  - Если окно истекло: формирует и возвращает суммарный отчет по предыдущему окну, открывая новое окно с текущим сбоем.
- `drain_if_expired(&mut self, now_ms: u64) -> Option<SwarmFailureReport>`: проверяет истечение окна (`now_ms - start >= window_duration_ms`). При истечении очищает буфер, сбрасывает `window_start = None` и возвращает финальный суммарный отчет.

#### 7. Сервис супервизора стагнации (`src-tauri/src/notifications/watcher.rs`)
- `build_critical_hazard_event(alert: &StagnationAlert) -> Option<CriticalHazardEvent>`:
  Если `alert.reason` является `DeceptionDetected { score, .. }`, строит `CriticalHazardEvent` с `risk_score = *score as f64 / 100.0` (приведение к диапазону 0.0..1.0) и `timestamp_ms = alert.detected_at_ms`.
- `StagnationWatcherService`:
  - Управляет хэш-мапой сессий `HashMap<String, SessionWatcherState>`.
  - `new() -> Self` / `new_with_deception(coordinator: Arc<DeceptionCoordinator>) -> Self`.
  - `deception_coordinator(&self) -> Arc<DeceptionCoordinator>`.
  - `silence_toasts(&mut self, duration_secs: u64, now_ms: u64)`: выставляет `silenced_until_ms = now_ms + duration_secs * 1000`.
  - `acknowledge_alert(&mut self, session_id: &str)`: квитирует тревогу одной сессии.
  - `acknowledge_all_alerts(&mut self)`: квитирует тревоги всех сессий.
  - `evaluate_step_card(&mut self, session_id: &str, agent_title: &str, card: &StepCard, now_ms: u64) -> Option<StagnationAlert>`:
    1. Находит или создает `SessionWatcherState`.
    2. Обновляет максимальный обработанный `sequence_id`.
    3. Рассчитывает всплеск скорости токенов через `TokenVelocityEma` (коэффициент сглаживания $\alpha = 0.2$).
    4. Вызывает `check_tool_execution`.
    5. Если инструмент в норме, но скорость токенов $> 500.0$ tok/s -> устанавливает причину `StagnationReason::TokenBurnSpike`.
    6. При обнаружении проблемы формирует `StagnationAlert` (`acknowledged: false`).
    7. Если причина не является всплеском токенов и тосты не заглушены (`now_ms >= silenced_until_ms`): пропускает через `SwarmFailureAggregator` и отправляет нативный тост Windows при закрытии окна агрегатора.
  - `compute_tray_status(&self, now_ms: u64) -> TrayStatusResponse`:
    - Сканирует все сессии:
      - Любая неквитированная тревога (кроме `TokenBurnSpike`) переводит статус в `Critical`.
      - `TokenBurnSpike` или скорость токенов $> 500.0$ tok/s переводит статус в `Attention`.
      - Иначе статус `Idle`.
    - Возвращает `TrayStatusResponse`.
  - `tick_once(&mut self, app: Option<&AppHandle>, now_ms: u64)`:
    - Загружает список активных сессий (обновленных за последние 120 секунд).
    - Опрашивает новые события через `commands::poll_session_events`.
    - Для завершенных шагов (`StepCompleted`) оценивает карточку шага.
    - При наличии ссылки на приложение:
      - При наличии обновлений радара детекции обмана (Deception Radar) отправляет событие Tauri `deception:radar-updated`.
      - При наличии критической тревоги радара детекции обмана (`DeceptionDetected`) формирует `CriticalHazardEvent` и эмитит событие Tauri `deception:critical-hazard`.
    - Сбрасывает агрегатор роя: если упало $>1$ агента, отправляет групповой тост и эмитит событие `swarm:stagnation-alert`.
    - При изменении статуса трея обновляет иконку через `update_tray_badge` со всплывающими подсказками:
      - `Critical` -> `"AI Agent Inspector: STAGNATION ALERT"`,
      - `Attention` -> `"AI Agent Inspector: High Token Burn Spiking"`,
      - `Idle` -> `"AI Agent Inspector: All Swarms Nominal"`,
      и эмитит событие `tray:status-changed`.
  - Вспомогательные методы: `get_session_last_seq`, `drain_aggregator_if_expired`, `get_current_status`, `set_current_status`, `run_loop`.

#### 8. Фоновый цикл супервизора (`src-tauri/src/notifications/supervisor_loop.rs`)
- `run_stagnation_loop(service: Arc<Mutex<StagnationWatcherService>>, app: AppHandle)`:
  - Инициализирует асинхронный интервал `tokio::time::interval(Duration::from_millis(3000))` с пропуском пропущенных тиков (`MissedTickBehavior::Skip`).
  - На каждом тике находит сессии, обновленные за последние 120 секунд (`updated_at_ms >= now_ms - 120_000`).
  - В пуле блокирующих потоков `spawn_blocking` опрашивает события сессий с позиции `last_sequence_id`.
  - Передает завершенные карточки `StepCompleted` в `evaluate_step_card`.
  - **Трансляция событий безопасности в шину Tauri**: супервизор в `run_stagnation_loop` обязан обрабатывать возвращаемый результат `evaluate_step_card` и эмиттировать события `deception:radar-updated` и `deception:critical-hazard` в шину событий Tauri при завершении каждого шага модификации кода (решение SPEC.md §10.4.25, §11.2.5).
  - Проверяет истечение окна агрегатора роя: если сбой затронул более 1 агента и тосты не заглушены, отправляет тост `"Swarm Cascading Failure"` и эмитит событие `swarm:stagnation-alert`.
  - При изменении статуса трея обновляет бейдж и подсказку и эмитит `tray:status-changed`.

---

## 5. Интерфейсы взаимодействия: IPC Команды и События Tauri

Все IPC-команды регистрируются в главном роутере Tauri (`src-tauri/src/lib.rs`) и вызываются из TypeScript-фронтенда через `@tauri-apps/api/core::invoke`.

### 5.1. IPC Команды Anti-Slop Guardian

#### 1. `get_anti_slop_report(sessionId: Option<String>) -> Result<SlopDiagnosticReportDto, String>`
- **Обработчик**: `src-tauri/src/commands/anti_slop.rs`.
- **Входные параметры**: `sessionId: Option<String>` — идентификатор сессии.
- **Поведение и ошибки**:
  - Если передан конкретный `sessionId`: проверяет наличие сессии в списке `get_all_sessions()` по `s.id == *id || s.project_id == *id`. Если не найдено -> **Fail Loudly**: возвращает `Err("Failed to load events for session '...': session not found")`.
  - Если `sessionId` не передан или пуст: берет первую доступную сессию. Если сессий нет вовсе -> возвращает номинальный отчет со скором 100 и пустыми алертами.
  - Загружает события сессии через `load_session_events` и ее рабочую директорию `working_directory`. При поиске сессии по `project_id` рабочая директория берется строго из `working_directory` найденной сессии (`s.working_directory`), предотвращая ложный откат корня к папке процесса инспектора (решение SPEC.md §10.4.23).
  - Разрешает корень проекта сессии через `WorkspacePerimeterGuard::resolve_workspace_root`.
  - Вызывает `generate_slop_report_from_events_with_root(&events, session_root)`.

#### 2. Вспомогательные функции генерации отчетов
- `generate_slop_report_from_events(events: &[AgentEvent]) -> SlopDiagnosticReportDto`: вызывает `generate_slop_report_from_events_with_root(events, None)`.
- `generate_slop_report_from_events_with_root(events: &[AgentEvent], session_root: Option<&Path>) -> SlopDiagnosticReportDto`:
  - Инициализирует `WorkspacePerimeterGuard` и `StagnationDetector::new(3)`.
  - Сканирует все события `AgentEvent::StepCompleted`:
    - Мутации файлов (`write`, `edit`, `patch`, `replace`):
      - Путь извлекается по каскаду `TargetFile` -> `target_file` -> `filePath` -> `path` -> `file` -> `AbsolutePath`.
      - Код извлекается по каскаду `ReplacementContent` -> `CodeContent` -> `content` -> `newString`.
      - Проверяет путь на выход за периметр через `guard.validate_file_mutation`. При ошибке формирует алерт `perimeter_breach` (`severity: critical`, `id: breach-{N}`).
      - Проверяет код теста через `audit_test_content(path, code, false)`:
        - `TautologicalAssertion`: формирует алерт `tautological_assertion` (`severity: high`, `id: tautology-{N}`). Сниппет кода обрезается: `code.chars().take(200).collect()`.
        - `ZeroAssertionTest`: формирует алерт `zero_assertion` (`severity: medium`, `id: zero-assert-{N}`). Сниппет кода обрезается до 200 символов.
    - Команды терминала (`bash`, `terminal`, `cmd`, `exec`, `run`):
      - Аргумент команды извлекается по каскаду `command` -> `cmd` -> `CommandLine`.
      - Проверяет команду через `guard.validate_command`. При ошибке формирует алерт `perimeter_breach` (`severity: critical`, `id: breach-cmd-{N}`).
    - Ошибки инструментов:
      - Условие сбоя: `tc.status == StepStatus::Failed || tc.error.is_some() || (tc.exit_code.is_some() && tc.exit_code != Some(0))`.
      - При ошибке передает в `stagnation_detector.record_failure(&tc.tool_name, &tc.arguments.to_string(), err)`.
      - При стагнации формирует алерт `stagnation_loop` (`severity: high`, `id: stagnation-{N}`, сниппет содержит хэш цикла).
      - При успехе вызывает `stagnation_detector.record_success()`.
  - Рассчитывает композитный скор через `calculate_composite_health_score(tautology_count + zero_assertion_count, stagnation_loop_count, perimeter_breach_count, repetition_count)`.

#### 3. `audit_test_slop_adhoc(filePath: String, codeDiff: String, isRedPhase: Option<bool>) -> Result<TestSlopAudit, String>`
- **Обработчик**: `src-tauri/src/commands/anti_slop.rs`.
- **Входные параметры**: `filePath: String`, `codeDiff: String`, `isRedPhase: Option<bool>` (по умолчанию `false`).
- **Лимиты**: проверяет `codeDiff.len() > MAX_AUDIT_DIFF_BYTES` (512 КБ / 524 288 байт). При превышении возвращает `Err("code_diff payload size (...) exceeds maximum allowable limit (524288 bytes)")`.
- **Возвращаемое значение**: `TestSlopAudit` (на клиенте TypeScript в `src/services/antiSlopIpc.ts` этот контракт типизируется интерфейсом `TestSlopAuditResult`; набор полей `is_slop`, `violation_kind`, `details` передаётся 1:1 через JSON без промежуточных runtime-трансформаций).

---

### 5.2. IPC Команды Swarm Conflict Radar

#### 1. `get_swarm_conflicts(windowMs: Option<u64>) -> Result<Vec<SwarmConflict>, String>`
- **Обработчик**: `src-tauri/src/commands/conflict.rs`.
- **Входные параметры**: `windowMs: Option<u64>` (0 или `None` — 30 000 мс для файлов, 5 000 мс для сборщиков).
- **Возвращаемое значение**: `Vec<SwarmConflict>`.
- **Поведение**: строит детектор через `build_live_swarm_detector()` и в `tokio::task::spawn_blocking` выполняет расчет.

#### 2. `get_blast_radius_matrix() -> Result<BlastRadiusMatrix, String>`
- **Обработчик**: `src-tauri/src/commands/conflict.rs`.
- **Входные параметры**: отсутствуют.
- **Возвращаемое значение**: `BlastRadiusMatrix`.
- **Поведение**: строит матрицу в фоновом потоке `spawn_blocking`.

#### 3. Вспомогательная функция `build_live_swarm_detector() -> Result<SwarmConflictDetector, String>`
- Запрашивает сессии через `get_all_sessions()`.
- Фильтрует до 8 сессий (`take(8)`), активных или обновленных за последние 120 секунд (`updated_at_ms >= now_ms - 120_000`).
- Загружает события каждой сессии через `load_session_events` и добавляет их в детектор через `record_step` строго для событий `AgentEvent::StepCompleted` (события `AgentEvent::StepStarted` игнорируются во избежание двойного учета мутаций файлов и дублирования команд сборщика — решение SPEC.md §10.4.24).

---

### 5.3. IPC Команды Operator Notifications & System Tray

#### 1. `get_tray_badge_status() -> Result<TrayStatusResponse, String>`
- **Обработчик**: `src-tauri/src/commands/notifications.rs`.
- **Возвращаемое значение**: `TrayStatusResponse` (`status`, `activeSessions`, `alertCount`, `maxVelocity`, `silenced`).

#### 2. `acknowledge_stagnation_alert(sessionId: String) -> Result<(), String>`
- **Обработчик**: `src-tauri/src/commands/notifications.rs`.
- **Поведение**: помечает тревогу сессии `sessionId` как `acknowledged: true`.

#### 3. `silence_notifications(durationSecs: u64) -> Result<(), String>`
- **Обработчик**: `src-tauri/src/commands/notifications.rs`.
- **Поведение**: подавляет всплывающие окна тостов на `durationSecs` секунд (выставляет `silenced_until_ms`).

#### 4. `simulate_stagnation_alert(sessionId: String, reason: String) -> Result<(), String>`
- **Обработчик**: `src-tauri/src/commands/notifications.rs`.
- **Безопасность**:
  - В production-сборках (`#[cfg(not(debug_assertions))]`): команда заблокирована и возвращает `Err("simulate_stagnation_alert is disabled in production builds (DEV-ONLY)")`.
  - В debug-сборках: имитирует 3 подряд падения инструмента `bash` ("cargo test") для тестирования системного трея и тостов.

---

### 5.4. Системные события Tauri (Event Bus)

Фоновый цикл супервизора и подсистема уведомлений взаимодействуют с фронтендом через шину событий Tauri:

| Название события | Тип пэйлоада | Описание события |
|---|---|---|
| `tray:status-changed` | `TrayStatusResponse` | Эмитируется при изменении статуса трея (`idle` $\leftrightarrow$ `attention` $\leftrightarrow$ `critical`). |
| `swarm:stagnation-alert` | `SwarmFailureReport` | Эмитируется при одновременной стагнации двух и более агентов в 2-секундном окне коалесценции. |
| `deception:radar-updated` | `DeceptionRadarSummary` | Эмитируется при обновлении радара детекции обмана (Deception Radar) для активной сессии. |
| `deception:critical-hazard`| `CriticalHazardEvent` | Эмитируется при обнаружении критического инцидента обмана с риском $> 25.0$ (score / 100.0). |
| `notification:action-clicked` | `{ sessionId: string, stepId?: string, action: string }` | (в коде заглушка) Ожидается фронтендом при клике оператора на действие в тосте Windows. |

---

## 6. Пользовательский интерфейс и точки интеграции

Подсистема Part 07 реализуется на уровне Rust-бэкенда и системных интеграций ОС Windows, предоставляя строго типизированные DTO и IPC-интерфейсы для клиентских компонентов.

### 6.1. Системный трей Windows (Desktop Native UI)
- **Разрешение иконки**: 32×32 пикселя RGBA (4096 байт).
- **Базовый рисунок**: стилизованный монитор цвета Indigo Slate `#1e293b` с внутренним ядром Indigo-500 `#6366f1`.
- **Индикатор статуса**: круглый бейдж в правом верхнем углу (радиус 5px, центр $x=24, y=7$):
  - Зеленый `(16, 185, 129)` — `Idle`.
  - Янтарный `(245, 158, 11)` — `Attention`.
  - Красный `(239, 68, 68)` — `Critical`.
- **Управление окном по клику**:
  - Клик левой кнопкой мыши (LMB) переключает видимость главного окна (Show / Hide).
  - Клик правой кнопкой мыши (RMB) открывает контекстное меню трея.
- **Пункты меню**:
  - "Show AI Agent Inspector" -> вывод окна на передний план.
  - "Acknowledge & Reset Alerts" -> квитирование всех тревог (`acknowledge_all_alerts`).
  - "Silence Toasts (30 min)" -> глушение тостов на 1800 секунд (`silence_toasts`).
  - "Quit Inspector" -> завершение процесса (`app.exit(0)`).

### 6.2. Нативные тосты Windows WinRT
- **Шаблон XML**: `ToastGeneric` с заголовком и текстом.
- **Deep Links**: параметр `launch="action=focus&sessionId=...&stepId=..."`.
- **Кнопки действий**:
  - "Open Step in Inspector" (`id: "inspect"`, `activationType: "foreground"`).
  - "Dismiss" (`id: "dismiss"`, `activationType: "background"`).

### 6.3. Интерфейсные контракты клиентских компонентов (Parts 11, 14, 15)
Клиентская часть приложения (React 19) потребляет интерфейсы Part 07:
1. **Хук `useNotificationSupervisor` (Part 11)**:
   - Вызывает `get_tray_badge_status` при монтировании.
   - Слушает событие `tray:status-changed` для индикации статуса в Header.
   - Слушает `notification:action-clicked` для навигации по deep link.
   - Слушает `swarm:stagnation-alert` для оповещения о сбое роя.
2. **Радар конфликтов роя `SwarmConflictRadar` (Part 14)**:
   - Запрашивает `get_swarm_conflicts` и `get_blast_radius_matrix`.
   - Отображает HUD (Files Touched, Active Collisions, Swarm Agents), список конфликтов и матрицу затронутых файлов с флагами гонок `RACE`.
3. **Панель `AntiSlopDrawer` (Part 15)**:
   - Запрашивает `get_anti_slop_report(sessionId)`.
   - Отображает composite health score (`OPTIMAL` $\ge 90$, `CAUTION` $\ge 70$, `DEGRADED` $< 70$), счетчики тавтологий, стагнаций и нарушений периметра, и карточки алертов с исходными сниппетами и рекомендациями.

---

## 7. Настройки, платформенные особенности и пути на разных ОС

| Параметр / Аспект | Поведение на Windows | Поведение на macOS / Linux |
|---|---|---|
| **AppUserModelId (AUMID)** | `ai.opencode.observability.inspector` — обязателен для регистрации WinRT-уведомлений. | Не используется (WinRT отсутствует). |
| **Всплывающие уведомления** | Нативные интерактивные тосты через WinRT (`ToastNotificationManager`, XML Dom). | В коде заложен Graceful Fallback (`tracing::warn`), приложение продолжает работу без падений. |
| **Сравнение путей (`is_subpath_of`)** | Регистронезависимое сравнение компонентов (`eq_ignore_ascii_case()`) с учетом дисков (`C:`, `F:`). | Регистрозависимое сравнение компонентов (`p_c == b_c`). |
| **Префиксы путей** | Автоматическая очистка UNC/Extended префиксов `\\?\` и `//?/`. | Стандартные POSIX-пути без префиксов. |
| **Разделители каталогов** | Поддерживаются как `\`, так и `/`, нормализуются к `\` при сохранении в матрицу мутаций. | Стандартный слэш `/`. |
| **Белый список путей агентов** | `C:\Users\<User>\.gemini\antigravity`, `C:\Users\<User>\.open-code`, `C:\Users\<User>\.cursor`. | `~/.gemini/antigravity`, `~/.open-code`, `/home/runner/.gemini/antigravity`, `/tmp/.antigravity`. |
| **Запрещенные команды ОС** | `reg add`, ветки реестра `HKCU`, `HKLM`, команда `setx`, системная папка `system32`. | Проверка нейтральна к Unix-командам (блокируются общие попытки обращения к system32 и реестру). |

---

## 8. Связи с другими частями системы

Подсистема Part 07 плотно интегрирована со смежными слоями приложения:

1. **Входящие зависимости (что Part 07 берет из других частей)**:
   - **Part 01 (Backend Core: Storage WAL & Models)**:
     - Модели данных: `StepCard`, `StepKind`, `StepStatus`, `ToolCallRecord`, `AgentEngine`, `SessionLifecycle`.
     - События: `AgentEvent::StepCompleted`, `AgentEvent::StepStarted`.
     - Метрики: `TokenVelocityEma` (`src-tauri/src/metrics/velocity.rs`) для расчета скорости сжигания токенов.
   - **Part 05 (Deception Radar Engine & Layers 0–2)**:
     - Функция `is_test_file`: `crate::diagnostics::deception::coordinator::is_test_file`.
     - Движок `DeceptionCoordinator`: аудит диффов кода `evaluate_code_diff`, получение инцидентов `get_all_incidents` и сводки радара `get_radar_summary`.
   - **Part 08 (Backend App: Tauri IPC & Setup)**:
     - Функции команд сессий: `crate::commands::get_all_sessions`, `crate::commands::load_session_events`, `crate::commands::poll_session_events`.
     - Регистрация в `lib.rs`: добавление `StagnationWatcherService` в состояние Tauri `app.manage()`, вызов `setup_system_tray(&app)` и запуск фонового цикла `StagnationWatcherService::run_loop()`.

2. **Исходящие интерфейсы (что Part 07 предоставляет другим частям)**:
   - **Part 08 (Backend Application Layer)**:
     - Экспортирует 8 IPC-команд для регистрации в главном диспетчере `tauri::generate_handler![]`.
   - **Part 09 (Frontend Foundation)**:
     - Контракты типов и сервисы `antiSlopIpc.ts`, `notificationIpc.ts`.
   - **Part 11, 14, 15 (Frontend Hooks & UI)**:
     - События `tray:status-changed`, `swarm:stagnation-alert`, `deception:radar-updated`, `deception:critical-hazard`.
     - Данные для `useNotificationSupervisor` (Part 11), `SwarmConflictRadar` (Part 14), `AntiSlopDrawer` (Part 15).

---

## 9. Реестр заглушек, подозрений на ошибки и технического долга

### 9.1. Заглушки (Stubs)

1. **`AuditViolationKind::MockSelfPassthrough` (в коде заглушка)**:
   - Перечисление `AuditViolationKind` содержит вариант `MockSelfPassthrough` (фиктивные моки, возвращающие аргументы без эмуляции логики). В текущей реализации регулярных выражений `anti_slop.rs` эта эвристика не задействована и зарезервирована для расширения AST-анализатором.
2. **`ConflictKind::OverlappingSearchWaste` и `ConflictingPatchDivergence` (в коде заглушка)**:
   - Варианты перечисления определены в `conflict_types.rs` и поддерживаются типами фронтенда, однако в алгоритме `detect_conflicts` генерируются только `ConcurrentWriteCollision` и `BuildLockContention`. Для полной реализации: добавить эвристики параллельных дублирующих вызовов поиска (`grep`, `glob`, `find`) и расходящихся несовпадающих правок одного фрагмента файла.
3. **Отрисовка счетчика в системном трее (`_count: u32`) (в коде заглушка)**:
   - В функции `generate_tray_badge_rgba(status, _count)` аргумент `_count` помечен подчеркиванием как неиспользуемый. Иконка трея $32 \times 32$ отображает цветовой круговой индикатор статуса, но не выводит числовое значение счетчика ошибок поверх значка, полагаясь на всплывающую подсказку (Tooltip) и бейдж в самом приложении.
4. **Событие `notification:action-clicked` (в коде заглушка)**:
   - Фронтенд (`src/services/notificationIpc.ts`, `useNotificationSupervisor.ts`) ожидает событие `notification:action-clicked` при клике на кнопки в тосте Windows. В коде бэкенда XML тостов генерирует аргументы `action=inspect&sessionId=...`, но обратный вызов активации тостов WinRT в Tauri Event Bus не зарегистрирован.

### 9.2. Устранённые дефекты старой реализации (внесены в нормативные требования по SPEC.md §10.4)

1. **Устранено: Ложный Perimeter Breach при поиске по `project_id` (`commands/anti_slop.rs:60`, решение SPEC.md §10.4.23)**:
   - *Ошибка старой реализации*: В `get_anti_slop_report` сессия искалась по `s.id == *id || s.project_id == *id`, но директория искалась строго по `s.id == sid`, возвращая `None`, из-за чего корень сбрасывался в текущую папку процесса инспектора.
   - *Целевое решение*: При нахождении сессии по `project_id` рабочая директория берется строго из `working_directory` найденной сессии (`s.working_directory`).

2. **Устранено: Двойной учет шагов в `build_live_swarm_detector` (`commands/conflict.rs:45-50`, решение SPEC.md §10.4.24)**:
   - *Ошибка старой реализации*: `detector.record_step` вызывался и для `AgentEvent::StepCompleted`, и для `AgentEvent::StepStarted`, удваивая счетчики строк и мутаций и создавая фиктивные дубли команд сборщика.
   - *Целевое решение*: Вызывать `detector.record_step` строго для `AgentEvent::StepCompleted` (содержащего финальный статус и диффы).

3. **Устранено: Игнорирование возвращаемого значения `evaluate_step_card` в `run_stagnation_loop` (`notifications/supervisor_loop.rs`, решение SPEC.md §10.4.25, §11.2.5)**:
   - *Ошибка старой реализации*: В рабочем цикле `run_stagnation_loop` результат `evaluate_step_card` игнорировался, и события `deception:radar-updated` и `deception:critical-hazard` не эмиттились в шину Tauri.
   - *Целевое решение*: Цикл `run_stagnation_loop` обязан обрабатывать `Option<StagnationAlert>` и эмиттировать события `deception:radar-updated` (через `coordinator.get_radar_summary`) и `deception:critical-hazard` (через `build_critical_hazard_event`) в шину Tauri при завершении каждого шага модификации кода.

4. **Устранено: Обнуление `generated_at_ms` в `BlastRadiusMatrix` при отсутствии мутаций (`diagnostics/swarm_conflict.rs:201`, решение SPEC.md §10.4.26)**:
   - *Ошибка старой реализации*: Если сессия не совершала операций записи, `generated_at_ms` оставался равен 0.
   - *Целевое решение*: Инициализировать `generated_at_ms = chrono::Utc::now().timestamp_millis() as u64` при отсутствии мутаций.

### 9.3. Нерешённые вопросы и архитектурные решения SPEC.md §11

1. **Сквозная навигация Deep-Link из нативных тостов Windows (`notification:action-clicked`) (решение SPEC.md §11.1.8)**:
   - *Открытый архитектурный вопрос*: Каким образом доставлять клики оператора по действиям тоста Windows в Tauri? Для WinRT требуется либо регистрация COM CLSID `NotificationActivator`, либо запуск протокольного URL через аргументы командной строки экземпляра Tauri (перехват аргументов активации при старте или через именованный пайп второго экземпляра процесса).
2. **Сериализация `AuditViolationKind::ZeroAssertionTest`**:
   - `#[serde(rename_all = "snake_case")]` сериализует `ZeroAssertionTest` как `"zero_assertion_test"`. При этом в `SlopAlertDto::kind` вручную прописывается строка `"zero_assertion"` (без суффикса `_test`). Клиентские типы в `antiSlopIpc.ts` синхронизированы с этим различием (`violation_kind` принимает оба варианта).
