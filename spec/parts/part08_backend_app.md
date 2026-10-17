# Спецификация Part 08: Backend Application Layer — Tauri IPC Commands, Capabilities & Report Export

> **Состав подсистемы**: 15 файлов (2 149 LOC Rust + JSON конфигурации), 34 зарегистрированные IPC-команды (20 реализованы в модулях Part 08, 14 подключены из Parts 02, 03, 05, 07), 2 системных события Tauri (`diagnostics:backend-log`, `popout_closed`). Тестовые сьюты: `tests/report_export_test.rs` (17 тестов), `tests/report_truth_test.rs` (5 тестов), `tests/deterministic_test.rs` (2 теста), `tests/telemetry_layer_test.rs` (5 тестов), модульные тесты `lib.rs` (3 теста) и `window.rs` (1 тест).  
> **Назначение документа**: Исчерпывающее техническое руководство и эталонная спецификация для реализации прикладного слоя десктоп-бэкенда Agent Observability Inspector (`ai.opencode.observability.inspector`) с нуля.

---

## 1. Назначение части и архитектурный контекст

Подсистема **Part 08 (Backend Application Layer)** является связующим прикладным ядром всего приложения **Agent Observability Inspector**. Она объединяет все низкоуровневые сервисы бэкенда (хранилище SQLite WAL, адаптеры 6 агентных платформ, движки детекции обмана, Anti-Slop Guardian, Swarm Conflict Radar (Радар конфликтов роя), фоновый супервизор зависания и системный трей) в единый десктопный рантайм на базе фреймворка **Tauri v2**.

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                               React 19 Frontend (Vite, Port 1430)                      │
└──────────────────────────────────────────┬─────────────────────────────────────────────┘
                                           │ invoke("command_name", args) / listen(event)
                                           ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                Part 08: Backend Application Layer (Tauri v2 Runtime)                   │
│                                                                                        │
│  ┌───────────────────────┐  ┌─────────────────────────┐  ┌──────────────────────────┐  │
│  │   Desktop Lifecycle   │  │   DiagnosticsLayer      │  │ Capabilities & Security  │  │
│  │  (main.rs / lib.rs)   │  │  (tracing -> UI events)  │  │ (capabilities/default)   │  │
│  └───────────┬───────────┘  └─────────────┬───────────┘  └─────────────┬────────────┘  │
│              │                            │                            │               │
│              ▼                            ▼                            ▼               │
│  ┌──────────────────────────────────────────────────────────────────────────────────┐  │
│  │                Tauri IPC Commands Dispatcher (34 Registered Commands)            │  │
│  └──────┬──────────────────────┬──────────────────────┬──────────────────────┬──────┘  │
│         │                      │                      │                      │         │
│         ▼                      ▼                      ▼                      ▼         │
│  ┌──────────────┐     ┌──────────────────┐   ┌─────────────────┐   ┌─────────────────┐ │
│  │Session Router│     │ Universal Agents │   │Detached Windows │   │ Offline Report  │ │
│  │ (ROUTE_CACHE)│     │(Cline, Roo, Curs)│   │(WebviewWindow)  │   │  Audit Engine   │ │
│  └──────┬───────┘     └────────┬─────────┘   └────────┬────────┘   │(HTML / MD / JSON│ │
│         │                      │                      │            │+ Crypto Seal)   │ │
│         │                      │                      │            └────────┬────────┘ │
└─────────┼──────────────────────┼──────────────────────┼─────────────────────┼──────────┘
          │                      │                      │                     │
          ▼                      ▼                      ▼                     ▼
   Parts 01..04            Part 04 Adapters         OS Webview2           File System /
(Storage & Adapters)      (Filesystem Probes)    (Detached Windows)      Obsidian Vault
```

### Ключевые зоны ответственности:
1. **Точка входа и инициализация рантайма (`main.rs`, `lib.rs`)**: запуск оконной подсистемы без консольного окна Windows в release-сборке (`windows_subsystem = "windows"`), настройка `tauri::Builder`, внедрение глобальных сервисов (`StagnationWatcherService`, `DeceptionCoordinator`) в управляемое состояние (`app.manage()`), регистрация трея Windows и старт супервизора.
2. **Безопасность и модель разрешений Tauri v2 (`tauri.conf.json`, `capabilities/default.json`)**: декларация прав `core:default` для главного окна `main`, устраняющая ACL-блокировки вызовов IPC, фиксация геометрии окна и привязка к строгому порту фронтенда **1430**.
3. **Асинхронный мост системной диагностики (`telemetry/mod.rs`)**: кастомный слой `DiagnosticsLayer` для `tracing-subscriber`, перехватывающий системные события уровней `WARN` и `ERROR` без блокировок Tokio-рантайма через `mpsc::unbounded_channel` и транслирующий их во фронтенд через Tauri-событие `diagnostics:backend-log`.
4. **Многодвижковый маршрутизатор сессий (`commands/session_resolver.rs`)**: потокобезопасный кэш `ROUTE_CACHE` с быстрым разрешением источника сессии (OpenCode SQLite WAL, OpenCode импортированный JSON, Antigravity Protobuf/SQLite, Claude Code JSONL, универсальные агенты Cline / Roo / Cursor) и каскадными фоллбэками.
5. **Команды универсальных агентов (`commands/universal.rs`)**: изоляция запросов списков сессий и полиморфных событий карточек шагов для Cline, Roo-Code и Cursor на основе файловых эвристик.
6. **Управление открепленными окнами (`commands/window.rs`)**: динамическое порождение изолированных открепленных окон (Detached Windows) `agent-popout-{agent_id}` (`WebviewWindowBuilder`) с передачей контекста через URL query (`mode=detached`) и синхронизацией закрытия через события.
7. **Серверный движок генерации аудиторских отчетов (`commands/export.rs`, `export/`)**: автономные, независимые от сети отчеты в форматах HTML (с внедренным JSON-хранилищем `session-vault` и DOM-рантаймом), Markdown (для Pull Request и Obsidian) и сырого JSON с расчетом 64-символьной криптографической печати неизменяемости **SHA-256 Cryptographic Seal (Криптографическая печать)**, нормализацией путей, фильтрацией синтетических артефактов и динамическим аудитом тестов (DoD Verification Ledger).
8. **Детерминированный шлюз верификации (`deterministic_verify`)**: обязательная арифметическая проверка с насыщением (`a.saturating_add(b)`), гарантирующая отсутствие фиктивных заглушек и проверяющая целостность IPC-моста между Rust и WebView.

---

## 2. Архитектурные требования и инварианты

При реализации части с нуля должны строго соблюдаться следующие обязательные инварианты проекта:

| ID | Название | Формулировка инварианта | Реализация в Part 08 |
|---|---|---|---|
| **INV-03** | Fail Loudly & No Silent Fallbacks | Любая ошибка ввода-вывода, повреждение файла или отсутствие сессии в адаптере обязана возвращаться в виде явного `Result::Err(String)` с информативным контекстом ошибки. Полный запрет на проглатывание ошибок через пустые fallbacks (`unwrap_or_default()`). | `commands/mod.rs`, `session_resolver.rs`, `export.rs` |
| **INV-04** | Honest Empty State & No Mock Injection | Запрещено инжектировать синтетические мок-сессии при отсутствии реальных файлов баз данных. Если БД не найдена, команды возвращают `session_count: 0`, `found: false`, `sessions: []`. | `commands/mod.rs:88-124` (`get_opencode_db_status`, `get_antigravity_db_status`) |
| **INV-05** | Zero-Fake-Stub & Deterministic Verification Gate | Система обязана предоставлять IPC-шлюз точной арифметической проверки без ложноположительных ответов (`48192 + 39182 == 87374`). Сложение больших чисел обязано насыщаться на `u64::MAX` без паники рантайма. Запрещены фиктивные заглушки в проде. | `src-tauri/src/commands/mod.rs:83` (`deterministic_verify`), `tests/deterministic_test.rs` |
| **INV-08** | Tauri Build Safety Gate & Fixed Port | Приложение привязано строго к dev-порту **1430** (`http://localhost:1430`). Сборка выполняется исключительно с вызовом Tauri CLI (`npm run tauri build -- --no-bundle`). | `src-tauri/tauri.conf.json` |
| **INV-11** | Process Lifecycle Isolation | Телеметрия системных процессов опрашивается строго по PID текущего процесса через `sysinfo::Pid`. Категорически запрещены манипуляции с чужими процессами по имени. | `src-tauri/src/commands/mod.rs:63-80` (`get_process_memory_info`) |
| **INV-12** | Model-Agnostic Telemetry | Поскольку агент может работать через proxy combo (OmniRoute), ценовые таблицы и контекстные лимиты никогда не угадываются по строке имени модели. Поле стоимости всегда `costUsd = null` (`costSource = "unknown"`), а `peakContextPct = null`, если размер контекстного окна явно не зафиксирован в самой сессии. | `src-tauri/src/commands/export.rs:427-439` |
| **SEAL-01 / EXP-01** | Cryptographic Seal Integrity | 64-символьная шестнадцатеричная печать SHA-256 вычисляется от компактного JSON-представления сессии ДО внедрения полей `cryptographicSeal` и `exportedAt`. Хэш печати обязан бит-в-бит совпадать между HTML, Markdown и JSON экспортами для одной и той же сессии. | `src-tauri/src/commands/export.rs:768-778`, `tests/report_export_test.rs:242-341` |
| **EXP-02** | Resilient File Persistence | Сохранение файлов отчетов на диск обязано использовать механизм `write_with_retry` с автоматическим созданием родительских директорий и тремя попытками с экспоненциальной задержкой (50 мс, 150 мс, 450 мс) для исключения коллизий блокировок с внешними антивирусами и индексаторами. | `src-tauri/src/commands/export.rs:21-44` |
| **EXP-03** | Dynamic DoD Verification Ledger | В отчет включаются только те тестовые сьюты (`Rust Backend Suite`, `Frontend Test Suite`, `Deterministic Arithmetic Nonce`), которые реально выполнялись в ходе сессии. Если тесты не запускались, в отчете формируется честная запись «Запусков тестов в сессии не обнаружено», запрещено проставлять статус «Not run» для незапущенных тестов сторонних сессий. | `src-tauri/src/commands/export.rs:666-685`, `tests/report_truth_test.rs:328` |
| **EXP-04** | Sanitized Path Receipt Deduplication | Списки измененных файлов очищаются от синтетических идентификаторов шагов (`file_[0-9a-f-]{36}...`), debug-логов, нормализуются к единому регистру диска Windows (`F:/...`), объединяют относительные пути с корнем сессии `working_directory` и отсекают операции read-only инструментов (`read`, `grep`, `git diff`, `cat`). | `src-tauri/src/commands/export.rs:46-133, 487-580` |
| **TD-07** | Tauri Capabilities ACL Integrity | *(Открытый технический долг, решение SPEC.md §11.9)* Каталог `src-tauri/capabilities/default.json` обязан содержать валидный JSON-манифест безопасности с правами `core:default` для окна `main`. Для базового ядра Tauri v2 прав `core:default` достаточно; при добавлении официальных плагинов Tauri манифест разрешений расширяется. | `src-tauri/capabilities/default.json`, `PROJECT_STATE.md` |

