# Ревью спецификации Part 08: Backend Application Layer — Tauri IPC Commands, Capabilities & Report Export

Документ аудита и исправления технической спецификации подсистемы Part 08 (`spec/parts/part08_backend_app.md`).

---

## 1. Сводка находок по категориям (пункты 1–6)

| № | Категория | Количество | Краткое описание |
|---|---|:---:|---|
| 1 | **Пропуски** | **15** | Отсутствовали вызовы `app.manage()`, макрос точки входа mobile, полный каталог 34 команд IPC (14 внешних команд), вспомогательные структуры `SessionExportPayload`, `SnapshotPatchSummary`, функция сортировки событий, вспомогательные методы парсинга и форматирования чисел, полные белые и черные списки фильтрации файлов/команд, а также 9 тестов в матрице верификации. |
| 2 | **Выдумки** | **1** | Утверждение о текущем статусе реализации в шапке документа («Реализовано и верифицировано в Part 08...»), недопустимое для спецификации, предназначенной для реализации с нуля. |
| 3 | **Неточности** | **5** | Расхождения в количестве тестов в шапке (`report_export_test.rs`: 15 вместо 17; `report_truth_test.rs`: 6 вместо 5; `telemetry_layer_test.rs`: 4 вместо 5); неполная схема `session_data_val` (отсутствовало 10 полей из 28); неточный каскадный порядок разрешения маршрутов в `resolve_session_route`. |
| 4 | **Расплывчатость** | **4** | Не было специфицировано дуальное поведение IPC-команд экспорта (`save_path = None` vs `save_path = Some(path)`); не был зафиксирован расчет фоллбэка длительности при `created_at_ms == 0`; не были специфицированы точные задержки `write_with_retry` (50, 150, 450 мс); не описана логика обработки ошибок и дедупликации с локальной БД в `get_all_sessions`. |
| 5 | **Заглушки** | **1** | Пустой блок `if` с недописанными комментариями разработчика в функции `is_valid_modified_file_path` (`commands/export.rs:106-110`). |
| 6 | **Подозрения на ошибки в коде** | **2** | 1) Обнуление счетчиков реплик и шагов LLM в отчетах локальных сессий OpenCode из-за неполного `export_stats` в `session_resolver.rs:311-315`.<br>2) Ложноположительное срабатывание `is_cursor_task` для всех сессий из-за проверки только наличия каталога Cursor на диске в `commands/universal.rs:38-40`. |
| **Σ** | **Всего находок** | **28** | Все замечания устранены непосредственно в `spec/parts/part08_backend_app.md`. |

---

## 2. Список изменений в спецификации (Было -> Стало)

### 2.1. Шапка документа и метаданные
- **Было**: Утверждение о статусе реализации «Статус: Реализовано и верифицировано в Part 08...». Заниженные/неточные счетчики тестов: `report_export_test.rs` (15 тестов), `report_truth_test.rs` (6 тестов), `telemetry_layer_test.rs` (4 теста).
- **Стало**: Утверждение о статусе реализации удалено; зафиксировано нормативное назначение документа (руководство для реализации с нуля). Скорректированы точные числа тестов: `tests/report_export_test.rs` (17 тестов), `tests/report_truth_test.rs` (5 тестов), `tests/deterministic_test.rs` (2 теста), `tests/telemetry_layer_test.rs` (5 тестов), модульные тесты `lib.rs` (3 теста) и `window.rs` (1 тест) — суммарно 33 теста.

### 2.2. Инициализация и диспетчер команд (`lib.rs`, раздел 3.4)
- **Было**: Описан только базовый запуск билдера Tauri и перечислено 20 собственных команд.
- **Стало**: Добавлено описание аннотации `#[cfg_attr(mobile, tauri::mobile_entry_point)]`, регистрация трех дескрипторов в managed state (`app.manage(diag_handle)`, `app.manage(Arc::clone(&watcher))`, `app.manage(deception_coordinator)`). Приведен полный каталог из 34 зарегистрированных IPC-команд с явным разделением на 20 собственных команд Part 08 и 14 внешних команд из Parts 02, 03, 05, 07.

