# Аудит плана реализации для Part 08 (Backend App: IPC, Architecture, Reports)

> **Объект аудита:** `C:\Users\Admin\.gemini\antigravity\brain\125288ef-52b7-4b06-9f09-a63eb274a5bb\implementation_plan.md` (Фаза 4, таблицы 6.2, 6.3, разделы 1, 2, 4)  
> **Эталонные источники:**  
> - `spec/parts/part08_backend_app.md`  
> - `spec/SPEC.md` (§5, §8, §9, §10, §11)  
> - `spec/review/part08.md`, `spec/review/sync_part08.md`, `spec/review/SYNC.md`, `spec/review/TARGETED_FIXES.md` (§2, §3)  
> **Целевой файл отчёта:** `spec/review/plan_fixes/part08.md`

---

## 1. Искажения, пропуски и выдумки в перечне 34 IPC-команд Tauri

В таблице 6.2 плана (`implementation_plan.md`, строки 423–458) заявлено число 34, однако план **исказил 14 команд из 34 (41.2% реестра)**: 14 команд выдуманы автором плана с нарушением контрактов спецификации, и ровно 14 обязательных команд бэкенда потеряны.

### 1.1. Анализ расхождений: 14 выдуманных vs 14 потерянных команд

| № | Выдуманная команда в плане (строки 423–458) | Почему недопустима / Что нарушает | Потерянная реальная команда (`part08_backend_app.md` §9, `SPEC.md` §5.1) | Назначение реальной команды |
|:---:|---|---|---|---|
| 1 | `get_sessions` (п. 1) | В IPC Tauri нет неквалифицированной команды `get_sessions`. Сессии OpenCode получаются через `get_opencode_sessions`. | `get_opencode_sessions` | Загрузка списка сессий OpenCode из SQLite WAL (`Result<Vec<AgentSession>, String>`). |
| 2 | `get_session_details` (п. 2) | Отдельной IPC-команды нет. Полные данные сессии возвращаются через агрегат `get_session_aggregate`. | `get_opencode_db_status` | Опрос статуса SQLite БД OpenCode на хосте (INV-04 Honest Empty State). |
| 3 | `get_session_events` (п. 3) | Чтение событий сессии разделено на полную загрузку (`load_session_events`) и дельту (`poll_session_events`). | `load_session_events` | Полная хронологическая загрузка ленты событий сессии с учётом маршрутизатора движка. |
| 4 | `get_antigravity_session_details` (п. 8) | Отдельной команды нет. Все данные сессии Antigravity возвращает `get_antigravity_session_aggregate`. | `get_antigravity_db_status` | Опрос статуса каталога бесед Antigravity на хосте (INV-04 Honest Empty State). |
| 5 | `get_antigravity_session_events` (п. 9) | Имя искажено. Для Antigravity используется потоковый поллинг с последовательным ID. | `poll_antigravity_session_events` | Поллинг дельты событий транскрипта Antigravity после `afterSequenceId`. |
| 6 | `scrub_timetravel_state` (п. 16) | В бэкенде Tauri нет IPC-команды перемотки стейта. Скруббер времени оперирует событиями в памяти клиента или восстанавливает снимок на клиенте. | `poll_session_events` | Инкрементальный опрос дельты новых событий произвольной сессии после `afterSequenceId`. |
| 7 | `get_deception_layer_details` (п. 18) | В бэкенде нет команды деталей слоя. Данные всех 7 слоёв входят в структуру `DeceptionRadarSummary`. | `get_roo_sessions` | Загрузка сессий Roo-Code из каталога `globalStorage` (план потерял адаптер Roo!). |
| 8 | `evaluate_step_deception` (п. 20) | Нет такой IPC-команды. Оценка шагов выполняется внутри фонового цикла `StagnationWatcherService`. | `get_blast_radius_matrix` | Матрица радиуса поражения (blast radius) между сессиями роя агентов. |
| 9 | `evaluate_diff_deception` (п. 21) | Нет такой команды. Ad-hoc оценка произвольного диффа называется `audit_code_diff_adhoc`. | `get_tray_badge_status` | Опрос текущего цветового статуса системного трея Windows и счётчиков алертов. |
| 10 | `get_tray_status` (п. 26) | Искажено имя команды. Каноническое имя в `commands/notifications.rs` — `get_tray_badge_status`. | `acknowledge_stagnation_alert` | Квитирование пользователем алерта зависания хода сессии агента. |
| 11 | `get_diagnostics` (п. 27) | Полная выдумка плана. Команды `get_diagnostics` не существует ни в `SPEC.md`, ни в Part 08. | `silence_notifications` | Временное отключение нативных всплывающих тостов на `durationSecs`. |
| 12 | `export_session_report` (п. 28) | План объединил HTML и Markdown в одну вымышленную команду. На бэкенде это две независимые команды. | `export_session_report_html` | Серверный экспорт автономного HTML-отчёта со встроенным хранилищем и SHA-256 печатью. |
| 13 | `focus_window` (п. 32) | Нет такой IPC-команды в бэкенде Tauri. Фокусировка окна выполняется на клиенте или через нативный клик трея. | `export_session_report_markdown` | Серверный экспорт Markdown-сводки (DoD Ledger) с SHA-256 печатью. |
| 14 | `reset_session_state` (п. 33) | Нет такой IPC-команды. Адаптеры бэкенда stateless (read-only SQLite/файлы). Сброс стейта сессии локален в Zustand. | `simulate_stagnation_alert` | Диагностическая симуляция алерта зависания агента (2 аргумента: `sessionId`, `reason`). |

