use crate::domain::DomainError;
use serde::{Deserialize, Serialize};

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

// CONTRACT-STUB: шаг 8.12 — заготовка чтения файлов правил проекта; реализацию пишет builder по docs/tasks/step_8.12_tz.md (Приложение А).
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

/// Читает файлы правил для корня проекта и домашней папки; чего нет на диске — в ответ не попадает.
pub fn collect_project_rules(_root: &str, _home: Option<&str>) -> ProjectRuleFilesDto {
    todo!("CONTRACT-STUB: collect_project_rules (шаг 8.12)")
}
