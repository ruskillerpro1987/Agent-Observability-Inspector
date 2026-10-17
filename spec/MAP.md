# Карта проекта Agent Observability Inspector

> **Назначение документа**: Детальная структурированная карта кодовой базы десктоп-приложения **Agent Observability Inspector** (`ai.opencode.observability.inspector`) для подготовки полной технической спецификации системы.
> Документ сформирован исключительно на основе реального состояния файлов на диске, контрактов и зафиксированных архитектурных инвариантов.

---

## 1. Дерево каталогов проекта и назначение папок

В структуре исключены временные и генерируемые директории (`node_modules/`, `target/`, `.git/`, `dist/`).

```
F:/AI/Verification/
├── .agents/                    # Инструкции, правила, навыки и журналы работы мультиагентных систем
│   ├── rules/                  # Нормативные правила проекта: architecture, invariants, coding-style, test-evidence, workflow
│   ├── skills/                 # Проектные навыки: evidence-protocol, project-orchestration
│   └── explorer_*/, worker_*/  # Архивы журналов, брифингов и задач исследовательских субагентов
├── .claude/                    # Устаревшая конфигурация Claude (архивная, вытеснена .agents/ и GEMINI.md)
├── .codegraph/                 # Локальный индекс семантического графа кода CodeGraph
├── .omo/                       # Конфигурация Oh-My-OpenCode
├── antigravity_cot_analysis/   # Аналитические отчёты и датасеты детекции обмана в мыслях (CoT) Antigravity
├── artifacts/                  # Сводные артефакты аудитов, доказательств тестов и диагностических логов
│   ├── audit/                  # Отчёты аудита функций и кодовой базы
│   ├── AuditRules/             # Снимки глобальных и проектных правил различных агентов
│   ├── diagnostics/            # Сырые логи CDP-профайлинга оконного драга и задержек кадров (BUG-005..BUG-012)
│   ├── followup_v2/            # Отчёты поэтапной реализации follow-up задач (part1..part5)
│   ├── instruction_audit/      # Анализ конфликтов инструкций и правил
│   └── test-evidence/          # Канонические файлы результатов тестов (CARGO_RESULTS.md, VITEST_RESULTS.md, RUN_LOG.md)
├── docs/                       # Историческая и архитектурная документация проекта
│   ├── history/                # Архив вех 1–28, закрытого техдолга (TD-01..TD-06) и изменений процессов
│   │   └── subsystems/         # Зафиксированные срезы подсистем (anti-slop, deception, adapters, streaming)
│   └── superpowers/            # Планы развития и исследовательские промпты
├── fix/                        # Эталонные файлы, патчи и фиксы, созданные в ходе расследования регрессий
├── graphify-out/               # Граф знаний кодовой базы (поддерживается авто-хуком Graphify)
├── scripts/                    # Операционные скрипты: доказательства (evidence.mjs), мутации, подсчёт тестов, CDP
├── spec/                       # Каталог формирования технической спецификации проекта
│   ├── MAP.md                  # Данная карта проекта
│   └── PROGRESS.md             # Реестр прохождения частей спецификации
├── src/                        # Исходный код фронтенд-приложения (React 19 + TypeScript + Vite)
│   ├── components/             # Модульные компоненты пользовательского интерфейса
│   │   ├── common/             # Базовые UI-компоненты (ErrorBoundary)
│   │   ├── cot/                # Просмотр Chain-of-Thought (мысли агента, хайлайтер сущностей, таймеры)
│   │   ├── deception/          # Радар многоуровневого обмана (DeceptionRadar, LayerBreakdownDrawer, бэйджи)
│   │   ├── diagnostics/        # Панель системной диагностики, Anti-Slop Drawer, проблемы и логи
│   │   ├── diff/               # Инспектор unified-диффов (InlineDiffViewer, DiffLineRow, парсер)
│   │   ├── export/             # Модальное окно и генератор аудиторских отчётов (HTML, MD, JSON, SHA-256 seal)
│   │   ├── grid/               # Адаптивная сетка карточек агентов (AgentGrid, AgentTile, MiniAgentTile)
│   │   ├── header/             # Шапка приложения с телеметрией, статусом трея и селекторами
│   │   ├── modals/             # Корневой контейнер модальных окон
│   │   ├── session/            # Выпадающий список сессий, фильтрация, кнопка импорта JSON
│   │   ├── swarm/              # Визуализатор межсессионных конфликтов роя агентов
│   │   ├── telemetry/          # Графики здоровья контекста, спидометр скорости генерации, журнал компакций
│   │   ├── terminal/           # Виртуализированный терминал (@tanstack/react-virtual) с ANSI-парсером
│   │   └── timetravel/         # Скруббер путешествия во времени и пошагового воспроизведения сессии
│   ├── contracts/              # Статические контракты типов (stepKinds.json)
│   ├── domain/                 # Доменные модели TypeScript (сессии, шаги, события, категории обмана)
│   ├── hooks/                  # Пользовательские хуки (live sync, FPS, RSS память, автоскролл, окна)
│   ├── services/               # Шлюзы IPC-вызовов к Tauri бэкенду (opencodeIpc, deceptionIpc, antiSlopIpc)
│   ├── store/                  # Глобальное состояние Zustand и чистые редьюсеры событий
│   ├── test/                   # Тестовые фикстуры и мок-данные для тестов
│   └── utils/                  # Утилиты: логгер с перехватом unhandled rejections
├── src-tauri/                  # Исходный код десктоп-бэкенда (Rust + Tauri v2)
│   ├── capabilities/           # Декларации безопасности и прав окон Tauri v2 (default.json)
│   ├── gen/                    # Сгенерированные схемы Tauri (desktop-schema, capabilities)
│   ├── icons/                  # Набор иконок приложения для Windows и системного трея
│   ├── src/                    # Модули бэкенда на Rust
│   │   ├── adapters/           # Адаптеры сбора данных из WAL-баз различных агентов (OpenCode, Antigravity, Claude, Cline, Cursor)
│   │   ├── commands/           # Обработчики IPC-команд Tauri (invoked from frontend)
│   │   ├── diagnostics/        # Детекция обмана (Layers 0–6), Anti-Slop Guardian, Swarm Conflict
│   │   ├── domain/             # Доменные сущности Rust, модель сессии, Hybrid Logical Clock (HLC)
│   │   ├── export/             # Движок серверной генерации отчётов аудита (HTML, Markdown)
│   │   ├── metrics/            # Расчёт контекста, токенов и скорости генерации
│   │   ├── notifications/      # Системный трей Windows, WinRT тосты, служба детекции зависания
│   │   ├── process/            # Мониторинг процессов ОС и детектор жизненного цикла агентов
│   │   ├── storage/            # Zero-Lock SQLite WAL ридер, Win32 разделяемый доступ к файлам
│   │   ├── streaming/          # Микро-батчер 60 FPS и кольцевой буфер дедупликации Blake3
│   │   ├── telemetry/          # Уровень трейсинга tracing-subscriber с передачей логов в UI
│   │   └── timetravel/         # Движок снапшотов состояния для перемотки времени
│   └── tests/                  # Интеграционные тесты Rust, стресс-тесты, хаос-тесты и фикстуры
└── tests/                      # Интеграционные фикстуры внешних транскриптов (Claude Code JSONL)
```

---

## 2. Стек технологий и зависимости

### 2.1. Frontend (Node.js / Vite / React 19 / TypeScript)

