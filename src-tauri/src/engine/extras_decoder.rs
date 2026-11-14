use std::collections::{BTreeMap, BTreeSet};

use serde::{Deserialize, Serialize};

use crate::domain::RawStepRow;
use crate::engine::proto_wire::{WireField, WireMessage};
use crate::engine::step_decoder::{parse_run_command_exit, StepDecoderError};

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

const CTX_STEP_PAYLOAD: &str = "step_payload";
const CTX_114: &str = ".114";
const CTX_114_4: &str = ".114.4";
const CTX_114_4_10: &str = ".114.4.10";
const CTX_114_4_12: &str = ".114.4.12";
const CTX_114_4_12_1: &str = ".114.4.12.1";
const CTX_114_4_12_1_3: &str = ".114.4.12.1.3";
const CTX_24: &str = ".24";
const CTX_24_3: &str = ".24.3";
const CTX_30: &str = ".30";

const TASK_FINISHED_PREFIX: &str = "Task id \"";
const TASK_FINISHED_SUFFIX: &str = "\" finished with result:";
const TASK_CANCELED_SUFFIX: &str = "\" was canceled with result:";

const KNOWN_STEP_TYPES: &[i64] = &[14, 15, 17, 23, 101, 132];
const KNOWN_COMMON_TOP_FIELDS: &[u32] = &[1, 4, 5];
const KNOWN_15_20_FIELDS: &[u32] = &[1, 3, 6, 7, 8, 11, 12, 13, 14];
const KNOWN_132_TOP_EXTRA_FIELDS: &[u32] = &[31, 56, 133, 140, 147, 148];
const KNOWN_132_140_FIELDS: &[u32] = &[1, 2];
const KNOWN_101_114_FIELDS: &[u32] = &[1, 2, 3, 4];
const KNOWN_101_114_4_FIELDS: &[u32] = &[1, 2, 3, 4, 5, 6, 10, 11, 12];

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

fn require_unique_field<'a>(
    msg: &'a WireMessage<'a>,
    step_idx: i64,
    context: &'static str,
    field_number: u32,
) -> Result<&'a WireField<'a>, StepDecoderError> {
    optional_unique_field(msg, step_idx, context, field_number)?.ok_or(
        StepDecoderError::MissingField {
            step_idx,
            context,
            field_number,
        },
    )
}

fn optional_unique_nested<'a>(
    msg: &'a WireMessage<'a>,
    step_idx: i64,
    parent_context: &'static str,
    field_number: u32,
    nested_context: &'static str,
) -> Result<Option<WireMessage<'a>>, StepDecoderError> {
    let Some(field) = optional_unique_field(msg, step_idx, parent_context, field_number)? else {
        return Ok(None);
    };
    field
        .as_nested()
        .map(Some)
        .map_err(|source| StepDecoderError::Wire {
            step_idx,
            context: nested_context,
            source,
        })
}

fn require_unique_nested<'a>(
    msg: &'a WireMessage<'a>,
    step_idx: i64,
    parent_context: &'static str,
    field_number: u32,
    nested_context: &'static str,
) -> Result<WireMessage<'a>, StepDecoderError> {
    let field = require_unique_field(msg, step_idx, parent_context, field_number)?;
    field.as_nested().map_err(|source| StepDecoderError::Wire {
        step_idx,
        context: nested_context,
        source,
    })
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
    field
        .as_str()
        .map(Some)
        .map_err(|source| StepDecoderError::Wire {
            step_idx,
            context,
            source,
        })
}

fn require_unique_str<'a>(
    msg: &'a WireMessage<'a>,
    step_idx: i64,
    context: &'static str,
    field_number: u32,
) -> Result<&'a str, StepDecoderError> {
    let field = require_unique_field(msg, step_idx, context, field_number)?;
    field.as_str().map_err(|source| StepDecoderError::Wire {
        step_idx,
        context,
        source,
    })
}