---

## 3. Конфигурация приложения и безопасность Tauri v2

Подсистема конфигурируется двумя декларативными JSON-файлами, определяющими параметры компиляции, окно рабочего стола и разрешения безопасности.

### 3.1. `src-tauri/tauri.conf.json`
Конфигурационный манифест Tauri v2 (`https://schema.tauri.app/config/2`):
- `productName`: `"Agent Observability Inspector"`
- `version`: `"0.1.0"`
- `identifier`: `"ai.opencode.observability.inspector"` (уникальный идентификатор пакета приложения)
- `build`:
  - `beforeDevCommand`: `"npm run dev"`
  - `devUrl`: `"http://localhost:1430"` (строгий порт Vite-сервера)
  - `beforeBuildCommand`: `"npm run build"`
  - `frontendDist`: `"../dist"`
- `app`:
  - `windows`: массив дескрипторов окон. Главное окно:
    - `label`: `"main"`
    - `title`: `"AI Agent Observability Inspector"`
    - `width`: `1440`, `height`: `900`
    - `minWidth`: `800`, `minHeight`: `600`
    - `resizable`: `true`, `fullscreen`: `false`
  - `security`:
    - `csp`: `null` (отключен в development, управляется локально)
- `bundle`:
  - `active`: `false` (по умолчанию сборка бандлов отключена, используется флаг `--no-bundle`)
  - `targets`: `"all"`
  - `icon`: набор системных иконок (`32x32.png`, `128x128.png`, `128x128@2x.png`, `icon.ico`)

### 3.2. `src-tauri/capabilities/default.json`
Манифест управления доступом к Core IPC (Tauri v2 Permissions & ACL):
```json
{
  "$schema": "../gen/schemas/desktop-schema.json",
  "identifier": "default",
  "description": "Default permissions for the main window",
  "windows": ["main"],
  "permissions": [
    "core:default"
  ]
}
```
*Назначение*: Предоставляет окну с меткой `"main"` полный доступ к стандартным API ядра Tauri (`core:default`), включая вызовы IPC-команд, регистрацию слушателей событий и управление собственным жизненным циклом. Без этой декларации все вызовы `invoke` блокируются подсистемой изоляции Tauri 2.  
*Требование к разрешениям (решение SPEC.md §11.9)*: Для базового ядра рантайма Tauri v2 прав `core:default` в `capabilities/default.json` достаточно для полноценной работы десктопного приложения; при подключении официальных плагинов Tauri (fs, dialog, notification и др.) манифест разрешений расширяется соответствующими пакетами прав плагинов.

### 3.3. `src-tauri/src/main.rs`
Минималистичная точка входа процесса:
```rust
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    agent_observability_inspector_lib::run();
}
```
*Правило компилятора*: Директива `#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]` гарантирует, что в релизной сборке для Windows приложение запускается как оконное (WinMain) без отображения паразитного черного консольного окна `cmd.exe`.

### 3.4. `src-tauri/src/lib.rs`
Основная функция инициализации библиотеки `run()` аннотирована макросом `#[cfg_attr(mobile, tauri::mobile_entry_point)]`:
1. Вызывает `tauri::Builder::default()`.
2. Регистрирует хук инициализации `.setup(|app| { ... })`:
   - Клонирует дескриптор `app_handle = app.handle().clone()`.
   - Вызывает `crate::telemetry::DiagnosticsLayer::install(app_handle.clone())`, получая экземпляр слоя трейсинга и дескриптор управления `diag_handle`.
   - Настраивает фильтр переменных окружения `tracing_subscriber::EnvFilter`: берет значение из `RUST_LOG`, либо устанавливает уровень `"info"` по умолчанию (`try_from_default_env().unwrap_or_else(...)`).
   - Инициализирует глобальный реестр `tracing_subscriber::registry()` со слоями `env_filter`, консольного форматирования `fmt::layer()` и кастомного слоя `diag_layer` вызовом `try_init()`.
   - Регистрирует `diag_handle` (`DiagnosticsLayerHandle`) в управляемом состоянии: `app.manage(diag_handle)`.
   - Создает разделяемый экземпляр сервиса зависания `watcher = Arc::new(Mutex::new(StagnationWatcherService::new()))`.
   - Извлекает из него координатор детекции обмана: `deception_coordinator = watcher.lock().unwrap().deception_coordinator()`.
   - Регистрирует `Arc::clone(&watcher)` и `deception_coordinator` (`Arc<Mutex<DeceptionCoordinator>>`) в Tauri State для последующих инъекций в команды IPC.
   - Инициализирует системный трей Windows через `notifications::setup_system_tray(&app_handle)`.
   - Запускает бесконечный асинхронный цикл мониторинга процессов и зависания в Tokio рантайме:
     ```rust
     let watcher_loop = Arc::clone(&watcher);
     let app_loop = app_handle.clone();
     tauri::async_runtime::spawn(async move {
         StagnationWatcherService::run_loop(watcher_loop, app_loop).await;
     });
     ```
3. Регистрирует 34 IPC-команды в диспетчере через макрос `tauri::generate_handler![ ... ]`:
   - **Собственные команды Part 08 (20 команд)**:
     - Хост, БД и сессии: `commands::deterministic_verify`, `commands::get_opencode_db_status`, `commands::get_opencode_sessions`, `commands::get_antigravity_db_status`, `commands::get_antigravity_sessions`, `commands::get_all_sessions`, `commands::load_session_events`, `commands::get_session_aggregate`, `commands::poll_session_events`, `commands::get_claude_code_sessions`, `commands::get_process_memory_info`, `commands::get_host_processes_status`.
     - Универсальные агенты (`universal`): `commands::universal::get_cline_sessions`, `commands::universal::get_roo_sessions`, `commands::universal::get_cursor_sessions`.
     - Открепленные окна (`window`): `commands::window::open_popout_window`, `commands::window::close_popout_window`.
     - Экспорт отчетов (`export`): `commands::export::export_session_report_html`, `commands::export::export_session_report_markdown`, `commands::export::export_session_report_json`.
   - **Подключенные команды других подсистем (14 команд)**:
     - Part 02 (OpenCode Import): `commands::import_opencode_session_json`.
     - Part 03 (Antigravity): `commands::antigravity::get_antigravity_session_aggregate`, `commands::antigravity::poll_antigravity_session_events`.
     - Part 05 (Deception Detector): `commands::deception::get_deception_radar`, `commands::deception::get_deception_incidents`, `commands::deception::audit_code_diff_adhoc`.
     - Part 07 (Diagnostics & Notifications): `commands::notifications::get_tray_badge_status`, `commands::notifications::acknowledge_stagnation_alert`, `commands::notifications::silence_notifications`, `commands::notifications::simulate_stagnation_alert`, `commands::conflict::get_swarm_conflicts`, `commands::conflict::get_blast_radius_matrix`, `commands::anti_slop::get_anti_slop_report`, `commands::anti_slop::audit_test_slop_adhoc`.
4. Запускает приложение вызовом `.run(tauri::generate_context!()).expect("error while running tauri application")`.

---

## 4. Системный трейсинг и телеметрия логов (`telemetry/mod.rs`)

Подсистема перехватывает предупреждения и критические сбои Rust-бэкенда и передает их в UI для отображения в нижней панели диагностики (VS Code Diagnostics & Bottom Panel).

### 4.1. Структура `BackendLogEvent` и временные метки
DTO события лога (`#[derive(Debug, Clone, serde::Serialize)] #[serde(rename_all = "camelCase")]`):
- `level` (`String`): строковый уровень важности в нижнем регистре (`"warn"`, `"error"`).
- `target` (`String`): модуль-источник события (например, `"agent_observability_inspector_lib::storage::sqlite_wal"`).
- `message` (`String`): отформатированное текстовое сообщение лога.
- `timestamp_ms` (`u64`): время возникновения события в миллисекундах от UNIX эпохи, вычисляемое функцией:
  ```rust
  fn now_ms() -> u64 {
      std::time::SystemTime::now()
          .duration_since(std::time::UNIX_EPOCH)
          .unwrap_or_default()
          .as_millis() as u64
  }
  ```

### 4.2. Посетитель `MessageExtractor`
Публичная структура (`#[derive(Default)] pub struct MessageExtractor { message: String }`), реализующая трейт `tracing::field::Visit` для извлечения целевого текста лога (доступна для интеграционных тестов):
- Метод `record_str(&mut self, field, value)`: если имя поля равно `"message"`, сохраняет `value.to_string()`.
- Метод `record_debug(&mut self, field, value)`: если имя поля равно `"message"`, форматирует отладочный вывод `format!("{value:?}")`.
- Метод `pub fn into_message(self) -> String`: потребляет структуру и возвращает накопленную строку сообщения.

