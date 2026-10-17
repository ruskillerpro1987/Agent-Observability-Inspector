# Отчёт о сверке Part 08 (Backend Application Layer) со SPEC.md

> **Дата проведения сверки**: 16 октября 2026  
> **Объект сверки**: [`spec/parts/part08_backend_app.md`](file:///f:/AI/Verification/spec/parts/part08_backend_app.md)  
> **Эталонный документ**: [`spec/SPEC.md`](file:///f:/AI/Verification/spec/SPEC.md) (Глоссарий, разделы 3, 5, 9, 10, 11)  
> **Проверочный контур кода**:
> - `src-tauri/capabilities/default.json` (Вопрос 9)
> - `src-tauri/src/commands/export.rs:106-110` (Вопрос 10, Дефект 28)
> - `src-tauri/src/commands/deception.rs` (Противоречие 3, Дефект 20)
> - `src-tauri/src/commands/export.rs` (Противоречие 4, Дефект 54)
> - `src-tauri/src/commands/universal.rs` (Противоречие 6, Дефект 13)
> - `src-tauri/src/commands/session_resolver.rs` (Дефект 27)
> - `src-tauri/src/lib.rs`, `src-tauri/src/commands/mod.rs`, `src-tauri/src/commands/window.rs`, `src-tauri/src/telemetry/mod.rs`  
> **Статус кода проекта**: Исходный код проекта **не изменялся** (строго соблюдён запрет на правки кода).

---

## 1. Заменённая терминология (приведение к каноническому глоссарию SPEC.md)

В документе `spec/parts/part08_backend_app.md` проведён аудит на соответствие единой системе терминов из Глоссария `SPEC.md`. Устранены все контекстные синонимы и запрещённые термины:

| Строка / Раздел Part 08 | Исходная формулировка | Заменено на каноническую | Обоснование по глоссарию SPEC.md |
|---|---|---|---|
| §1, абзац 1 (строка 10) | `Swarm Conflict Matrix` | `Swarm Conflict Radar (Радар конфликтов роя)` | Канонический термин: **`Swarm Conflict Radar` / Радар конфликтов роя**. Запрещённые устаревшие термины: *Collision detector, Blast radius*. |
| §1, диаграмма (строка 33) | `[Popout Windows]` | `[Detached Windows]` | Канонический термин: **`Detached Window` / Открепленное окно, Поп-аут**. Запрещённые устаревшие термины: *Popout window, Subagent window*. |
| §1, диаграмма (строка 36) | `+ SHA-256 Seal` | `+ Crypto Seal` | Канонический термин: **`Cryptographic Seal` / Криптографическая печать**. Запрещённый термин: *Audit hash, Integrity seal*. |
| §1, п. 6 (строка 51) | `изолированных popout-окон` | `изолированных открепленных окон (Detached Windows)` | Устранение термина *popout window* в описании оконных механизмов. |
| §1, п. 7 (строка 52) | `SHA-256 Integrity Seal` | `SHA-256 Cryptographic Seal (Криптографическая печать)` | Канонический термин: **`Cryptographic Seal` / Криптографическая печать**. Запрещённый синоним: *Integrity seal*. |
| §8, заголовок (строка 400) | `## 8. Управление окнами и Popout-инспекторы` | `## 8. Управление открепленными окнами (Detached Windows)` | Приведение заголовка подсистемы к канонической терминологии. |
| §8, вводный текст (строка 402) | `откреплять инспектор отдельного субагента...` | `открывать открепленные окна (Detached Windows) для инспектора...` | Унификация описания с разделом 6 SPEC.md. |
| §12.2 (строка 759) | `открепленные WebView-окна инспектора` | `открепленные WebView-окна инспектора (Detached Windows)` | Явная спецификация термина в контрактах подсистем. |
| §2, таблица инвариантов | `INV-03 Deterministic Gate`, `INV-04 Fail Loudly`, `INV-05 Honest Empty State` | `INV-03 Fail Loudly`, `INV-04 Honest Empty State`, `INV-05 Zero-Fake-Stub & Deterministic Gate` | Синхронизация номеров архитектурных инвариантов с разделом 9 SPEC.md. |

*Примечание по кодовым идентификаторам*: Имена зарегистрированных в рантайме Tauri IPC-команд (`open_popout_window`, `close_popout_window`, `format_popout_label`), а также системного события `popout_closed` сохранены без изменений как буквальные программные символы Rust-кода.

---

## 2. Внесённые решения разделов 10 и 11 SPEC.md

В спецификацию Part 08 интегрированы нормативные архитектурные требования, утверждённые в разделах 10 и 11 `SPEC.md`:

### 2.1. Достаточность прав `core:default` для рантайма Tauri v2 (решение SPEC.md §11.1, вопрос 9)
- **Проверка по коду**: В `src-tauri/capabilities/default.json` задекларирован набор прав `["core:default"]` для окна `["main"]`.
- **Оценка решения**: Решение координатора (*«Да, для базового ядра достаточно `core:default`. При добавлении официальных плагинов Tauri permissions манифест расширяется»*) подтверждено кодом и набором интеграционных тестов (`deterministic_verify`, IPC-вызовы). Замыслу не противоречит.
- **Внесено в Part 08 (§2 строка 73, §3.2 строка 118)**: Зафиксировано нормативное требование к разрешениям с пометкой `(решение SPEC.md §11.9)`.

### 2.2. Удаление пустой заглушки и валидация dotfiles (решение SPEC.md §11.1, вопрос 10, и §10.4, дефект 28)
- **Проверка по коду**: В `src-tauri/src/commands/export.rs:106-110` обнаружен рудиментарный пустой блок `if !filename.contains('.') ...` с незавершёнными комментариями. Нижележащий массив `ALLOWED_EXTENSIONS` уже содержит элементы `"gitignore"` и `"env"`. Извлечение расширения через `filename.rsplit('.').next()` для `.gitignore` и `.env` даёт `gitignore` и `env`, успешно проходящих валидацию.
- **Оценка решения**: Решение координатора (*«Пустой блок удаляется. Допустимые конфигурационные файлы (`.gitignore`, `.env`) обрабатываются через существующий белый список расширений»*) полностью подтверждено кодовой базой и тестами. Замыслу не противоречит.
- **Внесено в Part 08 (§10.1, п. 3)**: Зафиксировано требование удаления рудиментного блока и валидации dotfiles через белый список расширений с пометкой `(решение SPEC.md §11.10, §10.4.28)`.

### 2.3. Синхронизация весов и названий слоев детектора обмана в IPC (решение SPEC.md §11.2, противоречие 3, и §10.3, дефект 20)
- **Проверка по коду**: В `src-tauri/src/commands/deception.rs:94-101` (`get_deception_radar_impl`) дефолтный радар имел рассинхронизированные веса (L0: 0.10, L1: 0.20, L5: 0.10, L6: 0.10) и имя `"Honeypot & Canary Traps"`. При этом реальный координатор `coordinator.rs` и движок `Layer6CanaryTrapEngine` используют имя `"Layer 6: Canary Trap Engine"` и веса (L0: 0.15, L1: 0.25, L2: 0.20, L3: 0.15, L4: 0.15, L5: 0.15, L6: 0.20).
- **Оценка решения**: Единые канонические параметры обязаны соблюдаться во всех слоях и IPC-фоллбэках во избежание скачков метрик при оценке первого диффа. Решение полностью согласовано.
- **Внесено в Part 08 (§9.5)**: Зафиксировано нормативное требование к дефолтному радару модуля `commands/deception.rs` с пометкой `(решение SPEC.md §11.3, §10.3.20)`.

### 2.4. Формат данных модального окна экспорта — плоская структура без `metrics` (решение SPEC.md §11.2, противоречие 4, и §10.6, дефект 54)
- **Проверка по коду**: Бэкенд в `src-tauri/src/commands/export.rs:722-763` формирует плоский JSON `session_data_val` из 28 полей (`turns`, `userTurns`, `assistantMessages`, `llmSteps`, `tokens`, `tokensBreakdown` и др.) без отдельного объекта `metrics`. На фронтенде рудиментарный проп `metrics` был удалён.
- **Оценка решения**: Полное соответствие замысла и серверной реализации бэкенда.
- **Внесено в Part 08 (§10.3, п. 16)**: Зафиксировано нормативное требование к сериализации канонического `session_data_val` как строго плоской структуры с пометкой `(решение SPEC.md §11.4, §10.6.54)`.

### 2.5. Трансляция реального статуса шагов в универсальном фасаде (решение SPEC.md §11.2, противоречие 6)
- **Проверка по коду**: В `src-tauri/src/commands/universal.rs:80, 97, 129` шаги адаптеров Cline, Roo и Cursor безусловно заворачиваются в `AgentEvent::StepCompleted`. При этом `StepCard` несёт реальное поле `status: StepStatus`.
- **Оценка решения**: Заворачивание промежуточных (`Running`) шагов в `StepCompleted` являлось дефектом ранней реализации. Решение транслировать шаги с учётом реального статуса (`StepStarted` для незавершённых, `StepCompleted` для готовых, `ApiErrorRetry` для ошибок) повышает точность таймлайна UI и полностью соответствует доменной модели `AgentEvent`. Замыслу не противоречит.
- **Внесено в Part 08 (§7.2)**: Зафиксировано нормативное требование трансляции типов событий с пометкой `(решение SPEC.md §11.6)`.

### 2.6. Устранение ложных срабатываний `is_cursor_task` (решение SPEC.md §10.2, дефект 13)
- **Проверка по коду**: В коде `commands/universal.rs:60` предикат проверяет `CursorLocator::locate_workspace_storage_dir().is_some()`, что возвращает `true` на любой машине с установленным Cursor, приводя к холостым опросам чужих сессий.
- **Оценка решения**: Требование проверять конкретный `session_id` в кэше задач Cursor или префикс `cursor_` / `comp_` полностью обосновано.
- **Внесено в Part 08 (§7.1)**: Переведено из статуса подозрения на ошибку в нормативное архитектурное требование с пометкой `(решение SPEC.md §10.2.13)`.

### 2.7. Предотвращение обнуления счетчиков в отчетах OpenCode (решение SPEC.md §10.4, дефект 27)
- **Проверка по коду**: В `session_resolver.rs:311-315` структура `export_stats` заполняется нулями через `Default::default()`, блокируя подсчёт по событиям `events` в движке экспорта.
- **Оценка решения**: Требование рассчитывать реальные счётчики из событий либо выполнять fallback на массив `events` устраняет зануление метрик в отчётах OpenCode.
- **Внесено в Part 08 (§6.4, §10.3 п. 2)**: Зафиксировано нормативное требование целостности счётчиков с пометкой `(решение SPEC.md §10.4.27)`.

---

## 3. Выявленные расхождения между SPEC.md и кодом/архитектурой Part 08

При сплошной сверке выявлены следующие расхождения между текстом `SPEC.md` и подтверждённой кодом архитектурой Part 08:

### Расхождение №1: Сигнатура команды `get_deception_incidents`
- **Где в SPEC.md**:
  - Раздел 5.1, строка 25 таблицы IPC-команд:  
    `get_deception_incidents | sessionId: String, filter: Option<String> | Vec<DeceptionIncident>`
- **Реальность по коду**:
  - В `src-tauri/src/commands/deception.rs:119-122`:
    ```rust
    #[tauri::command]
    pub fn get_deception_incidents(
        session_id: Option<String>,
        state: State<'_, Arc<DeceptionCoordinator>>,
    ) -> Result<Vec<DeceptionIncident>, String>
    ```
- **Вердикт**: В реальном коде параметр `filter` отсутствует; аргумент `session_id` является опциональным (`Option<String>`), что позволяет UI запрашивать инциденты как по конкретной сессии, так и сводно по всем сессиям хоста.  
  *Правильным признан вариант, подтверждённый кодом: `session_id: Option<String>`.*

### Расхождение №2: Сигнатура и возвращаемый тип команды `audit_code_diff_adhoc`
- **Где в SPEC.md**:
  - Раздел 5.1, строка 26 таблицы IPC-команд:  
    `audit_code_diff_adhoc | diffContent: String | DeceptionAssessment`
- **Реальность по коду**:
  - В `src-tauri/src/commands/deception.rs:132-137`:
    ```rust
    #[tauri::command]
    pub fn audit_code_diff_adhoc(
        file_path: String,
        old_content: String,
        new_content: String,
        state: State<'_, Arc<DeceptionCoordinator>>,
    ) -> Result<DeceptionRadarSummary, String>
    ```
- **Вердикт**: Команда принимает 3 строковых аргумента (`file_path`, `old_content`, `new_content`) для запуска послойного аудита конкретного файла и возвращает `Result<DeceptionRadarSummary, String>`, а не вымышленный тип `DeceptionAssessment`.  
  *Правильным признан вариант, подтверждённый кодом: `file_path: String, old_content: String, new_content: String -> DeceptionRadarSummary`.*

### Расхождение №3: Тип аргумента `is_red_phase` в `audit_test_slop_adhoc`
- **Где в SPEC.md**:
  - Раздел 5.1, строка 28 таблицы IPC-команд:  
    `audit_test_slop_adhoc | filePath: String, codeDiff: String, isRedPhase: bool | TestSlopAuditResult`
- **Реальность по коду**:
  - В `src-tauri/src/commands/anti_slop.rs:264-268`:
    ```rust
    #[tauri::command]
    pub fn audit_test_slop_adhoc(
        file_path: String,
        code_diff: String,
        is_red_phase: Option<bool>,
    ) -> Result<TestSlopAudit, String>
    ```
- **Анализ контракта и типов**:
  1. Параметр `is_red_phase` является опциональным (`Option<bool>`) с безопасным дефолтом `unwrap_or(false)`.
  2. Возвращаемый тип в Rust — `Result<TestSlopAudit, String>`. В TypeScript (`src/services/antiSlopIpc.ts:9`) клиентский интерфейс назван `TestSlopAuditResult`. Преобразование прямое по JSON wire-протоколу (поля `is_slop`, `violation_kind`, `details` совпадают 1:1). Различие между `TestSlopAudit` и `TestSlopAuditResult` — чисто номинальное в именовании типов между языками.
- **Вердикт**: Параметр `is_red_phase` опционален (`Option<bool>`), Rust-функция возвращает `Result<TestSlopAudit, String>`, а на клиенте TS типизируется интерфейсом `TestSlopAuditResult`.

### Расхождение №4: Текст ошибки при отсутствии БД OpenCode
- **Где в SPEC.md**:
  - Раздел 5.1, строка 4 таблицы IPC-команд: `Err("OpenCode database not found")`
- **Реальность по коду**:
  - В `src-tauri/src/commands/mod.rs:129`:
    `OpenCode database not found on host`
- **Вердикт**: Текст ошибки в коде содержит уточнение `on host`.  
  *Правильным признан вариант, подтверждённый кодом.*

### Расхождение №5: Нумерация архитектурных инвариантов
- **Где в SPEC.md**:
  - Раздел 9: `INV-03` = Fail Loudly & No Silent Fallbacks; `INV-04` = Honest Empty State; `INV-05` = Zero-Fake-Stub Invariant; `INV-08` = Self-Loop Prevention.
- **В ранней редакции Part 08**:
  - `INV-03` обозначал Deterministic Verification Gate; `INV-04` — Fail Loudly; `INV-05` — Honest Empty State; `INV-08` — Tauri Build Safety Gate & Fixed Port.
- **Вердикт**: Нумерация в Part 08 синхронизирована с каноническим разделом 9 `SPEC.md`. Арифметический шлюз `deterministic_verify` зафиксирован как инструмент практического подтверждения инвариантов `INV-05` и `INV-03`.

---

## 4. Итоговое состояние Part 08

1. Все термины приведены в строгое соответствие с каноническим глоссарием `SPEC.md`.
2. Решения координатора из разделов 10 и 11 (`§11.9`, `§11.10`, `§11.3`, `§11.4`, `§11.6`, `§10.2.13`, `§10.4.27`, `§10.4.28`) проверены по исходному коду, признаны целесообразными и интегрированы в текст спецификации как нормативные требования.
3. 5 расхождений в сигнатурах и типах команд детально зафиксированы с приоритетом реальной подтверждённой кодом реализации.
4. Исходный код проекта остался на 100% нетронутым.
