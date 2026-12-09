use std::collections::{BTreeMap, HashMap};
use std::fmt;

use crate::domain::{DecodedStep, ToolCallInfo, ToolResultInfo};
use serde::{Deserialize, Serialize};
use serde_json::Value;

/// Completeness state of a tracked file at a given step snapshot.
#[derive(Serialize, Deserialize, Debug, Clone, Copy, PartialEq, Eq)]
pub enum FileCompleteness {
    /// Full file contents are known (from create/write or a full read) and all edits applied cleanly.
    Full,
    /// Only partial edits/patches were observed without a preceding create or full read.
    Partial,
    /// An edit failed to match or matched ambiguously against known contents; last known content is kept.
    Conflict,
}

/// Reason why applying an edit to known file content produced a conflict.
#[derive(Serialize, Deserialize, Debug, Clone, Copy, PartialEq, Eq)]
pub enum ConflictReason {
    TargetNotFound,
    AmbiguousTarget,
    EmptyTarget,
}

/// Recorded partial patch when full file contents are not known.
#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct FilePatch {
    pub step_idx: i64,
    pub call_id: String,
    pub tool: String,
    pub target: String,
    pub replacement: String,
}

/// Recorded edit conflict against known file contents.
#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct FileConflict {
    pub step_idx: i64,
    pub call_id: String,
    pub tool: String,
    pub reason: ConflictReason,
    pub target: String,
    pub replacement: String,
}

/// Reconstructed state of a single file in a time-travel snapshot.
#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct FileSnapshot {
    pub path: String,
    pub completeness: FileCompleteness,
    pub content: Option<String>,
    pub partial_patches: Vec<FilePatch>,
    pub conflicts: Vec<FileConflict>,
    pub deleted: bool,
}

/// Metadata of the latest completed gate command up to the snapshot step.
#[derive(Serialize, Deserialize, Debug, Clone, Copy, PartialEq, Eq)]
pub struct GateRun {
    pub step_idx: i64,
    pub exit_code: Option<i32>,
}

/// Latest completed verification gate runs up to the snapshot step.
#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq, Default)]
pub struct GateSummary {
    pub typecheck: Option<GateRun>,
    pub build: Option<GateRun>,
    pub tests: Option<GateRun>,
    pub cargo_test: Option<GateRun>,
}

/// Deterministic session state reconstructed at a specific `step_idx`.
#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct SessionSnapshot {
    pub step_idx: i64,
    pub files: BTreeMap<String, FileSnapshot>,
    pub gates: GateSummary,
}

/// Errors produced by time-travel snapshot reconstruction.
#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub enum TimeTravelError {
    EmptySession,
    OutOfRange {
        step_idx: i64,
        first_idx: i64,
        last_idx: i64,
    },
    InvalidSession {
        prev_idx: i64,
        step_idx: i64,
    },
}

impl fmt::Display for TimeTravelError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            TimeTravelError::EmptySession => write!(f, "cannot build snapshot of an empty session"),
            TimeTravelError::OutOfRange {
                step_idx,
                first_idx,
                last_idx,
            } => write!(
                f,
                "step_idx {step_idx} is out of range [{first_idx}..={last_idx}]"
            ),
            TimeTravelError::InvalidSession { prev_idx, step_idx } => write!(
                f,
                "session steps must be strictly ascending by idx (saw {prev_idx} followed by {step_idx})"
            ),
        }
    }
}

impl std::error::Error for TimeTravelError {}

/// Builds a deterministic snapshot of file states and verification gates using steps with `idx <= step_idx`.
pub fn build_snapshot(
    steps: &[DecodedStep],
    step_idx: i64,
) -> Result<SessionSnapshot, TimeTravelError> {
    let (first_idx, last_idx) = validate_steps(steps)?;
    if step_idx < first_idx || step_idx > last_idx {
        return Err(TimeTravelError::OutOfRange {
            step_idx,
            first_idx,
            last_idx,
        });
    }

    let mut active_ops = pair_calls(steps)
        .into_iter()
        .filter(|op| {
            op.result_step.idx <= step_idx
                && op.call_step.idx <= step_idx
                && !is_skipped_status(op.call_step.status)
                && !is_skipped_status(op.result_step.status)
                && !is_skipped_status(op.result.status)
        })
        .collect::<Vec<_>>();

    active_ops.sort_by_key(|op| (op.result_step.idx, op.call_step.idx, op.call_index_in_step));

    let mut files = BTreeMap::new();
    let mut gates = GateSummary::default();

    for op in active_ops {
        apply_operation(&mut files, &mut gates, &op);
    }

    Ok(SessionSnapshot {
        step_idx,
        files,
        gates,
    })
}

/// Reconstructs the final session snapshot equivalent to `build_snapshot(steps, last_idx)`.
pub fn final_state(steps: &[DecodedStep]) -> Result<SessionSnapshot, TimeTravelError> {
    let (_, last_idx) = validate_steps(steps)?;
    build_snapshot(steps, last_idx)
}

