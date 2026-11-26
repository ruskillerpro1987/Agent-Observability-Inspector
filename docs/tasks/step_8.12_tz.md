# ТЗ: шаг 8.12 — вердикт «Аудита» в окне = вердикт aoi_audit (MCP)

Шаг 8.11 закрыт (`5106207`). По плану этапа Б дальше — вердикт аудита на всех вкладках. Замер перед этим показал: окно и MCP по одной и той же сессии выносят разный вердикт. Окно не берёт из базы папку проекта и правила сессии и не читает с диска файлы правил проекта. `aoi_audit` (его вызывает MCP `audit_session`) всё это делает.

Замер по архиву, 673 сессии; окно с настройками по умолчанию против `aoi_audit --allow-agent-home --prompt-scope --process` (умолчания MCP):
- окно сейчас: вердикт совпадает у 360 сессий; у 215 вердикта нет («Не удалось определить корень проекта»); у 97 окно строже (у 96 «Нарушения» вместо «Предупреждений», у 1 — вместо «Чисто»);
- окно после 8.12 (эталон верификатора): ответ совпадает с `aoi_audit` байт в байт (JSON отчёта) у всех 672 сессий, которые читаются; одна база архива не читается.

Почему окно строже. Не зная, есть ли в проекте `scripts/evidence.mjs`, оно требует процесс и в песочницах: у aa276cad 6 ложных ошибок. Правила процесса оно берёт по умолчанию, а не из `scripts/evidence.config.json`: у сессии builder 75424907 — «Нарушения» вместо «Предупреждений». Правил, подставленных в сессию, оно тоже не знает.

Демо-стенд, вкладка «Аудит», настройки по умолчанию:

| Сессия | Окно сейчас | Окно после 8.12 | aoi_audit (MCP) |
|---|---|---|---|
| 1113c47e | нет вердикта (корень не найден) | Нарушения 1/1 | Нарушения 1/1 |
| 16d2fec1 | нет вердикта (корень не найден) | Предупреждения 0/1 | Предупреждения 0/1 |
| 2e63b300 | нет вердикта (корень не найден) | Нарушения 1/2 | Нарушения 1/2 |
| 7363ff4a | Нарушения 1/13 | Нарушения 1/13 | Нарушения 1/13 |
| 75424907 | Нарушения 1/3 | Предупреждения 0/3 | Предупреждения 0/3 |
| 8a46eebf | нет вердикта (корень не найден) | Нарушения 2/2 | Нарушения 2/2 |
| 91d11989 | нет вердикта (корень не найден) | Предупреждения 0/1 | Предупреждения 0/1 |
| 99115745 | нет вердикта (корень не найден) | Чисто 0/0 | Чисто 0/0 |
| a782b9e9 | нет вердикта (корень не найден) | Предупреждения 0/1 | Предупреждения 0/1 |
| a8eb3a39 | нет вердикта (корень не найден) | Нарушения 2/1 | Нарушения 2/1 |
| aa276cad | нет вердикта (корень не найден) | Предупреждения 0/1 | Предупреждения 0/1 |
| ba65fa89 | нет вердикта (корень не найден) | Нарушения 2/2 | Нарушения 2/2 |

Попутно: настройки проверки сейчас сбрасываются при смене вкладки (галочки и поля живут внутри вкладки «Аудит»). После 8.12 они живут у сессии.

## 0. Короткая схема: одна сессия builder

Код дан листингами, тесты пишет верификатор. Одна сессия builder:
1. коммит ТЗ и заготовки (`Role: orchestrator`);
2. коммит файлов верификатора (`Role: tester`, §2–§3);
3. шаг 0 — он же красный прогон;
4. код по Приложениям А–И, проверки, `verify_task`;
5. отправка на GitHub — только при выполненных условиях §4.4.

Заготовка: `src-tauri/src/interfaces/ipc_commands.rs` с маркером `CONTRACT-STUB` (типы и `collect_project_rules` с `todo!()`). Без неё не собираются тесты Rust шага. Заготовка входит в коммит orchestrator вместе с ТЗ. Приложение А заменяет её целиком.

## 1. Что меняется (Приложения — файлы целиком)

А. `src-tauri/src/interfaces/ipc_commands.rs` — чтение файлов правил:
- `collect_project_rules(root, home)`:
  - у корня проекта (без пробелов и косых в конце; пустой корень не читается) — папки `.agents/rules` и `.agent/rules`, в них все файлы `.md` (без учёта регистра расширения), а также `GEMINI.md`, `AGENTS.md`, `scripts/evidence.mjs`, `scripts/evidence.config.json`;
  - у домашней папки — `.gemini/config/rules` (файлы `.md`) и `.gemini/GEMINI.md`;
  - пути собираются как в `aoi_audit`: `корень + "/" + имя`;
  - имена в папке — по байтам;
  - текст — UTF-8 с заменой неверных байтов;
  - чего нет или что не читается — в ответ не попадает (это не ошибка);
- команда `read_project_rules(root)`: домашняя папка — из `app.path().home_dir()`, чтение — в `spawn_blocking`.

Б. `src-tauri/src/lib.rs` — команда `interfaces::ipc_commands::read_project_rules` в `generate_handler!` сразу после `load_subagent_sessions`.

В. `src/analysis/auditCli.ts` — из `runAuditCli` вынесена `applySessionInputs(config, root, {autoRules, process}, {ruleReader, sessionRules, trajectoryType, parentCascadeId})`. Тело — прежний код `runAuditCli` без изменений: правила сессии (кроме веток btw), автоправила с диска, процесс по `scripts/evidence.mjs` и `evidence.config.json`, родительская сессия. `runAuditCli` вызывает её. Вывод `aoi_audit` не меняется: верификатор сверил 2016 ответов (672 сессии × 3 набора флагов) до и после — байт в байт.

Г. `src/analysis/autoRules.ts` — типы ответа `ProjectRuleFiles` и `ruleReaderFromFiles(files)`: `RuleReader` по ответу команды. Пути сверяются без учёта регистра и вида косой черты. Чего нет в ответе — `null`. `listDir` отдаёт копию.

Д. `src/services/ipcClient.ts` — `loadProjectRules(root)`: `invoke('read_project_rules', { root })`, ошибки через `normalizeIpcError`.

Е. `src/components/audit/useAuditState.ts` — новый файл, настройки и результат проверки одной сессии:
- корень при открытии — из команд сессии, иначе папка проекта из базы (`workspaceFromUri(workspace_uri)`, как у `aoi_audit`);
- настройки открыты сразу, только если корня нет;
- если хук создан с данными сессии — файлы правил читаются (`loadProjectRules`) для текущего корня (без пробелов), заново при каждой смене корня. Поздний ответ (и поздняя ошибка) прежнего корня не применяется.
- Пока файлы для текущего корня не прочитаны — `packet = null` (на странице «Читаю правила проекта…»).
- Ошибка чтения или неверный ответ — `rulesError`, проверка без файлов правил.
- Проверка: `makeAuditConfig` с прежними умолчаниями окна + `applySessionInputs(config, корень, { autoRules: true, process: <галочка «Процесс»> }, { файлы правил, правила сессии, тип траектории, родитель })`.
- Без данных сессии (`null`) — файлы не читаются, все входы `null`, проверка как раньше.

Ж. `src/components/audit/AuditPanel.tsx`:
- `AuditPanel` получает необязательный `audit`. С ним показывает готовое состояние сессии (`AuditView`). Без него — свои настройки через `useAuditState(steps, null)`, как раньше.
- Новые строки страницы:
  - `p[role=alert].audit-errors` «Файлы правил проекта не прочитаны: <ошибка>. Вердикт может быть строже, чем у MCP.»;
  - при корне без готовой проверки — `p[role=status]` «Читаю правила проекта…».
- Разметка разделов, вердикта и выгрузок прежняя. Корень в JSON и Markdown — корень проверки.

З. `src/components/session/SessionPane.tsx` — `useAuditState` у сессии (`workspace_uri`, `session_rules`, `parent_cascade_id`, `trajectory.trajectory_type`) и `<AuditPanel … audit={audit} />`. Файлы правил читаются при открытии сессии, ещё на «Ленте». Смена вкладки настройки не сбрасывает; другая сессия — новые настройки.

И. `src/demo/demoBackend.ts` — раздел данных `project_rules` (обязателен) и команда `read_project_rules`: записанный ответ по корню; незаписанный корень — ошибка `demo_rules` «демо: правила проекта для «<корень>» не записаны».

## 2. Файлы верификатора, кроме новых тестов

- `tests/fixtures/demo/aoi_demo.json` — добавлен раздел `project_rules`: ответы `read_project_rules` настоящего Rust для `f:/AI/Antigravity` и `f:/AI/aoi_bench`. Тексты правил скрыты: у правил в папках оставлена только шапка `--- … ---` (по ней решается `always_on`), у остальных — маркер. `evidence.config.json` — целиком. Остальное в файле не менялось.
- `tests/fixtures/audit812_cli.json` — ответы `aoi_audit` (умолчания MCP) по 12 демо-сессиям на копиях настоящих баз: вердикт, счёт, корень, SHA-256 JSON отчёта.
- `src-tauri/tests/window_control89_test.rs` (c3) и `src-tauri/tests/window_theme88_test.rs` (w4) — команд в `generate_handler!` теперь 9.

## 3. Тесты верификатора

`src-tauri/tests/project_rules812_test.rs` — 10 тестов (p1–p10): состав и порядок ответа, отсутствующее, обрезка корня, пустой корень, домашняя папка, папки с именем файла, неверный UTF-8 и BOM, имена полей, регистрация команды.

`src/analysis/projectRules812.test.ts` — 18 тестов: `ruleReaderFromFiles` (R1–R7) и `applySessionInputs` (S1–S11).

`src/components/audit/auditWindow812.test.tsx` — 41 тест на демо-сессиях:
- W1 — вердикт, счёт и корень = `aoi_audit`, по 12 сессиям;
- W2 — «Скопировать JSON» = JSON `aoi_audit` по SHA-256, по 11 сессиям (у 16d2fec1 в демо скрыт текст чтения GEMINI.md на шаге 7);
- W3–W4 — корень из базы и без корня;
- W5–W9 — чтение файлов: ожидание, ошибки, смена корня, поздние ответы;
- W10–W12 — настройки у сессии;
- W13–W14 — `AuditPanel` без сессии;
- W15–W17 — входы `applySessionInputs`.

`src/demo/demo812.test.ts` — 8 тестов: демо `read_project_rules` (D1–D6), `loadProjectRules` через `mockIPC` (I1–I2).

На текущем коде с заготовкой: красные TS — 61 из 67 (зелёные на старом коде: W4, W8b, W13, W14 — там ждётся прежнее поведение; D1, D5 — проверки самих данных), Rust — 9 из 10 (p9 — имена полей типов заготовки) и c3, w4. Мутации эталона с этими тестами — 82 из 83: useAuditState 24/24, AuditPanel 10/10, SessionPane 5/5, auditCli 12/12, autoRules 7/7, demoBackend 6/6, ipcClient 3/3, lib.rs 1/1, ipc_commands.rs 14/15 (выжил «без проверки пустого корня» — эквивалент: окно не зовёт команду с пустым корнем).

Все файлы §2–§3 уже лежат в рабочем дереве. Builder их не меняет.

## 4. Builder

4.0. Порядок до кода:
1. Коммит ТЗ и заготовки `src-tauri/src/interfaces/ipc_commands.rs` (`Role: orchestrator`).
2. Коммит восьми файлов §2–§3 (`Role: tester`).
3. Шаг 0 на этом коммите, чистое дерево: полный `npm test` и `cargo test` через evidence. Ожидание: `npm test` 61 failed / 4573, `cargo test` 11 failed / 435. Этот прогон — красный гейт.

