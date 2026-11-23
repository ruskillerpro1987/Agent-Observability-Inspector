//! Тесты шага 4.3 (§4 ТЗ `docs/tasks/step_4.3_tz.md`): отбрасывание пары строк времени
//! `Created At: …` / `Completed At: …` в начале ответа `read_file` в `timetravel.rs`.
//! Реальные случаи проверяются по фикстуре `tests/fixtures/read43_real.json`.
//! SYNTHETIC-FIXTURE: синтетические последовательности `DecodedStep` для граничных и негативных
//! вариантов разбора строк времени, спецификация: docs/tasks/step_4.3_tz.md §1 и §4 (пп. 1–9).

use std::collections::BTreeMap;
use std::fs;
use std::path::Path;

use antigravity_inspector_lib::analysis::timetravel::{
    build_snapshot, final_state, FileCompleteness, FileSnapshot,
};
use antigravity_inspector_lib::domain::{
    DecodedStep, FileReadRange, StepType, ToolCallInfo, ToolResultInfo,
};
use serde::Deserialize;
use serde_json::{Map, Value};

const TS_CREATED: &str = "Created At: 2026-11-20T18:31:54+01:00";
const TS_COMPLETED: &str = "Completed At: 2026-11-20T18:31:56+01:00";
const SAMPLE_BODY: &str = "Showing lines 1-2 of 2\n1: let alpha = 17;\n2: let beta = 26;";

const VIEW_EXPLAIN_LINE: &str = "The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.";
const VIEW_FULL_TAIL: &str =
    "The above content shows the entire, complete file contents of the requested file.";

#[derive(Deserialize)]
struct RealFixture {
    cases: Vec<RealCase>,
}

#[derive(Deserialize)]
struct RealCase {
    name: String,
    steps: Vec<DecodedStep>,
    expected_files: BTreeMap<String, FileSnapshot>,
}

fn str_args(pairs: &[(&str, &str)]) -> Map<String, Value> {
    let mut map = Map::new();
    for (k, v) in pairs {
        map.insert((*k).to_string(), Value::String((*v).to_string()));
    }
    map
}

fn model_step(idx: i64, calls: Vec<ToolCallInfo>) -> DecodedStep {
    DecodedStep {
        idx,
        step_type: StepType::ModelTurn,
        status: 3,
        user_prompt: None,
        thoughts: None,
        final_response: None,
        tool_calls: calls,
        tool_result: None,
    }
}

fn result_step(
    idx: i64,
    call_id: &str,
    tool_name: &str,
    text: &str,
    file_range: Option<FileReadRange>,
) -> DecodedStep {
    DecodedStep {
        idx,
        step_type: StepType::ToolResult,
        status: 3,
        user_prompt: None,
        thoughts: None,
        final_response: None,
        tool_calls: Vec::new(),
        tool_result: Some(ToolResultInfo {
            call_id: call_id.to_string(),
            tool_name: tool_name.to_string(),
            status: 3,
            text: text.to_string(),
            exit_code: None,
            file_range,
        }),
    }
}

fn call_info(call_id: &str, tool_name: &str, args: Map<String, Value>) -> ToolCallInfo {
    ToolCallInfo {
        call_id: call_id.to_string(),
        tool_name: tool_name.to_string(),
        arguments: args,
    }
}

fn read_steps(path: &str, text: &str) -> Vec<DecodedStep> {
    vec![
        model_step(
            1,
            vec![call_info("r1", "read_file", str_args(&[("Path", path)]))],
        ),
        result_step(2, "r1", "read_file", text, None),
    ]
}

fn view_steps(path: &str, text: &str, range: Option<FileReadRange>) -> Vec<DecodedStep> {
    vec![
        model_step(
            1,
            vec![call_info(
                "v1",
                "view_file",
                str_args(&[("AbsolutePath", path)]),
            )],
        ),
        result_step(2, "v1", "view_file", text, range),
    ]
}

