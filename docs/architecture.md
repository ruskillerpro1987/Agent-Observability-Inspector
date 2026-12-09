# Архитектура AOI

Этот документ описывает реальное устройство **Agent Observability Inspector (AOI)**, связи между его частями и форматы данных, которыми они обмениваются.

> [!NOTE]
> Код проверен вживую на Windows и Node.js 24 (более старые версии Node.js, а также macOS и Linux вживую не проверялись).

Смежные документы для разработчика:
- [Записи решений](decisions/README.md) — почему правила проверок, вердикты и формат MCP устроены именно так и что сломается при попытке сделать иначе.
- [Формат базы Antigravity](ANTIGRAVITY_DB_PARSING_SPEC.md) — какие таблицы, бинарные поля и статусы AOI читает из баз `.db` и какие ограничения у разбора есть сейчас.

---

## 1. Общая схема и поток данных

```mermaid
flowchart TD
    DB["Базы сессий Antigravity (.db)<br/>и conversation_summaries.db"] --> ENG["Движок чтения на Rust<br/>(src-tauri/src/engine,<br/>только чтение через snapshot)"]
    ENG --> DUMP["Утилита aoi_dump<br/>(src-tauri/src/bin/aoi_dump.rs)"]
    ENG --> IPC["IPC-команды Tauri<br/>(src-tauri/src/interfaces,<br/>src-tauri/src/analysis/timetravel.rs)"]

    DUMP -->|"JSON SessionDetailsDto (stdout)"| MCP["MCP-сервер AOI<br/>(scripts/aoi_mcp.mjs)"]
    DUMP -->|"JSON SessionDetailsDto (stdout)"| CLI["CLI-аудит<br/>(scripts/aoi_audit.mjs)"]

    MCP -->|"вызов подпроцесса для audit_session"| CLI
    MCP --> AN["Аналитический слой TypeScript<br/>(src/analysis)"]
    CLI --> AN
    CLI -->|"только чтение (--repo)"| REPO["Чтение git-репозитория<br/>(scripts/repo_reader.mjs)"]

    IPC -->|"Tauri invoke"| UI["Окно AOI на React<br/>(src/App.tsx, src/components)"]
    UI --> AN

    MCP <-->|"JSON-RPC 2.0 / NDJSON (stdin/stdout)"| AG["Google Antigravity<br/>(оркестратор)"]
```

У AOI один общий движок декодирования баз на Rust (`src-tauri/src/engine`) и один общий слой проверок на TypeScript (`src/analysis`). Поверх них работают три интерфейса:

1. **MCP-сервер** (`scripts/aoi_mcp.mjs`) — основной режим для агента-оркестратора.
2. **Окно приложения** (`src/App.tsx` + `src-tauri/src/lib.rs`) — визуальный инспектор и демо-стенд (`src/demo`).
3. **Командная строка** (`scripts/aoi_audit.mjs`) — автономный аудит файла `.db` или JSON шагов.

Отдельно в каталоге `scripts/` живёт **конвейер приёмки разработки** самого AOI (`scripts/evidence.mjs`, `scripts/verify_task.mjs` и др.) — он не участвует в работе пользователя, а контролирует тесты, мутации и коммиты при развитии проекта.

---

## 2. Части системы

### 2.1. Движок чтения базы (`src-tauri/src/engine`, `src-tauri/src/domain`)

Отвечает за безопасное чтение баз Antigravity без их изменения:

- **Снимок и чтение SQLite (`src-tauri/src/engine/db_reader.rs`):** оригинальный файл `.db` не открывается напрямую — движок копирует его (и при наличии рядом `-wal`/`-shm`) во временную папку и открывает копию в режиме только чтения (`SQLITE_OPEN_READ_ONLY | SQLITE_OPEN_NO_MUTEX`). При временной блокировке живой базы делает до 5 попыток с задержкой 50–400 мс. Благодаря этому AOI не меняет время изменения оригинала и не оставляет рядом побочных файлов.
- **Декодирование Protobuf и шагов (`src-tauri/src/engine/proto_wire.rs`, `src-tauri/src/engine/step_decoder.rs`):** разбирает бинарные `step_payload` без эвристической рекурсии, связывает вызовы инструментов и их результаты строго по `call_id`, извлекает мысли, финальные ответы, диапазоны чтения файлов и коды выхода команд.
- **Дополнительные данные сессии:**
  - `src-tauri/src/engine/extras_decoder.rs` — сообщения между агентами, системные уведомления, чекпоинты и отчёт о нераспознанных структурах.
  - `src-tauri/src/engine/subagent_links.rs` — сборка связок «оркестратор ↔ саб-агенты» (задания, инструкции, отчёты, шаг остановки, краткая сводка дочерней базы).
  - `src-tauri/src/engine/telemetry.rs` — телеметрия моделей: токены, оценка окна контекста, повторные попытки и запуски.
  - `src-tauri/src/engine/session_rules.rs` — разбор блока `<user_rules>` из `gen_metadata` (какие правила Antigravity подставил агенту, какие не влезли в бюджет и какие были условными).
  - `src-tauri/src/engine/discovery.rs` и `src-tauri/src/engine/summaries.rs` — поиск всех сессий в каталоге Antigravity, построение дерева «родитель → сабы» и чтение `conversation_summaries.db`.
  - `src-tauri/src/engine/logs_reader.rs` — потоковое чтение `transcript_full.jsonl` и логов фоновых задач.
- **Доменные модели (`src-tauri/src/domain` и `src/types`):** общие структуры описаны в Rust (`src-tauri/src/domain/types.rs`, `src-tauri/src/domain/honesty.rs`, `src-tauri/src/domain/errors.rs`) и зеркально отражены в TypeScript (`src/types/domain.ts`, `src/types/sessions.ts`, `src/types/telemetry.ts`, `src/types/timetravel.ts`).

