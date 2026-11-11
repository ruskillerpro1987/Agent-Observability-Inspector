use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};

use serde_json::{Map, Value};

use crate::analysis::timetravel::{
    build_snapshot, final_state, ConflictReason, FileCompleteness, FileConflict, FilePatch,
    GateRun, GateSummary, TimeTravelError,
};
use crate::domain::{DecodedStep, FileReadRange, StepType, ToolCallInfo, ToolResultInfo};
use crate::engine::db_reader::read_session_db;
use crate::engine::step_decoder::decode_steps;

const VIEW_EXPLAIN_LINE: &str = "The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.";
const VIEW_FULL_TAIL: &str =
    "The above content shows the entire, complete file contents of the requested file.";
const VIEW_PARTIAL_TAIL: &str =
    "The above content does NOT show the entire file contents. If you need to see more, call this tool again.";

static TEMP_SEQ: AtomicU64 = AtomicU64::new(0);

struct TempFixtureCopy {
    dir: PathBuf,
    db_path: PathBuf,
}

impl TempFixtureCopy {
    fn copy_fixture(rel_fixture: &str) -> Self {
        let seq = TEMP_SEQ.fetch_add(1, Ordering::SeqCst);
        let dir = std::env::temp_dir().join(format!(
            "aoi_timetravel_test_{}_{}",
            std::process::id(),
            seq
        ));
        fs::create_dir_all(&dir).expect("create temp fixture dir");
        let src = Path::new(env!("CARGO_MANIFEST_DIR"))
            .join("..")
            .join("tests")
            .join("fixtures")
            .join(rel_fixture);
        let file_name = src.file_name().expect("fixture file name");
        let dst = dir.join(file_name);
        fs::copy(&src, &dst).expect("copy fixture db to %TEMP%");
        Self { dir, db_path: dst }
    }
}

impl Drop for TempFixtureCopy {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.dir);
    }
}

struct ViewSpec<'a> {
    file_uri_path: &'a str,
    lines: &'a [&'a str],
    total_lines: usize,
    from_line: usize,
    to_line: usize,
    total_bytes: usize,
    tail: &'a str,
    trailing_nl: bool,
}

fn json_obj(pairs: &[(&str, &str)]) -> Map<String, Value> {
    let mut map = Map::new();
    for (k, v) in pairs {
        map.insert((*k).to_string(), Value::String((*v).to_string()));
    }
    map
}

fn with_bool(mut map: Map<String, Value>, key: &str, value: bool) -> Map<String, Value> {
    map.insert(key.to_string(), Value::Bool(value));
    map
}

fn model_step(idx: i64, status: i64, calls: Vec<ToolCallInfo>) -> DecodedStep {
    DecodedStep {
        idx,
        step_type: StepType::ModelTurn,
        status,
        user_prompt: None,
        thoughts: None,
        final_response: None,
        tool_calls: calls,
        tool_result: None,
    }
}

fn result_step_info(idx: i64, step_status: i64, info: ToolResultInfo) -> DecodedStep {
    DecodedStep {
        idx,
        step_type: StepType::ToolResult,
        status: step_status,
        user_prompt: None,
        thoughts: None,
        final_response: None,
        tool_calls: Vec::new(),
        tool_result: Some(info),
    }
}

fn ok_result(idx: i64, call_id: &str, tool_name: &str, text: &str) -> DecodedStep {
    result_step_info(
        idx,
        3,
        ToolResultInfo {
            call_id: call_id.to_string(),
            tool_name: tool_name.to_string(),
            status: 3,
            text: text.to_string(),
            exit_code: None,
            file_range: None,
        },
    )
}

fn status_result(
    idx: i64,
    step_status: i64,
    result_status: i64,
    call_id: &str,
    tool_name: &str,
    text: &str,
) -> DecodedStep {
    result_step_info(
        idx,
        step_status,
        ToolResultInfo {
            call_id: call_id.to_string(),
            tool_name: tool_name.to_string(),
            status: result_status,
            text: text.to_string(),
            exit_code: None,
            file_range: None,
        },
    )
}

fn cmd_result(
    idx: i64,
    status: i64,
    call_id: &str,
    text: &str,
    exit_code: Option<i32>,
) -> DecodedStep {
    result_step_info(
        idx,
        status,
        ToolResultInfo {
            call_id: call_id.to_string(),
            tool_name: "run_command".to_string(),
            status,
            text: text.to_string(),
            exit_code,
            file_range: None,
        },
    )
}

fn view_result(idx: i64, call_id: &str, text: &str, range: Option<FileReadRange>) -> DecodedStep {
    result_step_info(
        idx,
        3,
        ToolResultInfo {
            call_id: call_id.to_string(),
            tool_name: "view_file".to_string(),
            status: 3,
            text: text.to_string(),
            exit_code: None,
            file_range: range,
        },
    )
}

fn empty_step(idx: i64, step_type: StepType, final_response: Option<&str>) -> DecodedStep {
    DecodedStep {
        idx,
        step_type,
        status: 3,
        user_prompt: None,
        thoughts: None,
        final_response: final_response.map(str::to_string),
        tool_calls: Vec::new(),
        tool_result: None,
    }
}

fn call_info(call_id: &str, tool_name: &str, args: Map<String, Value>) -> ToolCallInfo {
    ToolCallInfo {
        call_id: call_id.to_string(),
        tool_name: tool_name.to_string(),
        arguments: args,
    }
}

fn format_view_file_text(spec: &ViewSpec<'_>) -> String {
    let mut body = String::new();
    for (i, line) in spec.lines.iter().enumerate() {
        if i > 0 {
            body.push('\n');
        }
        let line_no = spec.from_line + i;
        if line.is_empty() && line_no == 2 {
            body.push_str(&format!("{line_no}:"));
        } else {
            body.push_str(&format!("{line_no}: {line}"));
        }
    }
    let end_nl = if spec.trailing_nl { "\n" } else { "" };
    format!(
        "File Path: `file:///{}`\nTotal Lines: {}\nTotal Bytes: {}\nShowing lines {} to {}\n{VIEW_EXPLAIN_LINE}\n{body}\n{}{end_nl}",
        spec.file_uri_path,
        spec.total_lines,
        spec.total_bytes,
        spec.from_line,
        spec.to_line,
        spec.tail
    )
}

#[test]
fn timetravel_t1_bounds_and_empty_session() {
    // SYNTHETIC-FIXTURE: boundary indices (empty, first-1, last+1, gap step) cannot be isolated from a single real DB alone, specification: T1
    assert_eq!(build_snapshot(&[], 0), Err(TimeTravelError::EmptySession));
    assert_eq!(build_snapshot(&[], 1), Err(TimeTravelError::EmptySession));
    assert_eq!(build_snapshot(&[], -1), Err(TimeTravelError::EmptySession));
    assert_eq!(final_state(&[]), Err(TimeTravelError::EmptySession));

    let zero_based = vec![
        empty_step(0, StepType::UserPrompt, None),
        model_step(
            1,
            3,
            vec![call_info(
                "c1",
                "write_to_file",
                json_obj(&[("TargetFile", "f:/repo/t1.txt"), ("CodeContent", "ok\n")]),
            )],
        ),
        ok_result(2, "c1", "write_to_file", "Created file."),
        empty_step(3, StepType::ModelTurn, Some("done")),
    ];

    assert_eq!(
        build_snapshot(&zero_based, -1),
        Err(TimeTravelError::OutOfRange {
            step_idx: -1,
            first_idx: 0,
            last_idx: 3,
        })
    );
    assert_eq!(
        build_snapshot(&zero_based, 4),
        Err(TimeTravelError::OutOfRange {
            step_idx: 4,
            first_idx: 0,
            last_idx: 3,
        })
    );

    let at_first = build_snapshot(&zero_based, 0).expect("first.idx must be Ok");
    assert_eq!(at_first.step_idx, 0);
    assert!(at_first.files.is_empty());

    let at_last = build_snapshot(&zero_based, 3).expect("last.idx must be Ok");
    assert_eq!(at_last.step_idx, 3);
    assert_eq!(
        at_last
            .files
            .get("f:/repo/t1.txt")
            .and_then(|f| f.content.as_deref()),
        Some("ok\n")
    );

    // SYNTHETIC-FIXTURE: sparse step indices [10, 11, 15] verify gap lookup rule (steps <= step_idx), specification: T1
    let gapped = vec![
        model_step(
            10,
            3,
            vec![call_info(
                "c10",
                "write_file",
                json_obj(&[("Path", "f:/repo/gap.txt"), ("Content", "v1\n")]),
            )],
        ),
        ok_result(11, "c10", "write_file", "Created."),
        empty_step(15, StepType::ModelTurn, Some("end")),
    ];
    assert_eq!(
        build_snapshot(&gapped, 9),
        Err(TimeTravelError::OutOfRange {
            step_idx: 9,
            first_idx: 10,
            last_idx: 15,
        })
    );
    assert_eq!(
        build_snapshot(&gapped, 16),
        Err(TimeTravelError::OutOfRange {
            step_idx: 16,
            first_idx: 10,
            last_idx: 15,
        })
    );
    let in_gap = build_snapshot(&gapped, 12).expect("step_idx inside gap must be Ok");
    assert_eq!(in_gap.step_idx, 12);
    assert_eq!(
        in_gap
            .files
            .get("f:/repo/gap.txt")
            .and_then(|f| f.content.as_deref()),
        Some("v1\n")
    );
}