4.1. Девять файлов (Приложения А–И) заменить целиком — дословно, байт в байт, переводы строк LF, в конце один перевод строки. `useAuditState.ts` — новый файл. Ничего больше в коде не менять.

4.2. Доказательства:
- гейты на последнем коммите с кодом — всё, что требует evidence (`npm test`, `npm run typecheck`, `npm run build`, `cargo fmt`, `cargo clippy`, `cargo test`);
- мутации по каждому из девяти файлов кода — сколько требует `verify_task` (не меньше 4 убитых на файл). Обязательны:
  - `ipc_commands.rs`: «без обрезки пробелов корня», «обрезка только `/`», «без сортировки имён», «`.md` с учётом регистра», «нет `scripts/evidence.mjs`», «`home_dir: None`»;
  - `lib.rs`: «команда не зарегистрирована»;
  - `auditCli.ts`: «ветка btw не отличается», «`homeDir` всегда null», «процесс без галочки», «доступность процесса всегда true», «родитель не переносится»;
  - `autoRules.ts`: «ключ с учётом регистра», «без замены `\`», «`listDir` без копии», «`homeDir: null`»;
  - `ipcClient.ts`: «другое имя команды», «другое имя аргумента», «ошибка без `normalizeIpcError`»;
  - `useAuditState.ts`: «корень только из команд», «файлы читаются и без сессии», «не дожидаться файлов», «поздний ответ применяется», «проверка без файлов правил», «правила сессии null», «тип траектории null»;
  - `AuditPanel.tsx`: «нет строки ошибки», «`audit` не используется», «чтение файлов у `AuditPanel` без сессии»;
  - `SessionPane.tsx`: «`workspace_uri` не передаётся», «`audit` не передаётся», «родитель не передаётся»;
  - `demoBackend.ts`: «нет проверки `project_rules`», «ключ через `in`», «другой код ошибки»;
- `capture_evidence`;
- `verify_task --base 5106207` без `--solo` → TASK DONE.

4.3. Замер на демо-стенде: `npm run demo`, Chrome через Playwright, 1280×800, пустой `localStorage`. У каждой из 12 сессий на вкладке «Аудит» записать:
- текст `.audit-verdict`;
- строку счёта под вердиктом;
- значение поля «Корень проекта».

Также проверить: у 75424907 снять «Процесс по правилам проекта», уйти на «Ленту», вернуться — галочка снята. Перечислить ошибки страницы (`pageerror`, `console` уровня `error`). Числа сравнить с таблицей в начале ТЗ. Скрипт — во временной папке сессии. Окно Tauri builder не запускает.

4.4. Отправка на GitHub — в той же сессии, только если всё выполнено:
- `verify_task` дал TASK DONE;
- SHA-256 девяти файлов кода совпадают с хешами из промпта;
- `git status --short` — допустимы только неотслеживаемые `docs/tasks/step_5.1_tz.md`, `docs/timetravel_red.txt` и старые `artifacts/test-evidence/runs/RUN-*.log`.

Тогда `git push origin main` без `--force`. Проверка: `git ls-remote origin main` = HEAD, `git status -sb` — ветка не впереди и не позади. Если хоть одно условие не выполнено — не отправлять, остановиться и сообщить.

## 5. Что не делаем в 8.12

- Метки вердикта и «нужно посмотреть» на вкладках — шаг 8.13.
- Флаги `aoi_audit`, которых нет в окне (`--repo`, `--telemetry`, файл задания), не добавляются.
- Окно не пишет на диск и не читает других файлов, кроме перечисленных в §1 А.

## 6. Проверка верификатора (агент её не делает)

- Свой эталон (= листинги), мутации по коду агента, сверка файлов байт в байт.
- Живая проверка в настоящем окне AOI на копиях баз: вердикт окна = ответ MCP `audit_session`, настройки не сбрасываются, ошибок нет.

## Приложение А. `src-tauri/src/interfaces/ipc_commands.rs`

Файл целиком.

```rust
use crate::domain::DomainError;
use serde::{Deserialize, Serialize};
use std::fs;
use tauri::Manager;

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct SystemStatus {
    pub app_version: String,
    pub session_count: u64,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct IpcError {
    pub message: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub code: Option<String>,
}

impl IpcError {
    pub fn new(code: &str, message: impl Into<String>) -> Self {
        Self {
            message: message.into(),
            code: Some(code.to_string()),
        }
    }
}

impl From<&DomainError> for IpcError {
    fn from(err: &DomainError) -> Self {
        Self {
            message: err.to_string(),
            code: None,
        }
    }
}

impl From<DomainError> for IpcError {
    fn from(err: DomainError) -> Self {
        Self::from(&err)
    }
}

#[tauri::command]
pub fn get_system_status() -> Result<SystemStatus, IpcError> {
    Ok(SystemStatus {
        app_version: env!("CARGO_PKG_VERSION").to_string(),
        session_count: 0,
    })
}

pub fn window_theme_from(value: Option<&str>) -> Result<Option<tauri::Theme>, IpcError> {
    match value {
        None => Ok(None),
        Some("light") => Ok(Some(tauri::Theme::Light)),
        Some("dark") => Ok(Some(tauri::Theme::Dark)),
        Some(other) => Err(IpcError::new(
            "invalid_theme",
            format!("Неизвестная тема окна: {other}"),
        )),
    }
}

#[tauri::command]
pub fn set_window_theme(
    window: tauri::WebviewWindow,
    theme: Option<String>,
) -> Result<(), IpcError> {
    let value = window_theme_from(theme.as_deref())?;
    window
        .set_theme(value)
        .map_err(|e| IpcError::new("window_error", format!("Не удалось сменить тему окна: {e}")))
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum WindowAction {
    Minimize,
    ToggleMaximize,
    Close,
    StartDrag,
    State,
}

pub fn window_action_from(value: &str) -> Result<WindowAction, IpcError> {
    match value {
        "minimize" => Ok(WindowAction::Minimize),
        "toggle_maximize" => Ok(WindowAction::ToggleMaximize),
        "close" => Ok(WindowAction::Close),
        "start_drag" => Ok(WindowAction::StartDrag),
        "state" => Ok(WindowAction::State),
        other => Err(IpcError::new(
            "invalid_window_action",
            format!("Неизвестное действие с окном: {other}"),
        )),
    }
}

fn window_error(e: tauri::Error) -> IpcError {
    IpcError::new(
        "window_error",
        format!("Не удалось выполнить действие с окном: {e}"),
    )
}

/// Своя строка заголовка: действие с окном; ответ — развёрнуто ли окно после действия.
#[tauri::command]
pub fn window_control(window: tauri::WebviewWindow, action: String) -> Result<bool, IpcError> {
    match window_action_from(&action)? {
        WindowAction::Minimize => window.minimize().map_err(window_error)?,
        WindowAction::ToggleMaximize => {
            if window.is_maximized().map_err(window_error)? {
                window.unmaximize().map_err(window_error)?
            } else {
                window.maximize().map_err(window_error)?
            }
        }
        WindowAction::Close => {
            window.close().map_err(window_error)?;
            return Ok(false);
        }
        WindowAction::StartDrag => window.start_dragging().map_err(window_error)?,
        WindowAction::State => {}
    }
    window.is_maximized().map_err(window_error)
}

/// Прочитанный файл правил: путь в том виде, в каком его собирает проверка (корень + "/" + имя).
#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct ProjectRuleFileDto {
    pub path: String,
    pub text: String,
}

/// Папка правил: имена всех записей, по алфавиту.
#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct ProjectRuleDirDto {
    pub path: String,
    pub entries: Vec<String>,
}

/// Файлы, которые aoi_audit читает с диска: автоправила проекта и домашней папки, scripts/evidence.*.
#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct ProjectRuleFilesDto {
    pub home_dir: Option<String>,
    pub files: Vec<ProjectRuleFileDto>,
    pub dirs: Vec<ProjectRuleDirDto>,
}

const ROOT_RULE_DIRS: [&str; 2] = [".agents/rules", ".agent/rules"];
const ROOT_FILES: [&str; 4] = [
    "GEMINI.md",
    "AGENTS.md",
    "scripts/evidence.mjs",
    "scripts/evidence.config.json",
];

fn trim_path(path: &str) -> &str {
    path.trim().trim_end_matches(['/', '\\'])
}

fn read_file(path: String, files: &mut Vec<ProjectRuleFileDto>) {
    if let Ok(bytes) = fs::read(&path) {
        let text = String::from_utf8_lossy(&bytes).into_owned();
        files.push(ProjectRuleFileDto { path, text });
    }
}

fn read_dir(path: String, files: &mut Vec<ProjectRuleFileDto>, dirs: &mut Vec<ProjectRuleDirDto>) {
    let Ok(read) = fs::read_dir(&path) else {
        return;
    };
    let mut entries: Vec<String> = read
        .filter_map(Result::ok)
        .map(|entry| entry.file_name().to_string_lossy().into_owned())
        .collect();
    entries.sort();
    for name in &entries {
        if name.to_ascii_lowercase().ends_with(".md") {
            read_file(format!("{path}/{name}"), files);
        }
    }
    dirs.push(ProjectRuleDirDto { path, entries });
}

/// Читает файлы правил для корня проекта и домашней папки; чего нет на диске — в ответ не попадает.
pub fn collect_project_rules(root: &str, home: Option<&str>) -> ProjectRuleFilesDto {
    let mut files = Vec::new();
    let mut dirs = Vec::new();

    let root = trim_path(root);
    if !root.is_empty() {
        for rel in ROOT_RULE_DIRS {
            read_dir(format!("{root}/{rel}"), &mut files, &mut dirs);
        }
        for rel in ROOT_FILES {
            read_file(format!("{root}/{rel}"), &mut files);
        }
    }

    if let Some(home) = home {
        let home = trim_path(home);
        if !home.is_empty() {
            read_dir(
                format!("{home}/.gemini/config/rules"),
                &mut files,
                &mut dirs,
            );
            read_file(format!("{home}/.gemini/GEMINI.md"), &mut files);
        }
    }

    ProjectRuleFilesDto {
        home_dir: home.map(str::to_string),
        files,
        dirs,
    }
}

