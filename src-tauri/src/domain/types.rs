use crate::domain::errors::DomainError;
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct TrajectoryMeta {
    pub trajectory_id: String,
    pub cascade_id: String,
    pub trajectory_type: i64,
    pub source: i64,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct RawStepRow {
    pub idx: i64,
    pub step_type: i64,
    pub status: i64,
    pub has_subtrajectory: bool,
    pub metadata: Option<Vec<u8>>,
    pub error_details: Option<Vec<u8>>,
    pub permissions: Option<Vec<u8>>,
    pub task_details: Option<Vec<u8>>,
    pub render_info: Option<Vec<u8>>,
    pub step_payload: Option<Vec<u8>>,
    pub step_format: i64,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct RawGenMetadataRow {
    pub idx: i64,
    pub data: Option<Vec<u8>>,
    pub size: i64,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct RawExecutorMetadataRow {
    pub idx: i64,
    pub data: Option<Vec<u8>>,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub enum StepType {
    UserPrompt,
    ModelTurn,
    ToolResult,
    IncomingMessage,
    Unknown(i64),
}

impl StepType {
    pub fn from_code(code: i64) -> Self {
        match code {
            14 => StepType::UserPrompt,
            15 => StepType::ModelTurn,
            132 => StepType::ToolResult,
            101 => StepType::IncomingMessage,
            other => StepType::Unknown(other),
        }
    }

    pub fn code(&self) -> i64 {
        match self {
            StepType::UserPrompt => 14,
            StepType::ModelTurn => 15,
            StepType::ToolResult => 132,
            StepType::IncomingMessage => 101,
            StepType::Unknown(code) => *code,
        }
    }
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct FileReadRange {
    pub start_line: u64,
    pub end_line: u64,
    pub total_lines: u64,
}

impl FileReadRange {
    pub fn new(start_line: u64, end_line: u64, total_lines: u64) -> Result<Self, DomainError> {
        if start_line < 1 || start_line > end_line || end_line > total_lines {
            return Err(DomainError::InvalidRange {
                start_line,
                end_line,
                total_lines,
            });
        }
        Ok(Self {
            start_line,
            end_line,
            total_lines,
        })
    }

    pub fn is_full(&self) -> bool {
        self.start_line == 1 && self.end_line == self.total_lines
    }
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq)]
pub struct ToolCallInfo {
    pub call_id: String,
    pub tool_name: String,
    pub arguments: serde_json::Map<String, serde_json::Value>,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq)]
pub struct ToolResultInfo {
    pub call_id: String,
    pub tool_name: String,
    pub status: i64,
    pub text: String,
    pub exit_code: Option<i32>,
    pub file_range: Option<FileReadRange>,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq)]
pub struct DecodedStep {
    pub idx: i64,
    pub step_type: StepType,
    pub status: i64,
    pub user_prompt: Option<String>,
    pub thoughts: Option<String>,
    pub final_response: Option<String>,
    pub tool_calls: Vec<ToolCallInfo>,
    pub tool_result: Option<ToolResultInfo>,
}