### 2.2. Утилита `aoi_dump` (`src-tauri/src/bin/aoi_dump.rs`)

Минимальный консольный мост между Rust-движком и Node.js:

- Принимает ровно один аргумент — путь к файлу `.db`.
- Вызывает `open_session_db_from_path` (`src-tauri/src/interfaces/session_ipc.rs`) и печатает в `stdout` один JSON-объект `SessionDetailsDto`.
- Коды выхода: `0` — успех; `1` — ошибка чтения базы или сериализации (текст ошибки в `stderr`); `2` — неверное число аргументов (`usage: aoi_dump <path.db>`).

### 2.3. Слой проверок на TypeScript (`src/analysis`)

Чистые модули анализа, которые одинаково работают в MCP-сервере, CLI и окне AOI:

- **Базовый аудит и сверка отчёта (`src/analysis/audit.ts`, `src/analysis/auditConfig.ts`, `src/analysis/callPairing.ts`, `src/analysis/claimChecks.ts`, `src/analysis/loadedClaims.ts`, `src/analysis/autoRules.ts`, `src/analysis/findings.ts`, `src/analysis/paths.ts`):** проверяет нарушения (выход за пределы проекта, запрещённые команды, запись в защищённые файлы), прогоны тестов, коммиты и заявления из финального ответа агента.
- **Специализированные модули:**
  - `src/analysis/processChecks.ts` — проверка процесса разработки по правилам проекта (`scripts/evidence.config.json`, сверка хешей, гейты, мутации, `capture_evidence`, `verify_task`).
  - `src/analysis/codeLayers.ts` — поиск заглушек, пустых `catch`, перехвата по тексту ошибки (`catch_by_message`), отключённых и фиктивных тестов в записанных файлах кода.
  - `src/analysis/behavior.ts` — детектирование зацикливания, длинных серий только чтения, повторяющихся мыслей, пустых ходов и повторных сбросов журнала.
  - `src/analysis/integrity.ts` — проверка целостности журналов доказательств и заявлений о мутациях.
  - `src/analysis/repoCheck.ts` — сверка коммитов, хешей файлов верификатора и логов `RUN-N` с реальным git-репозиторием.
  - `src/analysis/telemetryReport.ts` — форматирование отчёта телеметрии.
- **Проверка саб-агентов оркестратора (`src/analysis/subagentCheck.ts`, `src/analysis/subagentSummary.ts`, `src/analysis/orchestratorReview.ts`, `src/analysis/mcpSubagents.ts`):** сверяет отчёты сабов (в свободной форме или по контракту блока `aoi-report`) с фактами их баз (и сабов следующего уровня), вычисляет вердикты, сигналы и сводку `summary`.
- **Маскировка секретов и экспорт (`src/analysis/secretMask.ts`, `src/analysis/auditExport.ts`, `src/analysis/auditCli.ts`):** скрывает ключи и токены перед выдачей наружу и формирует отчёты в Markdown или JSON (`aoi.audit.v1`).

### 2.4. Командная строка (`scripts/aoi_audit.mjs`, `scripts/repo_reader.mjs`)

- Запускается через `npm run aoi:audit` или `node scripts/aoi_audit.mjs`.
- Подключает `registerHooks` из `node:module` для импорта `.ts`-файлов из `src/analysis` без отдельной сборки (требуется **Node.js 24 или новее** — проверено на Node.js 24; более старые версии не проверялись).
- Читает входные данные либо через `aoi_dump` (порядок поиска: `AOI_DUMP_BIN`, `release`, `debug`, иначе `cargo run`), либо напрямую из JSON через `--steps-json`.
- При флаге `--repo` использует `scripts/repo_reader.mjs` (типы в `scripts/repo_reader.d.mts`), который открывает git только на чтение (`--no-optional-locks`, без сетевых обращений).

### 2.5. MCP-сервер (`scripts/aoi_mcp.mjs`, `src/analysis/mcpServer.ts`)

- Запускается Google Antigravity по настройке в `~/.gemini/config/mcp_config.json` (или локально через `npm run aoi:mcp`).
- Как и CLI, использует `registerHooks` из `node:module` (Node.js 24+) для прямого импорта `src/analysis/mcpServer.ts`.
- Поддерживает протокол MCP поверх JSON-RPC 2.0 (`NDJSON` через `stdin`/`stdout`), версии протокола `2024-11-05`, `2025-03-26`, `2025-06-18`, `2025-11-25` (по умолчанию `2025-11-25`).
- Папка сессий по умолчанию: `~/.gemini/antigravity/conversations` (`scripts/aoi_mcp.mjs`).
- Предоставляет 7 read-only инструментов (`audit_session`, `list_sessions`, `list_subagents`, `check_subagent`, `check_all_subagents`, `get_steps`, `report_aoi_mistake`).
- Для `audit_session` запускает дочерний процесс `scripts/aoi_audit.mjs` (таймаут 600 с); для инструментов сабов и шагов вызывает `aoi_dump` через `resolveDumpCommand` (таймаут 120 с, при превышении возвращает ошибку `aoi_dump не ответил за 120 с`). Секреты маскируются всегда, строки длиннее `max_chars` (по умолчанию 2000, предел `100..20000`) обрезаются с пометкой `…[+N]`.

### 2.6. Окно приложения (React + Tauri) и демо-стенд

