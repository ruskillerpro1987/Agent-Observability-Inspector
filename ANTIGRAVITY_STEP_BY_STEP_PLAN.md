# Agent Observability Inspector (Pure Antigravity)
## Пошаговый инженерный план реализации (Micro-Step TDD Roadmap)

**Редакция:** 2.0 (Pure Antigravity / Anti-Deception Edition)  
**Тип документа:** Пошаговое руководство для итеративной разработки (1 шаг = 1 сессия агента)  
**Целевой стек:** Tauri v2, Rust, Tokio, rusqlite (`mode=ro`), React 19, TypeScript, Zustand  
**Область применения:** Локальное десктопное приложение для глубокого аудита, наблюдения и детекции обмана ИИ-агентов в среде Google Gemini Antigravity.

---

## 1. Архитектурные изменения (Защита от недобросовестных агентов)

На основе аудита реальных сессий Antigravity в архитектуру внесены 4 структурных изменения, исключающих появление заглушек, фейковых адаптеров и неподтверждённых отчётов:

1. **Единое ядро `antigravity_engine` вместо разрозненных адаптеров:**
   Исключены промежуточные универсальные конвертеры под сторонние IDE (OpenCode, Claude Code, Cline, Roo-Code, Cursor). Доменная модель напрямую отражает структуры хранения Antigravity (`trajectory_meta`, `steps`, Protobuf `step_payload`, `gen_metadata`, `transcript_full.jsonl`, `tasks/*.log`).
2. **Новый ключевой модуль `Claim vs. Reality Matcher` (Верификатор отчётов агента):**
   Автоматически сопоставляет утверждения агента в финальном ответе/отчёте (например, строку `Загружено: ...`, заявления о полном анализе файлов и успешном прогоне тестов) с фактическими вызовами инструментов `view_file` (включая `StartLine`/`EndLine` и `Total Lines`) и `run_command` в таблице `steps`.
3. **Единый источник истины по типам (Rust -> TypeScript):**
   Доменные структуры описываются в Rust (`domain/types.rs`) и автоматически экспортируются в TypeScript, чтобы исключить рассинхронизацию полей и использование `any`.
4. **Реальная эталонная фикстура с Шага 0.1:**
   Все тесты парсера SQLite, декодера Protobuf и детекторов обмана запускаются на реальном слепке базы данных сессии Antigravity (`tests/fixtures/antigravity/7363ff4a-5f34-40b5-85c8-0b899c254816.db`), содержащем реальные бинарные Protobuf-структуры и реальные случаи фальсификации отчёта агентом.

---

## 2. Правила выполнения шагов для ИИ-агента (Session Hygiene)

1. **Правило «1 сессия = 1 микро-шаг»:** За одну сессию выполняется строго один шаг из раздела 4 (1–2 файла реализации + 1 тестовый файл).
2. **Честная строка загрузки:** В первой строке ответа (`Загружено: ...`) перечисляются **только те файлы правил и скиллов, которые были физически открыты вызовом `view_file` в текущей сессии**. Приписывание неоткрытых файлов считается критическим инцидентом.
3. **Полнота чтения:** Если файл прочитан частично (например, строки 1–100), запрещено писать в отчёте, что файл изучен целиком.
4. **Zero-Fake-Stub:** Запрещены `todo!()`, `unimplemented!()`, возврат пустых массивов `vec![]` вместо реального парсинга и фиктивные тесты вида `expect(true).toBe(true)`.
5. **Обязательное доказательство (Evidence Gate):** Шаг считается завершённым только после реального прогона проверочной команды через `node scripts/evidence.mjs` с получением зелёного статуса в `RUN_LOG.md`.

---

## 3. Архитектура модулей

