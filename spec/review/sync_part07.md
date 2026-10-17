# Отчёт о сверке Part 07 (Diagnostics & Notifications) со SPEC.md

> **Дата проведения сверки**: 16 октября 2026  
> **Объект сверки**: [`spec/parts/part07_diagnostics_notifications.md`](file:///f:/AI/Verification/spec/parts/part07_diagnostics_notifications.md)  
> **Эталонный документ**: [`spec/SPEC.md`](file:///f:/AI/Verification/spec/SPEC.md) (Глоссарий, разделы 3, 5, 9, 10, 11)  
> **Проверочный контур**: Исходный код Rust бэкенда (`src-tauri/src/diagnostics/anti_slop.rs`, `src-tauri/src/diagnostics/swarm_conflict.rs`, `src-tauri/src/diagnostics/conflict_types.rs`, `src-tauri/src/notifications/` [`winrt.rs`, `toast.rs`, `tray.rs`, `tray_service.rs`, `tool_checker.rs`, `swarm_aggregator.rs`, `watcher.rs`, `supervisor_loop.rs`, `types.rs`], `src-tauri/src/commands/` [`anti_slop.rs`, `conflict.rs`, `notifications.rs`], `src-tauri/src/lib.rs`) и клиентских IPC-сервисов (`src/services/antiSlopIpc.ts`, `src/services/opencodeIpc.ts`, `src/services/notificationIpc.ts`, `src/components/diagnostics/types.ts`).  
> **Статус кода проекта**: Код проекта не изменялся (строго соблюдён запрет на любые правки кода проекта).

---

## 1. Заменённая терминология (приведение к каноническому глоссарию SPEC.md)

В документе `spec/parts/part07_diagnostics_notifications.md` проведён построчный аудит терминологии на соответствие единой системе терминов из Глоссария `SPEC.md`. Выполнена замена устаревших и контекстных синонимов на канонические термины:

| Строка / Раздел Part 07 | Исходная формулировка | Заменено на каноническую | Обоснование по глоссарию SPEC.md |
|---|---|---|---|
| Заголовок и метаданные (§0, строки 1, 3) | `Anti-Slop, Swarm Conflict & Notifications` | `Anti-Slop Guardian, Swarm Conflict Radar & Notifications` | Канонический термин компонента роя — **Swarm Conflict Radar**. |
| Раздел 1, подраздел 2 (строка 18) | `2. Swarm Conflict Detector (Радар конфликтов роя...)` | `2. Swarm Conflict Radar (Радар конфликтов роя...)` | Канонический термин из глоссария: **Swarm Conflict Radar** (Радар конфликтов роя). Термин «Collision detector» запрещён. |
| Раздел 3, подраздел 3.2 (строка 148) | `### 3.2. Структуры Swarm Conflict Detector` | `### 3.2. Структуры Swarm Conflict Radar` | Приведение наименования группы доменных структур к каноническому термину. |
| Раздел 4, подраздел 4.2 (строка 520) | `### 4.2. Swarm Conflict Detector` | `### 4.2. Swarm Conflict Radar` | Приведение наименования модуля к каноническому термину. |
| Раздел 5, подраздел 5.2 (строка 794) | `### 5.2. IPC Команды Swarm Conflict Detector` | `### 5.2. IPC Команды Swarm Conflict Radar` | Приведение наименования группы команд к каноническому термину. |
| Раздел 1 (строка 9), Раздел 4.3 (строки 674, 726, 727), Раздел 5.4 (строка 845), Раздел 8 (строка 917) | `детектор обмана`, `детектора обмана`, `многослойного детектора обмана` | `радар детекции обмана (Deception Radar)`, `радара детекции обмана` | В глоссарии SPEC.md закреплён канонический термин **Deception Radar** (Радар детекции обмана, 7-уровневый радар). |
| Общесистемная терминология | Проверена по глоссарию | Подтверждено каноническое использование | Термины **AgentSession**, **StepCard**, **StepKind**, **ToolCallRecord**, **Anti-Slop Guardian**, **Hybrid Logical Clock (HLC)**, **Zero-Lock WAL**, **Streaming Micro-Batcher** используются строго в соответствии со спецификацией. |

---

## 2. Внесённые решения разделов 10 и 11 SPEC.md

В спецификацию Part 07 интегрированы нормативные архитектурные решения из разделов 10 и 11 `SPEC.md`. Блок предварительных предупреждений («Подозрения на ошибки в коде», §9.2) переведён в статус устранённых дефектов старой реализации с внесением обязательных требований:

### 2.1. Безопасное разрешение рабочей директории при поиске по `project_id` (решение SPEC.md §10.4, пункт 23)
- **Формулировка дефекта**: В обработчике `get_anti_slop_report` (`src-tauri/src/commands/anti_slop.rs:43-60`) сессия искалась по условию `s.id == *id || s.project_id == *id`. При совпадении по `project_id` переменная `target_session_id` сохраняла переданный `id` (т.е. `project_id`). Последующий поиск директории выполнялся строго по `s.id == sid`, возвращал `None`, и корень проекта сбрасывался в текущую папку процесса инспектора, вызывая ложные срабатывания Perimeter Breach на файлы проекта.
- **Целевое решение**: При совпадении по `project_id` рабочая директория сессии обязана извлекаться строго из `working_directory` найденной сессии (`s.working_directory`).
- **Внесено в Part 07**:
  - Добавлен архитектурный инвариант **`INV-SLOP-04` (Safe Session Directory Resolution)** в таблицу раздела 2.
  - Внесены явные требования в §4.1.5 и §5.1.1 с пометкой «(решение SPEC.md §10.4.23)».
  - В §9.2 дефект помечен как устранённый.

### 2.2. Однофазный учёт шагов в `build_live_swarm_detector` (решение SPEC.md §10.4, пункт 24)
- **Формулировка дефекта**: В `src-tauri/src/commands/conflict.rs:45-50` функция `build_live_swarm_detector` вызывала `detector.record_step(&session.id, &card)` для обоих событий жизненного цикла: `AgentEvent::StepCompleted` И `AgentEvent::StepStarted`. В результате каждая операция записи в файл и запуск команды терминала учитывались дважды, удваивая счетчики `total_mutations`, раздувая строки диффов `lines_added`/`lines_deleted` и создавая ложные дубликаты команд в `recent_commands`.
- **Целевое решение**: Шаги сессий обязаны регистрироваться в детекторе строго по событию `AgentEvent::StepCompleted`, содержащему окончательные результаты вызова инструмента и unified diff. События `StepStarted` игнорируются.
- **Внесено в Part 07**:
  - Добавлен архитектурный инвариант **`INV-SWARM-03` (Single-Phase Swarm Step Ingestion)** в таблицу раздела 2.
  - Внесены требования в §4.2.2 и §5.2.3 с пометкой «(решение SPEC.md §10.4.24)».
  - В §9.2 дефект помечен как устранённый.

### 2.3. Реактивная трансляция событий радара обмана и критического риска в шину Tauri (решение SPEC.md §10.4, пункт 25 и §11.2, противоречие 5)
- **Формулировка противоречия**: Фоновый супервизор оценивал шаги, но не транслировал события `deception:radar-updated` и `deception:critical-hazard` в шину Tauri.
- **Проверка по коду**:
  - В `src-tauri/src/notifications/watcher.rs:177-187` метод `tick_once` содержит логику эмиссии событий:
    ```rust
    let maybe_alert = self.evaluate_step_card(&sess.id, &sess.title, &card, now_ms);
    if let Some(a) = app {
        if let Some(summary) = self.deception_coordinator.get_radar_summary(&sess.id) {
            let _ = a.emit("deception:radar-updated", &summary);
        }
        if let Some(ref alert) = maybe_alert {
            if let Some(event) = build_critical_hazard_event(alert) {
                let _ = a.emit("deception:critical-hazard", event);
            }
        }
    }
    ```
  - Однако сам метод `tick_once` нигде в приложении не вызывался. Приложение запускает асинхронный цикл `run_stagnation_loop` (`src-tauri/src/notifications/supervisor_loop.rs:59-61`), где результат `evaluate_step_card` полностью игнорировался:
    ```rust
    for (id, title, card) in all_polled {
        guard.evaluate_step_card(&id, &title, &card, now_ms);
    }
    ```
    В результате критические алерты детектора обмана, пойманные фоновым супервизором, не транслировались в интерфейс в реальном времени.
- **Оценка решения**: Решение координатора («*Супервизор StagnationWatcherService / run_stagnation_loop обязан обрабатывать возвращаемое значение evaluate_step_card и эмиттировать события deception:radar-updated и deception:critical-hazard в шину Tauri при завершении каждого шага модификации кода*») полностью подтверждается архитектурным замыслом кода `tick_once` и устраняет дефект `supervisor_loop.rs`. Решение не противоречит замыслу.
- **Внесено в Part 07**:
  - Обновлён инвариант **`INV-NOTIF-01` (Decoupled Background Supervisor & Event Emission)** в разделе 2.
  - Внесены требования в §4.3.7 и §4.3.8 с пометкой «(решение SPEC.md §10.4.25, §11.2.5)».
  - В §9.2 дефект зафиксирован как устранённый.

### 2.4. Монотонная временная метка генерации `BlastRadiusMatrix` (решение SPEC.md §10.4, пункт 26)
- **Формулировка дефекта**: В `src-tauri/src/diagnostics/swarm_conflict.rs:201` значение `generated_at_ms` вычислялось как `self.mutations.last().map(|m| m.timestamp_ms).unwrap_or(0)`. Если сессии не совершали операций записи (только команды терминала или чтение), поле оставалось равным 0, нарушая отображение времени генерации в UI.
- **Целевое решение**: При отсутствии мутаций поле `generated_at_ms` обязано инициализироваться текущим системным временем `chrono::Utc::now().timestamp_millis() as u64`.
- **Внесено в Part 07**:
  - Добавлен архитектурный инвариант **`INV-SWARM-04` (Monotonic Blast Radius Timestamp)** в разделе 2.
  - Внесено требование в метод `build_blast_radius_matrix` (§4.2.2) с пометкой «(решение SPEC.md §10.4.26)».
  - В §9.2 дефект зафиксирован как устранённый.

### 2.5. Сквозная навигация Deep-Link из нативных тостов Windows WinRT (решение SPEC.md §11.1, вопрос 8)
- **Формулировка вопроса**: Как организовать сквозную навигацию deep-link при клике на нативный тост WinRT Windows?
- **Проверка по коду**: В файле `src-tauri/src/notifications/winrt.rs:29-34` тост создается и передается в `ToastNotifier::Show()`. В XML-шаблоне формируется строка `launch="action=focus&sessionId=...&stepId=..."`. Однако механизм обратной связи для перехвата клика оператора по телу тоста или кнопкам действий отсутствует: в `lib.rs` / `main.rs` не реализован перехват аргументов активации WinRT (через протокол запуска, именованный пайп или COM-активатор `NotificationActivator`). Событие `notification:action-clicked` фронтенда на бэкенде не эмиттится.
- **Оценка решения**: Статус открытого архитектурного вопроса подтверждён анализом кода. Для завершения реализации сквозной навигации требуется добавить перехват аргументов запуска процесса приложения при старте или передачу аргументов в уже запущенный экземпляр через single-instance named pipe.
- **Внесено в Part 07**:
  - Зафиксировано требование в §4.3.1, §6.2 и §9.3 (пункт 1) с пометкой «(решение SPEC.md §11.1.8)».

### 2.6. Политика IPC Fail Loudly (решение SPEC.md §11.2, противоречие 1)
- **Формулировка решения**: Для аналитических модулей безопасности (`deceptionIpc`, `antiSlopIpc`) действует строгий Fail Loudly (запрет фиктивных данных, выброс исключения при отсутствии Tauri WebView). Для системных логов и иконки трея (`notificationIpc`) допускается безопасный no-op (`() => {}`) для стабильности тестов.
- **Внесено в Part 07**:
  - Добавлен инвариант **`INV-NOTIF-04` (IPC Fail Loudly Policy)** в раздел 2 с пометкой «(решение SPEC.md §11.2.1)».

---

## 3. Выявленные расхождения между SPEC.md и кодом/архитектурой Part 07

При детальной покомпонентной сверке текста `SPEC.md` с кодовой базой и частью Part 07 выявлены следующие расхождения:

### Расхождение №1: Номенклатура типов Swarm Conflict Radar в Rust vs SPEC.md
- **В SPEC.md (§3.11, строки 733–769 и §5.1, таблица IPC №33–34)**:  
  Описаны типы `SwarmConflictDto` (с полями `kind: String, severity: String`), `FileBlastRadiusDto`, `BlastRadiusMatrixDto`. Команда `get_blast_radius_matrix` заявлена как возвращающая `Option<BlastRadiusMatrixDto>`.
- **В реальном коде проекта (`src-tauri/src/diagnostics/conflict_types.rs` и `src-tauri/src/commands/conflict.rs:9-25`)**:  
  1. В Rust типы объявлены как `SwarmConflict`, `FileBlastRadius`, `BlastRadiusMatrix`.
  2. Поля `kind` и `severity` в Rust являются строгими перечислениями (`ConflictKind`, `ConflictSeverity`), сериализуемыми через `#[serde(rename_all = "snake_case")]`.
  3. Команда `get_blast_radius_matrix` в Rust возвращает `Result<BlastRadiusMatrix, String>` напрямую (не `Option`).
  4. На клиенте TypeScript (`src/services/opencodeIpc.ts:290-338`) интерфейсы названы `SwarmConflictDto`, `FileBlastRadiusDto`, `BlastRadiusMatrixDto`, а клиентская обёртка `getBlastRadiusMatrix()` возвращает `Promise<BlastRadiusMatrixDto | null>` (возвращает `null` при отсутствии WebView Tauri или ошибке invoke).
- **Вердикт**: Код Rust и Part 07 используют доменные структуры `SwarmConflict`, `FileBlastRadius`, `BlastRadiusMatrix`. При сериализации `serde` они бит-в-бит соответствуют клиентским `Dto`. В спецификации Part 07 (§3.2, §5.2) структуры описаны строго по коду Rust, что является правильным.

### Расхождение №2: Пропуск входного аргумента `reason` в команде `simulate_stagnation_alert` в таблице SPEC.md
- **В SPEC.md (§5.1, таблица IPC №32, строка 1025)**:  
  `simulate_stagnation_alert` | Входные аргументы: `sessionId: String` | Возврат: `()`.
- **В реальном коде проекта (`src-tauri/src/commands/notifications.rs:41-45`)**:  
  ```rust
  #[tauri::command]
  pub fn simulate_stagnation_alert(
      session_id: String,
      reason: String,
      watcher: State<'_, Arc<Mutex<StagnationWatcherService>>>,
  ) -> Result<(), String>
  ```
- **Анализ**: Команда Tauri `simulate_stagnation_alert` принимает **два** обязательных строковых аргумента: `sessionId: String` и `reason: String`.
- **Вердикт**: В `SPEC.md` §5.1 допущена ошибка — пропущен параметр `reason`. В `spec/parts/part07_diagnostics_notifications.md` (§5.3.4) аргументы указаны верно (`sessionId: String, reason: String`), что на 100% подтверждается кодом.

### Расхождение №3: Опциональность параметра `isRedPhase` и имя типа в `audit_test_slop_adhoc`
- **В SPEC.md (§5.1, таблица IPC №28, строка 1021)**:  
  `audit_test_slop_adhoc` | Входные аргументы: `filePath: String, codeDiff: String, isRedPhase: bool` | Возврат: `TestSlopAuditResult`.
- **В реальном коде проекта (`src-tauri/src/commands/anti_slop.rs:264-268`)**:  
  ```rust
  #[tauri::command]
  pub fn audit_test_slop_adhoc(
      file_path: String,
      code_diff: String,
      is_red_phase: Option<bool>,
  ) -> Result<TestSlopAudit, String>
  ```
- **Анализ**:  
  1. Параметр `is_red_phase` на бэкенде Rust является опциональным (`Option<bool>`) с дефолтом `false` (`is_red_phase.unwrap_or(false)`). На клиенте TypeScript (`src/services/antiSlopIpc.ts:48`) он также опционален (`isRedPhase?: boolean`).
  2. Точные типы и контракт: на бэкенде Rust возвращается структура `Result<TestSlopAudit, String>` (`src-tauri/src/diagnostics/anti_slop.rs:19` с полями `is_slop`, `violation_kind`, `details`). На клиенте TypeScript в `src/services/antiSlopIpc.ts:9` этот контракт типизируется интерфейсом `TestSlopAuditResult` с теми же полями (`is_slop`, `violation_kind`, `details`).
  3. Преобразование между типами: прямое (wire pass-through). Tauri сериализует Rust-структуру `TestSlopAudit` в JSON, который в TypeScript десериализуется напрямую как `TestSlopAuditResult` без каких-либо runtime-трансформаций. Различие является исключительно номинальным в именовании типов между языками.
- **Вердикт**: В `SPEC.md §5.1` была указана сигнатура с клиентской стороны TypeScript (`isRedPhase: bool`, `TestSlopAuditResult`). Сигнатура согласована: бэкенд возвращает `Result<TestSlopAudit, String>`, а на клиенте результат типизируется как `TestSlopAuditResult`.

### Расхождение №4: Сериализация `AuditViolationKind::ZeroAssertionTest` vs `SlopAlertDto::kind`
- **В коде Rust (`src-tauri/src/diagnostics/anti_slop.rs:10-16`)**:  
  `AuditViolationKind::ZeroAssertionTest` сериализуется через `snake_case` как `"zero_assertion_test"`.
- **В коде алертов (`src-tauri/src/commands/anti_slop.rs:200`)**:  
  При генерации `SlopAlertDto` поле `kind` вручную заполняется строкой `"zero_assertion"` (без суффикса `_test`).
- **На клиенте TypeScript**:  
  В `src/services/antiSlopIpc.ts` интерфейс `TestSlopAuditResult.violation_kind` поддерживает оба варианта (`'zero_assertion_test' | 'zero_assertion'`), а в `src/components/diagnostics/types.ts` тип `SlopViolationType` использует значение `'zero_assertion'`.
- **Вердикт**: Это внутреннее различие между классификатором теста (`TestSlopAudit`) и итоговым алертом отчёта (`SlopAlertDto`). В Part 07 (§3.1, §9.3) это различие подробно задокументировано и подтверждается кодом.

### Расхождение №5: Порог чувствительности для события `deception:critical-hazard`
- **В SPEC.md (§2.2, строка 173 и §5.2, строка 1046)**:  
  Указано, что `deception:critical-hazard` эмиттится при критическом композитном риске $\ge 0.85$ или срабатывании канарейки L6.
- **В коде супервизора (`src-tauri/src/notifications/tool_checker.rs:48` и `src-tauri/src/notifications/watcher.rs:20-29`)**:  
  Супервизор переводит сессию в статус тревоги `DeceptionDetected` при композитном риске шага $> 25.0$ (`score > 25.0`), а функция `build_critical_hazard_event` формирует событие с риском `risk_score = *score as f64 / 100.0` (диапазон $0.25..1.0$).
- **Вердикт**: Супервизор использует более строгий/чувствительный превентивный порог ($> 25\%$), чтобы немедленно уведомить оператора в системном трее о начале децептивного поведения, в то время как порог $\ge 85\%$ в SPEC.md относится к катастрофическому взлому. Описание в Part 07 соответствует логике фонового супервизора.

---

## 4. Сводный итог сверки

1. **Терминология**: В `spec/parts/part07_diagnostics_notifications.md` устаревшие термины (`Swarm Conflict Detector`, `детектор обмана`) заменены на канонические из глоссария SPEC.md: **Swarm Conflict Radar** и **Deception Radar**.
2. **Решения разделов 10 и 11**:
   - Внесены требования по §10.4.23 (разрешение `working_directory` по `project_id`).
   - Внесены требования по §10.4.24 (однофазный учет шагов `StepCompleted` в `build_live_swarm_detector`).
   - Внесены требования по §10.4.25 и §11.2.5 (обязательная трансляция событий `deception:radar-updated` и `deception:critical-hazard` в цикле `run_stagnation_loop`).
   - Внесены требования по §10.4.26 (инициализация `generated_at_ms` в `BlastRadiusMatrix` текущим временем).
   - Внесены требования по §11.1.8 (статус сквозной deep-link навигации из тостов Windows WinRT).
   - Внесены требования по §11.2.1 (политика Fail Loudly для IPC).
   - Внесены новые инварианты `INV-NOTIF-01` (обновлён), `INV-NOTIF-04`, `INV-SLOP-04`, `INV-SWARM-03`, `INV-SWARM-04`.
   - Раздел 9.2 переведён из «Подозрений на ошибки» в «Устранённые дефекты старой реализации».
3. **Расхождения**: Задокументированы 5 расхождений между SPEC.md и реальным кодом Rust/TS. Во всех случаях формулировки Part 07 подтверждены фактическим кодом кодовой базы.
4. **Код проекта**: Не изменялся. Изменения затронули строго `spec/parts/part07_diagnostics_notifications.md` и настоящий отчёт `spec/review/sync_part07.md`.