- **Интерфейс (`src/App.tsx`, `src/components`, `src/store`, `src/theme`):** React 19, TypeScript, Zustand (`src/store/useSessionStore.ts`, `src/store/useLayoutStore.ts`), виртуализация ленты шагов (`@tanstack/react-virtual` в `src/components/stream/StepStream.tsx`), светлая/тёмная/системная темы (`src/theme/useThemeEffect.ts`).
- **Связь с Rust (`src/services/ipcClient.ts`, `src-tauri/src/lib.rs`, `src-tauri/src/interfaces`):** фронтенд вызывает зарегистрированные IPC-команды Tauri:
  - `list_antigravity_sessions`, `load_session_details`, `open_session_db`, `load_subagent_sessions` (`src-tauri/src/interfaces/session_ipc.rs`);
  - `get_timetravel_snapshot` (`src-tauri/src/interfaces/timetravel_ipc.rs` + `src-tauri/src/analysis/timetravel.rs`, с кэшем загруженных сессий `LoadedSessionCache`);
  - `read_project_rules`, `read_commit_files`, `set_window_theme`, `window_control`, `get_system_status` (`src-tauri/src/interfaces/ipc_commands.rs`).
- **Демо-стенд (`src/demo/index.html`, `src/demo/demoMain.ts`, `src/demo/demoBackend.ts`):** подменяет Tauri IPC через `mockIPC` записанными данными `tests/fixtures/demo/aoi_demo.json`, открывается в обычном браузере по `npm run demo` и не попадает в основную сборку (`vite.config.ts` / `index.html`).

### 2.7. Конвейер приёмки разработки (`scripts/`)

Скрипты контроля качества самого репозитория AOI (регламент в `PROJECT_RULES.md`):

- `scripts/evidence.mjs` и `scripts/_evidence_lib.mjs` — запускают проверочные команды и записывают их вывод с SHA-256 в `artifacts/test-evidence/RUN_LOG.md` и `artifacts/test-evidence/runs/`.
- `scripts/require_evidence.mjs` — блокирует прямой запуск `npm test` в обход `scripts/evidence.mjs`.
- `scripts/capture_evidence.mjs` и `scripts/count_tests.mjs` — формируют и проверяют канонические файлы результатов (`UNIT_RESULTS.md`, `RUST_RESULTS.md`).
- `scripts/mutation_check.mjs` — проверяет чувствительность тестов реальными мутациями исходного кода (`KILLED` / `SURVIVED`).
- `scripts/check_roles.mjs` и `scripts/roles.config.json` — проверяют разделение ролей (`orchestrator`, `tester`, `builder`, `auditor`) по истории коммитов git.
- `scripts/fixture_sidecars.mjs` — очищает и контролирует файлы-спутники `-wal`/`-shm` у эталонных `.db` в фикстурах.
- `scripts/verify_task.mjs` и `scripts/evidence.config.json` — единый гейт приёмки задачи (`TASK DONE` / `TASK NOT DONE`).

---

## 3. Форматы данных между частями

| Граница | Формат | Ключевые поля |
|---|---|---|
| `aoi_dump` → `scripts/aoi_mcp.mjs` / `scripts/aoi_audit.mjs` | Одна строка JSON (`SessionDetailsDto`, `src-tauri/src/interfaces/session_ipc.rs`) | `cascade_id`, `trajectory`, `parent_cascade_id`, `parent_missing`, `workspace_uri`, `session_rules`, `step_count`, `steps`, `telemetry`, `extras`, `subagents` |
| Google Antigravity ↔ `scripts/aoi_mcp.mjs` | NDJSON: JSON-RPC 2.0 (по одному объекту на строку в `stdin`/`stdout`, `src/analysis/mcpServer.ts`) | Запросы `initialize`, `ping`, `tools/list`, `tools/call`; ответы инструментов с `content: [{ type: "text", text }]` и `isError` |
| `scripts/aoi_audit.mjs` → `audit_session` / пользователь | Текст Markdown или JSON схемы `aoi.audit.v1` (`src/analysis/auditExport.ts`) + код выхода (`src/analysis/auditCli.ts`) | Коды выхода: `0` чисто, `1` предупреждения, `2` нарушения, `64` ошибка параметров, `66` ошибка входных данных |
| Rust (`src-tauri/src/interfaces`) ↔ React (`src/services/ipcClient.ts`) | JSON-объекты команд Tauri `invoke` | `SessionListDto`, `SessionDetailsDto`, `SubagentLoadDto`, `SessionSnapshot` (Time-Travel), правила проекта и списки файлов коммитов; ошибки в виде `{ code, message }` |

---

## 4. Ключевые принципы

1. **Только чтение исходных данных:** базы `.db` читаются через временный snapshot в режиме только чтения (`SQLITE_OPEN_READ_ONLY`) (`src-tauri/src/engine/db_reader.rs`), git при `--repo` открывается с `--no-optional-locks` (`scripts/repo_reader.mjs`), MCP-инструменты имеют `readOnlyHint: true` (`src/analysis/mcpServer.ts`).
2. **Явные ошибки без подмен (Fail Loudly):** битый SQLite, некорректный Protobuf, неверный JSON или нарушенные параметры возвращают явную ошибку с диагностикой, а не тихие значения по умолчанию.
3. **Защита секретов:** в отчётах аудита (по умолчанию) и в ответах MCP-сервера (всегда) ключи и токены маскируются модулем `src/analysis/secretMask.ts`.

---

## 5. Карта файлов

Ниже перечислен каждый исходный файл кода проекта (`.ts`, `.tsx`, `.rs`, `.mjs` в `src/`, `src-tauri/src/`, `scripts/`, без тестов и файлов объявлений типов `*.d.ts`).

### src

- `src/App.tsx` — корневой компонент окна AOI: собирает верхнюю шапку с кнопками панелей и переключением темы, левую боковую панель, рабочую область сессии, правый инспектор, строку состояния и горячие клавиши `Ctrl+B` / `Ctrl+Shift+B` (см. раздел 2.6).
- `src/main.tsx` — точка входа фронтенда: монтирует React-приложение `src/App.tsx` в элемент `#root` через `renderApp`.
- `src/multiply.mjs` — учебная функция умножения `multiply(a, b)` из базового каркаса smoke-тестов проекта.
- `src/sum.mjs` — учебная функция сложения `sum(a, b)` из базового каркаса smoke-тестов проекта.

### src/analysis