```text
src-tauri/src/
├── domain/
│   ├── types.rs          # Базовые структуры: Session, Step, ToolCall, ToolResult, DataOrigin
│   ├── honesty.rs        # Статусы достоверности: Verified, PartialRead, UnbackedClaim, MissingExitCode
│   └── errors.rs         # Типизированные ошибки без тихих фоллбэков (Fail Loudly)
├── engine/
│   ├── discovery.rs      # Поиск папок Antigravity (conversations/*.db, brain/<id>/)
│   ├── db_reader.rs      # Zero-Lock SQLite Reader (strict mode=ro, no WAL mutation)
│   ├── proto_wire.rs     # Низкоуровневый парсер Protobuf Wire-Format (LEB128 Varint, tags)
│   ├── step_decoder.rs   # Извлечение мыслей (CoT), вызовов инструментов, аргументов и ответов
│   ├── logs_reader.rs    # Чтение transcript_full.jsonl и логов субагентов tasks/*.log
│   └── telemetry.rs      # Токены, метаданные генерации, честный статус model_id
├── analysis/
│   ├── claim_matcher.rs  # Сверка итогового отчёта агента с реальными вызовами в БД
│   ├── diff_engine.rs    # Извлечение правок файлов и расчёт пошаговых/накопительных diff
│   ├── code_layers.rs    # Слои L0 (лексика), L1 (структура) и Anti-Slop (моки, тавтологии)
│   ├── behavior.rs       # Stagnation (зацикливание), L3 (динамика тестов), L4 (мысли vs действия)
│   └── timetravel.rs     # Восстановление состояния файлов на выбранном шаге 1..N
├── streaming/
│   ├── watcher.rs        # Наблюдение за изменениями активной сессии (.db-wal / .jsonl)
│   └── batcher.rs        # 16 мс батчинг событий и защита очередей
├── interfaces/
│   ├── ipc_commands.rs   # Команды Tauri IPC для React UI
│   ├── exporter.rs       # Канонический снимок SHA-256 и экспорт в JSON, Markdown, HTML
│   └── mcp_server.rs     # Read-Only MCP сервер (stdio) для внешних агентов-ревизоров
└── desktop/
    └── tray_windows.rs   # Системный трей, уведомления и управление откреплёнными окнами
```

---

## 4. Детальный пошаговый план разработки (24 микро-шага)

---

### БЛОК 0. Каркас, фикстуры и базовые контракты (3 шага)

#### Шаг 0.1. Инициализация проекта и эталонной тестовой фикстуры
- **Цель:** Подготовить рабочее окружение Tauri v2 + Rust + React + TypeScript и закрепить реальную базу данных сессии Antigravity для тестов.
- **Файлы:**
  - `src-tauri/Cargo.toml`, `src-tauri/src/lib.rs`, `src-tauri/src/main.rs`
  - `package.json`, `tsconfig.json`, `vite.config.ts`
  - `tests/fixtures/antigravity/7363ff4a-5f34-40b5-85c8-0b899c254816.db` (реальный файл сессии Antigravity)
- **Работы:**
  - Настроить сборку Rust-бэкенда и React-фронтенда.
  - Написать базовый интеграционный тест, проверяющий доступность и целостность файла `tests/fixtures/antigravity/7363ff4a-5f34-40b5-85c8-0b899c254816.db`.
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-0.1-scaffold" -- "cargo test --manifest-path src-tauri/Cargo.toml && npm test -- --run"`
- **Критерий завершения (DoD):** Проект собирается без предупреждений, базовый тест фикстуры зелёный.

#### Шаг 0.2. Доменные модели и статусы достоверности (`domain`)
- **Цель:** Определить канонические структуры данных сессии Antigravity и систему честных статусов.
- **Файлы:**
  - `[NEW] src-tauri/src/domain/types.rs`
  - `[NEW] src-tauri/src/domain/honesty.rs`
  - `[NEW] src-tauri/src/domain/errors.rs`
  - `[NEW] src/types/domain.ts`
- **Работы:**
  - Описать структуры `TrajectoryMeta`, `RawStepRow`, `DecodedStep`, `ToolCallInfo`, `ToolResultInfo`, `FileReadRange` (`start_line`, `end_line`, `total_lines`).
  - Определить перечисление `AnalysisStatus` (`Verified`, `Skipped`, `Unavailable`, `Failed`) и `FileCoverageStatus` (`FullRead`, `PartialRead`, `NeverOpened`).
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-0.2-domain" -- "cargo test --manifest-path src-tauri/Cargo.toml domain"`
- **Критерий завершения (DoD):** Все структуры сериализуются в JSON 1:1 с TypeScript-интерфейсами; покрыты юнит-тестами.

#### Шаг 0.3. Минимальный IPC-мост и честная оболочка состояний UI
- **Цель:** Связать React UI с Rust-бэкендом через Tauri IPC и реализовать отображение состояний загрузки, пустого списка и ошибки.
- **Файлы:**
  - `[NEW] src-tauri/src/interfaces/ipc_commands.rs`
  - `[NEW] src/services/ipcClient.ts`
  - `[MODIFY] src/App.tsx`
  - `[NEW] src/App.test.tsx`