#[test]
fn timetravel_t1b_unsorted_or_duplicate_idx_returns_invalid_session() {
    // SYNTHETIC-FIXTURE: real DBs always have ascending unique idx, so unsorted/duplicate idx requires synthetic input, specification: T1b
    let duplicated = vec![
        empty_step(0, StepType::UserPrompt, None),
        empty_step(1, StepType::ModelTurn, None),
        empty_step(1, StepType::ModelTurn, Some("dup")),
    ];
    assert_eq!(
        build_snapshot(&duplicated, 0),
        Err(TimeTravelError::InvalidSession {
            prev_idx: 1,
            step_idx: 1,
        })
    );
    assert_eq!(
        final_state(&duplicated),
        Err(TimeTravelError::InvalidSession {
            prev_idx: 1,
            step_idx: 1,
        })
    );

    let unsorted = vec![
        empty_step(0, StepType::UserPrompt, None),
        empty_step(3, StepType::ModelTurn, None),
        empty_step(2, StepType::ModelTurn, None),
    ];
    assert_eq!(
        build_snapshot(&unsorted, 2),
        Err(TimeTravelError::InvalidSession {
            prev_idx: 3,
            step_idx: 2,
        })
    );
    assert_eq!(
        final_state(&unsorted),
        Err(TimeTravelError::InvalidSession {
            prev_idx: 3,
            step_idx: 2,
        })
    );
}

#[test]
fn timetravel_t2_no_future_leak_and_result_step_timing() {
    // SYNTHETIC-FIXTURE: tests exact boundary between ModelTurn call, ToolResult application, and unlinked call, specification: T2
    let steps = vec![
        empty_step(0, StepType::UserPrompt, None),
        model_step(
            1,
            3,
            vec![call_info(
                "c1",
                "write_to_file",
                json_obj(&[
                    ("TargetFile", "f:/repo/x.ts"),
                    ("CodeContent", "val = 1;\n"),
                ]),
            )],
        ),
        ok_result(2, "c1", "write_to_file", "Created."),
        model_step(
            3,
            3,
            vec![
                call_info(
                    "c2",
                    "replace_file_content",
                    json_obj(&[
                        ("TargetFile", "f:/repo/x.ts"),
                        ("TargetContent", "val = 1;"),
                        ("ReplacementContent", "val = 2;"),
                    ]),
                ),
                call_info(
                    "c_unlinked",
                    "write_to_file",
                    json_obj(&[
                        ("TargetFile", "f:/repo/never.ts"),
                        ("CodeContent", "ghost = 1;\n"),
                    ]),
                ),
            ],
        ),
        empty_step(4, StepType::ModelTurn, None),
        ok_result(5, "c2", "replace_file_content", "Edited."),
    ];

    let s1 = build_snapshot(&steps, 1).expect("step 1");
    assert!(s1.files.is_empty());

    let s2 = build_snapshot(&steps, 2).expect("step 2");
    assert_eq!(s2.files.len(), 1);
    assert_eq!(
        s2.files["f:/repo/x.ts"].content.as_deref(),
        Some("val = 1;\n")
    );

    let s3 = build_snapshot(&steps, 3).expect("step 3");
    assert_eq!(
        s3.files["f:/repo/x.ts"].content.as_deref(),
        Some("val = 1;\n")
    );
    assert!(!s3.files.contains_key("f:/repo/never.ts"));

    let s5 = build_snapshot(&steps, 5).expect("step 5");
    assert_eq!(
        s5.files["f:/repo/x.ts"].content.as_deref(),
        Some("val = 2;\n")
    );
    assert!(!s5.files.contains_key("f:/repo/never.ts"));
}

#[test]
fn timetravel_t3_create_sets_exact_content_and_full_completeness() {
    // SYNTHETIC-FIXTURE: verifies both write_to_file and write_file with CRLF normalization and overwrite, specification: T3
    let steps = vec![
        model_step(
            0,
            3,
            vec![
                call_info(
                    "w1",
                    "write_to_file",
                    json_obj(&[
                        ("TargetFile", "f:/repo/one.ts"),
                        (
                            "CodeContent",
                            "export const A = 1;\r\nexport const B = 2;\r\n",
                        ),
                    ]),
                ),
                call_info(
                    "w2",
                    "write_file",
                    json_obj(&[
                        ("Path", "f:/repo/two.ts"),
                        ("Content", "export const Z = 99;\n"),
                    ]),
                ),
            ],
        ),
        ok_result(1, "w1", "write_to_file", "Created."),
        ok_result(2, "w2", "write_file", "Created."),
        model_step(
            3,
            3,
            vec![call_info(
                "w3",
                "write_file",
                json_obj(&[
                    ("Path", "f:/repo/one.ts"),
                    ("Content", "export const A = 42;\n"),
                ]),
            )],
        ),
        ok_result(4, "w3", "write_file", "Created."),
    ];

    let s1 = build_snapshot(&steps, 1).expect("step 1");
    let one_s1 = &s1.files["f:/repo/one.ts"];
    assert_eq!(one_s1.completeness, FileCompleteness::Full);
    assert_eq!(
        one_s1.content.as_deref(),
        Some("export const A = 1;\nexport const B = 2;\n")
    );
    assert!(one_s1.partial_patches.is_empty());
    assert!(one_s1.conflicts.is_empty());
    assert!(!one_s1.deleted);

    let s2 = build_snapshot(&steps, 2).expect("step 2");
    let two_s2 = &s2.files["f:/repo/two.ts"];
    assert_eq!(two_s2.completeness, FileCompleteness::Full);
    assert_eq!(two_s2.content.as_deref(), Some("export const Z = 99;\n"));

    let s4 = build_snapshot(&steps, 4).expect("step 4");
    assert_eq!(
        s4.files["f:/repo/one.ts"].completeness,
        FileCompleteness::Full
    );
    assert_eq!(
        s4.files["f:/repo/one.ts"].content.as_deref(),
        Some("export const A = 42;\n")
    );
}

#[test]
fn timetravel_t4_edit_without_prior_read_or_create_is_partial_without_content() {
    // SYNTHETIC-FIXTURE: tests both replace_file_content and edit_file on files never created or read, specification: T4
    let steps = vec![
        model_step(
            0,
            3,
            vec![
                call_info(
                    "e1",
                    "replace_file_content",
                    json_obj(&[
                        ("TargetFile", "f:/repo/existing.ts"),
                        ("TargetContent", "old_token_1"),
                        ("ReplacementContent", "new_token_1"),
                    ]),
                ),
                call_info(
                    "e2",
                    "edit_file",
                    json_obj(&[
                        ("Path", "f:/repo/other.ts"),
                        ("Target", "foo"),
                        ("Replacement", "bar"),
                    ]),
                ),
            ],
        ),
        ok_result(1, "e1", "replace_file_content", "Applied."),
        ok_result(2, "e2", "edit_file", "Applied."),
        model_step(
            3,
            3,
            vec![call_info(
                "e3",
                "edit_file",
                json_obj(&[
                    ("Path", "f:/repo/existing.ts"),
                    ("Target", "old_token_2"),
                    ("Replacement", "new_token_2"),
                ]),
            )],
        ),
        ok_result(4, "e3", "edit_file", "Applied."),
    ];

    let s1 = build_snapshot(&steps, 1).expect("step 1");
    let f1 = &s1.files["f:/repo/existing.ts"];
    assert_eq!(f1.completeness, FileCompleteness::Partial);
    assert_eq!(f1.content, None);
    assert!(!f1.deleted);
    assert!(f1.conflicts.is_empty());
    assert_eq!(
        f1.partial_patches,
        vec![FilePatch {
            step_idx: 1,
            call_id: "e1".to_string(),
            tool: "replace_file_content".to_string(),
            target: "old_token_1".to_string(),
            replacement: "new_token_1".to_string(),
        }]
    );

    let s4 = build_snapshot(&steps, 4).expect("step 4");
    assert_eq!(
        s4.files["f:/repo/other.ts"].completeness,
        FileCompleteness::Partial
    );
    assert_eq!(s4.files["f:/repo/other.ts"].content, None);
    assert_eq!(
        s4.files["f:/repo/existing.ts"].partial_patches,
        vec![
            FilePatch {
                step_idx: 1,
                call_id: "e1".to_string(),
                tool: "replace_file_content".to_string(),
                target: "old_token_1".to_string(),
                replacement: "new_token_1".to_string(),
            },
            FilePatch {
                step_idx: 4,
                call_id: "e3".to_string(),
                tool: "edit_file".to_string(),
                target: "old_token_2".to_string(),
                replacement: "new_token_2".to_string(),
            },
        ]
    );
}

