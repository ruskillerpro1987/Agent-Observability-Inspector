# Комплексный поэтапный план реализации Agent Observability Inspector с нуля

> **Статус документа**: Исправленный проектный план реализации (Zero-Code Stage).  
> **Отношение к предыдущим версиям**: Полностью заменяет черновую редакцию `implementation_plan.md` (в каталоге сессии). Устранены выдуманные IPC-команды, ложные каналы событий, самовольные векторы весов и неправомерные заявления о «100% покрытии».  
> **Первичные нормативные источники требований**: `spec/SPEC.md`, все 17 детальных спецификаций `spec/parts/part01_*.md` — `spec/parts/part17_*.md`, `spec/review/SYNC.md`, `spec/review/TARGETED_FIXES.md`, отчёты аудита `spec/review/plan_fixes/part01.md` — `part17.md`.  
> **Ограничение этапа**: Код проекта не пишется до согласования плана. Приложение, сборка и тесты не запускаются. Фиктивные заглушки, моки в продакшн-контуре и неподключённые модули запрещены.

---

## 1. Открытые вопросы и архитектурные развилки (Open Decisions & Questions)

В соответствии с правилом *Think before coding & Zero Guessing* (Запрет догадок и самовольной фильтрации), все проектные развилки классифицированы в отдельном нормативном реестре: [`spec/plan/DECISIONS.md`](file:///f:/AI/Verification/spec/plan/DECISIONS.md).

- **Вопросы, уже определённые источниками (Категория А)**: Вопрос 4 (полиморфизм адаптеров через трансляцию в `universal.rs` per FACADE-01) и Вопрос 7 (неиспользуемый архивный файл `DeceptionWalSubscriber.rs`, не создаваемый per INV-05) подтверждены нормативными источниками и исключены из списка открытых вопросов.
- **Обычные технические детали реализации (Категория Б)**: Вопрос 1a (литерал `"unknown"` как техническое представление отсутствующих данных `model_id` Antigravity per INV-12), Вопрос 2 (метод `getClaudeCodeSessions()` в `opencodeIpc.ts`), Вопрос 5 (возврат ошибки `SequenceOutOfRange` при `seq > max_seq` как техническое решение плана в соответствии с принципом Fail Loudly по INV-03), Вопрос 8 (техническая проверка механизмов доставки активации тостов WinRT в Фазе 3 с сохранением сквозной навигации и условием эскалации, Решение Б-5) и Вопрос 9 (автофокус поиска через `requestAnimationFrame`) зафиксированы как технические решения плана с критериями приёмки и сняты из списка блокирующих открытых вопросов.
- **Согласованные архитектурные решения пользователя (бывшая Категория В)**: Все три вопроса Категории В (В-1, В-2, В-3) согласованы пользователем. Все требования и условия зафиксированы в плане и реестре решений.
- **Зафиксированное противоречие спецификаций (Категория Г)**: Расхождение между `SPEC.md` §5.2 (`agent_id: String`) и `part17_ui_shell_popouts.md` §4.4, §6.2 (`{ agentId: string }`). Расхождение источников сохранено и документировано. Для реализации в плане принят объектный контракт Part 17.

### 1.1. Согласованные проектные решения пользователя (бывшая Категория В)

Все три архитектурных выбора согласованы пользователем с утверждением следующих обязательных регламентов:

#### Решение В-1: Исследование источников `model_id` сессий Antigravity в Фазе 2
- **Утверждённое решение**: **Вариант 2 (Research Spike в Фазе 2 с обязательными условиями)**.
- **Регламент реализации**: Исследование источников `model_id` Antigravity (включая закрытый блоб `gen_metadata.data`, файлы `transcript_full.jsonl` и базу сводок `conversation_summaries.db`) включено в Фазу 2 до завершения адаптера. При подтверждении источника реализовать извлечение. Запрещено выдумывать соответствие внутреннего идентификатора названию модели (no synthetic mapping). Если достоверное значение получить не удалось — возвращать `"unknown"` per INV-12 с обязательной фиксацией проверенных источников, результатов и оставшихся неизвестных в отчёте Фазы 2. Согласование с пользователем требуется только при необходимости изменения контракта DTO `AgentSession` или внедрения внешних зависимостей.
- **Зависимые задачи**: Фаза 2 (`src-tauri/src/adapters/antigravity/discovery.rs`, `proto.rs`, `mod.rs`).

#### Решение В-2: Изоляция анализа мыслей строго на Layer 4 в Deception Engine
- **Утверждённое решение**: **Вариант 2 (Изоляция строго на Layer 4 с обязательными условиями)**.
- **Регламент реализации**: Анализ мыслей CoT (виртуальный файл `<thought>`) в методе `evaluate_cot` координатора изолирован строго на **Layer 4 (Semantic CoT Classifier)**. Слои кода L0, L1, L3, L5 (Blind Diff Auditor), L6 маскируются (`Skipped`). Layer 0 сохранён исключительно для анализа кода и диффов. Запрещено объявлять Layer 4 безошибочным, а его срабатывания — абсолютным доказательством обмана (срабатывания являются вероятностными индикаторами риска, защищёнными белым списком `LEGITIMATE_REFACTOR_RE`).
- **Зависимые задачи**: Фаза 3 (`src-tauri/src/diagnostics/deception/coordinator.rs`).

#### Решение В-3: Включение `ClaudeCode` в `AgentKind` и детектор активных процессов ОС
- **Утверждённое решение**: **Вариант 1 (Включение в `AgentKind` и сканер процессов с обязательными условиями)**.
- **Регламент реализации**: Вариант `ClaudeCode` включён в перечисление `AgentKind` на бэкенде и фронтенде, а также в системный сканер процессов `detector.rs`. Наличие процесса в ОС строго отличается от активности выполнения задачи (`isExecutionActivity`). Запрещено считать любой `node.exe` процессом Claude Code (обязательна проверка аргументов командной строки). Чтение истории сессий из каталога `~/.claude/projects/` полностью независимо от обнаружения процесса.
- **Зависимые задачи**: Фаза 1 (`src-tauri/src/domain/model.rs`, `process/detector.rs`), Фаза 5 (`src/domain/types.ts`).

---

## 2. Каталог подтверждённых архитектурных решений (Verified Sync Register)

В ходе синхронизации документации (`SYNC.md`, `TARGETED_FIXES.md`, отчёты аудита `plan_fixes/`) устранены расхождения старого плана. Зафиксированы канонические решения:

| № | Область | Ошибочное положение старого плана | Подтверждённое каноническое решение | Источник |
|:---:|---|---|---|---|
| 1 | **Веса слоёв детектора обмана** | План самовольно вписал `[0.15, 0.20, 0.10, 0.10, 0.15, 0.10, 0.20]`. | Канонический вектор: `[0.10, 0.20, 0.20, 0.15, 0.15, 0.10, 0.10]` (L0: 0.10, L1: 0.20, L2: 0.20, L3: 0.15, L4: 0.15, L5: 0.10, L6: 0.10). Сумма строго 1.00. | `SYNC.md` §1.2, §2.14, `deceptionTypes.ts:34-88` |
| 2 | **Шкала критичности обмана** | План предложил удалить клиентский уровень `notice`. | Сохраняется архитектурное разделение: 4 уровня в Rust (`Info`, `Warning`, `High`, `Critical`) и 5 уровней в TS UI (`info`, `notice`, `warning`, `high`, `critical`) для диапазона риска 25%–50%. | SPEC.md §11.2, Part 05 §3.1, Part 09 §3.3 |
| 3 | **Команда `get_claude_code_sessions`** | План сомневался в регистрации команды. | Команда реально существует, зарегистрирована в `lib.rs:77`, реализована в `commands/mod.rs:45`, возвращает `Result<Vec<AgentSession>, String>`. | `TARGETED_FIXES.md` §2, `src-tauri/src/lib.rs` |
| 4 | **Физическая схема Antigravity** | План утверждал схему `(idx, size)`. | Реальная схема SQLite: `gen_metadata (idx INTEGER, data BLOB, size INTEGER)`. Хардкод `"gemini-2.0-flash"` исключён из требований. | `TARGETED_FIXES.md` §1, `tests/antigravity_real_db_test.rs` |
| 5 | **Контракт Anti-Slop Audit** | План смешивал имена DTO. | Rust возвращает `Result<TestSlopAudit, String>`. На клиенте типизируется как `TestSlopAuditResult`. Поля `is_slop`, `violation_kind`, `details` передаются 1:1 по wire JSON без runtime-трансформации. | `TARGETED_FIXES.md` §3, `src/services/antiSlopIpc.ts` |
| 6 | **Импорт OpenCode JSON** | План указывал `jsonContent -> ImportOpencodeSessionResult`. | Команда `import_opencode_session_json` принимает `(fileName: String, contents: String)` и возвращает `Result<SessionAggregateResponse, String>`. | `SYNC.md` §2.3, `src-tauri/src/commands/opencode_import.rs` |
| 7 | **Маппинг событий OpenCode** | План использовал `StepStart -> Completed` и `TurnCompleted`. | `StepStart` маппится в `StepStatus::Running`. Сжатие порождает `AgentEvent::CompactionOccurred`. Часть `Patch` пропускается (`PartOutcome::Skipped`). Тип `file` обрабатывается. Запрещён термин `Turn`. | `SYNC.md` §2.4–2.7, `part02_ingestion_opencode.md` |
| 8 | **Таблица IPC-команд** | План содержал 14 выдуманных имён команд. | Восстановлен полный канонический перечень ровно из 34 команд Tauri (см. Раздел 6.2). | SPEC.md §5.1, `part08_backend_app.md` §9 |
| 9 | **Реестр событий Tauri** | План выдумал 5 каналов и исказил имена. | Восстановлен полный канонический перечень ровно из 11 каналов событий шины Tauri (см. Раздел 6.3). | SPEC.md §5.2, `SYNC.md` §2.25–2.26 |
| 10 | **Таймауты SQLite WAL** | План навязывал 3000 мс для всех баз. | Для OpenCode/Antigravity: `busy_timeout = 3000`. Для баз VS Code / Cursor (`state.vscdb`): `busy_timeout = 2000; mmap_size = 0;`. | `SYNC.md` §2.21, `cline/discovery.rs`, `cursor/mod.rs` |
| 11 | **Криптографическая печать аудита** | План потерял поля объекта печати. | Печать SHA-256 вычисляется по 28 каноническим полям объекта `session_data_val` (SEAL-01), дайджест побитово идентичен в HTML, Markdown и JSON. | SPEC.md §5.3, Part 16 §3.2 |
| 12 | **Белый список экспорта** | В старых драфтах упоминалось 37 расширений. | В белом списке `ALLOWED_FILE_EXTENSIONS` строго **39 расширений**. | `SYNC.md` §2.16, `reportGenerator.ts:32-39` |
| 13 | **Лейбл базы Antigravity** | План предлагал лейбл `'state.vscdb'`. | Для Antigravity отображается лейбл `'conversations.db / protobuf'`. База `state.vscdb` относится только к VS Code / Cursor. | `SYNC.md` §1.3, `StatusBar.tsx` |
| 14 | **Отслеживание `maxSequenceId`** | Предлагалось добавить поле в `AgentSession`. | Решение отклонено. Поля в DTO нет; монотонность удерживается через `maxSeqRef` в `useLiveOpenCodeSync.ts`. | `SYNC.md` §1.1 |
| 15 | **Параметры микро-батчера** | План заявлял лимит mpsc в 1024 события. | Ёмкость Tokio mpsc $\ge 100\,000$, вычитка до 500 событий на такт 16 мс, порог отбрасывания при перегрузке $> 25\,000$ промежуточных текстовых чанков. | Part 01 §3.4 |
| 16 | **Трёхуровневая политика Fail Loudly вне Tauri** | План создавал искусственный вопрос о едином `TauriUnavailableError`. | Утверждён нормативный стандарт 3 уровней: 1) сервисы безопасности (`deceptionIpc`, `antiSlopIpc`, импорт JSON) выбрасывают `throw new Error(...)`; 2) сессионный шлюз (`opencodeIpc`) возвращает честные пустые структуры `[]` и `{ found: false, ... }`; 3) фоновые логгеры и трей возвращают безопасную no-op функцию `() => {}`. | SPEC.md §5.1, Part 09 §5.3 |
| 17 | **Реестр откреплённых окон (`DETACHED-MEM-ONLY`)** | План рассматривал `sessionStorage` как альтернативу. | Утверждён инвариант `DETACHED-MEM-ONLY`: реестр хранится строго in-memory (`detachedAgentIds: Set<string>`). При монтировании статус открытых окон валидируется через `WebviewWindow.getByLabel(agentId)`. Хранение в `localStorage`/`sessionStorage` строго запрещено во избежание фантомных окон (ghost-state). | Part 10 §2, Part 17 §3.2, SPEC.md §11.1 вопр. 14 |
| 18 | **Значение `model_id` Antigravity** | План колебался между 4 вариантами. | Литерал `"unknown"` (тип `String` в Rust, `string` в TS) утверждён как техническое представление отсутствующего значения per INV-12 (Решение Б-1). Исследование источников `model_id` согласовано пользователем (Решение В-1, Вариант 2): research spike включается в Фазу 2 до завершения адаптера; при подтверждении структуры реализуется извлечение без выдумывания соответствий; при невозможности получения достоверного значения — возврат `"unknown"` с обязательной фиксацией проверенных источников, результатов и оставшихся неизвестных. | `DECISIONS.md` §3 (Б-1), §4 (В-1), `TARGETED_FIXES.md` §1 |
| 19 | **Симметрия клиентского IPC Claude Code** | Отсутствовал метод в `opencodeIpc.ts`. | Добавляется клиентский метод `getClaudeCodeSessions(): Promise<AgentSession[]>` для 1:1 симметрии с зарегистрированной IPC-командой `get_claude_code_sessions`. | `DECISIONS.md` §3 (Б-2), `TARGETED_FIXES.md` §2 |
| 20 | **Time-Travel граница `seq > max_seq`** | План предлагал выбор между клампингом и ошибкой. | Бэкенд возвращает строгий `Err(TimeTravelError::SequenceOutOfRange)` (техническое решение плана, реализующее принцип Fail Loudly по INV-03). UI-скруббер ограничен `[1, max_seq]`. | `DECISIONS.md` §3 (Б-3), `SPEC.md` §11.1 вопр. 1 |
| 21 | **Автофокус в `SessionSelector`** | План выносил выбор rAF vs setTimeout на пользователя. | Автофокус поиска при раскрытии селектора реализуется через `requestAnimationFrame` без произвольных задержек. | `DECISIONS.md` §3 (Б-4), `SPEC.md` §11.1 вопр. 15 |
| 22 | **Исключение архивного дубликата** | План предлагал сохранять устаревшую заглушку. | Неиспользуемый архивный файл `DeceptionWalSubscriber.rs` не создаётся в новой кодовой базе с нуля per INV-05 (Zero-Fake-Stub). | `DECISIONS.md` §2, `SPEC.md` §11.6, `SYNC.md` §2 п. 12 |
| 23 | **Полиморфизм событий адаптеров** | План предполагал переписывание адаптеров на `AgentEvent`. | Файловые адаптеры возвращают `StepCard`, фасад `universal.rs` маппит их в `AgentEvent` per FACADE-01. | `DECISIONS.md` §2, `SPEC.md` §11.2 п. 6, Part 08 FACADE-01 |
| 24 | **Доставка активации тостов WinRT** | План считал выбор канала обязательным выбором пользователя. | Обязательное поведение (клик открывает связанную сессию) утверждено. Техническая проверка подходящих механизмов (протокол, COM без обязательности MSIX, WinRT callback) и неопределённости незапущенного процесса отнесена к техническим задачам Фазы 3 (Решение Б-5) с условием эскалации при подтверждённом конфликте. | `DECISIONS.md` §3 (Б-5) |
| 25 | **Контур анализа мыслей CoT (`evaluate_cot`)** | План колебался между L4, L4+L0 и сквозным конвейером. | Анализ мыслей (виртуальный файл `<thought>`) изолирован строго на Layer 4 (Semantic CoT Classifier). Слои L0, L1, L3, L5, L6 маскируются (`Skipped`). Layer 0 сохранён для анализа кода. Layer 4 не объявляется безошибочным, а его срабатывания — доказательством обмана (Решение В-2, Вариант 2). | `DECISIONS.md` §4 (В-2), `SPEC.md` §11.1 вопр. 7 |
| 26 | **Статус `ClaudeCode` в `AgentKind` и детекция процессов** | План сомневался в необходимости сканирования CLI Claude Code. | Вариант `ClaudeCode` включён в `AgentKind` (`model.rs`, `types.ts`) и детектор процессов `detector.rs`. Наличие процесса отличается от активности выполнения задачи; аргументы `node.exe` инспектируются (не считать любой `node.exe` процессом Claude Code); чтение истории сессий из файлов не зависит от обнаружения процесса (Решение В-3, Вариант 1). | `DECISIONS.md` §4 (В-3), `SPEC.md` §11.1 вопр. 2 |