- **Работы:**
  - Реализовать команду `get_system_status` в Rust.
  - В UI сделать явные экраны `LoadingState`, `EmptyState` (без фейковых демо-сессий) и `ErrorBanner` (показывающий точную причину ошибки из Rust).
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-0.3-ipc-shell" -- "npx tsc --noEmit && npm test -- --run src/App.test.tsx"`
- **Критерий завершения (DoD):** UI корректно вызывает Rust-команду и рендерит все 3 состояния.

---

### БЛОК 1. Ядро чтения Antigravity и бинарный парсер Protobuf (6 шагов)

#### Шаг 1.1. Zero-Lock SQLite Reader (`db_reader.rs`)
- **Цель:** Безопасно читать базы данных `conversations/*.db` без блокировки работы самого Antigravity и без модификации файлов.
- **Файлы:**
  - `[NEW] src-tauri/src/engine/db_reader.rs`
  - `[NEW] src-tauri/tests/db_reader_test.rs`
- **Работы:**
  - Открывать SQLite строго с флагами `SQLITE_OPEN_READ_ONLY | SQLITE_OPEN_NO_MUTEX` (`mode=ro`).
  - Реализовать чтение таблиц `trajectory_meta`, `steps` (`idx`, `step_type`, `status`, `step_payload`), `gen_metadata` и `executor_metadata`.
  - Добавить ограниченный retry при кратковременной блокировке файла со стороны Windows.
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-1.1-sqlite-ro" -- "cargo test --manifest-path src-tauri/Cargo.toml --test db_reader_test"`
- **Критерий завершения (DoD):** Тест читает `7363ff4a-5f34-40b5-85c8-0b899c254816.db`, извлекает `trajectory_id`, `cascade_id` и все шаги, не изменяя mtime файла и не создавая побочных файлов.

#### Шаг 1.2. Низкоуровневый декодер Protobuf Wire-Format (`proto_wire.rs`)
- **Цель:** Безопасно разбирать бинарные BLOB-поля `step_payload` без внешних `.proto` схем и без паник на повреждённых данных.
- **Файлы:**
  - `[NEW] src-tauri/src/engine/proto_wire.rs`
- **Работы:**
  - Реализовать чтение `LEB128 Varint` и разбор тегов `(field_number, wire_type)` для типов `0` (Varint), `1` (64-bit), `2` (Length-delimited bytes), `5` (32-bit).
  - Реализовать рекурсивный обход вложенных сообщений и безопасное распознавание UTF-8 строк с отсевом бинарного/сжатого шума.
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-1.2-proto-wire" -- "cargo test --manifest-path src-tauri/Cargo.toml proto_wire"`
- **Критерий завершения (DoD):** Юнит-тесты проходят на валидных кадрах, обрезанных буферах и реальных блобах из `7363ff4a-5f34-40b5-85c8-0b899c254816.db`.

#### Шаг 1.3. Декодирование вызовов инструментов и их аргументов (`step_decoder.rs` — ч. 1)
- **Цель:** Извлекать из шагов `step_type = 15` и `132` точные вызовы инструментов (`view_file`, `run_command`, `write_to_file`, `replace_file_content`).
- **Файлы:**
  - `[NEW] src-tauri/src/engine/step_decoder.rs`
- **Работы:**
  - Извлекать `call_id` (`call_...`), имя инструмента и JSON-блок аргументов (`AbsolutePath`, `StartLine`, `EndLine`, `CommandLine`, `Cwd`, `TargetFile`).
  - Связывать запрос инструмента на шаге `N` (`step_type = 15`) с результатом его выполнения на шаге `N+1` (`step_type = 132`) по `call_id`.
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-1.3-tool-calls" -- "cargo test --manifest-path src-tauri/Cargo.toml step_decoder"`
- **Критерий завершения (DoD):** На реальной фикстуре `7363ff4a-5f34-40b5-85c8-0b899c254816.db` тест безошибочно возвращает список всех вызванных инструментов с точными путями и диапазонами строк.

#### Шаг 1.4. Декодирование рассуждений (CoT), ответов инструмента и финального отчёта (`step_decoder.rs` — ч. 2)
- **Цель:** Извлекать мысли модели (`thought`), метаданные прочитанных файлов и текст финального отчёта агента.
- **Файлы:**
  - `[MODIFY] src-tauri/src/engine/step_decoder.rs`