---

### 1.2. Канонический эталонный реестр всех 34 IPC-команд Tauri

Все 34 команды объявляются на бэкенде Rust (`#[tauri::command]`), регистрируются в `tauri::generate_handler![...]` в `src-tauri/src/lib.rs:77` и вызываются через `@tauri-apps/api/core::invoke`. Входные аргументы и поля DTO строго передаются в соглашении camelCase:

| № | Название команды Tauri | Входные аргументы (IPC) | Возвращаемый тип Rust | Категория / Модуль | Назначение команды |
|:---:|---|---|---|:---:|---|
| 1 | `deterministic_verify` | `a: u64, b: u64` | `u64` | Part 08 (`commands::mod`) | Шлюз верификации IPC (INV-05 / INV-03). Арифметическое сложение с насыщением `a.saturating_add(b)`. |
| 2 | `get_opencode_db_status` | *нет* | `Result<OpenCodeDbStatus, String>` | Part 08 (`commands::mod`) | Проверка наличия `opencode.db` на хосте, пути и числа сессий (INV-04 Honest Empty State). |
| 3 | `get_antigravity_db_status` | *нет* | `Result<AntigravityDbStatus, String>` | Part 08 (`commands::mod`) | Проверка наличия каталога conversations Antigravity, пути и числа баз сессий (INV-04). |
| 4 | `get_opencode_sessions` | *нет* | `Result<Vec<AgentSession>, String>` | Part 08 (`commands::mod`) | Загрузка сессий OpenCode. При отсутствии БД: `Err("OpenCode database not found on host")`. |
| 5 | `get_antigravity_sessions` | *нет* | `Result<Vec<AgentSession>, String>` | Part 08 (`commands::mod`) | Сканирование всех сессий Antigravity (`AntigravityAdapter::scan_recent_sessions(0)`). |
| 6 | `get_claude_code_sessions` | *нет* | `Result<Vec<AgentSession>, String>` | Part 08 (`commands::mod`) | Загрузка сессий Claude Code из `.claude/projects` (вызывается также внутри `get_all_sessions`). |
| 7 | `get_cline_sessions` | *нет* | `Result<Vec<AgentSession>, String>` | Part 08 (`commands::universal`) | Загрузка сессий Cline из VS Code `globalStorage`. |
| 8 | `get_roo_sessions` | *нет* | `Result<Vec<AgentSession>, String>` | Part 08 (`commands::universal`) | Загрузка сессий Roo-Code из VS Code `globalStorage`. |
| 9 | `get_cursor_sessions` | *нет* | `Result<Vec<AgentSession>, String>` | Part 08 (`commands::universal`) | Загрузка сессий Cursor из SQLite `state.vscdb` (`workspaceStorage`). |
| 10 | `get_all_sessions` | *нет* | `Result<AllSessionsResult, String>` | Part 08 (`commands::mod`) | Сводный сборщик сессий всех 6 типов агентов и локального импорта. Прогревает `ROUTE_CACHE`. |
| 11 | `load_session_events` | `sessionId: String` | `Result<Vec<AgentEvent>, String>` | Part 08 (`commands::mod`) | Маршрутизированная загрузка полной хронологической ленты событий сессии через `session_resolver`. |
| 12 | `get_session_aggregate` | `sessionId: String` | `Result<SessionAggregateResponse, String>` | Part 08 (`commands::mod`) | Маршрутизированная загрузка полного агрегата сессии (карточка, субагенты, токены, диффы). |
| 13 | `poll_session_events` | `sessionId: String, afterSequenceId: u64` | `Result<Vec<AgentEvent>, String>` | Part 08 (`commands::mod`) | Маршрутизированный поллинг дельты новых событий сессии, появившихся после `afterSequenceId`. |
| 14 | `get_process_memory_info` | *нет* | `Result<ProcessMemoryDto, String>` | Part 08 (`commands::mod`) | Замер физической RSS памяти процесса через `sysinfo::Pid` (INV-11 Process Isolation). |
| 15 | `get_host_processes_status` | *нет* | `Result<HostProcessesStatus, String>` | Part 08 (`commands::mod`) | Сканирование запущенных процессов агентов ОС (`AgentDetector`). |
| 16 | `open_popout_window` | `agentId: String, sessionId: String` | `Result<(), String>` | Part 08 (`commands::window`) | Создание и отображение открепленного окна инспектора `agent-popout-{agentId}` (`WebviewWindow`). |
| 17 | `close_popout_window` | `agentId: String` | `Result<(), String>` | Part 08 (`commands::window`) | Закрытие открепленного окна инспектора субагента. |
| 18 | `export_session_report_html` | `sessionId: String, savePath: Option<String>` | `Result<String, String>` | Part 08 (`commands::export`) | Серверный экспорт HTML-отчёта: при `savePath=None` возвращает HTML, при `Some` сохраняет и отдаёт seal. |
| 19 | `export_session_report_markdown` | `sessionId: String, savePath: Option<String>` | `Result<String, String>` | Part 08 (`commands::export`) | Серверный экспорт Markdown-сводки: при `savePath=None` возвращает MD, при `Some` сохраняет и отдаёт seal. |
| 20 | `export_session_report_json` | `sessionId: String, savePath: Option<String>` | `Result<String, String>` | Part 08 (`commands::export`) | Серверный экспорт 28-польного опечатанного JSON: при `savePath=None` возвращает JSON, при `Some` — seal. |
| 21 | `import_opencode_session_json` | `fileName: String, contents: String` | `Result<SessionAggregateResponse, String>` | Part 02 (`commands::opencode_import`) | Атомарный импорт JSON сессии OpenCode через `.tmp` в `%LOCALAPPDATA%`. |
| 22 | `get_antigravity_session_aggregate` | `sessionId: String` | `Result<SessionAggregateResponse, String>` | Part 03 (`commands::antigravity`) | Загрузка агрегата сессии Antigravity из SQLite WAL и транскриптов. |
| 23 | `poll_antigravity_session_events` | `sessionId: String, afterSequenceId: u64` | `Result<Vec<AgentEvent>, String>` | Part 03 (`commands::antigravity`) | Поллинг дельты событий транскрипта Antigravity после `afterSequenceId`. |
| 24 | `get_deception_radar` | `sessionId: String` | `Result<DeceptionRadarSummary, String>` | Part 05 (`commands::deception`) | Получение среза 7-осевого радара детектора обмана для сессии. |
| 25 | `get_deception_incidents` | `sessionId: Option<String>` | `Result<Vec<DeceptionIncident>, String>` | Part 05 (`commands::deception`) | Выборка инцидентов детектора обмана по сессии либо глобально (при `None`). |
| 26 | `audit_code_diff_adhoc` | `filePath: String, oldContent: String, newContent: String` | `Result<DeceptionRadarSummary, String>` | Part 05 (`commands::deception`) | Ad-hoc запуск послойного аудита произвольного диффа кода файла. |
| 27 | `get_anti_slop_report` | `sessionId: Option<String>` | `Result<SlopDiagnosticReportDto, String>` | Part 07 (`commands::anti_slop`) | Сводный аналитический отчёт Anti-Slop Guardian (тавтологии, зацикливания, периметр). |
| 28 | `audit_test_slop_adhoc` | `filePath: String, codeDiff: String, isRedPhase: Option<bool>` | `Result<TestSlopAudit, String>` | Part 07 (`commands::anti_slop`) | Ad-hoc проверка тестового диффа на тавтологии и фиктивные ассерты (в TS: `TestSlopAuditResult`). |
| 29 | `get_tray_badge_status` | *нет* | `Result<TrayStatusResponse, String>` | Part 07 (`commands::notifications`) | Состояние иконки системного трея, бейджей и активных алертов. |
| 30 | `acknowledge_stagnation_alert` | `sessionId: String` | `Result<(), String>` | Part 07 (`commands::notifications`) | Снятие и квитирование пользователем алерта зависания агента. |
| 31 | `silence_notifications` | `durationSecs: u64` | `Result<(), String>` | Part 07 (`commands::notifications`) | Подавление всплывающих нативных тост-уведомлений на заданный интервал. |
| 32 | `simulate_stagnation_alert` | `sessionId: String, reason: String` | `Result<(), String>` | Part 07 (`commands::notifications`) | Тестовая симуляция зависания сессии с указанием причины (2 аргумента). |
| 33 | `get_swarm_conflicts` | `windowMs: Option<u64>` | `Result<Vec<SwarmConflictDto>, String>` | Part 07 (`commands::conflict`) | Получение списка межсессионных коллизий модификации файлов в окне `windowMs` (0 = всё). |
| 34 | `get_blast_radius_matrix` | *нет* | `Result<Option<BlastRadiusMatrixDto>, String>` | Part 07 (`commands::conflict`) | Матрица взаимного радиуса поражения (blast radius) между активными агентами. |