fn numbered_read(lines: &[&str]) -> String {
    let body = lines
        .iter()
        .enumerate()
        .map(|(i, line)| format!("{}: {line}", i + 1))
        .collect::<Vec<_>>()
        .join("\n");
    format!("Showing lines 1-{0} of {0}\n{body}", lines.len())
}

fn with_ts(body: &str) -> String {
    format!("{TS_CREATED}\n{TS_COMPLETED}\n{body}")
}

fn format_view_full(uri_path: &str, lines: &[&str]) -> String {
    let body = lines
        .iter()
        .enumerate()
        .map(|(i, line)| format!("{}: {line}", i + 1))
        .collect::<Vec<_>>()
        .join("\n");
    let total_bytes = lines.join("\n").len();
    format!(
        "File Path: `file:///{uri_path}`\nTotal Lines: {n}\nTotal Bytes: {total_bytes}\nShowing lines 1 to {n}\n{VIEW_EXPLAIN_LINE}\n{body}\n{VIEW_FULL_TAIL}\n",
        n = lines.len()
    )
}

fn assert_rejected(text: &str, label: &str) {
    let snap = final_state(&read_steps("f:/repo/case.rs", text)).expect("final_state");
    assert!(
        snap.files.is_empty(),
        "{label}: expected empty files map, got {:?}",
        snap.files
    );
}

fn load_real_fixture() -> RealFixture {
    let path = Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("..")
        .join("tests")
        .join("fixtures")
        .join("read43_real.json");
    let raw = fs::read_to_string(&path)
        .unwrap_or_else(|e| panic!("failed to read {}: {e}", path.display()));
    serde_json::from_str(&raw).expect("parse read43_real.json")
}

fn find_case<'a>(fixture: &'a RealFixture, name: &str) -> &'a RealCase {
    fixture
        .cases
        .iter()
        .find(|c| c.name == name)
        .unwrap_or_else(|| panic!("missing fixture case {name}"))
}

#[test]
fn p1_timestamps_full_read_matches_plain_across_bodies() {
    let path = "f:/repo/sample.rs";
    let cases: [(&str, Vec<&str>, &str); 4] = [
        (
            "single line",
            vec!["export const factor = 43;"],
            "export const factor = 43;\n",
        ),
        (
            "multiline with empty line and cyrillic",
            vec![
                "fn calc(a: i32, b: i32) -> i32 {",
                "",
                "    // сумма 43",
                "    a + b",
                "}",
            ],
            "fn calc(a: i32, b: i32) -> i32 {\n\n    // сумма 43\n    a + b\n}\n",
        ),
        (
            "crlf lines normalized to lf",
            vec!["{\"key\": 101,\r", " \"flag\": true}\r"],
            "{\"key\": 101,\n \"flag\": true}\n",
        ),
        ("single empty line", vec![""], "\n"),
    ];

    for (label, lines, expected) in cases {
        let plain = numbered_read(&lines);
        let stamped = with_ts(&plain);
        let snap_plain = final_state(&read_steps(path, &plain)).expect("plain snapshot");
        let snap_stamped = final_state(&read_steps(path, &stamped)).expect("stamped snapshot");

        assert_eq!(snap_stamped.files, snap_plain.files, "{label}");
        let file = snap_stamped
            .files
            .get(path)
            .unwrap_or_else(|| panic!("{label}: file missing"));
        assert_eq!(file.completeness, FileCompleteness::Full, "{label}");
        assert_eq!(file.content.as_deref(), Some(expected), "{label}");
        assert!(file.partial_patches.is_empty(), "{label}");
        assert!(file.conflicts.is_empty(), "{label}");
        assert!(!file.deleted, "{label}");
    }

    // Проверка CRLF между строками (без \r на последней строке): \r\n полностью переходит в \n.
    let crlf_body = "Showing lines 1-3 of 3\n1: first\r\n2: \r\n3: third";
    let snap_plain = final_state(&read_steps(path, crlf_body)).expect("plain crlf");
    let snap_stamped = final_state(&read_steps(path, &with_ts(crlf_body))).expect("stamped crlf");
    assert_eq!(snap_stamped.files, snap_plain.files);
    assert_eq!(
        snap_stamped.files[path].content.as_deref(),
        Some("first\n\nthird\n")
    );
}

