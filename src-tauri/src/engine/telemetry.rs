use std::collections::HashMap;

use serde::{Deserialize, Serialize};

use crate::domain::{RawExecutorMetadataRow, RawGenMetadataRow};
use crate::engine::proto_wire::{WireField, WireMessage, WireValue};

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

fn read_packed_varint(buf: &[u8], start: usize) -> Result<(u64, usize), String> {
    let mut value: u64 = 0;
    let mut shift: u32 = 0;
    let mut pos = start;

    for _ in 0..10 {
        let Some(&byte) = buf.get(pos) else {
            return Err(format!("unexpected EOF in packed varint at offset {start}"));
        };
        pos += 1;

        let low = byte & 0x7F;
        if shift == 63 && low > 1 {
            return Err(format!("packed varint overflow at offset {start}"));
        }

        value |= u64::from(low).wrapping_shl(shift);
        if (byte & 0x80) == 0 {
            return Ok((value, pos));
        }
        shift += 7;
    }

    Err(format!("packed varint overflow at offset {start}"))
}

fn field_varint(field: &WireField<'_>, ctx: &str) -> Result<u64, String> {
    match field.value {
        WireValue::Varint(v) => Ok(v),
        _ => Err(format!(
            "{ctx} field {} expected varint, got wire type {}",
            field.number, field.wire_type as u8
        )),
    }
}

fn field_str<'a>(field: &WireField<'a>, ctx: &str) -> Result<&'a str, String> {
    field
        .as_str()
        .map_err(|e| format!("{ctx} field {} string error: {e}", field.number))
}

fn field_nested<'a>(field: &WireField<'a>, ctx: &str) -> Result<WireMessage<'a>, String> {
    field
        .as_nested()
        .map_err(|e| format!("{ctx} field {} nested message error: {e}", field.number))
}

fn to_i64(v: u64, ctx: &str) -> Result<i64, String> {
    i64::try_from(v).map_err(|_| format!("{ctx}: value {v} overflows i64"))
}

fn to_u32(v: u64, ctx: &str) -> Result<u32, String> {
    u32::try_from(v).map_err(|_| format!("{ctx}: value {v} overflows u32"))
}

fn decode_duration_ms(msg: &WireMessage<'_>, ctx: &str) -> Result<u64, String> {
    let mut seconds: u64 = 0;
    let mut nanos: u64 = 0;

    for field in &msg.fields {
        match field.number {
            1 => seconds = field_varint(field, ctx)?,
            2 => nanos = field_varint(field, ctx)?,
            _ => {}
        }
    }

    Ok(seconds
        .saturating_mul(1000)
        .saturating_add(nanos / 1_000_000))
}

fn decode_usage(msg: &WireMessage<'_>) -> Result<TokenUsage, String> {
    let mut usage = TokenUsage::default();
    for field in &msg.fields {
        match field.number {
            2 => usage.input_tokens = field_varint(field, "ModelUsageStats")?,
            3 => usage.output_tokens = field_varint(field, "ModelUsageStats")?,
            4 => usage.cache_write_tokens = field_varint(field, "ModelUsageStats")?,
            5 => usage.cache_read_tokens = field_varint(field, "ModelUsageStats")?,
            9 => usage.thinking_output_tokens = field_varint(field, "ModelUsageStats")?,
            10 => usage.response_output_tokens = field_varint(field, "ModelUsageStats")?,
            _ => {}
        }
    }
    Ok(usage)
}

fn decode_context_window(msg: &WireMessage<'_>) -> Result<ContextWindow, String> {
    let mut estimated_tokens_used: i64 = 0;
    let mut truncation_reason: i64 = 0;
    let mut max_context_tokens: i64 = 0;

    for field in &msg.fields {
        match field.number {
            1 => {
                estimated_tokens_used = to_i64(
                    field_varint(field, "ContextWindowMetadata")?,
                    "ContextWindowMetadata.estimated_tokens_used",
                )?;
            }
            2 => {
                truncation_reason = to_i64(
                    field_varint(field, "ContextWindowMetadata")?,
                    "ContextWindowMetadata.truncation_reason",
                )?;
            }
            4 => {
                max_context_tokens = to_i64(
                    field_varint(field, "ContextWindowMetadata")?,
                    "ContextWindowMetadata.max_context_tokens",
                )?;
            }
            _ => {}
        }
    }

    Ok(ContextWindow {
        estimated_tokens_used,
        max_context_tokens,
        truncation_reason,
    })
}

fn resolve_model_label(
    display_name: Option<&str>,
    response_model: Option<&str>,
    model_enum: Option<i64>,
) -> String {
    if let Some(name) = display_name.filter(|s| !s.is_empty()) {
        return name.to_string();
    }
    if let Some(model) = response_model.filter(|s| !s.is_empty()) {
        return model.to_string();
    }
    if let Some(enum_val) = model_enum {
        return format!("unknown model (enum {enum_val})");
    }
    "unknown model".to_string()
}