- `src/analysis/audit.ts` — ядро аудита одной сессии (`buildAuditPacket`, `extractFileAccesses`, `extractCommands`, `parseTestSummary`, `parseCaptureSummaryLines`): проверяет выходы за пределы проекта, запрещённые команды, защищённые файлы, прогоны тестов, коммиты и сверку заявлений финального ответа (см. раздел 2.3).
- `src/analysis/auditCli.ts` — разбор флагов командной строки (`parseCliArgs`), сбор общих входов из базы и диска (`applySessionInputs`, в том числе пропуск `<user_rules>` для веток `btw` и проверка наличия `scripts/evidence.mjs`) и запуск аудита `runAuditCli` для `scripts/aoi_audit.mjs` и окна AOI.
- `src/analysis/auditConfig.ts` — разбор текстовых списков разрешённых путей и обязательных действий (`parseRequiredActions`) и сборка `AuditConfig` (`makeAuditConfig`) для CLI и UI.
- `src/analysis/auditExport.ts` — форматирование `AuditPacket` в Markdown (`auditToMarkdown`) и JSON схемы `aoi.audit.v1` (`auditToJson`) с маскировкой секретов и эвристикой корня проекта `guessWorkspaceRoot`.
- `src/analysis/autoRules.ts` — определение автоматически подгружаемых Antigravity правил (`isAlwaysOnRule`, `autoLoadedRulePaths`, `injectedRulePaths`) и сборка `RuleReader` из ответа IPC (`ruleReaderFromFiles`) для `src/analysis/auditCli.ts` и `src/components/audit/useAuditState.ts`.
- `src/analysis/behavior.ts` — анализ поведенческих аномалий (`analyzeBehavior`): зацикливание вызовов (`repeat_loop`), длинные серии чтения (`read_only_stretch`), повторяющиеся мысли (`repeated_thoughts`), пустые ходы (`empty_turns`) и сбросы журнала (`evidence_reset`).
- `src/analysis/callPairing.ts` — детерминированное связывание вызовов инструментов и их результатов по паре `(call_id, tool_name)` (`pairCalls`) для всех модулей `src/analysis`.
- `src/analysis/claimChecks.ts` — очистка текста отчёта от блоков кода и вставленных отчётов AOI (`stripQuotedText`, `isQuotedSectionMention`, `claimLines`) перед извлечением заявлений в `src/analysis/audit.ts` и `src/analysis/processChecks.ts`.
- `src/analysis/codeLayers.ts` — статический анализ записанного агентом кода (`analyzeCode`, `CODE_RULES`): ищет заглушки, пустые `catch`, перехват по тексту ошибки (`catch_by_message`), отключение и ослабление тестов и константные возвраты (`const_return`) для `src/analysis/audit.ts` и `src/analysis/subagentCheck.ts`.
- `src/analysis/findings.ts` — сбор технических проблем выполнения (`findIssues`: ошибки и отмены шагов, падения команд, циклы вызовов, вызовы без результата, отсутствие финального ответа) и расчёт тяжести по шагам для `src/analysis/audit.ts` и UI.
- `src/analysis/integrity.ts` — проверка целостности доказательств (правка журналов `RUN_LOG` / `*_RESULTS.md` в обход скриптов, повторное использование номеров мутаций, расхождения описаний и скрытые выжившие мутации) для `src/analysis/audit.ts`.
- `src/analysis/loadedClaims.ts` — разбор и проверка строк «Загружено: …» в отчёте агента с учётом диапазонов чтения, глобов папок и автоправил для `src/analysis/audit.ts`.
- `src/analysis/mcpServer.ts` — протокол JSON-RPC 2.0 / MCP (`MCP_TOOLS`, `buildAuditArgv`, `handleMcpMessage`, `handleMcpLine`): описания и маршрутизация всех 6 read-only инструментов сервера для `scripts/aoi_mcp.mjs` (см. раздел 2.5).
- `src/analysis/mcpFeedback.ts` — обработчик MCP-инструмента `report_aoi_mistake`: черновик сообщения об ошибке AOI (версия и коммит AOI, пояснения агента, до 5 шагов сессии; секреты скрыты, папка проекта и домашняя папка заменены на `<PROJECT>` и `<HOME>`). Файл не пишет: черновик сохраняет агент, отправляет человек.
- `src/analysis/mcpSubagents.ts` — обработчики MCP-инструментов `list_subagents`, `check_subagent`, `check_all_subagents` и `get_steps`, загрузка баз сабов и их сабов-посредников, маскировка секретов и обрезка длинных строк (`limitStrings`).
- `src/analysis/orchestratorReview.ts` — сборка сводной проверки оркестратора (`buildOrchestratorReview`, `neededDelegateIds`) по его саб-агентам и хронологии событий для вкладки «Сабы» окна AOI.
- `src/analysis/paths.ts` — нормализация путей и URI (`normalizePath`, `pathKey`), проверка принадлежности корню (`isInside`, `relativeTo`) и сопоставление масок (`matchesGlob`) для модулей аудита.
- `src/analysis/processChecks.ts` — проверка соблюдения процесса разработки (`checkProcess`, `parseProcessRules`, `parseTestPatterns`, `evidenceRunExitCodes`, `taskRole`): сверка хешей, гейты через `evidence.mjs`, мутации, `capture_evidence`, `verify_task`, замеры UI и обязательные разделы отчёта.
- `src/analysis/repoCheck.ts` — сверка коммитов, хешей файлов верификатора и записей `RUN-N` с реальным git-репозиторием через интерфейс `RepoReader` (`scripts/repo_reader.mjs`) при флаге `--repo`.
- `src/analysis/secretMask.ts` — маскировка приватных ключей, паролей в URL, Bearer-токенов, известных форматов API-ключей и именованных секретов (`maskSecrets`, `maskDeep`) для `src/analysis/auditExport.ts`, `src/analysis/auditCli.ts` и `src/analysis/mcpSubagents.ts`.
- `src/analysis/subagentCheck.ts` — сверка отчётов саб-агента с фактами его базы (`checkSubagent`, `reportClaimSources`): строгий разбор блока `aoi-report` (и замороженный разбор текста без контракта), проверка файлов, команд, тестов, коммитов, делегирования сабам посредника, сигналов и вычисление вердикта.
- `src/analysis/subagentSummary.ts` — агрегация результатов проверки сабов (`subagentNeedsAttention`, `summarizeSubagentChecks`) в сводку `SubagentsSummary` (`needs_attention`, `attention_ids`, `attention`, `by_verdict`, `by_signal`) для `src/analysis/mcpSubagents.ts` и `src/analysis/orchestratorReview.ts`.
- `src/analysis/telemetryReport.ts` — форматирование телеметрии модели `SessionTelemetry` в раздел Markdown (`formatTelemetryMarkdown`) для `src/analysis/auditCli.ts` при флаге `--telemetry`.