### 4.3. Слой `DiagnosticsLayer` и дескриптор `DiagnosticsLayerHandle`
- `DiagnosticsLayer`:
  - `sender`: `Arc<tokio::sync::mpsc::UnboundedSender<BackendLogEvent>>` — неблокирующий передатчик в канал очереди.
  - Метод `pub fn install(app: AppHandle) -> (Self, DiagnosticsLayerHandle)`:
    - Создает неограниченный канал `mpsc::unbounded_channel::<BackendLogEvent>()`.
    - Спавнит фоновую асинхронную задачу через `tauri::async_runtime::spawn` (чтобы не требовать активного Tokio-реактора во время синхронной фазы `.setup()` Tauri).
    - В цикле `while let Some(event) = rx.recv().await` эмитирует события в шину Tauri:
      `let _ = app.emit("diagnostics:backend-log", &event);`.
- `DiagnosticsLayerHandle`:
  - `handle`: `std::sync::Mutex<Option<tauri::async_runtime::JoinHandle<()>>>`.
  - Реализует маркеры `Send` и `Sync` (благодаря `Mutex`), что позволяет регистрировать дескриптор в `app.manage()`.
  - Реализует трейт `Drop`: при завершении работы приложения или сбросе контекста блокирует мьютекс и принудительно вызывает `h.abort()` для предотвращения утечки фонового таска.

### 4.4. Логика фильтрации и защита от рекурсии (`Layer::on_event`)
В методе `on_event` выполняются следующие проверки:
1. **Порог уровня**: `if *meta.level() > Level::WARN { return; }` — события уровней `INFO`, `DEBUG`, `TRACE` отсекаются немедленно и не нагружают IPC-канал.
2. **Защита от циклической рекурсии (Self-Recursion Guard)**:
   ```rust
   if meta.target().starts_with("tauri") || meta.target().starts_with(module_path!()) {
       return;
   }
   ```
   Отсекает внутренние логи самого движка Tauri и события модуля `telemetry`, исключая зацикливание «лог -> emit события -> внутренний лог tauri -> emit».
3. **Формирование события**: сообщение извлекается через `MessageExtractor`, оборачивается в `BackendLogEvent` и отправляется методом `self.sender.send(log_event)`. Ошибки отправки игнорируются (канал закрывается при выходе).

---

## 5. Модели данных и DTO (`commands/types.rs`, `export/types.rs`, `commands/export.rs`)

Все DTO для IPC сериализуются с соглашением `rename_all = "camelCase"` для согласованности с контрактами TypeScript фронтенда.

### 5.1. DTO статусов подключения баз данных (`commands/types.rs`)
- **`OpenCodeDbStatus`** (`#[derive(Debug, Clone, Serialize, Deserialize)]`):
  - `found` (`bool`): флаг физического обнаружения файла `opencode.db` на диске.
  - `path` (`Option<String>`): абсолютный путь к файлу БД.
  - `session_count` (`usize`): количество сессий в таблице `session`.
- **`AntigravityDbStatus`** (`#[derive(Debug, Clone, Serialize, Deserialize)]`):
  - `found` (`bool`): обнаружен ли каталог бесед `%USERPROFILE%/.gemini/antigravity/conversations`.
  - `path` (`Option<String>`): абсолютный путь к каталогу.
  - `session_count` (`usize`): количество найденных баз данных сессий.

### 5.2. DTO агрегата и истории патчей сессии (`commands/types.rs`, `export/types.rs`)
- **`SnapshotPatchSummary`** (`commands/types.rs`, `#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]`):
  - `hash` (`String`): хэш ревизии/снапшота файловой системы.
  - `files` (`Vec<String>`): список файлов, модифицированных в данном снапшоте.
- **`SnapshotPatchItem`** (`export/types.rs`, `#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]`):
  - `hash` (`String`): хэш снапшота.
  - `files` (`Vec<String>`): список файлов (поля сериализуются как `hash` и `files`).
- **`SessionExportStats`** (`commands/types.rs`, `#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, Default)]`):
  - `user_turns` (`usize`): количество реплик пользователя.
  - `assistant_messages` (`usize`): количество ответов ассистента.
  - `llm_steps_start` (`usize`): количество инициаций вызовов LLM.
  - `llm_steps_finish` (`usize`): количество успешных завершений шагов LLM.
  - `peak_step_context_tokens` (`Option<u64>`): пиковый размер контекста отдельного шага.
  - `snapshot_patches` (`Vec<SnapshotPatchSummary>`): хронология снапшотов.
  - `file_diff_stats` (`#[serde(default)] Option<BTreeMap<String, FileDiffStats>>`): статистика ревизий по файлам.
- **`SessionAggregateResponse`** (`commands/types.rs`, `#[derive(Debug, Clone, Serialize, Deserialize)]`):
  - `session` (`AgentSession`): основная карточка сессии агента.
  - `subagents` (`Vec<AgentSession>`): дочерние субагенты, запущенные в рамках сессии.
  - `events` (`Vec<AgentEvent>`): хронологический список всех доменных событий.
  - `total_tokens` (`TokenUsage`): суммарное потребление токенов.
  - `export_stats` (`#[serde(default)] Option<SessionExportStats>`): дополнительная статистика для экспорта.
- **`AllSessionsResult`** (`commands/mod.rs`, `#[derive(Debug, Clone, Serialize, Deserialize)]`):
  - `sessions` (`Vec<AgentSession>`): объединенный список сессий всех адаптеров, отсортированный по `updated_at_ms desc`.
  - `adapter_errors` (`Vec<String>`): диагностические сообщения адаптеров, не сумевших прочитать свои базы (Fail Loudly без прерывания загрузки остальных).
- **`ProcessMemoryDto`** (`commands/mod.rs`, `#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]`):
  - `resident_set_bytes` (`u64`): объем RSS памяти процесса в байтах.
  - `formatted_mb` (`String`): округленная строка в мегабайтах (например, `"142MB"`).
- **`SessionExportPayload`** (`commands/export.rs:14-19`, реэкспортирован в `commands/mod.rs`):
  - `session_data_json` (`String`): компактная каноническая строка JSON (без полей опечатывания), используемая для вычисления SHA-256.
  - `session_data_json_sealed` (`String`): форматированная (pretty) строка JSON со встроенными полями `exportedAt` и `cryptographicSeal`.
  - `markdown_context` (`MarkdownReportContext`): контекст для генератора Markdown.
  - `sha256_seal` (`String`): вычисленный 64-символьный хэш SHA-256.

### 5.3. Контекст генерации отчета `MarkdownReportContext` (`export/types.rs`)
Служит единым источником правды для рендеринга Markdown и HTML (`#[derive(Debug, Clone, Serialize, Deserialize)]`):
- `session_id` (`String`): идентификатор сессии.
- `duration_formatted` (`String`): форматированная длительность (`"Xm Ys"` или `"Xs"`).
- `total_turns` (`usize`), `user_turns` (`usize`), `assistant_messages` (`usize`), `llm_steps_start` (`usize`), `llm_steps_finish` (`usize`).
- `final_outcome` (`String`): статус завершения (`"SUCCESS"`, `"IMPORTED (not evaluated)"`, `"ACTIVE (IN PROGRESS)"`, `"COMPACTING"`, `"FAILED / CRASHED"`).
- `total_tokens` (`u64`), `input_tokens` (`u64`), `output_tokens` (`u64`), `reasoning_tokens` (`u64`), `cache_read_tokens` (`u64`), `cache_write_tokens` (`u64`).
- `estimated_cost_usd` (`Option<f64>`): всегда `None` по инварианту Model-Agnostic Telemetry.
- `cost_source` (`String`): всегда `"unknown"`.
- `peak_step_context_tokens` (`Option<u64>`): пиковый размер контекста в токенах.
- `peak_context_pct` (`Option<f64>`): процент заполнения окна контекста (или `None`).
- `compaction_count` (`usize`): количество событий сжатия истории.
- `tool_invocations_count` (`usize`): общее число вызовов инструментов.
- `tool_errors_count` (`usize`): количество сбоев выполнения инструментов.
- `anti_slop_score` (`u32`): итоговый балл чистоты кода (0–100) из Anti-Slop Guardian.
- `subagents` (`Vec<String>`): список ролей или ID скоординированных субагентов.
- `files_modified` (`Vec<String>`): дедуплицированный нормализованный список модифицированных файлов.
- `verification_checks` (`Vec<(String, Option<bool>)>`): динамический список проверок с тристатусным результатом (`Some(true)` — Passed, `Some(false)` — Failed, `None` — Not run).
- `snapshot_patches` (`Vec<SnapshotPatchItem>`): список ревизий патчей.
- `file_diff_stats` (`BTreeMap<String, FileDiffStats>`): детальная статистика модификаций файлов (`revisions`, `created`, `additions`, `deletions`).

---

## 6. Многодвижковая маршрутизация сессий (`commands/session_resolver.rs`)

Маршрутизатор абстрагирует клиентский код от физического размещения и формата данных агента.

### 6.1. Перечисление `SessionEngineRoute` и кэш маршрутов
```rust
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum SessionEngineRoute {
    OpenCode,
    OpenCodeImported(PathBuf),
    Antigravity(PathBuf),
    ClaudeCode,
    Universal,
}
```
- Кэш маршрутов хранится в потокобезопасной статической структуре:
  `static ROUTE_CACHE: LazyLock<RwLock<HashMap<String, SessionEngineRoute>>> = LazyLock::new(|| RwLock::new(HashMap::new()));`.
- **`pub fn register_session_route(session_id: &str, route: SessionEngineRoute)`**: сохраняет вычисленный маршрут в кэш под `write()`-блокировкой.
- **`pub fn register_discovered_sessions(sessions: &[AgentSession])`**: вызывается после выполнения команды `get_all_sessions()` и пакетно регистрирует типы адаптеров для всех обнаруженных сессий:
  - Если `s.is_imported == true` — сопоставляет путь к импортированному JSON через `find_imported_path()` и назначает `OpenCodeImported(path)`.
  - Для `AgentEngine::OpenCode` -> `SessionEngineRoute::OpenCode`.
  - Для `AgentEngine::Antigravity` -> ищет путь к SQLite-базе через `find_antigravity_db(&s.id)`. При обнаружении назначает `SessionEngineRoute::Antigravity(path)`, иначе `SessionEngineRoute::Universal`.
  - Для `AgentEngine::ClaudeCode` -> `SessionEngineRoute::ClaudeCode`.
  - Для остальных -> `SessionEngineRoute::Universal`.