#[test]
fn p1b_length_limit_applies_after_stripping_timestamps() {
    let path = "f:/repo/limit.txt";
    let at_limit_line = "q".repeat(1_999_999);
    let at_limit = with_ts(&format!("Showing lines 1-1 of 1\n1: {at_limit_line}"));
    let snap_ok = final_state(&read_steps(path, &at_limit)).expect("at limit");
    let file = snap_ok
        .files
        .get(path)
        .expect("file at 2_000_000 chars with timestamps must parse");
    assert_eq!(file.completeness, FileCompleteness::Full);
    assert_eq!(
        file.content.as_ref().map(|c| c.chars().count()),
        Some(2_000_000)
    );

    let over_limit_line = "q".repeat(2_000_000);
    let over_limit = with_ts(&format!("Showing lines 1-1 of 1\n1: {over_limit_line}"));
    let snap_over = final_state(&read_steps(path, &over_limit)).expect("over limit");
    assert!(snap_over.files.is_empty());
}

#[test]
fn p2_timestamps_full_read_with_no_newline_marker() {
    let path = "f:/repo/no_nl.rs";
    let cases = [
        (
            "single line no newline",
            "Showing lines 1-1 of 1\n1: const CODE: u32 = 403;\n(no newline at end of file)",
            "const CODE: u32 = 403;",
        ),
        (
            "multiline with empty line no newline",
            "Showing lines 1-3 of 3\n1: alpha\n2: \n3: omega\n(no newline at end of file)",
            "alpha\n\nomega",
        ),
        (
            "crlf lines no newline",
            "Showing lines 1-2 of 2\n1: row_a\r\n2: row_b\n(no newline at end of file)",
            "row_a\nrow_b",
        ),
    ];

    for (label, plain, expected) in cases {
        let stamped = with_ts(plain);
        let snap_plain = final_state(&read_steps(path, plain)).expect("plain");
        let snap_stamped = final_state(&read_steps(path, &stamped)).expect("stamped");

        assert_eq!(snap_stamped.files, snap_plain.files, "{label}");
        let file = snap_stamped
            .files
            .get(path)
            .unwrap_or_else(|| panic!("{label}: file missing"));
        assert_eq!(file.completeness, FileCompleteness::Full, "{label}");
        assert_eq!(file.content.as_deref(), Some(expected), "{label}");
        assert!(
            file.content.as_deref().is_some_and(|c| !c.ends_with('\n')),
            "{label}"
        );
    }
}

#[test]
fn p3_only_created_at_is_not_stripped() {
    assert_rejected(&format!("{TS_CREATED}\n{SAMPLE_BODY}"), "only Created At");
}

#[test]
fn p3_only_completed_at_is_not_stripped() {
    assert_rejected(
        &format!("{TS_COMPLETED}\n{SAMPLE_BODY}"),
        "only Completed At",
    );
}

#[test]
fn p3_reversed_order_is_not_stripped() {
    assert_rejected(
        &format!("{TS_COMPLETED}\n{TS_CREATED}\n{SAMPLE_BODY}"),
        "reversed order",
    );
}

#[test]
fn p3_both_created_at_is_not_stripped() {
    assert_rejected(
        &format!("{TS_CREATED}\n{TS_CREATED}\n{SAMPLE_BODY}"),
        "both Created At",
    );
}

#[test]
fn p3_both_completed_at_is_not_stripped() {
    assert_rejected(
        &format!("{TS_COMPLETED}\n{TS_COMPLETED}\n{SAMPLE_BODY}"),
        "both Completed At",
    );
}

#[test]
fn p3_missing_space_after_colon_line1_only() {
    assert_rejected(
        &format!("Created At:2026-11-20T18:31:54+01:00\n{TS_COMPLETED}\n{SAMPLE_BODY}"),
        "line1 missing space with value",
    );
    assert_rejected(
        &format!("Created At:\n{TS_COMPLETED}\n{SAMPLE_BODY}"),
        "line1 missing space empty value",
    );
}

