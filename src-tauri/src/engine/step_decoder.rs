use std::collections::HashMap;
use std::fmt;

use crate::domain::{RawStepRow, ToolCallInfo};
use crate::engine::proto_wire::{WireError, WireField, WireMessage};

#[derive(Debug, Clone, PartialEq)]
pub struct DecodedToolCall {
    pub call_step_idx: i64,
    pub call_index_in_step: usize,
    pub result_step_idx: Option<i64>,
    pub result_status: Option<i64>,
    pub call: ToolCallInfo,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum StepDecoderError {
    MissingStepPayload {
        step_idx: i64,
        step_type: i64,
    },
    Wire {
        step_idx: i64,
        context: &'static str,
        source: WireError,
    },
    MissingField {
        step_idx: i64,
        context: &'static str,
        field_number: u32,
    },
    EmptyStringField {
        step_idx: i64,
        context: &'static str,
        field_number: u32,
    },
    InvalidArgumentsJson {
        step_idx: i64,
        call_id: String,
        detail: String,
    },
    ArgumentsNotJsonObject {
        step_idx: i64,
        call_id: String,
    },
    DuplicateCallId {
        call_id: String,
        first_step_idx: i64,
        second_step_idx: i64,
    },
    DuplicateResultCallId {
        call_id: String,
        first_result_step_idx: i64,
        second_result_step_idx: i64,
    },
    OrphanResult {
        result_step_idx: i64,
        call_id: String,
    },
    ResultCallMismatch {
        call_id: String,
        call_step_idx: i64,
        result_step_idx: i64,
        field: &'static str,
    },
}

impl fmt::Display for StepDecoderError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            StepDecoderError::MissingStepPayload {
                step_idx,
                step_type,
            } => {
                write!(
                    f,
                    "step {step_idx} (type {step_type}) is missing step_payload"
                )
            }
            StepDecoderError::Wire {
                step_idx,
                context,
                source,
            } => {
                write!(
                    f,
                    "protobuf wire error at step {step_idx} ({context}): {source}"
                )
            }
            StepDecoderError::MissingField {
                step_idx,
                context,
                field_number,
            } => {
                write!(
                    f,
                    "missing required protobuf field .{field_number} at step {step_idx} ({context})"
                )
            }
            StepDecoderError::EmptyStringField {
                step_idx,
                context,
                field_number,
            } => {
                write!(
                    f,
                    "empty required string field .{field_number} at step {step_idx} ({context})"
                )
            }
            StepDecoderError::InvalidArgumentsJson {
                step_idx,
                call_id,
                detail,
            } => {
                write!(
                    f,
                    "invalid JSON in arguments for call '{call_id}' at step {step_idx}: {detail}"
                )
            }
            StepDecoderError::ArgumentsNotJsonObject { step_idx, call_id } => {
                write!(
                    f,
                    "arguments JSON for call '{call_id}' at step {step_idx} is not a JSON object"
                )
            }
            StepDecoderError::DuplicateCallId {
                call_id,
                first_step_idx,
                second_step_idx,
            } => {
                write!(
                    f,
                    "duplicate tool call_id '{call_id}' at steps {first_step_idx} and {second_step_idx}"
                )
            }
            StepDecoderError::DuplicateResultCallId {
                call_id,
                first_result_step_idx,
                second_result_step_idx,
            } => {
                write!(
                    f,
                    "duplicate tool result for call_id '{call_id}' at steps {first_result_step_idx} and {second_result_step_idx}"
                )
            }
            StepDecoderError::OrphanResult {
                result_step_idx,
                call_id,
            } => {
                write!(
                    f,
                    "tool result at step {result_step_idx} references unknown call_id '{call_id}'"
                )
            }
            StepDecoderError::ResultCallMismatch {
                call_id,
                call_step_idx,
                result_step_idx,
                field,
            } => {
                write!(
                    f,
                    "tool result at step {result_step_idx} mismatches call '{call_id}' from step {call_step_idx} on field '{field}'"
                )
            }
        }
    }
}

impl std::error::Error for StepDecoderError {}

fn require_payload(step: &RawStepRow) -> Result<&[u8], StepDecoderError> {
    step.step_payload
        .as_deref()
        .ok_or(StepDecoderError::MissingStepPayload {
            step_idx: step.idx,
            step_type: step.step_type,
        })
}

fn parse_top(buf: &[u8], step_idx: i64) -> Result<WireMessage<'_>, StepDecoderError> {
    WireMessage::parse(buf).map_err(|source| StepDecoderError::Wire {
        step_idx,
        context: "step_payload",
        source,
    })
}

fn parse_nested<'a>(
    field: &WireField<'a>,
    step_idx: i64,
    context: &'static str,
) -> Result<WireMessage<'a>, StepDecoderError> {
    field.as_nested().map_err(|source| StepDecoderError::Wire {
        step_idx,
        context,
        source,
    })
}

fn require_str<'a>(
    msg: &WireMessage<'a>,
    step_idx: i64,
    context: &'static str,
    field_number: u32,
) -> Result<&'a str, StepDecoderError> {
    let field = msg
        .field(field_number)
        .ok_or(StepDecoderError::MissingField {
            step_idx,
            context,
            field_number,
        })?;
    field.as_str().map_err(|source| StepDecoderError::Wire {
        step_idx,
        context,
        source,
    })
}