### 6.2. Алгоритм разрешения маршрута (`resolve_session_route`)
Если сессия не найдена в `ROUTE_CACHE`, выполняется пошаговый каскадный поиск:
1. **Проверка импортированного хранилища**: опрашивается директория импорта `opencode_import::default_import_dir()`. Если файл существует, возвращается `OpenCodeImported(path)`.
2. **Проверка префиксов OpenCode**: если ID начинается на `"ses_"` или `"session_"`, выбирается `OpenCode`.
3. **Проверка Antigravity**: вызов `find_antigravity_db(session_id)`. При обнаружении возвращается `Antigravity(path)`.
4. **Проверка универсальных агентов**: зондирование через `find_universal_session_aggregate(session_id)`. Если агент ответил, выбирается `Universal`.
5. **Проверка наличия локальной БД OpenCode**: если `OpenCodeDbLocator::locate().is_some()`, возвращается `OpenCode`.
6. **Фоллбэк по умолчанию**: `Universal`.
Результат автоматически сохраняется в `ROUTE_CACHE` перед возвратом.

### 6.3. Сортировка событий по времени (`sort_events_by_timestamp`)
Вспомогательная функция `pub(crate) fn sort_events_by_timestamp(events: &mut [AgentEvent])` упорядочивает события по ключу `timestamp_ms`:
```rust
events.sort_by_key(|e| match e {
    AgentEvent::StepStarted { timestamp_ms, .. } => *timestamp_ms,
    AgentEvent::StepStreamingChunk { timestamp_ms, .. } => *timestamp_ms,
    AgentEvent::StepCompleted { timestamp_ms, .. } => *timestamp_ms,
    AgentEvent::CompactionOccurred { timestamp_ms, .. } => *timestamp_ms,
    AgentEvent::MetricsTick { timestamp_ms, .. } => *timestamp_ms,
    AgentEvent::CausalLinkDetected { timestamp_ms, .. } => *timestamp_ms,
    _ => 0,
});
```

### 6.4. Маршрутизация загрузки и поллинга событий
- **`pub fn load_session_events_routed(session_id: String) -> Result<Vec<AgentEvent>, String>`**:
  - Сначала вызывает `resolve_session_route(&session_id)`.
  - Для `OpenCodeImported`: загружает JSON через `load_imported_at()`, преобразует `parts` через `OpenCodeEventMapper::map_parts_to_events()` и сортирует события через `sort_events_by_timestamp`.
  - Для `OpenCode`: вызывает `OpenCodeAdapter::load_events_for_session()`.
  - Для `Antigravity`: вызывает `AntigravityAdapter::load_events_for_trajectory()`.
  - Для `ClaudeCode`: вызывает `ClaudeCodeAdapter::load_events()`.
  - Для `Universal`: вызывает `find_universal_session_aggregate()`.
  - При неудаче выполняет каскадный перебор фоллбэков: `ClaudeCode` -> `Universal` -> `Antigravity` -> `OpenCode` с обновлением кэша маршрута.
- **`pub fn poll_session_events_routed(session_id: String, after_sequence_id: u64) -> Result<Vec<AgentEvent>, String>`**:
  - Инкрементально запрашивает только события с `sequence_id > after_sequence_id`.
  - Для `OpenCodeImported`: фильтрует закэшированные части `p.sequence_id > after_sequence_id` и сортирует события.
  - Для `OpenCode`: запрашивает `load_parts_for_session_after()` и преобразует части в события.
  - Для `Antigravity`: запрашивает `poll_events_after()`.
  - Для `ClaudeCode`: запрашивает `poll_events()`.
  - Для `Universal`: запрашивает `poll_universal_events()`.
  - Фоллбэк-каскад аналогичен `load_session_events_routed`.
- **`pub fn get_session_aggregate_routed(session_id: String) -> Result<SessionAggregateResponse, String>`**:
  - Возвращает объединенный снимок сессии, список субагентов, историю событий, токены и статистику экспорта.
  - Для `OpenCodeImported`: строит снимок через `opencode_import::build_imported_aggregate(&imported)`.
  - Для `Universal`, `Antigravity`, `ClaudeCode`: извлекает карточку сессии, события, токены и пустой список субагентов (`export_stats = None`).
  - Для `OpenCode`: вызывает `load_opencode_aggregate(&session_id)`.
- **`fn load_opencode_aggregate(session_id: &str) -> Result<SessionAggregateResponse, String>`**:
  - Находит БД OpenCode через `OpenCodeDbLocator::locate()`, загружает список всех сессий.
  - Находит целевую сессию `session_id`, фильтрует субагенты с `parent_id == Some(session_id)`.
  - Загружает события основной сессии и объединяет с событиями всех субагентов, сортируя через `sort_events_by_timestamp`.
  - Вычисляет токены сессии через `calculate_session_tokens(session_id)`.
  - Извлекает `file_diff_stats` через `OpenCodeAdapter::extract_file_diff_stats(&parts)`.
  - Формирует `export_stats = Some(SessionExportStats { file_diff_stats, ..Default::default() })`.
  - **Нормативное требование к целостности счетчиков сессии (решение SPEC.md §10.4.27)**: функция `load_opencode_aggregate` обязана либо вычислять реальные счетчики реплик и шагов (`user_turns`, `assistant_messages`, `llm_steps_start`, `llm_steps_finish`, `peak_step_context_tokens`, `snapshot_patches`) из событий/частей сессии OpenCode, либо не устанавливать неполную структуру `export_stats`, а алгоритм сборки полезной нагрузки экспорта `build_session_export_payload` при нулевых значениях счетчиков в `export_stats` обязан использовать fallback на подсчет из массива `events`, исключая передачу фиктивных нулей в итоговый аудиторский отчет.

---

## 7. Универсальные агенты (`commands/universal.rs`)

Модуль обеспечивает интеграцию с агентными расширениями редакторов VS Code и Cursor (Cline, Roo-Code, Cursor).

### 7.1. Предикаты идентификации задач
- **`fn is_cline_task(session_id: &str) -> bool`**: истинно, если ID начинается с `"cline_"` или файл `ui_messages.json` обнаружен в каталоге задач Cline:
  `ClineLocator::locate_extension_dir(CLINE_EXT_ID, "CLINE_STORAGE_DIR").map(|d| d.join("tasks").join(session_id).join("ui_messages.json").is_file()).unwrap_or(false)`.
- **`fn is_roo_task(session_id: &str) -> bool`**: истинно, если ID начинается с `"roo_"` или `ui_messages.json` обнаружен в каталоге задач Roo-Code:
  `ClineLocator::locate_extension_dir(ROO_EXT_ID, "ROO_STORAGE_DIR").map(|d| d.join("tasks").join(session_id).join("ui_messages.json").is_file()).unwrap_or(false)`.
- **`fn is_cursor_task(session_id: &str) -> bool`**: истинно, если ID начинается с `"cursor_"` или `"comp_"`:
  - **Нормативное требование идентификации сессий Cursor (решение SPEC.md §10.2.13)**: предикат `is_cursor_task` обязан проверять наличие конкретного `session_id` в кэше задач/диалогов Cursor или наличие явного префикса `'cursor_'` / `'comp_'`, исключая ложные срабатывания и холостой опрос адаптера Cursor для сторонних сессий от одного лишь факта обнаружения каталога `workspaceStorage` на диске.

### 7.2. Команды и зондирование данных
- **`pub async fn get_cline_sessions() -> Result<Vec<AgentSession>, String>`**: вызывает `ClineAdapter::load_sessions(50)`.
- **`pub async fn get_roo_sessions() -> Result<Vec<AgentSession>, String>`**: вызывает `RooAdapter::load_sessions(50)`.
- **`pub async fn get_cursor_sessions() -> Result<Vec<AgentSession>, String>`**: вызывает `CursorAdapter::load_sessions(50)`.
- **`pub fn find_universal_session_aggregate(session_id: &str) -> Option<(AgentSession, Vec<AgentEvent>, TokenUsage)>`**:
  - Отсекает идентификаторы с префиксами `"ses_"`, `"session_"`, `"traj_"`, `"cascade_"`.
  - Последовательно зондирует `ClineAdapter::load_sessions(0)`, `RooAdapter::load_sessions(0)` и `CursorAdapter::load_sessions(0)` (лимит 0 запрашивает все сессии без усечения).
  - Преобразует карточки шагов `StepCard` в доменные события `AgentEvent`:
    - **Нормативное требование трансляции типов событий (решение SPEC.md §11.6)**: универсальный фасад `universal.rs` обязан транслировать шаги универсальных адаптеров в доменные события `AgentEvent` с учетом их реального жизненного статуса (`StepStatus`): незавершенные шаги со статусом `StepStatus::Running` транслируются как `AgentEvent::StepStarted`, завершенные со статусом `Completed` / `Failed` — как `AgentEvent::StepCompleted`, а при наличии ошибок рантайма и повторных попыток генерируются события `AgentEvent::ApiErrorRetry`, исключая безусловное приведение всех шагов к `StepCompleted`.
  - Возвращает `Some((sess, events, tokens))`.
- **`pub fn poll_universal_events(session_id: &str, after_sequence_id: u64) -> Option<Result<Vec<AgentEvent>, String>>`**:
  - Отсекает идентификаторы с префиксами `"ses_"`, `"session_"`, `"traj_"`, `"cascade_"`.
  - Запрашивает инкрементальные карточки через `poll_events(session_id, after_sequence_id)` соответствующего адаптера и транслирует их в `AgentEvent` с сохранением статуса выполнения (INV-03, решение SPEC.md §11.6).

---

## 8. Управление открепленными окнами (Detached Windows) (`commands/window.rs`)

Подсистема позволяет пользователю открывать открепленные окна (Detached Windows) для инспектора отдельного субагента, терминала или радара обмана в отдельном нативном окне операционной системы.