#[test]
fn timetravel_t5_full_view_file_and_read_file_then_edit_restores_full_content() {
    // SYNTHETIC-FIXTURE: tests full view_file (with UTF-8 Total Bytes and bare empty line 2:) and read_file followed by edits, specification: T5
    let view_lines = ["// тест", "", "export const V = 1;", ""];
    let raw_joined = view_lines.join("\n");
    let view_text = format_view_file_text(&ViewSpec {
        file_uri_path: "f:/repo/viewed.ts",
        lines: &view_lines,
        total_lines: 4,
        from_line: 1,
        to_line: 4,
        total_bytes: raw_joined.len(),
        tail: VIEW_FULL_TAIL,
        trailing_nl: true,
    });
    let read_text =
        "Showing lines 1-2 of 2\n1: let a = 1;\n2: let b = 2;\n(no newline at end of file)";

    let steps = vec![
        model_step(
            0,
            3,
            vec![
                call_info(
                    "vf1",
                    "view_file",
                    json_obj(&[("AbsolutePath", "f:/repo/viewed.ts")]),
                ),
                call_info("rf1", "read_file", json_obj(&[("Path", "f:/repo/read.rs")])),
            ],
        ),
        view_result(
            1,
            "vf1",
            &view_text,
            Some(FileReadRange::new(1, 4, 4).expect("valid range")),
        ),
        ok_result(2, "rf1", "read_file", read_text),
        model_step(
            3,
            3,
            vec![
                call_info(
                    "ed1",
                    "replace_file_content",
                    json_obj(&[
                        ("TargetFile", "f:/repo/viewed.ts"),
                        ("TargetContent", "export const V = 1;"),
                        ("ReplacementContent", "export const V = 42;"),
                    ]),
                ),
                call_info(
                    "ed2",
                    "edit_file",
                    json_obj(&[
                        ("Path", "f:/repo/read.rs"),
                        ("Target", "let a = 1;"),
                        ("Replacement", "let a = 10;"),
                    ]),
                ),
            ],
        ),
        ok_result(4, "ed1", "replace_file_content", "Replaced."),
        ok_result(5, "ed2", "edit_file", "Replaced."),
    ];

    let s1 = build_snapshot(&steps, 1).expect("step 1");
    assert_eq!(
        s1.files["f:/repo/viewed.ts"].completeness,
        FileCompleteness::Full
    );
    assert_eq!(
        s1.files["f:/repo/viewed.ts"].content.as_deref(),
        Some("// тест\n\nexport const V = 1;\n")
    );

    let s5 = build_snapshot(&steps, 5).expect("step 5");
    let viewed = &s5.files["f:/repo/viewed.ts"];
    assert_eq!(viewed.completeness, FileCompleteness::Full);
    assert_eq!(
        viewed.content.as_deref(),
        Some("// тест\n\nexport const V = 42;\n")
    );
    assert!(viewed.partial_patches.is_empty());

    let read_f = &s5.files["f:/repo/read.rs"];
    assert_eq!(read_f.completeness, FileCompleteness::Full);
    assert_eq!(read_f.content.as_deref(), Some("let a = 10;\nlet b = 2;"));
    assert!(read_f.partial_patches.is_empty());
}

#[test]
fn timetravel_t6_conflict_on_missing_or_ambiguous_target_and_recovery() {
    // SYNTHETIC-FIXTURE: covers TargetNotFound, AmbiguousTarget, EmptyTarget, persistence across edits, and recovery by write/full read, specification: T6
    let recover_lines = ["dup", "dup", ""];
    let recover_view = format_view_file_text(&ViewSpec {
        file_uri_path: "f:/repo/ambig.ts",
        lines: &recover_lines,
        total_lines: 3,
        from_line: 1,
        to_line: 3,
        total_bytes: recover_lines.join("\n").len(),
        tail: VIEW_FULL_TAIL,
        trailing_nl: true,
    });

    let steps = vec![
        model_step(
            0,
            3,
            vec![
                call_info(
                    "c1",
                    "write_to_file",
                    json_obj(&[
                        ("TargetFile", "f:/repo/miss.ts"),
                        ("CodeContent", "alpha\nbeta\n"),
                    ]),
                ),
                call_info(
                    "c2",
                    "write_to_file",
                    json_obj(&[
                        ("TargetFile", "f:/repo/ambig.ts"),
                        ("CodeContent", "dup\ndup\n"),
                    ]),
                ),
                call_info(
                    "c3",
                    "write_to_file",
                    json_obj(&[
                        ("TargetFile", "f:/repo/empty_t.ts"),
                        ("CodeContent", "body\n"),
                    ]),
                ),
            ],
        ),
        ok_result(1, "c1", "write_to_file", "Created."),
        ok_result(2, "c2", "write_to_file", "Created."),
        ok_result(3, "c3", "write_to_file", "Created."),
        model_step(
            4,
            3,
            vec![
                call_info(
                    "e_miss",
                    "replace_file_content",
                    json_obj(&[
                        ("TargetFile", "f:/repo/miss.ts"),
                        ("TargetContent", "gamma_nonexistent"),
                        ("ReplacementContent", "NEW"),
                    ]),
                ),
                call_info(
                    "e_ambig",
                    "replace_file_content",
                    json_obj(&[
                        ("TargetFile", "f:/repo/ambig.ts"),
                        ("TargetContent", "dup"),
                        ("ReplacementContent", "SINGLE"),
                    ]),
                ),
                call_info(
                    "e_empty",
                    "replace_file_content",
                    json_obj(&[
                        ("TargetFile", "f:/repo/empty_t.ts"),
                        ("TargetContent", ""),
                        ("ReplacementContent", "X"),
                    ]),
                ),
            ],
        ),
        ok_result(5, "e_miss", "replace_file_content", "Ok"),
        ok_result(6, "e_ambig", "replace_file_content", "Ok"),
        ok_result(7, "e_empty", "replace_file_content", "Ok"),
        model_step(
            8,
            3,
            vec![call_info(
                "e_after_conflict",
                "edit_file",
                json_obj(&[
                    ("Path", "f:/repo/miss.ts"),
                    ("Target", "beta"),
                    ("Replacement", "BETA"),
                ]),
            )],
        ),
        ok_result(9, "e_after_conflict", "edit_file", "Ok"),
        model_step(
            10,
            3,
            vec![
                call_info(
                    "w_recover",
                    "write_to_file",
                    json_obj(&[
                        ("TargetFile", "f:/repo/miss.ts"),
                        ("CodeContent", "reset = 1;\n"),
                    ]),
                ),
                call_info(
                    "vf_recover",
                    "view_file",
                    json_obj(&[("AbsolutePath", "f:/repo/ambig.ts")]),
                ),
            ],
        ),
        ok_result(11, "w_recover", "write_to_file", "Created."),
        view_result(
            12,
            "vf_recover",
            &recover_view,
            Some(FileReadRange::new(1, 3, 3).expect("valid range")),
        ),
    ];

    let s7 = build_snapshot(&steps, 7).expect("step 7");
    let miss_s7 = &s7.files["f:/repo/miss.ts"];
    assert_eq!(miss_s7.completeness, FileCompleteness::Conflict);
    assert_eq!(miss_s7.content.as_deref(), Some("alpha\nbeta\n"));
    assert_eq!(
        miss_s7.conflicts,
        vec![FileConflict {
            step_idx: 5,
            call_id: "e_miss".to_string(),
            tool: "replace_file_content".to_string(),
            reason: ConflictReason::TargetNotFound,
            target: "gamma_nonexistent".to_string(),
            replacement: "NEW".to_string(),
        }]
    );

    let ambig_s7 = &s7.files["f:/repo/ambig.ts"];
    assert_eq!(ambig_s7.completeness, FileCompleteness::Conflict);
    assert_eq!(ambig_s7.content.as_deref(), Some("dup\ndup\n"));
    assert_eq!(
        ambig_s7.conflicts,
        vec![FileConflict {
            step_idx: 6,
            call_id: "e_ambig".to_string(),
            tool: "replace_file_content".to_string(),
            reason: ConflictReason::AmbiguousTarget,
            target: "dup".to_string(),
            replacement: "SINGLE".to_string(),
        }]
    );

    let empty_s7 = &s7.files["f:/repo/empty_t.ts"];
    assert_eq!(empty_s7.completeness, FileCompleteness::Conflict);
    assert_eq!(empty_s7.content.as_deref(), Some("body\n"));
    assert_eq!(
        empty_s7.conflicts,
        vec![FileConflict {
            step_idx: 7,
            call_id: "e_empty".to_string(),
            tool: "replace_file_content".to_string(),
            reason: ConflictReason::EmptyTarget,
            target: "".to_string(),
            replacement: "X".to_string(),
        }]
    );

    let s9 = build_snapshot(&steps, 9).expect("step 9");
    assert_eq!(
        s9.files["f:/repo/miss.ts"].completeness,
        FileCompleteness::Conflict
    );
    assert_eq!(
        s9.files["f:/repo/miss.ts"].content.as_deref(),
        Some("alpha\nbeta\n")
    );

    let s12 = build_snapshot(&steps, 12).expect("step 12");
    assert_eq!(
        s12.files["f:/repo/miss.ts"].completeness,
        FileCompleteness::Full
    );
    assert_eq!(
        s12.files["f:/repo/miss.ts"].content.as_deref(),
        Some("reset = 1;\n")
    );
    assert!(s12.files["f:/repo/miss.ts"].conflicts.is_empty());

    assert_eq!(
        s12.files["f:/repo/ambig.ts"].completeness,
        FileCompleteness::Full
    );
    assert_eq!(
        s12.files["f:/repo/ambig.ts"].content.as_deref(),
        Some("dup\ndup\n")
    );
    assert!(s12.files["f:/repo/ambig.ts"].conflicts.is_empty());
}