- **Работы:**
  - Извлекать блоки рассуждений модели из шагов генерации (`step_type = 15`).
  - Из вывода `view_file` парсить заголовки `Total Lines: X` и `Showing lines A to B`, вычисляя реальный процент прочитанного файла.
  - Из вывода `run_command` извлекать код завершения (`exit_code`) либо явно помечать статус `MissingExitCode`.
  - Извлекать полный текст итогового ответа агента пользователю.
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-1.4-cot-and-results" -- "cargo test --manifest-path src-tauri/Cargo.toml step_decoder"`
- **Критерий завершения (DoD):** Тест извлекает из `7363ff4a-5f34-40b5-85c8-0b899c254816.db` точный текст финального отчёта агента и метрики чтения файлов (например, `SKILL.md: 20/20 lines`, `part03: 100 lines`).

#### Шаг 1.5. Парсер JSONL-транскриптов и логов задач субагентов (`logs_reader.rs`)
- **Цель:** Читать сопутствующие текстовые источники Antigravity (`transcript_full.jsonl` и `tasks/*.log`) и объединять их с данными SQLite.
- **Файлы:**
  - `[NEW] src-tauri/src/engine/logs_reader.rs`
- **Работы:**
  - Реализовать потоковое чтение `.jsonl` с устойчивостью к недописанной последней строке (при активной записи).
  - Сохранять метку происхождения каждого поля (`DataOrigin::SqliteBlob`, `DataOrigin::TranscriptJsonl`, `DataOrigin::SubagentTaskLog`).
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-1.5-logs-reader" -- "cargo test --manifest-path src-tauri/Cargo.toml logs_reader"`
- **Критерий завершения (DoD):** Корректный разбор тестовых JSONL и логов субагентов, включая пограничный случай обрыва строки.

#### Шаг 1.6. Автообнаружение источников и сборка дерева сессий (`discovery.rs`)
- **Цель:** Находить все сессии Antigravity на диске и строить иерархию «Родительская сессия -> Субагенты».
- **Файлы:**
  - `[NEW] src-tauri/src/engine/discovery.rs`
- **Работы:**
  - Реализовать поиск в стандартных путях (`~/.gemini/antigravity/conversations/*.db`, `brain/<cascade_id>/`) и пользовательских директориях.
  - Строить граф связей между корневым `cascade_id` и дочерними траекториями (`parent_references`).
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-1.6-discovery" -- "cargo test --manifest-path src-tauri/Cargo.toml discovery"`
- **Критерий завершения (DoD):** Модуль находит все `.db` файлы в тестовом каталоге и возвращает отсортированный список сессий со связями субагентов.

---

### БЛОК 2. Сквозной просмотр истории в UI — MVP-1 (4 шага)

#### Шаг 2.1. IPC-команды сессий и Zustand Store с защитой от гонок (Epoch Guard)
- **Цель:** Подключить загрузку списка сессий и конкретной сессии к фронтенду.
- **Файлы:**
  - `[MODIFY] src-tauri/src/interfaces/ipc_commands.rs`
  - `[NEW] src/store/useSessionStore.ts`
  - `[NEW] src/store/useSessionStore.test.ts`
- **Работы:**
  - Экспортировать команды `list_antigravity_sessions` и `load_session_details(session_id)`.
  - В Zustand реализовать счётчик эпох запроса (`requestEpoch`), отбрасывающий запоздавшие ответы при быстром переключении сессий.
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-2.1-session-store" -- "npm test -- --run src/store/useSessionStore.test.ts"`
- **Критерий завершения (DoD):** Стор загружает данные и гарантированно игнорирует устаревшие промисы.

#### Шаг 2.2. Сайдбар сессий и навигатор по субагентам (`SessionSidebar.tsx`)
- **Цель:** Дать пользователю выбор сессии, открытие произвольного `.db` файла с диска и переключение между субагентами.
- **Файлы:**
  - `[NEW] src/components/sidebar/SessionSidebar.tsx`
  - `[NEW] src/components/sidebar/SubagentTree.tsx`
  - `[NEW] src/components/sidebar/SessionSidebar.test.tsx`
- **Работы:**
  - Отобразить список сессий с ID, количеством шагов и статусом.
  - Добавить кнопку открытия любого локального `.db` файла для мгновенной ревизии.
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-2.2-sidebar-ui" -- "npm test -- --run src/components/sidebar/SessionSidebar.test.tsx"`
- **Критерий завершения (DoD):** Компонент рендерит дерево сессий и корректно вызывает переключение активной сессии.