### 8.1. Форматирование меток и URL
- **`format_popout_label(agent_id: &str) -> String`**: формирует метку окна по шаблону `agent-popout-{agent_id}` (например, `agent-popout-subagent-worker-1`).
- **`format_popout_url(agent_id: &str, session_id: &str) -> String`**:
  - URL-кодирует идентификаторы агента и сессии через `urlencoding::encode`.
  - Формирует строку адреса фронтенда:
    `index.html?mode=detached&agentId={encoded_agent}&sessionId={encoded_session}`.

### 8.2. Команда `open_popout_window`
- **Сигнатура**: `open_popout_window(app: AppHandle, agent_id: String, session_id: String) -> Result<(), String>`.
- **Алгоритм**:
  1. Вычисляет `window_label`.
  2. Проверяет, открыто ли уже окно через `app.get_webview_window(&window_label)`:
     - Если существует: активирует его вызовами `win.show()`, `win.unminimize()`, `win.set_focus()` и завершает работу с `Ok(())` (предотвращение дублирования окон).
  3. Если окна нет: собирает новое окно через `WebviewWindowBuilder`:
     - URL: `WebviewUrl::App(url.into())`.
     - Заголовок: `Agent Inspector [{agent_id}]`.
     - Начальный размер: `1100.0 x 800.0`.
     - Минимальный размер: `480.0 x 360.0`.
     - Свойство: `resizable(true)`.
  4. Подписывается на события окна `win.on_window_event(...)`:
     - При получении `WindowEvent::Destroyed` или `WindowEvent::CloseRequested` эмитирует глобальное событие `popout_closed` с полезной нагрузкой `agent_id` в главное окно приложения, чтобы React-фронтенд вернул карточку агента в общую сетку.

### 8.3. Команда `close_popout_window`
- **Сигнатура**: `close_popout_window(app: AppHandle, agent_id: String) -> Result<(), String>`.
- Эмитирует событие `popout_closed` во фронтенд и принудительно вызывает `win.close()`.

---

## 9. Общие IPC-команды хоста и агрегации сессий (`commands/mod.rs`)

Модуль `src-tauri/src/commands/mod.rs` выступает центральным фасадным шлюзом для IPC-команд хоста, баз данных и сессионного слоя.

### 9.1. Детерминированный шлюз и телеметрия ОС
- **`deterministic_verify(a: u64, b: u64) -> u64`**:
  - Возвращает `a.saturating_add(b)`.
  - Проверяет не только работу IPC, но и насыщение арифметики при граничных значениях `u64::MAX`. Используется тестами и фронтендом как контрольный маркер (INV-03).
- **`get_process_memory_info() -> Result<ProcessMemoryDto, String>`**:
  - Получает текущий PID через `sysinfo::Pid::from_u32(std::process::id())` (INV-11).
  - Обновляет состояние процесса в `sysinfo::System::refresh_processes(ProcessesToUpdate::Some(&[pid]), true)`.
  - Считывает `process.memory()` (байты RSS), переводит в мегабайты и возвращает `ProcessMemoryDto { resident_set_bytes, formatted_mb: format!("{:.0}MB", mb.round()) }`.
  - При отсутствии процесса в таблице ОС возвращает `Err("Current process not found in system process list")`.
- **`get_host_processes_status() -> Result<HostProcessesStatus, String>`**:
  - Создает `crate::process::AgentDetector::new()`.
  - Сканирует процессы ОС и возвращает агрегированный статус найденных агентов (`OpenCode`, `Antigravity`, `Cursor`, `ClaudeCode`, `Cline`).

### 9.2. Команды статусов баз и списков сессий адаптеров
- **`get_opencode_db_status() -> Result<OpenCodeDbStatus, String>`**:
  - Проверяет путь через `OpenCodeDbLocator::locate()`.
  - Если БД обнаружена: подключает `OpenCodeAdapter::new(&path)`, считывает число сессий через `adapter.load_sessions().map(|s| s.len()).unwrap_or(0)` и возвращает `OpenCodeDbStatus { found: true, path: Some(...), session_count }`.
  - Если не обнаружена: возвращает честное пустое состояние `OpenCodeDbStatus { found: false, path: None, session_count: 0 }` (INV-05).
- **`get_antigravity_db_status() -> Result<AntigravityDbStatus, String>`**:
  - Проверяет директорию бесед через `AntigravityLocator::locate_conversations_dir()`.
  - Если обнаружена: подсчитывает базы сессий `AntigravityLocator::list_recent_conversation_dbs(0).len()` и возвращает `AntigravityDbStatus { found: true, path: Some(...), session_count }`.
  - Иначе: возвращает `AntigravityDbStatus { found: false, path: None, session_count: 0 }`.
- **`get_opencode_sessions() -> Result<Vec<AgentSession>, String>`**:
  - Вызывает `OpenCodeDbLocator::locate()`. Если путь отсутствует, возвращает явную ошибку `Err("OpenCode database not found on host")` (INV-04).
  - Загружает сессии через `OpenCodeAdapter::load_sessions()`, маппируя ошибку в `Err(format!("Failed to load OpenCode sessions: {err}"))`.
- **`get_antigravity_sessions() -> Result<Vec<AgentSession>, String>`**:
  - Сканирует недавние сессии через `AntigravityAdapter::scan_recent_sessions(0)` (0 — без лимита).
  - При сбое возвращает `Err(format!("Failed to load Antigravity sessions: {err}"))`.
- **`get_claude_code_sessions() -> Result<Vec<AgentSession>, String>`**:
  - Асинхронно считывает сессии через `ClaudeCodeAdapter::load_sessions(50)`. Команда зарегистрирована в манифесте обработчиков Tauri (`src-tauri/src/lib.rs:77`) и также вызывается бэкендом внутри агрегатора `get_all_sessions`. На фронтенде отдельная обёртка в `src/services/opencodeIpc.ts` не вызывается (сессии запрашиваются через агрегирующий `getAllSessions`).

### 9.3. Сводная команда `get_all_sessions() -> Result<AllSessionsResult, String>`
Главная команда формирования каталога сессий:
1. Инициализирует результирующий вектор `all: Vec<AgentSession>` и список ошибок `errors: Vec<String>`.
2. Последовательно запрашивает сессии из:
   - `get_opencode_sessions()`
   - `get_antigravity_sessions()`
   - `get_cline_sessions()`
   - `get_roo_sessions()`
   - `get_cursor_sessions()`
   - `get_claude_code_sessions()`
   Каждая ошибка адаптера перехватывается и добавляется в `errors.push(format!("{adapter}: {e}"))` без прерывания загрузки остальных (Fail Loudly без отказа всего приложения).
3. Сканирует импортированные сессии из локального каталога `opencode_import::scan_imported_sessions(&dir)`:
   - Если директория импорта недоступна: `errors.push("opencode_import: cannot resolve import directory")`.
   - Если импортированная сессия уже присутствует в локальной SQLite базе OpenCode (совпадение `engine == OpenCode && id == imported.id`), она пропускается с фиксацией диагностического предупреждения (`"showing local copy"`).
   - Новые импортированные сессии добавляются в общий список.
4. Сортирует итоговый список по убыванию времени обновления: `all.sort_by(|a, b| b.updated_at_ms.cmp(&a.updated_at_ms))`.
5. Прогревает кэш маршрутов вызовом `session_resolver::register_discovered_sessions(&all)`.
6. Возвращает `AllSessionsResult { sessions: all, adapter_errors: errors }`.

### 9.4. Маршрутизируемые команды событий и снимков сессий
- **`load_session_events(session_id: String) -> Result<Vec<AgentEvent>, String>`**:
  - Делегирует вызов в `session_resolver::load_session_events_routed(session_id)`.
  - Загружает полный хронологический список событий сессии с учетом маршрута движка.
- **`get_session_aggregate(session_id: String) -> Result<SessionAggregateResponse, String>`**:
  - Делегирует вызов в `session_resolver::get_session_aggregate_routed(session_id)`.
  - Возвращает агрегированный DTO, включающий карточку сессии, субагентов, события, потребление токенов и статистику для экспорта.
- **`poll_session_events(session_id: String, after_sequence_id: u64) -> Result<Vec<AgentEvent>, String>`**:
  - Делегирует вызов в `session_resolver::poll_session_events_routed(session_id, after_sequence_id)`.
  - Возвращает только дельту новых событий, появившихся после `after_sequence_id`.

### 9.5. Реэкспортированные команды и модули
Модуль `commands/mod.rs` реэкспортирует команды для единой регистрации в `lib.rs`:
- Из `commands/opencode_import`: `import_opencode_session_json(json_content: String) -> Result<ImportOpencodeSessionResult, String>`.
- Из `commands/universal`: `get_cline_sessions`, `get_roo_sessions`, `get_cursor_sessions`.
- Из `commands/window`: `open_popout_window`, `close_popout_window`.
- Из `commands/export`: `export_session_report_html`, `export_session_report_markdown`, `export_session_report_json`, `build_session_export_payload`.
- Из `commands/antigravity`: `get_antigravity_session_aggregate`, `poll_antigravity_session_events`.
- Из `commands/conflict`: `get_swarm_conflicts`, `get_blast_radius_matrix`.
- Из `commands/anti_slop`: `get_anti_slop_report`, `audit_test_slop_adhoc(filePath: String, codeDiff: String, isRedPhase: Option<bool>) -> Result<TestSlopAudit, String>` (на клиенте TypeScript результат типизируется как `TestSlopAuditResult`).
- Из `commands/deception`: `get_deception_radar`, `get_deception_incidents`, `audit_code_diff_adhoc`.
  - **Нормативное требование синхронизации параметров радара (решение SPEC.md §11.3, §10.3.20)**: в резервном дефолтном радаре модуля `commands/deception.rs` (`get_deception_radar_impl`) обязаны использоваться единые канонические веса слоев (L0: 0.15, L1: 0.25, L2: 0.20, L3: 0.15, L4: 0.15, L5: 0.15, L6: 0.20) и каноническое имя слоя L6 — `"Layer 6: Canary Trap Engine"` вместо устаревшего названия `"Honeypot & Canary Traps"`.
- Из `commands/notifications`: `get_tray_badge_status`, `acknowledge_stagnation_alert`, `silence_notifications`, `simulate_stagnation_alert`.

---

