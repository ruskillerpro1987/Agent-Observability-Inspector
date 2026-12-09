//! Тесты шага 9.72 (`docs/tasks/step_9.72_tz.md`): вкладка «Файлы» (`timetravel.rs`) применяет
//! `edit_file` со списком правок `Edits: [{Target, Replacement}, …]`.
//! Настоящие случаи — фикстура `tests/fixtures/edits972_real.json`.
//! SYNTHETIC-FIXTURE: синтетические последовательности `DecodedStep` для правила §1 ТЗ
//! (правки к исходному тексту, все вхождения, всё или ничего, порядок ошибок, Partial, плохие аргументы),
//! спецификация: docs/tasks/step_9.72_tz.md §1 и §5.

use std::collections::BTreeMap;
use std::fs;
use std::path::Path;

use antigravity_inspector_lib::analysis::timetravel::{
    build_snapshot, final_state, ConflictReason, FileCompleteness, FileSnapshot, SessionSnapshot,
};
use antigravity_inspector_lib::domain::{DecodedStep, StepType, ToolCallInfo, ToolResultInfo};
use serde::Deserialize;
use serde_json::{json, Map, Value};

const PATH: &str = "f:\\repo\\src\\Main.kt";

#[derive(Deserialize)]
struct RealFixture {
    cases: Vec<RealCase>,
}

#[derive(Deserialize)]
struct RealCase {
    name: String,
    steps: Vec<DecodedStep>,
    #[serde(default)]
    truth_steps: Option<Vec<DecodedStep>>,
    expected_files: BTreeMap<String, FileSnapshot>,
}

fn args(v: Value) -> Map<String, Value> {
    match v {
        Value::Object(m) => m,
        _ => panic!("args must be an object"),
    }
}