---

## 2. Искажения ключевых архитектурных механизмов Part 08

### 2.1. Подсистема аудиторского экспорта отчетов (HTML, Markdown, JSON, SHA-256 Seal)
- **Фрагмент плана:**
  - Строка 280: `export.rs, markdown.rs, html.rs: формирование аудиторских отчетов в форматах Markdown, HTML и канонического JSON`.
  - Строка 452 (таблица 6.2, п. 28): `export_session_report | Серверный экспорт отчета (Markdown/HTML)`.
- **Источник:** `spec/parts/part08_backend_app.md` (§10, §10.3), `spec/SPEC.md` (§5.1, пп. 18–20).
- **Что неверно в плане:**
  1. План объединил две независимые команды в одну несуществующую `export_session_report`. В Tauri зарегистрированы строго три команды экспорта: `export_session_report_html`, `export_session_report_markdown`, `export_session_report_json`.
  2. План проигнорировал **дуальное поведение** команд экспорта:
     - При вызове без пути (`savePath = None`): команда генерирует и возвращает сырой текст отчёта (HTML / Markdown / JSON) в UI для предпросмотра или сохранения через браузерный диалог.
     - При передаче пути (`savePath = Some(path)`): команда атомарно сохраняет файл на диск через `write_with_retry` (с 3 попытками с экспоненциальной задержкой 50, 150, 450 мс, EXP-02) и возвращает клиенту **64-символьную строку криптографической печати SHA-256**.
  3. План не зафиксировал плоскую 28-потоковую структуру `session_data_val` (решение SPEC.md §11.4, §10.6.54: отсутствие объекта `metrics`) и инвариант `costUsd = null` (INV-12).
