# Отчёт ревью спецификации Part 01: Backend Core — Storage WAL, Resilient Win32 IO & Low-Level Streaming

> **Дата проведения ревью**: 2026-10-11  
> **Целевой документ**: `spec/parts/part01_backend_core.md`  
> **Проверенные файлы кодовой базы**: 22 файла Part 01 (`domain/`, `storage/`, `streaming/`, `process/`, `timetravel/`, `metrics/`), связанные тесты (`tests/domain_model_test.rs`, `storage_wal_test.rs`, `dedup_hlc_test.rs`, `streaming_batcher_test.rs`, `process_detector_test.rs`, `timetravel_test.rs`), `PROJECT_STATE.md` и документация подсистем.

---

## 1. Сводка находок по категориям (Пункты 1–6)

| № | Категория | Количество находок | Краткое описание |
|---|---|:---:|---|
| 1 | **Пропуски** | **15** | Недостающие методы (`AgentEvent::timestamp_ms`, `sequence_id`, `HlcClock::new`, `SqliteWalReader::build_uri`), типы ошибок (`WatcherError`), структуры (`RawAgentRecord`, `WatcherHandle`, `ProcessMemoryDto`), конструкторы и трейты `Default` |
| 2 | **Выдумки** | **2** | Утверждения о статусе старого кода («реализовано и верифицировано»), неверное предположение о наложении git-diff в Time-Travel (в коде сохраняется строка patch) |
| 3 | **Неточности** | **5** | Неточное количество задержек в backoff retry SQLite (4 задержки вместо 5), оператор в `deterministic_verify` (`saturating_add` вместо просто `+`), `RecursiveMode::NonRecursive` в watcher, приравнивание `cline_running` / `roo_running` к `vscode_running`, отсутствие Claude Code в векторе агентов |
| 4 | **Расплывчатость** | **3** | Общие фразы о микро-батчинге заменены на точные емкости очередей и таймауты; эвристики фильтрации процессов детализированы по флагам Electron; нормализация путей SQLite расписана пошагово |
| 5 | **Заглушки** | **2** | `RequestCostCalculator::calculate` (всегда `None` по инварианту INV-12), `StateDelta::FileModified` (сохранение patch напрямую вместо диффа) |
| 6 | **Подозрения на ошибки в коде** | **4** | Неиспользуемая ошибка `SequenceOutOfRange`, рассинхрон детекции Claude Code и счетчика `total_running_agents`, вызов `contains` в `LruCache` без обновления recency, потенциальная проблема с URI POSIX путей |

---

## 2. Список исправлений в спецификации (Было → Стало)

1. **Статус подсистемы**:
   - *Было*: `> **Статус подсистемы**: Реализовано и верифицировано (22 файла, 1 614 LOC Rust, тесты: ...)`
   - *Стало*: Убрано утверждение о статусе реализации старого кода. Спецификация описывает требования для чистой реализации с нуля.
2. **Методы `AgentEvent`**:
   - *Было*: Перечисление содержало только список вариантов без методов.
   - *Стало*: Добавлены методы `timestamp_ms(&self) -> u64` (извлекает время события с учетом вариантов сессий) и `sequence_id(&self) -> Option<u64>` (возвращает `Some(sequence_id)` для шагов/метрик и `None` для сессий).
3. **Значение по умолчанию для `StreamingChannel`**:
   - *Было*: Просто список вариантов перечисления.
   - *Стало*: Явно указано `#[default]` на `RawThinking` (`"raw_thinking"`).
4. **Конструктор `HlcClock` и форматирование**:
   - *Было*: Описаны только поля `node_id` и `latest`.
   - *Стало*: Добавлен `HlcClock::new(node_id: u16) -> Self` с `latest` равным `physical_time_ms: 0, logical_counter: 0, node_id` и канонический формат `Display`: `"{}-{:04x}-{:04x}"`.
5. **Сырая запись SQLite `RawAgentRecord`**:
   - *Было*: Упоминалась лишь как возвращаемый тип функции `query_incremental_records`.
   - *Стало*: Выделена как полноценная доменная DTO структура: `id: i64`, `session_id: String`, `event_type: String`, `payload_json: String`, `timestamp_ms: i64`.
6. **Алгоритм экспоненциального отката в `open_connection_with_retry`**:
   - *Было*: «последовательность задержек: 15 мс, 30 мс, 60 мс, 120 мс, 240 мс».
   - *Стало*: Уточнено: `max_attempts = 5`, между 5 попытками выполняются ровно 4 паузы со сном потока (`15 мс`, `30 мс`, `60 мс`, `120 мс`). На 5-й попытке происходит выход с `Err(err)` без сна на 240 мс.
7. **Типы ошибок и дескриптор `DbWalWatcher`**:
   - *Было*: Упомянуты лишь методы создания и запуска наблюдателя.
   - *Стало*: Добавлен enum `WatcherError` (`Notify`, `DirectoryNotFound`), структура `WatcherHandle` с реализацией `Drop` (атомарный сброс флага `stop_flag`), конструкторы `new`, `for_db_file`, метод `with_extensions`, и режим `RecursiveMode::NonRecursive`.
8. **Конструкторы и логика завершения `StreamingEngine`**:
   - *Было*: Описан только `StreamingEngine::with_sink`.
   - *Стало*: Добавлены `StreamingEngine::new(app: AppHandle)` и `TauriAppSink::new(app: AppHandle)`. Детализировано поведение при `Disconnected` (принудительный сброс оставшихся батчей перед выходом) и таймстемп `DropWarning` (`chrono::Utc::now().timestamp_millis()`).