### 2.3. Телеметрия и трейсинг (`telemetry/mod.rs`, раздел 4)
- **Было**: Схематичное упоминание `BackendLogEvent` и `DiagnosticsLayer`.
- **Стало**: Добавлен расчет времени события `now_ms()`, детальное описание посетителя `MessageExtractor` (методы `record_str`, `record_debug`, `into_message`), реализация дескриптора `DiagnosticsLayerHandle` с автоматическим абортом фоновой задачи в `Drop`.

### 2.4. DTO и модели данных (раздел 5)
- **Было**: Отсутствовали `SessionExportPayload`, `SnapshotPatchSummary`, `SnapshotPatchItem`, `ProcessMemoryDto`.
- **Стало**: Добавлены полные сигнатуры всех DTO с правилами сериализации `rename_all = "camelCase"`, инвариантом `costUsd = null` / `costSource = "unknown"`.

### 2.5. Маршрутизатор сессий (`commands/session_resolver.rs`, раздел 6)
- **Было**: Неполный порядок разрешения маршрутов, отсутствие функции сортировки событий.
- **Стало**: Зафиксирован пошаговый каскад разрешения маршрутов (1: импортированные, 2: префиксы ses_/session_, 3: Antigravity, 4: Universal probe, 5: локальная БД OpenCode, 6: фоллбэк Universal). Добавлена функция `sort_events_by_timestamp` и подробно задокументировано подозрение на ошибку в `load_opencode_aggregate`.

### 2.6. Универсальные агенты (`commands/universal.rs`, раздел 7)
- **Было**: Краткое описание предикатов.
- **Стало**: Детально расписаны предикаты `is_cline_task`, `is_roo_task`, `is_cursor_task`. Задокументировано подозрение на ошибку в `is_cursor_task` (ложный возврат `true` при наличии установленного Cursor). Описано зондирование с неограниченным лимитом `load_sessions(0)` и трансляция карточек `StepCard` в `AgentEvent::StepCompleted`.

### 2.7. Общие команды хоста и сессий (`commands/mod.rs`, раздел 9)
- **Было**: Описаны только `get_process_memory_info`, `get_host_processes_status`, `get_all_sessions`.
- **Стало**: Добавлены описания `get_opencode_db_status`, `get_antigravity_db_status`, `get_opencode_sessions` (с ошибкой при отсутствии БД), `get_antigravity_sessions`, `get_claude_code_sessions`, маршрутизируемых команд `load_session_events`, `get_session_aggregate`, `poll_session_events`, а также реестр реэкспортированных модулей.

### 2.8. Движок отчетов и экспорт (`commands/export.rs`, `export/`, раздел 10)
- **Было**: Неполное описание этапов генерации, отсутствие списков расширений, инструментов, отсутствие сигнатур генераторов.
- **Стало**: 
  - Зафиксирована заглушка в `commands/export.rs:106-110` (пустой блок `if`).
  - Добавлен полный белый список из 37 допустимых расширений файлов в `is_valid_modified_file_path`.
  - Добавлен перечень командных инструментов (`run_command`, `bash`, `execute`, `execute_command`, `command`, `terminal`, `exec`, `sh`, `process_run`) и ключей аргументов (`command`, `CommandLine`, `cmd`).
  - Добавлены черные списки read-only инструментов и read-only diff команд.
  - Приведена исчерпывающая 28-потоковая схема объекта `session_data_val`.
  - Добавлено описание вспомогательной функции `format_number` (группировка тысяч запятыми).
  - Специфицированы методы `HtmlReportGenerator` (`new`, `generate_report_string`, `generate_standalone_report`).
  - Зафиксировано дуальное поведение команд IPC экспорта (`save_path = None` -> возврат содержимого в UI; `save_path = Some(path)` -> запись на диск через `write_with_retry` и возврат SHA-256 печати).