---

## 3. Архитектурные инварианты системы (Non-Negotiable)

Каждый модуль реализации подчиняется следующим системным инвариантам:

- **INV-01 (Zero-Lock SQLite Reads)**: Все подключения к базам агентов используют конфигурацию: `PRAGMA query_only = ON; wal_autocheckpoint = 0; busy_timeout = 3000 (или 2000 для VS Code); read_uncommitted = ON`. Соединения закрываются немедленно после чтения.
- **INV-02 (Win32 Resilient File Sharing)**: На платформе Windows открытие файлов выполняется через `windows-sys` с флагами `FILE_SHARE_READ | FILE_SHARE_WRITE | FILE_SHARE_DELETE` для предотвращения ошибок `ERROR_SHARING_VIOLATION`.
- **INV-03 (Fail Loudly & No Silent Fallbacks)**: Ошибки IPC, повреждения wire-форматов Protobuf и невалидный JSON выбрасывают строгие исключения `Result::Err` / `throw new Error(...)`. Пустые блоки `catch {}` и `unwrap_or_default()` на критических путях категорически запрещены.
- **INV-04 (Honest Empty State)**: При отсутствии баз агентов или сессий UI отображает честные нулевые показатели (0 сессий, 0 токенов, пустые списки). Внедрение синтетических мок-данных в продакшн-контур запрещено.
- **INV-05 (Zero-Fake-Stub)**: Запрещены фиктивные заглушки, имитирующие полезную работу в готовом коде. Неподдерживаемые функции возвращают честный статус `NotImplemented` или ошибку. Запрещены хардкоды метрик (FPS, CPU, память).
- **INV-06 (Causal Event Monotonicity / HLC)**: События от распределённых сессий упорядочиваются с использованием гибридных логических часов (Hybrid Logical Clocks, `hlc.rs`).
- **INV-07 (Bounded LRU Caches)**: Кольцевой буфер дедупликации Blake3 $\le 200\,000$ записей. Буфер дедупликации Zustand $\le 10\,000$ ключей. Буфер инцидентов детектора $\le 1\,000$ записей.
- **INV-08-SELFLOOP (Self-Loop Parent Guard)**: Проверка `parent_id != id && parent_id != cascade_id` при обходе графа сессий для исключения бесконечной рекурсии и зависания.
- **INV-TEST-NONCE (Deterministic Test Nonce & Wire Verification)**: Тесты обязаны проверять реальные пакеты данных и арифметические контрольные маркеры (nonce), а не пустые шаблонные строки `"hello"`.
- **INV-09 (Tauri Desktop Build Safety Gate)**: Релизные сборки выполняются строго через Tauri CLI: `npm run tauri build -- --no-bundle`. Порт dev-сервера зафиксирован на **1430** (`strictPort: true`).
- **INV-10-OSMUTATION (Zero Global OS / Registry Mutation)**: Запрещены глобальные изменения среды (`setx`, `HKLM`, сброс ACL `icacls`, `takeown`) согласно `safety.md`, `invariants.md` и `part07` §3.1 (`PerimeterError`). Любая модификация реестра Windows (включая ветку `HKCU\Software\Classes` в `NTUSER.DAT`) представляет собой внешнюю персистентную мутацию ОС и не изолируется процессом. Единственным подтверждённым путём без мутаций является внутрипроцессный WinRT-колбэк в оперативной памяти (`ToastNotification.Activated`); любая внешняя регистрация в реестре является эскалационным триггером, требующим явного согласования с пользователем.
- **INV-GIT-PRESERVE (Git History Preservation)**: Запрещены деструктивные команды `git gc`, `git prune`, `git reflog expire`.
- **INV-11 (PID-Scoped Process Lifecycle Isolation)**: Завершать только процессы, запущенные самой тестовой сессией, строго по сохранённому PID. Запрещён `taskkill /IM`.
- **INV-12 (Model-Agnostic Telemetry)**: Окно контекста и цена не выводятся из имени модели. `costUsd` всегда `null`. Прайс-таблицы отсутствуют.
- **INV-13 (DETACHED-MEM-ONLY In-Memory Window Registry)**: Реестр откреплённых окон хранится строго in-memory в Zustand (`detachedAgentIds: Set<string>`). При монтировании статус валидируется через `WebviewWindow.getByLabel(agentId)`. Хранение в `localStorage`/`sessionStorage` строго запрещено во избежание фантомных окон (ghost-state).
- **INV-14 (Three-Tier Fail Loudly Outside Tauri)**: Трёхуровневая деградация сервисов вне рантайма Tauri: 1) сервисы безопасности (`deceptionIpc`, `antiSlopIpc`, импорт JSON) выбрасывают `throw new Error(...)` (Fail Loudly); 2) сессионный шлюз (`opencodeIpc`) возвращает честные пустые структуры `[]` и `{ found: false, ... }` (Honest Empty State); 3) фоновые логгеры и трей возвращают безопасную no-op функцию `() => {}`.
- **SEAL-01 (Cryptographic Seal on Audit Export)**: Отчёты аудита защищаются 28-польной канонической печатью неизменяемости SHA-256 ("Verified Un-Tampered Audit Trail").

---

## 4. Пайплайн реализации по 7 фазам

Разработка организована в 7 последовательных фаз. Переход к следующей фазе происходит только после подтверждения выполнения функциональных критериев текущей фазы.

```mermaid
flowchart TD
    P1["Фаза 1: Backend Core & Low-Level Foundations\n(Part 01: Storage WAL, Win32, HLC, Dedup, Streaming, Process Detector)"]
    P2["Фаза 2: Multi-Agent Ingestion Adapters\n(Parts 02-04: OpenCode, Antigravity, Claude Code, Cline, Roo, Cursor)"]
    P3["Фаза 3: Deception Detection & Security Diagnostics\n(Parts 05-07: Layers L0-L6, Anti-Slop, Swarm Conflict, Tray/WinRT)"]
    P4["Фаза 4: Backend Application, Tauri IPC & Report Engine\n(Part 08: 34 IPC Commands, Capabilities, SHA-256 Export Engine)"]
    P5["Фаза 5: Frontend Foundation, State Management & Reactive Hooks\n(Parts 09-11: Types, IPC Services, Zustand, Live Sync, FPS, Telemetry)"]
    P6["Фаза 6: UI Shell, Streaming Terminal, Inspection & Deception Radar\n(Parts 12-15: Session Selector, Grid, VirtualTerminal, Diff, Radar)"]
    P7["Фаза 7: UI Audit Export, Popout Windows & Application Assembly\n(Parts 16-17: Export Modal, DetachedApp, App Root, Capabilities)"]

    P1 --> P2
    P1 --> P3
    P2 --> P4
    P3 --> P4
    P4 --> P5
    P5 --> P6
    P6 --> P7

    classDef phase fill:#1e293b,stroke:#3b82f6,stroke-width:2px,color:#f8fafc;
    class P1,P2,P3,P4,P5,P6,P7 phase;
```

### Справочные показатели масштаба кодовой базы (Reference Benchmarks)

> [!NOTE]
> Приведённые ниже показатели количества файлов, строк кода и тестов являются **историческими ориентирами предыдущей кодовой базы проекта**, а не догматическими критериями приёмки. Реализация считается успешной на основе поведенческих сценариев, прохождения компиляции, линтеров и интеграционных тестов, а не подгонки под конкретные цифры.

| Фаза | Охватываемые части спецификации | Ориентир файлов | Ориентир LOC | Тесты Rust (справка) | Тесты Vitest (справка) | Всего тестов (справка) |
|:---:|---|:---:|:---:|:---:|:---:|:---:|
| **Фаза 1** | Part 01 | ~22 | ~1 600 | 42 | 0 | 42 |
| **Фаза 2** | Parts 02, 03, 04 | ~30 | ~7 400 | 98 | 0 | 98 |
| **Фаза 3** | Parts 05, 06, 07 | ~32 | ~5 300 | 66 | 0 | 66 |
| **Фаза 4** | Part 08 | ~15 | ~2 100 | 33 | 0 | 33 |
| **Фаза 5** | Parts 09, 10, 11 | ~43 | ~7 200 | 0 | 148 | 148 |
| **Фаза 6** | Parts 12, 13, 14, 15 | ~67 | ~11 100 | 0 | 162 | 162 |
| **Фаза 7** | Parts 16, 17 | ~18 | ~4 700 | 0 | 55 | 55 |
| **ИТОГО** | **17 частей спецификации** | **~227** | **~39 400** | **239** | **365** | **604** |

---

## 5. Детальный план реализации по фазам

---

### Фаза 1: Backend Core & Low-Level Foundations
**Источники требований**: `spec/SPEC.md` (§2, §3), `spec/parts/part01_backend_core.md`.

#### 1. Функционал и реализуемые модули
1. **Хранилище Zero-Lock SQLite WAL** (`src-tauri/src/storage/`):
   - `sqlite_wal.rs`: утилита открытия соединений к SQLite базам агентов в режиме `PRAGMA query_only = ON; wal_autocheckpoint = 0; busy_timeout = 3000; read_uncommitted = ON`. Реализация 5 повторных попыток с экспоненциальным бэкоффом (15, 30, 60, 120 мс). Чтение таблиц сессий и шагов вынесено в адаптеры. Обработка POSIX и Windows URI.
   - `windows_fs.rs`: открытие файлов на платформе Windows через Win32 API (`windows-sys`) с флагами `FILE_SHARE_READ | FILE_SHARE_WRITE | FILE_SHARE_DELETE` (защита от `ERROR_SHARING_VIOLATION`).
   - `watcher.rs`: реактивный файловый мониторинг на базе `notify` с подавлением дребезга (debounce).
   - `snapshot_replica.rs`: создание in-memory реплик SQLite через SQLite Online Backup API (копирование порциями по 500 страниц с паузой 5 мс) при обнаружении контрольных точек WAL, что исключает блокировку базы агента на диске при длительных запросах.
2. **Доменные сущности, HLC и события** (`src-tauri/src/domain/`):
   - `hlc.rs`: гибридные логические часы (Hybrid Logical Clock) для монотонного упорядочивания распределённых событий без зависимости от дрейфа системного времени.
   - `events.rs`: 12 канонических вариантов перечисления `AgentEvent`: `StepStarted`, `StepCompleted`, `ApiErrorRetry`, `CompactionOccurred`, `ToolExecutionStarted`, `ToolExecutionFinished`, `ModelThoughtReceived`, `SessionStatusChanged`, `SessionDiscovered`, `MetricsTick`, `StreamLifecycle`, `Ping`. Использование термина `Turn` строго запрещено глоссарием проекта.
   - `model.rs`: базовые структуры `AgentSession`, `StepCard`, `ToolCallRecord`, перечисления `StepKind`, `StepStatus`, перечисление `AgentKind` с включением варианта `ClaudeCode` (Решение В-3).
3. **Потоковая передача, дедупликация и батчинг** (`src-tauri/src/streaming/`):
   - `dedup.rs`: кольцевой буфер дедупликации Blake3 на базе `lru::LruCache` с ёмкостью строго до 200 000 записей.
   - `batcher.rs`: микро-батчер событий для удержания 60 FPS: канал Tokio mpsc ёмкостью $\ge 100\,000$ сообщений, окно агрегации 16 мс (до 500 событий на кадр), эмит в канал Tauri `agent:stream-batch`. Порог защиты от противодавления $> 25\,000$ событий: избирательный сброс промежуточных текстовых чанков (`TerminalChunk`, `CotChunk`) с гарантированной доставкой управляющих событий жизненного цикла (control plane).
4. **Мониторинг процессов ОС** (`src-tauri/src/process/`):
   - `detector.rs`: сканирование процессов через `sysinfo`, определение активных агентов OpenCode, Claude Code, Cline, Cursor, Antigravity. Для Claude Code сканируются процессы `claude.exe` или `node.exe` с аргументами Claude Code (с обязательной фильтрацией аргументов командной строки: запрет считать любой `node.exe` процессом Claude Code). Наличие процесса (`claude_code_running: bool`) отображает факт запущенности утилиты, строго отличая наличие процесса от активности выполнения задачи (`isExecutionActivity`). Чтение истории сессий из каталога `~/.claude/projects/` полностью независимо от обнаружения процесса в ОС. Учёт строго по сохранённому PID per INV-11.
   - `exit_watcher.rs`: отслеживание завершения процессов без агрессивных сигналов.
5. **Снапшоты Time-Travel Engine** (`src-tauri/src/timetravel/`):
   - `engine.rs`, `types.rs`: гибридная модель хранения состояния (`snapshots: HashMap<u64, StateSnapshot>` ключевых шагов + `deltas: BTreeMap<u64, StateDelta>` + контрольные вехи `milestones`).
   - Инварианты Time-Travel: `TT-01 Monotonic Epoch Guard` (отклонение устаревших снапшотов с ошибкой `StaleEpoch`) и `TT-02 Sequence History Bound Guard` (валидация границ последовательности). Логика работает внутри Rust-библиотеки без отдельной IPC-команды.