9. **Эвристики детекции агентов и Claude Code**:
   - *Было*: Не было зафиксировано, что `AgentKind` не содержит `ClaudeCode`, а `scan_running_agents()` не учитывает Claude Code.
   - *Стало*: Детализированы правила фильтрации по CLI-аргументам (отсечение `--type=...`), порядок поиска БД `locate_opencode_db()`, а также специфика вычисления `HostProcessesStatus`.
10. **Движок Time-Travel**:
    - *Было*: Отсутствовали конструктор, методы `has_snapshot_at`, `record_milestone`, `get_milestones`.
    - *Стало*: Добавлен конструктор `TimeTravelEngine::new(snapshot_interval: u64)` с `.max(1)`, все публичные методы работы с вехами и снимками, а также уточнено поведение `StateDelta::FileModified`.
11. **Метрики телеметрии (`metrics`)**:
    - *Было*: Не было реализации `Default` для структур; в `TokenVelocityEma` не были указаны `current(&self)` и `reset(&mut self)`.
    - *Стало*: Описаны `Default` для `ContextWindowGauge` и `RequestCostCalculator`, методы `current()` и `reset()` для `TokenVelocityEma`, а также защита диапазона `alpha.clamp(0.01, 1.0)`.
12. **Команда `deterministic_verify`**:
    - *Было*: Написано `u64 (результат a + b)`.
    - *Стало*: Написано `u64 (результат a.saturating_add(b))`.
13. **DTO памяти процесса `ProcessMemoryDto`**:
    - *Было*: Краткая запись в таблице.
    - *Стало*: Добавлено точное DTO-описание с полями `resident_set_bytes: u64` и `formatted_mb: String` (округление `{:.0}MB`).

---

## 3. Подозрения на ошибки в коде

1. ⚠️ **Неиспользуемый вариант ошибки `TimeTravelError::SequenceOutOfRange`**:
   - **Где**: `src-tauri/src/timetravel/engine.rs`.
   - **Проблема**: Ошибка `SequenceOutOfRange(u64)` объявлена в enum, но нигде в `scrub_to` не возвращается. При запросе `seq > max_seq` движок просто прогоняет имеющиеся дельты и принудительно возвращает `state.sequence_id = seq`.
   - **Как должно быть**: В начале `scrub_to` необходимо проверять `if seq > self.current_state.sequence_id => return Err(TimeTravelError::SequenceOutOfRange(seq))`.
2. ⚠️ **Отсутствие `ClaudeCode` в `AgentKind` и искажение `total_running_agents`**:
   - **Где**: `src-tauri/src/process/detector.rs`.
   - **Проблема**: В `AgentKind` нет варианта для Claude Code, и `scan_running_agents()` не создает `DetectedAgent` для процессов Claude. При этом `get_host_processes_status()` проверяет Claude Code отдельно (`claude_code_running = true`). В итоге `total_running_agents = agents.len()` занижает реальное количество агентов.
   - **Как должно быть**: Добавить `AgentKind::ClaudeCode`, детектировать его в `scan_running_agents()` и включать в общий подсчет.
3. ⚠️ **`LruCache::contains` не обновляет recency в `EventDeduplicator`**:
   - **Где**: `src-tauri/src/streaming/dedup.rs`.
   - **Проблема**: Вызов `guard.contains(&hash)` проверяет наличие, но не перемещает элемент в «голову» LRU-очереди. Повторяющиеся события могут преждевременно вытесняться при достижении лимита 200 000.
   - **Как должно быть**: Использовать `guard.get(&hash).is_some()` для обновления позиции элемента при попадании.
4. ⚠️ **Потенциально хрупкая нормализация путей SQLite URI на POSIX**:
   - **Где**: `src-tauri/src/storage/sqlite_wal.rs`.
   - **Проблема**: Функция `build_sqlite_wal_uri` выполняет `path_str.trim_start_matches('/')`, а затем формирует `format!("file:///{clean_path}...")`. На POSIX это опирается на предположение о ровно одном ведущем слэше.
   - **Как должно быть**: Использовать кроссплатформенную нормализацию с явным разделением логики для Windows и UNIX.

---

## 4. Нерешённые вопросы и связи с другими частями

1. **Связь с Part 08 (IPC Commands)**:
   - Команды `get_host_processes_status`, `get_process_memory_info` и `deterministic_verify` вызываются фронтендом через Tauri invoke. В кодовой базе они зарегистрированы в `src-tauri/src/commands/mod.rs` (Part 08), но их доменная реализация находится в Part 01 (`process::detector`, `sysinfo`). В спецификации зафиксировано, что Part 01 предоставляет типы и логику, а регистрация IPC осуществляется на уровне слоя команд.
2. **Вопрос по семантике перемотки Time-Travel**:
   - Должна ли перемотка на номер шага `seq`, превышающий текущий прогресс сессии, отклоняться ошибкой `SequenceOutOfRange`, или спецификация допускает «мягкое» восстановление последнего известного снимка с выставлением запрошенного `sequence_id`? (В коде сейчас работает второй вариант, хотя ошибка объявлена). Рекомендуется сделать валидацию строгой.
3. **Вопрос по адаптеру Claude Code**:
   - Почему процессы Claude Code исключены из общего списка `DetectedAgent` в `AgentDetector`, хотя адаптер Claude Code (Part 04) полноценно реализован? Рекомендуется унифицировать перечисление `AgentKind`.