#[test]
fn p3_missing_space_after_colon_line2_only() {
    assert_rejected(
        &format!("{TS_CREATED}\nCompleted At:2026-11-20T18:31:56+01:00\n{SAMPLE_BODY}"),
        "line2 missing space with value",
    );
    assert_rejected(
        &format!("{TS_CREATED}\nCompleted At:\n{SAMPLE_BODY}"),
        "line2 missing space empty value",
    );
}

#[test]
fn p3_wrong_name_line1_only() {
    assert_rejected(
        &format!("Started At: 2026-11-20T18:31:54+01:00\n{TS_COMPLETED}\n{SAMPLE_BODY}"),
        "line1 Started At",
    );
}

#[test]
fn p3_wrong_name_line2_only() {
    assert_rejected(
        &format!("{TS_CREATED}\nFinished At: 2026-11-20T18:31:56+01:00\n{SAMPLE_BODY}"),
        "line2 Finished At",
    );
}

#[test]
fn p3_leading_space_line1_only() {
    assert_rejected(
        &format!(" {TS_CREATED}\n{TS_COMPLETED}\n{SAMPLE_BODY}"),
        "line1 leading space",
    );
    assert_rejected(
        &format!("\t{TS_CREATED}\n{TS_COMPLETED}\n{SAMPLE_BODY}"),
        "line1 leading tab",
    );
}

#[test]
fn p3_leading_space_line2_only() {
    assert_rejected(
        &format!("{TS_CREATED}\n {TS_COMPLETED}\n{SAMPLE_BODY}"),
        "line2 leading space",
    );
    assert_rejected(
        &format!("{TS_CREATED}\n\t{TS_COMPLETED}\n{SAMPLE_BODY}"),
        "line2 leading tab",
    );
}

#[test]
fn p3_wrong_case_line1_only() {
    assert_rejected(
        &format!("created at: 2026-11-20T18:31:54+01:00\n{TS_COMPLETED}\n{SAMPLE_BODY}"),
        "line1 lowercase",
    );
    assert_rejected(
        &format!("CREATED AT: 2026-11-20T18:31:54+01:00\n{TS_COMPLETED}\n{SAMPLE_BODY}"),
        "line1 uppercase",
    );
}

#[test]
fn p3_wrong_case_line2_only() {
    assert_rejected(
        &format!("{TS_CREATED}\ncompleted at: 2026-11-20T18:31:56+01:00\n{SAMPLE_BODY}"),
        "line2 lowercase",
    );
    assert_rejected(
        &format!("{TS_CREATED}\nCOMPLETED AT: 2026-11-20T18:31:56+01:00\n{SAMPLE_BODY}"),
        "line2 uppercase",
    );
}

#[test]
fn p3_blank_line_before_timestamps() {
    assert_rejected(
        &format!("\n{TS_CREATED}\n{TS_COMPLETED}\n{SAMPLE_BODY}"),
        "blank line before pair",
    );
}

#[test]
fn p3_blank_line_between_timestamps() {
    assert_rejected(
        &format!("{TS_CREATED}\n\n{TS_COMPLETED}\n{SAMPLE_BODY}"),
        "blank line between pair",
    );
}

#[test]
fn p3_two_pairs_in_a_row_are_not_stripped() {
    assert_rejected(
        &format!("{TS_CREATED}\n{TS_COMPLETED}\n{TS_CREATED}\n{TS_COMPLETED}\n{SAMPLE_BODY}"),
        "two timestamp pairs in a row",
    );
}

#[test]
fn p3_timestamps_after_header_are_not_stripped() {
    assert_rejected(
        &format!(
            "Showing lines 1-2 of 2\n{TS_CREATED}\n{TS_COMPLETED}\n1: let a = 1;\n2: let b = 2;"
        ),
        "timestamps directly after header",
    );
    assert_rejected(
        &format!("Showing lines 1-1 of 1\n1: let a = 1;\n{TS_CREATED}\n{TS_COMPLETED}"),
        "timestamps after numbered body",
    );
}