const MAX_FULL_READ_CHARS: usize = 2_000_000;
const NO_NEWLINE_MARKER: &str = "\n(no newline at end of file)";
const VIEW_EXPLAIN_LINE: &str = "The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.";
const VIEW_FULL_TAIL: &str =
    "The above content shows the entire, complete file contents of the requested file.";

struct PairedOperation<'a> {
    call_step: &'a DecodedStep,
    call_index_in_step: usize,
    call: &'a ToolCallInfo,
    result_step: &'a DecodedStep,
    result: &'a ToolResultInfo,
}

struct EditOperation<'a> {
    step_idx: i64,
    call_id: &'a str,
    tool: &'a str,
    raw_path: &'a str,
    raw_target: &'a str,
    raw_replacement: &'a str,
    allow_multiple: bool,
}

fn validate_steps(steps: &[DecodedStep]) -> Result<(i64, i64), TimeTravelError> {
    let Some(first) = steps.first() else {
        return Err(TimeTravelError::EmptySession);
    };
    for pair in steps.windows(2) {
        let prev_idx = pair[0].idx;
        let curr_idx = pair[1].idx;
        if curr_idx <= prev_idx {
            return Err(TimeTravelError::InvalidSession {
                prev_idx,
                step_idx: curr_idx,
            });
        }
    }
    let last = steps.last().expect("steps is non-empty");
    Ok((first.idx, last.idx))
}

fn is_skipped_status(status: i64) -> bool {
    status == 6 || status == 7
}

fn pair_calls(steps: &[DecodedStep]) -> Vec<PairedOperation<'_>> {
    let mut results_by_pair: HashMap<(&str, &str), Vec<(&DecodedStep, &ToolResultInfo)>> =
        HashMap::new();
    for step in steps {
        if let Some(res) = step.tool_result.as_ref() {
            if !res.call_id.is_empty() {
                results_by_pair
                    .entry((res.call_id.as_str(), res.tool_name.as_str()))
                    .or_default()
                    .push((step, res));
            }
        }
    }

    let mut consumed: HashMap<(&str, &str), usize> = HashMap::new();
    let mut paired = Vec::new();

    for step in steps {
        for (call_index_in_step, call) in step.tool_calls.iter().enumerate() {
            let key = (call.call_id.as_str(), call.tool_name.as_str());
            if let Some(list) = results_by_pair.get(&key) {
                let idx = consumed.get(&key).copied().unwrap_or(0);
                if let Some(&(result_step, result)) = list.get(idx) {
                    consumed.insert(key, idx + 1);
                    paired.push(PairedOperation {
                        call_step: step,
                        call_index_in_step,
                        call,
                        result_step,
                        result,
                    });
                }
            }
        }
    }

    paired
}

fn arg_str<'a>(call: &'a ToolCallInfo, key: &str) -> Option<&'a str> {
    call.arguments.get(key).and_then(Value::as_str)
}

fn arg_bool(call: &ToolCallInfo, key: &str) -> bool {
    matches!(call.arguments.get(key), Some(Value::Bool(true)))
}

fn apply_operation(
    files: &mut BTreeMap<String, FileSnapshot>,
    gates: &mut GateSummary,
    op: &PairedOperation<'_>,
) {
    let tool = op.call.tool_name.as_str();
    match tool {
        "write_file" => {
            if let (Some(raw_path), Some(content)) =
                (arg_str(op.call, "Path"), arg_str(op.call, "Content"))
            {
                apply_full_content(files, raw_path, content.replace("\r\n", "\n"));
            }
        }
        "write_to_file" => {
            if let (Some(raw_path), Some(content)) = (
                arg_str(op.call, "TargetFile"),
                arg_str(op.call, "CodeContent"),
            ) {
                apply_full_content(files, raw_path, content.replace("\r\n", "\n"));
            }
        }
        "edit_file" => {
            if arg_str(op.call, "Target").is_none() {
                if let (Some(raw_path), Some(Value::Array(items))) =
                    (arg_str(op.call, "Path"), op.call.arguments.get("Edits"))
                {
                    apply_edit_list(files, op, raw_path, items);
                }
            } else if let (Some(raw_path), Some(raw_target), Some(raw_replacement)) = (
                arg_str(op.call, "Path"),
                arg_str(op.call, "Target"),
                arg_str(op.call, "Replacement"),
            ) {
                apply_edit(
                    files,
                    &EditOperation {
                        step_idx: op.result_step.idx,
                        call_id: &op.call.call_id,
                        tool,
                        raw_path,
                        raw_target,
                        raw_replacement,
                        allow_multiple: false,
                    },
                );
            }
        }
        "replace_file_content" => {
            if let (Some(raw_path), Some(raw_target), Some(raw_replacement)) = (
                arg_str(op.call, "TargetFile"),
                arg_str(op.call, "TargetContent"),
                arg_str(op.call, "ReplacementContent"),
            ) {
                apply_edit(
                    files,
                    &EditOperation {
                        step_idx: op.result_step.idx,
                        call_id: &op.call.call_id,
                        tool,
                        raw_path,
                        raw_target,
                        raw_replacement,
                        allow_multiple: arg_bool(op.call, "AllowMultiple"),
                    },
                );
            }
        }
        "read_file" => {
            if let Some(raw_path) = arg_str(op.call, "Path") {
                if let Some(content) = parse_read_file_full_text(&op.result.text) {
                    apply_full_content(files, raw_path, content);
                }
            }
        }
        "view_file" => {
            if let Some(raw_path) = arg_str(op.call, "AbsolutePath") {
                let range_ok = op
                    .result
                    .file_range
                    .as_ref()
                    .is_none_or(|range| range.is_full());
                if range_ok {
                    if let Some(content) = parse_view_file_full_text(&op.result.text) {
                        apply_full_content(files, raw_path, content);
                    }
                }
            }
        }
        "run_command" => {
            if let Some(cmd_line) = arg_str(op.call, "CommandLine") {
                apply_run_command(
                    files,
                    gates,
                    op.result_step.idx,
                    cmd_line,
                    op.result.exit_code,
                );
            }
        }
        _ => {}
    }
}