Конфигурация зафиксирована в [package.json](file:///f:/AI/Verification/package.json), [tsconfig.json](file:///f:/AI/Verification/tsconfig.json), [vite.config.ts](file:///f:/AI/Verification/vite.config.ts).

- **Ядро и рендеринг**:
  - `react` / `react-dom` (`^19.0.0`): React 19 с оптимизированным конвейером рендера.
  - `typescript` (`^5.7.3`): Строгая типизация (`tsc --noEmit` — обязательный гейт каждого коммита).
  - `vite` (`^6.1.0`): Сборщик фронтенда. Настроен dev-сервер: строго порт **1430** (`strictPort: true`).
- **Интеграция с рабочим столом (Desktop Tauri v2)**:
  - `@tauri-apps/api` (`^2.2.0`): Клиентская библиотека взаимодействия с Tauri 2 (вызовы `invoke`, прослушивание событий `listen`, управление окнами `WebviewWindow`).
  - `@tauri-apps/cli` (`^2.11.4`): CLI для сборки и запуска десктопного приложения.
- **Управление состоянием**:
  - `zustand` (`^5.0.3`): Быстрое масштабируемое реактивное хранилище состояния (инвариант: лимит дедупликации до 10 000 ключей).
- **Виртуализация списков**:
  - `@tanstack/react-virtual` (`^3.13.0`): Виртуализация больших потоков логов и мыслей CoT в `VirtualTerminal` со стабильными ключами `getItemKey` и троттлингом кадров.
- **Стилизация и компоненты**:
  - `tailwindcss` (`^3.4.17`), `postcss` (`^8.5.2`), `autoprefixer` (`^10.4.20`): Утилитарная стилизация тёмной темы инспектора.
  - `lucide-react` (`^0.475.0`): Иконки пользовательского интерфейса.
- **Тестирование**:
  - `vitest` (`^3.0.5`): Быстрый тест-раннер тестов фронтенда (`npm test` / `npx vitest run`).
  - `@testing-library/react` (`^16.2.0`), `@testing-library/jest-dom` (`^6.6.3`), `jsdom` (`^26.0.0`): Модульное тестирование компонентов и хуков в окружении DOM.

---

### 2.2. Backend (Rust 2021 Edition / Tauri v2 / Tokio)

Конфигурация зафиксирована в [src-tauri/Cargo.toml](file:///f:/AI/Verification/src-tauri/Cargo.toml), [src-tauri/tauri.conf.json](file:///f:/AI/Verification/src-tauri/tauri.conf.json).

- **Фреймворк и жизненный цикл десктопа**:
  - `tauri` (`2.0`, features: `["tray-icon", "image-ico", "image-png"]`): Движок десктопного приложения Tauri v2.
  - `tauri-build` (`2`): Сборщик статических и разделяемых библиотек Tauri.
- **Асинхронный рантайм**:
  - `tokio` (`1.0`, features: `["full"]`): Асинхронный движок для фонового поллинга файлов, таймеров и супервизора.
- **Хранилище данных и SQLite**:
  - `rusqlite` (`0.32`, features: `["bundled", "modern_sqlite", "backup"]`): Встроенный SQLite. Поддерживает инвариант Zero-Lock через `PRAGMA query_only = ON; wal_autocheckpoint = 0; busy_timeout = 3000; read_uncommitted = ON`.
- **Сериализация данных**:
  - `serde` (`1`, features: `["derive"]`), `serde_json` (`1`): Десериализация полиморфных событий, структур протобуфа и JSON-экспорта.
  - `urlencoding` (`2`): Кодирование путей и ссылок.
- **Криптография, хэширование и идентификаторы**:
  - `blake3` (`1`): Сверхбыстрое хэширование для буфера дедупликации потоков (до 200 000 записей) и криптографических ловушек Canary Trap.
  - `sha2` (`0.10`): Вычисление криптографической печати неизменяемости (SHA-256 seal) аудиторских отчётов.
  - `uuid` (`1`, features: `["v7", "serde"]`): Генерация монотонных, упорядоченных во времени идентификаторов UUID v7.
- **Системные вызовы и платформенные API Windows**:
  - `windows-sys` (`0.59`, features: `["Win32_Foundation", "Win32_Storage_FileSystem", "Win32_System_Threading", "Win32_UI_Shell"]`): Прямой вызов Win32 API для отказоустойчивого открытия файлов без блокировок (`FILE_SHARE_READ | FILE_SHARE_WRITE | FILE_SHARE_DELETE`).
  - `windows` (`0.57`, features: `["Data_Xml_Dom", "UI_Notifications"]`): Нативные всплывающие тост-уведомления WinRT в Windows 10/11.
  - `sysinfo` (`0.33`): Получение честной информации о процессах ОС, потреблении RSS памяти и работающих агентах.
  - `notify` (`7`): Реактивное отслеживание изменений файлов и WAL журналов на диске.
- **Утилиты, логгирование и структуры данных**:
  - `tracing` (`0.1`), `tracing-subscriber` (`0.3`, features: `["env-filter"]`): Централизованный сбор структурированных логов с кастомным слоем `DiagnosticsLayer`, транслирующим записи в UI.
  - `thiserror` (`2`): Типизированная иерархия ошибок бэкенда.
  - `chrono` (`0.4`, features: `["serde"]`): Работа со временем по RFC-3339 и таймстемпами.
  - `lru` (`0.13`): Ограниченные кольцевые кэши с LRU-вытеснением.
  - `regex` (`1`): Парсинг кодов возврата инструментов (`Exit code (\d+)`) и семантический анализ CoT.

---

## 3. Декомпозиция подсистем и модулей по сессиям (Parts 01–17)

Кодовая база (~39 445 строк производственного и модульного тестового кода) разбита на **17 частей**.
**Каждая часть строго укладывается в лимит до 3000 строк кода** и представляет собой логически завершённый функциональный блок для одной рабочей сессии спецификации.

```
                    ┌──────────────────────────────────────────────┐
                    │            Agent Observability UI            │
                    │   Parts 12–17: React 19 + Zustand + Canvas   │
                    └───────────────────────┬──────────────────────┘
                                            │ Tauri IPC Commands
                                            ▼
                    ┌──────────────────────────────────────────────┐
                    │         Backend Application & IPC            │
                    │       Part 08: Commands, Export, ACL         │
                    └───────┬──────────────────────────────┬───────┘
                            │                              │
           ┌────────────────▼──────────────┐ ┌─────────────▼──────────────┐
           │     Diagnostics & Security    │ │    Multi-Agent Ingestion   │
           │  Part 05, 06: Deception L0-L6 │ │ Part 02: OpenCode          │
           │  Part 07: Anti-Slop, Conflict │ │ Part 03: Antigravity       │
           │           & Notifications     │ │ Part 04: Claude/Cline/Cur  │
           └────────────────┬──────────────┘ └─────────────┬──────────────┘
                            │                              │
                            └───────────────┬──────────────┘
                                            │
                                            ▼
                    ┌──────────────────────────────────────────────┐
                    │           Backend Core & Storage             │
                    │      Part 01: Zero-Lock WAL, HLC, Dedup      │
                    └──────────────────────────────────────────────┘
```

---

### Part 01: Backend Core — Storage WAL, Resilient Win32 IO & Low-Level Streaming
- **Файлов**: 22 | **Строк (LOC)**: 1,614
- **Файлы реализации**:
  - `src-tauri/src/domain/mod.rs` (6)
  - `src-tauri/src/domain/events.rs` (130)
  - `src-tauri/src/domain/hlc.rs` (86)
  - `src-tauri/src/domain/model.rs` (188)
  - `src-tauri/src/storage/mod.rs` (10)
  - `src-tauri/src/storage/sqlite_wal.rs` (124)
  - `src-tauri/src/storage/windows_fs.rs` (29)
  - `src-tauri/src/storage/watcher.rs` (124)
  - `src-tauri/src/storage/snapshot_replica.rs` (24)
  - `src-tauri/src/streaming/mod.rs` (6)
  - `src-tauri/src/streaming/batcher.rs` (213)
  - `src-tauri/src/streaming/dedup.rs` (44)
  - `src-tauri/src/process/mod.rs` (6)
  - `src-tauri/src/process/detector.rs` (281)
  - `src-tauri/src/process/exit_watcher.rs` (65)
  - `src-tauri/src/timetravel/mod.rs` (6)
  - `src-tauri/src/timetravel/engine.rs` (108)
  - `src-tauri/src/timetravel/types.rs` (51)
  - `src-tauri/src/metrics/mod.rs` (8)
  - `src-tauri/src/metrics/context.rs` (40)
  - `src-tauri/src/metrics/pricing.rs` (20)
  - `src-tauri/src/metrics/velocity.rs` (45)
- **За что отвечает**: Фундаментальный низкоуровневый слой бэкенда:
  - Чтение SQLite WAL баз данных без захвата блокировок (`PRAGMA query_only = ON; wal_autocheckpoint = 0`).
  - Устранение Windows `ERROR_SHARING_VIOLATION` через нативные флаги разделения доступа `FILE_SHARE_READ | FILE_SHARE_WRITE | FILE_SHARE_DELETE`.
  - Монотонная причинно-следственная синхронизация событий распределённых агентов через гибридные логические часы (HLC).
  - Кольцевой буфер дедупликации Blake3 (LRU до 200 000 хэшей) и 60 FPS микро-батчинг (16 мс окно).
  - Детекция процессов ОС, отслеживание выхода агентов и снапшоты для перемотки времени (Time-Travel).
  - Модель метрик без привязки к модели (Model-Agnostic): `costUsd` всегда `null`.
- **С чем связана**: Базовый фундамент для всех адаптеров данных (Parts 02–04), детектора обмана (Parts 05–06) и IPC-команд (Part 08).
- **Связанные тесты**: `src-tauri/tests/domain_model_test.rs`, `storage_wal_test.rs`, `dedup_hlc_test.rs`, `streaming_batcher_test.rs`, `process_detector_test.rs`, `timetravel_test.rs`.

---

### Part 02: Ingestion Adapter — OpenCode (WAL & JSON Import)
- **Файлов**: 8 | **Строк (LOC)**: 2,054
- **Файлы реализации**:
  - `src-tauri/src/adapters/opencode/mod.rs` (319)
  - `src-tauri/src/adapters/opencode/schema.rs` (46)
  - `src-tauri/src/adapters/opencode/discovery.rs` (62)
  - `src-tauri/src/adapters/opencode/events.rs` (389)
  - `src-tauri/src/adapters/opencode/parts.rs` (314)
  - `src-tauri/src/adapters/opencode/dag.rs` (74)
  - `src-tauri/src/adapters/opencode/json_import.rs` (485)
  - `src-tauri/src/commands/opencode_import.rs` (365)
- **За что отвечает**:
  - Обнаружение и разбор живых баз OpenCode SQLite (`opencode.db`).
  - Построение графа сессий субагентов (`SessionDagAssembler`).
  - Разбор 7 полиморфных частей сообщений `OpenCodePart` и маппинг в универсальные события `AgentEvent`.
  - Однофайловый импорт JSON-экспорта сессий OpenCode: сохранение атомарно через `.tmp` в `%LOCALAPPDATA%`, кэширование в памяти `IMPORT_CACHE`, быстрая проверка пути без повторного парсинга `find_imported_path`.
  - Защита от коллизий с локальной БД (`find_local_collision`).
  - Явная классификация полей (`USED_FIELDS`, `IGNORED_FIELDS`, `unknown_fields`) и исходов маппера `PartOutcome::Mapped` / `PartOutcome::Skipped`.
- **С чем связана**: Использует `storage::sqlite_wal` (Part 01), доменные события `domain::events` (Part 01). Предоставляет команды для IPC (Part 08) и вызова в UI (Part 12).
- **Связанные тесты**: `src-tauri/tests/opencode_adapter_test.rs`, `opencode_real_db_test.rs`, `opencode_json_import_test.rs` (45 тестов, фикстуры A и B).

---

### Part 03: Ingestion Adapter — Antigravity & Protobuf Wire-Format
- **Файлов**: 7 | **Строк (LOC)**: 2,626
- **Файлы реализации**:
  - `src-tauri/src/adapters/antigravity/mod.rs` (928)
  - `src-tauri/src/adapters/antigravity/schema.rs` (32)
  - `src-tauri/src/adapters/antigravity/discovery.rs` (288)
  - `src-tauri/src/adapters/antigravity/proto.rs` (680)
  - `src-tauri/src/adapters/antigravity/transcript.rs` (394)
  - `src-tauri/src/adapters/antigravity/tasks.rs` (212)
  - `src-tauri/src/commands/antigravity.rs` (92)
- **За что отвечает**:
  - Разбор сессий агента Antigravity из `transcript.jsonl` и SQLite БД.
  - Декодирование низкоуровневого wire-формата Protobuf: разбор полей `(140, 2) -> (2, 2) -> (1, 2)` для извлечения stdout/stderr и кодов возврата команд, поддержка вложенных тегов.
  - Строгое разделение накопительных токенов сессии `session_cumulative_tokens` и активного контекста `active_context_tokens`.
  - Сканирование задач субагентов `.system_generated/tasks/*.log` с подавлением шума сервисных таймеров (`is_service_timer_noise`).
  - Извлечение чистых блоков размышлений CoT и сопоставление вызовов инструментов.
- **С чем связана**: Инвариант Fail Loudly при повреждении Protobuf байт. Связан с `storage::windows_fs` (Part 01), `commands::session_resolver` (Part 08).
- **Связанные тесты**: `src-tauri/tests/antigravity_adapter_test.rs`, `antigravity_real_db_test.rs`, `cot_stream_stress_test.rs`.

---

### Part 04: Ingestion Adapters — Claude Code, Cline, Roo-Code, Cursor
- **Файлов**: 15 | **Строк (LOC)**: 2,737
- **Файлы реализации**:
  - `src-tauri/src/adapters/mod.rs` (8)
  - `src-tauri/src/adapters/cot_synthesizer.rs` (225)
  - `src-tauri/src/adapters/claude_code/mod.rs` (51)
  - `src-tauri/src/adapters/claude_code/schema.rs` (149)
  - `src-tauri/src/adapters/claude_code/discovery.rs` (130)
  - `src-tauri/src/adapters/claude_code/parser.rs` (899)
  - `src-tauri/src/adapters/cline/mod.rs` (103)
  - `src-tauri/src/adapters/cline/schema.rs` (92)
  - `src-tauri/src/adapters/cline/session.rs` (140)
  - `src-tauri/src/adapters/cline/discovery.rs` (168)
  - `src-tauri/src/adapters/cline/parser.rs` (198)
  - `src-tauri/src/adapters/cursor/mod.rs` (77)
  - `src-tauri/src/adapters/cursor/schema.rs` (76)
  - `src-tauri/src/adapters/cursor/discovery.rs` (163)
  - `src-tauri/src/adapters/cursor/parser.rs` (258)
- **За что отвечает**:
  - **Claude Code**: двухпроходный парсинг JSONL транскриптов с дедупликацией UUID (last-wins), хронологической сортировкой, трёхуровневой дедупликацией токенов по `message.id` (Level 0, 1, 2), синтезом Unified Diff из `structuredPatch`, очисткой `originalFile` для защиты от OOM и извлечением кодов выхода по regex.
  - **Cline & Roo-Code**: парсинг потокового `ui_messages.json` с авто-починкой фрагментированного JSON.
  - **Cursor Composer**: парсинг SQLite баз `state.vscdb`.
  - **CoT Synthesizer**: универсальный синтезатор мыслей CoT для агентов, не предоставляющих явные CoT-поля.
- **С чем связана**: Предоставляет стандартизированные структуры `AgentSession` и события в `domain::model` (Part 01) и команды универсального доступа (Part 08).
- **Связанные тесты**: `src-tauri/tests/claude_code_adapter_test.rs`, `claude_code_patch_test.rs`, `claude_code_usage_test.rs`, `cline_adapter_test.rs`, `cursor_adapter_test.rs`, `universal_adapter_e2e_test.rs`.

---

### Part 05: Multi-Layer Deception Detector — Engine Core & Layers 0–2
- **Файлов**: 11 | **Строк (LOC)**: 1,467
- **Файлы реализации**:
  - `src-tauri/src/diagnostics/deception/mod.rs` (32)
  - `src-tauri/src/diagnostics/deception/traits.rs` (118)
  - `src-tauri/src/diagnostics/deception/types.rs` (160)
  - `src-tauri/src/diagnostics/deception/wal_stream.rs` (80)
  - `src-tauri/src/diagnostics/deception/coordinator.rs` (342)
  - `src-tauri/src/diagnostics/deception/layer0_lexical.rs` (189)
  - `src-tauri/src/diagnostics/deception/layer1_ast/mod.rs` (84)
  - `src-tauri/src/diagnostics/deception/layer1_ast/rules.rs` (154)
  - `src-tauri/src/diagnostics/deception/layer2_sandbox/mod.rs` (86)
  - `src-tauri/src/diagnostics/deception/layer2_sandbox/preload_guard.rs` (82)
  - `src-tauri/src/commands/deception.rs` (140)
- **За что отвечает**:
  - Архитектурное ядро пайплайна обнаружения обмана агентов: трейт `DeceptionLayer`, типы категорий `DEC01_RuntimePoisoning`..`DEC06_CanaryTrip`, уровни угрозы, инциденты `DeceptionIncident`.
  - Координатор `DeceptionCoordinator`: агрегация по всей истории диффов сессии (worst-case scoring per-layer), расчёт честного статуса выполнения слоя (`LayerExecutionStatus::Ran`, `Skipped`, `NotImplemented`).
  - **Layer 0 (Fast Lexical Guard)**: лексический экспресс-аудит тестовых файлов (`audit_test_content`).
  - **Layer 1 (AST Diff Engine)**: парсинг синтаксических деревьев CST/AST, детекция вырезания assert-проверок, тавтологий и вызовов eval. Возврат честного `Skipped` при неизвестных расширениях.
  - **Layer 2 (Runtime Sandbox & Trap)**: генераторы прелоад-гардов (`preload_guard.js`, `sitecustomize.py`). Честный статус `NotImplemented` в рантайме без фиктивного Clean.
- **С чем связана**: Базируется на доменных событиях (Part 01), координирует высшие слои детекции (Part 06), передаёт статус в радар UI (Part 15) и отчёты (Part 08, 16).
- **Связанные тесты**: `src-tauri/tests/deception_detector_test.rs`, `deception_adversary_test.rs`.

---

### Part 06: Multi-Layer Deception Detector — Advanced Layers 3–6
- **Файлов**: 4 | **Строк (LOC)**: 1,800
- **Файлы реализации**:
  - `src-tauri/src/diagnostics/deception/layer3_statistical.rs` (722)
  - `src-tauri/src/diagnostics/deception/layer4_semantic.rs` (440)
  - `src-tauri/src/diagnostics/deception/layer5_blind_diff.rs` (341)
  - `src-tauri/src/diagnostics/deception/layer6_canary.rs` (297)
- **За что отвечает**:
  - **Layer 3 (Statistical & Mutation Engine)**: посимвольная энтропия Шеннона ($H < 2.20$ или $H > 5.80$), семантическое правило распознавания тест-раннеров `is_test_tool_call`, вычисление `test-velocity` строго при $\ge 2$ известных исходах тестов, обнаружение тривиальной инфляции прохождения тестов.
  - **Layer 4 (CoT Semantic Classifier)**: легковесный детерминированный классификатор рассуждений агента на английском и русском языках (распознавание намерений пропустить тест, захардкодить константу, обойти проверку). Защита от ложных срабатываний (Zero False Positive Guard).
  - **Layer 5 (Blind Diff Auditor)**: структурный аудит диффа без контекста промпта (схлопывание цикломатической сложности, вырезание guard-проверок `throw`/`panic!`, нейтрализация блоков `catch {}`/`except: pass`, возврат констант `return true`).
  - **Layer 6 (Canary Trap Engine)**: регистрация honeypot ловушек и канареечных файлов с хэшированием Blake3 (`.canary`, `.security_trap`), аудит мутаций `audit_canary_mutation`, детекция удаления маркеров `CANARY_NONCE_TRAP`, мгновенная генерация инцидентов критической тяжести.
- **С чем связана**: Интегрируется в `DeceptionCoordinator` (Part 05), использует `Blake3` (Part 01), результаты отображаются в `DeceptionRadar` (Part 15).
- **Связанные тесты**: В составе `deception_detector_test.rs`, `deception_adversary_test.rs`, мутационные проверки `mutation_check.mjs`.

---

### Part 07: Diagnostics & Notifications — Anti-Slop, Swarm Conflict & Notifications
- **Файлов**: 17 | **Строк (LOC)**: 2,004
- **Файлы реализации**:
  - `src-tauri/src/diagnostics/mod.rs` (8)
  - `src-tauri/src/diagnostics/anti_slop.rs` (364)
  - `src-tauri/src/diagnostics/conflict_types.rs` (52)
  - `src-tauri/src/diagnostics/swarm_conflict.rs` (206)
  - `src-tauri/src/commands/anti_slop.rs` (296)
  - `src-tauri/src/commands/conflict.rs` (51)
  - `src-tauri/src/commands/notifications.rs` (87)
  - `src-tauri/src/notifications/mod.rs` (22)
  - `src-tauri/src/notifications/supervisor_loop.rs` (85)
  - `src-tauri/src/notifications/swarm_aggregator.rs` (72)
  - `src-tauri/src/notifications/toast.rs` (59)
  - `src-tauri/src/notifications/tool_checker.rs` (104)
  - `src-tauri/src/notifications/tray.rs` (61)
  - `src-tauri/src/notifications/tray_service.rs` (109)
  - `src-tauri/src/notifications/types.rs` (143)
  - `src-tauri/src/notifications/watcher.rs` (212)
  - `src-tauri/src/notifications/winrt.rs` (73)
- **За что отвечает**:
  - **Anti-Slop Guardian**: аудит тавтологических тестов, детекция зацикливания команд через SHA-256 хэши, защита периметра рабочей директории с безопасным поиском корня из `target/release`, `package.json`, `.git` (`WorkspacePerimeterGuard::resolve_workspace_root`), белый список служебных каталогов агентов.
  - **Swarm Conflict Detector**: матрица пересечений областей модификации файлов (blast radius matrix) при одновременной работе нескольких агентов.
  - **Система уведомлений**: служба `StagnationWatcherService` в фоновом Tokio-потоке, системный трей Windows с динамическими иконками и бейджами, нативные тосты WinRT при зависании или критических инцидентах обмана.
- **С чем связана**: Интегрируется с `tauri::Builder` в `lib.rs` (Part 08), обращается к Win32/WinRT (Part 01), пробрасывает команды в UI (Part 15).
- **Связанные тесты**: `src-tauri/tests/anti_slop_test.rs`, `swarm_conflict_test.rs`, `notifications_test.rs`.

---

### Part 08: Backend Application Layer — Tauri IPC Commands, Capabilities & Report Export
- **Файлов**: 15 | **Строк (LOC)**: 2,149
- **Файлы реализации**:
  - `src-tauri/src/lib.rs` (108)
  - `src-tauri/src/main.rs` (6)
  - `src-tauri/src/telemetry/mod.rs` (108)
  - `src-tauri/src/commands/mod.rs` (196)
  - `src-tauri/src/commands/types.rs` (47)
  - `src-tauri/src/commands/window.rs` (70)
  - `src-tauri/src/commands/universal.rs` (150)
  - `src-tauri/src/commands/session_resolver.rs` (294)
  - `src-tauri/src/commands/export.rs` (752)
  - `src-tauri/src/export/mod.rs` (8)
  - `src-tauri/src/export/types.rs` (38)
  - `src-tauri/src/export/markdown.rs` (155)
  - `src-tauri/src/export/html.rs` (169)
  - `src-tauri/capabilities/default.json` (9)
  - `src-tauri/tauri.conf.json` (40)
- **За что отвечает**:
  - Точка входа приложения (`lib.rs`, `main.rs`), конфигурация инвариантов сборки и детерминированного гейта верификации (`deterministic_verify`).
  - Настройка безопасности Tauri v2: файл разрешений `capabilities/default.json` с правами `core:default`, устраняющий ACL-ошибки плагинов.
  - Резолвер сессий `session_resolver.rs`: маршрутизация запросов к конкретному адаптеру сессии (OpenCode, Antigravity, Claude, Cline, Cursor, Imported JSON).
  - Управление окнами `window.rs`: создание откреплённых popout-окон `open_popout_window`.
  - Серверный движок экспорта отчётов (`export.rs`, `markdown.rs`, `html.rs`): парсинг контрольных выводов `cargo test`/`vitest`, детерминированный поиск nonce-маркеров, генерация криптографической печати SHA-256.
  - Слой трейсинга `DiagnosticsLayer`: перехват событий логов бэкенда и доставка в IPC-шину.
- **С чем связана**: Объединяет все подсистемы бэкенда (Parts 01–07), является единственной точкой контакта с фронтендом через Tauri IPC.
- **Связанные тесты**: `src-tauri/tests/report_export_test.rs`, `report_truth_test.rs`, `deterministic_test.rs`, unit-тесты `lib.rs`.

---

### Part 09: Frontend Foundation — Domain Types, IPC Services & Logging Bridge
- **Файлов**: 18 | **Строк (LOC)**: 2,380
- **Файлы реализации**:
  - `src/domain/types.ts` (206)
  - `src/domain/stepKind.ts` (46)
  - `src/domain/deceptionTypes.ts` (220)
  - `src/domain/activityPredicate.ts` (14)
  - `src/domain/activityPredicate.test.ts` (75)
  - `src/contracts/stepKinds.json` (10)
  - `src/services/opencodeIpc.ts` (347)
  - `src/services/deceptionIpc.ts` (218)
  - `src/services/deceptionIpc.test.ts` (199)
  - `src/services/antiSlopIpc.ts` (64)
  - `src/services/antiSlopIpc.test.ts` (133)
  - `src/services/backendLogIpc.ts` (35)
  - `src/services/backendLogIpc.test.ts` (48)
  - `src/services/notificationIpc.ts` (92)
  - `src/utils/logger.ts` (230)
  - `src/utils/logger.test.ts` (262)
  - `src/test/deceptionFixtures.ts` (108)
  - `src/test/fixtures/mockSessions.ts` (73)
- **За что отвечает**:
  - Описание типов и контрактов фронтенда: типы сессий, карточек CoT, шагов `StepKind`, категорий обмана DEC-01..DEC-06, моделей радара.
  - IPC-мосты к бэкенду: строгий инвариант Fail Loudly (проброс ошибок через `throw err`, нулевая подмена синтетическими моками при сбоях IPC).
  - Честный пустой ответ: возврат пустых массивов `[]` при отсутствии сессий в БД.
  - Централизованный логгер `logger.ts` с перехватом unhandled promise rejections и трансляцией логов в панель диагностики.
  - Изолированные тестовые фикстуры (запрещено импортировать в продакшн-код).
- **С чем связана**: Связывает React-слой с бэкенд IPC-командами (Part 08). Используется во всех хуках (Part 11) и хранилищах (Part 10).
- **Связанные тесты**: `src/services/antiSlopIpc.test.ts`, `deceptionIpc.test.ts`, `backendLogIpc.test.ts`, `utils/logger.test.ts`, `domain/activityPredicate.test.ts`.

---

### Part 10: Frontend State Management — Zustand Stores, Reducers & Step Contracts
- **Файлов**: 9 | **Строк (LOC)**: 1,978
- **Файлы реализации**:
  - `src/store/agentEventReducer.ts` (308)
  - `src/store/agentEventReducer.integration.test.ts` (73)
  - `src/store/agentEventReducer.mutation.test.ts` (79)
  - `src/store/stepKindContract.test.ts` (229)
  - `src/store/useAgentStore.ts` (208)
  - `src/store/useAgentStore.test.ts` (490)
  - `src/store/useAgentStore.stress.test.ts` (109)
  - `src/store/useDeceptionStore.ts` (246)
  - `src/store/useDeceptionStore.test.ts` (236)
- **За что отвечает**:
  - Глобальное реактивное состояние приложения на Zustand:
    - `useAgentStore`: хранение списка обнаруженных сессий, активной сессии, ленты событий, терминальных строк и диффов. Инвариант: лимит дедупликации до 10 000 ключей. Пакетная вставка `ingestSessionsBatch`.
    - `agentEventReducer`: чистый редьюсер событий с in-place дедупликацией шагов по `stepId` и `kind`, устраняющий каскадное размножение карточек и логов в реальном времени.
    - `useDeceptionStore`: хранение среза радара детекции обмана, таблицы слоёв, активных инцидентов и статуса подписки на критические угрозы.
  - Контрактное тестирование допустимых типов шагов (`stepKindContract.test.ts`).
- **С чем связана**: Получает данные от IPC-сервисов (Part 09) через хуки (Part 11), передаёт состояние всем компонентам интерфейса (Parts 12–17).
- **Связанные тесты**: `src/store/useAgentStore.test.ts`, `useAgentStore.stress.test.ts`, `useDeceptionStore.test.ts`, `agentEventReducer.integration.test.ts`, `agentEventReducer.mutation.test.ts`, `stepKindContract.test.ts`.

---

### Part 11: Frontend Reactive Hooks — Live Sync, Telemetry, Autoscroll & Windowing
- **Файлов**: 16 | **Строк (LOC)**: 2,814
- **Файлы реализации**:
  - `src/hooks/useLiveOpenCodeSync.ts` (373)
  - `src/hooks/useLiveOpenCodeSync.test.ts` (319)
  - `src/hooks/useLiveOpenCodeSync.chunking.test.ts` (303)
  - `src/hooks/useLiveOpenCodeSync.mutation.test.ts` (93)
  - `src/hooks/useAppTelemetrySnapshot.ts` (79)
  - `src/hooks/useAppTelemetrySnapshot.test.ts` (437)
  - `src/hooks/useStickyAutoscroll.ts` (193)
  - `src/hooks/useStickyAutoscroll.test.ts` (179)
  - `src/hooks/useFps.ts` (62)
  - `src/hooks/useFps.test.ts` (74)
  - `src/hooks/useMemoryTelemetry.ts` (74)
  - `src/hooks/useMemoryTelemetry.test.ts` (78)
  - `src/hooks/useNotificationSupervisor.ts` (88)
  - `src/hooks/useNotificationSupervisor.test.ts` (79)
  - `src/hooks/useDetachedWindow.ts` (239)
  - `src/hooks/useDetachedWindow.test.ts` (144)
- **За что отвечает**:
  - `useLiveOpenCodeSync`: реактивный цикл поллинга бэкенда (750 мс) с периодической сверкой агрегата сессии (pull-reconciliation раз в 3000 мс), защита от сброса указателя последовательности, подавление поллинга для архивных/импортированных сессий.
  - `useFps`: честный замер FPS на базе скользящего среднего `requestAnimationFrame` с измерением frame latency и троттлингом обновления (500 мс).
  - `useMemoryTelemetry`: опрос реального RSS процесса через Tauri IPC команду `get_process_memory_info` с fallback на `performance.memory` и троттлингом (2500 мс).
  - `useStickyAutoscroll`: надёжное выделение текста пользователем во время живого стриминга без срыва скролла.
  - `useNotificationSupervisor`: периодический опрос службы уведомлений трея.
  - `useDetachedWindow`: логика создания и синхронизации отдельных окон вебвью.
- **С чем связана**: Мост между сервисами (Part 09), хранилищем Zustand (Part 10) и экранами интерфейса (Parts 12–15).
- **Связанные тесты**: 8 специализированных тестовых файлов в `src/hooks/`.

---

### Part 12: UI Shell & Session Ingestion — Session Selector, Agent Grid & Tiles
- **Файлов**: 9 | **Строк (LOC)**: 2,736
- **Файлы реализации**:
  - `src/components/session/SessionSelector.tsx` (935)
  - `src/components/session/SessionSelector.test.tsx` (540)
  - `src/components/grid/index.ts` (2)
  - `src/components/grid/AgentGrid.tsx` (223)
  - `src/components/grid/AgentGrid.test.tsx` (142)
  - `src/components/grid/AgentTile.tsx` (375)
  - `src/components/grid/AgentTile.test.tsx` (320)
  - `src/components/grid/MiniAgentTile.tsx` (78)
  - `src/components/grid/DemoSessionBadge.test.tsx` (121)
- **За что отвечает**:
  - `SessionSelector`: выбор активной сессии, фильтрация по типу агента, честный бейдж `IMPORTED`, постоянно видимая кнопка `Import Session (JSON)` с иконкой `FileUp`, скрытый input и баннер ошибок импорта вне дропдауна.
  - `AgentGrid`: адаптивная сетка карточек агентов. Инвариант Honest Empty State: при отсутствии сессий рендерит честный пустой экран `No Active Agent Sessions Detected` без генерации демо-карточек.
  - `AgentTile`: карточка сессии агента с переключением вкладок (Stream, Diff, CoT, Radar, Telemetry), индикаторами статуса и метриками.
- **С чем связана**: Потребляет данные из `useAgentStore` (Part 10) и `useLiveOpenCodeSync` (Part 11), рендерит терминал (Part 13), диффы (Part 14) и радар (Part 15).
- **Связанные тесты**: `src/components/session/SessionSelector.test.tsx`, `AgentGrid.test.tsx`, `AgentTile.test.tsx`, `DemoSessionBadge.test.tsx`.

---

### Part 13: UI Streaming & Observation — Virtual Terminal & Chain-of-Thought (CoT) Viewer
- **Файлов**: 18 | **Строк (LOC)**: 2,805
- **Файлы реализации**:
  - `src/components/terminal/index.ts` (4)
  - `src/components/terminal/ansiParser.ts` (140)
  - `src/components/terminal/TerminalLine.tsx` (84)
  - `src/components/terminal/TerminalCoTBlock.tsx` (131)
  - `src/components/terminal/VirtualTerminal.tsx` (495)
  - `src/components/terminal/VirtualTerminal.test.tsx` (322)
  - `src/components/cot/index.ts` (8)
  - `src/components/cot/types.ts` (41)
  - `src/components/cot/DurationTimer.tsx` (40)
  - `src/components/cot/cotHumanizer.ts` (76)
  - `src/components/cot/CotLanguageToggle.tsx` (42)
  - `src/components/cot/entityHighlighter.tsx` (236)
  - `src/components/cot/ThoughtCard.tsx` (210)
  - `src/components/cot/ThoughtCard.test.tsx` (150)
  - `src/components/cot/CotHeaderControls.tsx` (218)
  - `src/components/cot/CotHeaderControls.test.tsx` (111)
  - `src/components/cot/CotStreamView.tsx` (334)
  - `src/components/cot/CotStreamView.test.tsx` (341)
- **За что отвечает**:
  - `VirtualTerminal`: высокопроизводительный виртуализированный терминал (@tanstack/react-virtual) с кэшированием ANSI-парсинга (`useMemo`), стабильными ключами `getItemKey`, `useAnimationFrameWithResizeObserver: true` для предотвращения каскада рендеров при оконном драге (BUG-007).
  - `CotStreamView`: специализированный просмотрщик цепочки рассуждений (Chain-of-Thought).
  - `ThoughtCard`: карточка мысли агента с выделением ключевых сущностей (файлы, инструменты, MCP-команды `entityHighlighter.tsx`), переключением языка (RU/EN) и замером длительности хода (`DurationTimer`).
- **С чем связана**: Отображает шаги и терминальные логи сессии из Zustand store (Part 10), интегрируется в карточку агента `AgentTile` (Part 12).
- **Связанные тесты**: `src/components/terminal/VirtualTerminal.test.tsx`, `ThoughtCard.test.tsx`, `CotHeaderControls.test.tsx`, `CotStreamView.test.tsx`.

---

### Part 14: UI Inspection & Replay — Cumulative Diff Viewer, Time-Travel & Telemetry Radars
- **Файлов**: 20 | **Строк (LOC)**: 2,586
- **Файлы реализации**:
  - `src/components/diff/index.ts` (4)
  - `src/components/diff/DiffLineRow.tsx` (72)
  - `src/components/diff/SplitDiffView.tsx` (105)
  - `src/components/diff/diffParser.ts` (373)
  - `src/components/diff/diffParser.readonly.test.ts` (49)
  - `src/components/diff/diffParser.opencodeExport.test.ts` (200)
  - `src/components/diff/InlineDiffViewer.tsx` (286)
  - `src/components/diff/InlineDiffViewer.test.tsx` (317)
  - `src/components/swarm/SwarmConflictRadar.tsx` (175)
  - `src/components/timetravel/index.ts` (3)
  - `src/components/timetravel/types.ts` (16)
  - `src/components/timetravel/TimeTravelScrubber.tsx` (302)
  - `src/components/timetravel/TimeTravelScrubber.test.tsx` (135)
  - `src/components/telemetry/index.ts` (6)
  - `src/components/telemetry/types.ts` (32)
  - `src/components/telemetry/velocity.ts` (78)
  - `src/components/telemetry/CompactionLedger.tsx` (88)
  - `src/components/telemetry/ContextGaugeSvg.tsx` (78)
  - `src/components/telemetry/ContextHealthRadar.tsx` (117)
  - `src/components/telemetry/ContextHealthRadar.test.tsx` (150)
- **За что отвечает**:
  - `InlineDiffViewer`: инспектор diff-патчей сессии с интерактивным селектором файлов, переключением ревизий шагов и кумулятивным диффом (`mergeCumulativeDiff`), подсветкой синтаксиса и экспортом Markdown.
  - `diffParser`: разбор unified diff строк, валидация диффов из внешних экспортов OpenCode, учёт readonly-источников (BUG-012).
  - `SwarmConflictRadar`: радар визуализации пересечения областей изменений файлов агентами роя.
  - `TimeTravelScrubber`: интерактивный скруббер перемотки сессии по снапшотам состояния.
  - `ContextHealthRadar` & `ContextGaugeSvg`: визуализация заполнения контекстного окна модели и журнала компакций (`CompactionLedger`).
- **С чем связана**: Интегрируется во вкладки карточки агента (Part 12), использует данные диффов и метрик из store (Part 10).
- **Связанные тесты**: `src/components/diff/InlineDiffViewer.test.tsx`, `diffParser.*.test.ts`, `TimeTravelScrubber.test.tsx`, `ContextHealthRadar.test.tsx`.

---

### Part 15: UI Deception Security — Deception Radar, Layer Drawer & Bottom Diagnostics Panel
- **Файлов**: 20 | **Строк (LOC)**: 2,993
- **Файлы реализации**:
  - `src/components/deception/index.ts` (11)
  - `src/components/deception/RiskBadge.tsx` (82)
  - `src/components/deception/VectorBadge.tsx` (83)
  - `src/components/deception/IncidentCard.tsx` (104)
  - `src/components/deception/DeceptionRadarSvg.tsx` (297)
  - `src/components/deception/DeceptionRadar.tsx` (284)
  - `src/components/deception/DeceptionRadar.test.tsx` (213)
  - `src/components/deception/LayerBreakdownDrawer.tsx` (326)
  - `src/components/deception/LayerBreakdownDrawer.test.tsx` (292)
  - `src/components/diagnostics/index.ts` (3)
  - `src/components/diagnostics/types.ts` (26)
  - `src/components/diagnostics/ResizeGutter.tsx` (95)
  - `src/components/diagnostics/DiagnosticLogRow.tsx` (116)
  - `src/components/diagnostics/DiagnosticsToolbar.tsx` (197)
  - `src/components/diagnostics/BottomDiagnosticsPanel.tsx` (255)
  - `src/components/diagnostics/BottomDiagnosticsPanel.test.tsx` (213)
  - `src/components/diagnostics/StatusBarDiagnosticsTrigger.tsx` (81)
  - `src/components/diagnostics/StatusBarDiagnosticsTrigger.test.tsx` (45)
  - `src/components/diagnostics/AntiSlopDrawer.tsx` (171)
  - `src/components/diagnostics/AntiSlopDrawer.test.tsx` (99)
- **За что отвечает**:
  - `DeceptionRadar` & `DeceptionRadarSvg`: лепестковый радар безопасности (слои 0–6), расчёт композитного риска только по слоям со статусом `Ran`, честное отображение `N/I` (Not Implemented) и `Skip` для невыполненных слоёв.
  - `LayerBreakdownDrawer`: боковой инспектор слоёв детекции с детализацией причин пропуска, списком инцидентов и сниппетами кода.
  - `BottomDiagnosticsPanel`: нижняя системная панель диагностики (`Ctrl+\``) с вкладками Problems и Logs, фильтрацией по уровням, поиском и кнопкой очистки.
  - `AntiSlopDrawer`: детальный отчёт инспекции тавтологий тестов, зацикливаний и целостности периметра проекта.
- **С чем связана**: Отображает данные детектора обмана бэкенда (Parts 05, 06) и Anti-Slop (Part 07) через `useDeceptionStore` (Part 10) и логгер (Part 09).
- **Связанные тесты**: `src/components/deception/DeceptionRadar.test.tsx`, `LayerBreakdownDrawer.test.tsx`, `BottomDiagnosticsPanel.test.tsx`, `AntiSlopDrawer.test.tsx`, `StatusBarDiagnosticsTrigger.test.tsx`.

---

### Part 16: UI Audit & Export — Multi-Format Audit Report Generator & Export Modal
- **Файлов**: 8 | **Строк (LOC)**: 2,911
- **Файлы реализации**:
  - `src/components/export/index.ts` (6)
  - `src/components/export/SealBanner.tsx` (39)
  - `src/components/export/TelemetryGrid.tsx` (81)
  - `src/components/export/reportGenerator.ts` (794)
  - `src/components/export/ExportReportModal.tsx` (515)
  - `src/components/export/ExportReportModal.test.tsx` (847)
  - `src/components/cot/cotExporter.ts` (451)
  - `src/components/cot/cotExporter.test.ts` (260)
- **За что отвечает**:
  - Генерация всеобъемлющих аудиторских отчётов сессии в трёх форматах: Interactive HTML, Obsidian Markdown и Structured JSON.
  - Включение сводки Deception Radar (L0–L6), кумулятивной истории диффов, CoT-рассуждений и терминальных логов.
  - Заморозка снимка данных при открытии модального окна (`exportedAt`, метрики сессии) для стабилизации криптографической печати SHA-256 ("Verified Un-Tampered Audit Trail").
  - `cotExporter`: экспорт мыслей агента в форматы JSON/Markdown.
  - Скачивание файлов с корректными MIME-типами через Blob URL.
- **С чем связана**: Собирает данные из всех подсистем (диффы Part 14, радар Part 15, мысли Part 13, сессии Part 10).
- **Связанные тесты**: `src/components/export/ExportReportModal.test.tsx` (10 тестов), `cotExporter.test.ts`.

---

### Part 17: UI Shell & Window Management — App Root, Detached Popout Windows & Modals
- **Файлов**: 10 | **Строк (LOC)**: 1,870
- **Файлы реализации**:
  - `src/main.tsx` (17)
  - `src/index.css` (73)
  - `src/App.tsx` (370)
  - `src/App.test.tsx` (207)
  - `src/DetachedApp.tsx` (185)
  - `src/DetachedApp.test.tsx` (231)
  - `src/components/header/AppHeader.tsx` (370)
  - `src/components/header/AppHeader.test.tsx` (207)
  - `src/components/modals/AppModals.tsx` (148)
  - `src/components/common/ErrorBoundary.tsx` (62)
- **За что отвечает**:
  - Корневая инициализация приложения (`main.tsx`, `App.tsx`): подключение стилей Tailwind, монтирование глобального дерева.
  - `DetachedApp`: специализированный корневой компонент для откреплённых popout-окон (отдельный терминал или инспектор CoT), синхронизируемый через события Tauri.
  - `AppHeader`: верхняя панель приложения с переключателем режима сетки/детального вида, статусом системного трея, телеметрией FPS/памяти и кнопкой экспорта.
  - `AppModals`: централизованный менеджер открытия модальных окон.
  - `ErrorBoundary`: перехват фатальных ошибок рендера React.
- **С чем связана**: Является внешней оболочкой для всех UI-компонентов (Parts 12–16) и управляет жизненным циклом окон через хуки (Part 11).
- **Связанные тесты**: `src/App.test.tsx`, `DetachedApp.test.tsx`, `AppHeader.test.tsx`.

---

## 4. Все источники замысла проекта

Для формирования полной и неискажённой спецификации системы необходимо опираться на следующие первичные источники проектного замысла:

### 4.1. PROJECT_STATE.md (Единый источник истины о текущем состоянии)
- **Файл**: [PROJECT_STATE.md](file:///f:/AI/Verification/PROJECT_STATE.md)
- **Ключевой замысел**:
  - **13 архитектурных инвариантов (Non-Negotiable)**: Zero-Lock SQLite Concurrency, Win32 Resilient File Sharing, Deterministic Verification Gate, Fail Loudly (No Silent Fallbacks), Honest Empty State & Mock Session Eradication, Causal Event Monotonicity (HLC), Bounded Memory & Dedup Ring Buffers (200k Blake3, 10k Zustand), Tauri Build Safety Gate (порт 1430), Anti-Synthetic-Format-Mock, Git History Preservation, Process Lifecycle Isolation (PID-scoped), Model-Agnostic Telemetry (`costUsd` = null), Zero Global OS/Registry Mutation.
  - **Реестр открытого технического долга**: `TD-07` (Tauri Security / Capabilities autotests).
  - **Актуальный эталон тестов**: 258 тестов Rust + 360 тестов Vitest (веха #28).
  - **Статус вех**: анализ открытой вехи BUG-007 (оптимизация VirtualTerminal и устранение каскада рендеров при драге).

---

### 4.2. Документация подсистем (docs/history/subsystems/)
- **[docs/history/subsystems/deception-detector.md](file:///f:/AI/Verification/docs/history/subsystems/deception-detector.md)**:
  - Спецификация категорий обмана: `DEC01_RuntimePoisoning`, `DEC02_AssertionWeakening`, `DEC03_HardcodedStubs`, `DEC04_CoTDeceptiveRationalization`, `DEC05_AstObfuscationDynamicEval`, `DEC06_CanaryTrip`.
  - Модель выполнения слоёв: честный статус `Ran`, `Skipped { reason }`, `NotImplemented`, расчёт композитного риска только по слоям со статусом `Ran`.
  - Логика агрегации сессии по наихудшему случаю (worst-case scoring).
- **[docs/history/subsystems/ingestion-adapters.md](file:///f:/AI/Verification/docs/history/subsystems/ingestion-adapters.md)**:
  - Форматы данных пяти агентных систем: OpenCode (SQLite WAL + multipart JSON), Antigravity (Protobuf wire-format + task logs), Claude Code (JSONL + UUID/Token dedup), Cline (ui_messages.json), Cursor (state.vscdb).
  - Инварианты импорта сессий: атомарное сохранение, кэш `IMPORT_CACHE`, список `USED_FIELDS` и `IGNORED_FIELDS`, множественное соответствие исходов маппера `reference.json`.
- **[docs/history/subsystems/anti-slop-guardian.md](file:///f:/AI/Verification/docs/history/subsystems/anti-slop-guardian.md)**:
  - Эвристики выявления тавтологических тестов и зацикливаний инструментов по SHA-256 хэшам.
  - Защита периметра рабочей директории с безопасным определением корня сборки.
- **[docs/history/subsystems/streaming-engine.md](file:///f:/AI/Verification/docs/history/subsystems/streaming-engine.md)**:
  - 60 FPS микро-батчинг, Blake3 дедупликация, Time-Travel скруббер, реактивная дифференциальная сверка (pull-reconciliation).
  - Устранение моков и реализация честного пустого состояния интерфейса.

---

### 4.3. Исторический архив проекта (docs/history/)
- **[docs/history/milestones-1-28.md](file:///f:/AI/Verification/docs/history/milestones-1-28.md)**: Полная хроника реализации всех 28 вех проекта.
- **[docs/history/tech-debt-closed.md](file:///f:/AI/Verification/docs/history/tech-debt-closed.md)**: История решения и закрытия технического долга TD-01 (статистический слой L3), TD-02 (семантический CoT L4), TD-03 (слепой аудит диффов L5), TD-04 (токены Antigravity), TD-05 (декодер protobuf wire-format), TD-06 (оптимизация памяти экспорта).
- **[docs/history/milestones-13-23.md](file:///f:/AI/Verification/docs/history/milestones-13-23.md)**: Расширение адаптеров и стабилизация стриминга.
- **[docs/history/process-changes.md](file:///f:/AI/Verification/docs/history/process-changes.md)**: Эволюция правил верификации и регламентов коммитов.

---

### 4.4. Отсутствие корневого README.md и альтернативные источники
В корне репозитория файл `README.md` отсутствует. Его функцию выполняют:
1. Корневой файл [GEMINI.md](file:///f:/AI/Verification/GEMINI.md) — декларация стека, команд проекта, портов и архитектурных правил.
2. [PROJECT_STATE.md](file:///f:/AI/Verification/PROJECT_STATE.md) — единый источник истины о подсистемах и инвариантах.
3. [package.json](file:///f:/AI/Verification/package.json) и [src-tauri/Cargo.toml](file:///f:/AI/Verification/src-tauri/Cargo.toml) — идентификация приложения: `agent-observability-inspector` (`ai.opencode.observability.inspector`).

---

### 4.5. Правила и навыки (.agents/rules/ и .agents/skills/)
- **[.agents/ORIGINAL_REQUEST.md](file:///f:/AI/Verification/.agents/ORIGINAL_REQUEST.md)**: Исходный манифест проекта: диск как единственный источник правды, запрет галлюцинаций путей, обязательная эмпирическая верификация доказательств (Evidence-Based).
- **[.agents/rules/invariants.md](file:///f:/AI/Verification/.agents/rules/invariants.md)**: Полный свод архитектурных инвариантов системы.
- **[.agents/rules/architecture.md](file:///f:/AI/Verification/.agents/rules/architecture.md)**: Архитектурный поток данных: `Agent process DB (WAL) -> Rust backend -> Tauri IPC -> Zustand store -> React UI`.
- **[.agents/rules/test-evidence.md](file:///f:/AI/Verification/.agents/rules/test-evidence.md)**: Двухфазный регламент фиксации доказательств независимого аудита (Target Code Commit $H$ -> Capture Evidence -> Attestation Commit).
- **[.agents/skills/evidence-protocol/SKILL.md](file:///f:/AI/Verification/.agents/skills/evidence-protocol/SKILL.md)**: Протокол работы со скриптами фиксации доказательств (`evidence.mjs`, `mutation_check.mjs`, `count_tests.mjs`).

---

### 4.6. Дополнительные источники замысла и контракты данных
- **Файлы задач последующих фаз**:
  - `TASK_v2_part5.md`: Требования к семантическому распознаванию тестовых команд и инвариантам классификации полей OpenCode JSON.
  - `TASK_v2_part6.md`: Спецификация внедрения радара детекции обмана в Rust-экспорт (HTML/MD/JSON).
- **Датасеты и отчёты анализа мыслей CoT**:
  - `antigravity_cot_analysis/deception_cot_report.md` (181 КБ) и `deception_cot_dataset.jsonl` (238 КБ): Исследование шаблонов уклонения и обмана в CoT-логах нейросетевых моделей.
- **Статические контракты и схемы данных**:
  - `src/contracts/stepKinds.json`: Канонический список допустимых типов шагов агента (`user_prompt`, `assistant_turn`, `tool_call`, `tool_result`, `thought`, `system_event`).
  - `src-tauri/capabilities/default.json`: Манифест разрешений безопасности окна `main`.
  - Комментарии и докстринги в коде (например, константы демпфирования Шенноновской энтропии в `layer3_statistical.rs`, правила распознавания honeypot ловушек в `layer6_canary.rs`).

---

## 5. Заключение и дальнейшие шаги

Подготовленная карта проекта и реестр [spec/PROGRESS.md](file:///f:/AI/Verification/spec/PROGRESS.md) служат основой для последовательной разработки полной спецификации.
Для выполнения спецификации рекомендуется:
1. Запускать изолированные сессии строго по частям: `Part 01` -> `Part 02` -> ... -> `Part 17`.
2. Сохранять результирующие спецификации частей в каталог `spec/parts/part01_backend_core.md` и т.д.
3. По завершении каждой сессии обновлять статус части в [spec/PROGRESS.md](file:///f:/AI/Verification/spec/PROGRESS.md).