fn require_unique_non_empty_str<'a>(
    msg: &'a WireMessage<'a>,
    step_idx: i64,
    context: &'static str,
    field_number: u32,
) -> Result<&'a str, StepDecoderError> {
    let text = require_unique_str(msg, step_idx, context, field_number)?;
    if text.is_empty() {
        return Err(StepDecoderError::EmptyStringField {
            step_idx,
            context,
            field_number,
        });
    }
    Ok(text)
}

fn non_empty_opt(s: Option<&str>) -> Option<String> {
    s.filter(|v| !v.is_empty()).map(str::to_string)
}

fn plain_message(step_idx: i64, content: String) -> IncomingMessageInfo {
    IncomingMessageInfo {
        step_idx,
        kind: MessageKind::Plain,
        sender: None,
        recipient: None,
        title: None,
        content,
        task: None,
    }
}

fn parse_task_outcome(first_line: &str) -> (TaskOutcome, Option<String>) {
    let extract_id = |suffix: &str| -> Option<String> {
        let rest = first_line.strip_prefix(TASK_FINISHED_PREFIX)?;
        let id = rest.strip_suffix(suffix)?;
        if id.contains('"') {
            return None;
        }
        Some(id.to_string())
    };

    if let Some(id) = extract_id(TASK_FINISHED_SUFFIX) {
        return (TaskOutcome::Finished, Some(id));
    }
    if let Some(id) = extract_id(TASK_CANCELED_SUFFIX) {
        return (TaskOutcome::Canceled, Some(id));
    }
    (TaskOutcome::Unrecognized, None)
}

fn extract_task_call_link(
    msg_4: &WireMessage<'_>,
    step_idx: i64,
) -> Result<(Option<String>, Option<String>), StepDecoderError> {
    let Some(msg_12) = optional_unique_nested(msg_4, step_idx, CTX_114_4, 12, CTX_114_4_12)? else {
        return Ok((None, None));
    };
    let Some(msg_12_1) =
        optional_unique_nested(&msg_12, step_idx, CTX_114_4_12, 1, CTX_114_4_12_1)?
    else {
        return Ok((None, None));
    };
    let Some(msg_12_1_3) =
        optional_unique_nested(&msg_12_1, step_idx, CTX_114_4_12_1, 3, CTX_114_4_12_1_3)?
    else {
        return Ok((None, None));
    };
    let call_id = non_empty_opt(optional_unique_str(
        &msg_12_1_3,
        step_idx,
        CTX_114_4_12_1_3,
        1,
    )?);
    let tool_name = non_empty_opt(optional_unique_str(
        &msg_12_1_3,
        step_idx,
        CTX_114_4_12_1_3,
        2,
    )?);
    Ok((call_id, tool_name))
}

fn decode_task_info(
    msg_4: &WireMessage<'_>,
    step_idx: i64,
    content: &str,
) -> Result<TaskInfo, StepDecoderError> {
    let (call_id, tool_name) = extract_task_call_link(msg_4, step_idx)?;

    let (first_raw, rest) = match content.split_once('\n') {
        Some((first, tail)) => (first, tail),
        None => (content, ""),
    };
    let first_line = first_raw.strip_suffix('\r').unwrap_or(first_raw);
    let (outcome, task_id) = parse_task_outcome(first_line);

    let exit_code =
        if tool_name.as_deref() == Some("run_command") && outcome != TaskOutcome::Unrecognized {
            parse_run_command_exit(rest, step_idx, call_id.as_deref().unwrap_or(""))?.code()
        } else {
            None
        };

    Ok(TaskInfo {
        task_id,
        outcome,
        call_id,
        tool_name,
        exit_code,
    })
}