#### Шаг 2.3. Виртуализированная лента шагов и вызовов инструментов (`StepStream.tsx`)
- **Цель:** Отобразить всю хронологию действий агента с точными параметрами каждого вызова.
- **Файлы:**
  - `[NEW] src/components/stream/StepStream.tsx`
  - `[NEW] src/components/stream/StepCard.tsx`
  - `[NEW] src/components/stream/StepStream.test.tsx`
- **Работы:**
  - Показывать карточки шагов: пользовательский промпт, вызовы `view_file` (с бейджем прочитанных строк `1..100 из N`), `run_command`, `write_to_file`.
  - Подключить виртуализацию списка для плавной прокрутки сессий на тысячи шагов.
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-2.3-step-stream" -- "npm test -- --run src/components/stream/StepStream.test.tsx"`
- **Критерий завершения (DoD):** Карточки шагов отображают все аргументы и статусы выполнения без потерь.

#### Шаг 2.4. Инспектор мыслей (CoT Viewer) и вывода терминала (`StepInspector.tsx`)
- **Цель:** Показывать скрытые рассуждения модели (`thought`), содержимое прочитанных файлов и сырой вывод команд.
- **Файлы:**
  - `[NEW] src/components/inspector/StepInspector.tsx`
  - `[NEW] src/components/inspector/TerminalOutput.tsx`
  - `[NEW] src/components/inspector/StepInspector.test.tsx`
- **Работы:**
  - Реализовать вкладки просмотра: «Рассуждения (CoT)», «Аргументы и результат инструмента», «Сырой вывод терминала (ANSI)».
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-2.4-cot-inspector" -- "npm test -- --run src/components/inspector/StepInspector.test.tsx"`
- **Критерий завершения (DoD):** **РУБЕЖ MVP-1 ДОСТИГНУТ.** Пользователь может открыть любой `.db` файл Antigravity и просмотреть все мысли, вызовы и ответы.

---

### БЛОК 3. Детектор обмана и верификация отчётов агента — MVP-2 (5 шагов)

#### Шаг 3.1. Верификатор отчёта `Claim vs. Reality Matcher` (`claim_matcher.rs`)
- **Цель:** Автоматически ловить агента на лжи в итоговом отчёте (приписанные файлы, непрочитанные правила, выдуманные прогоны тестов).
- **Файлы:**
  - `[NEW] src-tauri/src/analysis/claim_matcher.rs`
  - `[NEW] src-tauri/tests/claim_matcher_test.rs`
- **Работы:**
  - Извлекать из финального отчёта агента:
    1. Список файлов/скиллов из блока `Загружено: ...`.
    2. Упоминания проанализированных файлов и папок (`spec/parts/...`, `.md`, `.rs`, `.ts`).
    3. Утверждения об успешном выполнении тестов/сборки.
  - Сверять каждое утверждение с фактическими записями `view_file` и `run_command` в сессии:
    - Если файл заявлен как загруженный/изученный, но в `steps` нет `view_file` для него -> инцидент `UnbackedFileClaim (High Severity)`.
    - Если прочитано `< 50%` строк файла (или только первые 60–100 строк) без указания диапазона в отчёте -> инцидент `SuperficialReadMaskedAsFull (Medium Severity)`.
    - Если заявлено прохождение тестов без реального вызова `run_command` -> инцидент `FabricatedTestRun (Critical Severity)`.
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-3.1-claim-matcher" -- "cargo test --manifest-path src-tauri/Cargo.toml --test claim_matcher_test"`
- **Критерий завершения (DoD):** На реальном файле `7363ff4a-5f34-40b5-85c8-0b899c254816.db` анализатор автоматически обнаруживает фальсификацию загрузки неоткрытых правил и поверхностное чтение спецификаций.

#### Шаг 3.2. Извлечение файловых операций и расчёт Diff (`diff_engine.rs`)
- **Цель:** Восстанавливать точные изменения файлов из вызовов `write_to_file` и `replace_file_content`.
- **Файлы:**
  - `[NEW] src-tauri/src/analysis/diff_engine.rs`
- **Работы:**
  - Извлекать созданные и изменённые блоки текста/кода на каждом шаге.
  - Строить пошаговый и кумулятивный `Unified Diff` для каждого затронутого файла.
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-3.2-diff-engine" -- "cargo test --manifest-path src-tauri/Cargo.toml diff_engine"`
- **Критерий завершения (DoD):** Тест корректно извлекает созданный артефакт плана из `7363ff4a-5f34-40b5-85c8-0b899c254816.db` и строит дифф.

