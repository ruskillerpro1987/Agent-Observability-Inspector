use std::collections::{HashMap, HashSet};
use std::path::Path;

use serde::{Deserialize, Serialize};
use serde_json::{Map, Value};

use crate::domain::DecodedStep;
use crate::engine::db_reader::{read_session_db, read_session_identity};
use crate::engine::extras_decoder::{IncomingMessageInfo, MessageKind};
use crate::engine::telemetry::build_session_telemetry;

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

struct InvokeRecord {
    prompt: Option<String>,
    role: Option<String>,
    type_name: Option<String>,
    model_requested: Option<String>,
    workspace: Option<String>,
}

fn opt_str_field(obj: &Map<String, Value>, key: &str) -> Result<Option<String>, ()> {
    match obj.get(key) {
        None => Ok(None),
        Some(Value::String(s)) => Ok(Some(s.clone())),
        Some(_) => Err(()),
    }
}

fn parse_invoke_record(obj: &Map<String, Value>) -> Result<InvokeRecord, ()> {
    Ok(InvokeRecord {
        prompt: opt_str_field(obj, "Prompt")?,
        role: opt_str_field(obj, "Role")?,
        type_name: opt_str_field(obj, "TypeName")?,
        model_requested: opt_str_field(obj, "Model")?,
        workspace: opt_str_field(obj, "Workspace")?,
    })
}

fn parse_invoke_records(args: &Map<String, Value>) -> Result<Vec<InvokeRecord>, ()> {
    match args.get("Subagents") {
        Some(Value::Array(items)) if !items.is_empty() => items
            .iter()
            .map(|item| match item {
                Value::Object(obj) => parse_invoke_record(obj),
                _ => Err(()),
            })
            .collect(),
        Some(_) => Err(()),
        None => Ok(vec![parse_invoke_record(args)?]),
    }
}

fn parse_conversation_ids(text: &str) -> Result<Vec<String>, &'static str> {
    const KEY: &str = "\"conversationId\"";
    let bytes = text.as_bytes();
    let mut ids = Vec::new();
    let mut search_from = 0;

    while let Some(rel_idx) = text[search_from..].find(KEY) {
        let mut pos = search_from + rel_idx + KEY.len();
        while pos < bytes.len() && matches!(bytes[pos], b' ' | b'\t' | b'\r' | b'\n') {
            pos += 1;
        }
        if pos >= bytes.len() || bytes[pos] != b':' {
            return Err("bad_result");
        }
        pos += 1;
        while pos < bytes.len() && matches!(bytes[pos], b' ' | b'\t' | b'\r' | b'\n') {
            pos += 1;
        }
        if pos >= bytes.len() || bytes[pos] != b'"' {
            return Err("bad_result");
        }
        pos += 1;
        let id_start = pos;
        while pos < bytes.len() && bytes[pos] != b'"' {
            pos += 1;
        }
        if pos >= bytes.len() {
            return Err("bad_result");
        }
        let id_bytes = &bytes[id_start..pos];
        if id_bytes.is_empty()
            || !id_bytes
                .iter()
                .all(|b| b.is_ascii_alphanumeric() || *b == b'-' || *b == b'_')
        {
            return Err("bad_result");
        }
        let id = std::str::from_utf8(id_bytes).map_err(|_| "bad_result")?;
        ids.push(id.to_string());
        search_from = pos + 1;
    }

    if ids.is_empty() {
        return Err("no_ids");
    }
    Ok(ids)
}

fn push_problem(problems: &mut Vec<LinkProblem>, step_idx: i64, code: &str) {
    problems.push(LinkProblem {
        step_idx,
        code: code.to_string(),
    });
}

fn parse_string_array(val: &Value) -> Option<Vec<&str>> {
    let arr = val.as_array()?;
    let mut out = Vec::with_capacity(arr.len());
    for item in arr {
        out.push(item.as_str()?);
    }
    Some(out)
}