fn decode_incoming_message(
    step: &RawStepRow,
    top: Option<&WireMessage<'_>>,
) -> Result<IncomingMessageInfo, StepDecoderError> {
    let Some(top) = top else {
        return Ok(plain_message(step.idx, String::new()));
    };

    let Some(msg_114) = optional_unique_nested(top, step.idx, CTX_STEP_PAYLOAD, 114, CTX_114)?
    else {
        return Ok(plain_message(step.idx, String::new()));
    };

    let header = optional_unique_str(&msg_114, step.idx, CTX_114, 1)?;
    let kind_raw = optional_unique_str(&msg_114, step.idx, CTX_114, 3)?;

    let Some(msg_4) = optional_unique_nested(&msg_114, step.idx, CTX_114, 4, CTX_114_4)? else {
        return Ok(plain_message(step.idx, header.unwrap_or("").to_string()));
    };

    let recipient = require_unique_non_empty_str(&msg_4, step.idx, CTX_114_4, 2)?.to_string();
    let sender = require_unique_non_empty_str(&msg_4, step.idx, CTX_114_4, 3)?.to_string();
    let content = require_unique_str(&msg_4, step.idx, CTX_114_4, 4)?.to_string();

    let title = if let Some(msg_10) =
        optional_unique_nested(&msg_4, step.idx, CTX_114_4, 10, CTX_114_4_10)?
    {
        non_empty_opt(optional_unique_str(&msg_10, step.idx, CTX_114_4_10, 1)?)
    } else {
        None
    };

    let kind = match kind_raw {
        Some("agent_message") => MessageKind::AgentMessage,
        Some("task_notification") => MessageKind::TaskNotification,
        None if sender == "system" => MessageKind::System,
        _ => MessageKind::Other(kind_raw.unwrap_or("").to_string()),
    };

    let task = if kind == MessageKind::TaskNotification {
        Some(decode_task_info(&msg_4, step.idx, &content)?)
    } else {
        None
    };

    Ok(IncomingMessageInfo {
        step_idx: step.idx,
        kind,
        sender: Some(sender),
        recipient: Some(recipient),
        title,
        content,
        task,
    })
}

fn decode_system_notice(
    step: &RawStepRow,
    top: &WireMessage<'_>,
) -> Result<SystemNoticeInfo, StepDecoderError> {
    let msg_24 = require_unique_nested(top, step.idx, CTX_STEP_PAYLOAD, 24, CTX_24)?;
    let msg_24_3 = require_unique_nested(&msg_24, step.idx, CTX_24, 3, CTX_24_3)?;
    let text = require_unique_non_empty_str(&msg_24_3, step.idx, CTX_24_3, 2)?.to_string();
    Ok(SystemNoticeInfo {
        step_idx: step.idx,
        text,
    })
}

fn decode_checkpoint(
    step: &RawStepRow,
    top: &WireMessage<'_>,
) -> Result<CheckpointInfo, StepDecoderError> {
    let msg_30 = require_unique_nested(top, step.idx, CTX_STEP_PAYLOAD, 30, CTX_30)?;
    let summary = require_unique_non_empty_str(&msg_30, step.idx, CTX_30, 5)?.to_string();
    Ok(CheckpointInfo {
        step_idx: step.idx,
        summary,
    })
}

fn is_known_top_field(step_type: i64, field_number: u32) -> bool {
    if KNOWN_COMMON_TOP_FIELDS.contains(&field_number) {
        return true;
    }
    match step_type {
        14 => field_number == 19,
        15 => field_number == 20,
        17 => field_number == 24,
        23 => field_number == 30,
        101 => field_number == 114,
        132 => KNOWN_132_TOP_EXTRA_FIELDS.contains(&field_number),
        _ => false,
    }
}

fn collect_unknown_nested(
    parent: &WireMessage<'_>,
    parent_field: u32,
    known_fields: &[u32],
    step_type: i64,
    path_prefix: &str,
    step_unknowns: &mut BTreeSet<String>,
) {
    for field in parent.fields_with_number(parent_field) {
        let Ok(nested) = field.as_nested() else {
            continue;
        };
        for inner in &nested.fields {
            if !known_fields.contains(&inner.number) {
                step_unknowns.insert(format!(
                    "step_type {step_type} field {path_prefix}.{}",
                    inner.number
                ));
            }
        }
    }
}

