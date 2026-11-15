// CONTRACT-STUB
use std::path::Path;

use serde::{Deserialize, Serialize};

use crate::domain::DecodedStep;
use crate::engine::extras_decoder::IncomingMessageInfo;

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq, Default)]
pub struct SubagentLinks {
    pub subagents: Vec<SubagentLink>,
    pub problems: Vec<LinkProblem>,
    pub unlinked_reports: Vec<UnlinkedReport>,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct SubagentLink {
    pub conversation_id: String,
    pub call_step_idx: i64,
    pub result_step_idx: i64,
    pub call_id: String,
    pub batch_index: u32,
    pub prompt: Option<String>,
    pub role: Option<String>,
    pub type_name: Option<String>,
    pub model_requested: Option<String>,
    pub workspace: Option<String>,
    pub instructions: Vec<ParentInstruction>,
    pub reports: Vec<ChildReport>,
    pub kill_step_idx: Option<i64>,
    pub child: Option<ChildSummary>,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct ParentInstruction {
    pub step_idx: i64,
    pub text: String,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct ChildReport {
    pub step_idx: i64,
    pub title: Option<String>,
    pub content: String,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct LinkProblem {
    pub step_idx: i64,
    pub code: String,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct UnlinkedReport {
    pub step_idx: i64,
    pub sender: Option<String>,
    pub title: Option<String>,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct ChildSummary {
    pub db_found: bool,
    pub parent_cascade_id: Option<String>,
    pub step_count: u64,
    pub last_step_idx: Option<i64>,
    pub models: Vec<String>,
    pub last_termination: Option<String>,
    pub error: Option<ChildError>,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct ChildError {
    pub code: String,
    pub message: String,
}

#[allow(unused_variables)]
pub fn link_subagents(
    steps: &[DecodedStep],
    messages: &[IncomingMessageInfo],
    own_parent: Option<&str>,
) -> SubagentLinks {
    todo!("CONTRACT-STUB")
}

#[allow(unused_variables)]
pub fn summarize_child_db(path: &Path) -> ChildSummary {
    todo!("CONTRACT-STUB")
}