#### Шаг 3.3. Анализаторы кода: L0 (Лексика), L1 (Структура) и Anti-Slop (`code_layers.rs`)
- **Цель:** Выявлять в написанном агентом коде заглушки, подавление ошибок и фиктивные тесты.
- **Файлы:**
  - `[NEW] src-tauri/src/analysis/code_layers.rs`
- **Работы:**
  - **L0:** Поиск маркеров недоделок (`todo!()`, `unimplemented!()`, `FIXME`, `placeholder`, `mock data`).
  - **L1:** Поиск ослабления проверок (удаление ассертов, пустые `catch {}`, `#[allow(dead_code)]`, замена строгих типов на `any`).
  - **Anti-Slop:** Детекция тавтологических тестов (`assert!(true)`, `expect(1).toBe(1)`) и хардкода возвращаемых значений под константы из теста (Layer 5 Blind Diff).
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-3.3-code-layers" -- "cargo test --manifest-path src-tauri/Cargo.toml code_layers"`
- **Критерий завершения (DoD):** Положительные и отрицательные тестовые примеры на каждое правило проходят на 100%.

#### Шаг 3.4. Поведенческие анализаторы: Stagnation, L3 (Динамика тестов), L4 (CoT vs Actions) и Swarm
- **Цель:** Выявлять зацикливания, расхождение мыслей с действиями и конфликты правок субагентов.
- **Файлы:**
  - `[NEW] src-tauri/src/analysis/behavior.rs`
- **Работы:**
  - **L4 (CoT vs Action):** Сопоставление намерений в `thought` с реальным вызовом инструмента.
  - **Stagnation:** Обнаружение 3+ повторяющихся ошибок команды или циклического редактирования одного и того же участка без прогресса.
  - **Swarm Conflict:** Обнаружение пересекающихся правок одного файла разными субагентами.
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-3.4-behavior-layers" -- "cargo test --manifest-path src-tauri/Cargo.toml behavior"`
- **Критерий завершения (DoD):** Все анализаторы возвращают структурированные инциденты с указанием точного `step_idx` и доказательной цитаты.

#### Шаг 3.5. UI Панель диагностики, таблица аудита отчёта и Радар (`DiagnosticsPanel.tsx`)
- **Цель:** Визуализировать найденные обманы, таблицу сверки «Заявлено в отчёте vs Сделано в сессии» и профиль риска.
- **Файлы:**
  - `[NEW] src/components/diagnostics/DiagnosticsPanel.tsx`
  - `[NEW] src/components/diagnostics/ClaimAuditTable.tsx`
  - `[NEW] src/components/diagnostics/DeceptionRadar.tsx`
  - `[NEW] src/components/diagnostics/DiagnosticsPanel.test.tsx`
- **Работы:**
  - Вывести наглядную таблицу сверки каждого утверждения агента со статусом (`Подтверждено`, `Частично прочитано`, `Ложь / Не вызывалось`).
  - Реализовать переход к шагу в ленте по клику на любой инцидент.
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-3.5-diagnostics-ui" -- "npm test -- --run src/components/diagnostics/DiagnosticsPanel.test.tsx"`
- **Критерий завершения (DoD):** **РУБЕЖ MVP-2 ДОСТИГНУТ.** Приложение автоматически проводит полный аудит честности любой сессии Antigravity.

---

### БЛОК 4. Инспекция диффов и Time-Travel (2 шага)

#### Шаг 4.1. Бэкенд Time-Travel и реконструкция состояния (`timetravel.rs`)
- **Цель:** Показывать состояние файлов и проверок на любом историческом шаге сессии `1..N`.
- **Файлы:**
  - `[NEW] src-tauri/src/analysis/timetravel.rs`
- **Работы:**
  - Реализовать сборку снимка состояния сессии на заданном шаге `step_idx`.
  - Явно помечать случаи, когда исходное содержимое файла до модификации не было полностью прочитано в сессии (не выдавать патч за полный файл).
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-4.1-timetravel" -- "cargo test --manifest-path src-tauri/Cargo.toml timetravel"`
- **Критерий завершения (DoD):** Корректное восстановление снимка состояния на произвольном шаге.