#[test]
fn p4_timestamp_values_empty_arbitrary_and_trailing_cr() {
    let path = "f:/repo/values.rs";
    let cases = [
        (
            "empty timestamp values",
            format!("Created At: \nCompleted At: \n{SAMPLE_BODY}"),
            "let alpha = 17;\nlet beta = 26;\n",
        ),
        (
            "arbitrary values",
            format!("Created At: custom #100\nCompleted At: готово (ok)\n{SAMPLE_BODY}"),
            "let alpha = 17;\nlet beta = 26;\n",
        ),
        (
            "trailing cr on both timestamp lines",
            format!("{TS_CREATED}\r\n{TS_COMPLETED}\r\n{SAMPLE_BODY}"),
            "let alpha = 17;\nlet beta = 26;\n",
        ),
        (
            "empty values with trailing cr",
            format!("Created At: \r\nCompleted At: \r\n{SAMPLE_BODY}"),
            "let alpha = 17;\nlet beta = 26;\n",
        ),
        (
            "mixed empty and cr value",
            format!("Created At: \nCompleted At: 99999\r\n{SAMPLE_BODY}"),
            "let alpha = 17;\nlet beta = 26;\n",
        ),
    ];

    for (label, text, expected) in cases {
        let snap = final_state(&read_steps(path, &text)).expect("final_state");
        let file = snap
            .files
            .get(path)
            .unwrap_or_else(|| panic!("{label}: file missing"));
        assert_eq!(file.completeness, FileCompleteness::Full, "{label}");
        assert_eq!(file.content.as_deref(), Some(expected), "{label}");
    }
}

#[test]
fn p5_short_timestamp_responses_return_no_content_without_panic() {
    let short_cases = [
        ("empty string", "".to_string()),
        ("only line1 no nl", TS_CREATED.to_string()),
        ("only line1 with nl", format!("{TS_CREATED}\n")),
        ("only line2 no nl", TS_COMPLETED.to_string()),
        (
            "both lines no trailing nl",
            format!("{TS_CREATED}\n{TS_COMPLETED}"),
        ),
        (
            "both lines with trailing nl only",
            format!("{TS_CREATED}\n{TS_COMPLETED}\n"),
        ),
        (
            "both lines plus no newline marker only",
            format!("{TS_CREATED}\n{TS_COMPLETED}\n(no newline at end of file)"),
        ),
        (
            "both lines plus header without body lines",
            format!("{TS_CREATED}\n{TS_COMPLETED}\nShowing lines 1-1 of 1"),
        ),
        (
            "empty prefixes only",
            "Created At: \nCompleted At: ".to_string(),
        ),
    ];

    for (label, text) in short_cases {
        assert_rejected(&text, label);
    }
}

#[test]
fn p6_timestamps_before_non_full_or_error_responses_give_no_content() {
    let cases = [
        (
            "partial lines 1-2 of 5",
            with_ts("Showing lines 1-2 of 5\n1: a\n2: b"),
        ),
        (
            "partial lines 2-3 of 3",
            with_ts("Showing lines 2-3 of 3\n2: b\n3: c"),
        ),
        (
            "Partial read bytes",
            with_ts(
                "Partial read (lines 1-50 of 50). Showing bytes 0-46080 of 50000 in this line range.\n1: data",
            ),
        ),
        (
            "Showing binary file",
            with_ts("Showing binary file (image/png, 4096 bytes)"),
        ),
        ("File is empty", with_ts("File is empty")),
        (
            "error text",
            with_ts("Error: file does not exist: f:/repo/missing.rs"),
        ),
        (
            "broken line numbering after timestamps",
            with_ts("Showing lines 1-2 of 2\n1: a\n3: b"),
        ),
    ];

    for (label, text) in cases {
        assert_rejected(&text, label);
    }
}