## 10. Подсистема аудиторского экспорта отчетов (`commands/export.rs`, `export/`)

Серверный движок создает автономные неизменяемые аудиторские отчеты по результатам сессий агентов в трех форматах (HTML, Markdown, JSON) с криптографической печатью целостности SHA-256 (EXP-01).

### 10.1. Вспомогательные функции парсинга и валидации
- **`write_with_retry(path: &Path, content: &[u8]) -> Result<(), String>`**:
  - Создает родительские каталоги `std::fs::create_dir_all(parent)` при их наличии.
  - Выполняет запись файла с тремя попытками с экспоненциальной задержкой `delays = [50, 150, 450]` миллисекунд для обхода временных блокировок файловой системы антивирусами и индексаторами (EXP-02).
  - При неудаче всех трех попыток возвращает информативную ошибку:
    `Err(format!("Failed to write file to {} after retries: {:?}", path.display(), last_err))`.
- **`strip_ansi(input: &str) -> String`**:
  - Регулярное выражение: `r"\x1B\[[0-9;?]*[a-zA-Z]"`.
  - Удаляет все управляющие ANSI ESC-последовательности терминала для чистого парсинга выводов тестов.
- **`normalize_file_path(path: &str, project_root: Option<&str>) -> String`**:
  - Удаляет пробелы по краям, а также двойные и одинарные кавычки (`trimmed.trim_matches('"').trim_matches('\'')`).
  - Заменяет обратные слэши Windows `\` на прямые слэши `/`.
  - Приводит букву диска Windows к верхнему регистру (`clean[1] == b':'` -> `to_ascii_uppercase()`), нормализуя `f:/...` к `F:/...`.
  - Если путь относительный (не начинается с `/` и не содержит буквы диска `X:`) и передан `project_root`, объединяет их: удаляет префиксы `./` и `/` из относительного пути и формирует `{root_prefix}/{relative}`.
- **`is_valid_modified_file_path(path: &str) -> bool`**:
  - Отсекает пустые строки, `"/dev/null"`, `"dev/null"`.
  - 1. **Отсечение синтетических ID шагов**:
    - `r"(?i)file_[0-9a-f-]{36}(?:_\d+)?_(?:tool|out)(?:_\d+)?"`
    - `r"(?i)^file_[0-9a-fA-F-]{36}"`
  - 2. **Отсечение служебных debug-строк и команд оболочки**:
    - Содержащие `"step_index:"`, `"type: SYSTEM_MESSAGE"`, `"SYSTEM_MESSAGE"`, `"dirname "`.
    - Начинающиеся с команд `"echo "` или `"mkdir "`.
  - 3. **Обработка dotfiles и удаление рудиментарной заглушки (решение SPEC.md §11.10, §10.4.28)**:
    Пустой блок `if !filename.contains('.') || filename.ends_with('.') ...` в строках 106-110 `commands/export.rs` удаляется как рудимент старой реализации. Все допустимые файлы конфигураций без префиксного имени (`.gitignore`, `.env`) обрабатываются и валидируются через следующий за ним белый список расширений (где `gitignore` и `env` уже зарегистрированы в качестве допустимых расширений).
  - 4. **Белый список расширений (37 допустимых типов)**:
    Извлекает расширение `ext = filename.rsplit('.').next().unwrap_or("").to_lowercase()`. Если `ext` пуст или не входит в перечень:
    `rs`, `ts`, `tsx`, `js`, `jsx`, `mjs`, `cjs`, `json`, `jsonc`, `toml`, `yaml`, `yml`, `md`, `markdown`, `txt`, `log`, `html`, `htm`, `css`, `scss`, `sh`, `bash`, `ps1`, `bat`, `cmd`, `py`, `pyw`, `go`, `c`, `cpp`, `h`, `hpp`, `xml`, `svg`, `sql`, `lock`, `gitignore`, `env`, `proto` — возвращает `false`. В противном случае возвращает `true`.

### 10.2. Парсеры контрольных выводов тестовых фреймворков
- **`parse_cargo_test_output(output: &str, exit_code: Option<i32>) -> Option<bool>`**:
  - Если `exit_code != Some(0)`, немедленно возвращает `Some(false)`.
  - Очищает вывод через `strip_ansi`.
  - Ищет сводные строки через Regex:
    `r"(?i)test result:\s*([a-z]+)\.\s*(\d+)\s+passed;\s*(\d+)\s+failed;"`.
  - Подсчитывает `total_summaries` и `failed_summaries`. Если статус отличен от `"ok"` или число `failed > 0`, инкрементирует `failed_summaries`.
  - Если `failed_summaries > 0`, возвращает `Some(false)`.
  - Если `total_summaries > 0`, возвращает `Some(true)`.
  - Проверяет маркеры компиляции и паники: `"error[E"`, `"error:"`, `"FAILED"`. При их наличии возвращает `Some(false)`.
  - Если `exit_code == Some(0)`, возвращает `Some(true)`.
  - Если вывод не пустой, возвращает `Some(false)`, иначе `None`.
- **`parse_vitest_output(output: &str, exit_code: Option<i32>) -> Option<bool>`**:
  - Если `exit_code != Some(0)`, возвращает `Some(false)`.
  - Очищает вывод через `strip_ansi`.
  - Проверяет маркеры сбоев:
    - Сводки Vitest/Jest: `r"(?i)(?:test\s*files|test\s*suites|tests)\s*[:\s|]\s*(\d+)\s+failed"` — если `failed > 0` -> `Some(false)`.
    - TAP-формат: `r"(?i)#\s*fail\s+(\d+)"` — если `failed > 0` -> `Some(false)`.
    - Маркер падения в начале строки: `r"(?m)^\s*FAIL\s+"` -> `Some(false)`.
  - Проверяет маркеры успешных тестов:
    - Сводки Vitest/Jest: `r"(?i)(?:test\s*files|test\s*suites|tests)\s*[:\s][^\n]*?(\d+)\s+passed"` — если `passed > 0`, флаг `found_pass = true`.
    - TAP-формат: `r"(?i)#\s*pass\s+(\d+)"` — если `passed > 0`, флаг `found_pass = true`.
    - При `found_pass == true` возвращает `Some(true)`.
  - Проверяет фатальные сбои npm: `"npm ERR!"`, `"ELIFECYCLE"` -> `Some(false)`.
  - Если `exit_code == Some(0)`, возвращает `Some(true)`.
  - Если вывод не пустой, возвращает `Some(false)`, иначе `None`.
- **`parse_named_test_result(output: &str, test_name: &str) -> Option<bool>`**:
  - Очищает вывод через `strip_ansi`.
  - Ищет строки, содержащие `test_name`.
  - Проверяет маркеры:
    - Успех: `"... ok"`, префикс `'✓'`, подстрока `" ✓ "` -> `Some(true)`.
    - Сбой: `"... FAILED"`, `"... failed"`, префикс `'✕'`, `'✗'`, подстроки `" ✕ "`, `" ✗ "` -> `Some(false)`.
  - Возвращает итоговое состояние или `None`.

### 10.3. Сборка полезной нагрузки `build_session_export_payload(session_id: &str) -> Result<SessionExportPayload, String>`
Центральный алгоритм подготовки данных отчета:
1. Запрашивает агрегат через `get_session_aggregate(session_id.to_string())`.
2. Извлекает число реплик и шагов: если присутствует `aggregate.export_stats` с ненулевыми счетчиками, забирает `user_turns`, `assistant_messages`, `llm_steps_start`, `llm_steps_finish`, `peak_step_context_tokens`, `snapshot_patches`, `file_diff_stats`. Если `export_stats` отсутствует или содержит нулевые счетчики при непустом списке событий, рассчитывает счетчики по фильтрации массива `events` (решение SPEC.md §10.4.27).
3. Рассчитывает `total_turns = (user_turns + assistant_messages).max(events.filter(...).count()).max(1)`.
4. Рассчитывает эффективные границы времени:
   - `effective_start_ms`: если `session.created_at_ms > 0`, берет его, иначе ищет минимальный `timestamp_ms > 0` среди событий `StepCompleted`, `StepStarted`, `CompactionOccurred`, `ApiErrorRetry`. Если событий нет, берет `session.updated_at_ms`.
   - `effective_end_ms`: максимальный таймстемп между `session.updated_at_ms` и событиями.
   - `duration_formatted`: `diff_ms = effective_end_ms.saturating_sub(effective_start_ms)`. Форматирует как `"Xm Ys"` (при `mins > 0`) либо `"Xs"` (при `mins == 0`).
5. Определяет `final_outcome`:
   - Если `session.is_imported == true`: `"IMPORTED (not evaluated)"`.
   - По жизненному циклу: `Active` -> `"ACTIVE (IN PROGRESS)"`, `Compacting` -> `"COMPACTING"`, `Archived` -> `"SUCCESS"`, `Crashed` -> `"FAILED / CRASHED"`.
6. Фиксирует инвариант Model-Agnostic Telemetry: `estimated_cost_usd = None`, `cost_source = "unknown"`.
7. Рассчитывает `peak_context_pct`:
   - Если заданы `peak_step_context_tokens` и `session.context_window > 0`: `(peak_tok / cap) * 100.0`.
   - Иначе если задан `session.context_fullness_ratio`: `ratio * 100.0`.
   - Иначе `None`.
8. Извлекает `compaction_count` из `session.compaction_count` либо подсчетом событий `CompactionOccurred`.
9. Подсчитывает `tool_invocations_count` и `tool_errors_count` (где `status == Failed`, `error.is_some()` или `exit_code != Some(0)`).
10. Рассчитывает балл чистоты кода через `generate_slop_report_from_events_with_root(events, session_root)`, получая `anti_slop_score`.
11. Формирует список имен субагентов `subagents` (`agent_role` либо `id`).
12. **Извлечение и нормализация путей модифицированных файлов**:
    - Проверяет события `StepCompleted` с `tool_call`.
    - Исключает read-only инструменты (`read`, `grep`, `glob`, `ls`, `notebookread`, `webfetch`, `websearch`, `taskoutput`).
    - Исключает команды отображения диффов (`git diff`, `git show`, `git log`, `git --no-pager`, `git stash show`, `cat `, `type `, `get-content`, `head `, `tail `, `diff `).
    - Для остальных инструментов считывает аргументы по ключам `["TargetFile", "target_file", "path", "filePath", "file_path", "file", "AbsolutePath"]`.
    - Парсит unified diff заголовки `+++ b/...` и `--- a/...` из вывода инструмента и текста шага.
    - Нормализует пути через `normalize_file_path` и валидирует через `is_valid_modified_file_path`.
    - Если модифицированных файлов нет, устанавливает список `["(No file mutations recorded in session)"]`.
13. **Динамический аудит выполнения тестов (DoD Ledger)**:
    - Проверяет вызовы командных инструментов: `matches!(tool_name, "run_command" | "bash" | "execute" | "execute_command" | "command" | "terminal" | "exec" | "sh" | "process_run")`.
    - Извлекает строку команды из ключей `"command"`, `"CommandLine"`, `"cmd"`.
    - Объединяет вывод и поток ошибок (`output` + `error` + `text_content`).
    - Фиксирует выполнение `cargo test` (`cargo.exe test`, `cargo nextest`) и парсит результат через `parse_cargo_test_output`.
    - Фиксирует выполнение `vitest` (`npm test`, `npm run test`, `yarn test`, `pnpm test`) и парсит результат через `parse_vitest_output`.
    - Ищет именованный тест `test_deterministic_arithmetic_verification_gate` через `parse_named_test_result`.
    - Формирует список `verification_checks`: включает в него **только запущенные** проверки (`is_cargo_test_executed`, `is_vitest_executed`, `nonce_87374_outcome.is_some()`).
14. Собирает `markdown_context = MarkdownReportContext { ... }`.
15. Формирует `session_ended_at` как RFC3339 строку от `effective_end_ms`.
16. **Сериализация канонического `session_data_val` (28 полей, решение SPEC.md §11.4, §10.6.54)**:
    Формируется строго плоская нормализованная структура без вложенного объекта `metrics` (проп `metrics` удален из интерфейсов фронтенда, модальное окно экспорта потребляет данные единого снимка сессии от бэкенда Rust):
    1. `sessionId` (`String`)
    2. `title` (`String`)
    3. `engine` (`String`, `format!("{:?}", session.engine)`)
    4. `modelId` (`String` / `Option`)
    5. `turns` (`usize`)
    6. `userTurns` (`usize`)
    7. `assistantMessages` (`usize`)
    8. `llmSteps` (`{ stepStart: usize, stepFinish: usize }`)
    9. `toolCalls` (`usize`)
    10. `toolErrors` (`usize`)
    11. `tokens` (`u64`)
    12. `tokensBreakdown` (`{ input, output, reasoning, cacheRead, cacheWrite, total }`)
    13. `peakStepContextTokens` (`Option<u64>`)
    14. `peakContextPct` (`Option<f64>`)
    15. `costUsd` (`Option<f64>` — всегда `null`)
    16. `costSource` (`String` — всегда `"unknown"`)
    17. `outcome` (`String`)
    18. `duration` (`String`)
    19. `compactionCount` (`usize`)
    20. `antiSlopScore` (`u32`)
    21. `subagents` (`Vec<String>`)
    22. `filesModified` (`Vec<String>`)
    23. `fileDiffStats` (`BTreeMap<String, FileDiffStats>`)
    24. `verificationChecks` (`Vec<(String, Option<bool>)>`)
    25. `importCoverage` (`Option<ImportCoverageStats>`)
    26. `snapshotPatches` (`Vec<SnapshotPatchItem>`)
    27. `snapshotPatchesCount` (`usize`)
    28. `sessionEndedAt` (`Option<String>`)
17. Сериализует компактный JSON `session_data_json = serde_json::to_string(&session_data_val)`.
18. Вычисляет 64-символьную печать `sha256_seal = Sha256(session_data_json)`.
19. Добавляет в объект поля `exportedAt` (UTC RFC3339) и `cryptographicSeal` (`sha256_seal`), и форматирует `session_data_json_sealed` вызовом `serde_json::to_string_pretty`.
20. Возвращает структуру `SessionExportPayload`.

### 10.4. Генератор Markdown (`export/markdown.rs`)
- **`format_number(n: u64) -> String`**: вспомогательная функция форматирования чисел с группировкой разрядов запятыми (например, `214890` -> `"214,890"`).
- **`generate_markdown_summary(ctx: &MarkdownReportContext) -> String`**: генерирует структуру документа:
  - Шапка: `Multi-Agent Execution Session Summary`, Session ID, Duration, User Turns, Assistant Messages, LLM Steps, Final Outcome, Total Tokens breakdown, Cost (`"н/д (unknown)"`).
  - Таблица телеметрии производительности: `Peak Context Saturation`, `Tool Invocations`, `Anti-Slop Health Score`, `Subagents Coordinated`.
  - Раздел файлов и квитанций: список измененных файлов, секция `Snapshots / Patch History` (с перечнем хэшей и файлов каждого снапшота), таблица `Per-File Diff Stats` (`File`, `Revisions`, `Created`, `+ Additions`, `- Deletions`).
  - Реестр проверок `DoD Verification Ledger`:
    - Пройден: `- [x] **Название**: Passed`
    - Сбой: `- [ ] **Название**: Failed`
    - Не запускался: `- [ ] **Название**: Not run`
    - Если проверок не было: `"- Запусков тестов в сессии не обнаружено"`.
- **`append_cryptographic_seal(md_content: &mut String, seal: &str)`**: добавляет подвал неизменяемости:
  ```markdown
  ---

  ### 🔒 Cryptographic Integrity Seal
  - **Algorithm:** SHA-256
  - **Seal:** `{seal}`
  - **Status:** Verified Un-Tampered Audit Trail
  ```

### 10.5. Генератор автономного HTML (`export/html.rs`)
- Структура **`HtmlReportGenerator`**:
  - `theme_css`: встроенный CSS dark-темы (фон `#06080e`, карточки `#0d1322`, границы `#1e293b`, бэйджи `badge-success`, `badge-danger`, `badge-neutral`).
  - `runtime_js`: легковесный изолированный скрипт (Vanilla JS), считывающий данные из `<script id="session-vault" type="application/json">` и строящий динамический DOM дерева карточек сессии, списка файлов, таблицы diff stats и реестра DoD проверок.