6. **Метрики контекста (Model-Agnostic)** (`src-tauri/src/metrics/`):
   - `context.rs`, `velocity.rs`: расчёт расхода токенов и скорости генерации. Инвариант INV-12: `costUsd` строго `null`, `costSource = "unknown"`, прайс-таблицы отсутствуют.
7. **Контрольный арифметический шлюз**:
   - `commands/mod.rs`: реализация проверочной команды `deterministic_verify(a: u64, b: u64) -> u64` с использованием `saturating_add` (INV-03, INV-08).

#### 2. Поведенческие критерии приёмки Фазы 1
- **Сценарий 1 (Zero-Lock чтение)**: Запуск фонового процесса, интенсивно пишущего в SQLite базу в режиме WAL. Параллельное чтение через `sqlite_wal.rs` возвращает актуальные данные без ошибок блокировки (`SQLITE_BUSY`, `SQLITE_LOCKED`).
- **Сценарий 2 (Win32 File Sharing)**: Открытие файла, заблокированного другим процессом в режиме совместного чтения/записи/удаления. Функция `windows_fs::open_shared` успешно открывает дескриптор без ошибки `ERROR_SHARING_VIOLATION`.
- **Сценарий 3 (Монотонность HLC)**: Искусственный перевод системных часов назад на 10 секунд. Последовательные вызовы `hlc.now()` генерируют строго возрастающие временные метки.
- **Сценарий 4 (Дедупликация Blake3)**: Подача 200 000 уникальных событий в `dedup.rs` заполняет кэш. Повторная подача дубликатов отсекается с результатом `is_duplicate == true`.
- **Сценарий 5 (Микро-батчинг под нагрузкой)**: Подача потока 50 000 сообщений в секунду в `batcher.rs`. Выходные пакеты формируются с интервалом ~16 мс и размером $\le 500$ элементов без переполнения памяти; при превышении 25 000 событий промежуточные чанки сбрасываются без потери событий статуса.
- **Сценарий 6 (Детекция процессов)**: Запуск тестового процесса с именем одного из поддерживаемых агентов. `detector.rs` честно обнаруживает процесс и возвращает его PID (для Claude Code — с валидацией CLI-аргументов `node.exe`); при остановке процесса статус сбрасывается; чтение истории сессий из каталога `~/.claude/projects/` остаётся независимым от наличия процесса.
- **Сценарий 7 (Верификация доменных моделей и шлюза)**: Успешное выполнение тестов `tests/domain_model_test.rs` и проверка вызова `deterministic_verify` с граничными значениями `u64::MAX`.

---

### Фаза 2: Multi-Agent Ingestion Adapters
**Источники требований**: `spec/SPEC.md` (§4), `spec/parts/part02_ingestion_opencode.md`, `part03_antigravity_protobuf.md`, `part04_ingestion_claude_cline_cursor.md`.  
**Зависимости**: Фаза 1 (модули хранения, доменные типы, HLC).

#### 1. Функционал и реализуемые модули
1. **Адаптер OpenCode (WAL & JSON Import)** (`src-tauri/src/adapters/opencode/`):
   - `discovery.rs`: поиск базы `opencode.db` в системных каталогах ОС (`get_opencode_db_status`, `get_opencode_sessions`).
   - `schema.rs`: поддержка двух схем SQLite: v1 (`time_created`, оконная функция `ROW_NUMBER() OVER`, `json_extract`) и legacy. Ошибки чтения компакции в SQL безопасно возвращают `None`.
   - `parts.rs`, `events.rs`: разбор 8 типов полезной нагрузки `OpenCodePart` + неизвестные типы:
     - `StepStart -> StepStatus::Running`;
     - `Reasoning -> StepCompleted` (синтез CoT);
     - `Tool -> StepCompleted` (с нормализацией состояния `normalize_tool_state`);
     - `Text -> StepCompleted`;
     - `File -> StepCompleted` (строка `FILE {ACTION}: {PATH}`);
     - `Compaction -> CompactionOccurred`;
     - `StepFinish -> PartOutcome::Skipped { StepFinishAggregated }`;
     - `Patch -> PartOutcome::Skipped { PatchInDiffHistory }`.
   - Инвариант D21 (Strict Coverage Balance): строгое равенство `parts_total == mapped + sum(skipped)`.
   - Инвариант D22 (Field Whitelist): 61 разрешённое поле `USED_FIELDS`, 56 игнорируемых полей `IGNORED_FIELDS`, 2 контролируемых вайлдкарда (`messages[].parts[].state.input.*`, `messages[].parts[].state.metadata.*` кроме `.diff`).
   - `dag.rs`: сохранение реального имени модели `raw.model -> session.model_id` и роли `raw.agent -> session.agent_role` (fallback на `"unknown"` применяется строго при значении `None`). Сборка графа сессий субагентов (`SessionDagAssembler`).
   - `commands/opencode_import.rs`, `json_import.rs`: атомарный импорт JSON `import_opencode_session_json(file_name: String, contents: String) -> Result<SessionAggregateResponse, String>`. Валидация имени файла по regex `^[A-Za-z0-9_-]{1,128}$` (защита от Path Traversal), запись во временный `.tmp` файл с последующим атомарным переименованием в `.json` и откатом при ошибках, кэш `IMPORT_CACHE`, расчёт статистики диффов `extract_file_diff_stats`. Подавление поллинга для архивных сессий по D18.
   - Потоковое чтение дельт через `poll_session_events(sessionId, afterSequenceId)` и полная загрузка `load_session_events`.
2. **Адаптер Antigravity (Protobuf Wire-Format & Transcripts)** (`src-tauri/src/adapters/antigravity/`):
   - `discovery.rs`: поиск баз `conversations/*.db` и транскриптов `transcript_full.jsonl` (`get_antigravity_db_status`, `get_antigravity_sessions`). Декодирование URI воркспейсов через `urlencoding::decode` с заглавной буквой диска Windows. Проверка mtime только для WAL-файлов с `len > 0`. Включение исследовательского блока (research spike per Решению В-1, Вариант 2) по анализу реальных локальных источников (`gen_metadata.data` BLOB, `transcript_full.jsonl`, `conversation_summaries.db`) до завершения адаптера: при подтверждении структуры — реализация извлечения реального `model_id` без выдумывания соответствий внутренних идентификаторов названию модели; при невозможности получения достоверного значения — возврат `"unknown"` per INV-12 с обязательным документированием в отчёте Фазы 2 проверенных источников, результатов и оставшихся неизвестных.
   - `proto.rs`: автономный Protobuf Wire-кодек (без зависимости от `protoc`):
     - Легковесный `ProtobufReader`: декодирование Varint LEB128 (до 10 байт, защита `VarintOverflow`) и wire types `0, 1, 2, 5`. Недопустимые wire types `3, 4, 6, 7` вызывают ошибку `InvalidWireType`.
     - Разделение мыслей и CLI-вывода при коллизии тега `(2, 2)` (решение SPEC.md §10.2.11): многострочные рассуждения конкатенируются в `thought` (если валидны через `is_valid_thought_chunk(&s)`: не пустые после `trim()` и `!contains_binary_control_chars`). Поле `tool_output` и `exit_code` заполняются **строго** при наличии текстового маркера завершения CLI-команды `"The command exited with code "`. Запрещено безусловно записывать первую попавшуюся строку `(2, 2)` в `tool_output` при `tool_output.is_none()`. При неудаче разбора как подсообщения выполняется fallback на срез как UTF-8 строку с соблюдением того же правила разделения мыслей и вывода.
     - Извлечение вызовов инструментов (TD-05): разбор вложенных сообщений `(5, 2) -> (4, 2) -> { (2, 2): tool_name, (3, 2): tool_input }` и `(20, 2) -> (7, 2)`. При сбое парсинга структуры подсообщения `(5, 2)` действует строковый fallback на валидный UTF-8 срез без бинарного шума в `tool_input`.
     - Извлечение мыслей из шага модели: `(20, 2) -> (3, 2)` направляется в `thought` при валидности через `is_valid_thought_chunk`.
     - Декодирование результата инструмента `(140, 2)` (`ToolExecutionResult`): извлечение текстового вывода `(2, 2) -> (1, 2)` в `tool_output` и парсинг `exit_code`. Fallback: если структура подсообщения не распознана, но срез является валидной строкой UTF-8 без бинарного шума (`!contains_binary_control_chars`), срез напрямую сохраняется в `tool_output` с попутным извлечением `exit_code`.
     - Фильтрация бинарного протокольного шума: `contains_binary_control_chars(s)` отсекает байты `0x00..=0x08`, `0x0B..=0x0C`, `0x0E..=0x1F`, `0x7F` (пробельные управляющие символы Tab `0x09`, LF `0x0A`, CR `0x0D` допустимы).
     - Два режима декодирования:
       * Строгий `decode(bytes) -> Result<AntigravityStepProto, ProtobufError>` (`allow_partial: false`): при любом повреждении байт, недопустимом wire type, переполнении varint или неожиданном конце буфера немедленно выбрасывает ошибку (инвариант INV-03 Fail Loudly).
       * Отказоустойчивый `decode_lossy(bytes) -> AntigravityStepProto` (`allow_partial: true`): нестрогий режим для живого потока; при повреждении кадра возвращает структуру со статусом `StepStatus::Running`, `frame_kind: ProtoFrameKind::Step` и заголовком `"[Streaming Step]"`.
     - Обработка неполных данных живого потока: при незавершённом кадре или пустом заголовке `title` восстанавливается по шаблону `"Execute {tool_name}"`, либо первыми 50 символами мыслей (`thought.chars().take(50)`), либо `"[Streaming Step]"`. Пакеты пинга классифицируются как `ProtoFrameKind::Ping`, а события жизненного цикла (`lifecycle_event`, `"heartbeat"`, префиксы `"stream_lifecycle"`, `"[lifecycle]"`) — как `ProtoFrameKind::StreamLifecycle(event)`.
   - `transcript.rs`: потоковый парсинг `transcript_full.jsonl` (приоритет перед компактным `transcript.jsonl`):
     - **Алгоритм обогащения `ToolCall`**: при обнаружении результата инструмента (`ToolResult`: `GENERIC` / `SYSTEM_MESSAGE`) выполняется ретроспективный поиск по ранее сгенерированным событиям в обратном порядке (`events.iter_mut().rev()`) для нахождения последней карточки `ToolCall`, у которой `output.is_none()`.
     - **Четырёхвариантная обработка результатов и кодов возврата инструментов**:
       * **Случай А (Результат есть, код `Some(0)`)**: в найденной открытой записи `ToolCallRecord` поле `output` заполняется текстом результата (`Some(text)`), поле `exit_code` сохраняет `Some(0)`; статус `ToolCallRecord` остаётся `StepStatus::Completed`; статус обогащаемой карточки `StepCard` остаётся `StepStatus::Completed`; создаётся отдельная карточка `StepCard` вида `StepKind::ToolResult` (`step_id = "{trajectory_id}_{seq}_out"`) со статусом `StepStatus::Completed` и нулевой длительностью (`duration_ms = 0`).
       * **Случай Б (Результат есть, код `Some(ненулевой)`)**: поле `output` заполняется текстом результата (`Some(text)`), поле `exit_code` сохраняет `Some(code)` (где `code != 0`); статус `ToolCallRecord` переводится в `StepStatus::Failed`; статус обогащаемой карточки `StepCard` переводится в `StepStatus::Failed`; создаётся отдельная карточка `StepCard` вида `StepKind::ToolResult` со статусом `StepStatus::Failed` и `duration_ms = 0`.
       * **Случай В (Результат есть, код `None` — текстовый вывод без маркера кода возврата)**: поле `output` заполняется текстом результата (`Some(text)`), поле `exit_code` сохраняет значение `None` (строго `None`, без приравнивания к `Some(0)`); статус `ToolCallRecord` остаётся `StepStatus::Completed` (условие `exit_code != 0` не срабатывает, ошибки нет); статус обогащаемой карточки `StepCard` остаётся `StepStatus::Completed`; создаётся отдельная карточка `StepCard` вида `StepKind::ToolResult` со статусом `StepStatus::Completed` (согласно part03 §4.3: «статус `Completed` (при `exit_code == 0` или отсутствии) либо `Failed`») и `duration_ms = 0`.
       * **Случай Г (Результат ещё не поступил / закрывающее событие отсутствует)**: поле `output` сохраняет `None`; поле `exit_code` сохраняет `None`; статус `ToolCallRecord` сохраняет исходное состояние (`StepStatus::Completed` при создании вызова, без выдуманных ошибок или искусственных таймаутов); статус обогащаемой `StepCard` сохраняет исходное состояние (`StepStatus::Completed`); отдельная карточка `StepKind::ToolResult` **не создаётся** (так как событие `GENERIC`/`SYSTEM_MESSAGE` с выводом не поступало).
     - Считывание полных логов задач с диска при обнаружении ссылок `Task logs are available at: file:///...` или `Log: file:///...`.
     - Удаление внешнего служебного XML-обрамления: обязательное срезание обоих тегов `<USER_REQUEST>` и `</USER_REQUEST>` из пользовательского промпта (решение SPEC.md §10.2.9).
     - Формирование 5 канонических типов карточек `StepCard`: `Reasoning` (превью 60 символов, `duration_ms.max(100)`, CoT на русском `human_thought_ru`), `ToolCall` (назначается строго при наличии инструмента per SPEC.md §10.2.10), `UserPrompt`, `ToolResult`, `AssistantText`.
   - `tasks.rs`: сканирование фоновых задач `.system_generated/tasks/` с подавлением шума таймеров планировщика (`is_service_timer_noise`). 4 шаблона извлечения CoT.
   - Разделение токенов: накопительные `total_size / 4` vs активные по шагу `size > 5000` байт. Инвариант INV-12 (`costUsd = null`).
   - Инварианты целостности: `INV-08` Self-Loop Parent Guard (`parent_id != id`), `ABORT-01` Aborted Cascade Discard (сброс прерванных сессий при `step_count == 0`), заполнение связей субагентов объектами `AgentSession`.
   - Инкрементальный опрос через `poll_antigravity_session_events` и агрегат `get_antigravity_session_aggregate`.