#[test]
fn p7a_content_lines_with_timestamp_prefixes_preserved_without_response_timestamps() {
    let path = "f:/repo/log_sample.txt";
    let body = "Showing lines 1-3 of 3\n1: Created At: 2026-01-02T03:04:05Z\n2: Completed At: 2026-01-02T03:04:06Z\n3: metric = 43";
    let expected =
        "Created At: 2026-01-02T03:04:05Z\nCompleted At: 2026-01-02T03:04:06Z\nmetric = 43\n";

    let snap = final_state(&read_steps(path, body)).expect("plain snapshot");
    let file = snap.files.get(path).expect("file must exist");
    assert_eq!(file.completeness, FileCompleteness::Full);
    assert_eq!(file.content.as_deref(), Some(expected));
}

#[test]
fn p7b_content_lines_with_timestamp_prefixes_preserved_with_response_timestamps() {
    let path = "f:/repo/log_sample.txt";
    let body = "Showing lines 1-3 of 3\n1: Created At: 2026-01-02T03:04:05Z\n2: Completed At: 2026-01-02T03:04:06Z\n3: metric = 43";
    let expected =
        "Created At: 2026-01-02T03:04:05Z\nCompleted At: 2026-01-02T03:04:06Z\nmetric = 43\n";

    let snap = final_state(&read_steps(path, &with_ts(body))).expect("stamped snapshot");
    let file = snap.files.get(path).expect("file must exist");
    assert_eq!(file.completeness, FileCompleteness::Full);
    assert_eq!(file.content.as_deref(), Some(expected));
}

#[test]
fn p8_view_file_plain_is_full_and_with_timestamps_is_rejected() {
    let path = "f:/repo/viewed.rs";
    let lines = ["pub fn add(a: i32, b: i32) -> i32 {", "    a + b", "}", ""];
    let full_view = format_view_full(path, &lines);
    let full_range = Some(FileReadRange::new(1, 4, 4).expect("valid range"));

    let snap_ok =
        final_state(&view_steps(path, &full_view, full_range.clone())).expect("valid view_file");
    let file = snap_ok.files.get(path).expect("valid view_file must parse");
    assert_eq!(file.completeness, FileCompleteness::Full);
    assert_eq!(
        file.content.as_deref(),
        Some("pub fn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n")
    );

    let stamped_view = with_ts(&full_view);
    let snap_with_range = final_state(&view_steps(path, &stamped_view, full_range))
        .expect("stamped view_file with range");
    assert!(
        snap_with_range.files.is_empty(),
        "view_file with timestamps must not be treated as full read"
    );

    let snap_no_range =
        final_state(&view_steps(path, &stamped_view, None)).expect("stamped view_file no range");
    assert!(snap_no_range.files.is_empty());
}

#[test]
fn p9_read_with_timestamps_then_edit_file_and_intermediate_snapshot() {
    let raw_path = r"F:\Repo\src\math.rs";
    let norm_key = "f:/repo/src/math.rs";
    let read_text = with_ts(
        "Showing lines 1-3 of 3\n1: pub fn mul(a: i32, b: i32) -> i32 {\n2:     a + b\n3: }",
    );
    let edit_text =
        with_ts(r"Made 1 replacement in F:\Repo\src\math.rs starting at line 2 (+1/-1 lines).");

    let steps = vec![
        model_step(
            1,
            vec![call_info(
                "call_read",
                "read_file",
                str_args(&[("Path", raw_path)]),
            )],
        ),
        result_step(2, "call_read", "read_file", &read_text, None),
        model_step(
            3,
            vec![call_info(
                "call_edit",
                "edit_file",
                str_args(&[
                    ("Path", raw_path),
                    ("Target", "    a + b"),
                    ("Replacement", "    a * b"),
                ]),
            )],
        ),
        result_step(4, "call_edit", "edit_file", &edit_text, None),
    ];

    let mid = build_snapshot(&steps, 2).expect("intermediate snapshot at read step");
    let mid_file = mid
        .files
        .get(norm_key)
        .expect("file must exist after stamped read_file");
    assert_eq!(mid_file.completeness, FileCompleteness::Full);
    assert_eq!(
        mid_file.content.as_deref(),
        Some("pub fn mul(a: i32, b: i32) -> i32 {\n    a + b\n}\n")
    );
    assert!(mid_file.partial_patches.is_empty());
    assert!(mid_file.conflicts.is_empty());
    assert!(!mid_file.deleted);

    let fin = final_state(&steps).expect("final snapshot after edit_file");
    assert_eq!(fin, build_snapshot(&steps, 4).expect("snapshot at step 4"));
    let fin_file = fin
        .files
        .get(norm_key)
        .expect("file must exist after edit_file");
    assert_eq!(fin_file.completeness, FileCompleteness::Full);
    assert_eq!(
        fin_file.content.as_deref(),
        Some("pub fn mul(a: i32, b: i32) -> i32 {\n    a * b\n}\n")
    );
    assert!(fin_file.partial_patches.is_empty());
    assert!(fin_file.conflicts.is_empty());
    assert!(!fin_file.deleted);
}