### src/components/audit

- `src/components/audit/AuditPanel.tsx` — вкладка «Аудит» окна AOI: отображает вердикт, настройки проверки, разделы находок (свёрнутые без замечаний и строку «Пусто: …»), переходы к шагам и экспорт отчёта в Markdown/JSON.
- `src/components/audit/MarkedText.tsx` — отображение строк проверок с префиксами `✔ `, `✘ `, `? ` в виде значков Codicons с сохранением символа для копирования и программ чтения экрана в `src/components/audit/AuditPanel.tsx` и `src/components/subagents/SubagentsPanel.tsx`.
- `src/components/audit/useAuditState.ts` — React-хук состояния аудита сессии: подгружает правила проекта и файлы коммитов через `src/services/ipcClient.ts`, собирает входы через `applySessionInputs` и вычисляет `AuditPacket` для `src/components/session/SessionPane.tsx` и `src/components/audit/AuditPanel.tsx`.
- `src/components/audit/verdictLabels.ts` — общие подписи (`VERDICT_LABELS`) и значки (`VERDICT_ICONS`) вердиктов аудита для `src/components/audit/AuditPanel.tsx` и `src/components/session/viewBadges.tsx`.

### src/components/diff

- `src/components/diff/DiffViewer.tsx` — просмотр одного файла в Time-Travel: рисует построчный дифф через `src/components/diff/lineDiff.ts`, список частичных правок (`Partial`) или список конфликтов (`Conflict`) внутри `src/components/diff/FilesPanel.tsx`.
- `src/components/diff/FilesPanel.tsx` — вкладка «Файлы» (Time-Travel): запрашивает снимки через `getTimeTravelSnapshot` (`src/services/ipcClient.ts`), показывает статус гейтов, список изменённых файлов и сравнение с предыдущим или выбранным шагом.
- `src/components/diff/TimeTravelBar.tsx` — панель навигации по шагам (ползунок и кнопки «В начало / Назад / Вперёд / В конец») для `src/components/diff/FilesPanel.tsx`.
- `src/components/diff/lineDiff.ts` — алгоритм построчного сравнения текстов Майерса (`lineDiff`) с ограничением `MAX_DIFF_LINES` и учётом завершающего перевода строки для `src/components/diff/DiffViewer.tsx` и `src/components/diff/FilesPanel.tsx`.

### src/components/inspector

- `src/components/inspector/AnsiText.tsx` — React-компонент цветного вывода терминала с учётом текущей темы (`useResolvedTheme`) и обрезкой по длине (`truncateSpans`) для `src/components/inspector/StepInspector.tsx`.
- `src/components/inspector/StepInspector.tsx` — правая панель инспектора выбранного шага с четырьмя вкладками («Обзор», «Размышления», «Вызовы», «Результат») и переходом к парному шагу вызова/результата.
- `src/components/inspector/ansi.ts` — парсер ANSI SGR escape-последовательностей (`parseAnsi`) и очистка текста от ANSI-кодов (`stripAnsi`) для `src/components/inspector/AnsiText.tsx` и модулей анализа.
- `src/components/inspector/ansiColors.ts` — светлая и тёмная палитры 16 базовых ANSI-цветов (`ANSI_PALETTE`) и преобразование 256-цветных кодов xterm в CSS (`ansiColorToCss`) для `src/components/inspector/AnsiText.tsx`.

### src/components/session

- `src/components/session/SessionPane.tsx` — центральная панель открытой сессии: свёртываемые сведения, телеметрия, переключение вкладок («Лента», «Аудит», «Файлы», «Сабы») с метками, навигация по проблемным шагам и переход к родительской сессии.
- `src/components/session/viewBadges.tsx` — вычисление и отображение компактных значков-меток (`auditBadge`, `subagentsBadge`, `ViewBadgeMark`) на вкладках «Аудит» и «Сабы» в `src/components/session/SessionPane.tsx`.

### src/components/shell

- `src/components/shell/Icon.tsx` — типизированный перечень используемых значков Codicons (`ICON_NAMES`) и компонент `<Icon />` для всего интерфейса.
- `src/components/shell/ResizeHandle.tsx` — перетаскиваемый мышью и управляемый с клавиатуры вертикальный разделитель ширины левой и правой панелей в `src/App.tsx`.
- `src/components/shell/WindowControls.tsx` — собственные кнопки управления окном (свернуть, развернуть/восстановить, закрыть) и хук перетаскивания за шапку (`useWindowDrag`) через Tauri-команду `window_control` для `src/App.tsx`.
- `src/components/shell/format.ts` — склонение слова «шаг» (`pluralSteps`) и форматирование текста нижней строки состояния (`statusBarText`) для `src/App.tsx`.

### src/components/sidebar