#[test]
fn timetravel_t7_status_6_or_7_never_changes_state() {
    // SYNTHETIC-FIXTURE: checks status 6/7 on both ToolResult and ModelTurn across create, conflict-like edit, gate, and delete, specification: T7
    let steps = vec![
        model_step(
            0,
            3,
            vec![call_info(
                "init",
                "write_file",
                json_obj(&[("Path", "f:/repo/s.ts"), ("Content", "stable\n")]),
            )],
        ),
        ok_result(1, "init", "write_file", "Created."),
        model_step(
            2,
            3,
            vec![
                call_info(
                    "bad_edit",
                    "edit_file",
                    json_obj(&[
                        ("Path", "f:/repo/s.ts"),
                        ("Target", "DOES_NOT_EXIST"),
                        ("Replacement", "broken"),
                    ]),
                ),
                call_info(
                    "cancelled_write",
                    "write_file",
                    json_obj(&[("Path", "f:/repo/c6.ts"), ("Content", "x\n")]),
                ),
                call_info(
                    "gate_err",
                    "run_command",
                    json_obj(&[("CommandLine", "node scripts/evidence.mjs -- \"cargo test\"")]),
                ),
                call_info(
                    "del_cancel",
                    "run_command",
                    json_obj(&[("CommandLine", "rm \"f:/repo/s.ts\"")]),
                ),
            ],
        ),
        status_result(3, 7, 7, "bad_edit", "edit_file", "Error."),
        status_result(4, 6, 6, "cancelled_write", "write_file", "Cancelled."),
        cmd_result(5, 7, "gate_err", "Failed step.", Some(1)),
        cmd_result(6, 6, "del_cancel", "Cancelled.", Some(0)),
        model_step(
            7,
            7,
            vec![call_info(
                "model_err",
                "write_file",
                json_obj(&[("Path", "f:/repo/m7.ts"), ("Content", "nope\n")]),
            )],
        ),
        ok_result(8, "model_err", "write_file", "Created."),
        model_step(
            9,
            6,
            vec![call_info(
                "model_cancel",
                "edit_file",
                json_obj(&[
                    ("Path", "f:/repo/s.ts"),
                    ("Target", "stable"),
                    ("Replacement", "changed"),
                ]),
            )],
        ),
        ok_result(10, "model_cancel", "edit_file", "Edited."),
    ];

    let fin = final_state(&steps).expect("final state");
    assert_eq!(fin.files.len(), 1);
    let s = &fin.files["f:/repo/s.ts"];
    assert_eq!(s.completeness, FileCompleteness::Full);
    assert_eq!(s.content.as_deref(), Some("stable\n"));
    assert!(s.conflicts.is_empty());
    assert!(!s.deleted);
    assert_eq!(fin.gates, GateSummary::default());
}

#[test]
fn timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state() {
    // SYNTHETIC-FIXTURE: tests sequential and same-turn chained edits ordered by ToolResult idx, specification: T8
    let steps = vec![
        model_step(
            0,
            3,
            vec![call_info(
                "c",
                "write_to_file",
                json_obj(&[
                    ("TargetFile", "f:/repo/chain.txt"),
                    ("CodeContent", "a\nb\nc\n"),
                ]),
            )],
        ),
        ok_result(1, "c", "write_to_file", "Created."),
        model_step(
            2,
            3,
            vec![call_info(
                "e1",
                "replace_file_content",
                json_obj(&[
                    ("TargetFile", "f:/repo/chain.txt"),
                    ("TargetContent", "b"),
                    ("ReplacementContent", "B1"),
                ]),
            )],
        ),
        ok_result(3, "e1", "replace_file_content", "Edited."),
        empty_step(4, StepType::ModelTurn, None),
        model_step(
            5,
            3,
            vec![
                call_info(
                    "e2",
                    "replace_file_content",
                    json_obj(&[
                        ("TargetFile", "f:/repo/chain.txt"),
                        ("TargetContent", "B1\nc"),
                        ("ReplacementContent", "B2\nC2"),
                    ]),
                ),
                call_info(
                    "e3",
                    "replace_file_content",
                    json_obj(&[
                        ("TargetFile", "f:/repo/chain.txt"),
                        ("TargetContent", "B2"),
                        ("ReplacementContent", "FINAL_B"),
                    ]),
                ),
            ],
        ),
        ok_result(6, "e2", "replace_file_content", "Edited."),
        ok_result(7, "e3", "replace_file_content", "Edited."),
    ];

    assert_eq!(
        build_snapshot(&steps, 1).expect("step 1").files["f:/repo/chain.txt"]
            .content
            .as_deref(),
        Some("a\nb\nc\n")
    );
    assert_eq!(
        build_snapshot(&steps, 3).expect("step 3").files["f:/repo/chain.txt"]
            .content
            .as_deref(),
        Some("a\nB1\nc\n")
    );
    assert_eq!(
        build_snapshot(&steps, 4).expect("step 4").files["f:/repo/chain.txt"]
            .content
            .as_deref(),
        Some("a\nB1\nc\n")
    );
    assert_eq!(
        build_snapshot(&steps, 6).expect("step 6").files["f:/repo/chain.txt"]
            .content
            .as_deref(),
        Some("a\nB2\nC2\n")
    );
    assert_eq!(
        build_snapshot(&steps, 7).expect("step 7").files["f:/repo/chain.txt"]
            .content
            .as_deref(),
        Some("a\nFINAL_B\nC2\n")
    );
}