fn apply_full_content(
    files: &mut BTreeMap<String, FileSnapshot>,
    raw_path: &str,
    normalized_content: String,
) {
    let key = path_key(raw_path);
    if key.is_empty() {
        return;
    }
    files.insert(
        key.clone(),
        FileSnapshot {
            path: key,
            completeness: FileCompleteness::Full,
            content: Some(normalized_content),
            partial_patches: Vec::new(),
            conflicts: Vec::new(),
            deleted: false,
        },
    );
}

fn apply_edit(files: &mut BTreeMap<String, FileSnapshot>, edit: &EditOperation<'_>) {
    let key = path_key(edit.raw_path);
    if key.is_empty() {
        return;
    }

    let entry = files.entry(key.clone()).or_insert_with(|| FileSnapshot {
        path: key,
        completeness: FileCompleteness::Partial,
        content: None,
        partial_patches: Vec::new(),
        conflicts: Vec::new(),
        deleted: false,
    });

    match entry.completeness {
        FileCompleteness::Partial => {
            entry.partial_patches.push(FilePatch {
                step_idx: edit.step_idx,
                call_id: edit.call_id.to_string(),
                tool: edit.tool.to_string(),
                target: edit.raw_target.to_string(),
                replacement: edit.raw_replacement.to_string(),
            });
        }
        FileCompleteness::Conflict => {}
        FileCompleteness::Full => {
            let Some(current) = entry.content.as_deref() else {
                entry.completeness = FileCompleteness::Partial;
                entry.partial_patches.push(FilePatch {
                    step_idx: edit.step_idx,
                    call_id: edit.call_id.to_string(),
                    tool: edit.tool.to_string(),
                    target: edit.raw_target.to_string(),
                    replacement: edit.raw_replacement.to_string(),
                });
                return;
            };

            let target = edit.raw_target.replace("\r\n", "\n");
            let replacement = edit.raw_replacement.replace("\r\n", "\n");

            if target.is_empty() {
                record_conflict(entry, edit, ConflictReason::EmptyTarget);
                return;
            }

            let Some(first_idx) = current.find(&target) else {
                record_conflict(entry, edit, ConflictReason::TargetNotFound);
                return;
            };

            if edit.allow_multiple {
                entry.content = Some(current.replace(&target, &replacement));
                return;
            }

            let step_char = current[first_idx..]
                .chars()
                .next()
                .map_or(1, char::len_utf8);
            if current[first_idx + step_char..].contains(&target) {
                record_conflict(entry, edit, ConflictReason::AmbiguousTarget);
                return;
            }

            let mut updated =
                String::with_capacity(current.len() - target.len() + replacement.len());
            updated.push_str(&current[..first_idx]);
            updated.push_str(&replacement);
            updated.push_str(&current[first_idx + target.len()..]);
            entry.content = Some(updated);
        }
    }
}