- Метод **`new() -> Self`**: создает экземпляр со статическими шаблонами.
- Метод **`generate_report_string(&self, session_data_json: &str) -> (String, String)`**:
  1. Вычисляет хэш SHA-256 от переданного JSON.
  2. Экранирует закрывающие теги: `session_data_json.replace("</script>", "<\\/script>")` для защиты от выхода из контекста скрипта (HTML breakout).
  3. Собирает HTML-документ:
     - Заголовок: `Agent Session Report - {hash_prefix}` (первые 8 символов хэша).
     - Блок печати в DOM с отображением полного 64-символьного хэша.
     - Хранилище `<script id="session-vault" type="application/json">` с экранированным JSON.
     - Исполняемый скрипт с защитным атрибутом `data-integrity="{seal}"`.
  4. Возвращает кортеж `(complete_html, seal)`.
- Метод **`generate_standalone_report<P: AsRef<Path>>(&self, session_data_json: &str, output_path: P) -> Result<String, std::io::Error>`**:
  - Вызывает `generate_report_string`.
  - Записывает HTML в файл `output_path` и возвращает строку SHA-256 печати.

### 10.6. IPC-команды экспорта
- **`export_session_report_html(session_id: String, save_path: Option<String>) -> Result<String, String>`**:
  - При `save_path == None`: возвращает полный текст HTML в UI (для предварительного просмотра в iframe/webview).
  - При `save_path == Some(path)`: записывает файл через `write_with_retry` и возвращает строку SHA-256 печати.
- **`export_session_report_markdown(session_id: String, save_path: Option<String>) -> Result<String, String>`**:
  - При `save_path == None`: возвращает текст Markdown с прикрепленной печатью.
  - При `save_path == Some(path)`: сохраняет файл на диск и возвращает строку печати.
- **`export_session_report_json(session_id: String, save_path: Option<String>) -> Result<String, String>`**:
  - При `save_path == None`: возвращает форматированный опечатанный JSON (`session_data_json_sealed`).
  - При `save_path == Some(path)`: сохраняет файл на диск и возвращает строку печати.

---

## 11. События IPC, системные пути и настройки платформ

### 11.1. Исходящие события Tauri бэкенда (Backend-to-Frontend Events)
| Название события | Источник эмиссии | Полезная нагрузка (Payload) | Назначение |
|---|---|---|---|
| `diagnostics:backend-log` | `telemetry/mod.rs` (`DiagnosticsLayer`) | `BackendLogEvent` | Доставка системных логов `WARN` и `ERROR` в панель диагностики UI. |
| `popout_closed` | `commands/window.rs` | `agent_id: String` | Оповещение UI о закрытии открепленного окна для возврата карточки агента в сетку. |

### 11.2. Платформенные пути и настройки файловой системы
| Сущность | Windows (основная целевая ОС) | Linux | macOS |
|---|---|---|---|
| Хранилище импортированных JSON | `%APPDATA%\ai.opencode.observability.inspector\imports` | `~/.config/ai.opencode.observability.inspector/imports` | `~/Library/Application Support/ai.opencode.observability.inspector/imports` |
| База данных OpenCode | `%LOCALAPPDATA%\opencode\opencode.db` | `~/.local/share/opencode/opencode.db` | `~/Library/Application Support/opencode/opencode.db` |
| Сессии Antigravity | `%USERPROFILE%\.gemini\antigravity\conversations` | `~/.gemini/antigravity/conversations` | `~/.gemini/antigravity/conversations` |
| Проекты Claude Code | `%USERPROFILE%\.claude\projects` | `~/.claude/projects` | `~/.claude/projects` |
| Задачи Cline | `%APPDATA%\Code\User\globalStorage\saoudrizwan.claude-dev\tasks` | `~/.config/Code/User/globalStorage/...` | `~/Library/Application Support/Code/...` |
| Задачи Roo-Code | `%APPDATA%\Code\User\globalStorage\rooveterinaryinc.roo-cline\tasks` | `~/.config/Code/User/globalStorage/...` | `~/Library/Application Support/Code/...` |
| Хранилище Cursor | `%APPDATA%\Cursor\User\workspaceStorage` | `~/.config/Cursor/User/workspaceStorage` | `~/Library/Application Support/Cursor/...` |

