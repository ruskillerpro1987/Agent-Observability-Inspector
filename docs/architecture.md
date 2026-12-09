# Архитектура AOI

Этот документ описывает реальное устройство **Agent Observability Inspector (AOI)**, связи между его частями и форматы данных, которыми они обмениваются.

> [!NOTE]
> Код проверен вживую на Windows и Node.js 24 (более старые версии Node.js, а также macOS и Linux вживую не проверялись).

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
- Предоставляет 6 read-only инструментов (`audit_session`, `list_sessions`, `list_subagents`, `check_subagent`, `check_all_subagents`, `get_steps`).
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