fn collect_unknown_fields(
    step_type: i64,
    top: &WireMessage<'_>,
    step_unknowns: &mut BTreeSet<String>,
) {
    for field in &top.fields {
        if !is_known_top_field(step_type, field.number) {
            step_unknowns.insert(format!("step_type {step_type} field .{}", field.number));
        }
    }

    match step_type {
        15 => {
            collect_unknown_nested(top, 20, KNOWN_15_20_FIELDS, 15, ".20", step_unknowns);
        }
        132 => {
            collect_unknown_nested(top, 140, KNOWN_132_140_FIELDS, 132, ".140", step_unknowns);
        }
        101 => {
            collect_unknown_nested(top, 114, KNOWN_101_114_FIELDS, 101, ".114", step_unknowns);
            for f114 in top.fields_with_number(114) {
                let Ok(msg_114) = f114.as_nested() else {
                    continue;
                };
                collect_unknown_nested(
                    &msg_114,
                    4,
                    KNOWN_101_114_4_FIELDS,
                    101,
                    ".114.4",
                    step_unknowns,
                );
            }
        }
        _ => {}
    }
}

/// Decodes incoming messages (type 101), model notices (type 17), memory checkpoints (type 23),
/// and an unknown-field/type report across all steps.
pub fn decode_extras(steps: &[RawStepRow]) -> Result<SessionExtras, StepDecoderError> {
    let mut messages = Vec::new();
    let mut notices = Vec::new();
    let mut checkpoints = Vec::new();
    let mut unknown_counts: BTreeMap<String, (u64, i64)> = BTreeMap::new();

    for step in steps {
        let mut step_unknowns: BTreeSet<String> = BTreeSet::new();

        if !KNOWN_STEP_TYPES.contains(&step.step_type) {
            step_unknowns.insert(format!("step_type {}", step.step_type));
        } else {
            let parsed_top =
                match step.step_type {
                    101 => match step.step_payload.as_deref() {
                        Some(buf) => Some(WireMessage::parse(buf).map_err(|source| {
                            StepDecoderError::Wire {
                                step_idx: step.idx,
                                context: CTX_STEP_PAYLOAD,
                                source,
                            }
                        })?),
                        None => None,
                    },
                    17 | 23 => {
                        let buf = step.step_payload.as_deref().ok_or(
                            StepDecoderError::MissingStepPayload {
                                step_idx: step.idx,
                                step_type: step.step_type,
                            },
                        )?;
                        Some(
                            WireMessage::parse(buf).map_err(|source| StepDecoderError::Wire {
                                step_idx: step.idx,
                                context: CTX_STEP_PAYLOAD,
                                source,
                            })?,
                        )
                    }
                    _ => step
                        .step_payload
                        .as_deref()
                        .and_then(|buf| WireMessage::parse(buf).ok()),
                };

            match step.step_type {
                101 => {
                    let msg = decode_incoming_message(step, parsed_top.as_ref())?;
                    if let MessageKind::Other(ref raw) = msg.kind {
                        step_unknowns.insert(format!("message kind \"{raw}\""));
                    }
                    messages.push(msg);
                }
                17 => {
                    let top = parsed_top
                        .as_ref()
                        .expect("step_type 17 requires parsed step_payload");
                    notices.push(decode_system_notice(step, top)?);
                }
                23 => {
                    let top = parsed_top
                        .as_ref()
                        .expect("step_type 23 requires parsed step_payload");
                    checkpoints.push(decode_checkpoint(step, top)?);
                }
                _ => {}
            }

            if let Some(ref top) = parsed_top {
                collect_unknown_fields(step.step_type, top, &mut step_unknowns);
            }
        }

        for what in step_unknowns {
            unknown_counts
                .entry(what)
                .and_modify(|(count, _)| *count += 1)
                .or_insert((1, step.idx));
        }
    }

    let mut unknown: Vec<UnknownItem> = unknown_counts
        .into_iter()
        .map(|(what, (count, first_step_idx))| UnknownItem {
            what,
            count,
            first_step_idx,
        })
        .collect();
    unknown.sort_by(|a, b| {
        a.first_step_idx
            .cmp(&b.first_step_idx)
            .then_with(|| a.what.cmp(&b.what))
    });

    Ok(SessionExtras {
        messages,
        notices,
        checkpoints,
        decode_report: DecodeReport { unknown },
    })
}