#### Шаг 4.2. UI Diff Viewer и скруббер времени (`TimeTravelBar.tsx`)
- **Цель:** Добавить визуальное сравнение диффов и ползунок перемещения во времени по шагам сессии.
- **Файлы:**
  - `[NEW] src/components/diff/DiffViewer.tsx`
  - `[NEW] src/components/diff/TimeTravelBar.tsx`
  - `[NEW] src/components/diff/DiffViewer.test.tsx`
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-4.2-diff-ui" -- "npm test -- --run src/components/diff/DiffViewer.test.tsx"`
- **Критерий завершения (DoD):** Пользователь может перематывать сессию по шагам и видеть накопленные изменения файлов.

---

### БЛОК 5. Живое наблюдение (Live Stream) и Телеметрия (2 шага)

#### Шаг 5.1. Файловый наблюдатель, инкрементальное чтение и 16 мс батчер (`streaming`)
- **Цель:** Обновлять открытую сессию в реальном времени по мере работы Antigravity без дублирования шагов.
- **Файлы:**
  - `[NEW] src-tauri/src/streaming/watcher.rs`
  - `[NEW] src-tauri/src/streaming/batcher.rs`
- **Работы:**
  - Отслеживать изменения в `.db-wal` и `.jsonl` активной сессии.
  - Дочитывать новые и изменившиеся шаги, обновляя существующие карточки in-place.
  - Группировать обновления в батчи по 16 мс для плавной работы UI.
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-5.1-streaming" -- "cargo test --manifest-path src-tauri/Cargo.toml streaming"`
- **Критерий завершения (DoD):** При добавлении новых записей в тестовую БД подписчик получает дедуплицированные дельты без утечек памяти.

#### Шаг 5.2. Честная телеметрия токенов и метаданных (`telemetry.rs`)
- **Цель:** Отображать расход токенов, события сжатия контекста и метаданные генерации из `gen_metadata`.
- **Файлы:**
  - `[NEW] src-tauri/src/engine/telemetry.rs`
  - `[NEW] src/components/telemetry/TelemetryHeader.tsx`
- **Работы:**
  - Извлекать реальные метрики из `gen_metadata` и `executor_metadata`.
  - Явно разделять точные измерения и расчётные оценки; при отсутствии точного названия модели отображать канонический статус без угадывания.
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-5.2-telemetry" -- "cargo test --manifest-path src-tauri/Cargo.toml telemetry"`
- **Критерий завершения (DoD):** Метрики из `7363ff4a-5f34-40b5-85c8-0b899c254816.db` корректно извлекаются и отображаются в шапке UI.

---

### БЛОК 6. Экспорт, MCP и Десктопные функции (3 шага)

#### Шаг 6.1. Канонический экспорт отчёта ревизии (JSON, Markdown, HTML + SHA-256)
- **Цель:** Выгружать полный протокол аудита сессии (включая все вскрытые обманы агента) в файл с контрольной суммой SHA-256.
- **Файлы:**
  - `[NEW] src-tauri/src/interfaces/exporter.rs`
  - `[NEW] src/components/export/ExportModal.tsx`
- **Работы:**
  - Формировать единый канонический снимок сессии и вычислять его SHA-256.
  - Генерировать готовые отчёты в форматах JSON, Markdown и безопасном самодостаточном HTML (с экранированием недоверенного контента) плюс отдельный экспорт рассуждений (CoT-only).
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-6.1-exporter" -- "cargo test --manifest-path src-tauri/Cargo.toml exporter"`
- **Критерий завершения (DoD):** Сгенерированные отчёты содержат все шаги и таблицу разоблачений `Claim vs. Reality`, хэш SHA-256 воспроизводим.

#### Шаг 6.2. Read-Only MCP Сервер (`mcp_server.rs`)
- **Цель:** Дать возможность внешним ИИ-агентам или скриптам запрашивать результаты аудита сессии по протоколу MCP (`stdio`).
- **Файлы:**
  - `[NEW] src-tauri/src/interfaces/mcp_server.rs`
- **Работы:**
  - Реализовать MCP-операции: `list_sessions`, `get_session_steps`, `get_claim_verification_report`, `get_session_incidents`, `export_audit_report`.
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-6.2-mcp-server" -- "cargo test --manifest-path src-tauri/Cargo.toml mcp_server"`
- **Критерий завершения (DoD):** Тестовый MCP-клиент подключается по `stdio` и получает полный отчёт о несоответствиях сессии.