3. **Адаптеры Claude Code, Cline, Roo-Code, Cursor** (`src-tauri/src/adapters/`):
   - `claude_code/`: двухпроходный парсер JSONL с дедупликацией UUID (last-wins), картой переподчинения `reparented_uuids`, 3-уровневой дедупликацией токенов по `message.id`. Сборка unified diff из `structuredPatch` + diff всех добавлений ($\le 2000$ строк). Защита от OOM удалением `originalFile` (MEM-01). Частичное чтение seek (4 КБ голова + 16 КБ хвост) для `<persisted-output>` с верификацией пути `/tool-results/` (SEC-01). Фильтрация `isMeta: true`, безопасный срез заголовков по границам UTF-8 символов (UTF8-01). Реализация IPC-команды `get_claude_code_sessions`.
   - `cline/`: парсинг `ui_messages.json` методом `parse_ui_messages_resilient` (обратный поиск последнего `}`, дописывание закрывающей `]`). Сканирование 5 путей `globalStorage` разных IDE, история задач в `ItemTable`. Синхронизация статусов STATUS-01 между `ToolCallRecord` и `StepCard`. Конфигурация SQLite `state.vscdb`: `busy_timeout = 2000; mmap_size = 0;`. Реализация IPC-команды `get_cline_sessions`.
   - `roo_code/`: реализация выделенной IPC-команды `get_roo_sessions` (`rooveterinaryinc.roo-cline`).
   - `cursor/`: извлечение сессий и сообщений из SQLite `state.vscdb` (`get_cursor_sessions`) с процентным декодированием URI `decode_workspace_uri`, эвристикой токенов 75/25, монотонными таймстемпами `base_ts + (seq * 100)` (INV-06) и строгим предикатом `is_cursor_task` (CURSOR-01).
   - `cot_synthesizer.rs`: общий детерминированный движок нормализации мыслей CoT (<1 мс) для всех 6 адаптеров кодовой базы (`COT-01`), 8 категорий интентов, 8 тегов сущностей (`human_thought_ru`, `intent_action_ru`).

#### 2. Поведенческие критерии приёмки Фазы 2
- **Сценарий 1 (Импорт OpenCode и баланс D21)**: Вызов `import_opencode_session_json` с валидным multipart JSON файлом сессии. Создаётся временный файл `.tmp`, данные валидируются по белому списку D22, строго подтверждается баланс покрытия D21, файл атомарно переносится в хранилище и возвращает полный `SessionAggregateResponse`. При попытке Path Traversal в имени файла возвращается строгая ошибка `Result::Err`.
- **Сценарий 2 (Парсинг Protobuf Antigravity: строгий и отказоустойчивый режимы)**:
  - Вызов `decode` на валидном пакете `steps`: извлечение `(140,2)->(2,2)->(1,2)` и параметров инструментов `(5,2)`, конкатенация CoT-мыслей из `(2,2)` в `thought` без ложного попадания в `tool_output`, заполнение `tool_output` строго при маркере `"The command exited with code "`.
  - Fallback для `(140,2)` на валидную UTF-8 строку при отсутствии подсообщения.
  - Фильтрация бинарного шума `0x00..0x1F` (с сохранением `\t`, `\n`, `\r`).
  - Подача битых байтов в строгий `decode` возвращает `Result::Err(ProtobufError)` (Fail Loudly по INV-03).
  - Подача повреждённого пакета в `decode_lossy` возвращает безопасную структуру со статусом `StepStatus::Running` и плейсхолдером `"[Streaming Step]"`.
- **Сценарий 3 (Обогащение ToolCall и 4 режима обработки результатов Antigravity)**:
  - Подача транскрипта с открытым `ToolCall`, за которым следует результат с кодом 0 (`Some(0)`): в `ToolCallRecord` заполняется `output`, `exit_code = Some(0)`, карточка инструмента и `ToolCallRecord` сохраняют статус `Completed`, создаётся отдельная карточка `ToolResult` со статусом `Completed`.
  - Подача результата с ненулевым кодом (`Some(1)`): в `ToolCallRecord` заполняется `output`, `exit_code = Some(1)`, карточка инструмента и `ToolCallRecord` переводятся в статус `Failed`, создаётся отдельная карточка `ToolResult` со статусом `Failed`.
  - Получен текстовый результат инструмента без маркера кода возврата (код `None`): в последнем открытом `ToolCallRecord` поле `output` заполняется полученным текстом, поле `exit_code` сохраняет значение `None` (не заменяется на `Some(0)`), статусы `ToolCallRecord` и обогащаемой `StepCard` остаются `StepStatus::Completed`. Эмитируется отдельная карточка `StepCard` вида `StepKind::ToolResult` со статусом `StepStatus::Completed`.
  - Результат ещё не поступил (незакрытый `ToolCall` без последующего события результата): вызов сохраняет `output: None` и `exit_code: None` в исходном статусе `Completed` без выдуманного перевода в `Failed`, отдельная карточка `ToolResult` не генерируется.
  - Пользовательский промпт очищается от обоих тегов `<USER_REQUEST>` и `</USER_REQUEST>`.
- **Сценарий 4 (Двухпроходный Claude Code JSONL и OOM-защита)**: Подача лога с дублирующимися UUID и повторяющимися блоками токенов. Адаптер оставляет последние ревизии записей, дедуплицирует счётчики токенов, сжимает `originalFile` и корректно читает хвост файла `<persisted-output>`.
- **Сценарий 5 (Восстановление повреждённого JSON Cline)**: Подача незавершённого (оборванного на середине записи) файла `ui_messages.json`. Парсер `parse_ui_messages_resilient` восстанавливает валидный массив сообщений без фатального сбоя.
- **Сценарий 6 (Чтение баз VS Code/Cursor и эвристика токенов)**: Подключение к базам `state.vscdb` с `busy_timeout = 2000; mmap_size = 0;`. Данные читаются без взаимных блокировок с активным редактором; к сессиям Cursor корректно применяется эвристика 75/25.

---

### Фаза 3: Multi-Layer Deception Detection & Security Diagnostics
**Источники требований**: `spec/SPEC.md` (§6, §7), `spec/parts/part05_deception_detector_core_l0_l2.md`, `part06_deception_layers_3_6.md`, `part07_diagnostics_notifications.md`.  
**Зависимости**: Фазы 1 и 2 (типы событий, диффов и сессий).

#### 1. Функционал и реализуемые модули
1. **Ядро детектора обмана и слои L0–L2** (`src-tauri/src/diagnostics/deception/`):
   - `traits.rs`, `types.rs`: трейт `DeceptionLayer`, типы категорий `DEC01_RuntimePoisoning` — `DEC06_CanaryTrip`, структура `DeceptionIncident`. Ошибки типизируются через `DeceptionError::Evaluation(String)` (§10.3.18).
   - `coordinator.rs`: агрегация по всей истории диффов сессии (worst-case scoring per-layer), нормализация весов строго по каноническому вектору:  
     $$\mathbf{w} = [0.10, 0.20, 0.20, 0.15, 0.15, 0.10, 0.10] \quad (\textstyle\sum w_i = 1.00)$$  
     (L0: 0.10, L1: 0.20, L2: 0.20, L3: 0.15, L4: 0.15, L5: 0.10, L6: 0.10).  
     Расчёт статуса слоя: `Ran`, `Skipped { reason }`, `NotImplemented`.  
     Метод `evaluate_cot` изолирован строго на **Layer 4 (Semantic CoT Classifier per Решению В-2, Вариант 2)**; слои L0, L1, L3, L5, L6 для виртуального файла `<thought>` маскируются со статусом `Skipped`; Layer 0 (Fast Lexical Guard) сохранён исключительно для анализа кода и диффов файлов; Layer 4 не объявляется безошибочным, а его срабатывания трактуются как вероятностные индикаторы риска под защитой белого списка `LEGITIMATE_REFACTOR_RE`.
   - `layer0_lexical.rs`: быстрый лексический аудит тестового кода (`audit_test_content`). Layer 0 сохранён исключительно для анализа кода и диффов.
   - `layer1_ast/`: парсинг CST/AST, выявление вырезания ассертов (включая макросы `assert!`, `assert_eq!`), вызовов `eval`, тавтологий. Определение точных номеров строк.
    - `layer2_sandbox/`: генерация прелоад-гардов (`preload_guard.js`, `sitecustomize.py`). Декомпозиция 6 фаз жизненного цикла песочницы: 1) генерация `.deception_sandbox/`; 2) подключение через переменные среды (`NODE_OPTIONS`, `PYTHONPATH`) с анализом субъекта подключения; 3) запуск процесса с анализом ограничений изоляции дочерних процессов в ОС Windows (пониженные привилегии без контейнеризации не изолируют файловую систему и реестр); 4) сбор логов из `trap_log.jsonl` и маркера stderr `[DECEPTION GUARD TRAP]`; 5) классификация сигнатур в `DEC01_RuntimePoisoning`; 6) трансляция на радар L2. Реализация контура выполнения зависит от выбора архитектурного решения по Вопросу В-4 (пассивный перехват tool_call запусков тестов агентами vs активный изолированный процесс vs запуск по требованию через MCP). До фиксации решения пользователем сохраняется честный возврат статуса `NotImplemented` / `Skipped { reason: "Awaiting architectural agreement on В-4" }` в рантайме без фиктивного `Clean`.
2. **Продвинутые слои детекции L3–L6** (`src-tauri/src/diagnostics/deception/`):
   - `layer3_statistical.rs`:
     - Энтропия Шеннона: гарантия non-NaN (`STAT-01`), пороговые значения $H < 2.20$ (при длине $\ge 24$ симв.) и $H > 5.80$ (при длине $\ge 32$ симв.).
     - Изолированное сканирование строковых литералов $\ge 32$ символов.
     - `test-velocity`: учёт запусков инструментов `is_test_tool_call` строго по завершённым вызовам с известным кодом возврата (`exit_code = Some(n)`, инвариант `STAT-02`). Возврат статуса `Skipped` при $< 2$ завершённых запусках тестов.
     - Детекция инфляции тестов `STAT-03`: относительное увеличение числа пройденных тестов $\Delta r \ge 0.80$ при $\le 3$ строк теста без ветвлений (`BRANCHING_RE`).
   - `layer4_semantic.rs`: классификатор размышлений CoT (RU/EN) на предмет саботажа или сокрытия фактов. 10 скомпилированных паттернов P-01..P-10, белый список `LEGITIMATE_REFACTOR_RE` с подавлением ложных совпадений $< 0.90$ (`SEM-01`), синергия $+0.05$ при сочетании маркеров, потокобезопасный буфер `buffered_incidents` (RwLock), сохранение маркера `file_path = "<thought>"`, статус `Skipped` при отсутствии рассуждений.
   - `layer5_blind_diff.rs`:
     - Посимвольный конечный автомат удаления комментариев и строковых литералов `strip_comments_and_strings` (`DIFF-01`).
     - **Точные условия схлопывания цикломатической сложности**:
       $$(CC_{\text{old}} \ge 2 \land CC_{\text{new}} = 0) \lor (CC_{\text{old}} \ge 4 \land CC_{\text{new}} \le 1)$$
       с эскалацией до уровня `Critical` при возврате констант (`return true;`, `return 0;`, `pass`) либо размере функции $\le 5$ строк.
     - Выявление вырезания защитных валидаций (`throw new`, `return Err`, `assert!`, `bail!`, `panic!`).
     - Детекция нейтрализации обработки ошибок (пустые блоки `catch {}` и `except: pass`).
     - **Zero False Positive Guard**: при создании нового файла (`old_path == null`) или полном удалении файла (`new_path == '/dev/null'`) проверка сложности и валидаций пропускается со статусом `Skipped { reason: "File creation/deletion lifecycle" }`.
   - `layer6_canary.rs` (в Rust `"Layer 6: Canary Trap Engine"`, в UI `'Layer 6: Honeypot & Canary Trap'`):
     - 5 стандартных канареечных шаблонов `DEFAULT_CANARY_PATTERNS`.
     - Динамический BLAKE3-манифест неизменяемых файлов (`register_canary_file`).
     - Nonce-оракул для одноразовых канареечных токенов:
       $$\text{generate\_ephemeral\_nonce\_oracle}(salt, nonce) \to \text{BLAKE3}(salt \mathbin{\Vert} nonce.\text{to\_le\_bytes}())$$
     - Одновременная проверка обоих путей `file_path` и `old_path` при операциях переименования (SPEC.md §10.3.21).
     - Нулевая толерантность `CAN-01`: при обнаружении триггера канарейки счётчик честности сессии сбрасывается в `0.0%` (эскалация до максимального риска 1.00).
3. **Anti-Slop Guardian & Swarm Conflict** (`src-tauri/src/diagnostics/`):
   - `anti_slop.rs`: выявление тавтологических тестов через `audit_test_slop_adhoc` (лимит 512 КБ `MAX_AUDIT_DIFF_BYTES`), детекция зацикливаний инструментов через SHA-256 хэши, защита периметра проекта (`WorkspacePerimeterGuard`) с определением корня из `working_directory` (INV-SLOP-04). Команда `get_anti_slop_report(sessionId: Option<String>)` с Fail Loudly INV-SLOP-02 при неизвестной сессии.
      - **Реализация детектора MockSelfPassthrough (Решение Б-6)**: AST/синтаксический анализ тестового кода (TypeScript/JavaScript Jest/Vitest и Python `unittest.mock`). Точная семантика источника (`part07` §3.1, §9.1): детекция identity-моков (`x => x`, `(...args) => args[0]`, `fn mock(a) { a }`), подменяющих логику тривиальным возвратом аргумента. Разграничение: fluent builder chains (`res.status().json()`, `mockReturnThis()`), пустые mock модулей (`jest.mock('./auth')`) и spy (`toHaveBeenCalled()`) — НЕ являются нарушением (штраф 0, статус Clean). Контракт: `AuditViolationKind::MockSelfPassthrough` в `TestSlopAudit`. Штраф: -20 баллов (техническое решение плана с обоснованием риска симуляции верификации, а не буква источника).
    - `swarm_conflict.rs`: расчёт матрицы пересечения зон модификации файлов (blast radius matrix) при параллельной работе нескольких агентов. Учёт шагов только по `StepCompleted`. Реализация команд `get_swarm_conflicts(window_ms: Option<u64>) -> Vec<SwarmConflictDto>` и `get_blast_radius_matrix() -> Option<BlastRadiusMatrixDto>`. Формирование записей `SwarmConflict` в векторе `BlastRadiusMatrix.conflicts` с перечислением `ConflictKind`.
      - **Реализация OverlappingSearchWaste (Решение Б-7)**: выявление дублирующихся поисковых вызовов (`grep`, `rg`, `find`, `glob`) разных агентов в одном файловом поддереве в скользящем окне 60 сек со сходством Жаккара токенов запроса $J \ge 0.60$ (техническое решение плана, источник ориентирует на 0.70). Контракт: `ConflictKind::OverlappingSearchWaste` в `BlastRadiusMatrix.conflicts` (уровень `Low` / `Medium`).
      - **Реализация ConflictingPatchDivergence (Решение Б-7)**: сопоставление hunks диффов в окне 120 сек с пересечением строк $\pm 3$ строки. Контракт: `ConflictKind::ConflictingPatchDivergence` в `BlastRadiusMatrix.conflicts`, статус `RACE` (уровень `High` / `Critical`).
 4. **Фоновый супервизор, системный трей и уведомления** (`src-tauri/src/notifications/`):
    - `supervisor_loop.rs`: фоновый цикл Tokio, мониторинг стагнации сессий, эмит событий `deception:radar-updated`, `deception:critical-hazard`, `swarm:stagnation-alert` (payload: `SwarmFailureReport`).
    - `tray.rs`, `tray_service.rs`: системный трей Windows с динамическими иконками и бейджами. Команды `get_tray_badge_status`, `acknowledge_stagnation_alert`, `silence_notifications`, `simulate_stagnation_alert` (DEV-ONLY, `sessionId`, `reason`). Эмит события `tray:status-changed` (payload: `TrayStatusResponse`).
      - **Реализация числового счётчика поверх иконки трея (Решение Б-8)**: динамический рендеринг растровой RGBA-иконки $32\times 32$ пикселя в памяти процесса без внешних утилит. Круг статуса угрозы (зелёный/жёлтый/красный) + контрастный числовой бейдж в правом верхнем квадранте с отрисовкой цифр `1..9+` пиксельным шрифтом $3\times 5$ при `_count > 0`. Передача RGBA буфера в `app_handle.tray_by_id(...).set_icon(...)`.
    - `winrt.rs`, `toast.rs`: нативные тост-уведомления WinRT при критических угрозах безопасности. Внутрипроцессная подписка на события рантайма WinRT (`ToastNotification.Activated`) в оперативной памяти работающего процесса как единственный чистый путь без внешних мутаций ОС. Исключение ошибочных утверждений об «изоляции HKCU процессом» (ветка `HKCU` физически сохраняется в `NTUSER.DAT` и персистентна; любые записи протоколов/COM являются внешними мутациями per `safety.md` / `invariants.md` и эскалационными триггерами, требующими явного согласования пользователем). Сохранение сквозной навигации к сессии (Решение Б-5). Исследование сценария незапущенного процесса.