- **Замена в плане:** Разделить экспорт на три явные команды (`export_session_report_html`, `export_session_report_markdown`, `export_session_report_json`) с дуальным режимом работы (`savePath: Option<String>`) и 28-польной плоской схемой криптографической печати SHA-256.
- **Статус решения пользователя:** Требование архитектуры и спецификации (нормативно утверждено).

### 2.2. Управление окнами (Detached Windows vs фиктивные IPC-команды)
- **Фрагмент плана:**
  - Строки 454–457 (таблица 6.2, пп. 30–33): `open_popout_window`, `close_popout_window`, `focus_window`, `reset_session_state`.
  - Строка 277: `window.rs: создание и управление открепленными popout-окнами open_popout_window`.
- **Источник:** `spec/parts/part08_backend_app.md` (§8, §9.5, §11.1), `src-tauri/src/commands/window.rs`.
- **Что неверно в плане:**
  1. Команд `focus_window` и `reset_session_state` **не существует в бэкенде Tauri**. Это выдумки автора плана.
  2. Перевод фокуса на окно в Tauri v2 выполняется либо внутри фронтенда через `WebviewWindow.getByLabel(...).setFocus()`, либо нативно в обработчике клика системного трея Windows (`main_window.show()`, `main_window.set_focus()`). Выделенная IPC-команда `focus_window` избыточна и не реализована.
  3. Сброс состояния адаптеров (`reset_session_state`) противоречит архитектуре бэкенда: адаптеры не хранят мутабельного состояния сессий (все чтения выполняются в режиме Zero-Lock с диска). Сброс состояния сессии локален для клиентского стора Zustand (`useAgentStore.getState().reset()`).
  4. Единственные две команды управления окнами в Part 08 — это `open_popout_window(agentId: String, sessionId: String)` и `close_popout_window(agentId: String)`.
  5. Закрытие окна генерирует Tauri-событие `popout_closed(agent_id)` для возврата карточки агента в общую сетку.