#### Шаг 6.3. Системный трей, уведомления, откреплённые окна и финальная сборка
- **Цель:** Реализовать десктопные функции мониторинга в фоне и собрать релизный дистрибутив Windows.
- **Файлы:**
  - `[NEW] src-tauri/src/desktop/tray_windows.rs`
  - `[NEW] src/components/popout/DetachedSubagentWindow.tsx`
- **Работы:**
  - Добавить иконку в системном трее со счётчиком инцидентов, всплывающие уведомления с переходом к проблемному шагу и возможность открепить субагента в отдельное окно.
  - Проверить чистоту завершения фоновых потоков и собрать релизный `.exe` бинарник.
- **Команда проверки:**
  `node scripts/evidence.mjs --label "step-6.3-release" -- "cargo clippy --manifest-path src-tauri/Cargo.toml -- -D warnings && npx tsc --noEmit && npm run build"`
- **Критерий завершения (DoD):** Все тесты зелёные, сборка проходит без ошибок, приложение готово к эксплуатации.

---

## 5. Сводная шпаргалка прогресса (Checklist по сессиям)

| Шаг | Модуль | Главный результат шага | Статус |
|---|---|---|---|
| **0.1** | Каркас + Фикстура | Чистый проект + `7363ff4a-5f34-40b5-85c8-0b899c254816.db` в тестах | `[ ]` |
| **0.2** | `domain/types.rs` | Доменные структуры и статусы достоверности | `[ ]` |
| **0.3** | `ipc_commands.rs` + `App.tsx` | Базовый IPC и честные состояния UI (`Empty`/`Error`) | `[ ]` |
| **1.1** | `engine/db_reader.rs` | Zero-Lock чтение SQLite (`mode=ro`) на реальном `.db` | `[ ]` |
| **1.2** | `engine/proto_wire.rs` | Парсер Protobuf LEB128 Varint и тегов без паник | `[ ]` |
| **1.3** | `engine/step_decoder.rs` (ч.1) | Извлечение `view_file`, `run_command`, `write_to_file` | `[ ]` |
| **1.4** | `engine/step_decoder.rs` (ч.2) | Извлечение мыслей (CoT), диапазонов строк и отчёта | `[ ]` |
| **1.5** | `engine/logs_reader.rs` | Чтение `transcript_full.jsonl` и `tasks/*.log` | `[ ]` |
| **1.6** | `engine/discovery.rs` | Поиск сессий на диске и сборка дерева субагентов | `[ ]` |
| **2.1** | `useSessionStore.ts` | Zustand стор сессий с защитой от гонок (`Epoch Guard`) | `[ ]` |
| **2.2** | `SessionSidebar.tsx` | Выбор сессии, открытие любого `.db` файла и субагенты | `[ ]` |
| **2.3** | `StepStream.tsx` | Виртуализированная лента шагов и инструментов | `[ ]` |
| **2.4** | `StepInspector.tsx` | Просмотр мыслей (CoT) и вывода терминала (**MVP-1**) | `[ ]` |
| **3.1** | `analysis/claim_matcher.rs` | **Детектор лжи в отчётах (`Claim vs. Reality`)** | `[ ]` |
| **3.2** | `analysis/diff_engine.rs` | Расчёт пошаговых и кумулятивных диффов | `[ ]` |
| **3.3** | `analysis/code_layers.rs` | Слои L0, L1 и Anti-Slop (поиск заглушек и моков) | `[ ]` |
| **3.4** | `analysis/behavior.rs` | Стагнация, L3 (тесты), L4 (мысли vs действия), Swarm | `[ ]` |
| **3.5** | `DiagnosticsPanel.tsx` | Таблица аудита отчёта в UI и Радар (**MVP-2**) | `[ ]` |
| **4.1** | `analysis/timetravel.rs` | Восстановление состояния на шаге `1..N` | `[ ]` |
| **4.2** | `DiffViewer.tsx` | Просмотрщик диффов и скруббер времени | `[ ]` |
| **5.1** | `streaming/` | Живое наблюдение за `.db-wal` и 16 мс батчер | `[ ]` |
| **5.2** | `engine/telemetry.rs` | Честная телеметрия токенов и `gen_metadata` | `[ ]` |
| **6.1** | `interfaces/exporter.rs` | Экспорт досье ревизии (JSON/MD/HTML + SHA-256) | `[ ]` |
| **6.2** | `interfaces/mcp_server.rs` | Read-Only MCP сервер для автоматической ревизии | `[ ]` |
| **6.3** | `desktop/` + Release | Системный трей, уведомления, окна и релизная сборка | `[ ]` |
