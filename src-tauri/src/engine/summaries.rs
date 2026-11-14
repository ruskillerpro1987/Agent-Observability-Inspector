// CONTRACT-STUB
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;
use std::fmt;
use std::path::Path;

pub const SUMMARIES_FILE_NAME: &str = "conversation_summaries.db";

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct ConversationInfo {
    pub title: String,
    pub preview: String,
    pub step_count: i64,
    pub last_modified_unix_ms: i64,
    pub workspace_uris: Vec<String>,
    pub agent_name: String,
    pub parent_conversation_id: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct SummaryRowProblem {
    pub conversation_id: String,
    pub detail: String,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ConversationSummaries {
    pub by_id: BTreeMap<String, ConversationInfo>,
    pub row_problems: Vec<SummaryRowProblem>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum SummariesError {
    Io { path: String, detail: String },
    Db { path: String, detail: String },
}

impl fmt::Display for SummariesError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            SummariesError::Io { path, detail } => {
                write!(f, "summaries io error at {path}: {detail}")
            }
            SummariesError::Db { path, detail } => {
                write!(f, "summaries db error at {path}: {detail}")
            }
        }
    }
}

impl std::error::Error for SummariesError {}

pub fn parse_summary_time(_s: &str) -> Option<i64> {
    todo!("not implemented: step 7.1")
}

pub fn parse_workspace_uris(_s: &str) -> Option<Vec<String>> {
    todo!("not implemented: step 7.1")
}

pub fn read_conversation_summaries(
    _path: &Path,
) -> Result<Option<ConversationSummaries>, SummariesError> {
    todo!("not implemented: step 7.1")
}