- **Замена в плане:** Удалить `focus_window` и `reset_session_state`. Зафиксировать строго две команды: `open_popout_window(agentId, sessionId)` и `close_popout_window(agentId)`.
- **Статус решения пользователя:** Требование архитектуры и спецификации (нормативно утверждено).

### 2.3. Системный трейсинг и именование шины событий (`DiagnosticsLayer`)
- **Фрагмент плана:**
  - Строка 284: `DiagnosticsLayer: перехват структурированных записей tracing и доставка в IPC-канал backend:log-event`.
  - Строка 473 (таблица 6.3, п. 8): `backend:log-event | Rust -> UI | Трансляция внутренних логов tracing в UI панель`.
- **Источник:** `spec/parts/part08_backend_app.md` (§4.3 строка 200, §11.1 строка 709), `spec/SPEC.md` (§5.2 строка 1055), `spec/review/SYNC.md` (строка 68, расхождение №26).
- **Что неверно в плане:**
  - Название события в плане искажено: `backend:log-event` вместо канонического системного имени `diagnostics:backend-log`.
  - В `SYNC.md` (расхождение №26) специально зафиксировано: *«В коде используются канонические системные имена `diagnostics:backend-log` и `deception:critical-hazard`»*.
  - Полезная нагрузка события: структура `BackendLogEvent { level, target, message, timestampMs }` с camelCase-сериализацией.
  - Также в таблице 6.3 плана искажены другие события: указано `agent:events-batch` вместо `agent:stream-batch` и выдуман канал `timetravel:scrub-position` (UI -> Rust), которого нет в шине Tauri.
- **Замена в плане:** Исправить имя события в тексте Фазы 4 и таблице 6.3 на `diagnostics:backend-log`.
- **Статус решения пользователя:** Каноническое решение синхронизации SPEC.md / SYNC.md (нормативно утверждено).

### 2.4. Завышение метрики тестов и искажение назначения тестовых сьютов
- **Фрагмент плана:**
  - Строка 150 (таблица объёмов): `Фаза 4 | Part 08 | 15 файлов | 2 149 LOC | Тесты Rust: 52 | Всего: 52`.
  - Строки 287–291: `Прохождение 52 тестов Rust (всего по бэкенду достигнуто 258 тестов): report_export_test.rs, report_truth_test.rs ... deterministic_test.rs: проверка детерминизма всех 34 IPC-команд. Unit-тесты диспетчера lib.rs`.
