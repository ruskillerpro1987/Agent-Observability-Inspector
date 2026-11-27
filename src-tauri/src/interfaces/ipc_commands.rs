use crate::domain::DomainError;
use serde::{Deserialize, Serialize};
use std::fs;
#[cfg(windows)]
use std::os::windows::process::CommandExt;
use std::path::Path;
use std::process::Command;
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

/// Коммит по git: сообщение целиком и файлы (`git show --name-only`), пути относительно корня репозитория.
#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct CommitFilesDto {
    pub hash: String,
    pub message: String,
    pub files: Vec<String>,
}

/// Не больше стольких хешей за один вызов read_commit_files.
pub const MAX_COMMIT_HASHES: usize = 500;

#[cfg(windows)]
const CREATE_NO_WINDOW: u32 = 0x0800_0000;

fn is_valid_commit_hash(hash: &str) -> bool {
    (7..=40).contains(&hash.len()) && hash.bytes().all(|b| b.is_ascii_hexdigit())
}

fn read_single_commit_files(root: &str, hash: &str) -> Option<CommitFilesDto> {
    let mut command = Command::new("git");
    command.args([
        "-C",
        root,
        "show",
        "--no-renames",
        "--name-only",
        "--format=%B%x00",
        hash,
    ]);
    #[cfg(windows)]
    {
        command.creation_flags(CREATE_NO_WINDOW);
    }
    let output = command.output().ok()?;
    if !output.status.success() {
        return None;
    }
    let stdout = String::from_utf8_lossy(&output.stdout);
    let (message, rest) = stdout.split_once('\0')?;
    let files = rest
        .lines()
        .map(str::trim)
        .filter(|line| !line.is_empty())
        .map(str::to_string)
        .collect();
    Some(CommitFilesDto {
        hash: hash.to_string(),
        message: message.to_string(),
        files,
    })
}

/// Читает сообщение и список файлов для каждого коммита из git; отсутствующие/недоступные дают None.
pub fn collect_commit_files(
    root: &str,
    hashes: &[String],
) -> Result<Vec<Option<CommitFilesDto>>, IpcError> {
    if hashes.len() > MAX_COMMIT_HASHES {
        return Err(IpcError::new(
            "invalid_argument",
            format!(
                "слишком много коммитов: {} (максимум {MAX_COMMIT_HASHES})",
                hashes.len()
            ),
        ));
    }
    for hash in hashes {
        if !is_valid_commit_hash(hash) {
            return Err(IpcError::new(
                "invalid_argument",
                format!("не хеш коммита: «{hash}»"),
            ));
        }
    }
    let root = trim_path(root);
    if root.is_empty() || !Path::new(root).is_dir() {
        return Ok(vec![None; hashes.len()]);
    }
    Ok(hashes
        .iter()
        .map(|hash| read_single_commit_files(root, hash))
        .collect())
}

#[tauri::command]
pub async fn read_commit_files(
    root: String,
    hashes: Vec<String>,
) -> Result<Vec<Option<CommitFilesDto>>, IpcError> {
    tauri::async_runtime::spawn_blocking(move || collect_commit_files(&root, &hashes))
        .await
        .map_err(|e| IpcError::new("internal", e.to_string()))?
}