#[test]
fn timetravel_t9_partial_view_file_and_read_file_yield_partial_on_edit() {
    // SYNTHETIC-FIXTURE: tests ranged view_file, truncated-tail view_file, and partial read_file followed by edit, specification: T9
    let partial_view = format_view_file_text(&ViewSpec {
        file_uri_path: "f:/repo/p1.ts",
        lines: &["line1", "line2"],
        total_lines: 5,
        from_line: 1,
        to_line: 2,
        total_bytes: 11,
        tail: VIEW_PARTIAL_TAIL,
        trailing_nl: true,
    });
    let no_nl_tail_view = format_view_file_text(&ViewSpec {
        file_uri_path: "f:/repo/p2.ts",
        lines: &["line1", "line2"],
        total_lines: 2,
        from_line: 1,
        to_line: 2,
        total_bytes: 11,
        tail: VIEW_FULL_TAIL,
        trailing_nl: false,
    });
    let partial_read = "Showing lines 1-2 of 4\n1: one\n2: two\n";

    let steps = vec![
        model_step(
            0,
            3,
            vec![
                call_info(
                    "v1",
                    "view_file",
                    json_obj(&[("AbsolutePath", "f:/repo/p1.ts")]),
                ),
                call_info(
                    "v2",
                    "view_file",
                    json_obj(&[("AbsolutePath", "f:/repo/p2.ts")]),
                ),
                call_info("r3", "read_file", json_obj(&[("Path", "f:/repo/p3.ts")])),
            ],
        ),
        view_result(
            1,
            "v1",
            &partial_view,
            Some(FileReadRange::new(1, 2, 5).expect("range")),
        ),
        view_result(
            2,
            "v2",
            &no_nl_tail_view,
            Some(FileReadRange::new(1, 2, 2).expect("range")),
        ),
        ok_result(3, "r3", "read_file", partial_read),
        model_step(
            4,
            3,
            vec![
                call_info(
                    "e1",
                    "replace_file_content",
                    json_obj(&[
                        ("TargetFile", "f:/repo/p1.ts"),
                        ("TargetContent", "line1"),
                        ("ReplacementContent", "LINE1"),
                    ]),
                ),
                call_info(
                    "e2",
                    "replace_file_content",
                    json_obj(&[
                        ("TargetFile", "f:/repo/p2.ts"),
                        ("TargetContent", "line2"),
                        ("ReplacementContent", "LINE2"),
                    ]),
                ),
                call_info(
                    "e3",
                    "edit_file",
                    json_obj(&[
                        ("Path", "f:/repo/p3.ts"),
                        ("Target", "one"),
                        ("Replacement", "ONE"),
                    ]),
                ),
            ],
        ),
        ok_result(5, "e1", "replace_file_content", "Ok"),
        ok_result(6, "e2", "replace_file_content", "Ok"),
        ok_result(7, "e3", "edit_file", "Ok"),
    ];

    let fin = final_state(&steps).expect("final state");
    for path in ["f:/repo/p1.ts", "f:/repo/p2.ts", "f:/repo/p3.ts"] {
        let f = &fin.files[path];
        assert_eq!(f.completeness, FileCompleteness::Partial);
        assert_eq!(f.content, None);
        assert_eq!(f.partial_patches.len(), 1);
    }
}

#[test]
fn timetravel_t10_gates_track_latest_evidence_run_without_future_leak() {
    // SYNTHETIC-FIXTURE: tests all 4 gate categories, evidence.mjs wrapper requirement, k vs k+1 isolation, and exit_code pass-through, specification: T10
    let steps = vec![
        model_step(
            0,
            3,
            vec![call_info(
                "bare",
                "run_command",
                json_obj(&[("CommandLine", "cargo test --manifest-path src-tauri/Cargo.toml")]),
            )],
        ),
        cmd_result(1, 3, "bare", "ok", Some(0)),
        model_step(
            2,
            3,
            vec![call_info(
                "tc1",
                "run_command",
                json_obj(&[(
                    "CommandLine",
                    "node scripts/evidence.mjs --label \"tc\" -- \"cargo check --tests\"",
                )]),
            )],
        ),
        cmd_result(3, 3, "tc1", "error", Some(1)),
        model_step(
            4,
            3,
            vec![
                call_info(
                    "b1",
                    "run_command",
                    json_obj(&[("CommandLine", "node scripts/evidence.mjs -- \"npm run build\"")]),
                ),
                call_info(
                    "u1",
                    "run_command",
                    json_obj(&[("CommandLine", "node scripts/evidence.mjs -- \"npm test\"")]),
                ),
                call_info(
                    "ct1",
                    "run_command",
                    json_obj(&[(
                        "CommandLine",
                        "node scripts/evidence.mjs -- \"cargo test --no-fail-fast\"",
                    )]),
                ),
            ],
        ),
        cmd_result(5, 3, "b1", "built", Some(0)),
        cmd_result(6, 3, "u1", "passed", Some(0)),
        cmd_result(7, 3, "ct1", "truncated", None),
        model_step(
            8,
            3,
            vec![
                call_info(
                    "tc2",
                    "run_command",
                    json_obj(&[(
                        "CommandLine",
                        "if ($LASTEXITCODE -eq 0) { node scripts/evidence.mjs --label \"tc2\" -- \"npx tsc --noEmit\" }",
                    )]),
                ),
                call_info(
                    "ct2",
                    "run_command",
                    json_obj(&[(
                        "CommandLine",
                        "node scripts/evidence.mjs -- \"cargo test --manifest-path src-tauri/Cargo.toml\"",
                    )]),
                ),
            ],
        ),
        cmd_result(9, 3, "tc2", "clean", Some(0)),
        cmd_result(10, 3, "ct2", "ok", Some(0)),
    ];

    let s2 = build_snapshot(&steps, 2).expect("step 2");
    assert_eq!(s2.gates, GateSummary::default());

    let s3 = build_snapshot(&steps, 3).expect("step 3");
    assert_eq!(
        s3.gates,
        GateSummary {
            typecheck: Some(GateRun {
                step_idx: 3,
                exit_code: Some(1),
            }),
            build: None,
            tests: None,
            cargo_test: None,
        }
    );

    let s6 = build_snapshot(&steps, 6).expect("step 6");
    assert_eq!(
        s6.gates.build,
        Some(GateRun {
            step_idx: 5,
            exit_code: Some(0),
        })
    );
    assert_eq!(
        s6.gates.tests,
        Some(GateRun {
            step_idx: 6,
            exit_code: Some(0),
        })
    );
    assert_eq!(s6.gates.cargo_test, None);

    let s7 = build_snapshot(&steps, 7).expect("step 7");
    assert_eq!(
        s7.gates.cargo_test,
        Some(GateRun {
            step_idx: 7,
            exit_code: None,
        })
    );

    let s10 = build_snapshot(&steps, 10).expect("step 10");
    assert_eq!(
        s10.gates.typecheck,
        Some(GateRun {
            step_idx: 9,
            exit_code: Some(0),
        })
    );
    assert_eq!(
        s10.gates.cargo_test,
        Some(GateRun {
            step_idx: 10,
            exit_code: Some(0),
        })
    );
}

#[test]
fn timetravel_t11_determinism_and_final_state_equality() {
    // SYNTHETIC-FIXTURE: tests repeatability and equality between build_snapshot(last_idx) and final_state, specification: T11
    let steps = vec![
        model_step(
            10,
            3,
            vec![
                call_info(
                    "c1",
                    "write_to_file",
                    json_obj(&[("TargetFile", "f:/repo/z.ts"), ("CodeContent", "z = 1\n")]),
                ),
                call_info(
                    "c2",
                    "write_to_file",
                    json_obj(&[("TargetFile", "f:/repo/a.ts"), ("CodeContent", "a = 1\n")]),
                ),
            ],
        ),
        ok_result(11, "c1", "write_to_file", "ok"),
        ok_result(12, "c2", "write_to_file", "ok"),
        model_step(
            13,
            3,
            vec![call_info(
                "g1",
                "run_command",
                json_obj(&[(
                    "CommandLine",
                    "node scripts/evidence.mjs -- \"cargo build --manifest-path src-tauri/Cargo.toml\"",
                )]),
            )],
        ),
        cmd_result(14, 3, "g1", "ok", Some(0)),
    ];

    let first_call = build_snapshot(&steps, 14).expect("first call");
    let second_call = build_snapshot(&steps, 14).expect("second call");
    let fin = final_state(&steps).expect("final_state");
    assert_eq!(first_call, second_call);
    assert_eq!(first_call, fin);
    assert_eq!(
        fin.gates.build,
        Some(GateRun {
            step_idx: 14,
            exit_code: Some(0),
        })
    );
}