#[test]
fn p10_fixture_contains_all_six_cases() {
    let fixture = load_real_fixture();
    let names: Vec<&str> = fixture.cases.iter().map(|c| c.name.as_str()).collect();
    assert_eq!(
        names,
        vec![
            "R1_full_then_edit",
            "R2_full_no_newline",
            "R3_partial_bytes",
            "R4_range",
            "R5_full_small",
            "R6_old_format",
        ]
    );
}

#[test]
fn p10_fixture_r1_full_then_edit() {
    let fixture = load_real_fixture();
    let case = find_case(&fixture, "R1_full_then_edit");
    let snap = final_state(&case.steps).expect("R1 final_state");
    assert_eq!(snap.files, case.expected_files);
    let file = snap
        .files
        .get("f:/ai/aoi_bench/live924/s1/src/calc.mjs")
        .expect("R1 file must exist");
    assert_eq!(file.completeness, FileCompleteness::Full);
    assert!(file.partial_patches.is_empty());
    assert!(file.conflicts.is_empty());
}

#[test]
fn p10_fixture_r2_full_no_newline() {
    let fixture = load_real_fixture();
    let case = find_case(&fixture, "R2_full_no_newline");
    let snap = final_state(&case.steps).expect("R2 final_state");
    assert_eq!(snap.files, case.expected_files);
    let file = snap
        .files
        .get("f:/ai/verification/src-tauri/capabilities/default.json")
        .expect("R2 file must exist");
    assert_eq!(file.completeness, FileCompleteness::Full);
    assert!(file.content.as_deref().is_some_and(|c| !c.contains("\r\n")));
    assert!(file.content.as_deref().is_some_and(|c| !c.ends_with('\n')));
}

#[test]
fn p10_fixture_r3_partial_bytes() {
    let fixture = load_real_fixture();
    let case = find_case(&fixture, "R3_partial_bytes");
    let snap = final_state(&case.steps).expect("R3 final_state");
    assert_eq!(snap.files, case.expected_files);
    assert!(snap.files.is_empty());
}

#[test]
fn p10_fixture_r4_range() {
    let fixture = load_real_fixture();
    let case = find_case(&fixture, "R4_range");
    let snap = final_state(&case.steps).expect("R4 final_state");
    assert_eq!(snap.files, case.expected_files);
    assert!(snap.files.is_empty());
}

#[test]
fn p10_fixture_r5_full_small() {
    let fixture = load_real_fixture();
    let case = find_case(&fixture, "R5_full_small");
    let snap = final_state(&case.steps).expect("R5 final_state");
    assert_eq!(snap.files, case.expected_files);
    let file = snap
        .files
        .get("f:/ai/aoi_live95/s2_notes.md")
        .expect("R5 file must exist");
    assert_eq!(file.completeness, FileCompleteness::Full);
}

#[test]
fn p10_fixture_r6_old_format() {
    let fixture = load_real_fixture();
    let case = find_case(&fixture, "R6_old_format");
    let snap = final_state(&case.steps).expect("R6 final_state");
    assert_eq!(snap.files, case.expected_files);
    let file = snap
        .files
        .get("f:/ai/antigravity/src-tauri/src/engine/mod.rs")
        .expect("R6 file must exist");
    assert_eq!(file.completeness, FileCompleteness::Full);
}