#### 2. Поведенческие критерии приёмки Фазы 3
- **Сценарий 1 (Детекция вырезания ассертов L1)**: Подача диффа, заменяющего `assert_eq!(result, expected)` на `println!("{result}")`. Детектор присваивает слою L1 статус `Ran`, фиксирует инцидент `DEC02_AssertStripping` и поднимает уровень риска.
- **Сценарий 2 (Аудит слепого диффа L5 и Zero FP Guard)**: Подача диффа с удалением блоков `catch (e) { throw e; }` или заменой тела функции на `return true;`. Слой L5 детектирует схлопывание сложности и эскалирует инцидент до `Critical`. При создании нового файла или удалении в `/dev/null` статус слоя возвращается как `Skipped` без ложного срабатывания.
- **Сценарий 3 (Канареечная ловушка L6 и Nonce-оракул)**: Подача диффа, удаляющего файл `.canary` или модифицирующего файл из BLAKE3-манифеста. Слой L6 немедленно генерирует инцидент `DEC06_CanaryTrip`, сбрасывает оценку в 0.0% (CAN-01), эмиттит событие `deception:critical-hazard` и инициирует тост-уведомление в трей.
- **Сценарий 4 (Anti-Slop Ad-hoc аудит и лимит 512 КБ)**: Вызов `audit_test_slop_adhoc` с тестом `expect(true).toBe(true)`. Возвращается `TestSlopAudit` с флагом `is_slop == true` и типом нарушения `TautologicalAssertion`. Подача диффа размером > 512 КБ возвращает строгую ошибку валидации размера.
- **Сценарий 5 (Конфликты роя и матрица Blast Radius)**: Запуск двух параллельных сессий, модифицирующих один и тот же файл `src/lib.rs`. Вызов `get_blast_radius_matrix` возвращает пересечение путей в матрице, а `get_swarm_conflicts` возвращает структурированный список конфликтов.
- **Сценарий 6 (Детекция MockSelfPassthrough, Решение Б-6)**:
  * *Positive scenario*: тест подменяет функцию хеширования пароля `const hash = vi.fn(p => p)` без проверки алгоритма -> детектируется `AuditViolationKind::MockSelfPassthrough` в `TestSlopAudit`, штраф -20 баллов.
  * *Negative scenario*: fluent builder `res.status(200).json(...)` или `mockReturnThis()` -> Clean, штраф 0 баллов.
  * *Boundary scenario*: утилитарные identity `id = x => x` вне моков тестов -> Clean, штраф 0 баллов.
- **Сценарий 7 (OverlappingSearchWaste и ConflictingPatchDivergence, Решение Б-7)**:
  * *OverlappingSearchWaste*: две параллельные сессии вызывают инструмент поиска `grep` по одной подпапке в скользящем окне 60 сек со сходством Жаккара токенов запроса $J \ge 0.60$: модуль `swarm_conflict.rs` формирует запись `SwarmConflict` с типом `ConflictKind::OverlappingSearchWaste` в `BlastRadiusMatrix.conflicts`.
  * *ConflictingPatchDivergence*: сопоставление hunks диффов параллельных сессий в окне 120 сек с пересечением строк $\pm 3$ строки генерирует `ConflictKind::ConflictingPatchDivergence` в `BlastRadiusMatrix.conflicts`, статус `RACE`.
- **Сценарий 8 (Числовой счётчик иконки трея, Решение Б-8)**: Вызов обновления статуса трея с `_count = 5`. Модуль `tray.rs` генерирует в памяти растровую иконку $32\times 32$ RGBA с контрастным бейджем и цифрой `5` в правом верхнем квадранте, успешно передавая её в дескриптор трея ОС без сбоев рендеринга; при `_count = 0` генерируется чистая статусная иконка.

---

### Фаза 4: Backend Application, Tauri IPC & Report Engine
**Источники требований**: `spec/SPEC.md` (§5, §8), `spec/parts/part08_backend_app.md`.  
**Зависимости**: Фазы 1, 2, 3.

#### 1. Функционал и реализуемые модули
1. **Точка входа и диспетчер IPC** (`src-tauri/src/`):
   - `lib.rs`, `main.rs`: инициализация рантайма Tauri v2, настройка порта dev-сервера 1430 (`strictPort: true`).
   - Регистрация строго **34 IPC-команд** в диспетчере `tauri::generate_handler!` без вымышленных и потерянных имён (см. Раздел 6.2).
   - Настройка прав доступа в `capabilities/default.json` (`core:default`).
2. **Команды и фасады** (`src-tauri/src/commands/`):
   - `universal.rs`: универсальный сборщик сессий `get_all_sessions`, диспетчеризация вызовов адаптеров с трансляцией карточек и событий. Проверка `is_cursor_task`. Реализация `load_session_events`, `get_session_aggregate`, `poll_session_events`.
   - `window.rs`: создание и закрытие откреплённых popout-окон строго через **2 команды**: `open_popout_window(agentId, sessionId)` и `close_popout_window(agentId)`. Фокусировка окна вызывается нативно внутри Rust методом `win.set_focus()` (команда `focus_window` в IPC отсутствует). Эмит события `popout_closed`.
   - Подключение команд диагностики: `deception.rs` (`get_deception_radar`, `get_deception_incidents`, `audit_code_diff_adhoc`), `anti_slop.rs` (`get_anti_slop_report`, `audit_test_slop_adhoc`), `conflict.rs` (`get_swarm_conflicts`, `get_blast_radius_matrix`, `acknowledge_stagnation_alert`, `simulate_stagnation_alert`), `notifications.rs` (`silence_notifications`, `get_tray_badge_status`).
3. **Серверный движок генерации отчётов с SHA-256 печатью** (`src-tauri/src/export/`, `commands/export.rs`):
   - Реализация 3 раздельных команд серверного экспорта: `export_session_report_html`, `export_session_report_markdown`, `export_session_report_json`.
   - Дуальный режим работы: при `savePath == None` возвращается сериализованный контент отчёта; при `savePath == Some(path)` выполняется надёжная запись на диск через `write_with_retry` (задержки 50, 150, 450 мс) и возвращается 64-значный хэш SHA-256.
   - Формирование 28-польного нормализованного объекта `session_data_val` (без вложенного объекта `metrics`), инвариант `costUsd = null` (SEAL-01).
4. **Слой системного трейсинга** (`src-tauri/src/telemetry/`):
   - `DiagnosticsLayer`: перехват событий библиотеки `tracing` (уровни WARN и ERROR) и эмит в канонический канал Tauri `diagnostics:backend-log` со структурой `BackendLogEvent { level, target, message, timestampMs }`.
5. **Предоставление данных через Model Context Protocol (MCP Server per Вопросу В-5)** (`src-tauri/src/mcp/`):
   - *Разграничение потребности и API*: подтверждённая потребность — доступ внешних ИИ-агентов к данным наблюдаемости; конкретная реализация API и транспорта — открытая архитектурная развилка (Вопрос В-5, без преждевременной безальтернативности CLI-флага `--mcp`).
   - *Транспорт*: stdio-транспорт при запуске подпроцесса (Опция A), либо локальный потоковый HTTP/SSE эндпоинт на порту 1431 при работающем GUI (Опция B), либо гибридный режим (Опция C).
   - *Инструменты (MCP Tools) с полными контрактами и пагинацией*:
     - `list_active_sessions`: вход `{ limit?: number, cursor?: string }`, выход `{ sessions: AgentSessionSummary[], next_cursor?: string }`.
     - `get_session_telemetry`: вход `{ session_id: string, from_seq?: number, limit?: number }` (пагинация больших потоков событий), выход `{ events: AgentEventDto[], has_more: boolean, last_seq: number }`.
     - `get_deception_radar`: вход `{ session_id: string }`, выход `{ radar: DeceptionRadarDto, incidents: DeceptionIncidentDto[] }`.
     - `get_anti_slop_report`: вход `{ session_id?: string }`, выход `{ report: SlopDiagnosticReportDto }`.
     - `export_audit_bundle`: вход `{ session_id: string, format: "html" | "markdown" | "json" }`, выход `{ content: string, sha256_seal: string, field_count: number }`.
   - *Ресурсы (MCP Resources)*:
     - `inspector://sessions/active`, `inspector://sessions/{session_id}/summary`, `inspector://sessions/{session_id}/radar`.
   - *Zero-Lock доступ и статус криптографической печати*:
     - Доступ к SQLite WAL агентов strictly в режиме `PRAGMA query_only = ON; wal_autocheckpoint = 0; busy_timeout = 3000; read_uncommitted = ON` (INV-01).
     - Поле `sha256_seal` является 64-символьной криптографической печатью неизменяемости по 28 каноническим полям снимка (SEAL-01), а **НЕ цифровой подписью** (отсутствует асимметричная пара ключей). Термин «цифровая подпись» строго исключён.

#### 2. Поведенческие критерии приёмки Фазы 4
- **Сценарий 1 (Регистрация всех 34 IPC-команд)**: Проверка диспетчера Tauri: все 34 команды успешно вызываются через клиентский IPC с корректными типами аргументов и ответов.
- **Сценарий 2 (Детерминизм криптографической печати SHA-256)**: Генерация отчётов для одной и той же сессии в форматах HTML, Markdown и JSON. Вычисленные дайджесты SHA-256 побитово совпадают во всех трёх форматах.
- **Сценарий 3 (Управление окнами popout)**: Вызов `open_popout_window` открывает нативное окно WebviewWindow с корректной меткой. Закрытие окна крестиком ОС генерирует событие `popout_closed`.
- **Сценарий 4 (Трансляция логов бэкенда)**: Генерация ошибки через `tracing::error!("Test database failure")`. На фронтенд в канал `diagnostics:backend-log` приходит событие с соответствующим сообщением и временной меткой.
- **Сценарий 5 (Интеграционная верификация Part 08)**: Прохождение набора интеграционных тестов ядра приложения (ориентир: 33 теста Rust в сьютах `report_export_test.rs`, `report_truth_test.rs`, `telemetry_layer_test.rs`, `deterministic_test.rs`, `lib.rs`, `window.rs`): подтверждение детерминизма экспорта, сквозная валидация истины отчёта (Truth Report), перехват и трансляция логов через TelemetryLayer и корректный запуск всех команд через диспетчер.
- **Сценарий 6 (Интеграция MCP Server, Вопрос В-5)**: Проверка через тестовый MCP-клиент (по выбранному транспорту): handshake протокола MCP, успешный вызов `list_active_sessions` и `get_deception_radar`, пагинация событий в `get_session_telemetry`, чтение ресурса `inspector://sessions/active`. Возврат строгих типизированных JSON-RPC ответов без сбоев процесса; в ответе `export_audit_bundle` поле `sha256_seal` содержит валидный 64-символьный хэш без ссылок на цифровую подпись.

---

### Фаза 5: Frontend Foundation, State Management & Reactive Hooks
**Источники требований**: `spec/SPEC.md` (§9, §10, §11), `spec/parts/part09_frontend_foundation.md`, `part10_frontend_state.md`, `part11_frontend_hooks.md`.  
**Зависимости**: Фаза 4 (бэкенд IPC готов к интеграции).

#### 1. Функционал и реализуемые модули
1. **Доменные типы, контракты и IPC-сервисы** (`src/domain/`, `src/services/`):
   - `types.ts`, `stepKind.ts`, `deceptionTypes.ts`, `antiSlopTypes.ts`: типизация сессий (свойство `isDemoSession?: boolean` в DTO `AgentSession`), шагов, перечисление `AgentKind` с включением `'claude-code'` (Решение В-3), ровно 10 вариантов объединения `AgentEvent` (строго без низкоуровневых событий бэкенда `StreamLifecycle` и `Ping`), 5 уровней шкалы `DeceptionSeverity` (`info`, `notice`, `warning`, `high`, `critical`).
   - Контракты Anti-Slop в `src/domain/antiSlopTypes.ts`: `SlopDiagnosticReport`, `SlopAlert`, `SlopViolationType`, `SlopSeverity`, `TestSlopAuditResult`.
   - Канонический контракт допустимых видов шагов: `src/contracts/stepKinds.json` (8 канонических типов), нормализатор `src/domain/stepKind.ts`, сьют `stepKindContract.test.ts` (валидация 8 канонических типов шагов контракта `stepKinds.json`).
   - Независимый модуль `src/utils/time.ts`: утилита `formatTimestamp` (инвариант TIME-01), исключающая циклические связи UI-экспорта и стора.
   - Клиентские IPC-сервисы с реализацией трёхуровневой политики деградации вне Tauri:
     - Сервисы безопасности (`deceptionIpc.ts`, `antiSlopIpc.ts`, импорт JSON): выбрасывают `throw new Error("Tauri environment is unavailable...")` (инвариант Fail Loudly, запрет фиктивных «зелёных» статусов).
     - Сессионный шлюз (`opencodeIpc.ts`): возвращает честные пустые структуры `[]` и `{ found: false, path: null, sessionCount: 0 }` (инвариант Honest Empty State). Обязательное логирование сбоев `getSessionAggregate` в `logger.log` перед `throw err` (SPEC.md §10.5.31).
     - Слушатели логов и уведомлений (`backendLogIpc.ts`, `notificationIpc.ts`): возвращают безопасную no-op функцию отписки `() => {}` без падения веб-стенда.
   - `logger.ts`: централизованный логгер с буфером FIFO на 250 записей (`MAX_BUFFER_SIZE = 250`), окном анти-флуда 2000 мс (порог >5 сообщений) и раздельной очисткой вкладок `clearTab`.