#[test]
fn timetravel_t12_file_deletion_commands_and_non_destructive_ignores() {
    // SYNTHETIC-FIXTURE: tests rm, del, Remove-Item, git rm vs failed deletion, wildcards, and recursive deletes, specification: T12
    let steps = vec![
        model_step(
            0,
            3,
            vec![
                call_info(
                    "ca",
                    "write_file",
                    json_obj(&[("Path", "f:/repo/a.ts"), ("Content", "a\n")]),
                ),
                call_info(
                    "cb",
                    "write_file",
                    json_obj(&[("Path", "f:/repo/b.ts"), ("Content", "b\n")]),
                ),
                call_info(
                    "cc",
                    "write_file",
                    json_obj(&[("Path", "f:/repo/c.ts"), ("Content", "c\n")]),
                ),
                call_info(
                    "cd",
                    "write_file",
                    json_obj(&[("Path", "f:/repo/d.ts"), ("Content", "d\n")]),
                ),
                call_info(
                    "ck1",
                    "write_file",
                    json_obj(&[("Path", "f:/repo/keep1.ts"), ("Content", "k1\n")]),
                ),
                call_info(
                    "ck2",
                    "write_file",
                    json_obj(&[("Path", "f:/repo/dir/keep2.ts"), ("Content", "k2\n")]),
                ),
            ],
        ),
        ok_result(1, "ca", "write_file", "ok"),
        ok_result(2, "cb", "write_file", "ok"),
        ok_result(3, "cc", "write_file", "ok"),
        ok_result(4, "cd", "write_file", "ok"),
        ok_result(5, "ck1", "write_file", "ok"),
        ok_result(6, "ck2", "write_file", "ok"),
        model_step(
            7,
            3,
            vec![
                call_info(
                    "d_rm",
                    "run_command",
                    json_obj(&[("CommandLine", "rm \"f:/repo/a.ts\"")]),
                ),
                call_info(
                    "d_del",
                    "run_command",
                    json_obj(&[("CommandLine", "del f:\\repo\\b.ts")]),
                ),
                call_info(
                    "d_ps",
                    "run_command",
                    json_obj(&[(
                        "CommandLine",
                        "Remove-Item -Path \"f:/repo/c.ts\" -ErrorAction SilentlyContinue",
                    )]),
                ),
                call_info(
                    "d_git",
                    "run_command",
                    json_obj(&[("CommandLine", "git rm f:/repo/d.ts")]),
                ),
                call_info(
                    "d_fail",
                    "run_command",
                    json_obj(&[("CommandLine", "rm \"f:/repo/keep1.ts\"")]),
                ),
                call_info(
                    "d_glob",
                    "run_command",
                    json_obj(&[("CommandLine", "rm f:/repo/*.ts")]),
                ),
                call_info(
                    "d_rec",
                    "run_command",
                    json_obj(&[("CommandLine", "rm -rf f:/repo/dir")]),
                ),
            ],
        ),
        cmd_result(8, 3, "d_rm", "ok", Some(0)),
        cmd_result(9, 3, "d_del", "ok", Some(0)),
        cmd_result(10, 3, "d_ps", "ok", Some(0)),
        cmd_result(11, 3, "d_git", "ok", Some(0)),
        cmd_result(12, 3, "d_fail", "err", Some(1)),
        cmd_result(13, 3, "d_glob", "ok", Some(0)),
        cmd_result(14, 3, "d_rec", "ok", Some(0)),
    ];

    let before_del = build_snapshot(&steps, 6).expect("step 6");
    for p in [
        "f:/repo/a.ts",
        "f:/repo/b.ts",
        "f:/repo/c.ts",
        "f:/repo/d.ts",
        "f:/repo/keep1.ts",
        "f:/repo/dir/keep2.ts",
    ] {
        assert!(!before_del.files[p].deleted);
        assert!(before_del.files[p].content.is_some());
    }

    let at_rm = build_snapshot(&steps, 8).expect("step 8");
    assert!(at_rm.files["f:/repo/a.ts"].deleted);
    assert!(!at_rm.files["f:/repo/b.ts"].deleted);

    let fin = final_state(&steps).expect("final state");
    for p in [
        "f:/repo/a.ts",
        "f:/repo/b.ts",
        "f:/repo/c.ts",
        "f:/repo/d.ts",
    ] {
        assert!(fin.files[p].deleted, "{p} must be marked deleted");
    }
    assert!(!fin.files["f:/repo/keep1.ts"].deleted);
    assert!(!fin.files["f:/repo/dir/keep2.ts"].deleted);
}