/// `edit_file` with a list of edits (`Edits: [{Target, Replacement}, ...]`): all edits are matched
/// against the content before the call, each `Target` replaces all of its occurrences, and the
/// call is all-or-nothing (empty, missing or overlapping targets leave the content unchanged).
fn apply_edit_list(
    files: &mut BTreeMap<String, FileSnapshot>,
    op: &PairedOperation<'_>,
    raw_path: &str,
    items: &[Value],
) {
    let mut pairs: Vec<(&str, &str)> = Vec::with_capacity(items.len());
    for item in items {
        let (Some(target), Some(replacement)) = (
            item.get("Target").and_then(Value::as_str),
            item.get("Replacement").and_then(Value::as_str),
        ) else {
            return;
        };
        pairs.push((target, replacement));
    }
    if pairs.is_empty() {
        return;
    }

    let key = path_key(raw_path);
    if key.is_empty() {
        return;
    }

    let edit_at = |i: usize| EditOperation {
        step_idx: op.result_step.idx,
        call_id: &op.call.call_id,
        tool: "edit_file",
        raw_path,
        raw_target: pairs[i].0,
        raw_replacement: pairs[i].1,
        allow_multiple: true,
    };
    let patch_at = |i: usize| FilePatch {
        step_idx: op.result_step.idx,
        call_id: op.call.call_id.clone(),
        tool: "edit_file".to_string(),
        target: pairs[i].0.to_string(),
        replacement: pairs[i].1.to_string(),
    };

    let entry = files.entry(key.clone()).or_insert_with(|| FileSnapshot {
        path: key,
        completeness: FileCompleteness::Partial,
        content: None,
        partial_patches: Vec::new(),
        conflicts: Vec::new(),
        deleted: false,
    });

    match entry.completeness {
        FileCompleteness::Partial => {
            entry.partial_patches.extend((0..pairs.len()).map(patch_at));
        }
        FileCompleteness::Conflict => {}
        FileCompleteness::Full => {
            let Some(current) = entry.content.clone() else {
                entry.completeness = FileCompleteness::Partial;
                entry.partial_patches.extend((0..pairs.len()).map(patch_at));
                return;
            };

            let normalized: Vec<(String, String)> = pairs
                .iter()
                .map(|(t, r)| (t.replace("\r\n", "\n"), r.replace("\r\n", "\n")))
                .collect();

            let mut ranges: Vec<(usize, usize, usize)> = Vec::new();
            for (i, (target, _)) in normalized.iter().enumerate() {
                if target.is_empty() {
                    record_conflict(entry, &edit_at(i), ConflictReason::EmptyTarget);
                    return;
                }
                let before = ranges.len();
                for (start, _) in current.match_indices(target.as_str()) {
                    ranges.push((start, start + target.len(), i));
                }
                if ranges.len() == before {
                    record_conflict(entry, &edit_at(i), ConflictReason::TargetNotFound);
                    return;
                }
            }

            ranges.sort_unstable();
            for pair in ranges.windows(2) {
                if pair[1].0 < pair[0].1 {
                    let i = pair[0].2.max(pair[1].2);
                    record_conflict(entry, &edit_at(i), ConflictReason::AmbiguousTarget);
                    return;
                }
            }

            let mut updated = String::with_capacity(current.len());
            let mut pos = 0;
            for (start, end, i) in ranges {
                updated.push_str(&current[pos..start]);
                updated.push_str(&normalized[i].1);
                pos = end;
            }
            updated.push_str(&current[pos..]);
            entry.content = Some(updated);
        }
    }
}

fn record_conflict(entry: &mut FileSnapshot, edit: &EditOperation<'_>, reason: ConflictReason) {
    entry.completeness = FileCompleteness::Conflict;
    entry.conflicts.push(FileConflict {
        step_idx: edit.step_idx,
        call_id: edit.call_id.to_string(),
        tool: edit.tool.to_string(),
        reason,
        target: edit.raw_target.to_string(),
        replacement: edit.raw_replacement.to_string(),
    });
}

fn parse_positive_int(s: &str) -> Option<usize> {
    let first = s.as_bytes().first()?;
    if !(*first >= b'1' && *first <= b'9') || !s.bytes().all(|b| b.is_ascii_digit()) {
        return None;
    }
    s.parse::<usize>().ok()
}

fn parse_non_neg_int(s: &str) -> Option<usize> {
    if s == "0" {
        return Some(0);
    }
    parse_positive_int(s)
}

fn parse_numbered_lines(
    lines: &[&str],
    total_lines: usize,
    allow_bare_empty: bool,
) -> Option<Vec<String>> {
    if lines.len() != total_lines {
        return None;
    }
    let mut content_lines = Vec::with_capacity(total_lines);
    for (idx, line) in lines.iter().enumerate() {
        let k = idx + 1;
        let bare = format!("{k}:");
        let prefix = format!("{bare} ");
        if let Some(rest) = line.strip_prefix(&prefix) {
            content_lines.push(rest.to_string());
        } else if allow_bare_empty && *line == bare {
            content_lines.push(String::new());
        } else {
            return None;
        }
    }
    Some(content_lines)
}

fn strip_read_file_timestamps(raw_text: &str) -> Option<&str> {
    let (line1, after1) = raw_text.split_once('\n')?;
    let (line2, rest) = after1.split_once('\n')?;
    if line1.starts_with("Created At: ") && line2.starts_with("Completed At: ") {
        Some(rest)
    } else {
        None
    }
}