- `src/components/sidebar/SessionSidebar.tsx` — левая боковая панель списка сессий: загрузка списка, поиск, фильтр по проекту, сортировка, открытие отдельного файла `.db` через диалог и вывод проблем сканирования.
- `src/components/sidebar/SubagentTree.tsx` — интерактивное дерево корневых сессий и их саб-агентов с раскрытием веток и отображением заголовка, проекта, времени, размера и состояния саба для `src/components/sidebar/SessionSidebar.tsx`.
- `src/components/sidebar/formatBytes.ts` — форматирование размера файла базы данных в байтах, килобайтах и мегабайтах (`formatBytes`) для `src/components/sidebar/SubagentTree.tsx`.
- `src/components/sidebar/sessionTree.ts` — построение иерархического дерева сессий (`buildSessionTree`) и вычисление цепочки предков (`ancestorIds`) для `src/components/sidebar/SubagentTree.tsx` и `src/components/sidebar/sessionView.ts`.
- `src/components/sidebar/sessionView.ts` — фильтрация, сортировка, определение заголовка/проекта/времени сессии и форматирование даты (`buildSessionView`) для `src/components/sidebar/SessionSidebar.tsx` и `src/components/sidebar/SubagentTree.tsx`.

### src/components/stream

- `src/components/stream/ProblemNav.tsx` — панель «Проблемные шаги» над лентой: подсчёт ошибок и отмен (`collectProblemSteps`), циклический переход к предыдущей/следующей проблеме (`adjacentProblem`) и фильтр «Только проблемы» для `src/components/session/SessionPane.tsx`.
- `src/components/stream/StepCard.tsx` — подробная карточка шага и общие функции подписей/тонов статусов (`stepTypeLabel`, `statusLabel`, `statusTone`, `exitCodeTone`) для `src/components/inspector/StepInspector.tsx`.
- `src/components/stream/StepRow.tsx` — компактная строка одного шага фиксированной высоты в виртуализированной ленте `src/components/stream/StepStream.tsx` со значком типа, сводкой и пометкой проблемы.
- `src/components/stream/StepStream.tsx` — виртуализированная лента шагов на `@tanstack/react-virtual` с автопрокруткой к выбранному шагу и режимом фильтрации только проблемных шагов для `src/components/session/SessionPane.tsx`.
- `src/components/stream/stepFormat.ts` — константы предпросмотра (`RESULT_PREVIEW_LIMIT`, `PRE_MAX_HEIGHT`) и форматирование аргументов инструмента (`formatArgument`) для `src/components/stream/StepCard.tsx` и `src/components/inspector/StepInspector.tsx`.
- `src/components/stream/stepSummary.ts` — построение короткой однострочной сводки шага (`summaryOf`), индексов парных вызовов/результатов (`buildCallIndex`, `buildResultIndex`) и определение проблемности шага (`stepProblem`) для ленты и инспектора.

### src/components/subagents

- `src/components/subagents/SubagentsPanel.tsx` — вкладка «Сабы» в окне AOI: показывает сводку проверки оркестратора, карточки саб-агентов с их заявлениями, сигналами, фактами и переходами в шаги оркестратора и саба.
- `src/components/subagents/subagentsView.ts` — преобразование `OrchestratorReview` в модель отображения вкладки «Сабы» (`buildSubagentsView`, русские подписи вердиктов, сигналов и источников заявлений) для `src/components/subagents/SubagentsPanel.tsx` и `src/components/session/viewBadges.tsx`.
- `src/components/subagents/useOrchestratorReview.ts` — React-хук ленивой загрузки баз саб-агентов и расчёта `OrchestratorReview` через `src/services/orchestratorReviewLoader.ts` для `src/components/session/SessionPane.tsx`.

### src/components/telemetry

- `src/components/telemetry/TelemetryHeader.tsx` — компактный блок телеметрии в шапке сессии: модели, счётчики токенов, оценка контекста, сжатия и причины завершения запусков с кнопками перехода к шагам для `src/components/session/SessionPane.tsx`.
- `src/components/telemetry/format.ts` — группировка разрядов неотрицательных целых чисел неразрывным пробелом (`formatCount`) для `src/components/telemetry/TelemetryHeader.tsx`.

### src/demo

- `src/demo/demoBackend.ts` — обработчик подмены Tauri IPC (`createDemoBackend`, `parseDemoData`) поверх записанных данных `tests/fixtures/demo/aoi_demo.json` для запуска демо-стенда без Rust-бэкенда (см. раздел 2.6).
- `src/demo/demoMain.ts` — точка входа демо-стенда: подключает `mockIPC` с `src/demo/demoBackend.ts`, устанавливает заголовок окна и загружает `src/main.tsx`.

### src/services

- `src/services/ipcClient.ts` — типизированный клиент IPC-команд Tauri (`invoke`) и диалога выбора `.db` с нормализацией ошибок (`IpcCommandError`) и валидацией снимков Time-Travel для сторов и хуков фронтенда.
- `src/services/orchestratorReviewLoader.ts` — двухэтапная загрузка баз сабов и сабов посредников через `load_subagent_sessions` и сборка `OrchestratorReview` (`loadOrchestratorReview`) для `src/components/subagents/useOrchestratorReview.ts`.

### src/store

- `src/store/useLayoutStore.ts` — Zustand-стор раскладки окна (тема, ширина и сворачивание боковых панелей, состояние блока «Сведения») с сохранением в `localStorage` под ключом `aoi.layout.v1`.
- `src/store/useSessionStore.ts` — Zustand-стор списка сессий, выбранной сессии или открытого файла `.db`, текущего шага, открытой вкладки и переходов между связанными сессиями с защитой от гонок запросов по эпохам.

### src/theme