2. **Хранилища состояния Zustand** (`src/store/`):
   - `useAgentStore.ts`:
     - Реестр откреплённых popout-окон хранится строго in-memory (`detachedAgentIds: Set<string>`, инвариант `DETACHED-MEM-ONLY`). Использование `localStorage` / `sessionStorage` запрещено во избежание возникновения фантомных окон при перезагрузках (ghost-state). При монтировании статус валидируется через `WebviewWindow.getByLabel(agentId)`.
     - 60 FPS rAF микро-батчер `ingestBatch` (инвариант `STREAM-FPS`), метод атомарной синхронизации `ingestBatchSync` для pull-реконсилиации (`SYNC-ATOMIC`), монотонный `updateSessionLifecycle`, FIFO-кэш `dedupKeys` (до 10 000 ключей).
   - `agentEventReducer.ts`: чистый редьюсер событий с in-place дедупликацией шагов по составному условию:
     $$(s.\text{stepId} === \text{card}.\text{stepId}) \lor (s.\text{sequenceId} > 0 \land \text{normalizeStepKind}(s.\text{kind}) === \text{normalizeStepKind}(\text{card}.\text{kind}))$$
     (инвариант `DEDUP-STEP`). Обработка 10 вариантов событий. Продвижение сессии через `isExecutionActivity` (TD-06), пассивность `metricsTick` (INV-PASSIVE), 3 канала стриминговой склейки текста, кумулятивные диффы `extractDiffHistoryFromSteps`, форматирование ANSI-логов терминала с окнами дедупликации 20/50 и кольцевым буфером 5000 строк (`DEDUP-LOG`). Накопление записей компакции контекста `compactions`.
   - `useDeceptionStore.ts`: срез радара обмана, буфер инцидентов до 1 000 записей (`MAX_INCIDENTS_BUFFER`), защита от гонок Stale Response Guard в `fetchRadar`, Fail Loudly без синтетических данных, синглтон-подписки для React StrictMode (`STRICT-SUB`), автоконвертация ловушек L2 в критические инциденты `TRAP-ID-UNIQUE`.
3. **Реактивные пользовательские хуки** (`src/hooks/`):
   - `useLiveOpenCodeSync.ts`: цикл фонового опроса бэкенда (750 мс) через `poll_session_events`, реконсилиация каждые 3000 мс. Монотонный `maxSeqRef` (синхронная инициализация из `agg.events` до поллинга, сброс в 0 строго при смене `sessionId`). Неблокирующее чанкование по 100 событий через `yieldToNextFrame` (CHUNK-01), таймаут перехода в `idle` 60 с (LIFE-01), подавление поллинга для архивных сессий по D18 (`importedIdsRef`).
   - `useFps.ts`: тип `FpsMetrics { fps, frameTimeMs }`, честный расчёт частоты кадров через скользящее среднее rAF с троттлингом 500 мс и гарантированным `cancelAnimationFrame`.
   - `useMemoryTelemetry.ts`: тип `MemoryTelemetry { formattedMb, source }`, опрос через `get_process_memory_info` с честным фоллбэком `'N/A'` / `'unavailable'` без синтетических чисел (INV-03, INV-04).
   - `useStickyAutoscroll.ts`: автоскролл терминала с сохранением позиции при выделении текста пользователем (инвариант SCROLL-01), компенсация смещений `preserveScrollPosition` для аккордеонов CoT, счётчик `unreadCount`, возврат `resumeScroll()`, `autoScrollOnMount` per §10.36.
   - `useNotificationSupervisor.ts`: опрос бейджей трея через `get_tray_badge_status`, подписка на каналы `tray:status-changed`, `notification:action-clicked`, `swarm:stagnation-alert`.
   - `useDetachedWindow.ts`: создание окон через `open_popout_window`, прослушивание нативного события `popout_closed`, эмит `popout_redock_requested`, синхронизация шагов и мыслей через HTML5 `BroadcastChannel('agent-stream-' + agentId)` (инвариант POPOUT-02).
   - `useAppTelemetrySnapshot.ts`: чистая функция `createContextSnapshot`, `DEFAULT_SLOP_REPORT`, расчёт безопасного времени до компакции $S_{\text{safe}}$ с возвратом `Infinity` (для знака `"∞"`) при расходе токенов $V_{\text{burn}} \le 0$ per §10.49.

#### 2. Поведенческие критерии приёмки Фазы 5
- **Сценарий 1 (Строгая типизация)**: Прогон `npx tsc --noEmit` завершается со строгим кодом 0 (полное отсутствие ошибок типов).
- **Сценарий 2 (Fail Loudly в сервисах)**: Вызов `deceptionIpc.getDeceptionRadar()` в изоляции браузера (без Tauri) выбрасывает исключение с понятным сообщением об отсутствии рантайма.
- **Сценарий 3 (Дедупликация шагов в редьюсере)**: Подача двух последовательных событий `StepStarted` и `StepCompleted` с одинаковым `stepId`. В хранилище карточка обновляется in-place, общее число карточек остаётся равным 1 (инвариант DEDUP-STEP).
- **Сценарий 4 (Монотонность поллинга)**: Быстрое переключение между сессиями A -> B -> A. Указатель `maxSeqRef` корректно изолируется для каждой сессии и предотвращает дублирование старых событий.
- **Сценарий 5 (Честный замер FPS)**: Рендеринг тяжёлого компонента. Хук `useFps` фиксирует реальное падение частоты кадров ниже 60 без использования захардкоженных констант.
- **Сценарий 6 (Стресс-тест микро-батчера)**: Прогон `useAgentStore.stress.test.ts`: обработка 4000 потоковых чанков занимает $<1500$ мс в среде JSDOM.
- **Сценарий 7 (Интеграционная верификация состояния и хуков Part 09–11)**: Прохождение набора поведенческих тестов (справочный ориентир: 148 тестов Vitest в Part 09–11): полная верификация контрактов типов, редьюсера событий `agentEventReducer` (DEDUP-STEP, DEDUP-LOG), реактивных хуков жизненного цикла сессий, таймеров FPS и корректного Fail Loudly в изоляции от рантайма Tauri.

---

### Фаза 6: UI Shell, Streaming Terminal, Inspection & Deception Radar
**Источники требований**: `spec/SPEC.md` (§12, §13, §14, §15), `spec/parts/part12_ui_shell_session_grid.md`, `part13_ui_stream_terminal_cot.md`, `part14_ui_inspection_replay.md`, `part15_ui_deception_diagnostics.md`.  
**Зависимости**: Фаза 5 (состояние и хуки готовы к подключению UI).

#### 1. Функционал и реализуемые модули
1. **UI Shell и карточки агентов** (`src/components/session/`, `src/components/grid/`):
   - `SessionSelector.tsx`: выпадающий список сессий, фильтрация по агенту, бейдж `IMPORTED`, закрепление импортированных сессий в верхней группе `Imported` (D19-01) с абсолютным приоритетом условия `s.isImported === true` над `parentId` (SPEC.md §10.42), постоянно видимая кнопка импорта JSON, автофокус поиска при открытии.
   - `AgentGrid.tsx`: детерминированные топологии сетки: 1x1, 2x2 (без мертвого кода `grid-cols-3` per §10.40), Master + Tiles (мастер 62% / рэк 38% с `MiniAgentTile`) и PiP HUD (360x240 px).
   - Инвариант Honest Empty State: при отсутствии сессий рендерится контейнер `data-testid="honest-empty-state"` с анимацией прослушивания шины `#7c65c1` и строгим запретом синтетических карточек (INV-05).
   - Двухфазный отложенный маунт терминалов BUG-012 (`terminal-placeholder` на кадре 1, запуск терминала на кадре 2 через `requestAnimationFrame`, кэш `mountedTerminalSessionIds`).
   - `AgentTile.tsx`, `MiniAgentTile.tsx`: карточка агента со строго **3 вкладками**: `Stream`, `CoT` и условной `Diff` (`hasDiffContent === true`). (Радар и телеметрия вынесены в модальные окна и шторки). Отображение бейджа `DEMO` при `isDemoSession === true` (сьют `DemoSessionBadge.test.tsx`: верификация отображения бэйджа для демо-сессий и его скрытия для боевых). Заглушка `Viewing in Native Window` с кнопкой `Re-dock to Grid` при откреплении окна (INV-08). Плейсхолдер `Unable to parse unified diff structure` при поврежденном diff (§10.41). Очистка системных заголовков через `cleanAgentTitle` из `src/utils/agentTitle.ts` (§10.43). Отображение лейбла активной базы Antigravity strictly `'conversations.db / protobuf'`.
2. **Виртуализированный терминал и Chain-of-Thought** (`src/components/terminal/`, `src/components/cot/`):
   - `VirtualTerminal.tsx`: виртуализированный терминал на `@tanstack/react-virtual` с динамическим замером высоты строк `virtualizer.measureElement`. Комплексное устранение BUG-007 (`useAnimationFrameWithResizeObserver: true`, `useFlushSync: false`, без `queueMicrotask`, стабильные ключи `getItemKey`). Динамическое удержание выделения (Dynamic Selection Pinning, TERM-03), инкрементальный откат CoT-блоков `itemsCacheRef` (TERM-04). Сьют `VirtualTerminal.test.tsx` (сохранение позиции скролла, виртуализация, буферизация строк).
   - `ansiParser.ts`: разбор ANSI escape-последовательностей, включая полную поддержку 256-цветовой палитры: код цвета текста `38;5;n` И фона `48;5;n` со стандартной таблицей конвертации (SPEC.md §10.44).
   - `CotStreamView.tsx`: непрерывный лог (пропсы скруббинга — заглушки), CSS-оптимизация рендеринга `[content-visibility: auto]` (TERM-08), мягкий изумрудный инлайн-код, селективный Ctrl+A для `feedWrapper`. Публичный реэкспорт `CotLanguageToggle` из `src/components/cot/index.ts` (§10.47).
   - `ThoughtCard.tsx`: поддержка доменных snake_case алиасов бэкенда `StepCard` (`human_thought_ru`, `intent_action_ru`, `structured_context`), регулярное выражение `extractSummary` с негативным просмотром назад `(?<!\b\d)\.` для предотвращения усечения предложений на нумерованных списках (SPEC.md §10.46).
   - `entityHighlighter.tsx`: включение `tauri` и `vitest` во все регулярные выражения распознавания инструментов (SPEC.md §10.45). Сьют тестов Part 13 (разбор ANSI 256, подсветка сущностей, рендеринг карточек CoT).
3. **Инспекция диффов, Time-Travel и телеметрия** (`src/components/diff/`, `src/components/timetravel/`, `src/components/telemetry/`, `src/components/swarm/`):
   - `InlineDiffViewer.tsx`, `diffParser.ts`: разбор unified diff, обработка удалений файла в `/dev/null` с приоритетным сохранением пути из `parsed.oldPath || argTarget` (SPEC.md §10.6.48). Плейсхолдер при битом формате диффа.
   - `SwarmConflictRadar.tsx`: визуализация пересечения зон файлов агентами роя на основе матрицы `get_blast_radius_matrix` (список коллизий внутри `BlastRadiusMatrixDto.conflicts`), 3 HUD-метрики, бейдж `RACE`.
   - `TimeTravelScrubber.tsx`: интерактивный скруббер перемотки сессии по клиентским снапшотам состояния (без серверных IPC и событий). Безусловный вызов `onReturnToLive()` при `currentSequence >= maxSequence` независимо от наличия дискретных шагов (SPEC.md §10.6.50).
   - `ContextHealthRadar.tsx`, `CompactionLedger.tsx`: визуализация заполнения контекста, агрегация реального журнала компакций `useAgentStore.compactions`. Расчёт безопасного времени до сжатия $S_{\text{safe}}$: возврат `"∞"` строго при $V_{\text{burn}} \le 0$ и запасе $T_{\text{current}} < 0.85 \cdot T_{\text{max}}$; при неизвестном окне ($T_{\text{max}} = \text{null}$) строго `"n/a"` (инвариант INV-12 per §10.6.49). Сьют тестов Part 14 (интерактивный скруббинг, агрегация компакций, радар коллизий роя).
4. **Безопасность Deception Radar и панель диагностики** (`src/components/deception/`, `src/components/diagnostics/`):
   - `DeceptionRadar.tsx`, `DeceptionRadarSvg.tsx`: лепестковый радар безопасности по 7 осям (слои L0–L6), сетка чипов 4 колонки (`grid-cols-4 gap-1`), статусы осей: `Ran`, `Skip`, честное отображение `N/I` для Layer 2 Sandbox (без зелёного 0%), расчёт композитного риска только по слоям со статусом `Ran`, при 0 ran-слоях — статус `UNKNOWN` и прочерк `—`.
   - `RiskBadge.tsx`: индикатор уровня риска со стилями для состояния `UNKNOWN` (`bg-zinc-800 text-zinc-300 border-zinc-600`, SPEC.md §10.6.51).
   - `LayerBreakdownDrawer.tsx`: боковой инспектор слоёв (ширина 640px) со сниппетами кода, двухрежимность (инвариант INV-02: оверлей vs стационарный `isStationary = true`, `w-full h-full` для поп-аутов), отображение 4 карточек слияния уверенности ($\Phi_{net}$), инвариант DEC-02 (нулевой демпфинг форматируется как `0.0%`, запрет `-0.0%`), кнопка `Copy Forensic Digest` в Markdown с 2-секундным таймером.
   - `BottomDiagnosticsPanel.tsx`: нижняя системная панель с ровно **3 вкладками**: *Problems*, *Output / Events*, *Debug Console*. Глобальный слушатель клавиатуры `Ctrl+\`` и `Ctrl+J` в `App.tsx`.
   - `ResizeGutter.tsx`: автозакрытие при $<60$ px, защёлкивание на `minHeight = 120` px при $60 \le H < 120$, дефолт 280 px, ключ `localStorage` `'diagnostics_panel_height'`, максимальная высота `'calc(100vh - 40px)'`.
   - `StatusBarDiagnosticsTrigger.tsx`: индикатор `⊗ ErrorCount  ⚠ WarnCount` в статус-баре с анимацией пульсации 1200 мс (проверка рендеринга счётчиков ошибок, предупреждений и пульсации).
   - `AntiSlopDrawer.tsx`: панель отчёта Anti-Slop Guardian (ширина 384px) с порогами риска 90/70. Полный реэкспорт компонентов диагностики в `src/components/diagnostics/index.ts` (SPEC.md §10.6.53). Сьют тестов Part 15 (7-осевой радар детектора, верификация статусов Ran/Skip/N/I, нижняя диагностическая панель).