fn parse_read_file_full_text(raw_text: &str) -> Option<String> {
    let raw_text = strip_read_file_timestamps(raw_text).unwrap_or(raw_text);
    let (text, trailing_nl) = if let Some(stripped) = raw_text.strip_suffix(NO_NEWLINE_MARKER) {
        (stripped, false)
    } else {
        (raw_text, true)
    };

    let lines: Vec<&str> = text.split('\n').collect();
    if lines.len() < 2 {
        return None;
    }

    let header_rest = lines[0].strip_prefix("Showing lines 1-")?;
    let (left, right) = header_rest.split_once(" of ")?;
    if left != right {
        return None;
    }
    let total_lines = parse_positive_int(left)?;
    if lines.len() - 1 != total_lines {
        return None;
    }

    let content_lines = parse_numbered_lines(&lines[1..], total_lines, false)?;
    let mut added = content_lines.join("\n");
    if trailing_nl {
        added.push('\n');
    }
    if added.chars().count() > MAX_FULL_READ_CHARS {
        return None;
    }

    Some(added.replace("\r\n", "\n"))
}

fn parse_view_file_full_text(raw_text: &str) -> Option<String> {
    let text = raw_text.strip_suffix('\n')?;
    let lines: Vec<&str> = text.split('\n').collect();
    if lines.len() < 7 {
        return None;
    }

    let fp_inner = lines[0]
        .strip_prefix("File Path: `file:///")?
        .strip_suffix('`')?;
    if fp_inner.is_empty() {
        return None;
    }

    let total_lines = parse_positive_int(lines[1].strip_prefix("Total Lines: ")?)?;
    let total_bytes = parse_non_neg_int(lines[2].strip_prefix("Total Bytes: ")?)?;

    let showing_rest = lines[3].strip_prefix("Showing lines ")?;
    let (from_str, to_str) = showing_rest.split_once(" to ")?;
    let from_line = parse_positive_int(from_str)?;
    let to_line = parse_positive_int(to_str)?;
    if from_line != 1 || to_line != total_lines {
        return None;
    }

    if lines[4] != VIEW_EXPLAIN_LINE {
        return None;
    }
    if lines[lines.len() - 1] != VIEW_FULL_TAIL {
        return None;
    }
    if lines.len() - 6 != total_lines {
        return None;
    }

    let content_lines = parse_numbered_lines(&lines[5..5 + total_lines], total_lines, true)?;
    let added = content_lines.join("\n");
    if added.chars().count() > MAX_FULL_READ_CHARS {
        return None;
    }
    if added.len() != total_bytes {
        return None;
    }

    Some(added.replace("\r\n", "\n"))
}

fn decode_percent_utf8(input: &str) -> Option<String> {
    let bytes = input.as_bytes();
    let mut out = Vec::with_capacity(bytes.len());
    let mut i = 0;
    while i < bytes.len() {
        if bytes[i] == b'%' {
            if i + 2 >= bytes.len() {
                return None;
            }
            let hi = (bytes[i + 1] as char).to_digit(16)?;
            let lo = (bytes[i + 2] as char).to_digit(16)?;
            out.push(((hi << 4) | lo) as u8);
            i += 3;
        } else {
            out.push(bytes[i]);
            i += 1;
        }
    }
    String::from_utf8(out).ok()
}

fn normalize_path(input: &str) -> String {
    let mut s = input
        .trim()
        .trim_matches(|c| c == '"' || c == '\'' || c == '`')
        .trim()
        .to_string();
    if s.is_empty() {
        return String::new();
    }

    if s.len() >= 7 && s[..7].eq_ignore_ascii_case("file://") {
        let raw_after_scheme = &s[7..];
        let mut decoded =
            decode_percent_utf8(raw_after_scheme).unwrap_or_else(|| raw_after_scheme.to_string());
        let b = decoded.as_bytes();
        if b.len() >= 3 && b[0] == b'/' && b[1].is_ascii_alphabetic() && b[2] == b':' {
            decoded.remove(0);
        }
        s = decoded;
    }

    let replaced = s.replace('\\', "/");
    let mut collapsed = String::with_capacity(replaced.len());
    let mut prev_slash = false;
    for ch in replaced.chars() {
        if ch == '/' {
            if !prev_slash {
                collapsed.push('/');
            }
            prev_slash = true;
        } else {
            collapsed.push(ch);
            prev_slash = false;
        }
    }

    let cb = collapsed.as_bytes();
    let (prefix, rest) = if cb.len() >= 2
        && cb[0].is_ascii_alphabetic()
        && cb[1] == b':'
        && (cb.len() == 2 || cb[2] == b'/')
    {
        let drive = (cb[0] as char).to_ascii_lowercase();
        let rest_slice = if cb.len() > 2 { &collapsed[3..] } else { "" };
        (format!("{drive}:/"), rest_slice)
    } else if let Some(stripped) = collapsed.strip_prefix('/') {
        ("/".to_string(), stripped)
    } else {
        (String::new(), collapsed.as_str())
    };

    let mut segments: Vec<&str> = Vec::new();
    for seg in rest.split('/') {
        if seg.is_empty() || seg == "." {
            continue;
        }
        if seg == ".." {
            if segments.last().is_some_and(|last| *last != "..") {
                segments.pop();
            } else if prefix.is_empty() {
                segments.push("..");
            }
        } else {
            segments.push(seg);
        }
    }

    format!("{prefix}{}", segments.join("/"))
}