- **Источник:** `spec/parts/part08_backend_app.md` (§13), `tests/deterministic_test.rs`, `tests/telemetry_layer_test.rs`.
- **Что неверно в плане:**
  1. Число тестов бэкенда для Part 08 в плане завышено до **52** (приписка +19 тестов без обоснования). В спецификации Part 08 (§13) зафиксировано ровно **33 теста**:
     - `tests/report_export_test.rs`: 17 тестов
     - `tests/report_truth_test.rs`: 5 тестов
     - `tests/telemetry_layer_test.rs`: 5 тестов (план полностью забыл этот тестовый файл!)
     - `tests/deterministic_test.rs`: 2 теста
     - `src-tauri/src/lib.rs` (модульные тесты): 3 теста
     - `src-tauri/src/commands/window.rs` (модульный тест): 1 тест  
     Итого: $17 + 5 + 5 + 2 + 3 + 1 = \mathbf{33}$ теста.
  2. Утверждение плана, что `deterministic_test.rs` проверяет «детерминизм всех 34 IPC-команд», является грубой выдумкой. Файл `tests/deterministic_test.rs` содержит строго 2 теста (`test_deterministic_arithmetic_verification_gate` и `test_deterministic_boundary_saturation`), которые верифицируют работу арифметического шлюза `deterministic_verify(a, b)` с насыщением на `u64::MAX`. Детерминизм команд экспорта проверяется в `report_export_test.rs`, а телеметрии — в `telemetry_layer_test.rs`.
- **Замена в плане:** Скорректировать число тестов Part 08 на **33 теста Rust**, включить `telemetry_layer_test.rs` и `window.rs`, указать реальное назначение `deterministic_test.rs`.
- **Статус решения пользователя:** Фактические контрольные маркеры спецификации (правило Zero Guessing).

---

## 3. Предложения, самовольно объявленные планом утверждёнными решениями

В разделах 1 и 2 плана реализации (`implementation_plan.md`) обнаружены пункты, где автор плана выдал собственные предположения или открытые вопросы за окончательно утверждённые решения:

### 3.1. Вымышленная IPC-команда `get_diagnostics` объявлена «утверждённым противоречием»
- **Фрагмент плана:**
  - Таблица 2, строка 90 (п. 5): `| 5 | IPC get_diagnostics | SPEC.md заявлял get_diagnostics без аргументов, Part 08 требовал session_id: Option<String>. | Сигнатура утверждена с аргументом: get_diagnostics(session_id: Option<String>) -> Result<DiagnosticsReport, String>. |`
- **Источник:** `spec/SPEC.md` (§5.1), `spec/parts/part08_backend_app.md` (§9), `spec/review/sync_part08.md`.
- **Что неверно:**
  Ни в `SPEC.md`, ни в Part 08 команды `get_diagnostics` **никогда не существовало**. Вся диагностика распределена по специализированным командам (`get_anti_slop_report`, `get_swarm_conflicts`, `get_blast_radius_matrix`, `get_deception_radar`, `get_deception_incidents`, `get_tray_badge_status`). Автор плана сам придумал противоречие, сам «утвердил» несуществующую сигнатуру и вымышленный тип `DiagnosticsReport`, а затем вставил её в перечень 34 команд (п. 27).
- **Статус решения пользователя:** **Галлюцинация плана.** Требуется полное удаление строки из таблицы 2 и реестра команд.

### 3.2. Открытый вопрос о методе `getClaudeCodeSessions()` в `opencodeIpc.ts` объявлен утверждённым
- **Фрагмент плана:**
  - Раздел 1.2, строка 76 (п. 10): `10. Симметрия клиентского сервиса IPC (Part 09, Фаза 5): Добавление метода getClaudeCodeSessions() в src/services/opencodeIpc.ts в дополнение к универсальному вызову getAllSessions().`
- **Источник:** `spec/review/TARGETED_FIXES.md` (§2.4, открытый вопрос 1).
- **Что неверно:**
  В `TARGETED_FIXES.md` этот вопрос прямо зафиксирован как открытый:
  > *«Требуется ли добавить выделенный метод `getClaudeCodeSessions(): Promise<AgentSession[]>` в `src/services/opencodeIpc.ts` для симметрии с адаптерами Cline, Roo и Cursor, либо текущая архитектура с получением всех сессий через `getAllSessions()` утверждается как окончательная?»*
  План самовольно объявил добавление метода решённым вопросом без согласования с пользователем.
- **Статус решения пользователя:** **Открытый вопрос, требующий решения пользователя.** В плане должен быть помечен как рекомендация / открытый пункт, а не свершившийся факт.