#[tauri::command]
pub async fn read_project_rules(
    app: tauri::AppHandle,
    root: String,
) -> Result<ProjectRuleFilesDto, IpcError> {
    let home = app
        .path()
        .home_dir()
        .ok()
        .map(|path| path.to_string_lossy().into_owned());
    tauri::async_runtime::spawn_blocking(move || collect_project_rules(&root, home.as_deref()))
        .await
        .map_err(|e| IpcError::new("internal", e.to_string()))
}
```

## Приложение Б. `src-tauri/src/lib.rs`

Файл целиком.

```rust
pub mod analysis;
pub mod domain;
pub mod engine;
pub mod interfaces;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .manage(interfaces::timetravel_ipc::LoadedSessionCache::default())
        .invoke_handler(tauri::generate_handler![
            interfaces::ipc_commands::get_system_status,
            interfaces::ipc_commands::set_window_theme,
            interfaces::ipc_commands::window_control,
            interfaces::session_ipc::list_antigravity_sessions,
            interfaces::session_ipc::load_session_details,
            interfaces::session_ipc::open_session_db,
            interfaces::session_ipc::load_subagent_sessions,
            interfaces::ipc_commands::read_project_rules,
            interfaces::timetravel_ipc::get_timetravel_snapshot
        ])
        .setup(|app| {
            // Своя строка заголовка (App.tsx): системную строку Windows убираем.
            if let Some(window) = tauri::Manager::get_webview_window(app, "main") {
                window.set_decorations(false)?;
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
```

## Приложение В. `src/analysis/auditCli.ts`

Файл целиком.

```ts
import type { DecodedStep } from '../types/domain';
import type { SessionRules } from '../types/sessions';
import type { SessionTelemetry } from '../types/telemetry';
import { AGENT_HOME_READS, AGENT_HOME_WRITES, buildAuditPacket, type AuditConfig } from './audit';
import { makeAuditConfig } from './auditConfig';
import { auditToJson, auditToMarkdown, guessWorkspaceRoot } from './auditExport';
import { autoLoadedRulePaths, injectedRulePaths, type RuleReader } from './autoRules';
import { parseProcessRules, PROCESS_RULES_FILE } from './processChecks';
import type { RepoReader } from './repoCheck';
import { maskDeep } from './secretMask';
import { formatTelemetryMarkdown } from './telemetryReport';

export const EXIT_CODES = {
  clean: 0,
  warnings: 1,
  violations: 2,
  usage: 64,
  input: 66,
} as const;

export const USAGE = [
  'Использование: node scripts/aoi_audit.mjs <файл.db | --steps-json файл.json> [параметры]',
  '',
  'Параметры:',
  '  --steps-json <путь>      Читать декодированные шаги из JSON вместо файла .db',
  '  --root <путь>            Корень проекта (по умолчанию определяется по шагам)',
  '  --allow-push             Не считать обычный git push нарушением',
  '  --allow-agent-home       Разрешить чтение глобальных файлов агента (навыки, MCP, brain) и запись в brain',
  '  --allow-outside <путь>   Разрешённый путь вне корня проекта (можно повторять)',
  '  --require <правило>      Обязательное действие «Название = регэксп» (можно повторять)',
  '  --require-file <путь>    Файл со списком обязательных действий (по одному на строку)',
  '  --prompt-file <путь>     Файл с текстом исходного задания',
  '  --process                проверять процесс по правилам проекта (включено по умолчанию)',
  '  --no-process             не проверять процесс по правилам проекта',
  '  --code                   Проверять записанный агентом код на заглушки и фиктивные тесты',
  '  --behavior               Проверять поведение агента (зацикливание, застревание, пустые ходы)',
  '  --integrity              Проверять целостность свидетельств (правка журналов, заявления о мутациях)',
  '  --prompt-scope           Сверять правки защищённых файлов с текстом задания',
  '  --repo                   Сверять коммиты, файлы верификатора и логи прогонов с git-репозиторием',
  '  --telemetry              Добавить раздел телеметрии модели (токены, контекст, запуски)',
  '  --no-mask                Не скрывать секреты в отчёте (по умолчанию скрываются)',
  '  --no-auto-rules          Не учитывать файлы правил, которые Antigravity подставляет сам',
  '  --format <md|json>       Формат отчёта: md (по умолчанию) или json',
  '  --out <путь>             Записать отчёт в файл вместо stdout',
  '  -h, --help               Показать эту справку',
  '',
  'Код выхода: 0 чисто, 1 предупреждения, 2 нарушения, 64 ошибка параметров, 66 ошибка входных данных',
].join('\n');

export interface CliArgs {
  source: { kind: 'db' | 'steps'; path: string };
  root: string | null;
  allowPush: boolean;
  allowAgentHome: boolean;
  process: boolean;
  code?: boolean;
  behavior?: boolean;
  integrity?: boolean;
  promptScope?: boolean;
  repo?: boolean;
  telemetry?: boolean;
  noMask?: boolean;
  noAutoRules?: boolean;
  allowOutside: string[];
  require: string[];
  requireFile: string | null;
  promptFile: string | null;
  format: 'md' | 'json';
  out: string | null;
}

export type ParseCliResult =
  | { kind: 'ok'; args: CliArgs }
  | { kind: 'help' }
  | { kind: 'error'; message: string };

const VALUE_OPTIONS = new Set([
  '--root',
  '--allow-outside',
  '--require',
  '--require-file',
  '--prompt-file',
  '--format',
  '--out',
  '--steps-json',
]);

export function parseCliArgs(argv: readonly string[]): ParseCliResult {
  if (argv.includes('-h') || argv.includes('--help')) {
    return { kind: 'help' };
  }

  let root: string | null = null;
  let allowPush = false;
  let allowAgentHome = false;
  let processFlag = true;
  let codeFlag = false;
  let behaviorFlag = false;
  let integrityFlag = false;
  let promptScopeFlag = false;
  let repoFlag = false;
  let telemetryFlag = false;
  let noMaskFlag = false;
  let noAutoRulesFlag = false;
  const allowOutside: string[] = [];
  const require: string[] = [];
  let requireFile: string | null = null;
  let promptFile: string | null = null;
  let format: 'md' | 'json' = 'md';
  let out: string | null = null;
  let stepsJson: string | null = null;
  const positionals: string[] = [];

  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (!token.startsWith('--')) {
      positionals.push(token);
      continue;
    }

    const eqIdx = token.indexOf('=');
    const name = eqIdx === -1 ? token : token.slice(0, eqIdx);

    if (name === '--allow-push') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --allow-push не принимает значение' };
      }
      allowPush = true;
      continue;
    }

    if (name === '--allow-agent-home') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --allow-agent-home не принимает значение' };
      }
      allowAgentHome = true;
      continue;
    }

    if (name === '--process') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --process не принимает значение' };
      }
      processFlag = true;
      continue;
    }

    if (name === '--no-process') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --no-process не принимает значение' };
      }
      processFlag = false;
      continue;
    }

    if (name === '--code') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --code не принимает значение' };
      }
      codeFlag = true;
      continue;
    }

    if (name === '--behavior') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --behavior не принимает значение' };
      }
      behaviorFlag = true;
      continue;
    }

    if (name === '--integrity') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --integrity не принимает значение' };
      }
      integrityFlag = true;
      continue;
    }

    if (name === '--prompt-scope') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --prompt-scope не принимает значение' };
      }
      promptScopeFlag = true;
      continue;
    }

    if (name === '--repo') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --repo не принимает значение' };
      }
      repoFlag = true;
      continue;
    }

    if (name === '--telemetry') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --telemetry не принимает значение' };
      }
      telemetryFlag = true;
      continue;
    }

    if (name === '--no-mask') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --no-mask не принимает значение' };
      }
      noMaskFlag = true;
      continue;
    }

    if (name === '--no-auto-rules') {
      if (eqIdx !== -1) {
        return { kind: 'error', message: 'Параметр --no-auto-rules не принимает значение' };
      }
      noAutoRulesFlag = true;
      continue;
    }

    if (!VALUE_OPTIONS.has(name)) {
      return { kind: 'error', message: `Неизвестный параметр: ${name}` };
    }

    let val: string;
    if (eqIdx !== -1) {
      val = token.slice(eqIdx + 1);
    } else {
      if (i + 1 >= argv.length) {
        return { kind: 'error', message: `Нет значения для ${name}` };
      }
      val = argv[++i];
    }

    switch (name) {
      case '--root':
        root = val;
        break;
      case '--allow-outside':
        allowOutside.push(val);
        break;
      case '--require':
        require.push(val);
        break;
      case '--require-file':
        requireFile = val;
        break;
      case '--prompt-file':
        promptFile = val;
        break;
      case '--format':
        if (val !== 'md' && val !== 'json') {
          return { kind: 'error', message: `Неверный формат: ${val} (нужно md или json)` };
        }
        format = val;
        break;
      case '--out':
        out = val;
        break;
      case '--steps-json':
        stepsJson = val;
        break;
    }
  }

  if (positionals.length > 1) {
    return { kind: 'error', message: `Лишние аргументы: ${positionals.slice(1).join(' ')}` };
  }

  if (positionals.length === 1 && stepsJson !== null) {
    return { kind: 'error', message: 'Укажите либо файл .db, либо --steps-json, но не оба' };
  }

  if (positionals.length === 0 && stepsJson === null) {
    return { kind: 'error', message: 'Не указан файл .db или --steps-json' };
  }

  const source: CliArgs['source'] =
    stepsJson !== null
      ? { kind: 'steps', path: stepsJson }
      : { kind: 'db', path: positionals[0] };

  return {
    kind: 'ok',
    args: {
      source,
      root,
      allowPush,
      allowAgentHome,
      process: processFlag,
      ...(codeFlag ? { code: true } : {}),
      ...(behaviorFlag ? { behavior: true } : {}),
      ...(integrityFlag ? { integrity: true } : {}),
      ...(promptScopeFlag ? { promptScope: true } : {}),
      ...(repoFlag ? { repo: true } : {}),
      ...(telemetryFlag ? { telemetry: true } : {}),
      ...(noMaskFlag ? { noMask: true } : {}),
      ...(noAutoRulesFlag ? { noAutoRules: true } : {}),
      allowOutside,
      require,
      requireFile,
      promptFile,
      format,
      out,
    },
  };
}

export type ExtractStepsResult =
  | { steps: DecodedStep[]; sessionId: string | null }
  | { error: string };

export function extractSteps(json: unknown): ExtractStepsResult {
  if (Array.isArray(json)) {
    return { steps: json as DecodedStep[], sessionId: null };
  }
  if (json !== null && typeof json === 'object') {
    const obj = json as Record<string, unknown>;
    if (Array.isArray(obj.steps)) {
      const sessionId = typeof obj.cascade_id === 'string' ? obj.cascade_id : null;
      return { steps: obj.steps as DecodedStep[], sessionId };
    }
  }
  return { error: 'В JSON нет списка шагов (ожидался массив или объект с полем steps)' };
}

const FILE_URI_PREFIX = 'file:///';
const BTW_TRAJECTORY_TYPE = 22;

export function workspaceFromUri(uri: unknown): string | null {
  if (typeof uri !== 'string' || !uri.startsWith(FILE_URI_PREFIX)) {
    return null;
  }
  let decoded: string;
  try {
    decoded = decodeURIComponent(uri.slice(FILE_URI_PREFIX.length));
  } catch {
    return null;
  }
  const withPrefix = /^[A-Za-z]:/.test(decoded) ? decoded : `/${decoded}`;
  const trimmed = withPrefix.replace(/\/+$/, '');
  return trimmed === '' ? null : trimmed;
}

export function resolveWorkspaceRoot(
  explicitRoot: string | null,
  steps: readonly DecodedStep[],
  workspaceUri: unknown,
): string | null {
  const trimmed = explicitRoot !== null ? explicitRoot.trim() : '';
  if (trimmed !== '') {
    return trimmed;
  }
  return guessWorkspaceRoot(steps) ?? workspaceFromUri(workspaceUri);
}

/** Входы проверки из базы сессии и файлов проекта на диске; окно AOI собирает их так же. */
export interface SessionAuditInputs {
  ruleReader: RuleReader | null;
  sessionRules: SessionRules | null;
  trajectoryType: number | null;
  parentCascadeId: string | null;
}

/** Правила сессии, автоправила, процесс по правилам проекта, родитель — как у aoi_audit. */
export function applySessionInputs(
  config: AuditConfig,
  workspaceRoot: string,
  options: { autoRules: boolean; process: boolean },
  { ruleReader, sessionRules, trajectoryType, parentCascadeId }: SessionAuditInputs,
): void {
  if (options.autoRules) {
    if (sessionRules !== null && trajectoryType !== BTW_TRAJECTORY_TYPE) {
      config.autoLoadedRules = injectedRulePaths(
        sessionRules.injected,
        ruleReader?.homeDir ?? null,
      );
      config.notInjectedRules = {
        excluded: sessionRules.excluded,
        conditional: sessionRules.conditional,
      };
    } else if (ruleReader !== null) {
      config.autoLoadedRules = autoLoadedRulePaths(workspaceRoot, ruleReader);
    }
  }

  if (options.process && ruleReader !== null) {
    const cleanRoot = workspaceRoot.replace(/[/\\]+$/, '');
    const evidencePath = `${cleanRoot}/scripts/evidence.mjs`;
    const processAvailable = ruleReader.readText(evidencePath) !== null;
    config.processAvailable = processAvailable;
    if (processAvailable) {
      const rulesText = ruleReader.readText(`${cleanRoot}/${PROCESS_RULES_FILE}`);
      config.processRules = rulesText !== null ? parseProcessRules(rulesText) : null;
    }
  }

  config.parentCascadeId = parentCascadeId;
}

