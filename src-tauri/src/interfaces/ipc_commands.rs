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

// CONTRACT-STUB: шаг 8.8 — заготовка темы окна; реализацию пишет builder по docs/tasks/step_8.8_tz.md §1.
pub fn window_theme_from(_value: Option<&str>) -> Result<Option<tauri::Theme>, IpcError> {
    todo!("CONTRACT-STUB: window_theme_from (шаг 8.8)")
}