pub fn decode_generator_row(idx: i64, data: Option<&[u8]>) -> Result<ModelCall, String> {
    let bytes = data.ok_or_else(|| "NULL data".to_string())?;
    let msg = WireMessage::parse(bytes).map_err(|e| format!("protobuf parse error: {e}"))?;

    let mut chat_model_msg: Option<WireMessage<'_>> = None;
    let mut step_indices: Vec<u32> = Vec::new();
    let mut error: Option<String> = None;

    for field in &msg.fields {
        match field.number {
            1 => {
                chat_model_msg = Some(field_nested(field, "CortexStepGeneratorMetadata")?);
            }
            2 => match field.value {
                WireValue::Varint(v) => {
                    step_indices.push(to_u32(v, "CortexStepGeneratorMetadata.step_indices")?);
                }
                WireValue::LengthDelimited(packed) => {
                    let mut pos = 0usize;
                    while pos < packed.len() {
                        let (v, next) = read_packed_varint(packed, pos)?;
                        pos = next;
                        step_indices.push(to_u32(v, "CortexStepGeneratorMetadata.step_indices")?);
                    }
                }
                _ => {
                    return Err(format!(
                        "CortexStepGeneratorMetadata field 2 expected varint or packed bytes, got wire type {}",
                        field.wire_type as u8
                    ));
                }
            },
            5 => {
                let s = field_str(field, "CortexStepGeneratorMetadata")?;
                error = if s.is_empty() {
                    None
                } else {
                    Some(s.to_string())
                };
            }
            _ => {}
        }
    }

    let chat_model = chat_model_msg.ok_or_else(|| "missing field 1 (chat_model)".to_string())?;

    let mut model_enum: Option<i64> = None;
    let mut usage: Option<TokenUsage> = None;
    let mut context: Option<ContextWindow> = None;
    let mut time_to_first_token_ms: Option<u64> = None;
    let mut streaming_duration_ms: Option<u64> = None;
    let mut retries: u32 = 0;
    let mut response_model: Option<String> = None;
    let mut display_name: Option<String> = None;

    for field in &chat_model.fields {
        match field.number {
            3 => {
                model_enum = Some(to_i64(
                    field_varint(field, "ChatModelMetadata")?,
                    "ChatModelMetadata.model",
                )?);
            }
            4 => {
                let usage_msg = field_nested(field, "ChatModelMetadata")?;
                usage = Some(decode_usage(&usage_msg)?);
            }
            9 => {
                let start_meta = field_nested(field, "ChatModelMetadata")?;
                for sub in &start_meta.fields {
                    if sub.number == 10 {
                        let cw_msg = field_nested(sub, "ChatStartMetadata")?;
                        context = Some(decode_context_window(&cw_msg)?);
                    }
                }
            }
            11 => {
                let dur_msg = field_nested(field, "ChatModelMetadata")?;
                time_to_first_token_ms = Some(decode_duration_ms(
                    &dur_msg,
                    "ChatModelMetadata.time_to_first_token",
                )?);
            }
            12 => {
                let dur_msg = field_nested(field, "ChatModelMetadata")?;
                streaming_duration_ms = Some(decode_duration_ms(
                    &dur_msg,
                    "ChatModelMetadata.streaming_duration",
                )?);
            }
            14 => {
                retries = to_u32(
                    field_varint(field, "ChatModelMetadata")?,
                    "ChatModelMetadata.retries",
                )?;
            }
            19 => {
                let s = field_str(field, "ChatModelMetadata")?;
                response_model = if s.is_empty() {
                    None
                } else {
                    Some(s.to_string())
                };
            }
            21 => {
                let s = field_str(field, "ChatModelMetadata")?;
                display_name = if s.is_empty() {
                    None
                } else {
                    Some(s.to_string())
                };
            }
            _ => {}
        }
    }

    let label = resolve_model_label(
        display_name.as_deref(),
        response_model.as_deref(),
        model_enum,
    );

    Ok(ModelCall {
        gen_idx: idx,
        step_indices,
        model: ModelIdentity {
            display_name,
            response_model,
            model_enum,
            label,
        },
        usage,
        context,
        time_to_first_token_ms,
        streaming_duration_ms,
        retries,
        error,
    })
}

fn termination_reason_name(reason: i64) -> String {
    let known = match reason {
        0 => "EXECUTOR_TERMINATION_REASON_UNSPECIFIED",
        1 => "EXECUTOR_TERMINATION_REASON_ERROR",
        2 => "EXECUTOR_TERMINATION_REASON_USER_CANCELED",
        3 => "EXECUTOR_TERMINATION_REASON_MAX_INVOCATIONS",
        4 => "EXECUTOR_TERMINATION_REASON_NO_TOOL_CALL",
        6 => "EXECUTOR_TERMINATION_REASON_MAX_FORCED_INVOCATIONS",
        7 => "EXECUTOR_TERMINATION_REASON_EARLY_CONTINUE",
        8 => "EXECUTOR_TERMINATION_REASON_TERMINAL_STEP_TYPE",
        9 => "EXECUTOR_TERMINATION_REASON_TERMINAL_CUSTOM_HOOK",
        10 => "EXECUTOR_TERMINATION_REASON_INJECTED_RESPONSE",
        11 => "EXECUTOR_TERMINATION_REASON_MAX_TOKEN_BUDGET_EXCEEDED",
        _ => return format!("UNKNOWN({reason})"),
    };
    known.to_string()
}