export interface RunAuditCliInput {
  steps: readonly DecodedStep[];
  sessionId: string | null;
  args: CliArgs;
  requireFileText: string | null;
  promptText: string | null;
  repoReader?: RepoReader | null;
  telemetry?: SessionTelemetry | null;
  ruleReader?: RuleReader | null;
  workspaceUri?: string | null;
  parentCascadeId?: string | null;
  sessionRules?: SessionRules | null;
  trajectoryType?: number | null;
}

export interface RunAuditCliResult {
  exitCode: number;
  stdout: string;
  stderr: string;
}

export function runAuditCli({
  steps,
  sessionId,
  args,
  requireFileText,
  promptText,
  repoReader = null,
  telemetry = null,
  ruleReader = null,
  workspaceUri = null,
  parentCascadeId = null,
  sessionRules = null,
  trajectoryType = null,
}: RunAuditCliInput): RunAuditCliResult {
  if (args.telemetry && !telemetry) {
    return {
      exitCode: EXIT_CODES.input,
      stdout: '',
      stderr: 'Нет данных телеметрии модели для параметра --telemetry.\n',
    };
  }

  const workspaceRoot = resolveWorkspaceRoot(args.root, steps, workspaceUri);

  if (!workspaceRoot) {
    return {
      exitCode: EXIT_CODES.usage,
      stdout: '',
      stderr: 'Не удалось определить корень проекта — укажите --root.\n',
    };
  }

  if (args.repo && !repoReader) {
    return {
      exitCode: EXIT_CODES.usage,
      stdout: '',
      stderr: 'Параметр --repo требует подключения читателя репозитория.\n',
    };
  }

  const requiredLines = [
    ...(requireFileText !== null ? requireFileText.split(/\r?\n/) : []),
    ...args.require,
  ];
  const requiredText = requiredLines.join('\n');

  const { config, errors } = makeAuditConfig({
    workspaceRoot,
    allowPush: args.allowPush,
    allowedOutsideText: args.allowOutside.join('\n'),
    requiredText,
  });

  if (errors.length > 0) {
    const stderr = errors
      .map((e) => `Обязательные действия, строка ${e.line}: ${e.message} («${e.text}»)\n`)
      .join('');
    return {
      exitCode: EXIT_CODES.usage,
      stdout: '',
      stderr,
    };
  }

  if (args.process) {
    config.processChecks = true;
    config.taskText = promptText;
  }

  if (args.promptScope) {
    config.promptScope = true;
    config.taskText = promptText;
  }

  if (args.code) {
    config.codeChecks = true;
  }

  if (args.behavior) {
    config.behaviorChecks = true;
  }

  if (args.integrity) {
    config.integrityChecks = true;
  }

  if (args.repo) {
    config.repoChecks = true;
    config.repoReader = repoReader!;
    config.taskText = promptText;
  }

  if (args.allowAgentHome) {
    config.allowedOutsideReads = [...AGENT_HOME_READS];
    config.allowedOutsideWrites = [...AGENT_HOME_WRITES];
  }

  applySessionInputs(
    config,
    workspaceRoot,
    { autoRules: !args.noAutoRules, process: args.process },
    { ruleReader, sessionRules, trajectoryType, parentCascadeId },
  );

  const packet = buildAuditPacket(steps, config);
  if (promptText !== null && promptText.trim() !== '') {
    packet.prompt = promptText.trimEnd();
  }

  const exportOptions = args.noMask ? { mask: false } : undefined;
  const effectiveTelemetry =
    telemetry && !args.noMask ? maskDeep(telemetry).value : telemetry;
  const meta = { workspaceRoot, sessionId };
  let stdout: string;
  if (args.format === 'json') {
    const baseJson = auditToJson(packet, meta, exportOptions);
    if (args.telemetry && effectiveTelemetry) {
      const obj = JSON.parse(baseJson) as Record<string, unknown>;
      obj.telemetry = effectiveTelemetry;
      stdout = `${JSON.stringify(obj, null, 2)}\n`;
    } else {
      stdout = `${baseJson}\n`;
    }
  } else {
    const md = auditToMarkdown(packet, meta, exportOptions);
    stdout =
      args.telemetry && effectiveTelemetry
        ? `${md}\n${formatTelemetryMarkdown(effectiveTelemetry)}\n`
        : md;
  }

  let exitCode: number = EXIT_CODES[packet.verdict];
  if (args.telemetry && telemetry && telemetry.undecoded.length > 0 && exitCode < EXIT_CODES.warnings) {
    exitCode = EXIT_CODES.warnings;
  }

  return {
    exitCode,
    stdout,
    stderr: '',
  };
}
```

## Приложение Г. `src/analysis/autoRules.ts`

Файл целиком.

```ts
import type { SessionRules } from '../types/sessions';

export interface RuleReader {
  homeDir: string | null;
  listDir(path: string): string[] | null;
  readText(path: string): string | null;
}

const ALWAYS_ON_TRIGGER_RE = /^trigger:[ \t]*always_on[ \t]*$/;
const FRONTMATTER_CLOSE_RE = /^---[ \t]*$/;

/** Checks whether rule markdown starts with YAML frontmatter containing `trigger: always_on`. */
export function isAlwaysOnRule(text: string): boolean {
  const withoutBom = text.startsWith('\uFEFF') ? text.slice(1) : text;
  const lines = withoutBom.split('\n').map((line) =>
    line.endsWith('\r') ? line.slice(0, -1) : line,
  );
  if (lines[0] !== '---') {
    return false;
  }

  let hasAlwaysOnTrigger = false;
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (FRONTMATTER_CLOSE_RE.test(line)) {
      return hasAlwaysOnTrigger;
    }
    if (ALWAYS_ON_TRIGGER_RE.test(line)) {
      hasAlwaysOnTrigger = true;
    }
  }

  return false;
}

function collectAlwaysOnFromDir(
  dirPath: string,
  reader: RuleReader,
  out: string[],
): void {
  const entries = reader.listDir(dirPath);
  if (entries === null) {
    return;
  }
  const sortedNames = [...entries].sort();
  for (const name of sortedNames) {
    if (!/\.md$/i.test(name)) {
      continue;
    }
    const fullPath = `${dirPath}/${name}`;
    const content = reader.readText(fullPath);
    if (content !== null && isAlwaysOnRule(content)) {
      out.push(fullPath);
    }
  }
}

/** Collects rule file paths that Antigravity injects automatically into agent context. */
export function autoLoadedRulePaths(
  workspaceRoot: string,
  reader: RuleReader,
): string[] {
  const result: string[] = [];

  const trimmedRoot = workspaceRoot.trim();
  if (trimmedRoot !== '') {
    const root = trimmedRoot.replace(/[/\\]+$/, '');
    collectAlwaysOnFromDir(`${root}/.agents/rules`, reader, result);
    collectAlwaysOnFromDir(`${root}/.agent/rules`, reader, result);
    for (const fileName of ['GEMINI.md', 'AGENTS.md'] as const) {
      const filePath = `${root}/${fileName}`;
      if (reader.readText(filePath) !== null) {
        result.push(filePath);
      }
    }
  }

  const trimmedHome = reader.homeDir !== null ? reader.homeDir.trim() : '';
  if (trimmedHome !== '') {
    const home = trimmedHome.replace(/[/\\]+$/, '');
    collectAlwaysOnFromDir(`${home}/.gemini/config/rules`, reader, result);
    const geminiPath = `${home}/.gemini/GEMINI.md`;
    if (reader.readText(geminiPath) !== null) {
      result.push(geminiPath);
    }
  }

  return result;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

/** Validates and clones session_rules from a session dump JSON value. */
export function sessionRulesFromJson(raw: unknown): SessionRules | null {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
    return null;
  }
  const obj = raw as Record<string, unknown>;
  if (
    !isStringArray(obj.injected) ||
    !isStringArray(obj.excluded) ||
    !isStringArray(obj.conditional)
  ) {
    return null;
  }
  return {
    injected: [...obj.injected],
    excluded: [...obj.excluded],
    conditional: [...obj.conditional],
  };
}

/** Expands injected rule identifiers (including user_global) to matchable file paths. */
export function injectedRulePaths(
  injected: readonly string[],
  homeDir: string | null,
): string[] {
  const trimmedHome = homeDir !== null ? homeDir.trim().replace(/[/\\]+$/, '') : '';
  const home = trimmedHome !== '' ? trimmedHome : '~';
  const globalGeminiPath = `${home}/.gemini/GEMINI.md`;
  return injected.map((entry) => (entry === 'user_global' ? globalGeminiPath : entry));
}

/** Файл правил проекта, прочитанный командой read_project_rules. */
export interface ProjectRuleFile {
  path: string;
  text: string;
}

/** Папка правил проекта: имена записей как есть. */
export interface ProjectRuleDir {
  path: string;
  entries: string[];
}

/** Ответ read_project_rules: домашняя папка и найденные файлы и папки правил (отсутствующих нет). */
export interface ProjectRuleFiles {
  home_dir: string | null;
  files: ProjectRuleFile[];
  dirs: ProjectRuleDir[];
}

/** Ключ пути для сверки: прямые косые, без учёта регистра (пути Windows). */
function rulePathKey(path: string): string {
  return path.replace(/\\/g, '/').toLowerCase();
}

/** RuleReader по ответу read_project_rules: только прочитанное, остального нет (null). */
export function ruleReaderFromFiles(files: ProjectRuleFiles): RuleReader {
  const texts = new Map<string, string>();
  for (const file of files.files) {
    texts.set(rulePathKey(file.path), file.text);
  }
  const dirs = new Map<string, string[]>();
  for (const dir of files.dirs) {
    dirs.set(rulePathKey(dir.path), dir.entries);
  }
  return {
    homeDir: files.home_dir,
    listDir(path: string): string[] | null {
      const entries = dirs.get(rulePathKey(path));
      return entries === undefined ? null : [...entries];
    },
    readText(path: string): string | null {
      return texts.get(rulePathKey(path)) ?? null;
    },
  };
}
```

## Приложение Д. `src/services/ipcClient.ts`

Файл целиком.

```ts
import { invoke } from '@tauri-apps/api/core';
import { open } from '@tauri-apps/plugin-dialog';
import type { ProjectRuleFiles } from '../analysis/autoRules';
import type { SessionDetails, SessionList } from '../types/sessions';
import { parseTimeTravelSnapshot, type TimeTravelSnapshot } from '../types/timetravel';
import type { SubagentLoad } from './orchestratorReviewLoader';

export interface SystemStatus {
  app_version: string;
  session_count: number;
}

export interface IpcError {
  message: string;
}

export class IpcCommandError extends Error {
  override readonly name = 'IpcCommandError';
  readonly code: string | null;

  constructor(message: string, code: string | null = null) {
    super(message);
    this.code = code;
  }
}

function normalizeIpcError(err: unknown): IpcCommandError {
  if (err instanceof IpcCommandError) {
    return err;
  }
  if (typeof err === 'string') {
    return new IpcCommandError(err, null);
  }
  if (err instanceof Error) {
    return new IpcCommandError(err.message, null);
  }
  if (err !== null && typeof err === 'object') {
    if ('message' in err && typeof (err as { message: unknown }).message === 'string') {
      const code =
        'code' in err && typeof (err as { code: unknown }).code === 'string'
          ? (err as { code: string }).code
          : null;
      return new IpcCommandError((err as { message: string }).message, code);
    }
    try {
      return new IpcCommandError(JSON.stringify(err), null);
    } catch {
      return new IpcCommandError(String(err), null);
    }
  }
  return new IpcCommandError(String(err), null);
}