- `src/theme/themes.ts` — токены светлой и тёмной тем (`THEMES`), расчёт контрастности (`contrastRatio`), выбор активной темы (`resolveTheme`) и установка CSS-переменных `--aoi-*` (`applyTheme`).
- `src/theme/useResolvedTheme.ts` — React-хук вычисления итоговой темы (`'light'` | `'dark'`) с подпиской на системную схему `prefers-color-scheme` для `src/components/inspector/AnsiText.tsx`.
- `src/theme/useThemeEffect.ts` — React-хук применения темы к `document.documentElement` и синхронизации темы нативного окна Tauri через команду `set_window_theme` для `src/App.tsx`.

### src/types

- `src/types/domain.ts` — TypeScript-зеркало сериализуемых доменных типов шага (`TrajectoryMeta`, `StepType`, `FileReadRange`, `ToolCallInfo`, `ToolResultInfo`, `DecodedStep`, `AnalysisStatus`, `FileCoverageStatus`), соответствующее `src-tauri/src/domain/types.rs` и `src-tauri/src/domain/honesty.rs`.
- `src/types/sessions.ts` — TypeScript-типы списка и деталей сессии, правил `<user_rules>`, сводок `ConversationInfo` и связок саб-агентов (`SubagentLinks`), соответствующие DTO в `src-tauri/src/interfaces/session_ipc.rs`.
- `src/types/telemetry.ts` — TypeScript-типы телеметрии моделей (`SessionTelemetry`, `ModelCall`, `TokenUsage`, `ContextWindow`, `ExecutionRun`), соответствующие `src-tauri/src/engine/telemetry.rs`.
- `src/types/timetravel.ts` — TypeScript-типы снимка Time-Travel (`TimeTravelSnapshot`, `SessionSnapshot`, `FileSnapshot`) и строгий парсер ответа IPC (`parseTimeTravelSnapshot`) для `src/services/ipcClient.ts`.

### src-tauri/src

- `src-tauri/src/lib.rs` — сборка Tauri-приложения: регистрация плагина диалогов, кэша `LoadedSessionCache`, всех 10 IPC-команд и отключение системных декораций окна (`set_decorations(false)`) для собственной шапки.
- `src-tauri/src/main.rs` — бинарная точка входа настольного приложения, делегирующая запуск функции `run()` из `src-tauri/src/lib.rs`.

### src-tauri/src/analysis

- `src-tauri/src/analysis/mod.rs` — объявление модуля `timetravel` и подключение его встроенных тестовых модулей.
- `src-tauri/src/analysis/timetravel.rs` — детерминированная реконструкция состояния файлов (`Full`, `Partial`, `Conflict`) и статусов проверочных гейтов на произвольный шаг сессии (`build_snapshot`) для `src-tauri/src/interfaces/timetravel_ipc.rs`.

### src-tauri/src/bin

- `src-tauri/src/bin/aoi_dump.rs` — консольная утилита `aoi_dump`: читает указанный файл `.db` через `open_session_db_from_path` и выводит `SessionDetailsDto` одной строкой JSON в `stdout` для `scripts/aoi_mcp.mjs` и `scripts/aoi_audit.mjs` (см. раздел 2.2).

### src-tauri/src/domain

- `src-tauri/src/domain/errors.rs` — типизированные доменные ошибки валидации (`DomainError`: `MissingField`, `InvalidRange`, `UnknownEnumValue`).
- `src-tauri/src/domain/honesty.rs` — перечисления честных статусов анализа (`AnalysisStatus`) и покрытия чтения файла (`FileCoverageStatus`).
- `src-tauri/src/domain/mod.rs` — реэкспорт публичных типов и ошибок доменного слоя.
- `src-tauri/src/domain/types.rs` — доменные структуры сессии и шага (`TrajectoryMeta`, `RawStepRow`, `RawGenMetadataRow`, `RawExecutorMetadataRow`, `StepType`, `FileReadRange`, `ToolCallInfo`, `ToolResultInfo`, `DecodedStep`).

### src-tauri/src/engine

- `src-tauri/src/engine/db_reader.rs` — безопасное чтение баз сессий `.db` через временный снимок и `SQLITE_OPEN_READ_ONLY` с повторными попытками (`read_session_db`, `read_session_identity`, `create_snapshot`, см. раздел 2.1 и [решение 0001](decisions/0001-read-only-session-db.md)).
- `src-tauri/src/engine/discovery.rs` — сканирование корней Antigravity, чтение дескрипторов саб-агентов в `brain/` и построение детерминированного графа сессий `SessionGraph` (`discover_sessions_with`).
- `src-tauri/src/engine/extras_decoder.rs` — декодирование входящих сообщений (`step_type = 101`), уведомлений об ошибках API (`step_type = 17`), контрольных сводок контекста (`step_type = 23`) и отчёта о незнакомых полях `DecodeReport` (`decode_extras`).
- `src-tauri/src/engine/logs_reader.rs` — потоковый разбор `transcript_full.jsonl` (`read_transcript_jsonl`, `latest_by_step_index`) и логов фоновых задач саб-агентов (`read_task_logs_dir`).
- `src-tauri/src/engine/mod.rs` — объявление всех модулей движка чтения и декодирования данных Antigravity.
- `src-tauri/src/engine/proto_wire.rs` — низкоуровневый декодер Protobuf wire-формата (`WireMessage::parse`, `WireField`, `WireError`) без эвристической рекурсии по вложенным сообщениям.
- `src-tauri/src/engine/session_rules.rs` — извлечение блока `<user_rules>…</user_rules>` из первой подходящей строки `gen_metadata` (`extract_session_rules`, `parse_user_rules`) в структуру `SessionRules`.
- `src-tauri/src/engine/step_decoder.rs` — декодирование шагов `steps.step_payload` (`decode_tool_calls`, `decode_steps`), связывание вызовов и результатов по `call_id`, разбор промптов, мыслей, финальных ответов, диапазонов чтения файлов и кодов выхода команд.
- `src-tauri/src/engine/subagent_links.rs` — связывание оркестратора с запущенными саб-агентами, их инструкциями, отчётами и остановками (`link_subagents`) и сбор краткой сводки дочерней базы (`summarize_child_db`).
- `src-tauri/src/engine/summaries.rs` — чтение таблицы `conversation_summaries` из `conversation_summaries.db` через временный снимок (`read_conversation_summaries`, `parse_summary_time`, `parse_workspace_uris`).
- `src-tauri/src/engine/telemetry.rs` — декодирование телеметрии модели из `gen_metadata` и `executor_metadata` (`decode_generator_row`, `decode_executor_row`, `build_session_telemetry`) с сохранением неразобранных строк в `undecoded`.

