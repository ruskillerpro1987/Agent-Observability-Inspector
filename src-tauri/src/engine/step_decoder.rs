use std::collections::HashMap;
use std::fmt;

use crate::domain::{
    DecodedStep, FileReadRange, RawStepRow, StepType, ToolCallInfo, ToolResultInfo,
};
use crate::engine::proto_wire::{WireError, WireField, WireMessage};

#[derive(Debug, Clone, PartialEq)]
pub struct DecodedToolCall {
    pub call_step_idx: i64,
    pub call_index_in_step: usize,
    pub result_step_idx: Option<i64>,
    pub result_status: Option<i64>,
    pub call: ToolCallInfo,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum CommandExitStatus {
    ExitCode(i32),
    MissingExitCode,
}

impl CommandExitStatus {
    pub fn code(self) -> Option<i32> {
        match self {
            CommandExitStatus::ExitCode(code) => Some(code),
            CommandExitStatus::MissingExitCode => None,
        }
    }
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
    DuplicateField {
        step_idx: i64,
        context: &'static str,
        field_number: u32,
    },
    FinalResponseMismatch {
        step_idx: i64,
    },
    MissingToolResultText {
        step_idx: i64,
        call_id: String,
    },
    InvalidViewFileHeader {
        step_idx: i64,
        call_id: String,
        detail: String,
    },
    InvalidExitCode {
        step_idx: i64,
        call_id: String,
        raw_line: String,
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
            StepDecoderError::DuplicateField {
                step_idx,
                context,
                field_number,
            } => {
                write!(
                    f,
                    "duplicate protobuf field .{field_number} at step {step_idx} ({context})"
                )
            }
            StepDecoderError::FinalResponseMismatch { step_idx } => {
                write!(
                    f,
                    "final response copy .20.8 differs from .20.1 at step {step_idx}"
                )
            }
            StepDecoderError::MissingToolResultText { step_idx, call_id } => {
                write!(
                    f,
                    "tool result text is missing for call '{call_id}' at step {step_idx}"
                )
            }
            StepDecoderError::InvalidViewFileHeader {
                step_idx,
                call_id,
                detail,
            } => {
                write!(
                    f,
                    "invalid view_file header for call '{call_id}' at step {step_idx}: {detail}"
                )
            }
            StepDecoderError::InvalidExitCode {
                step_idx,
                call_id,
                raw_line,
            } => {
                write!(
                    f,
                    "invalid exit code line for call '{call_id}' at step {step_idx}: {raw_line}"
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
    let value: serde_json::Value =
        serde_json::from_str(raw_args).map_err(|err| StepDecoderError::InvalidArgumentsJson {
            step_idx,
            call_id: call_id.to_string(),
            detail: err.to_string(),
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
    let mut call_indices_by_id: HashMap<String, Vec<usize>> = HashMap::new();

    for step in steps {
        if step.step_type == 15 {
            let payload = require_payload(step)?;
            let top = parse_top(payload, step.idx)?;
            let Some(field_20) = top.field(20) else {
                return Err(StepDecoderError::MissingField {
                    step_idx: step.idx,
                    context: "step_payload",
                    field_number: 20,
                });
            };
            let msg_20 = parse_nested(field_20, step.idx, ".20")?;

            for (call_idx, call_field) in msg_20.fields_with_number(7).enumerate() {
                let parsed = parse_call_message(call_field, step.idx, ".20.7")?;
                if let Some(indices) = call_indices_by_id.get(&parsed.call_id) {
                    for &pos in indices {
                        let prev = &decoded_calls[pos];
                        if prev.call.tool_name == parsed.tool_name
                            && prev.call.arguments == parsed.arguments
                        {
                            return Err(StepDecoderError::DuplicateCallId {
                                call_id: parsed.call_id,
                                first_step_idx: prev.call_step_idx,
                                second_step_idx: step.idx,
                            });
                        }
                    }
                }
                let pos = decoded_calls.len();
                call_indices_by_id
                    .entry(parsed.call_id.clone())
                    .or_default()
                    .push(pos);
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

            let Some(indices) = call_indices_by_id.get(&parsed.call_id) else {
                return Err(StepDecoderError::OrphanResult {
                    result_step_idx: step.idx,
                    call_id: parsed.call_id,
                });
            };

            let first_call_pos = indices[0];
            let first_call_step_idx = decoded_calls[first_call_pos].call_step_idx;

            let matching_pos = indices.iter().copied().find(|&pos| {
                let call = &decoded_calls[pos].call;
                call.tool_name == parsed.tool_name && call.arguments == parsed.arguments
            });

            if let Some(pos) = matching_pos {
                let entry = &mut decoded_calls[pos];
                if let Some(first_result_step_idx) = entry.result_step_idx {
                    return Err(StepDecoderError::DuplicateResultCallId {
                        call_id: parsed.call_id,
                        first_result_step_idx,
                        second_result_step_idx: step.idx,
                    });
                }
                entry.result_step_idx = Some(step.idx);
                entry.result_status = Some(step.status);
            } else {
                let any_name_match = indices
                    .iter()
                    .any(|&pos| decoded_calls[pos].call.tool_name == parsed.tool_name);
                let field = if any_name_match {
                    "arguments"
                } else {
                    "tool_name"
                };
                return Err(StepDecoderError::ResultCallMismatch {
                    call_id: parsed.call_id,
                    call_step_idx: first_call_step_idx,
                    result_step_idx: step.idx,
                    field,
                });
            }
        }
    }

    Ok(decoded_calls)
}

fn optional_unique_field<'a>(
    msg: &'a WireMessage<'a>,
    step_idx: i64,
    context: &'static str,
    field_number: u32,
) -> Result<Option<&'a WireField<'a>>, StepDecoderError> {
    let mut iter = msg.fields_with_number(field_number);
    let Some(first) = iter.next() else {
        return Ok(None);
    };
    if iter.next().is_some() {
        return Err(StepDecoderError::DuplicateField {
            step_idx,
            context,
            field_number,
        });
    }
    Ok(Some(first))
}

fn optional_unique_str<'a>(
    msg: &'a WireMessage<'a>,
    step_idx: i64,
    context: &'static str,
    field_number: u32,
) -> Result<Option<&'a str>, StepDecoderError> {
    let Some(field) = optional_unique_field(msg, step_idx, context, field_number)? else {
        return Ok(None);
    };
    let text = field.as_str().map_err(|source| StepDecoderError::Wire {
        step_idx,
        context,
        source,
    })?;
    Ok(Some(text))
}

fn parse_strict_u64(s: &str) -> Option<u64> {
    if s.starts_with('+') {
        return None;
    }
    s.parse::<u64>().ok()
}

const TRUNC_START: &str = "The tool's output was truncated";
const TRUNC_END: &str = "truncated:";
const EXIT_PREFIX_OLD: &str = "The command exited with code ";
const EXIT_PREFIX_NEW: &str = "Command exited with code ";
const CREATED_AT_PREFIX: &str = "Created At: ";
const COMPLETED_AT_PREFIX: &str = "Completed At: ";
const FILE_PATH_PREFIX: &str = "File Path: ";
const TOTAL_LINES_PREFIX: &str = "Total Lines: ";
const TOTAL_BYTES_PREFIX: &str = "Total Bytes: ";
const SHOWING_LINES_PREFIX: &str = "Showing lines ";
const RANGE_SEP: &str = " to ";
const CTX_STEP_PAYLOAD: &str = "step_payload";
const CTX_19: &str = ".19";
const CTX_20: &str = ".20";
const CTX_140: &str = ".140";
const CTX_140_2: &str = ".140.2";
const CTX_140_2_3: &str = ".140.2.3";
const CTX_31: &str = ".31";
const TOOL_RUN_COMMAND: &str = "run_command";
const TOOL_VIEW_FILE: &str = "view_file";

fn strip_truncation_notice(text: &str) -> Option<&str> {
    if !text.starts_with(TRUNC_START) {
        return Some(text);
    }
    let mut search_from = 0;
    while let Some(rel) = text[search_from..].find(TRUNC_END) {
        let after = search_from + rel + TRUNC_END.len();
        let tail = &text[after..];
        if tail.is_empty() {
            return Some(tail);
        }
        if let Some(rest) = tail.strip_prefix("\r\n") {
            return Some(rest);
        }
        if let Some(rest) = tail.strip_prefix('\n') {
            return Some(rest);
        }
        search_from = after;
    }
    let (_, rest) = text.split_once('\n')?;
    Some(rest)
}

const DURATION_PREFIX: &str = "Duration: ";
const DURATION_UNITS: [&str; 6] = ["h", "ms", "µs", "ns", "m", "s"];

fn is_duration_line(line: &str) -> bool {
    let Some(mut rest) = line.strip_prefix(DURATION_PREFIX) else {
        return false;
    };
    if rest.is_empty() {
        return false;
    }
    while !rest.is_empty() {
        let int_len = rest.bytes().take_while(|b| b.is_ascii_digit()).count();
        if int_len == 0 {
            return false;
        }
        rest = &rest[int_len..];
        if let Some(after_dot) = rest.strip_prefix('.') {
            let frac_len = after_dot.bytes().take_while(|b| b.is_ascii_digit()).count();
            if frac_len == 0 {
                return false;
            }
            rest = &after_dot[frac_len..];
        }
        let Some(unit) = DURATION_UNITS.iter().find(|u| rest.starts_with(**u)) else {
            return false;
        };
        rest = &rest[unit.len()..];
    }
    true
}

pub fn parse_run_command_exit(
    text: &str,
    step_idx: i64,
    call_id: &str,
) -> Result<CommandExitStatus, StepDecoderError> {
    let Some(rest) = strip_truncation_notice(text) else {
        return Ok(CommandExitStatus::MissingExitCode);
    };

    for raw_line in rest.split('\n') {
        let line = raw_line.strip_suffix('\r').unwrap_or(raw_line);
        if line.bytes().all(|b| b == b' ' || b == b'\t') {
            continue;
        }
        if line.starts_with(CREATED_AT_PREFIX)
            || line.starts_with(COMPLETED_AT_PREFIX)
            || is_duration_line(line)
        {
            continue;
        }

        let after_prefix = line
            .strip_prefix(EXIT_PREFIX_NEW)
            .or_else(|| line.strip_prefix(EXIT_PREFIX_OLD));
        let Some(tail) = after_prefix else {
            return Ok(CommandExitStatus::MissingExitCode);
        };

        let bad_exit = || StepDecoderError::InvalidExitCode {
            step_idx,
            call_id: call_id.to_string(),
            raw_line: line.to_string(),
        };
        let Some(num_str) = tail.strip_suffix('.') else {
            return Err(bad_exit());
        };
        let unsigned = num_str.strip_prefix('-').unwrap_or(num_str);
        if unsigned.is_empty() || !unsigned.bytes().all(|b| b.is_ascii_digit()) {
            return Err(bad_exit());
        }
        let code = num_str.parse::<i32>().map_err(|_| bad_exit())?;
        return Ok(CommandExitStatus::ExitCode(code));
    }

    Ok(CommandExitStatus::MissingExitCode)
}

pub fn parse_view_file_range(
    text: &str,
    step_idx: i64,
    call_id: &str,
) -> Result<Option<FileReadRange>, StepDecoderError> {
    if !text.starts_with(FILE_PATH_PREFIX) {
        return Ok(None);
    }
    let bad_header = |detail: &str| StepDecoderError::InvalidViewFileHeader {
        step_idx,
        call_id: call_id.to_string(),
        detail: detail.to_string(),
    };
    let mut lines = text.split('\n');
    let _line0 = lines.next();
    let (Some(line1), Some(line2), Some(line3)) = (lines.next(), lines.next(), lines.next()) else {
        return Err(bad_header("view_file header has fewer than 4 lines"));
    };
    let Some(total_str) = line1.strip_prefix(TOTAL_LINES_PREFIX) else {
        return Err(bad_header("missing 'Total Lines: ' line"));
    };
    let Some(total_lines) = parse_strict_u64(total_str) else {
        return Err(bad_header("invalid Total Lines value"));
    };
    if !line2.starts_with(TOTAL_BYTES_PREFIX) {
        return Err(bad_header("missing 'Total Bytes: ' line"));
    }
    let Some(showing_str) = line3.strip_prefix(SHOWING_LINES_PREFIX) else {
        return Err(bad_header("missing 'Showing lines ' line"));
    };
    let Some((start_str, end_str)) = showing_str.split_once(RANGE_SEP) else {
        return Err(bad_header("missing ' to ' in Showing lines"));
    };
    let (Some(start_line), Some(end_line)) =
        (parse_strict_u64(start_str), parse_strict_u64(end_str))
    else {
        return Err(bad_header("invalid start or end line in Showing lines"));
    };
    let range = FileReadRange::new(start_line, end_line, total_lines)
        .map_err(|err| bad_header(&err.to_string()))?;
    Ok(Some(range))
}

fn extract_field_31_2(
    top: &WireMessage<'_>,
    step_idx: i64,
) -> Result<Option<String>, StepDecoderError> {
    if let Some(field_31) = optional_unique_field(top, step_idx, CTX_STEP_PAYLOAD, 31)? {
        let msg_31 = parse_nested(field_31, step_idx, CTX_31)?;
        if let Some(text) = optional_unique_str(&msg_31, step_idx, CTX_31, 2)? {
            return Ok(Some(text.to_string()));
        }
    }
    Ok(None)
}

fn decode_tool_result_text(
    top: &WireMessage<'_>,
    step_idx: i64,
    step_status: i64,
    call_id: &str,
) -> Result<String, StepDecoderError> {
    if let Some(field_140) = optional_unique_field(top, step_idx, CTX_STEP_PAYLOAD, 140)? {
        let msg_140 = parse_nested(field_140, step_idx, CTX_140)?;
        if let Some(field_140_2) = optional_unique_field(&msg_140, step_idx, CTX_140, 2)? {
            let msg_140_2 = parse_nested(field_140_2, step_idx, CTX_140_2)?;
            if let Some(text) = optional_unique_str(&msg_140_2, step_idx, CTX_140_2, 1)? {
                return Ok(text.to_string());
            }
            if let Some(text) = extract_field_31_2(top, step_idx)? {
                return Ok(text);
            }
            // 1 and 2: the command is still running, 6: cancelled; there `.140.2.3.10` is a process
            // record (`.3.1` command, `.3.4` output so far), not the text of a finished result.
            if !matches!(step_status, 1 | 2 | 6) {
                if let Some(field_140_2_3) =
                    optional_unique_field(&msg_140_2, step_idx, CTX_140_2, 3)?
                {
                    let msg_140_2_3 = parse_nested(field_140_2_3, step_idx, CTX_140_2_3)?;
                    if let Some(text) =
                        optional_unique_str(&msg_140_2_3, step_idx, CTX_140_2_3, 10)?
                    {
                        return Ok(text.to_string());
                    }
                }
            }
            return Ok(String::new());
        }
    }
    if let Some(text) = extract_field_31_2(top, step_idx)? {
        return Ok(text);
    }
    if matches!(step_status, 1 | 2 | 6) {
        return Ok(String::new());
    }
    Err(StepDecoderError::MissingToolResultText {
        step_idx,
        call_id: call_id.to_string(),
    })
}

pub fn decode_steps(steps: &[RawStepRow]) -> Result<Vec<DecodedStep>, StepDecoderError> {
    let linked_calls = decode_tool_calls(steps)?;
    let mut calls_by_step: HashMap<i64, Vec<ToolCallInfo>> = HashMap::new();
    let mut call_by_result_step: HashMap<i64, (String, String)> = HashMap::new();

    for entry in linked_calls {
        if let Some(res_idx) = entry.result_step_idx {
            call_by_result_step.insert(
                res_idx,
                (entry.call.call_id.clone(), entry.call.tool_name.clone()),
            );
        }
        calls_by_step
            .entry(entry.call_step_idx)
            .or_default()
            .push(entry.call);
    }

    let mut out = Vec::with_capacity(steps.len());

    for step in steps {
        let step_type = StepType::from_code(step.step_type);
        match step_type {
            StepType::UserPrompt => {
                let user_prompt = if let Some(payload) = step.step_payload.as_deref() {
                    let top = parse_top(payload, step.idx)?;
                    if let Some(field_19) =
                        optional_unique_field(&top, step.idx, CTX_STEP_PAYLOAD, 19)?
                    {
                        let msg_19 = parse_nested(field_19, step.idx, CTX_19)?;
                        match optional_unique_str(&msg_19, step.idx, CTX_19, 2)? {
                            Some("") | None => None,
                            Some(text) => Some(text.to_string()),
                        }
                    } else {
                        None
                    }
                } else {
                    None
                };
                out.push(DecodedStep {
                    idx: step.idx,
                    step_type,
                    status: step.status,
                    user_prompt,
                    thoughts: None,
                    final_response: None,
                    tool_calls: Vec::new(),
                    tool_result: None,
                });
            }
            StepType::ModelTurn => {
                let payload = require_payload(step)?;
                let top = parse_top(payload, step.idx)?;
                let field_20 = top.field(20).expect("validated by decode_tool_calls");
                let msg_20 = parse_nested(field_20, step.idx, CTX_20)?;

                let thoughts_raw = optional_unique_str(&msg_20, step.idx, CTX_20, 3)?;
                let final_raw = optional_unique_str(&msg_20, step.idx, CTX_20, 1)?;
                let copy_raw = optional_unique_str(&msg_20, step.idx, CTX_20, 8)?;

                let thoughts = match thoughts_raw {
                    Some("") => {
                        return Err(StepDecoderError::EmptyStringField {
                            step_idx: step.idx,
                            context: CTX_20,
                            field_number: 3,
                        });
                    }
                    Some(s) => Some(s.to_string()),
                    None => None,
                };

                let final_response = match final_raw {
                    Some("") => {
                        return Err(StepDecoderError::EmptyStringField {
                            step_idx: step.idx,
                            context: CTX_20,
                            field_number: 1,
                        });
                    }
                    Some(s) => Some(s.to_string()),
                    None => None,
                };

                if let Some(copy_str) = copy_raw {
                    if final_raw != Some(copy_str) {
                        return Err(StepDecoderError::FinalResponseMismatch { step_idx: step.idx });
                    }
                }

                let tool_calls = calls_by_step.remove(&step.idx).unwrap_or_default();
                out.push(DecodedStep {
                    idx: step.idx,
                    step_type,
                    status: step.status,
                    user_prompt: None,
                    thoughts,
                    final_response,
                    tool_calls,
                    tool_result: None,
                });
            }
            StepType::ToolResult => {
                let payload = require_payload(step)?;
                let top = parse_top(payload, step.idx)?;
                let (call_id, tool_name) = call_by_result_step
                    .remove(&step.idx)
                    .expect("validated by decode_tool_calls");
                let text = decode_tool_result_text(&top, step.idx, step.status, &call_id)?;
                let exit_code = if tool_name == TOOL_RUN_COMMAND {
                    parse_run_command_exit(&text, step.idx, &call_id)?.code()
                } else {
                    None
                };
                let file_range = if tool_name == TOOL_VIEW_FILE {
                    parse_view_file_range(&text, step.idx, &call_id)?
                } else {
                    None
                };
                out.push(DecodedStep {
                    idx: step.idx,
                    step_type,
                    status: step.status,
                    user_prompt: None,
                    thoughts: None,
                    final_response: None,
                    tool_calls: Vec::new(),
                    tool_result: Some(ToolResultInfo {
                        call_id,
                        tool_name,
                        status: step.status,
                        text,
                        exit_code,
                        file_range,
                    }),
                });
            }
            _ => {
                out.push(DecodedStep {
                    idx: step.idx,
                    step_type,
                    status: step.status,
                    user_prompt: None,
                    thoughts: None,
                    final_response: None,
                    tool_calls: Vec::new(),
                    tool_result: None,
                });
            }
        }
    }

    Ok(out)
}