fn path_key(input: &str) -> String {
    normalize_path(input).to_lowercase()
}

#[derive(Clone, Copy, PartialEq, Eq)]
enum QuoteState {
    Double,
    Single,
    HereSingle,
    HereDouble,
}

fn split_commands(command_line: &str, split_braces: bool) -> Vec<String> {
    let mut parts = Vec::new();
    let mut current = String::new();
    let mut quote: Option<QuoteState> = None;
    let bytes = command_line.as_bytes();
    let mut i = 0;

    while i < bytes.len() {
        let ch = command_line[i..]
            .chars()
            .next()
            .expect("valid utf8 boundary");
        let ch_len = ch.len_utf8();

        match quote {
            Some(QuoteState::HereSingle) => {
                if command_line[i..].starts_with("'@") {
                    current.push_str("'@");
                    i += 2;
                    quote = None;
                } else {
                    current.push(ch);
                    i += ch_len;
                }
            }
            Some(QuoteState::HereDouble) => {
                if command_line[i..].starts_with("\"@") {
                    current.push_str("\"@");
                    i += 2;
                    quote = None;
                } else {
                    current.push(ch);
                    i += ch_len;
                }
            }
            Some(QuoteState::Double) => {
                if ch == '\\' && i + 1 < bytes.len() && bytes[i + 1] == b'"' {
                    current.push_str("\\\"");
                    i += 2;
                } else {
                    if ch == '"' {
                        quote = None;
                    }
                    current.push(ch);
                    i += ch_len;
                }
            }
            Some(QuoteState::Single) => {
                if ch == '\'' {
                    quote = None;
                }
                current.push(ch);
                i += ch_len;
            }
            None => {
                if command_line[i..].starts_with("@'") {
                    quote = Some(QuoteState::HereSingle);
                    current.push_str("@'");
                    i += 2;
                } else if command_line[i..].starts_with("@\"") {
                    quote = Some(QuoteState::HereDouble);
                    current.push_str("@\"");
                    i += 2;
                } else if ch == '"' {
                    quote = Some(QuoteState::Double);
                    current.push(ch);
                    i += ch_len;
                } else if ch == '\'' {
                    quote = Some(QuoteState::Single);
                    current.push(ch);
                    i += ch_len;
                } else if command_line[i..].starts_with("&&") {
                    let trimmed = current.trim();
                    if !trimmed.is_empty() {
                        parts.push(trimmed.to_string());
                    }
                    current.clear();
                    i += 2;
                } else if ch == ';'
                    || ch == '|'
                    || ch == '\r'
                    || ch == '\n'
                    || (split_braces && (ch == '{' || ch == '}'))
                {
                    let trimmed = current.trim();
                    if !trimmed.is_empty() {
                        parts.push(trimmed.to_string());
                    }
                    current.clear();
                    i += ch_len;
                } else {
                    current.push(ch);
                    i += ch_len;
                }
            }
        }
    }

    let trimmed = current.trim();
    if !trimmed.is_empty() {
        parts.push(trimmed.to_string());
    }

    parts
}

fn find_unquoted_dash_dash(segment: &str) -> Option<usize> {
    let mut quote: Option<char> = None;
    let bytes = segment.as_bytes();
    let mut i = 0;

    while i < bytes.len() {
        let ch = segment[i..].chars().next().expect("valid utf8 boundary");
        let ch_len = ch.len_utf8();

        if let Some(q) = quote {
            if q == '"' && ch == '\\' && i + 1 < bytes.len() && bytes[i + 1] == b'"' {
                i += 2;
                continue;
            }
            if ch == q {
                quote = None;
            }
            i += ch_len;
            continue;
        }

        if ch == '"' || ch == '\'' {
            quote = Some(ch);
            i += ch_len;
            continue;
        }

        if segment[i..].starts_with(" -- ") || (i == 0 && segment.starts_with("-- ")) {
            return Some(i);
        }

        i += ch_len;
    }

    None
}

fn extract_inner_command(text: &str) -> String {
    let trimmed = text.trim();
    if let Some(after_open) = trimmed.strip_prefix('"') {
        let bytes = after_open.as_bytes();
        let mut i = 0;
        while i < bytes.len() {
            if bytes[i] == b'\\' && i + 1 < bytes.len() && bytes[i + 1] == b'"' {
                i += 2;
                continue;
            }
            if bytes[i] == b'"' {
                return after_open[..i].trim().to_string();
            }
            let ch = after_open[i..].chars().next().expect("valid utf8 boundary");
            i += ch.len_utf8();
        }
        return trimmed.to_string();
    }
    if let Some(after_open) = trimmed.strip_prefix('\'') {
        if let Some(close_idx) = after_open.find('\'') {
            return after_open[..close_idx].trim().to_string();
        }
        return trimmed.to_string();
    }
    trimmed.to_string()
}