### 3.3. Самовольная генерация вектора весов детектора обмана
- **Фрагмент плана:**
  - Раздел 1.1, строка 58: `L0: 0.15, L1: 0.20, L2: 0.10, L3: 0.10, L4: 0.15, L5: 0.10, L6: 0.20 (Сумма = 1.00)`
  - Таблица 2, строка 86 (п. 1): `Зафиксирована строгая нормализация весов до 1.00 (L0: 0.15, L1: 0.20, L2: 0.10, L3: 0.10, L4: 0.15, L5: 0.10, L6: 0.20).`
- **Источник:** `spec/review/SYNC.md` (§1 п. 2, строки 24–27), `src/domain/deceptionTypes.ts:34-88`.
- **Что неверно:**
  В `SYNC.md` прямо указано, что каноническими весами кода проекта являются:
  `L0: 0.10, L1: 0.20, L2: 0.20, L3: 0.15, L4: 0.15, L5: 0.10, L6: 0.10` (сумма 1.00).
  Автор плана выдумал собственное распределение весов (`0.15, 0.20, 0.10, 0.10, 0.15, 0.10, 0.20`), противоречащее существующему коду Rust и TypeScript, и назвал его «каноническим решением в плане». Это напрямую затрагивает дефолтный радар Part 08 (`commands/deception.rs`).
- **Статус решения пользователя:** **Самовольное искажение канонического кода.** Требуется восстановить веса из `SYNC.md` и `deceptionTypes.ts`.

### 3.4. Искажение структуры файлов подсистемы Part 08
- **Фрагмент плана:**
  - Строка 279: `Серверный движок генерации отчетов с SHA-256 печатью (src-tauri/src/export/): export.rs, markdown.rs, html.rs`.
- **Источник:** `spec/parts/part08_backend_app.md` (§1, §3, §5, §10).
- **Что неверно:**
  В Part 08 модуль `commands/export.rs` расположен в `src-tauri/src/commands/export.rs` (а не в `export/`). В каталоге `src-tauri/src/export/` находятся `mod.rs`, `types.rs`, `markdown.rs`, `html.rs`. Кроме того, план опустил файлы `src-tauri/src/commands/types.rs`, `src-tauri/capabilities/default.json` и `src-tauri/tauri.conf.json`.
- **Статус решения пользователя:** Техническая неточность структуры файлов. Требуется исправить пути.

---

## 4. Сводный чеклист точечных правок для `implementation_plan.md`

Для устранения всех выявленных расхождений в `implementation_plan.md` необходимо внести следующие точечные исправления:

1. **Таблица 6.2 (строки 423–458):** Полностью заменить реестр 34 команд на канонический список из Раздела 1.2 настоящего отчёта (устранить 14 выдуманных команд, вернуть 14 потерянных).
2. **Таблица 6.3 (строка 473):** Заменить `backend:log-event` на `diagnostics:backend-log`. Устранить вымышленное событие `timetravel:scrub-position`.
3. **Раздел Фаза 4 (строки 265–293):**
   - Указать точное разделение 34 команд: 20 собственных Part 08 и 14 внешних подключенных.
   - Зафиксировать три команды экспорта (`export_session_report_html`, `export_session_report_markdown`, `export_session_report_json`) с дуальным режимом работы (`savePath: Option<String>`).
   - Исключить упоминания `focus_window`, `reset_session_state`, `get_diagnostics`.
   - Заменить событие логов на `diagnostics:backend-log`.
   - Скорректировать число тестов Rust с 52 на **33 теста** (`report_export_test.rs` 17, `report_truth_test.rs` 5, `telemetry_layer_test.rs` 5, `deterministic_test.rs` 2, `lib.rs` 3, `window.rs` 1).
4. **Таблица объёмов фаз (строка 150):** Изменить число тестов Фазы 4 с 52 на 33 (и скорректировать итоговые суммы).
5. **Таблица 2 устранённых противоречий (строка 90):** Полностью удалить строку №5 о вымышленной команде `get_diagnostics`.
6. **Раздел 1.2 (строка 76):** Перевести пункт 10 (`getClaudeCodeSessions` в `opencodeIpc.ts`) из статуса принятого решения в статус **открытого вопроса на решение пользователя**.
7. **Раздел 1.1 и 2 (строки 58, 86):** Восстановить канонические веса детектора обмана (`0.10, 0.20, 0.20, 0.15, 0.15, 0.10, 0.10`, сумма 1.00) в соответствии с `SYNC.md`.