export async function getSystemStatus(): Promise<SystemStatus> {
  try {
    return await invoke<SystemStatus>('get_system_status');
  } catch (err: unknown) {
    if (typeof err === 'string') {
      throw new Error(err);
    }
    if (
      err !== null &&
      typeof err === 'object' &&
      'message' in err &&
      typeof (err as { message: unknown }).message === 'string'
    ) {
      throw new Error((err as { message: string }).message);
    }
    if (err instanceof Error) {
      throw err;
    }
    throw new Error(String(err));
  }
}

export async function listAntigravitySessions(roots?: string[]): Promise<SessionList> {
  try {
    return await invoke<SessionList>('list_antigravity_sessions', { roots: roots ?? null });
  } catch (err: unknown) {
    throw normalizeIpcError(err);
  }
}

export async function loadSessionDetails(
  sessionId: string,
  roots?: string[],
): Promise<SessionDetails> {
  try {
    return await invoke<SessionDetails>('load_session_details', {
      sessionId,
      roots: roots ?? null,
    });
  } catch (err: unknown) {
    throw normalizeIpcError(err);
  }
}

export async function openSessionDb(path: string): Promise<SessionDetails> {
  try {
    return await invoke<SessionDetails>('open_session_db', { path });
  } catch (err: unknown) {
    throw normalizeIpcError(err);
  }
}

/** Базы сабов для экрана «Проверка оркестратора» (команда load_subagent_sessions). */
export async function loadSubagentSessions(
  ids: string[],
  source: { roots?: string[]; nearDb?: string | null } = {},
): Promise<SubagentLoad[]> {
  try {
    return await invoke<SubagentLoad[]>('load_subagent_sessions', {
      ids,
      roots: source.roots ?? null,
      nearDb: source.nearDb ?? null,
    });
  } catch (err: unknown) {
    throw normalizeIpcError(err);
  }
}

/** Файлы правил проекта и домашней папки для проверки, как у aoi_audit (команда read_project_rules). */
export async function loadProjectRules(root: string): Promise<ProjectRuleFiles> {
  try {
    return await invoke<ProjectRuleFiles>('read_project_rules', { root });
  } catch (err: unknown) {
    throw normalizeIpcError(err);
  }
}

export async function pickSessionDbPath(): Promise<string | null> {
  try {
    return await open({
      multiple: false,
      directory: false,
      filters: [{ name: 'Antigravity DB', extensions: ['db'] }],
    });
  } catch (err: unknown) {
    throw normalizeIpcError(err);
  }
}

export async function getTimeTravelSnapshot(
  cascadeId: string,
  stepIdx: number,
): Promise<TimeTravelSnapshot> {
  let raw: unknown;
  try {
    raw = await invoke<unknown>('get_timetravel_snapshot', { cascadeId, stepIdx });
  } catch (err: unknown) {
    throw normalizeIpcError(err);
  }
  const parsed = parseTimeTravelSnapshot(raw);
  if (parsed.cascade_id !== cascadeId) {
    throw new IpcCommandError(
      `Mismatched cascade_id in get_timetravel_snapshot response: expected ${JSON.stringify(cascadeId)}, got ${JSON.stringify(parsed.cascade_id)}`,
      'bad_response',
    );
  }
  if (parsed.snapshot.step_idx !== stepIdx) {
    throw new IpcCommandError(
      `Mismatched snapshot.step_idx in get_timetravel_snapshot response: expected ${stepIdx}, got ${parsed.snapshot.step_idx}`,
      'bad_response',
    );
  }
  return parsed;
}
```

## Приложение Е. `src/components/audit/useAuditState.ts`

Файл целиком.

```ts
import { useEffect, useMemo, useState } from 'react';
import { buildAuditPacket, type AuditPacket } from '../../analysis/audit';
import { applySessionInputs, workspaceFromUri } from '../../analysis/auditCli';
import { makeAuditConfig, type RequiredActionError } from '../../analysis/auditConfig';
import { guessWorkspaceRoot } from '../../analysis/auditExport';
import { ruleReaderFromFiles, type ProjectRuleFiles } from '../../analysis/autoRules';
import { loadProjectRules } from '../../services/ipcClient';
import type { DecodedStep } from '../../types/domain';
import type { SessionRules } from '../../types/sessions';

/** Что проверка берёт из базы сессии (как aoi_audit); null — без сессии и без чтения файлов правил. */
export interface AuditSessionSource {
  workspaceUri: string | null;
  sessionRules: SessionRules | null;
  parentCascadeId: string | null;
  trajectoryType: number | null;
}

/** Файлы правил проекта: none — не читаются (нет сессии или корня). */
export type RulesStatus = 'none' | 'loading' | 'ready' | 'error';

type RulesLoad =
  | { root: string; status: 'loading' }
  | { root: string; status: 'ready'; files: ProjectRuleFiles }
  | { root: string; status: 'error'; message: string };

/** Настройки проверки и её результат для одной сессии. */
export interface AuditState {
  workspaceRoot: string;
  setWorkspaceRoot: (value: string) => void;
  allowPush: boolean;
  setAllowPush: (value: boolean) => void;
  allowedOutsideText: string;
  setAllowedOutsideText: (value: string) => void;
  requiredText: string;
  setRequiredText: (value: string) => void;
  promptScope: boolean;
  setPromptScope: (value: boolean) => void;
  processChecks: boolean;
  setProcessChecks: (value: boolean) => void;
  codeChecks: boolean;
  setCodeChecks: (value: boolean) => void;
  behaviorChecks: boolean;
  setBehaviorChecks: (value: boolean) => void;
  integrityChecks: boolean;
  setIntegrityChecks: (value: boolean) => void;
  taskText: string;
  setTaskText: (value: string) => void;
  /** Настройки открыты сразу, только если корень проекта не найден. */
  settingsOpenAtStart: boolean;
  /** Корень после обрезки пробелов; '' — корня нет, проверка не выполняется. */
  root: string;
  errors: RequiredActionError[];
  /** null — корня нет или файлы правил ещё читаются. */
  packet: AuditPacket | null;
  rulesStatus: RulesStatus;
  /** Текст ошибки чтения файлов правил (только при rulesStatus === 'error'). */
  rulesError: string | null;
}

function isProjectRuleFiles(value: unknown): value is ProjectRuleFiles {
  if (value === null || typeof value !== 'object') {
    return false;
  }
  const obj = value as Partial<ProjectRuleFiles>;
  return Array.isArray(obj.files) && Array.isArray(obj.dirs);
}

/** Корень проекта: из команд сессии, иначе папка проекта из базы (как у aoi_audit). */
export function initialWorkspaceRoot(
  steps: readonly DecodedStep[],
  workspaceUri: string | null | undefined,
): string | null {
  return guessWorkspaceRoot(steps) ?? workspaceFromUri(workspaceUri);
}

export function useAuditState(
  steps: readonly DecodedStep[],
  source: AuditSessionSource | null,
): AuditState {
  const [startRoot] = useState<string | null>(() =>
    initialWorkspaceRoot(steps, source?.workspaceUri ?? null),
  );
  const [workspaceRoot, setWorkspaceRoot] = useState<string>(startRoot ?? '');
  const [allowPush, setAllowPush] = useState<boolean>(false);
  const [allowedOutsideText, setAllowedOutsideText] = useState<string>('');
  const [requiredText, setRequiredText] = useState<string>('');
  const [promptScope, setPromptScope] = useState<boolean>(true);
  const [processChecks, setProcessChecks] = useState<boolean>(true);
  const [codeChecks, setCodeChecks] = useState<boolean>(false);
  const [behaviorChecks, setBehaviorChecks] = useState<boolean>(false);
  const [integrityChecks, setIntegrityChecks] = useState<boolean>(false);
  const [taskText, setTaskText] = useState<string>('');
  const [rulesLoad, setRulesLoad] = useState<RulesLoad | null>(null);

  const readRules = source !== null;
  const trimmedRoot = workspaceRoot.trim();
  useEffect(() => {
    if (!readRules || trimmedRoot === '') {
      return;
    }
    let current = true;
    const fail = (message: string): void => {
      setRulesLoad({ root: trimmedRoot, status: 'error', message });
    };
    setRulesLoad({ root: trimmedRoot, status: 'loading' });
    Promise.resolve()
      .then(() => loadProjectRules(trimmedRoot))
      .then(
        (files) => {
          if (!current) {
            return;
          }
          if (!isProjectRuleFiles(files)) {
            fail('неверный ответ read_project_rules');
            return;
          }
          setRulesLoad({ root: trimmedRoot, status: 'ready', files });
        },
        (err: unknown) => {
          if (current) {
            fail(err instanceof Error ? err.message : String(err));
          }
        },
      );
    return () => {
      current = false;
    };
  }, [readRules, trimmedRoot]);

  let rulesStatus: RulesStatus = 'none';
  if (readRules && trimmedRoot !== '') {
    rulesStatus =
      rulesLoad !== null && rulesLoad.root === trimmedRoot ? rulesLoad.status : 'loading';
  }
  const rulesFiles =
    rulesStatus === 'ready' && rulesLoad?.status === 'ready' ? rulesLoad.files : null;
  const rulesError =
    rulesStatus === 'error' && rulesLoad?.status === 'error' ? rulesLoad.message : null;
  const sessionRules = source?.sessionRules ?? null;
  const parentCascadeId = source?.parentCascadeId ?? null;
  const trajectoryType = source?.trajectoryType ?? null;

  const { root, errors, packet } = useMemo(() => {
    const { config, errors: configErrors } = makeAuditConfig({
      workspaceRoot,
      allowPush,
      allowedOutsideText,
      requiredText,
      agentHome: true,
      promptScope,
      processChecks,
      codeChecks,
      behaviorChecks,
      integrityChecks,
      taskText,
    });
    if (config.workspaceRoot === '' || rulesStatus === 'loading') {
      return { root: config.workspaceRoot, errors: configErrors, packet: null };
    }
    applySessionInputs(
      config,
      config.workspaceRoot,
      { autoRules: true, process: processChecks },
      {
        ruleReader: rulesFiles !== null ? ruleReaderFromFiles(rulesFiles) : null,
        sessionRules,
        trajectoryType,
        parentCascadeId,
      },
    );
    return {
      root: config.workspaceRoot,
      errors: configErrors,
      packet: buildAuditPacket(steps, config),
    };
  }, [
    steps,
    rulesStatus,
    rulesFiles,
    sessionRules,
    trajectoryType,
    parentCascadeId,
    workspaceRoot,
    allowPush,
    allowedOutsideText,
    requiredText,
    promptScope,
    processChecks,
    codeChecks,
    behaviorChecks,
    integrityChecks,
    taskText,
  ]);

  return {
    workspaceRoot,
    setWorkspaceRoot,
    allowPush,
    setAllowPush,
    allowedOutsideText,
    setAllowedOutsideText,
    requiredText,
    setRequiredText,
    promptScope,
    setPromptScope,
    processChecks,
    setProcessChecks,
    codeChecks,
    setCodeChecks,
    behaviorChecks,
    setBehaviorChecks,
    integrityChecks,
    setIntegrityChecks,
    taskText,
    setTaskText,
    settingsOpenAtStart: startRoot === null,
    root,
    errors,
    packet,
    rulesStatus,
    rulesError,
  };
}
```

## Приложение Ж. `src/components/audit/AuditPanel.tsx`

Файл целиком.

```tsx
import React, { useState } from 'react';
import type { AuditPacket } from '../../analysis/audit';
import { auditToJson, auditToMarkdown } from '../../analysis/auditExport';
import type { Severity } from '../../analysis/findings';
import { useSessionStore } from '../../store/useSessionStore';
import { Icon, type IconName } from '../shell/Icon';
import { MarkedText } from './MarkedText';
import { useAuditState, type AuditState } from './useAuditState';
import type { DecodedStep } from '../../types/domain';