fn is_node_evidence_part(part: &str) -> bool {
    let mut rest = part.trim();
    if let Some(after_amp) = rest.strip_prefix('&') {
        rest = after_amp.trim_start();
    }

    let first_end = rest.find(char::is_whitespace).unwrap_or(rest.len());
    let cmd = &rest[..first_end];
    if !(cmd.eq_ignore_ascii_case("node") || cmd.eq_ignore_ascii_case("node.exe")) {
        return false;
    }
    rest = rest[first_end..].trim_start();

    loop {
        if rest.is_empty() {
            return false;
        }
        if rest.starts_with("--") {
            let tok_end = rest.find(char::is_whitespace).unwrap_or(rest.len());
            let flag = &rest[..tok_end];
            if flag.len() > 2
                && flag[2..]
                    .split_once('=')
                    .map_or(&flag[2..], |(name, _)| name)
                    .bytes()
                    .all(|b| b.is_ascii_alphanumeric() || b == b'_' || b == b'-')
            {
                rest = rest[tok_end..].trim_start();
                continue;
            }
        }
        break;
    }

    let script_tok = if let Some(after) = rest.strip_prefix('"') {
        let Some(end) = after.find('"') else {
            return false;
        };
        &after[..end]
    } else if let Some(after) = rest.strip_prefix('\'') {
        let Some(end) = after.find('\'') else {
            return false;
        };
        &after[..end]
    } else {
        let end = rest.find(char::is_whitespace).unwrap_or(rest.len());
        &rest[..end]
    };

    let norm = script_tok.replace('\\', "/").to_ascii_lowercase();
    norm == "scripts/evidence.mjs" || norm.ends_with("/scripts/evidence.mjs")
}

fn evidence_inners(command_line: &str) -> Vec<String> {
    let mut inners = Vec::new();
    for seg in split_commands(command_line, true) {
        let Some(dash_idx) = find_unquoted_dash_dash(&seg) else {
            continue;
        };
        let prefix = &seg[..dash_idx];
        if !is_node_evidence_part(prefix) {
            continue;
        }
        let raw_inner = seg[dash_idx..]
            .trim_start()
            .trim_start_matches('-')
            .trim_start();
        let inner = extract_inner_command(raw_inner);
        if !inner.is_empty() {
            inners.push(inner);
        }
    }
    inners
}

enum GateKind {
    Typecheck,
    Build,
    Tests,
    CargoTest,
}

fn classify_gate(inner: &str) -> Option<GateKind> {
    let tokens: Vec<String> = inner
        .split_whitespace()
        .map(|t| t.to_ascii_lowercase())
        .collect();
    let refs: Vec<&str> = tokens.iter().map(String::as_str).collect();
    match refs.as_slice() {
        ["tsc", ..]
        | ["npx", "tsc", ..]
        | ["npm", "run", "typecheck", ..]
        | ["cargo", "check", ..] => Some(GateKind::Typecheck),
        ["npm", "run", "build", ..]
        | ["vite", "build", ..]
        | ["npx", "vite", "build", ..]
        | ["cargo", "build", ..] => Some(GateKind::Build),
        ["npm", "test", ..]
        | ["npm", "run", "test", ..]
        | ["vitest", ..]
        | ["npx", "vitest", ..] => Some(GateKind::Tests),
        ["cargo", "test", ..] => Some(GateKind::CargoTest),
        _ => None,
    }
}

struct CmdToken {
    value: String,
    quoted: bool,
}

fn tokenize_command_segment(segment: &str) -> Vec<CmdToken> {
    let mut tokens = Vec::new();
    let bytes = segment.as_bytes();
    let mut i = 0;

    while i < bytes.len() {
        let ch = segment[i..].chars().next().expect("valid utf8 boundary");
        if ch.is_ascii_whitespace() || ch == ',' {
            i += ch.len_utf8();
            continue;
        }

        let mut value = String::new();
        let mut quoted = false;
        while i < bytes.len() {
            let c = segment[i..].chars().next().expect("valid utf8 boundary");
            if c.is_ascii_whitespace() || c == ',' {
                break;
            }
            if c == '"' || c == '\'' {
                quoted = true;
                let q = c;
                i += c.len_utf8();
                while i < bytes.len() {
                    let inner_c = segment[i..].chars().next().expect("valid utf8 boundary");
                    if q == '"' && inner_c == '\\' && i + 1 < bytes.len() && bytes[i + 1] == b'"' {
                        value.push('"');
                        i += 2;
                        continue;
                    }
                    if inner_c == q {
                        i += inner_c.len_utf8();
                        break;
                    }
                    value.push(inner_c);
                    i += inner_c.len_utf8();
                }
            } else {
                value.push(c);
                i += c.len_utf8();
            }
        }

        if !value.is_empty() {
            tokens.push(CmdToken { value, quoted });
        }
    }

    tokens
}

#[derive(Clone, Copy, PartialEq, Eq)]
enum DeleteCmdKind {
    Rm,
    Del,
    RemoveItem,
    GitRm,
}