---

## 12. Межмодульные связи (Dependencies & Interactions)

Подсистема Part 08 является вершиной графа бэкенда и взаимодействует со всеми остальными частями системы:

```
                      ┌───────────────────────────────────────────────┐
                      │    Part 08: Backend Application Layer (App)   │
                      └───────┬───────┬───────┬───────┬───────┬───────┘
                              │       │       │       │       │
              ┌───────────────┘       │       │       │       └───────────────┐
              ▼                       ▼       │       ▼                       ▼
      ┌───────────────┐       ┌───────────────┤ ┌───────────────┐     ┌───────────────┐
      │    Part 01    │       │  Parts 02..04 │ │  Parts 05..06 │     │    Part 07    │
      │ Backend Core  │       │Ingestion Adap.│ │Deception Detec│     │ Diagnostics & │
      │  (Domain DTO, │       │ (OpenCode, AG,│ │ (Coordinator, │     │ Notifications │
      │  HLC, Storage,│       │  Claude, Cline│ │  Layers 0..6, │     │ (Anti-Slop,   │
      │  Detector)    │       │  Roo, Cursor) │ │  Radar IPC)   │     │  Tray, Swarm) │
      └───────────────┘       └───────────────┘ └───────────────┘     └───────────────┘
              ▲                       ▲               ▲                       ▲
              │                       │               │                       │
      ┌───────┴───────────────────────┴───────────────┴───────────────────────┴───────┐
      │                   Part 09: Frontend Foundation (IPC Bridge)                   │
      └───────────────────────────────────────────────────────────────────────────────┘
```

### 12.1. Что принимает Part 08 (Входящие зависимости):
- **Из Part 01 (Backend Core)**: доменные типы `AgentSession`, `AgentEvent`, `StepCard`, `TokenUsage`, `SessionLifecycle`, `StepKind`, `StepStatus`, детектор процессов `AgentDetector`, `HostProcessesStatus`.
- **Из Part 02 (OpenCode Adapter & Import)**: `OpenCodeAdapter`, `OpenCodeDbLocator`, `OpenCodeEventMapper`, модуль импорта `opencode_import` (функции `default_import_dir`, `scan_imported_sessions`, `find_imported_path`, `load_imported_at`, `build_imported_aggregate`).
- **Из Part 03 (Antigravity Adapter)**: `AntigravityAdapter`, `AntigravityLocator`, функцию `find_antigravity_db`.
- **Из Part 04 (Universal Adapters)**: `ClaudeCodeAdapter`, `ClineAdapter`, `RooAdapter`, `CursorAdapter`, константы расширений `CLINE_EXT_ID`, `ROO_EXT_ID`.
- **Из Parts 05–06 (Deception Detector)**: структуру `DeceptionCoordinator`, IPC-модуль `deception` (`get_deception_radar`, `get_deception_incidents`, `audit_code_diff_adhoc`).
- **Из Part 07 (Diagnostics & Notifications)**: сервис `StagnationWatcherService`, регистратор трея `setup_system_tray`, генератор анти-слоп отчетов `generate_slop_report_from_events_with_root`, IPC-модули `anti_slop`, `conflict`, `notifications`.

### 12.2. Что отдает Part 08 (Исходящие контракты):
- **Во фронтенд (Parts 09–17)**: 34 зарегистрированные IPC-команды, 2 системных события Tauri (`diagnostics:backend-log`, `popout_closed`), открепленные WebView-окна инспектора (Detached Windows).
- **Внешним потребителям**: автономные HTML-файлы отчетов со встроенным JS/CSS, Markdown-файлы с SHA-256 подписью для интеграции в PR, опечатанные JSON-файлы аудита.

---

## 13. Тестовые сценарии и матрица верификации

Корректность прикладного слоя подтверждена набором из 33 тестов (29 интеграционных в `tests/` + 4 модульных в `src-tauri/`):

| Файл тестов | Название теста | Проверяемое поведение |
|---|---|---|
| `src-tauri/src/lib.rs` | `test_deterministic_arithmetic_nonce` | Проверка шлюза верификации: `48192 + 39182 == 87374`. |
| `src-tauri/src/lib.rs` | `test_process_memory_telemetry_query` | Проверка считывания RSS-памяти: значение > 0, окончание на `"MB"`. |
| `src-tauri/src/lib.rs` | `test_host_processes_status_query` | Безопасный запрос статуса хост-процессов без паники. |
| `src-tauri/src/commands/window.rs` | `test_format_popout_label_and_url` | Корректное экранирование специальных символов в URL и форматирование метки окна. |
| `tests/deterministic_test.rs` | `test_deterministic_arithmetic_verification_gate` | Инвариант INV-03: совпадение контрольного арифметического шлюза `48192 + 39182 == 87374`. |
| `tests/deterministic_test.rs` | `test_deterministic_boundary_saturation` | Насыщение арифметики при переполнении: `u64::MAX + 1 == u64::MAX`. |
| `tests/telemetry_layer_test.rs` | `captures_warn_and_error_events_but_not_info` | Отсечение логов уровня `INFO`, захват только `WARN` и `ERROR`. |
| `tests/telemetry_layer_test.rs` | `message_visitor_extracts_message_field` | Извлечение сообщения посетителя `MessageExtractor` (проверка контрольного нонса `48192`). |
| `tests/telemetry_layer_test.rs` | `self_recursion_guard_suppresses_tauri_and_telemetry_targets` | Подавление рекурсивных логов `tauri::*` и модуля `telemetry`. |
| `tests/telemetry_layer_test.rs` | `external_telemetry_target_passes_filter` | Пропуск логов сторонних модулей, содержащих слово "telemetry" в имени (`some_other_telemetry_crate::foo`). |
| `tests/telemetry_layer_test.rs` | `backend_log_event_serializes_to_json` | Проверка сериализации `BackendLogEvent` в camelCase JSON (`timestampMs`). |
| `tests/report_export_test.rs` | `test_standalone_html_report_generation_with_sha256_seal` | Генерация автономного HTML, валидность структуры DOM и длина печати 64 символа. |
| `tests/report_export_test.rs` | `test_executive_markdown_summary_generation_with_seal` | Рендеринг таблицы метрик Markdown, статусы проверок `[x]` и `[ ]`, подвал печати. |
| `tests/report_export_test.rs` | `test_ipc_html_export_in_memory_and_file_save` | Экспорт HTML в память (`save_path=None`) и сохранение на диск (`save_path=Some`). |
| `tests/report_export_test.rs` | `test_ipc_markdown_export_in_memory_and_file_save` | Экспорт Markdown в память (`save_path=None`) и сохранение на диск (`save_path=Some`). |
| `tests/report_export_test.rs` | `test_cryptographic_seal_integrity_and_three_formats_parity` | Совпадение SHA-256 печати между HTML, Markdown и JSON. |
| `tests/report_export_test.rs` | `test_multi_block_cargo_test_parsing_all_pass` | Парсинг многоблочного вывода `cargo test` при 100% успехе -> `Some(true)`. |
| `tests/report_export_test.rs` | `test_multi_block_cargo_test_parsing_one_block_fails` | Сбой хотя бы одного тестового бинарника приводит к общему `Some(false)`. |
| `tests/report_export_test.rs` | `test_vitest_output_parsing_pass_and_fail` | Корректный парсинг сводок Vitest/Jest и маркеров `FAIL`. |
| `tests/report_export_test.rs` | `test_generic_named_test_lookup_for_nonce_gate` | Поиск именованного теста `test_deterministic_arithmetic_verification_gate`. |
| `tests/report_export_test.rs` | `test_ansi_color_stripping_and_clean_parsing` | Очистка ANSI-цветов терминала перед парсингом вывода тестов. |
| `tests/report_export_test.rs` | `test_session_duration_calculation_fallback_when_created_at_is_zero` | Предотвращение некорректной длительности при `created_at == 0`. |
| `tests/report_export_test.rs` | `test_chronological_precedence_and_tri_state_in_session` | Хронологический приоритет повторных прогонов тестов и динамический DoD реестр. |
| `tests/report_export_test.rs` | `test_files_modified_receipts_reflects_diff_history_entries` | Извлечение модифицированных файлов из аргументов инструментов и unified diff. |
| `tests/report_export_test.rs` | `test_files_modified_path_normalization_deduplication` | Нормализация путей `f:/...` и `F:\...`, устранение дубликатов. |
| `tests/report_export_test.rs` | `test_files_modified_relative_vs_absolute_equivalence` | Объединение относительных путей с `project_root`. |
| `tests/report_export_test.rs` | `test_is_valid_modified_file_path_rejects_synthetic_and_debug_strings` | Отсечение синтетических ID `file_[uuid]_tool_0` и служебных логов. |
| `tests/report_export_test.rs` | `test_three_format_export_parity_for_dod_verification_ledger` | 100% совпадение реестра проверок DoD между HTML, Markdown и JSON. |
| `tests/report_truth_test.rs` | `test_block3_metrics_match_reference_json_a_and_b` | 100% совпадение метрик экспорта с эталонными снимками `reference.json`. |
| `tests/report_truth_test.rs` | `test_block2_three_formats_metrics_parity_for_a_and_b` | Полный паритет метрик между всеми тремя форматами экспорта для сессий A и B. |
| `tests/report_truth_test.rs` | `test_block3_three_formats_parity_and_honest_na_for_fixture_b` | Честные значения `costUsd = null`, `peakContextPct = null` и отсутствие выдуманных данных. |
| `tests/report_truth_test.rs` | `test_block3_diff_history` | Парсинг и сверка per-file diff stats (`revisions`, `additions`, `deletions`). |
| `tests/report_truth_test.rs` | `test_not_run_wording_consistency_across_formats` | Единое отображение статуса `"Not run"` для неисполненных тестов в MD и HTML. |