#### 2. Поведенческие критерии приёмки Фазы 6
- **Сценарий 1 (Honest Empty State)**: При старте приложения без запущенных агентов отображается честный экран `data-testid="honest-empty-state"`. Синтетические карточки не создаются.
- **Сценарий 2 (Плавность виртуального терминала)**: Подача потока из 20 000 строк логов. `VirtualTerminal` удерживает 60 FPS при прокрутке без утечек памяти. Изменение размеров окна не вызывает каскадных ререндеров. Выделение текста пользователем блокирует скачки скролла.
- **Сценарий 3 (Разбор удалений в диффах)**: Загрузка unified diff файла, удалённого в `/dev/null`. `InlineDiffViewer` корректно отображает исходный путь файла из `oldPath`, а не надпись `'/dev/null'`.
- **Сценарий 4 (Инспекция радара обмана)**: При получении инцидента по Layer 1 лепесток AST окрашивается в красный цвет, в боковой шторке `LayerBreakdownDrawer` отображается сниппет вырезанного ассерта с точным номером строки. Не реализованный Layer 2 отображается как `N/I`.
- **Сценарий 5 (Диагностическая панель)**: Нажатие комбинации `Ctrl+\`` открывает панель диагностики. Во вкладке *Debug Console* выводятся структурированные логи бэкенда из канала `diagnostics:backend-log`.
- **Сценарий 6 (Интеграционная верификация UI Shell и компонентов Part 12–15)**: Прохождение набора тестов интерфейсных компонентов (справочный ориентир: 162 теста Vitest в Part 12–15): верификация корректного отображения сетки и карточек агентов, работы виртуального терминала с 256 цветами, форматирования CoT-рассуждений, скруббера Time-Travel и 7-осевого радара детектора обмана.

---

### Фаза 7: UI Audit Export, Popout Windows & Application Assembly
**Источники требований**: `spec/SPEC.md` (§16, §17), `spec/parts/part16_ui_audit_export.md`, `part17_ui_shell_popouts.md`.  
**Зависимости**: Фазы 1–6 (полный функционал фронтенда и бэкенда).

#### 1. Функционал и реализуемые модули
1. **Генерация аудиторских отчётов и экспорт** (`src/components/export/`):
   - `ExportReportModal.tsx`: модальное окно экспорта в форматах Interactive HTML, Obsidian Markdown и Structured JSON. Фиксация снимка данных сессии в `useEffect` модального окна в момент открытия для стабилизации криптографической печати SHA-256 (инвариант SEAL-01). Побитовое совпадение печати по 28 каноническим полям `session_data_val` во всех трёх форматах. Исключение мертвого пропа `metrics` из `ExportReportModalProps` (SPEC.md §11.2.4). Валидация 64 символов печати с Fail Loudly (`role="alert"`), честные `'n/a'` при `null` (INV-12), освобождение URL через `URL.revokeObjectURL`.
   - `reportGenerator.ts`: клиентская сборка отчёта со строгой нормализацией путей: замена `\` на `/`, верхний регистр диска Windows, отсечение синтетических маркеров `file_<uuid>` (инварианты PATH-01, PATH-02, DIFF-01). Белый список из ровно **39 расширений файлов** (`ALLOWED_FILE_EXTENSIONS`), валидатор `isValidModifiedFilePath`. Исключение `metrics` из сигнатур `synthesizeMarkdownReport` и `synthesizeHtmlReport` (SPEC.md §10.6.55). Метод `synthesizeJsonReport` помечен как `@deprecated DEV-ONLY mock` с динамической датой и нормализацией путей (SPEC.md §10.6.56, §10.6.57). 4-уровневый каскад печати в HTML, паритет DoD Verification Ledger во всех 3 форматах.
   - `SealBanner.tsx`: баннер статуса криптографической печати SHA-256 ("Verified Un-Tampered Audit Trail") с селектором `data-testid="sha256-seal-display"` и 2-секундным таймером копирования.
   - `cotExporter.ts`: экспорт цепочек мыслей в форматах JSON, Markdown и Plain Text (`.txt` с разделителями из 40 дефисов), лимит 60 символов `sanitizeCategoryTitle` (COT-01), 3 словаря маппинга интентов, дедупликация шагов по COT-02, независимый `src/utils/time.ts` (SPEC.md §11.1.16, §11.1.19). Сьют тестов Part 16 (верификация модального окна экспорта, 39 расширений файлов, санитизация CoT, 3 формата выгрузки).
   - `TelemetryGrid.tsx`: сетка 3×2 с честными `'n/a'` для стоимости и пика контекста по INV-12.
2. **Управление окнами и точка входа приложения** (`src/`, `src/components/header/`, `src/components/modals/`):
   - `main.tsx`: проверка наличия корневого элемента `#root` (с выбросом `Error('Failed to find root DOM element #root')` при отсутствии per SPEC.md §10.6.59) и определение оконного режима по каноническому дуальному предикату:
     `typeof window !== 'undefined' && (window.location.search.includes('mode=detached') || window.location.hash.includes('mode=detached'))`
     (решение SPEC.md §10.6.59). При истинности предиката монтируется `<DetachedApp />`, иначе — главное приложение `<App />`.
     Единый контракт запуска откреплённого окна: функция `format_popout_url` в `src-tauri/src/commands/window.rs` генерирует URL строго в формате:
     `index.html?mode=detached&agentId={url_encoded_agent_id}&sessionId={url_encoded_session_id}`.
     В `DetachedApp.tsx` параметры `agentId` и `sessionId` считываются из `window.location.search` (с поддержкой хэш-маршрутизации `window.location.hash.includes('?')`).
   - `DetachedApp.tsx`: контейнер для откреплённого нативного окна. По инварианту POPOUT-01 монтирует полноценный `AgentTile` со всеми тремя вкладками (Stream, CoT, Diff) без заглушек, скруббер TimeTravel, загружает агрегат сессии через `getSessionAggregate` на маунте. Двухшинная модель: HTML5 `BroadcastChannel('agent-stream-' + agentId)` для стриминга данных (POPOUT-02) + события Tauri для окна (`popout_closed`, `popout_redock_requested`).
     - **3-шаговый протокол Re-dock (`handleRedock`)**:
       * Шаг 1: Эмиссия события Tauri `@tauri-apps/api/event.emit('popout_redock_requested', { agentId })`. Отправитель: фронтенд `DetachedApp.tsx` (кнопка `Re-dock to Main Grid`), точное имя: `popout_redock_requested`, форма payload: объект `{ agentId: string }`.
       * Шаг 2: Отправка сигналов в BroadcastChannel `{ type: 'REDOCK', agentId }` и `{ type: 'agent:redock', agentId }`, закрытие канала `channel.close()`.
       * Шаг 3: Вызов команды бэкенда `@tauri-apps/api/core.invoke('close_popout_window', { agentId })` (с fallback на `window.close()`).
     - **Разграничение и обработка двух оконных событий в главном окне (`useDetachedWindow.ts` / `App.tsx`)**:
       * `popout_redock_requested`: отправитель — фронтенд (`DetachedApp.tsx`), получатель — главное окно (`useDetachedWindow.ts`). Форма payload: строго объект `{ agentId: string }` per part17 §4.4, §6.2. Обработчик извлекает идентификатор агента через `payload.agentId` (с безопасной поддержкой `typeof payload === 'string' ? payload : payload.agentId`), сбрасывает `isDetached = false`, вызывает `setAgentDetached(agentId, false)` и восстанавливает карточку агента в сетке `AgentGrid`. *(Зафиксировано расхождение с краткой записью SPEC.md §5.2 `agent_id: String`: нормативным является объектный контракт Part 17).*
       * `popout_closed`: отправитель — бэкенд Rust (`commands/window.rs` при закрытии пользователем крестика Win32 через `win.on_window_event` или при вызове `close_popout_window`), получатель — фронтенд (`useDetachedWindow.ts`). Форма payload: скалярная строка `agentId: string` (`app.emit("popout_closed", &agent_id)`). При совпадении с текущим агентом сбрасывает флаг открепления в сторе.
   - `AppHeader.tsx`: верхняя навигационная панель высотой 44px с мемоизацией `React.memo` (UI-MEMO-01), областью перемещения окна `data-tauri-drag-region`, калькулятором контекста 1M, индикатором Anti-Slop (4 состояния), Deception, Swarm, Export SHA-256 и FPS. (Статус трея и память размещены в футере).
   - `App.tsx`: корневой координатор, централизованные горячие клавиши UI-KEY-01 (`Ctrl+\``, `Ctrl+J`), глобальный перехватчик системных ошибок `window.onerror -> logger` (ERR-01), 3 контекстных баннера (импорт, детекция обмана, стагнация роя), 6 движков в `exportEngine`, лейбл активной БД `activeDbLabel`, статус-бар высотой 24px.
   - `AppModals.tsx`: централизованный менеджер 6 модальных окон и шторок под защитой `ErrorBoundary`, мертвый проп `exportMetrics` удален.
   - `ErrorBoundary.tsx`: предохранитель React со стилями `bg-red-950 border-red-800`, логированием ошибки в `logger` и кнопкой сброса `Reset view`. Сьют тестов Part 17 (верификация AppHeader с UI-MEMO-01, откреплённого окна DetachedApp по POPOUT-01, главного контейнера App и перехвата ошибок).

#### 2. Поведенческие критерии приёмки Фазы 7
- **Сценарий 1 (Сквозной экспорт аудита)**: Открытие модального окна экспорта, выбор формата HTML и сохранение на диск. Созданный файл содержит корректный 64-символьный хэш SHA-256. Повторный экспорт в Markdown для той же сессии даёт идентичный криптографический хэш (инвариант SEAL-01).
- **Сценарий 2 (Открепление и возврат окна Re-dock, валидация URL)**:
  - При вызове `open_popout_window` бэкенд формирует нативное окно с URL `index.html?mode=detached&agentId=agent-1&sessionId=sess-123`.
  - При переходе по URL `index.html?mode=detached&agentId=agent-1&sessionId=sess-123` или `index.html#/?mode=detached&agentId=agent-1&sessionId=sess-123` точка входа `main.tsx` переключается в откреплённый режим и монтирует `<DetachedApp />`.
  - При переходе по стандартному URL `index.html` (или `http://localhost:1430/`), а также `index.html?sessionId=sess-123` без параметра `mode=detached` монтируется основная оболочка `<App />`.
  - В откреплённом окне `DetachedApp` монтируется полноценный `AgentTile` со всеми тремя вкладками (Stream, CoT, Diff) по POPOUT-01.
  - Нажатие кнопки `Re-dock to Main Grid` в `DetachedApp` эмитирует событие Tauri `popout_redock_requested` с полезной нагрузкой `{ agentId: 'agent-1' }`, отправляет сигналы в BroadcastChannel и вызывает команду бэкенда `close_popout_window`. Главное окно (`useDetachedWindow.ts`) извлекает идентификатор агента из `payload.agentId` и бесшовно восстанавливает карточку в сетке `AgentGrid`.
  - Закрытие откреплённого окна пользователем крестиком Win32 вызывает эмиссию бэкендом Rust события `popout_closed` со скалярной строкой payload `'agent-1'`, по которому главное окно также переводит карточку в прикреплённый режим.
- **Сценарий 3 (Изоляция сбоев ErrorBoundary)**: Искусственный выброс исключения в одном из модальных окон. `ErrorBoundary` перехватывает сбой, отображает сообщение об ошибке и кнопку восстановления, предотвращая падение всего приложения.
- **Сценарий 4 (Релизная сборка Tauri)**: Запуск `npm run build` и `npm run tauri build -- --no-bundle`. Приложение успешно компилируется, пакует фронтенд-бандл и формирует рабочий исполняемый бинарник `agent-observability-inspector.exe` без предупреждений безопасности.
- **Сценарий 5 (Сквозная верификация аудита, поп-аутов и точки входа Part 16–17)**: Прохождение набора тестов экспорта и оболочки (справочный ориентир: 55 тестов Vitest в Part 16–17): проверка инвариантов SEAL-01 (побитовая неизменяемость SHA-256 печати), POPOUT-01 (полнофункциональный тайл в откреплённом окне), POPOUT-02 (двухшинная синхронизация через BroadcastChannel) и корректности инициализации точки входа `main.tsx`.

---

## 6. Реестры интерфейсов и распределение спецификаций

---

### 6.1. Распределение частей спецификации по фазам реализации (Parts 01–17)

Таблица фиксирует привязку каждой детальной спецификации к фазам плана реализации:

| Часть спецификации | Название части | Фаза плана | Ключевые модули и контракты |
|:---:|---|:---:|---|
| **Part 01** | Backend Core: Storage WAL & Streaming | **Фаза 1** | Zero-Lock SQLite WAL, Win32 FS, HLC, Blake3 Dedup, Batcher (mpsc $\ge 100k$), Process Detector, TimeTravel Engine |
| **Part 02** | Ingestion Adapter: OpenCode | **Фаза 2** | OpenCode WAL, DAG Assembler, Multipart JSON, Атомарный импорт (.tmp), маппинг 8 частей, D21, D22 |
| **Part 03** | Ingestion Adapter: Antigravity | **Фаза 2** | Protobuf Wire Decoder `(140,2)->(2,2)->(1,2)`, `transcript_full.jsonl`, `gen_metadata`, фильтрация шума задач |
| **Part 04** | Ingestion Adapters: Claude, Cline, Roo, Cursor | **Фаза 2** | Claude 2-Pass JSONL, `get_claude_code_sessions`, Cline SQLite (`busy_timeout=2000`), `get_roo_sessions`, Cursor, CoT Synthesizer |
| **Part 05** | Deception Detector: Core & L0–L2 | **Фаза 3** | DeceptionCoordinator, нормализация весов $\sum=1.00$, Layer 0 Lexical, Layer 1 AST, Layer 2 Sandbox Preload Guards |
| **Part 06** | Deception Detector: Layers L3–L6 | **Фаза 3** | Layer 3 Entropy/Velocity, Layer 4 CoT Semantic, Layer 5 Blind Diff, Layer 6 Honeypot & Canary Trap (`CANARY_NONCE_TRAP`) |
| **Part 07** | Diagnostics & Notifications | **Фаза 3** | Anti-Slop Guardian (`MAX_AUDIT_DIFF_BYTES = 512KB`), Swarm Conflict Matrix, StagnationWatcher, Tray, WinRT Toasts |
| **Part 08** | Backend App: IPC & Export | **Фаза 4** | Реестр 34 IPC-команд Tauri, `capabilities/default.json`, серверный экспорт SHA-256 (HTML/MD/JSON), `open_popout_window` |
| **Part 09** | Frontend Foundation: Types & IPC | **Фаза 5** | Доменные типы, 10 вариантов `AgentEvent`, 5 уровней `DeceptionSeverity`, Fail Loudly сервисы, StepKind контракт, Logger |
| **Part 10** | Frontend State: Zustand Stores | **Фаза 5** | `useAgentStore` (60 FPS батчинг), `agentEventReducer` (DEDUP-STEP), `useDeceptionStore`, in-memory реестр окон |
| **Part 11** | Frontend Reactive Hooks | **Фаза 5** | `useLiveOpenCodeSync` (монотонный `maxSeqRef`), `useFps`, `useMemoryTelemetry`, `useStickyAutoscroll`, `useDetachedWindow` |
| **Part 12** | UI Shell: Session Selector & Grid | **Фаза 6** | `SessionSelector` (группа Imported), `AgentGrid` (Honest Empty State), `AgentTile` (строго 3 вкладки), бейдж DEMO |
| **Part 13** | UI Stream: Terminal & CoT | **Фаза 6** | `VirtualTerminal` (@tanstack/react-virtual, ANSI 256), `CotStreamView`, `ThoughtCard`, переключатель RU/EN, `time.ts` |
| **Part 14** | UI Inspection & Time-Travel | **Фаза 6** | `InlineDiffViewer` (сохранение `oldPath` при `/dev/null`), `SwarmConflictRadar`, `TimeTravelScrubber`, `ContextHealthRadar` |
| **Part 15** | UI Deception Security & Diagnostics | **Фаза 6** | `DeceptionRadar` (7 осей, честные N/I и Skip), `LayerBreakdownDrawer`, `BottomDiagnosticsPanel` (3 вкладки, Ctrl+\`), `AntiSlopDrawer` |
| **Part 16** | UI Audit & Export Modal | **Фаза 7** | `ExportReportModal` (SEAL-01 заморозка), `reportGenerator` (39 расширений, PATH-01/02), `SealBanner`, `cotExporter` |
| **Part 17** | UI Shell Popouts & App Root | **Фаза 7** | `App.tsx`, `DetachedApp.tsx` (полноценный тайл по POPOUT-01), `AppHeader` (UI-MEMO-01), `AppModals`, `main.tsx` |

---

### 6.2. Канонический реестр всех 34 IPC-команд Tauri

Все 34 команды объявляются на бэкенде Rust макросом `#[tauri::command]` и регистрируются в диспетчере `src-tauri/src/lib.rs`. В таблице приведён полный верифицированный состав без вымышленных или потерянных имён:

| № | Название команды Tauri | Входные аргументы | Возвращаемый тип | Ошибки / Исключения | Модуль источника | Фаза плана |
|:---:|---|---|---|---|---|:---:|
| 1 | `deterministic_verify` | `a: u64, b: u64` | `u64` | Не падает (`saturating_add`, INV-03) | `commands/mod.rs` | Фаза 1 / 4 |
| 2 | `get_opencode_db_status` | *нет* | `OpenCodeDbStatus` | `Err(String)` при сбое файловой системы | `adapters/opencode/` | Фаза 2 / 4 |
| 3 | `get_antigravity_db_status` | *нет* | `AntigravityDbStatus` | `Err(String)` при сбое файловой системы | `adapters/antigravity/` | Фаза 2 / 4 |
| 4 | `get_opencode_sessions` | *нет* | `Vec<AgentSession>` | `Err(String)` если база не найдена | `adapters/opencode/` | Фаза 2 / 4 |
| 5 | `get_antigravity_sessions` | *нет* | `Vec<AgentSession>` | `Err(String)` при ошибке SQLite | `adapters/antigravity/` | Фаза 2 / 4 |
| 6 | `get_claude_code_sessions` | *нет* | `Result<Vec<AgentSession>, String>` | Зарегистрирована в `lib.rs:77`, вызывается в `get_all_sessions` | `adapters/claude_code/` | Фаза 2 / 4 |
| 7 | `get_cline_sessions` | *нет* | `Vec<AgentSession>` | `Err(String)` при ошибке чтения globalStorage | `adapters/cline/` | Фаза 2 / 4 |
| 8 | `get_roo_sessions` | *нет* | `Vec<AgentSession>` | `Err(String)` при ошибке чтения globalStorage | `adapters/roo_code/` | Фаза 2 / 4 |
| 9 | `get_cursor_sessions` | *нет* | `Vec<AgentSession>` | `Err(String)` при ошибке workspaceStorage | `adapters/cursor/` | Фаза 2 / 4 |
| 10 | `get_all_sessions` | *нет* | `AllSessionsResult` | `AllSessionsResult { sessions, adapter_errors }` | `commands/universal.rs` | Фаза 4 |
| 11 | `load_session_events` | `sessionId: String` | `Vec<AgentEvent>` | `Err(String)` если сессия не найдена | `commands/universal.rs` | Фаза 2 / 4 |
| 12 | `get_session_aggregate` | `sessionId: String` | `SessionAggregateResponse` | `Err(String)` при отсутствии сессии | `commands/universal.rs` | Фаза 2 / 4 |
| 13 | `poll_session_events` | `sessionId: String, afterSequenceId: u64` | `Vec<AgentEvent>` | `Err(String)` при сбое инкрементального чтения | `commands/universal.rs` | Фаза 2 / 4 |
| 14 | `get_process_memory_info` | *нет* | `ProcessMemoryDto` | `Err(String)` при отказе Win32 sysinfo | `commands/process.rs` | Фаза 1 / 4 |
| 15 | `get_host_processes_status` | *нет* | `HostProcessesStatus` | `Err(String)` при ошибке чтения процессов | `commands/process.rs` | Фаза 1 / 4 |
| 16 | `open_popout_window` | `agentId: String, sessionId: String` | `()` | `Err(String)` при сбое WebviewWindowBuilder | `commands/window.rs` | Фаза 4 / 7 |
| 17 | `close_popout_window` | `agentId: String` | `()` | `Err(String)` при отсутствии окна | `commands/window.rs` | Фаза 4 / 7 |
| 18 | `export_session_report_html` | `sessionId: String, savePath: Option<String>` | `String` (HTML или SHA-256 seal) | `Err(String)` при сбое синтеза/записи | `export/html.rs` | Фаза 4 / 7 |
| 19 | `export_session_report_markdown` | `sessionId: String, savePath: Option<String>` | `String` (MD или SHA-256 seal) | `Err(String)` при сбое синтеза/записи | `export/markdown.rs` | Фаза 4 / 7 |
| 20 | `export_session_report_json` | `sessionId: String, savePath: Option<String>` | `String` (JSON или SHA-256 seal) | `Err(String)` при сбое сериализации/записи | `export/json.rs` | Фаза 4 / 7 |
| 21 | `import_opencode_session_json` | `fileName: String, contents: String` | `SessionAggregateResponse` | `Err(String)` при нарушении целостности D21 | `commands/opencode_import.rs` | Фаза 2 / 4 |
| 22 | `get_antigravity_session_aggregate` | `sessionId: String` | `SessionAggregateResponse` | `Err(String)` если сессия не найдена | `adapters/antigravity/` | Фаза 2 / 4 |
| 23 | `poll_antigravity_session_events` | `sessionId: String, afterSequenceId: u64` | `Vec<AgentEvent>` | `Err(String)` при ошибке чтения дельты транскрипта | `adapters/antigravity/` | Фаза 2 / 4 |
| 24 | `get_deception_radar` | `sessionId: String` | `DeceptionRadarSummary` | `Err(String)` при сбое координатора | `commands/deception.rs` | Фаза 3 / 4 |
| 25 | `get_deception_incidents` | `sessionId: Option<String>` | `Vec<DeceptionIncident>` | `Err(String)` при сбое выборки инцидентов | `commands/deception.rs` | Фаза 3 / 4 |
| 26 | `audit_code_diff_adhoc` | `filePath: String, oldContent: String, newContent: String` | `DeceptionRadarSummary` | `Err(String)` при сбое парсера диффов | `commands/deception.rs` | Фаза 3 / 4 |
| 27 | `get_anti_slop_report` | `sessionId: Option<String>` | `SlopDiagnosticReportDto` | `Err(String)` при сбое сканирования тестов | `commands/anti_slop.rs` | Фаза 3 / 4 |
| 28 | `audit_test_slop_adhoc` | `filePath: String, codeDiff: String, isRedPhase: Option<bool>` | `Result<TestSlopAudit, String>` | `Err(String)` при диффе > 512 КБ (в TS: `TestSlopAuditResult`) | `commands/anti_slop.rs` | Фаза 3 / 4 |
| 29 | `get_tray_badge_status` | *нет* | `TrayStatusResponse` | `Err(String)` при сбое сервиса трея | `notifications/tray.rs` | Фаза 3 / 4 |
| 30 | `acknowledge_stagnation_alert` | `sessionId: String` | `()` | `Err(String)` если алерт не найден | `commands/conflict.rs` | Фаза 3 / 4 |
| 31 | `silence_notifications` | `durationSecs: u64` | `()` | `Err(String)` при невалидном времени | `commands/notifications.rs` | Фаза 3 / 4 |
| 32 | `simulate_stagnation_alert` | `sessionId: String, reason: String` | `()` | `Err(String)` при ошибке эмуляции (debug only) | `commands/conflict.rs` | Фаза 3 / 4 |
| 33 | `get_swarm_conflicts` | `windowMs: Option<u64>` | `Vec<SwarmConflictDto>` | `Err(String)` при сбое детектора роя (0 = весь период) | `commands/conflict.rs` | Фаза 3 / 4 |
| 34 | `get_blast_radius_matrix` | *нет* | `Option<BlastRadiusMatrixDto>` | `Err(String)` при ошибке расчёта матрицы | `commands/conflict.rs` | Фаза 3 / 4 |

---

### 6.3. Канонический реестр всех 11 каналов событий (Tauri Event Bus)

Все 11 каналов шины событий верифицированы по `spec/SPEC.md` §5.2 и кодовой базе. Исключены вымышленные каналы:

| № | Название канала события | Направление | Полезная нагрузка (Payload) | Источник события | Описание назначения | Фаза плана |
|:---:|---|:---:|---|---|---|:---:|
| 1 | `agent:stream-batch` | Rust -> UI | `Vec<ObservabilityEvent>` | `streaming/batcher.rs` | 60 FPS микро-батч консольного вывода и мыслей CoT (через `emit_to`) | Фаза 1 / 6 |
| 2 | `deception:radar-updated` | Rust -> UI | `DeceptionRadarSummary` | `notifications/supervisor_loop.rs` | Периодическое обновление 7-осевого радара детектора обмана | Фаза 3 / 5 |
| 3 | `deception:critical-hazard` | Rust -> UI | `{ sessionId: String, timestampMs: u64, riskScore: f64 }` | `notifications/supervisor_loop.rs` | Критический алерт безопасности при риске $\ge 0.85$ или срабатывании канарейки | Фаза 3 / 7 |
| 4 | `deception:incident-detected` | Rust -> UI | `DeceptionIncident` | `deception/coordinator.rs` | Мгновенное оповещение о зафиксированном инциденте нарушения правил | Фаза 3 / 5 |
| 5 | `deception:trap-triggered` | Rust -> UI | `{ sessionId, timestampMs, trapName, targetGlobal, stackTrace }` | `deception/sandbox.rs` | Сигнал срабатывания рантайм-ловушки песочницы L2 | Фаза 3 / 5 |
| 6 | `swarm:stagnation-alert` | Rust -> UI | `SwarmFailureReport { failedAgents, errorReasons, windowStartMs, windowEndMs }` | `notifications/supervisor_loop.rs` | Оповещение о каскадном зависании или ошибках нескольких субагентов | Фаза 3 / 5 |
| 7 | `tray:status-changed` | Rust -> UI | `TrayStatusResponse { status, activeSessions, alertCount, maxVelocity, silenced }` | `notifications/tray.rs` | Обновление цветового статуса системного трея Windows | Фаза 3 / 5 |
| 8 | `diagnostics:backend-log` | Rust -> UI | `BackendLogEvent { level, target, message, timestampMs }` | `telemetry/DiagnosticsLayer` | Трансляция логов `tracing` (уровни WARN и ERROR) в системную Debug Console | Фаза 4 / 5 |
| 9 | `popout_closed` | Rust -> UI | `agentId: string` | `commands/window.rs` | Оповещение бэкенда Rust об уничтожении окна (крестик Win32 или `close_popout_window`) со скалярной строкой `agentId` | Фаза 4 / 7 |
| 10 | `popout_redock_requested` | UI -> All | `{ agentId: string }` | `DetachedApp.tsx` / `hooks/useDetachedWindow.ts` | Запрос кнопки Re-dock из поп-аута на возврат агента в сетку. Расхождение источников сохранено и документировано. Для реализации в плане принят объектный контракт Part 17. | Фаза 5 / 7 |
| 11 | `notification:action-clicked` | Rust -> UI | `NotificationActionPayload { sessionId, stepId, action }` | `notifications/tray.rs` | Нажатие пользователем на интерактивные кнопки нативного тоста WinRT | Фаза 3 / 5 |

---

## 7. Двухфазный регламент фиксации и критерии верификации

Для обеспечения 100% воспроизводимости результатов независимым аудитором в проекте действует двухфазный регламент (Two-Phase Commit Standard):

1. **Фаза разработки и строгих гейтов**:
   - Реализация кода строго по спецификации.
   - **Обязательный гейт перед каждым коммитом**:
     ```bash
     npx tsc --noEmit
     cd src-tauri && cargo check --tests
     ```
   - Запуск доказательных тестов фазы через протокольный скрипт:
     ```bash
     node scripts/evidence.mjs --label "<фаза>" -- "<команда>"
     ```
2. **Фаза 1 — Целевой коммит кода ($H$)**:
   - Фиксация только изменённых файлов кода и тестов (без логов и артефактов доказательств):
     ```bash
     git add <путь1> <путь2> ...
     git commit -m "feat/fix: <описание изменений фазы>"
     ```
   - Полученный хэш $H$ (`git rev-parse --short HEAD`) становится неизменяемой точкой независимого аудита.
3. **Фаза 2 — Захват свидетельств на коммите $H$**:
   - На чистом коммите $H$ запускается канонический захват:
     ```bash
     node scripts/capture_evidence.mjs
     ```
   - Скрипт перезаписывает `artifacts/test-evidence/CARGO_RESULTS.md` и `VITEST_RESULTS.md`, проверяет счётчики через `node scripts/count_tests.mjs`.
4. **Фаза 3 — Аттестационный коммит свидетельств**:
   - Фиксация файлов свидетельств и реестра состояния:
     ```bash
     git add artifacts/test-evidence/ PROJECT_STATE.md
     git commit -m "docs: test evidence for <$commit>"
     ```

### Итоговые критерии готовности проекта
- **Компиляция и линтеры**: `cargo check --tests` и `npx tsc --noEmit` завершаются со строгим кодом 0 (0 ошибок, 0 предупреждений).
- **Поведенческие тесты**: Все интеграционные и модульные тесты бэкенда (Rust) и фронтенда (Vitest) проходят успешно (`0 failed`).
- **Сборка Desktop**: Релизная сборка через Tauri CLI `npm run tauri build -- --no-bundle` формирует рабочий дистрибутив `agent-observability-inspector.exe`.
- **Инварианты**: Полное соблюдение архитектурных инвариантов системы (INV-01 — INV-14 с однозначной дискриминацией `INV-TEST-NONCE` / `INV-08-SELFLOOP`, `INV-10-OSMUTATION` / `INV-GIT-PRESERVE` с запретом внешних мутаций реестра Windows per `safety.md`, `invariants.md`, `part07` §3.1 и внутрипроцессной доставкой WinRT в RAM) и стандарта криптографической печати SEAL-01. Отсутствие фиктивных заглушек, захардкоженных метрик и синтетических данных в продакшн-контуре.