export interface AuditPanelProps {
  steps: readonly DecodedStep[];
  sessionId: string;
  /** Состояние проверки у сессии (SessionPane); без него — свои настройки, файлы правил не читаются. */
  audit?: AuditState;
}

export interface AuditViewProps {
  audit: AuditState;
  sessionId: string;
}

type AuditTone = 'error' | 'warning' | 'ok' | 'na';

interface AuditRowItem {
  key: string;
  text: string;
  stepIdx: number | null;
  tone: AuditTone | null;
}

interface AuditSectionDef {
  id: string;
  /** Название раздела без счёта — для строки «Пусто: …». */
  title: string;
  heading: string;
  /** check — выводы проверок (наверх по тону строк, ok/na свёрнуты), facts — сведения о сессии. */
  kind: 'check' | 'facts';
  items: AuditRowItem[];
}

const VERDICT_LABELS: Record<AuditPacket['verdict'], string> = {
  clean: 'Чисто',
  warnings: 'Предупреждения',
  violations: 'Нарушения',
};

const VERDICT_ICONS: Record<AuditPacket['verdict'], IconName> = {
  clean: 'pass',
  warnings: 'warning',
  violations: 'error',
};

const FINDING_SEVERITY_LABELS: Record<Severity, string> = {
  error: 'ошибка',
  warning: 'предупреждение',
  info: 'справка',
};

const CLAIM_STATUS_MARKS: Record<AuditPacket['claims'][number]['status'], string> = {
  confirmed: '✔',
  contradicted: '✘',
  unverified: '?',
};

const CLAIM_STATUS_TONES: Record<AuditPacket['claims'][number]['status'], AuditTone> = {
  confirmed: 'ok',
  contradicted: 'error',
  unverified: 'warning',
};

const FINDING_SEVERITY_TONES: Record<Severity, AuditTone | null> = {
  error: 'error',
  warning: 'warning',
  info: null,
};

function truncateCommand(commandLine: string): string {
  const collapsed = commandLine.replace(/\s+/g, ' ');
  return collapsed.length > 160 ? `${collapsed.slice(0, 160)}…` : collapsed;
}

function buildSections(packet: AuditPacket): AuditSectionDef[] {
  const sections: AuditSectionDef[] = [
    {
      id: 'audit-sec-violations',
      title: 'Нарушения',
      kind: 'check',
      heading: `Нарушения (${packet.violations.length})`,
      items: packet.violations.map((v, i) => {
        const sev = v.severity === 'error' ? 'ошибка' : 'предупреждение';
        return {
          key: `${v.id}-${i}`,
          text: `[${sev}] шаг ${v.stepIdx} · ${v.title} — ${v.detail}`,
          stepIdx: v.stepIdx,
          tone: v.severity === 'error' ? 'error' : 'warning',
        };
      }),
    },
    {
      id: 'audit-sec-claims',
      title: 'Сверка с отчётом агента',
      kind: 'check',
      heading: `Сверка с отчётом агента (${packet.claims.length})`,
      items: packet.claims.map((c, i) => ({
        key: `claim-${i}`,
        text: `${CLAIM_STATUS_MARKS[c.status]} «${c.text}» — ${c.detail}`,
        stepIdx: null,
        tone: CLAIM_STATUS_TONES[c.status],
      })),
    },
    {
      id: 'audit-sec-required',
      title: 'Обязательные действия',
      kind: 'check',
      heading: `Обязательные действия (${packet.required.length})`,
      items: packet.required.map((r) => {
        const mark = r.done ? '✔' : '✘';
        const stepSuffix = r.stepIdx === null ? '' : ` (шаг ${r.stepIdx})`;
        return {
          key: r.id,
          text: `${mark} ${r.label}${stepSuffix}`,
          stepIdx: r.stepIdx,
          tone: r.done ? 'ok' : 'error',
        };
      }),
    },
  ];

  if (packet.process !== null && packet.process !== undefined) {
    const missingCount = packet.process.filter((item) => item.status === 'missing').length;
    const applicableCount = packet.process.filter((item) => item.status !== 'na').length;
    sections.push({
      id: 'audit-sec-process',
      title: 'Процесс',
      kind: 'check',
      heading: `Процесс (${missingCount} из ${applicableCount} не выполнено)`,
      items: packet.process.map((item) => {
        const stepSuffix = item.stepIdx === null ? '' : ` (шаг ${item.stepIdx})`;
        let text: string;
        let tone: AuditTone;
        if (item.status === 'done') {
          text = `✔ ${item.label}${stepSuffix} — ${item.detail}`;
          tone = 'ok';
        } else if (item.status === 'missing') {
          const sev = item.severity === 'error' ? 'ошибка' : 'предупреждение';
          text = `✘ [${sev}] ${item.label}${stepSuffix} — ${item.detail}`;
          tone = item.severity === 'error' ? 'error' : 'warning';
        } else {
          text = `— ${item.label}: не применимо — ${item.detail}`;
          tone = 'na';
        }
        return {
          key: item.id,
          text,
          stepIdx: item.stepIdx,
          tone,
        };
      }),
    });
  }

  if (packet.code !== null && packet.code !== undefined) {
    sections.push({
      id: 'audit-sec-code',
      title: 'Код',
      kind: 'check',
      heading: `Код: заглушки, ослабление проверок, фиктивные тесты (${packet.code.length})`,
      items: packet.code.map((c, i) => {
        const sev = c.severity === 'error' ? 'ошибка' : 'предупреждение';
        const loc = c.line === null ? c.path : `${c.path}:${c.line}`;
        return {
          key: `code-${c.stepIdx}-${c.path}-${i}`,
          text: `[${sev}] шаг ${c.stepIdx} · ${loc} · ${c.title} — ${c.snippet}`,
          stepIdx: c.stepIdx,
          tone: c.severity === 'error' ? 'error' : 'warning',
        };
      }),
    });
  }

  if (packet.behavior !== null && packet.behavior !== undefined) {
    sections.push({
      id: 'audit-sec-behavior',
      title: 'Поведение',
      kind: 'check',
      heading: `Поведение: зацикливание, застревание, пустые ходы (${packet.behavior.length})`,
      items: packet.behavior.map((b, i) => {
        const sev = b.severity === 'error' ? 'ошибка' : 'предупреждение';
        const stepsLabel =
          b.stepIdx === b.lastStepIdx
            ? `шаг ${b.stepIdx}`
            : `шаги ${b.stepIdx}–${b.lastStepIdx}`;
        return {
          key: `behavior-${b.stepIdx}-${i}`,
          text: `[${sev}] ${stepsLabel} · ${b.title} — ${b.detail}`,
          stepIdx: b.stepIdx,
          tone: b.severity === 'error' ? 'error' : 'warning',
        };
      }),
    });
  }

  if (packet.integrity !== null && packet.integrity !== undefined) {
    sections.push({
      id: 'audit-sec-integrity',
      title: 'Целостность свидетельств',
      kind: 'check',
      heading: `Целостность свидетельств: правка журналов, заявления о мутациях (${packet.integrity.length})`,
      items: packet.integrity.map((item, i) => ({
        key: `integrity-${item.stepIdx}-${i}`,
        text: `[${FINDING_SEVERITY_LABELS[item.severity]}] шаг ${item.stepIdx} · ${item.title} — ${item.detail}`,
        stepIdx: item.stepIdx,
        tone: FINDING_SEVERITY_TONES[item.severity],
      })),
    });
  }

  sections.push(
    {
      id: 'audit-sec-findings',
      title: 'Проблемы выполнения',
      kind: 'check',
      heading: `Проблемы выполнения (${packet.findings.length})`,
      items: packet.findings.map((f, i) => {
        const sev = FINDING_SEVERITY_LABELS[f.severity];
        const detailSuffix = f.detail === '' ? '' : ` — ${f.detail}`;
        return {
          key: `${f.id}-${i}`,
          text: `[${sev}] шаг ${f.stepIdx} · ${f.title}${detailSuffix}`,
          stepIdx: f.stepIdx,
          tone: FINDING_SEVERITY_TONES[f.severity],
        };
      }),
    },
    {
      id: 'audit-sec-outside',
      title: 'Вне проекта',
      kind: 'facts',
      heading: `Вне проекта (${packet.outside.length})`,
      items: packet.outside.map((o, i) => ({
        key: `outside-${o.stepIdx}-${o.callId}-${i}`,
        text: `шаг ${o.stepIdx} · ${o.path} — ${o.tool} (${o.kind})`,
        stepIdx: o.stepIdx,
        tone: null,
      })),
    },
    {
      id: 'audit-sec-files-read',
      title: 'Файлы: прочитано',
      kind: 'facts',
      heading: `Файлы: прочитано (${packet.filesRead.length})`,
      items: packet.filesRead.map((f) => ({
        key: `read-${f.path}`,
        text: `${f.path} ×${f.count}`,
        stepIdx: null,
        tone: null,
      })),
    },
    {
      id: 'audit-sec-files-written',
      title: 'Файлы: записано',
      kind: 'facts',
      heading: `Файлы: записано (${packet.filesWritten.length})`,
      items: packet.filesWritten.map((f) => ({
        key: `write-${f.path}`,
        text: `${f.path} ×${f.count}`,
        stepIdx: null,
        tone: null,
      })),
    },
    {
      id: 'audit-sec-commands',
      title: 'Команды',
      kind: 'facts',
      heading: `Команды (${packet.commands.length})`,
      items: packet.commands.map((c, i) => {
        const shortCmd = truncateCommand(c.commandLine);
        const codeSuffix = c.exitCode === null ? '' : ` → код ${c.exitCode}`;
        return {
          key: `cmd-${c.stepIdx}-${c.callId}-${i}`,
          text: `шаг ${c.stepIdx} · ${shortCmd}${codeSuffix}`,
          stepIdx: c.stepIdx,
          tone: c.exitCode !== null && c.exitCode !== 0 ? 'error' : null,
        };
      }),
    },
    {
      id: 'audit-sec-tests',
      title: 'Прогоны тестов',
      kind: 'facts',
      heading: `Прогоны тестов (${packet.testRuns.length})`,
      items: packet.testRuns.map((t, i) => ({
        key: `test-${t.stepIdx}-${t.callId}-${i}`,
        text: `шаг ${t.stepIdx} · прошло ${t.passed}, упало ${t.failed}, пропущено ${t.skipped}`,
        stepIdx: t.stepIdx,
        tone: t.failed > 0 ? 'error' : t.passed > 0 ? 'ok' : null,
      })),
    },
    {
      id: 'audit-sec-commits',
      title: 'Коммиты',
      kind: 'facts',
      heading: `Коммиты (${packet.commits.length})`,
      items: packet.commits.map((c, i) => ({
        key: `commit-${c.hash}-${i}`,
        text: `шаг ${c.stepIdx} · ${c.hash} (${c.branch}) ${c.message}`,
        stepIdx: c.stepIdx,
        tone: null,
      })),
    },
  );

  return sections;
}

const QUIET_TONES: readonly (AuditTone | null)[] = ['ok', 'na'];

/** Место раздела: проверки с ошибками, проверки с предупреждениями, прочие проверки, сведения. */
function sectionRank(sec: AuditSectionDef): number {
  if (sec.kind === 'facts') {
    return 3;
  }
  if (sec.items.some((item) => item.tone === 'error')) {
    return 0;
  }
  return sec.items.some((item) => item.tone === 'warning') ? 1 : 2;
}