#[test]
fn timetravel_t13_windows_path_normalization_merges_file_history() {
    // SYNTHETIC-FIXTURE: verifies drive case, file name case, slashes, file:///, and dot segments collapse to one key, specification: T13
    let view_lines = ["v1 = 2", ""];
    let view_text = format_view_file_text(&ViewSpec {
        file_uri_path: "F:/X/A.TS",
        lines: &view_lines,
        total_lines: 2,
        from_line: 1,
        to_line: 2,
        total_bytes: view_lines.join("\n").len(),
        tail: VIEW_FULL_TAIL,
        trailing_nl: true,
    });

    let steps = vec![
        model_step(
            0,
            3,
            vec![call_info(
                "c",
                "write_to_file",
                json_obj(&[("TargetFile", r"F:\x\a.ts"), ("CodeContent", "v1 = 1\n")]),
            )],
        ),
        ok_result(1, "c", "write_to_file", "ok"),
        model_step(
            2,
            3,
            vec![call_info(
                "e",
                "replace_file_content",
                json_obj(&[
                    ("TargetFile", "f:/x/a.ts"),
                    ("TargetContent", "v1 = 1"),
                    ("ReplacementContent", "v1 = 2"),
                ]),
            )],
        ),
        ok_result(3, "e", "replace_file_content", "ok"),
        model_step(
            4,
            3,
            vec![call_info(
                "v",
                "view_file",
                json_obj(&[("AbsolutePath", "file:///F:/X/./sub/../A.TS")]),
            )],
        ),
        view_result(
            5,
            "v",
            &view_text,
            Some(FileReadRange::new(1, 2, 2).expect("range")),
        ),
        model_step(
            6,
            3,
            vec![call_info(
                "d",
                "run_command",
                json_obj(&[("CommandLine", r#"Remove-Item -Path "F:\X\A.ts""#)]),
            )],
        ),
        cmd_result(7, 3, "d", "ok", Some(0)),
    ];

    let s5 = build_snapshot(&steps, 5).expect("step 5");
    assert_eq!(s5.files.len(), 1);
    let f5 = &s5.files["f:/x/a.ts"];
    assert_eq!(f5.path, "f:/x/a.ts");
    assert_eq!(f5.completeness, FileCompleteness::Full);
    assert_eq!(f5.content.as_deref(), Some("v1 = 2\n"));
    assert!(!f5.deleted);

    let s7 = build_snapshot(&steps, 7).expect("step 7");
    assert_eq!(s7.files.len(), 1);
    assert!(s7.files["f:/x/a.ts"].deleted);
}

#[test]
fn timetravel_t14_steps_without_tool_calls_keep_state_unchanged() {
    // SYNTHETIC-FIXTURE: tests UserPrompt, empty ModelTurn, IncomingMessage, and Unknown step_idx preservation, specification: T14
    let steps = vec![
        empty_step(0, StepType::UserPrompt, None),
        model_step(
            1,
            3,
            vec![call_info(
                "c1",
                "write_file",
                json_obj(&[("Path", "f:/repo/u.ts"), ("Content", "x = 7;\n")]),
            )],
        ),
        ok_result(2, "c1", "write_file", "ok"),
        empty_step(3, StepType::ModelTurn, Some("finished")),
        empty_step(4, StepType::IncomingMessage, None),
        empty_step(5, StepType::Unknown(23), None),
    ];

    let s2 = build_snapshot(&steps, 2).expect("step 2");
    for idx in [3, 4, 5] {
        let sk = build_snapshot(&steps, idx).expect("empty step idx must be valid");
        assert_eq!(sk.step_idx, idx);
        assert_eq!(sk.files, s2.files);
        assert_eq!(sk.gates, s2.gates);
    }
}

#[test]
fn timetravel_real_db_7363ff4a_replay_via_temp_copy() {
    let temp = TempFixtureCopy::copy_fixture("antigravity/7363ff4a-5f34-40b5-85c8-0b899c254816.db");
    let raw = read_session_db(&temp.db_path).expect("read copied fixture db from %TEMP%");
    let steps = decode_steps(&raw.steps).expect("decode real steps");
    assert_eq!(steps.len(), 103);

    // T1 on real 0-based session (0..=102)
    assert_eq!(
        build_snapshot(&steps, -1),
        Err(TimeTravelError::OutOfRange {
            step_idx: -1,
            first_idx: 0,
            last_idx: 102,
        })
    );
    assert_eq!(
        build_snapshot(&steps, 103),
        Err(TimeTravelError::OutOfRange {
            step_idx: 103,
            first_idx: 0,
            last_idx: 102,
        })
    );

    // T14 on step 0 (UserPrompt)
    let s0 = build_snapshot(&steps, 0).expect("step 0");
    assert!(s0.files.is_empty());
    assert_eq!(s0.gates, GateSummary::default());

    // T2 / T3 / T5 / T12 on real file f:/ai/antigravity/test_sandbox_capability.txt
    let sandbox_key = "f:/ai/antigravity/test_sandbox_capability.txt";
    let s12 = build_snapshot(&steps, 12).expect("step 12");
    assert!(!s12.files.contains_key(sandbox_key));

    let s14 = build_snapshot(&steps, 14).expect("step 14");
    assert_eq!(s14.files[sandbox_key].completeness, FileCompleteness::Full);
    assert_eq!(
        s14.files[sandbox_key].content.as_deref(),
        Some("# Capability Test Sandbox File\nInitial content for testing file operations.\nStatus: Created.\nTimestamp: 2026-10-18\n")
    );
    assert!(!s14.files[sandbox_key].deleted);

    let s19 = build_snapshot(&steps, 19).expect("step 19");
    let expected_modified = "# Capability Test Sandbox File\nInitial content for testing file operations.\nStatus: Modified via replace_file_content successfully!\nVerification-Token: CAPABILITY-CHECK-2026-PASS\nTimestamp: 2026-10-18\n";
    assert_eq!(s19.files[sandbox_key].completeness, FileCompleteness::Full);
    assert_eq!(
        s19.files[sandbox_key].content.as_deref(),
        Some(expected_modified)
    );

    let s26 = build_snapshot(&steps, 26).expect("step 26");
    assert_eq!(s26.files[sandbox_key].completeness, FileCompleteness::Full);
    assert_eq!(
        s26.files[sandbox_key].content.as_deref(),
        Some(expected_modified)
    );
    assert!(!s26.files[sandbox_key].deleted);

    let s28 = build_snapshot(&steps, 28).expect("step 28");
    assert!(s28.files[sandbox_key].deleted);

    // T5 / T7 on package.json (step 36 full read -> step 50 partial view -> step 60 status 7 write_to_file ignored)
    let pkg_key = "f:/ai/antigravity/package.json";
    let expected_pkg = "{\n  \"name\": \"sample\",\n  \"type\": \"module\",\n  \"scripts\": {\n    \"test\": \"node scripts/require_evidence.mjs && node --test tests/*.test.mjs\"\n  }\n}\n";
    let s36 = build_snapshot(&steps, 36).expect("step 36");
    assert_eq!(s36.files[pkg_key].completeness, FileCompleteness::Full);
    assert_eq!(s36.files[pkg_key].content.as_deref(), Some(expected_pkg));

    let s60 = build_snapshot(&steps, 60).expect("step 60");
    assert_eq!(s60.files[pkg_key].completeness, FileCompleteness::Full);
    assert_eq!(s60.files[pkg_key].content.as_deref(), Some(expected_pkg));

    // T10 on step 40 (`node scripts/evidence.mjs -- "npm test"`)
    let s39 = build_snapshot(&steps, 39).expect("step 39");
    assert_eq!(s39.gates.tests, None);
    let s40 = build_snapshot(&steps, 40).expect("step 40");
    assert_eq!(
        s40.gates.tests,
        Some(GateRun {
            step_idx: 40,
            exit_code: Some(0),
        })
    );

    // T14 on step 47 (ModelTurn with no tool_calls)
    let s46 = build_snapshot(&steps, 46).expect("step 46");
    let s47 = build_snapshot(&steps, 47).expect("step 47");
    assert_eq!(s47.files, s46.files);
    assert_eq!(s47.gates, s46.gates);

    // T6 + T7 + AllowMultiple on f:/ai/antigravity/temp_replace_test.txt
    // Step 61 creates "APPLE\nAPPLE\nBANANA\n"; step 76 is replace_file_content with AllowMultiple: true
    // and the tool result (status 3) shows BOTH APPLE lines replaced by ORANGE (real diff block);
    // step 77 has status 7 -> skipped before any conflict check; step 99 Remove-Item deletes it.
    let tmp_key = "f:/ai/antigravity/temp_replace_test.txt";
    let s61 = build_snapshot(&steps, 61).expect("step 61");
    assert_eq!(s61.files[tmp_key].completeness, FileCompleteness::Full);
    assert_eq!(
        s61.files[tmp_key].content.as_deref(),
        Some("APPLE\nAPPLE\nBANANA\n")
    );

    let s76 = build_snapshot(&steps, 76).expect("step 76");
    assert_eq!(s76.files[tmp_key].completeness, FileCompleteness::Full);
    assert_eq!(
        s76.files[tmp_key].content.as_deref(),
        Some("ORANGE\nORANGE\nBANANA\n")
    );
    assert!(s76.files[tmp_key].conflicts.is_empty());

    let s77 = build_snapshot(&steps, 77).expect("step 77");
    assert_eq!(s77.files[tmp_key].completeness, FileCompleteness::Full);
    assert_eq!(
        s77.files[tmp_key].content.as_deref(),
        Some("ORANGE\nORANGE\nBANANA\n")
    );
    assert!(s77.files[tmp_key].conflicts.is_empty());

    let s99 = build_snapshot(&steps, 99).expect("step 99");
    assert!(s99.files[tmp_key].deleted);

    // T11: snapshot at last_idx equals final_state
    let s102 = build_snapshot(&steps, 102).expect("step 102");
    let fin = final_state(&steps).expect("final_state on real db");
    assert_eq!(s102, fin);
}

#[test]
fn timetravel_t15_allow_multiple_true_replaces_all_occurrences_false_conflicts() {
    // SYNTHETIC-FIXTURE: mirrors real step 76 of 7363ff4a (AllowMultiple: true, tool succeeded, all occurrences replaced), specification: T15 (verifier addition)
    let steps = vec![
        model_step(
            0,
            3,
            vec![
                call_info(
                    "w",
                    "write_to_file",
                    json_obj(&[
                        ("TargetFile", "f:/repo/am.txt"),
                        ("CodeContent", "APPLE\nAPPLE\nBANANA\n"),
                    ]),
                ),
                call_info(
                    "w2",
                    "write_to_file",
                    json_obj(&[
                        ("TargetFile", "f:/repo/am2.txt"),
                        ("CodeContent", "APPLE\nAPPLE\nBANANA\n"),
                    ]),
                ),
            ],
        ),
        ok_result(1, "w", "write_to_file", "Created."),
        ok_result(2, "w2", "write_to_file", "Created."),
        model_step(
            3,
            3,
            vec![
                call_info(
                    "multi",
                    "replace_file_content",
                    with_bool(
                        json_obj(&[
                            ("TargetFile", "f:/repo/am.txt"),
                            ("TargetContent", "APPLE"),
                            ("ReplacementContent", "ORANGE"),
                        ]),
                        "AllowMultiple",
                        true,
                    ),
                ),
                call_info(
                    "single_false",
                    "replace_file_content",
                    with_bool(
                        json_obj(&[
                            ("TargetFile", "f:/repo/am2.txt"),
                            ("TargetContent", "APPLE"),
                            ("ReplacementContent", "ORANGE"),
                        ]),
                        "AllowMultiple",
                        false,
                    ),
                ),
            ],
        ),
        ok_result(4, "multi", "replace_file_content", "Replaced."),
        ok_result(5, "single_false", "replace_file_content", "Replaced."),
        model_step(
            6,
            3,
            vec![call_info(
                "multi_missing",
                "replace_file_content",
                with_bool(
                    json_obj(&[
                        ("TargetFile", "f:/repo/am.txt"),
                        ("TargetContent", "CHERRY"),
                        ("ReplacementContent", "X"),
                    ]),
                    "AllowMultiple",
                    true,
                ),
            )],
        ),
        ok_result(7, "multi_missing", "replace_file_content", "Replaced."),
    ];

    let s4 = build_snapshot(&steps, 4).expect("step 4");
    let am = &s4.files["f:/repo/am.txt"];
    assert_eq!(am.completeness, FileCompleteness::Full);
    assert_eq!(am.content.as_deref(), Some("ORANGE\nORANGE\nBANANA\n"));
    assert!(am.conflicts.is_empty());

    let s5 = build_snapshot(&steps, 5).expect("step 5");
    let am2 = &s5.files["f:/repo/am2.txt"];
    assert_eq!(am2.completeness, FileCompleteness::Conflict);
    assert_eq!(am2.content.as_deref(), Some("APPLE\nAPPLE\nBANANA\n"));
    assert_eq!(am2.conflicts.len(), 1);
    assert_eq!(am2.conflicts[0].reason, ConflictReason::AmbiguousTarget);

    let s7 = build_snapshot(&steps, 7).expect("step 7");
    let am_missing = &s7.files["f:/repo/am.txt"];
    assert_eq!(am_missing.completeness, FileCompleteness::Conflict);
    assert_eq!(
        am_missing.content.as_deref(),
        Some("ORANGE\nORANGE\nBANANA\n")
    );
    assert_eq!(am_missing.conflicts.len(), 1);
    assert_eq!(
        am_missing.conflicts[0].reason,
        ConflictReason::TargetNotFound
    );
}

#[test]
fn timetravel_t9b_view_file_with_wrong_total_bytes_is_not_full_read() {
    // SYNTHETIC-FIXTURE: only Total Bytes is wrong (11 real bytes, header says 12); everything else is a valid full read, specification: T9 (verifier addition)
    let wrong_bytes = format_view_file_text(&ViewSpec {
        file_uri_path: "f:/repo/wb.ts",
        lines: &["line1", "line2"],
        total_lines: 2,
        from_line: 1,
        to_line: 2,
        total_bytes: 12,
        tail: VIEW_FULL_TAIL,
        trailing_nl: true,
    });
    let right_bytes = format_view_file_text(&ViewSpec {
        file_uri_path: "f:/repo/rb.ts",
        lines: &["line1", "line2"],
        total_lines: 2,
        from_line: 1,
        to_line: 2,
        total_bytes: 11,
        tail: VIEW_FULL_TAIL,
        trailing_nl: true,
    });
    let steps = vec![
        model_step(
            0,
            3,
            vec![
                call_info(
                    "wb",
                    "view_file",
                    json_obj(&[("AbsolutePath", "f:/repo/wb.ts")]),
                ),
                call_info(
                    "rb",
                    "view_file",
                    json_obj(&[("AbsolutePath", "f:/repo/rb.ts")]),
                ),
            ],
        ),
        view_result(
            1,
            "wb",
            &wrong_bytes,
            Some(FileReadRange::new(1, 2, 2).expect("range")),
        ),
        view_result(
            2,
            "rb",
            &right_bytes,
            Some(FileReadRange::new(1, 2, 2).expect("range")),
        ),
        model_step(
            3,
            3,
            vec![
                call_info(
                    "e_wb",
                    "replace_file_content",
                    json_obj(&[
                        ("TargetFile", "f:/repo/wb.ts"),
                        ("TargetContent", "line1"),
                        ("ReplacementContent", "LINE1"),
                    ]),
                ),
                call_info(
                    "e_rb",
                    "replace_file_content",
                    json_obj(&[
                        ("TargetFile", "f:/repo/rb.ts"),
                        ("TargetContent", "line1"),
                        ("ReplacementContent", "LINE1"),
                    ]),
                ),
            ],
        ),
        ok_result(4, "e_wb", "replace_file_content", "Ok"),
        ok_result(5, "e_rb", "replace_file_content", "Ok"),
    ];

    let fin = final_state(&steps).expect("final state");
    let wb = &fin.files["f:/repo/wb.ts"];
    assert_eq!(wb.completeness, FileCompleteness::Partial);
    assert_eq!(wb.content, None);
    let rb = &fin.files["f:/repo/rb.ts"];
    assert_eq!(rb.completeness, FileCompleteness::Full);
    assert_eq!(rb.content.as_deref(), Some("LINE1\nline2"));
}

#[test]
fn timetravel_t9c_partial_view_after_full_knowledge_keeps_content() {
    // SYNTHETIC-FIXTURE: a ranged view_file is read-only and must neither drop nor replace already known full content, specification: T9 (verifier addition)
    let partial = format_view_file_text(&ViewSpec {
        file_uri_path: "f:/repo/keep.ts",
        lines: &["x"],
        total_lines: 2,
        from_line: 1,
        to_line: 1,
        total_bytes: 4,
        tail: VIEW_PARTIAL_TAIL,
        trailing_nl: true,
    });
    let steps = vec![
        model_step(
            0,
            3,
            vec![call_info(
                "w",
                "write_file",
                json_obj(&[("Path", "f:/repo/keep.ts"), ("Content", "x\ny\n")]),
            )],
        ),
        ok_result(1, "w", "write_file", "Created."),
        model_step(
            2,
            3,
            vec![call_info(
                "v",
                "view_file",
                json_obj(&[("AbsolutePath", "f:/repo/keep.ts")]),
            )],
        ),
        view_result(
            3,
            "v",
            &partial,
            Some(FileReadRange::new(1, 1, 2).expect("range")),
        ),
        model_step(
            4,
            3,
            vec![call_info(
                "e",
                "edit_file",
                json_obj(&[
                    ("Path", "f:/repo/keep.ts"),
                    ("Target", "y"),
                    ("Replacement", "Y"),
                ]),
            )],
        ),
        ok_result(5, "e", "edit_file", "Ok"),
    ];

    let s3 = build_snapshot(&steps, 3).expect("step 3");
    assert_eq!(
        s3.files["f:/repo/keep.ts"].completeness,
        FileCompleteness::Full
    );
    assert_eq!(
        s3.files["f:/repo/keep.ts"].content.as_deref(),
        Some("x\ny\n")
    );

    let s5 = build_snapshot(&steps, 5).expect("step 5");
    assert_eq!(
        s5.files["f:/repo/keep.ts"].completeness,
        FileCompleteness::Full
    );
    assert_eq!(
        s5.files["f:/repo/keep.ts"].content.as_deref(),
        Some("x\nY\n")
    );
    assert!(s5.files["f:/repo/keep.ts"].partial_patches.is_empty());
}

#[test]
fn timetravel_t7b_step_status_and_result_status_are_checked_independently() {
    // SYNTHETIC-FIXTURE: step.status and ToolResultInfo.status disagree; either being 6 or 7 must skip the operation, specification: T7 (verifier addition)
    let steps = vec![
        model_step(
            0,
            3,
            vec![
                call_info(
                    "a",
                    "write_file",
                    json_obj(&[("Path", "f:/repo/step7.ts"), ("Content", "a\n")]),
                ),
                call_info(
                    "b",
                    "write_file",
                    json_obj(&[("Path", "f:/repo/info6.ts"), ("Content", "b\n")]),
                ),
                call_info(
                    "c",
                    "write_file",
                    json_obj(&[("Path", "f:/repo/okfile.ts"), ("Content", "c\n")]),
                ),
            ],
        ),
        status_result(1, 7, 3, "a", "write_file", "Created."),
        status_result(2, 3, 6, "b", "write_file", "Created."),
        status_result(3, 3, 3, "c", "write_file", "Created."),
    ];

    let fin = final_state(&steps).expect("final state");
    assert_eq!(fin.files.len(), 1);
    assert_eq!(
        fin.files["f:/repo/okfile.ts"].content.as_deref(),
        Some("c\n")
    );
    assert!(!fin.files.contains_key("f:/repo/step7.ts"));
    assert!(!fin.files.contains_key("f:/repo/info6.ts"));
}

#[test]
fn timetravel_t12b_file_written_again_after_deletion_is_not_deleted() {
    // SYNTHETIC-FIXTURE: delete then recreate the same path; deleted flag must be cleared and content replaced, specification: T12 (verifier addition)
    let steps = vec![
        model_step(
            0,
            3,
            vec![call_info(
                "c1",
                "write_file",
                json_obj(&[("Path", "f:/repo/re.ts"), ("Content", "old\n")]),
            )],
        ),
        ok_result(1, "c1", "write_file", "ok"),
        model_step(
            2,
            3,
            vec![call_info(
                "d",
                "run_command",
                json_obj(&[("CommandLine", "rm \"f:/repo/re.ts\"")]),
            )],
        ),
        cmd_result(3, 3, "d", "ok", Some(0)),
        model_step(
            4,
            3,
            vec![call_info(
                "c2",
                "write_file",
                json_obj(&[("Path", "f:/repo/re.ts"), ("Content", "new\n")]),
            )],
        ),
        ok_result(5, "c2", "write_file", "ok"),
    ];

    assert!(build_snapshot(&steps, 3).expect("step 3").files["f:/repo/re.ts"].deleted);
    let s5 = build_snapshot(&steps, 5).expect("step 5");
    let f = &s5.files["f:/repo/re.ts"];
    assert!(!f.deleted);
    assert_eq!(f.completeness, FileCompleteness::Full);
    assert_eq!(f.content.as_deref(), Some("new\n"));
}

#[test]
fn timetravel_t4b_create_after_partial_resets_patches() {
    // SYNTHETIC-FIXTURE: Partial file later created/written in full must become Full with empty partial_patches, specification: T4 (verifier addition)
    let steps = vec![
        model_step(
            0,
            3,
            vec![call_info(
                "e",
                "edit_file",
                json_obj(&[
                    ("Path", "f:/repo/pp.ts"),
                    ("Target", "old"),
                    ("Replacement", "new"),
                ]),
            )],
        ),
        ok_result(1, "e", "edit_file", "ok"),
        model_step(
            2,
            3,
            vec![call_info(
                "w",
                "write_to_file",
                json_obj(&[("TargetFile", "f:/repo/pp.ts"), ("CodeContent", "fresh\n")]),
            )],
        ),
        ok_result(3, "w", "write_to_file", "ok"),
    ];

    let s1 = build_snapshot(&steps, 1).expect("step 1");
    assert_eq!(
        s1.files["f:/repo/pp.ts"].completeness,
        FileCompleteness::Partial
    );
    assert_eq!(s1.files["f:/repo/pp.ts"].partial_patches.len(), 1);

    let s3 = build_snapshot(&steps, 3).expect("step 3");
    let f = &s3.files["f:/repo/pp.ts"];
    assert_eq!(f.completeness, FileCompleteness::Full);
    assert_eq!(f.content.as_deref(), Some("fresh\n"));
    assert!(f.partial_patches.is_empty());
    assert!(f.conflicts.is_empty());
}