### 2.9. Матрица верификации (раздел 13)
- **Было**: Таблица содержала 24 теста, 9 тестов были пропущены.
- **Стало**: Таблица расширена до полных 33 тестов (17 в `report_export_test.rs`, 5 в `report_truth_test.rs`, 5 в `telemetry_layer_test.rs`, 2 в `deterministic_test.rs`, 3 в `lib.rs`, 1 в `window.rs`).

---

## 3. Выявленные подозрения на ошибки в коде

### 3.1. ⚠️ Подозрение 1: Обнуление счетчиков реплик и шагов в отчетах OpenCode (`session_resolver.rs:311-315`)
- **Где обнаружено**: `src-tauri/src/commands/session_resolver.rs`, функция `load_opencode_aggregate`.
- **Суть проблемы**:
  При загрузке агрегата локальной сессии OpenCode структура `export_stats` формируется с неполными полями:
  ```rust
  let export_stats = Some(SessionExportStats {
      file_diff_stats,
      ..Default::default()
  });
  ```
  Поля `user_turns`, `assistant_messages`, `llm_steps_start`, `llm_steps_finish`, `peak_step_context_tokens`, `snapshot_patches` остаются дефолтными (нулевыми/пустыми).  
  В дальнейшем в `commands/export.rs:314-345` движок генерации отчета проверяет:
  ```rust
  let (...) = if let Some(ref stats) = aggregate.export_stats {
      (stats.user_turns, stats.assistant_messages, stats.llm_steps_start, stats.llm_steps_finish, ...)
  } else {
      // Fallback: честный подсчет по событиям events
  };
  ```
  Поскольку `export_stats` установлен как `Some(...)`, ветка `else` блокируется, и отчет экспортирует нули для реплик пользователя и шагов LLM.
- **Рекомендация по исправлению**:
  Либо вычислять реальные счетчики реплик и шагов при сборке `export_stats` в `load_opencode_aggregate`, либо не выставлять `export_stats` (оставлять `None`), либо в `build_session_export_payload` при нулевых значениях счетчиков в `export_stats` переходить на fallback по массиву `events`.

### 3.2. ⚠️ Подозрение 2: Ложное срабатывание `is_cursor_task` для всех сессий (`commands/universal.rs:38-40`)
- **Где обнаружено**: `src-tauri/src/commands/universal.rs`, функция `is_cursor_task`.
- **Суть проблемы**:
  ```rust
  fn is_cursor_task(session_id: &str) -> bool {
      session_id.starts_with("cursor_") || CursorLocator::locate_workspace_storage_dir().is_some()
  }
  ```
  Метод `CursorLocator::locate_workspace_storage_dir().is_some()` возвращает `true` всегда, когда на компьютере пользователя установлен или запущен Cursor, независимо от того, какому агенту принадлежит переданный `session_id`. В результате предикат возвращает `true` для любых сессий, инициируя паразитные опросы базы Cursor в `find_universal_session_aggregate` и `poll_universal_events`.
- **Рекомендация по исправлению**:
  Проверять физическое наличие каталога или файлов сессии `session_id` внутри директории `workspaceStorage` Cursor (по аналогии с тем, как `is_cline_task` и `is_roo_task` проверяют наличие файла `ui_messages.json` в каталоге задачи).

---

## 4. Нерешённые вопросы и архитектурные открытые пункты

1. **Технический долг TD-07 (Tauri Capabilities ACL)**:
   Файл `src-tauri/capabilities/default.json` декларирует базовые права `core:default`. При дальнейшем расширении IPC-команд (плагины диалогов, буфер обмена, fs) потребуется своевременно дополнять манифест capabilities для предотвращения ACL-отказов в production.
2. **Пустой stub-блок в `is_valid_modified_file_path`**:
   Необходимо принять решение: либо удалить пустой блок `if` (строки 106-110 в `commands/export.rs`), либо явно добавить поддержку специфических dotfiles (`.gitignore`, `.env`), убрав комментарии-заглушки.