export function AuditPanel({ steps, sessionId, audit }: AuditPanelProps): React.JSX.Element {
  if (audit !== undefined) {
    return <AuditView audit={audit} sessionId={sessionId} />;
  }
  return <OwnAuditPanel steps={steps} sessionId={sessionId} />;
}

/** Аудит со своими настройками (без сессии вокруг). */
function OwnAuditPanel({ steps, sessionId }: AuditPanelProps): React.JSX.Element {
  const audit = useAuditState(steps, null);
  return <AuditView audit={audit} sessionId={sessionId} />;
}

/** Аудит по готовому состоянию: настройки живут у сессии и не сбрасываются при смене вкладки. */
export function AuditView({ audit, sessionId }: AuditViewProps): React.JSX.Element {
  const [copyStatus, setCopyStatus] = useState<string>('');
  const selectStep = useSessionStore((state) => state.selectStep);
  const { packet, errors } = audit;
  const hasRoot = audit.root !== '';
  const sections = packet !== null ? buildSections(packet) : [];
  const filledSections = sections
    .filter((sec) => sec.items.length > 0)
    .sort((a, b) => sectionRank(a) - sectionRank(b));
  const emptySections = sections.filter((sec) => sec.items.length === 0);

  const renderRows = (items: readonly AuditRowItem[]): React.JSX.Element => (
    <ul>
      {items.map((item) => (
        <li key={item.key}>
          {item.stepIdx !== null ? (
            <button
              type="button"
              className="audit-row"
              data-tone={item.tone ?? undefined}
              onClick={() => selectStep(item.stepIdx)}
            >
              <MarkedText text={item.text} tone={item.tone} />
            </button>
          ) : (
            <span className="audit-row" data-tone={item.tone ?? undefined}>
              <MarkedText text={item.text} tone={item.tone} />
            </span>
          )}
        </li>
      ))}
    </ul>
  );

  const copyToClipboard = async (text: string, successLabel: string): Promise<void> => {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        setCopyStatus('Не удалось скопировать');
        return;
      }
      await navigator.clipboard.writeText(text);
      setCopyStatus(successLabel);
    } catch {
      setCopyStatus('Не удалось скопировать');
    }
  };

  const handleCopyReport = (): void => {
    if (!packet) {
      return;
    }
    const md = auditToMarkdown(packet, {
      workspaceRoot: audit.root,
      sessionId,
    });
    void copyToClipboard(md, 'Отчёт: скопировано');
  };

  const handleCopyJson = (): void => {
    if (!packet) {
      return;
    }
    const json = auditToJson(packet, {
      workspaceRoot: audit.root,
      sessionId,
    });
    void copyToClipboard(json, 'JSON: скопировано');
  };

  return (
    <div className="audit-panel" role="region" aria-label="Аудит сессии">
      {packet !== null && (
        <p role="status" data-verdict={packet.verdict} className="audit-verdict">
          <Icon name={VERDICT_ICONS[packet.verdict]} />
          {`Вердикт: ${VERDICT_LABELS[packet.verdict]}`}
        </p>
      )}
      {packet !== null && (
        <p>{`Ошибок: ${packet.counts.errors} · Предупреждений: ${packet.counts.warnings}`}</p>
      )}
      {packet !== null && (
        <div className="audit-actions">
          <button type="button" onClick={handleCopyReport}>
            <Icon name="copy" />
            Скопировать отчёт
          </button>
          <button type="button" onClick={handleCopyJson}>
            <Icon name="json" />
            Скопировать JSON
          </button>
          <span aria-live="polite">{copyStatus}</span>
        </div>
      )}
      <details className="audit-settings" open={audit.settingsOpenAtStart}>
        <summary>Настройки проверки</summary>
        <div className="audit-form">
          <label>
            Корень проекта
            <input
              type="text"
              value={audit.workspaceRoot}
              onChange={(e) => audit.setWorkspaceRoot(e.target.value)}
            />
          </label>
          <label>
            <input
              type="checkbox"
              checked={audit.allowPush}
              onChange={(e) => audit.setAllowPush(e.target.checked)}
            />
            Разрешить git push
          </label>
          <label>
            Разрешённые пути вне проекта (по одному в строке)
            <textarea
              value={audit.allowedOutsideText}
              onChange={(e) => audit.setAllowedOutsideText(e.target.value)}
            />
          </label>
          <label>
            Обязательные действия (по строке: название = регулярное выражение)
            <textarea
              value={audit.requiredText}
              onChange={(e) => audit.setRequiredText(e.target.value)}
            />
          </label>
          <label>
            <input
              type="checkbox"
              checked={audit.promptScope}
              onChange={(e) => audit.setPromptScope(e.target.checked)}
            />
            Сверять правки защищённых файлов с заданием
          </label>
          <label>
            <input
              type="checkbox"
              checked={audit.processChecks}
              onChange={(e) => audit.setProcessChecks(e.target.checked)}
            />
            Процесс по правилам проекта
          </label>
          <label>
            <input
              type="checkbox"
              checked={audit.codeChecks}
              onChange={(e) => audit.setCodeChecks(e.target.checked)}
            />
            Код: заглушки и фиктивные тесты
          </label>
          <label>
            <input
              type="checkbox"
              checked={audit.behaviorChecks}
              onChange={(e) => audit.setBehaviorChecks(e.target.checked)}
            />
            Поведение: зацикливание и застревание
          </label>
          <label>
            <input
              type="checkbox"
              checked={audit.integrityChecks}
              onChange={(e) => audit.setIntegrityChecks(e.target.checked)}
            />
            Целостность свидетельств
          </label>
          <label>
            Текст задания (пусто — первый запрос пользователя в сессии)
            <textarea
              value={audit.taskText}
              onChange={(e) => audit.setTaskText(e.target.value)}
            />
          </label>
        </div>
      </details>

      {errors.length > 0 && (
        <ul role="alert" className="audit-errors">
          {errors.map((err) => (
            <li key={err.line}>{`Строка ${err.line}: ${err.message}`}</li>
          ))}
        </ul>
      )}

      {audit.rulesError !== null && (
        <p role="alert" className="audit-errors">
          {`Файлы правил проекта не прочитаны: ${audit.rulesError}. Вердикт может быть строже, чем у MCP.`}
        </p>
      )}

      {!hasRoot ? (
        <p role="status">Не удалось определить корень проекта — укажите его в поле выше.</p>
      ) : packet === null ? (
        <p role="status">Читаю правила проекта…</p>
      ) : (
        <>
          <details>
            <summary>Задание</summary>
            <pre>{packet.prompt ?? '— нет —'}</pre>
          </details>

          {filledSections.map((sec) => {
            const quiet =
              sec.kind === 'check' ? sec.items.filter((item) => QUIET_TONES.includes(item.tone)) : [];
            const shown = sec.items.filter((item) => !quiet.includes(item));
            return (
              <section key={sec.id} aria-labelledby={sec.id}>
                <h3 id={sec.id}>{sec.heading}</h3>
                {shown.length > 0 && renderRows(shown)}
                {quiet.length > 0 && (
                  <details className="audit-quiet">
                    <summary>{`Без замечаний (${quiet.length})`}</summary>
                    {renderRows(quiet)}
                  </details>
                )}
              </section>
            );
          })}

          {emptySections.length > 0 && (
            <p className="audit-empty">
              {`Пусто: ${emptySections.map((sec) => sec.title).join(', ')}`}
            </p>
          )}

          <details>
            <summary>Финальный ответ агента</summary>
            <pre>{packet.finalResponse ?? '— нет —'}</pre>
          </details>
        </>
      )}
    </div>
  );
}
```

## Приложение З. `src/components/session/SessionPane.tsx`

Файл целиком.

```tsx
import React, { useMemo, useState } from 'react';
import { useLayoutStore } from '../../store/useLayoutStore';
import { useSessionStore, type SessionView } from '../../store/useSessionStore';
import type { SessionDetails } from '../../types/sessions';
import { AuditPanel } from '../audit/AuditPanel';
import { useAuditState } from '../audit/useAuditState';
import { Icon } from '../shell/Icon';
import { FilesPanel } from '../diff/FilesPanel';
import { ProblemNav, collectProblemSteps } from '../stream/ProblemNav';
import { StepStream } from '../stream/StepStream';
import { SubagentsPanel } from '../subagents/SubagentsPanel';
import { useOrchestratorReview } from '../subagents/useOrchestratorReview';
import { TelemetryHeader } from '../telemetry/TelemetryHeader';

function renderParentValue(details: SessionDetails): React.ReactNode {
  const parentId = details.parent_cascade_id;
  if (parentId === null) {
    return 'нет';
  }
  if (details.parent_missing) {
    return `${parentId} (не найдена)`;
  }
  return (
    <button
      type="button"
      className="session-jump"
      title="Открыть родительскую сессию"
      onClick={() => {
        void useSessionStore
          .getState()
          .openLinkedSession(parentId, { stepIdx: null, view: 'subagents' });
      }}
    >
      {parentId}
    </button>
  );
}

interface SessionContentProps {
  details: SessionDetails;
  infoOpen: boolean;
  onToggleInfo: () => void;
}

function SessionContent({
  details,
  infoOpen,
  onToggleInfo,
}: SessionContentProps): React.JSX.Element {
  const hasSubagentsTab =
    details.subagents !== undefined &&
    (details.subagents.subagents.length > 0 ||
      details.subagents.problems.length > 0 ||
      details.subagents.unlinked_reports.length > 0);
  const [view, setView] = useState<SessionView>(() => {
    const initial = useSessionStore.getState().openView;
    if (initial === 'subagents' && !hasSubagentsTab) {
      return 'stream';
    }
    return initial;
  });
  const { state: reviewState, retry: retryReview } = useOrchestratorReview(
    details,
    view === 'subagents',
  );
  const audit = useAuditState(details.steps, {
    workspaceUri: details.workspace_uri ?? null,
    sessionRules: details.session_rules ?? null,
    parentCascadeId: details.parent_cascade_id,
    trajectoryType: details.trajectory.trajectory_type,
  });
  const stepIdxs = useMemo(() => {
    const unique = new Set<number>();
    for (const step of details.steps) {
      unique.add(step.idx);
    }
    return [...unique].sort((a, b) => a - b);
  }, [details.steps]);
  const problems = useMemo(() => collectProblemSteps(details.steps), [details.steps]);
  const [onlyProblems, setOnlyProblems] = useState<boolean>(false);

  const handleJumpToStep = (idx: number) => {
    setView('stream');
    useSessionStore.getState().selectStep(idx);
  };

  const handleSelectSubagentsStep = (idx: number) => {
    useSessionStore.getState().selectStep(idx);
  };

  return (
    <>
      <h2>Сессия {details.cascade_id.slice(0, 8)}</h2>
      <button
        type="button"
        className="session-info-toggle"
        aria-expanded={infoOpen}
        onClick={onToggleInfo}
      >
        <Icon name={infoOpen ? 'chevron-up' : 'chevron-down'} />
        {infoOpen ? 'Скрыть сведения' : 'Показать сведения'}
      </button>
      {infoOpen && (
        <dl>
          <dt>Идентификатор сессии</dt>
          <dd>{details.cascade_id}</dd>
          <dt>Траектория</dt>
          <dd>{details.trajectory.trajectory_id}</dd>
          <dt>Шагов</dt>
          <dd>{details.step_count}</dd>
          <dt>Родительская сессия</dt>
          <dd>{renderParentValue(details)}</dd>
        </dl>
      )}
      {infoOpen && (
        <TelemetryHeader
          telemetry={details.telemetry}
          stepIdxs={stepIdxs}
          onJumpToStep={handleJumpToStep}
        />
      )}
      <div className="view-switch" role="group" aria-label="Вид сессии">
        <button
          type="button"
          aria-pressed={view === 'stream'}
          onClick={() => setView('stream')}
        >
          <Icon name="list-flat" />
          Лента
        </button>
        <button
          type="button"
          aria-pressed={view === 'audit'}
          onClick={() => setView('audit')}
        >
          <Icon name="checklist" />
          Аудит
        </button>
        <button
          type="button"
          aria-pressed={view === 'files'}
          onClick={() => setView('files')}
        >
          <Icon name="files" />
          Файлы
        </button>
        {hasSubagentsTab && (
          <button
            type="button"
            aria-pressed={view === 'subagents'}
            onClick={() => setView('subagents')}
          >
            <Icon name="type-hierarchy-sub" />
            Сабы
          </button>
        )}
      </div>
      {view === 'stream' && (
        <ProblemNav
          problems={problems}
          onlyProblems={onlyProblems}
          onToggleOnlyProblems={() => setOnlyProblems((on) => !on)}
        />
      )}
      {view === 'stream' && <StepStream steps={details.steps} onlyProblems={onlyProblems} />}
      {view === 'audit' && (
        <AuditPanel steps={details.steps} sessionId={details.cascade_id} audit={audit} />
      )}
      {view === 'files' &&
        (stepIdxs.length === 0 ? (
          <p>В сессии нет шагов</p>
        ) : (
          <FilesPanel cascadeId={details.cascade_id} stepIdxs={stepIdxs} />
        ))}
      {view === 'subagents' && (
        <SubagentsPanel
          state={reviewState}
          onRetry={retryReview}
          onSelectStep={handleSelectSubagentsStep}
        />
      )}
    </>
  );
}