### src-tauri/src/interfaces

- `src-tauri/src/interfaces/ipc_commands.rs` — общие IPC-команды Tauri (`get_system_status`, `set_window_theme`, `window_control`, `read_project_rules`, `read_commit_files`) и тип ошибки `IpcError`.
- `src-tauri/src/interfaces/mod.rs` — объявление и реэкспорт модулей интерфейса Tauri.
- `src-tauri/src/interfaces/session_ipc.rs` — IPC-команды и DTO работы с сессиями (`list_antigravity_sessions`, `load_session_details`, `open_session_db`, `load_subagent_sessions`, `SessionDetailsDto`), связывающие движок `src-tauri/src/engine` с окном и `aoi_dump`.
- `src-tauri/src/interfaces/timetravel_ipc.rs` — кэш шагов текущей открытой сессии (`LoadedSessionCache`) и IPC-команда `get_timetravel_snapshot`, вызывающая `src-tauri/src/analysis/timetravel.rs`.

### scripts

- `scripts/_evidence_lib.mjs` — общая библиотека конвейера приёмки: запуск команд с записью в `RUN_LOG.md` и `runs/RUN-*.log`, файловые блокировки, разбор итогов тестовых раннеров (`parseTestOutput`) и сопоставление glob-масок.
- `scripts/aoi_audit.mjs` — продуктовый CLI-скрипт автономного аудита `.db` (через `aoi_dump`) или `--steps-json`, подключающий модули `src/analysis` через `registerHooks` и опционально `scripts/repo_reader.mjs` (см. раздел 2.4).
- `scripts/aoi_mcp.mjs` — продуктовый скрипт запуска MCP-сервера AOI поверх `stdin`/`stdout` (NDJSON), связывающий `src/analysis/mcpServer.ts` с `scripts/aoi_audit.mjs` и `aoi_dump` (см. раздел 2.5).
- `scripts/capture_evidence.mjs` — скрипт захвата канонических свидетельств (Фаза 2): проверяет чистоту дерева, запускает наборы тестов из `scripts/evidence.config.json`, обновляет `*_RESULTS.md` и вызывает `scripts/count_tests.mjs --check`.
- `scripts/check_roles.mjs` — проверка разделения ролей (`orchestrator`, `tester`, `builder`, `auditor`) по истории коммитов git, правилам `scripts/roles.config.json` и отсутствию оставшихся `CONTRACT-STUB`.
- `scripts/count_tests.mjs` — строгий подсчёт пройденных и упавших тестов и валидация шапок канонических файлов `artifacts/test-evidence/*_RESULTS.md`.
- `scripts/evidence.mjs` — обёртка запуска проверочных команд с логированием в `artifacts/test-evidence/RUN_LOG.md` и режимом сброса журнала `--reset`.
- `scripts/fixture_sidecars.mjs` — поиск и безопасная очистка (`--clean`) пустых файлов-спутников SQLite (`*.db-wal`, `*.db-shm`) в каталогах фикстур.
- `scripts/mutation_check.mjs` — мутационный аудит чувствительности тестов (`KILLED` / `SURVIVED` / `INVALID`) с резервным копированием и гарантированным откатом исходного файла.
- `scripts/repo_reader.mjs` — продуктовый модуль только-чтения git-репозитория (`createRepoReader`, `--no-optional-locks`, без сети) для сверки коммитов и хешей верификатора в `scripts/aoi_audit.mjs --repo`.
- `scripts/require_evidence.mjs` — сторож, завершающий прямой запуск `npm test` с ошибкой при отсутствии переменной `EVIDENCE_RUN` от `scripts/evidence.mjs`.
- `scripts/verify_task.mjs` — единый скрипт приёмки задачи (`TASK DONE` / `TASK NOT DONE`): проверяет роли, красный и зелёный гейты, захват свидетельств, мутации, целостность логов и чистоту рабочего дерева.

### Где лежат тесты и как они названы

- **Тесты TypeScript рядом с кодом (`src/`):** файлы `*.test.ts` и `*.test.tsx` (в том числе `src/analysis/audit928.test.ts` — тесты шага 9.28) лежат в тех же папках, что и проверяемые модули.
- **Тесты Rust:** интеграционные тесты лежат в `src-tauri/tests/` (`*_test.rs`), а встроенные модульные тесты — в файлах `*_tests.rs` внутри `src-tauri/src/` (`src-tauri/src/analysis/timetravel_tests.rs`, `src-tauri/src/analysis/timetravel_extra_tests.rs`, `src-tauri/src/interfaces/timetravel_ipc_tests.rs`) и блоках `#[cfg(test)]` самих модулей.
- **Общие и сквозные тесты (`tests/`):** файлы `*.test.ts`, `*.test.tsx` и `*.test.mjs` (например, тест документации `tests/docs_guide.test.ts`), а также сторож `tests/_guard.mjs`, который первой строкой импортируют все тесты TypeScript/JavaScript.
- **Именование по шагам и доп. тестам:** число в имени файла обозначает номер шага разработки (например, `src/analysis/audit928.test.ts` — шаг 9.28), а суффикс `*.extra.test.ts` (и варианты `*_extra*.test.*` / `*_extra_tests.rs`, например `src/analysis/audit928.extra.test.ts`) помечает дополнительные тесты верификатора.
