// CONTRACT-STUB
use serde::{Deserialize, Serialize};

use crate::domain::RawStepRow;
use crate::engine::step_decoder::StepDecoderError;

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq, Default)]
pub struct SessionExtras {
    pub messages: Vec<IncomingMessageInfo>,
    pub notices: Vec<SystemNoticeInfo>,
    pub checkpoints: Vec<CheckpointInfo>,
    pub decode_report: DecodeReport,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct IncomingMessageInfo {
    pub step_idx: i64,
    pub kind: MessageKind,
    pub sender: Option<String>,
    pub recipient: Option<String>,
    pub title: Option<String>,
    pub content: String,
    pub task: Option<TaskInfo>,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub enum MessageKind {
    AgentMessage,
    TaskNotification,
    System,
    Plain,
    Other(String),
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct TaskInfo {
    pub task_id: Option<String>,
    pub outcome: TaskOutcome,
    pub call_id: Option<String>,
    pub tool_name: Option<String>,
    pub exit_code: Option<i32>,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub enum TaskOutcome {
    Finished,
    Canceled,
    Unrecognized,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct SystemNoticeInfo {
    pub step_idx: i64,
    pub text: String,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct CheckpointInfo {
    pub step_idx: i64,
    pub summary: String,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq, Default)]
pub struct DecodeReport {
    pub unknown: Vec<UnknownItem>,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct UnknownItem {
    pub what: String,
    pub count: u64,
    pub first_step_idx: i64,
}

pub fn decode_extras(_steps: &[RawStepRow]) -> Result<SessionExtras, StepDecoderError> {
    todo!("CONTRACT-STUB")
}