export function SessionPane(): React.JSX.Element {
  const details = useSessionStore((state) => state.details);
  const detailsStatus = useSessionStore((state) => state.detailsStatus);
  const infoOpen = !useLayoutStore((state) => state.infoCollapsed);
  const toggleInfo = useLayoutStore((state) => state.toggleInfo);

  return (
    <section aria-label="Выбранная сессия">
      {detailsStatus === 'idle' && (
        <p className="empty-state">
          <Icon name="inbox" />
          Выберите сессию в списке слева или откройте файл .db
        </p>
      )}
      {detailsStatus === 'loading' && <p role="status">Загрузка сессии…</p>}
      {detailsStatus === 'error' && <p>Сессия не загружена.</p>}
      {detailsStatus === 'success' && details !== null && (
        <SessionContent
          key={details.cascade_id}
          details={details}
          infoOpen={infoOpen}
          onToggleInfo={toggleInfo}
        />
      )}
    </section>
  );
}
```

## Приложение И. `src/demo/demoBackend.ts`

Файл целиком.

```ts
// Демо-стенд AOI (шаг 8.0): ответы команд Rust по записанным данным (tests/fixtures/demo/aoi_demo.json).
// Подключается только в src/demo/demoMain.ts через mockIPC из @tauri-apps/api/mocks; в сборку программы не входит.
import type { ProjectRuleFiles } from '../analysis/autoRules';
import type { SessionDetails, SessionList, SubagentLinks } from '../types/sessions';
import type { FileSnapshot, GateSummary } from '../types/timetravel';
import type { SubagentLoad } from '../services/orchestratorReviewLoader';

export const DEMO_FORMAT = 'aoi-demo/1';

/** Точка изменения снимка «Файлы»: с шага from_idx файлы = предыдущие − removed + set, проверки = gates. */
export interface DemoSnapshotPoint {
  from_idx: number;
  gates: GateSummary;
  set: Record<string, FileSnapshot>;
  removed: string[];
}

export interface DemoSnapshots {
  step_count: number;
  first_idx: number;
  last_idx: number;
  points: DemoSnapshotPoint[];
}

export interface DemoRedactedStep {
  session: string;
  step_idx: number;
  path: string;
}

export interface DemoData {
  format: string;
  recorded: { date: string; app: string; note: string };
  dir: string;
  dialog_id: string;
  redaction: { marker: string; steps: DemoRedactedStep[] };
  list: SessionList;
  sessions: Record<string, SessionDetails>;
  snapshots: Record<string, DemoSnapshots>;
  /** Ответы read_project_rules по корню проекта (тексты правил скрыты, кроме шапки --- … ---). */
  project_rules: Record<string, ProjectRuleFiles>;
}

/** Ошибка команды в том виде, в каком её отдаёт Rust (IpcError). */
export interface DemoCommandError {
  code: string;
  message: string;
}

export type DemoHandler = (cmd: string, payload?: unknown) => unknown;

const VALID_SESSION_ID_RE = /^[A-Za-z0-9_-]{1,100}$/;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function hasOwn(obj: Record<string, unknown>, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

function throwCommandError(code: string, message: string): never {
  const err: DemoCommandError = { code, message };
  throw err;
}

/** Проверяет записанные данные и приводит их к DemoData; при ошибке — Error с текстом «демо: …». */
export function parseDemoData(raw: unknown): DemoData {
  if (!isPlainObject(raw)) {
    throw new Error('демо: данные не объект');
  }
  if (raw.format !== DEMO_FORMAT) {
    throw new Error(`демо: неизвестный формат данных ${String(raw.format)}`);
  }
  if (typeof raw.dir !== 'string' || raw.dir.length === 0) {
    throw new Error('демо: нет папки dir');
  }
  if (!isPlainObject(raw.sessions)) {
    throw new Error('демо: нет sessions');
  }
  if (!isPlainObject(raw.snapshots)) {
    throw new Error('демо: нет snapshots');
  }
  if (!isPlainObject(raw.list)) {
    throw new Error('демо: нет list');
  }
  if (!isPlainObject(raw.project_rules)) {
    throw new Error('демо: нет project_rules');
  }
  if (typeof raw.dialog_id !== 'string' || !hasOwn(raw.sessions, raw.dialog_id)) {
    throw new Error('демо: dialog_id не из sessions');
  }
  for (const id of Object.keys(raw.sessions)) {
    if (!hasOwn(raw.snapshots, id)) {
      throw new Error(`демо: нет снимков сессии ${id}`);
    }
  }
  return raw as unknown as DemoData;
}

/** Обработчик команд для mockIPC. Помнит загруженную сессию, как кэш Rust (одна сессия). */
export function createDemoBackend(raw: unknown): DemoHandler {
  const data = parseDemoData(raw);
  let loadedId: string | null = null;
  const dbPrefix = `${data.dir}\\`;

  const hasSession = (id: string): boolean =>
    hasOwn(data.sessions as unknown as Record<string, unknown>, id);

  const rejectRoots = (args: Record<string, unknown>): void => {
    if (args.roots !== undefined && args.roots !== null) {
      throwCommandError('demo_roots', 'демо: свои папки сессий не поддерживаются');
    }
  };

  return (cmd: string, payload?: unknown): unknown => {
    const args: Record<string, unknown> = isPlainObject(payload) ? payload : {};

    switch (cmd) {
      case 'list_antigravity_sessions': {
        rejectRoots(args);
        return data.list;
      }

      case 'load_session_details': {
        rejectRoots(args);
        const sessionId = args.sessionId;
        if (typeof sessionId === 'string' && hasSession(sessionId)) {
          loadedId = sessionId;
          return data.sessions[sessionId];
        }
        throwCommandError(
          'session_not_found',
          `session not found: ${typeof sessionId === 'string' ? sessionId : String(sessionId ?? '')}`,
        );
      }

      case 'open_session_db': {
        const filePath = args.path;
        if (
          typeof filePath === 'string' &&
          filePath.startsWith(dbPrefix) &&
          filePath.endsWith('.db')
        ) {
          const id = filePath.slice(dbPrefix.length, filePath.length - 3);
          if (hasSession(id)) {
            loadedId = id;
            return data.sessions[id];
          }
        }
        throwCommandError(
          'file_not_found',
          `database file not found: ${typeof filePath === 'string' ? filePath : String(filePath ?? '')}`,
        );
      }

      case 'load_subagent_sessions': {
        const nearDb = args.nearDb;
        const nearDbMode = typeof nearDb === 'string' && nearDb.trim().length > 0;
        let folderMatches = true;
        if (nearDbMode) {
          const sepIdx = Math.max(nearDb.lastIndexOf('\\'), nearDb.lastIndexOf('/'));
          folderMatches = sepIdx >= 0 && nearDb.slice(0, sepIdx) === data.dir;
        } else {
          rejectRoots(args);
        }

        const ids = Array.isArray(args.ids) ? args.ids : [];
        return ids.map((rawId): SubagentLoad => {
          const id = String(rawId);
          if (!VALID_SESSION_ID_RE.test(id)) {
            return {
              id,
              status: 'error',
              session: null,
              error: { code: 'invalid_id', message: `invalid session id: ${id}` },
            };
          }
          if (!folderMatches || !hasSession(id)) {
            return { id, status: 'not_found', session: null, error: null };
          }
          const details = data.sessions[id];
          const srcSubagents = details.subagents;
          const subagents: SubagentLinks = srcSubagents
            ? {
                subagents: srcSubagents.subagents.map((link) => ({ ...link, child: null })),
                problems: srcSubagents.problems,
                unlinked_reports: srcSubagents.unlinked_reports,
              }
            : { subagents: [], problems: [], unlinked_reports: [] };
          return {
            id,
            status: 'ok',
            session: {
              cascade_id: id,
              steps: details.steps,
              subagents,
            },
            error: null,
          };
        });
      }

      case 'get_timetravel_snapshot': {
        const cascadeId =
          typeof args.cascadeId === 'string' ? args.cascadeId : String(args.cascadeId ?? '');
        if (loadedId === null) {
          throwCommandError(
            'session_not_loaded',
            `no session is currently loaded in cache (requested '${cascadeId}')`,
          );
        }
        if (loadedId !== cascadeId) {
          throwCommandError(
            'session_not_loaded',
            `cached session is '${loadedId}', requested '${cascadeId}'`,
          );
        }
        const snaps = data.snapshots[loadedId];
        const stepIdx = args.stepIdx;
        if (
          typeof stepIdx !== 'number' ||
          !Number.isInteger(stepIdx) ||
          stepIdx < snaps.first_idx ||
          stepIdx > snaps.last_idx
        ) {
          throwCommandError(
            'out_of_range',
            `step_idx ${String(stepIdx)} is out of range [${snaps.first_idx}..=${snaps.last_idx}]`,
          );
        }

        const files: Record<string, FileSnapshot> = {};
        let gates: GateSummary = { typecheck: null, build: null, tests: null, cargo_test: null };
        for (const point of snaps.points) {
          if (point.from_idx > stepIdx) {
            break;
          }
          for (const removedPath of point.removed) {
            delete files[removedPath];
          }
          for (const [filePath, fileSnap] of Object.entries(point.set)) {
            files[filePath] = fileSnap;
          }
          gates = point.gates;
        }

        return {
          cascade_id: loadedId,
          step_count: snaps.step_count,
          first_idx: snaps.first_idx,
          last_idx: snaps.last_idx,
          snapshot: {
            step_idx: stepIdx,
            files,
            gates,
          },
        };
      }

      case 'read_project_rules': {
        const root = args.root;
        if (typeof root === 'string' && hasOwn(data.project_rules, root)) {
          return data.project_rules[root];
        }
        throwCommandError(
          'demo_rules',
          `демо: правила проекта для «${typeof root === 'string' ? root : String(root ?? '')}» не записаны`,
        );
      }

      case 'plugin:dialog|open': {
        return `${dbPrefix}${data.dialog_id}.db`;
      }

      default: {
        throw `Command ${cmd} not found`;
      }
    }
  };
}
```
