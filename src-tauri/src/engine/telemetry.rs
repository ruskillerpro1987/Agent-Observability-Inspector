// CONTRACT-STUB
use serde::{Deserialize, Serialize};

use crate::domain::{RawExecutorMetadataRow, RawGenMetadataRow};

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq, Default)]
pub struct TokenUsage {
    pub input_tokens: u64,
    pub output_tokens: u64,
    pub cache_read_tokens: u64,
    pub cache_write_tokens: u64,
    pub thinking_output_tokens: u64,
    pub response_output_tokens: u64,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct ContextWindow {
    pub estimated_tokens_used: i64,
    pub max_context_tokens: i64,
    pub truncation_reason: i64,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct ModelIdentity {
    pub display_name: Option<String>,
    pub response_model: Option<String>,
    pub model_enum: Option<i64>,
    pub label: String,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct ModelCall {
    pub gen_idx: i64,
    pub step_indices: Vec<u32>,
    pub model: ModelIdentity,
    pub usage: Option<TokenUsage>,
    pub context: Option<ContextWindow>,
    pub time_to_first_token_ms: Option<u64>,
    pub streaming_duration_ms: Option<u64>,
    pub retries: u32,
    pub error: Option<String>,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct ExecutionRun {
    pub exec_idx: i64,
    pub termination_reason: i64,
    pub termination_name: String,
    pub generator_invocations: i64,
    pub last_step_idx: i64,
    pub execution_error: Option<String>,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct ModelSummary {
    pub label: String,
    pub calls: u64,
    pub usage: TokenUsage,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct ContextEvent {
    pub gen_idx: i64,
    pub step_indices: Vec<u32>,
    pub truncation_reason: i64,
    pub estimated_tokens_used: i64,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct UndecodedRow {
    pub table: String,
    pub idx: i64,
    pub reason: String,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct SessionTelemetry {
    pub calls: Vec<ModelCall>,
    pub executions: Vec<ExecutionRun>,
    pub models: Vec<ModelSummary>,
    pub totals: TokenUsage,
    pub calls_with_usage: u64,
    pub compactions: Vec<ContextEvent>,
    pub undecoded: Vec<UndecodedRow>,
}

pub fn decode_generator_row(_idx: i64, _data: Option<&[u8]>) -> Result<ModelCall, String> {
    unimplemented!("not implemented: decode_generator_row")
}

pub fn decode_executor_row(_idx: i64, _data: Option<&[u8]>) -> Result<ExecutionRun, String> {
    unimplemented!("not implemented: decode_executor_row")
}

pub fn build_session_telemetry(
    _gen: &[RawGenMetadataRow],
    _exec: &[RawExecutorMetadataRow],
) -> SessionTelemetry {
    unimplemented!("not implemented: build_session_telemetry")
}