fn require_non_empty_str<'a>(
    msg: &WireMessage<'a>,
    step_idx: i64,
    context: &'static str,
    field_number: u32,
) -> Result<&'a str, StepDecoderError> {
    let text = require_str(msg, step_idx, context, field_number)?;
    if text.is_empty() {
        return Err(StepDecoderError::EmptyStringField {
            step_idx,
            context,
            field_number,
        });
    }
    Ok(text)
}

fn parse_arguments_json(
    raw_args: &str,
    step_idx: i64,
    call_id: &str,
) -> Result<serde_json::Map<String, serde_json::Value>, StepDecoderError> {
    let value: serde_json::Value = serde_json::from_str(raw_args).map_err(|err| {
        StepDecoderError::InvalidArgumentsJson {
            step_idx,
            call_id: call_id.to_string(),
            detail: err.to_string(),
        }
    })?;
    match value {
        serde_json::Value::Object(map) => Ok(map),
        _ => Err(StepDecoderError::ArgumentsNotJsonObject {
            step_idx,
            call_id: call_id.to_string(),
        }),
    }
}

fn parse_call_message(
    field: &WireField<'_>,
    step_idx: i64,
    context: &'static str,
) -> Result<ToolCallInfo, StepDecoderError> {
    let msg = parse_nested(field, step_idx, context)?;
    let call_id = require_non_empty_str(&msg, step_idx, context, 1)?.to_string();
    let tool_name = require_non_empty_str(&msg, step_idx, context, 2)?.to_string();
    let raw_args = require_str(&msg, step_idx, context, 3)?;
    let arguments = parse_arguments_json(raw_args, step_idx, &call_id)?;
    Ok(ToolCallInfo {
        call_id,
        tool_name,
        arguments,
    })
}

pub fn decode_tool_calls(steps: &[RawStepRow]) -> Result<Vec<DecodedToolCall>, StepDecoderError> {
    let mut decoded_calls: Vec<DecodedToolCall> = Vec::new();
    let mut call_pos_by_id: HashMap<String, usize> = HashMap::new();

    for step in steps {
        if step.step_type == 15 {
            let payload = require_payload(step)?;
            let top = parse_top(payload, step.idx)?;
            let Some(field_20) = top.field(20) else {
                return Err(StepDecoderError::MissingField { step_idx: step.idx, context: "step_payload", field_number: 20 });
            };
            let msg_20 = parse_nested(field_20, step.idx, ".20")?;

            for (call_idx, call_field) in msg_20.fields_with_number(7).enumerate() {
                let parsed = parse_call_message(call_field, step.idx, ".20.7")?;
                if let Some(&pos) = call_pos_by_id.get(&parsed.call_id) {
                    let first_step_idx = decoded_calls[pos].call_step_idx;
                    return Err(StepDecoderError::DuplicateCallId {
                        call_id: parsed.call_id,
                        first_step_idx,
                        second_step_idx: step.idx,
                    });
                }
                let pos = decoded_calls.len();
                call_pos_by_id.insert(parsed.call_id.clone(), pos);
                decoded_calls.push(DecodedToolCall {
                    call_step_idx: step.idx,
                    call_index_in_step: call_idx,
                    result_step_idx: None,
                    result_status: None,
                    call: parsed,
                });
            }
        }
    }

    for step in steps {
        if step.step_type == 132 {
            let payload = require_payload(step)?;
            let top = parse_top(payload, step.idx)?;
            let Some(field_5) = top.field(5) else {
                return Err(StepDecoderError::MissingField {
                    step_idx: step.idx,
                    context: "step_payload",
                    field_number: 5,
                });
            };
            let msg_5 = parse_nested(field_5, step.idx, ".5")?;
            let Some(field_4) = msg_5.field(4) else {
                return Err(StepDecoderError::MissingField {
                    step_idx: step.idx,
                    context: ".5",
                    field_number: 4,
                });
            };
            let parsed = parse_call_message(field_4, step.idx, ".5.4")?;

            let Some(&pos) = call_pos_by_id.get(&parsed.call_id) else {
                return Err(StepDecoderError::OrphanResult { result_step_idx: step.idx, call_id: parsed.call_id });
            };

            let entry = &mut decoded_calls[pos];
            if let Some(first_result_step_idx) = entry.result_step_idx {
                return Err(StepDecoderError::DuplicateResultCallId {
                    call_id: parsed.call_id,
                    first_result_step_idx,
                    second_result_step_idx: step.idx,
                });
            }
            if entry.call.tool_name != parsed.tool_name {
                return Err(StepDecoderError::ResultCallMismatch {
                    call_id: parsed.call_id,
                    call_step_idx: entry.call_step_idx,
                    result_step_idx: step.idx,
                    field: "tool_name",
                });
            }
            if entry.call.arguments != parsed.arguments {
                return Err(StepDecoderError::ResultCallMismatch {
                    call_id: parsed.call_id,
                    call_step_idx: entry.call_step_idx,
                    result_step_idx: step.idx,
                    field: "arguments",
                });
            }

            entry.result_step_idx = Some(step.idx);
            entry.result_status = Some(step.status);
        }
    }

    Ok(decoded_calls)
}