pub fn decode_executor_row(idx: i64, data: Option<&[u8]>) -> Result<ExecutionRun, String> {
    let bytes = data.ok_or_else(|| "NULL data".to_string())?;
    let msg = WireMessage::parse(bytes).map_err(|e| format!("protobuf parse error: {e}"))?;

    let mut termination_reason: i64 = 0;
    let mut generator_invocations: i64 = 0;
    let mut last_step_idx: i64 = 0;
    let mut execution_error: Option<String> = None;

    for field in &msg.fields {
        match field.number {
            1 => {
                termination_reason = to_i64(
                    field_varint(field, "ExecutorMetadata")?,
                    "ExecutorMetadata.termination_reason",
                )?;
            }
            2 => {
                generator_invocations = to_i64(
                    field_varint(field, "ExecutorMetadata")?,
                    "ExecutorMetadata.num_generator_invocations",
                )?;
            }
            3 => {
                last_step_idx = to_i64(
                    field_varint(field, "ExecutorMetadata")?,
                    "ExecutorMetadata.last_step_idx",
                )?;
            }
            12 => {
                let s = field_str(field, "ExecutorMetadata")?;
                execution_error = if s.is_empty() {
                    None
                } else {
                    Some(s.to_string())
                };
            }
            _ => {}
        }
    }

    Ok(ExecutionRun {
        exec_idx: idx,
        termination_reason,
        termination_name: termination_reason_name(termination_reason),
        generator_invocations,
        last_step_idx,
        execution_error,
    })
}

fn add_usage(dst: &mut TokenUsage, src: &TokenUsage) {
    dst.input_tokens += src.input_tokens;
    dst.output_tokens += src.output_tokens;
    dst.cache_read_tokens += src.cache_read_tokens;
    dst.cache_write_tokens += src.cache_write_tokens;
    dst.thinking_output_tokens += src.thinking_output_tokens;
    dst.response_output_tokens += src.response_output_tokens;
}

pub fn build_session_telemetry(
    gen: &[RawGenMetadataRow],
    exec: &[RawExecutorMetadataRow],
) -> SessionTelemetry {
    let mut sorted_gen: Vec<&RawGenMetadataRow> = gen.iter().collect();
    sorted_gen.sort_by_key(|r| r.idx);

    let mut sorted_exec: Vec<&RawExecutorMetadataRow> = exec.iter().collect();
    sorted_exec.sort_by_key(|r| r.idx);

    let mut calls = Vec::with_capacity(sorted_gen.len());
    let mut executions = Vec::with_capacity(sorted_exec.len());
    let mut undecoded = Vec::new();

    for row in sorted_gen {
        match decode_generator_row(row.idx, row.data.as_deref()) {
            Ok(call) => calls.push(call),
            Err(reason) => undecoded.push(UndecodedRow {
                table: "gen_metadata".to_string(),
                idx: row.idx,
                reason,
            }),
        }
    }

    for row in sorted_exec {
        match decode_executor_row(row.idx, row.data.as_deref()) {
            Ok(run) => executions.push(run),
            Err(reason) => undecoded.push(UndecodedRow {
                table: "executor_metadata".to_string(),
                idx: row.idx,
                reason,
            }),
        }
    }

    let mut models: Vec<ModelSummary> = Vec::new();
    let mut model_indices: HashMap<String, usize> = HashMap::new();
    let mut totals = TokenUsage::default();
    let mut calls_with_usage: u64 = 0;
    let mut compactions: Vec<ContextEvent> = Vec::new();

    for call in &calls {
        let model_pos = match model_indices.get(&call.model.label) {
            Some(&pos) => pos,
            None => {
                let pos = models.len();
                model_indices.insert(call.model.label.clone(), pos);
                models.push(ModelSummary {
                    label: call.model.label.clone(),
                    calls: 0,
                    usage: TokenUsage::default(),
                });
                pos
            }
        };

        models[model_pos].calls += 1;

        if let Some(usage) = &call.usage {
            calls_with_usage += 1;
            add_usage(&mut totals, usage);
            add_usage(&mut models[model_pos].usage, usage);
        }

        if let Some(ctx) = &call.context {
            if ctx.truncation_reason != 0 {
                compactions.push(ContextEvent {
                    gen_idx: call.gen_idx,
                    step_indices: call.step_indices.clone(),
                    truncation_reason: ctx.truncation_reason,
                    estimated_tokens_used: ctx.estimated_tokens_used,
                });
            }
        }
    }

    SessionTelemetry {
        calls,
        executions,
        models,
        totals,
        calls_with_usage,
        compactions,
        undecoded,
    }
}