/// Связывает вызовы `invoke_subagent`, их результаты, поправки `send_message`,
/// убийства `manage_subagents` и отчёты `AgentMessage` в пределах одной сессии.
pub fn link_subagents(
    steps: &[DecodedStep],
    messages: &[IncomingMessageInfo],
    own_parent: Option<&str>,
) -> SubagentLinks {
    let mut subagents: Vec<SubagentLink> = Vec::new();
    let mut problems: Vec<LinkProblem> = Vec::new();
    let mut linked_index: HashMap<String, usize> = HashMap::new();

    for step in steps {
        for call in &step.tool_calls {
            if call.tool_name != "invoke_subagent" {
                continue;
            }
            let Ok(records) = parse_invoke_records(&call.arguments) else {
                push_problem(&mut problems, step.idx, "bad_arguments");
                continue;
            };

            let Some(res_step) = steps.iter().find(|candidate| {
                candidate.idx > step.idx
                    && candidate.tool_result.as_ref().is_some_and(|tr| {
                        tr.call_id == call.call_id && tr.tool_name == "invoke_subagent"
                    })
            }) else {
                push_problem(&mut problems, step.idx, "no_result");
                continue;
            };

            let tr = res_step.tool_result.as_ref().expect("checked is_some");
            let ids = match parse_conversation_ids(&tr.text) {
                Ok(ids) => ids,
                Err(code) => {
                    push_problem(&mut problems, res_step.idx, code);
                    continue;
                }
            };

            if ids.len() != records.len() {
                push_problem(&mut problems, res_step.idx, "count_mismatch");
                continue;
            }

            for (batch_idx, (id, rec)) in ids.into_iter().zip(records).enumerate() {
                if linked_index.contains_key(&id) {
                    push_problem(&mut problems, res_step.idx, "duplicate_child");
                    continue;
                }
                let pos = subagents.len();
                linked_index.insert(id.clone(), pos);
                subagents.push(SubagentLink {
                    conversation_id: id,
                    call_step_idx: step.idx,
                    result_step_idx: res_step.idx,
                    call_id: call.call_id.clone(),
                    batch_index: batch_idx as u32,
                    prompt: rec.prompt,
                    role: rec.role,
                    type_name: rec.type_name,
                    model_requested: rec.model_requested,
                    workspace: rec.workspace,
                    instructions: Vec::new(),
                    reports: Vec::new(),
                    kill_step_idx: None,
                    child: None,
                });
            }
        }
    }

    for step in steps {
        for call in &step.tool_calls {
            match call.tool_name.as_str() {
                "send_message" => {
                    let recipient = call.arguments.get("Recipient").and_then(Value::as_str);
                    let message = call.arguments.get("Message").and_then(Value::as_str);
                    match (recipient, message) {
                        (Some(rec), Some(msg)) => {
                            if let Some(&idx) = linked_index.get(rec) {
                                subagents[idx].instructions.push(ParentInstruction {
                                    step_idx: step.idx,
                                    text: msg.to_string(),
                                });
                            }
                        }
                        _ => push_problem(&mut problems, step.idx, "bad_arguments"),
                    }
                }
                "manage_subagents" => {
                    let Some(action) = call.arguments.get("Action").and_then(Value::as_str) else {
                        push_problem(&mut problems, step.idx, "bad_arguments");
                        continue;
                    };
                    match action {
                        "kill" => {
                            let Some(ids) = call
                                .arguments
                                .get("ConversationIds")
                                .and_then(parse_string_array)
                            else {
                                push_problem(&mut problems, step.idx, "bad_arguments");
                                continue;
                            };
                            let targets: HashSet<&str> = ids.into_iter().collect();
                            for link in &mut subagents {
                                if targets.contains(link.conversation_id.as_str())
                                    && link.kill_step_idx.is_none()
                                    && link.result_step_idx < step.idx
                                {
                                    link.kill_step_idx = Some(step.idx);
                                }
                            }
                        }
                        "kill_all" => {
                            for link in &mut subagents {
                                if link.kill_step_idx.is_none() && link.result_step_idx < step.idx {
                                    link.kill_step_idx = Some(step.idx);
                                }
                            }
                        }
                        _ => {}
                    }
                }
                _ => {}
            }
        }
    }

    let mut unlinked_reports = Vec::new();
    for msg in messages {
        if !matches!(msg.kind, MessageKind::AgentMessage) {
            continue;
        }
        if let Some(sender) = msg.sender.as_deref() {
            if let Some(&idx) = linked_index.get(sender) {
                subagents[idx].reports.push(ChildReport {
                    step_idx: msg.step_idx,
                    title: msg.title.clone(),
                    content: msg.content.clone(),
                });
                continue;
            }
            if own_parent == Some(sender) {
                continue;
            }
        }
        unlinked_reports.push(UnlinkedReport {
            step_idx: msg.step_idx,
            sender: msg.sender.clone(),
            title: msg.title.clone(),
        });
    }

    problems.sort_by(|a, b| {
        a.step_idx
            .cmp(&b.step_idx)
            .then_with(|| a.code.as_bytes().cmp(b.code.as_bytes()))
    });

    SubagentLinks {
        subagents,
        problems,
        unlinked_reports,
    }
}

pub(crate) fn missing_child_summary() -> ChildSummary {
    ChildSummary {
        db_found: false,
        parent_cascade_id: None,
        step_count: 0,
        last_step_idx: None,
        models: Vec::new(),
        last_termination: None,
        error: None,
    }
}

fn error_child_summary(code: &str, message: String) -> ChildSummary {
    ChildSummary {
        db_found: true,
        parent_cascade_id: None,
        step_count: 0,
        last_step_idx: None,
        models: Vec::new(),
        last_termination: None,
        error: Some(ChildError {
            code: code.to_string(),
            message,
        }),
    }
}

/// Читает сводку по существующему `.db`-файлу саб-агента без декодирования шагов.
pub fn summarize_child_db(path: &Path) -> ChildSummary {
    let raw = match read_session_db(path) {
        Ok(raw) => raw,
        Err(err) => return error_child_summary("db", err.to_string()),
    };
    let identity = match read_session_identity(path) {
        Ok(identity) => identity,
        Err(err) => return error_child_summary("identity", err.to_string()),
    };

    let telemetry = build_session_telemetry(&raw.gen_metadata, &raw.executor_metadata);
    let models = telemetry.models.into_iter().map(|m| m.label).collect();
    let last_termination = telemetry
        .executions
        .last()
        .map(|exec| exec.termination_name.clone());
    let step_count = raw.steps.len() as u64;
    let last_step_idx = raw.steps.last().map(|step| step.idx);

    ChildSummary {
        db_found: true,
        parent_cascade_id: identity.parent_cascade_id,
        step_count,
        last_step_idx,
        models,
        last_termination,
        error: None,
    }
}