fn extract_deleted_paths_from_segment(segment: &str) -> Vec<String> {
    let tokens = tokenize_command_segment(segment);
    if tokens.is_empty() {
        return Vec::new();
    }

    let mut idx = 0;
    if tokens[0].value == "&" {
        idx += 1;
    }
    if idx >= tokens.len() || tokens[idx].quoted {
        return Vec::new();
    }

    let head = tokens[idx].value.to_ascii_lowercase();
    let kind = if head == "rm" {
        idx += 1;
        DeleteCmdKind::Rm
    } else if head == "del" {
        idx += 1;
        DeleteCmdKind::Del
    } else if head == "remove-item" {
        idx += 1;
        DeleteCmdKind::RemoveItem
    } else if head == "git"
        && idx + 1 < tokens.len()
        && !tokens[idx + 1].quoted
        && tokens[idx + 1].value.eq_ignore_ascii_case("rm")
    {
        idx += 2;
        DeleteCmdKind::GitRm
    } else {
        return Vec::new();
    };

    let mut paths = Vec::new();
    let mut after_double_dash = false;
    let mut skip_next_value = false;

    for tok in &tokens[idx..] {
        if skip_next_value {
            skip_next_value = false;
            continue;
        }

        let val = tok.value.as_str();
        if !tok.quoted && !after_double_dash {
            if val == "--" {
                after_double_dash = true;
                continue;
            }

            match kind {
                DeleteCmdKind::Rm | DeleteCmdKind::GitRm => {
                    if val.eq_ignore_ascii_case("--recursive") {
                        return Vec::new();
                    }
                    if val.starts_with("--") {
                        if val.eq_ignore_ascii_case("--pathspec-from-file") {
                            skip_next_value = true;
                        }
                        continue;
                    }
                    if val.starts_with('-') && val.len() > 1 {
                        if val[1..].bytes().any(|b| b == b'r' || b == b'R') {
                            return Vec::new();
                        }
                        continue;
                    }
                }
                DeleteCmdKind::Del => {
                    if val.eq_ignore_ascii_case("/s")
                        || val.eq_ignore_ascii_case("-r")
                        || val.eq_ignore_ascii_case("-recurse")
                    {
                        return Vec::new();
                    }
                    if val.starts_with('/') || val.starts_with('-') {
                        continue;
                    }
                }
                DeleteCmdKind::RemoveItem => {
                    if val.starts_with('-') {
                        let lower = val.split(':').next().unwrap_or(val).to_ascii_lowercase();
                        if lower == "-recurse" || lower == "-rec" {
                            return Vec::new();
                        }
                        if matches!(lower.as_str(), "-include" | "-exclude" | "-filter") {
                            return Vec::new();
                        }
                        if matches!(
                            lower.as_str(),
                            "-erroraction"
                                | "-ea"
                                | "-warningaction"
                                | "-wa"
                                | "-informationaction"
                                | "-errorvariable"
                                | "-outvariable"
                                | "-stream"
                                | "-credential"
                        ) && !val.contains(':')
                        {
                            skip_next_value = true;
                        }
                        if let Some(colon_idx) = val.find(':') {
                            if (lower == "-path" || lower == "-literalpath")
                                && colon_idx + 1 < val.len()
                            {
                                let inline_path = &val[colon_idx + 1..];
                                if !inline_path.contains('*') && !inline_path.contains('?') {
                                    let key = path_key(inline_path);
                                    if !key.is_empty() {
                                        paths.push(key);
                                    }
                                }
                            }
                        }
                        continue;
                    }
                }
            }
        }

        if val.contains('*') || val.contains('?') {
            continue;
        }
        let key = path_key(val);
        if !key.is_empty() {
            paths.push(key);
        }
    }

    paths
}

fn apply_run_command(
    files: &mut BTreeMap<String, FileSnapshot>,
    gates: &mut GateSummary,
    step_idx: i64,
    cmd_line: &str,
    exit_code: Option<i32>,
) {
    for inner in evidence_inners(cmd_line) {
        if let Some(kind) = classify_gate(&inner) {
            let run = Some(GateRun {
                step_idx,
                exit_code,
            });
            match kind {
                GateKind::Typecheck => gates.typecheck = run,
                GateKind::Build => gates.build = run,
                GateKind::Tests => gates.tests = run,
                GateKind::CargoTest => gates.cargo_test = run,
            }
        }
    }

    if exit_code == Some(0) {
        for segment in split_commands(cmd_line, true) {
            for key in extract_deleted_paths_from_segment(&segment) {
                match files.get_mut(&key) {
                    Some(entry) => {
                        entry.deleted = true;
                    }
                    None => {
                        files.insert(
                            key.clone(),
                            FileSnapshot {
                                path: key,
                                completeness: FileCompleteness::Partial,
                                content: None,
                                partial_patches: Vec::new(),
                                conflicts: Vec::new(),
                                deleted: true,
                            },
                        );
                    }
                }
            }
        }
    }
}