fn call(call_id: &str, tool_name: &str, a: Value) -> ToolCallInfo {
    ToolCallInfo {
        call_id: call_id.to_string(),
        tool_name: tool_name.to_string(),
        arguments: args(a),
    }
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

fn result_step_with(
    idx: i64,
    call_id: &str,
    tool_name: &str,
    step_status: i64,
    result_status: i64,
) -> DecodedStep {
    DecodedStep {
        idx,
        step_type: StepType::ToolResult,
        status: step_status,
        user_prompt: None,
        thoughts: None,
        final_response: None,
        tool_calls: Vec::new(),
        tool_result: Some(ToolResultInfo {
            call_id: call_id.to_string(),
            tool_name: tool_name.to_string(),
            status: result_status,
            text: "ok".to_string(),
            exit_code: None,
            file_range: None,
        }),
    }
}

fn result_step(idx: i64, call_id: &str, tool_name: &str) -> DecodedStep {
    result_step_with(idx, call_id, tool_name, 3, 3)
}

/// Шаги 1–2: write_file с `content` (файл становится Full).
fn written(content: &str) -> Vec<DecodedStep> {
    vec![
        model_step(
            1,
            vec![call(
                "w1",
                "write_file",
                json!({"Path": PATH, "Content": content}),
            )],
        ),
        result_step(2, "w1", "write_file"),
    ]
}

fn edits_value(pairs: &[(&str, &str)]) -> Value {
    Value::Array(
        pairs
            .iter()
            .map(|(t, r)| json!({"Target": t, "Replacement": r}))
            .collect(),
    )
}

/// Добавляет вызов edit_file со списком (шаг `idx`) и его результат (шаг `idx + 1`).
fn push_edits(steps: &mut Vec<DecodedStep>, idx: i64, call_id: &str, edits: Value) {
    steps.push(model_step(
        idx,
        vec![call(
            call_id,
            "edit_file",
            json!({"Path": PATH, "Edits": edits}),
        )],
    ));
    steps.push(result_step(idx + 1, call_id, "edit_file"));
}

fn after_edits(content: &str, pairs: &[(&str, &str)]) -> SessionSnapshot {
    let mut steps = written(content);
    push_edits(&mut steps, 3, "e1", edits_value(pairs));
    final_state(&steps).expect("final_state")
}

fn only_file(snap: &SessionSnapshot) -> &FileSnapshot {
    assert_eq!(
        snap.files.len(),
        1,
        "expected exactly one file, got {:?}",
        snap.files
    );
    snap.files.values().next().expect("one file")
}

fn assert_full(snap: &SessionSnapshot, expected: &str, label: &str) {
    let f = only_file(snap);
    assert_eq!(
        f.completeness,
        FileCompleteness::Full,
        "{label}: completeness"
    );
    assert_eq!(f.content.as_deref(), Some(expected), "{label}: content");
    assert!(
        f.conflicts.is_empty(),
        "{label}: conflicts {:?}",
        f.conflicts
    );
    assert!(
        f.partial_patches.is_empty(),
        "{label}: patches {:?}",
        f.partial_patches
    );
}

fn assert_conflict(
    snap: &SessionSnapshot,
    content: &str,
    reason: ConflictReason,
    target: &str,
    replacement: &str,
    label: &str,
) {
    let f = only_file(snap);
    assert_eq!(
        f.completeness,
        FileCompleteness::Conflict,
        "{label}: completeness"
    );
    assert_eq!(
        f.content.as_deref(),
        Some(content),
        "{label}: content unchanged"
    );
    assert_eq!(
        f.conflicts.len(),
        1,
        "{label}: one conflict per call, got {:?}",
        f.conflicts
    );
    let c = &f.conflicts[0];
    assert_eq!(c.reason, reason, "{label}: reason");
    assert_eq!(c.step_idx, 4, "{label}: step_idx = result step");
    assert_eq!(c.call_id, "e1", "{label}: call_id");
    assert_eq!(c.tool, "edit_file", "{label}: tool");
    assert_eq!(c.target, target, "{label}: target");
    assert_eq!(c.replacement, replacement, "{label}: replacement");
}

fn load_real_fixture() -> RealFixture {
    let path = Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("..")
        .join("tests")
        .join("fixtures")
        .join("edits972_real.json");
    let raw = fs::read_to_string(&path)
        .unwrap_or_else(|e| panic!("failed to read {}: {e}", path.display()));
    serde_json::from_str(&raw).expect("parse edits972_real.json")
}

// ---------- §1.1: правки к исходному тексту, все вхождения ----------

#[test]
fn s1_edits_match_original_text_not_sequential() {
    // по очереди вышло бы "gamma gamma"
    let snap = after_edits("alpha beta\n", &[("alpha", "beta"), ("beta", "gamma")]);
    assert_full(&snap, "beta gamma\n", "s1");
}

#[test]
fn s1_replacement_text_is_not_searched_again() {
    let snap = after_edits("one\n", &[("one", "one two"), ("two", "three")]);
    // "two" нет в исходном тексте → вызов не применён целиком
    assert_conflict(
        &snap,
        "one\n",
        ConflictReason::TargetNotFound,
        "two",
        "three",
        "s1b",
    );
}

#[test]
fn s2_target_replaces_all_occurrences() {
    let snap = after_edits("x1 + x1 + x1\n", &[("x1", "y")]);
    assert_full(&snap, "y + y + y\n", "s2");
    let snap = after_edits(
        "val a = f()\nval b = f()\nval c = g()\n",
        &[("f()", "h()"), ("g()", "k()")],
    );
    assert_full(&snap, "val a = h()\nval b = h()\nval c = k()\n", "s2b");
}

#[test]
fn s3_result_follows_file_order_not_list_order() {
    let snap = after_edits("A-B-C\n", &[("C", "3"), ("A", "1"), ("B", "2")]);
    assert_full(&snap, "1-2-3\n", "s3");
}

#[test]
fn s4_adjacent_targets_are_not_overlap() {
    let snap = after_edits("ab", &[("a", "1"), ("b", "2")]);
    assert_full(&snap, "12", "s4");
    let snap = after_edits("abab", &[("ab", "X"), ("ba", "Y")]);
    // "ba" (позиция 1) пересекается с "ab" (0..2) → конфликт, правка 2-я в списке
    assert_conflict(
        &snap,
        "abab",
        ConflictReason::AmbiguousTarget,
        "ba",
        "Y",
        "s4b",
    );
}

#[test]
fn s5_multibyte_text() {
    let snap = after_edits("äöüö — ß\n", &[("ö", "o"), ("ß", "ss")]);
    assert_full(&snap, "äoüo — ss\n", "s5");
}

#[test]
fn s6_replacement_may_be_empty_and_target_whole_file() {
    let snap = after_edits("keep\ndrop\n", &[("drop\n", "")]);
    assert_full(&snap, "keep\n", "s6");
    let snap = after_edits("all", &[("all", "new")]);
    assert_full(&snap, "new", "s6b");
}

// ---------- §1.2: всё или ничего, порядок ошибок ----------

#[test]
fn s7_target_not_found_keeps_content_and_records_that_edit() {
    let snap = after_edits("a b c\n", &[("a", "1"), ("zzz", "2"), ("c", "3")]);
    assert_conflict(
        &snap,
        "a b c\n",
        ConflictReason::TargetNotFound,
        "zzz",
        "2",
        "s7",
    );
}

#[test]
fn s8_empty_target_is_conflict() {
    let snap = after_edits("a b\n", &[("a", "1"), ("", "2")]);
    assert_conflict(&snap, "a b\n", ConflictReason::EmptyTarget, "", "2", "s8");
}

#[test]
fn s9_first_failing_edit_in_list_order_is_recorded() {
    let snap = after_edits("a b\n", &[("missing", "x"), ("", "y")]);
    assert_conflict(
        &snap,
        "a b\n",
        ConflictReason::TargetNotFound,
        "missing",
        "x",
        "s9a",
    );
    let snap = after_edits("a b\n", &[("", "y"), ("missing", "x")]);
    assert_conflict(&snap, "a b\n", ConflictReason::EmptyTarget, "", "y", "s9b");
    // ненайденная правка раньше пересечения → TargetNotFound
    let snap = after_edits(
        "hello world\n",
        &[("hello", "H"), ("ello", "E"), ("nope", "N")],
    );
    assert_conflict(
        &snap,
        "hello world\n",
        ConflictReason::TargetNotFound,
        "nope",
        "N",
        "s9c",
    );
}

#[test]
fn s10_overlapping_targets_record_later_list_edit() {
    let snap = after_edits("hello world\n", &[("lo wo", "X"), ("hello", "Y")]);
    assert_conflict(
        &snap,
        "hello world\n",
        ConflictReason::AmbiguousTarget,
        "hello",
        "Y",
        "s10a",
    );
    let snap = after_edits("hello world\n", &[("hello", "Y"), ("lo wo", "X")]);
    assert_conflict(
        &snap,
        "hello world\n",
        ConflictReason::AmbiguousTarget,
        "lo wo",
        "X",
        "s10b",
    );
    // одинаковые Target в двух правках
    let snap = after_edits("a\n", &[("a", "1"), ("a", "2")]);
    assert_conflict(
        &snap,
        "a\n",
        ConflictReason::AmbiguousTarget,
        "a",
        "2",
        "s10c",
    );
    // вложенный Target
    let snap = after_edits(
        "fun main() {}\n",
        &[("main", "start"), ("fun main()", "fun run()")],
    );
    assert_conflict(
        &snap,
        "fun main() {}\n",
        ConflictReason::AmbiguousTarget,
        "fun main()",
        "fun run()",
        "s10d",
    );
}

#[test]
fn s11_conflict_file_ignores_later_edits() {
    let mut steps = written("a b\n");
    push_edits(&mut steps, 3, "e1", edits_value(&[("zzz", "1")]));
    push_edits(&mut steps, 5, "e2", edits_value(&[("a", "2")]));
    let snap = final_state(&steps).expect("final_state");
    let f = only_file(&snap);
    assert_eq!(f.completeness, FileCompleteness::Conflict);
    assert_eq!(f.content.as_deref(), Some("a b\n"));
    assert_eq!(f.conflicts.len(), 1);
    assert_eq!(f.conflicts[0].call_id, "e1");
}

#[test]
fn s12_successive_calls_chain() {
    let mut steps = written("v = 1\n");
    push_edits(&mut steps, 3, "e1", edits_value(&[("1", "2")]));
    push_edits(
        &mut steps,
        5,
        "e2",
        edits_value(&[("v = 2", "v = 3"), ("\n", ";\n")]),
    );
    let snap = final_state(&steps).expect("final_state");
    assert_full(&snap, "v = 3;\n", "s12");
    // снимок между вызовами: только первый
    let mid = build_snapshot(&steps, 4).expect("build_snapshot");
    assert_full(&mid, "v = 2\n", "s12 mid");
    // результат первого вызова ещё не пришёл
    let before = build_snapshot(&steps, 3).expect("build_snapshot");
    assert_full(&before, "v = 1\n", "s12 before");
}

// ---------- §1.3: переводы строк ----------

#[test]
fn s13_crlf_in_target_and_replacement_normalized() {
    let snap = after_edits("a\nb\n", &[("a\r\nb", "c\r\nd")]);
    assert_full(&snap, "c\nd\n", "s13");
    // в конфликте Target и Replacement записаны как пришли
    let snap = after_edits("a\nb\n", &[("x\r\ny", "c\r\nd")]);
    assert_conflict(
        &snap,
        "a\nb\n",
        ConflictReason::TargetNotFound,
        "x\r\ny",
        "c\r\nd",
        "s13b",
    );
}

// ---------- §1.4: файл без содержимого → Partial ----------

#[test]
fn s14_unknown_file_gets_partial_patch_per_edit() {
    let mut steps = Vec::new();
    push_edits(
        &mut steps,
        1,
        "e1",
        edits_value(&[("t1\r\n", "r1"), ("", "r2")]),
    );
    push_edits(&mut steps, 3, "e2", edits_value(&[("t3", "r3")]));
    let snap = final_state(&steps).expect("final_state");
    let f = only_file(&snap);
    assert_eq!(f.completeness, FileCompleteness::Partial);
    assert_eq!(f.content, None);
    assert!(f.conflicts.is_empty());
    let got: Vec<(i64, &str, &str, &str, &str)> = f
        .partial_patches
        .iter()
        .map(|p| {
            (
                p.step_idx,
                p.call_id.as_str(),
                p.tool.as_str(),
                p.target.as_str(),
                p.replacement.as_str(),
            )
        })
        .collect();
    assert_eq!(
        got,
        vec![
            (2, "e1", "edit_file", "t1\r\n", "r1"),
            (2, "e1", "edit_file", "", "r2"),
            (4, "e2", "edit_file", "t3", "r3"),
        ]
    );
}

#[test]
fn s14_partial_then_single_edit_keeps_order() {
    let mut steps = Vec::new();
    push_edits(&mut steps, 1, "e1", edits_value(&[("a", "b")]));
    steps.push(model_step(
        3,
        vec![call(
            "s1",
            "edit_file",
            json!({"Path": PATH, "Target": "c", "Replacement": "d"}),
        )],
    ));
    steps.push(result_step(4, "s1", "edit_file"));
    let snap = final_state(&steps).expect("final_state");
    let f = only_file(&snap);
    let calls: Vec<&str> = f
        .partial_patches
        .iter()
        .map(|p| p.call_id.as_str())
        .collect();
    assert_eq!(calls, vec!["e1", "s1"]);
}

// ---------- §1.5: плохие аргументы — вызов пропускается целиком ----------

#[test]
fn s15_malformed_list_is_ignored_entirely() {
    let bad: Vec<(&str, Value)> = vec![
        (
            "null element",
            json!([{"Target": "a", "Replacement": "1"}, null]),
        ),
        (
            "string element",
            json!([{"Target": "a", "Replacement": "1"}, "b"]),
        ),
        (
            "array element",
            json!([{"Target": "a", "Replacement": "1"}, ["b", "2"]]),
        ),
        (
            "target number",
            json!([{"Target": "a", "Replacement": "1"}, {"Target": 5, "Replacement": "2"}]),
        ),
        (
            "no replacement",
            json!([{"Target": "a", "Replacement": "1"}, {"Target": "b"}]),
        ),
        (
            "replacement null",
            json!([{"Target": "a", "Replacement": "1"}, {"Target": "b", "Replacement": null}]),
        ),
        ("empty list", json!([])),
        (
            "object instead of list",
            json!({"Target": "a", "Replacement": "1"}),
        ),
        (
            "string instead of list",
            json!("[{\"Target\":\"a\",\"Replacement\":\"1\"}]"),
        ),
    ];
    for (label, edits) in bad {
        // известный файл: содержимое не меняется, конфликтов нет
        let mut steps = written("a b\n");
        push_edits(&mut steps, 3, "e1", edits.clone());
        let snap = final_state(&steps).expect("final_state");
        assert_full(&snap, "a b\n", label);
        // неизвестный файл: в «Файлах» не появляется
        let mut steps = Vec::new();
        push_edits(&mut steps, 1, "e1", edits);
        let snap = final_state(&steps).expect("final_state");
        assert!(snap.files.is_empty(), "{label}: {:?}", snap.files);
    }
}

#[test]
fn s15_bad_path_is_ignored() {
    for (label, path) in [("no path", Value::Null), ("path number", json!(7))] {
        let mut a = json!({"Edits": [{"Target": "a", "Replacement": "1"}]});
        if !path.is_null() {
            a["Path"] = path;
        }
        let steps = vec![
            model_step(1, vec![call("e1", "edit_file", a)]),
            result_step(2, "e1", "edit_file"),
        ];
        let snap = final_state(&steps).expect("final_state");
        assert!(snap.files.is_empty(), "{label}: {:?}", snap.files);
    }
}

#[test]
fn s16_string_target_wins_over_list() {
    let mut steps = written("a b\n");
    steps.push(model_step(
        3,
        vec![call(
            "e1",
            "edit_file",
            json!({"Path": PATH, "Target": "a", "Replacement": "1", "Edits": [{"Target": "b", "Replacement": "2"}]}),
        )],
    ));
    steps.push(result_step(4, "e1", "edit_file"));
    let snap = final_state(&steps).expect("final_state");
    assert_full(&snap, "1 b\n", "s16");
}

#[test]
fn s16_non_string_target_uses_list() {
    let mut steps = written("a b\n");
    steps.push(model_step(
        3,
        vec![call(
            "e1",
            "edit_file",
            json!({"Path": PATH, "Target": 1, "Edits": [{"Target": "b", "Replacement": "2"}]}),
        )],
    ));
    steps.push(result_step(4, "e1", "edit_file"));
    let snap = final_state(&steps).expect("final_state");
    assert_full(&snap, "a 2\n", "s16b");
}

#[test]
fn s17_failed_call_is_ignored() {
    for (label, step_status, result_status) in
        [("result 7", 3, 7), ("result 6", 3, 6), ("step 7", 7, 3)]
    {
        let mut steps = written("a b\n");
        steps.push(model_step(
            3,
            vec![call(
                "e1",
                "edit_file",
                json!({"Path": PATH, "Edits": edits_value(&[("a", "1")])}),
            )],
        ));
        steps.push(result_step_with(
            4,
            "e1",
            "edit_file",
            step_status,
            result_status,
        ));
        let snap = final_state(&steps).expect("final_state");
        assert_full(&snap, "a b\n", label);
    }
}

#[test]
fn s18_single_edit_file_behaviour_unchanged() {
    // одиночная правка с неоднозначным Target по-прежнему конфликт (AllowMultiple нет)
    let mut steps = written("x x\n");
    steps.push(model_step(
        3,
        vec![call(
            "e1",
            "edit_file",
            json!({"Path": PATH, "Target": "x", "Replacement": "y"}),
        )],
    ));
    steps.push(result_step(4, "e1", "edit_file"));
    let snap = final_state(&steps).expect("final_state");
    let f = only_file(&snap);
    assert_eq!(f.completeness, FileCompleteness::Conflict);
    assert_eq!(f.conflicts[0].reason, ConflictReason::AmbiguousTarget);
}

// ---------- настоящие сессии ----------

#[test]
fn r_real_cases_match_expected() {
    let fixture = load_real_fixture();
    let names: Vec<&str> = fixture.cases.iter().map(|c| c.name.as_str()).collect();
    assert_eq!(
        names,
        vec![
            "R1_read_after_edits",
            "R2_conflict_resolved",
            "R3_chain_read_after_edits",
            "R4_failed_call_ignored",
            "R5_one_target_two_places",
            "R6_partial_patches",
        ]
    );
    for case in &fixture.cases {
        let snap = final_state(&case.steps).expect("final_state");
        assert_eq!(snap.files, case.expected_files, "{}", case.name);
    }
}

#[test]
fn r_real_content_equals_agent_read() {
    let fixture = load_real_fixture();
    let mut checked = 0;
    for case in &fixture.cases {
        let Some(truth) = &case.truth_steps else {
            continue;
        };
        let snap = final_state(&case.steps).expect("final_state");
        let read = final_state(truth).expect("final_state truth");
        assert_eq!(snap.files.len(), 1, "{}", case.name);
        for (k, f) in &snap.files {
            assert_eq!(f.completeness, FileCompleteness::Full, "{}", case.name);
            let r = read
                .files
                .get(k)
                .unwrap_or_else(|| panic!("{}: no read of {k}", case.name));
            assert_eq!(r.completeness, FileCompleteness::Full, "{}", case.name);
            assert_eq!(
                f.content, r.content,
                "{}: content before read != read",
                case.name
            );
        }
        checked += 1;
    }
    assert_eq!(checked, 2);
}

#[test]
fn r_real_r2_line_count_matches_partial_read() {
    // частичное чтение агентом на шаге 24 сообщает «of 539» строк
    let fixture = load_real_fixture();
    let case = fixture
        .cases
        .iter()
        .find(|c| c.name == "R2_conflict_resolved")
        .expect("R2");
    let upto: Vec<DecodedStep> = case.steps.iter().filter(|s| s.idx < 24).cloned().collect();
    let snap = final_state(&upto).expect("final_state");
    let f = only_file(&snap);
    let content = f.content.as_deref().expect("content");
    assert_eq!(content.lines().count(), 539);
}

#[test]
fn r_real_r5_counts_four_replacements() {
    let fixture = load_real_fixture();
    let case = fixture
        .cases
        .iter()
        .find(|c| c.name == "R5_one_target_two_places")
        .expect("R5");
    let edits = case
        .steps
        .iter()
        .flat_map(|s| s.tool_calls.iter())
        .find_map(|c| c.arguments.get("Edits"))
        .and_then(Value::as_array)
        .expect("Edits");
    let before: Vec<DecodedStep> = case
        .steps
        .iter()
        .filter(|s| s.tool_calls.iter().all(|c| c.tool_name != "edit_file"))
        .filter(|s| {
            s.tool_result
                .as_ref()
                .is_none_or(|r| r.tool_name != "edit_file")
        })
        .cloned()
        .collect();
    let original = final_state(&before).expect("final_state");
    let text = only_file(&original).content.clone().expect("content");
    let counts: Vec<usize> = edits
        .iter()
        .map(|e| text.matches(e["Target"].as_str().expect("Target")).count())
        .collect();
    assert_eq!(counts, vec![1, 1, 2]);
    let after = final_state(&case.steps).expect("final_state");
    let new_text = only_file(&after).content.clone().expect("content");
    for e in edits {
        let t = e["Target"].as_str().expect("Target");
        let r = e["Replacement"].as_str().expect("Replacement");
        if !r.contains(t) {
            assert_eq!(new_text.matches(t).count(), 0, "target left in file: {t:?}");
        }
    }
}
