// Дополнительные тесты верификатора к шагу 4.1 (Time-Travel). Закрывают мутантов, выживших на
// реализации 4206fb1 (отчёт верификатора: out/mut_agent_4206fb1.json). Каждый тест падает
// хотя бы на одном из этих мутантов и проходит на корректной реализации.
use serde_json::{Map, Value};

use crate::analysis::timetravel::{build_snapshot, final_state, ConflictReason, FileCompleteness};
use crate::domain::{DecodedStep, FileReadRange, StepType, ToolCallInfo, ToolResultInfo};

const VIEW_EXPLAIN_LINE: &str = "The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.";
const VIEW_FULL_TAIL: &str =
    "The above content shows the entire, complete file contents of the requested file.";
const VIEW_PARTIAL_TAIL: &str =
    "The above content does NOT show the entire file contents. If you need to see more, call this tool again.";

fn args(pairs: &[(&str, &str)]) -> Map<String, Value> {
    let mut map = Map::new();
    for (k, v) in pairs {
        map.insert((*k).to_string(), Value::String((*v).to_string()));
    }
    map
}

fn call(call_id: &str, tool_name: &str, arguments: Map<String, Value>) -> ToolCallInfo {
    ToolCallInfo {
        call_id: call_id.to_string(),
        tool_name: tool_name.to_string(),
        arguments,
    }
}

fn model(idx: i64, calls: Vec<ToolCallInfo>) -> DecodedStep {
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

fn result(
    idx: i64,
    call_id: &str,
    tool_name: &str,
    text: &str,
    exit_code: Option<i32>,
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
            exit_code,
            file_range,
        }),
    }
}

fn ok(idx: i64, call_id: &str, tool_name: &str) -> DecodedStep {
    result(idx, call_id, tool_name, "ok", None, None)
}

fn write(call_id: &str, path: &str, content: &str) -> ToolCallInfo {
    call(
        call_id,
        "write_to_file",
        args(&[("TargetFile", path), ("CodeContent", content)]),
    )
}

fn replace(call_id: &str, path: &str, target: &str, replacement: &str) -> ToolCallInfo {
    call(
        call_id,
        "replace_file_content",
        args(&[
            ("TargetFile", path),
            ("TargetContent", target),
            ("ReplacementContent", replacement),
        ]),
    )
}

fn view_text(path: &str, lines: &[&str], total_bytes: usize, explain: &str, tail: &str) -> String {
    let body: Vec<String> = lines
        .iter()
        .enumerate()
        .map(|(i, l)| format!("{}: {l}", i + 1))
        .collect();
    format!(
        "File Path: `file:///{path}`\nTotal Lines: {n}\nTotal Bytes: {total_bytes}\nShowing lines 1 to {n}\n{explain}\n{}\n{tail}\n",
        body.join("\n"),
        n = lines.len()
    )
}

/// Чтение (view_file или read_file) и затем правка "a" -> "z": по состоянию файла после правки видно,
/// засчиталось ли чтение полным (Full и content заменён) или нет (Partial без content).
fn read_then_edit(
    path: &str,
    read_call: ToolCallInfo,
    read_result: DecodedStep,
) -> Vec<DecodedStep> {
    vec![
        model(0, vec![read_call]),
        read_result,
        model(2, vec![replace("e1", path, "a", "z")]),
        ok(3, "e1", "replace_file_content"),
    ]
}

#[test]
fn timetravel_x1_glob_and_recursive_deletes_touch_no_files() {
    // SYNTHETIC-FIXTURE: команды удаления с подстановками и рекурсией (spec п.6: игнорируются) рядом с
    // одной обычной удачной командой; проверяется ТОЧНЫЙ набор ключей, чтобы ложное удаление каталога
    // или маски не проходило незамеченным, specification: T12 (verifier extra, мутанты delete_glob,
    // delete_rm_r, delete_recurse, del_s)
    let cmds = [
        ("g1", "rm f:/repo/*.ts"),
        ("g2", "Remove-Item f:/repo/x?.ts"),
        ("r1", "rm -rf f:/repo/dir1"),
        ("r2", "rm -r f:/repo/dir2"),
        ("r3", "Remove-Item -Recurse f:/repo/dir3"),
        ("r4", "del /s f:\\repo\\dir4"),
        ("ok1", "rm f:/repo/gone.ts"),
    ];
    let mut steps = vec![
        model(
            0,
            vec![
                write("w1", "f:/repo/keep.ts", "k\n"),
                write("w2", "f:/repo/gone.ts", "g\n"),
            ],
        ),
        ok(1, "w1", "write_to_file"),
        ok(2, "w2", "write_to_file"),
        model(
            3,
            cmds.iter()
                .map(|(id, c)| call(id, "run_command", args(&[("CommandLine", c)])))
                .collect(),
        ),
    ];
    for (i, (id, _)) in cmds.iter().enumerate() {
        steps.push(result(4 + i as i64, id, "run_command", "ok", Some(0), None));
    }

    let fin = final_state(&steps).expect("final state");
    let keys: Vec<&str> = fin.files.keys().map(String::as_str).collect();
    assert_eq!(keys, vec!["f:/repo/gone.ts", "f:/repo/keep.ts"]);
    assert!(
        fin.files["f:/repo/gone.ts"].deleted,
        "plain rm must still delete"
    );
    assert!(!fin.files["f:/repo/keep.ts"].deleted);
}

#[test]
fn timetravel_x2_partial_read_file_in_real_format_is_not_full() {
    // Реальный формат частичного read_file (сессия d4f9d6bd: «Showing lines 1-300 of 426», ровно 300
    // строк, без завершающего \n): N строк из M < N... не полное чтение, даже если число строк совпадает с N.
    // SYNTHETIC-FIXTURE: формат взят из реальной сессии d4f9d6bd (шаги read_file), specification: T9
    // (verifier extra, мутант read_range)
    let path = "f:/repo/p.txt";
    let steps = read_then_edit(
        path,
        call("r1", "read_file", args(&[("Path", path)])),
        result(
            1,
            "r1",
            "read_file",
            "Showing lines 1-2 of 4\n1: a\n2: b",
            None,
            None,
        ),
    );
    let fin = final_state(&steps).expect("final state");
    assert_eq!(fin.files[path].completeness, FileCompleteness::Partial);
    assert_eq!(fin.files[path].content, None);
    assert_eq!(fin.files[path].partial_patches.len(), 1);

    // Контроль: тот же файл, прочитанный полностью, даёт Full и правку по содержимому.
    let full = read_then_edit(
        path,
        call("r1", "read_file", args(&[("Path", path)])),
        result(
            1,
            "r1",
            "read_file",
            "Showing lines 1-2 of 2\n1: a\n2: b",
            None,
            None,
        ),
    );
    let fin = final_state(&full).expect("final state");
    assert_eq!(fin.files[path].completeness, FileCompleteness::Full);
    assert_eq!(fin.files[path].content.as_deref(), Some("z\nb\n"));
}

#[test]
fn timetravel_x3_overlapping_second_occurrence_is_ambiguous() {
    // SYNTHETIC-FIXTURE: как в codeLayers.ts (indexOf(target, firstIdx + 1)): «aa» в «aaa» встречается
    // дважды с перекрытием -> AmbiguousTarget, content не меняется, specification: T6 (verifier extra,
    // мутант nonoverlap_ambig)
    let path = "f:/repo/o.txt";
    let steps = vec![
        model(0, vec![write("w1", path, "aaa\n")]),
        ok(1, "w1", "write_to_file"),
        model(2, vec![replace("e1", path, "aa", "b")]),
        ok(3, "e1", "replace_file_content"),
    ];
    let fin = final_state(&steps).expect("final state");
    let f = &fin.files[path];
    assert_eq!(f.completeness, FileCompleteness::Conflict);
    assert_eq!(f.content.as_deref(), Some("aaa\n"));
    assert_eq!(f.conflicts.len(), 1);
    assert_eq!(f.conflicts[0].reason, ConflictReason::AmbiguousTarget);
}

#[test]
fn timetravel_x4_results_out_of_call_order_apply_in_result_order() {
    // SYNTHETIC-FIXTURE: два вызова в одной пачке, результат второго пришёл раньше первого; операции
    // применяются в порядке шагов ToolResult, а не вызовов, specification: T2/T8 (verifier extra,
    // мутант no_sort)
    let path = "f:/repo/order.txt";
    let steps = vec![
        model(
            0,
            vec![write("c1", path, "one\n"), write("c2", path, "two\n")],
        ),
        ok(1, "c2", "write_to_file"),
        ok(2, "c1", "write_to_file"),
    ];
    let s1 = build_snapshot(&steps, 1).expect("step 1");
    assert_eq!(s1.files[path].content.as_deref(), Some("two\n"));
    let fin = final_state(&steps).expect("final state");
    assert_eq!(fin.files[path].content.as_deref(), Some("one\n"));
}

#[test]
fn timetravel_x5_file_uri_percent_encoding_is_decoded_in_path_key() {
    // SYNTHETIC-FIXTURE: путь file:/// с %20 (spec п.5: снятие file:/// и URL-декодирование, как pathKey),
    // запись по URI и правка по обычному пути попадают в один ключ, specification: T13 (verifier extra,
    // мутант percent)
    let steps = vec![
        model(0, vec![write("w1", "file:///F:/My%20Dir/a.txt", "a\n")]),
        ok(1, "w1", "write_to_file"),
        model(2, vec![replace("e1", "f:\\my dir\\A.txt", "a", "z")]),
        ok(3, "e1", "replace_file_content"),
    ];
    let fin = final_state(&steps).expect("final state");
    let keys: Vec<&str> = fin.files.keys().map(String::as_str).collect();
    assert_eq!(keys, vec!["f:/my dir/a.txt"]);
    assert_eq!(
        fin.files["f:/my dir/a.txt"].completeness,
        FileCompleteness::Full
    );
    assert_eq!(fin.files["f:/my dir/a.txt"].content.as_deref(), Some("z\n"));
}

#[test]
fn timetravel_x6_crlf_normalized_in_write_file_and_edit_target() {
    // SYNTHETIC-FIXTURE: \r\n в Content у write_file и в TargetContent правки нормализуются в \n
    // (spec п.3, как в codeLayers.ts), specification: T3/T5 (verifier extra, мутанты write_file_crlf,
    // edit_crlf)
    let path = "f:/repo/crlf.txt";
    let steps = vec![
        model(
            0,
            vec![call(
                "w1",
                "write_file",
                args(&[("Path", path), ("Content", "a\r\nb\r\nc\r\n")]),
            )],
        ),
        ok(1, "w1", "write_file"),
        model(2, vec![replace("e1", path, "a\r\nb", "x\r\ny")]),
        ok(3, "e1", "replace_file_content"),
    ];
    let s1 = build_snapshot(&steps, 1).expect("step 1");
    assert_eq!(s1.files[path].content.as_deref(), Some("a\nb\nc\n"));
    let fin = final_state(&steps).expect("final state");
    assert_eq!(fin.files[path].completeness, FileCompleteness::Full);
    assert_eq!(fin.files[path].content.as_deref(), Some("x\ny\nc\n"));
}

#[test]
fn timetravel_x7_edit_file_with_two_occurrences_is_ambiguous() {
    // SYNTHETIC-FIXTURE: у edit_file нет AllowMultiple; два вхождения Target -> AmbiguousTarget,
    // specification: T6/T15 (verifier extra, мутант edit_file_allow_true)
    let path = "f:/repo/e.txt";
    let steps = vec![
        model(0, vec![write("w1", path, "q q\n")]),
        ok(1, "w1", "write_to_file"),
        model(
            2,
            vec![call(
                "e1",
                "edit_file",
                args(&[("Path", path), ("Target", "q"), ("Replacement", "z")]),
            )],
        ),
        ok(3, "e1", "edit_file"),
    ];
    let fin = final_state(&steps).expect("final state");
    assert_eq!(fin.files[path].completeness, FileCompleteness::Conflict);
    assert_eq!(fin.files[path].content.as_deref(), Some("q q\n"));
    assert_eq!(
        fin.files[path].conflicts[0].reason,
        ConflictReason::AmbiguousTarget
    );
}

#[test]
fn timetravel_x8_view_file_with_wrong_tail_or_explain_line_is_not_full() {
    // SYNTHETIC-FIXTURE: заголовок полного чтения, но хвост «does NOT show the entire file» или чужая
    // строка-пояснение -> не полное чтение (spec п.3: строгая проверка пояснения и концовки),
    // specification: T9 (verifier extra, мутанты view_tail, view_explain)
    let path = "f:/repo/v.txt";
    let range = || Some(FileReadRange::new(1, 2, 2).expect("range"));
    let cases = [
        (
            "partial tail",
            view_text(path, &["a", "b"], 3, VIEW_EXPLAIN_LINE, VIEW_PARTIAL_TAIL),
        ),
        (
            "other explain",
            view_text(path, &["a", "b"], 3, "Lines are numbered.", VIEW_FULL_TAIL),
        ),
    ];
    for (name, text) in cases {
        let steps = read_then_edit(
            path,
            call("v1", "view_file", args(&[("AbsolutePath", path)])),
            result(1, "v1", "view_file", &text, None, range()),
        );
        let fin = final_state(&steps).expect("final state");
        assert_eq!(
            fin.files[path].completeness,
            FileCompleteness::Partial,
            "{name}"
        );
        assert_eq!(fin.files[path].content, None, "{name}");
    }

    // Контроль: правильный текст -> Full.
    let good = view_text(path, &["a", "b"], 3, VIEW_EXPLAIN_LINE, VIEW_FULL_TAIL);
    let steps = read_then_edit(
        path,
        call("v1", "view_file", args(&[("AbsolutePath", path)])),
        result(1, "v1", "view_file", &good, None, range()),
    );
    let fin = final_state(&steps).expect("final state");
    assert_eq!(fin.files[path].content.as_deref(), Some("z\nb"));
}

#[test]
fn timetravel_x9_full_read_limit_is_2_000_000_chars() {
    // SYNTHETIC-FIXTURE: граница 2_000_000 символов полного чтения (как MAX_ANALYZED_LENGTH в
    // codeLayers.ts: больше лимита -> не полное чтение; ровно лимит -> полное), specification: T5/T9
    // (verifier extra, мутанты max_chars_read, max_chars_view)
    // Полное чтение создаёт запись Full с содержимым; не полное чтение файла не создаёт записи вовсе.
    let path = "f:/repo/big.txt";
    let full_len = |steps: &[DecodedStep]| -> Option<usize> {
        let fin = final_state(steps).expect("final state");
        fin.files.get(path).and_then(|f| {
            assert_eq!(f.completeness, FileCompleteness::Full);
            f.content.as_ref().map(|c| c.chars().count())
        })
    };
    // read_file: содержимое = строка + "\n"; строка 1_999_999 -> 2_000_000 символов (Full),
    // строка 2_000_000 -> 2_000_001 символов (не полное чтение).
    for (len, expect) in [
        (1_999_999usize, Some(2_000_000usize)),
        (2_000_000usize, None),
    ] {
        let line = "a".repeat(len);
        let text = format!("Showing lines 1-1 of 1\n1: {line}");
        let steps = vec![
            model(0, vec![call("r1", "read_file", args(&[("Path", path)]))]),
            result(1, "r1", "read_file", &text, None, None),
        ];
        assert_eq!(full_len(&steps), expect, "read_file line len {len}");
    }
    // view_file: содержимое без завершающего \n; 2_000_000 -> Full, 2_000_001 -> не полное чтение.
    for (len, expect) in [
        (2_000_000usize, Some(2_000_000usize)),
        (2_000_001usize, None),
    ] {
        let line = "a".repeat(len);
        let text = view_text(
            path,
            &[line.as_str()],
            len,
            VIEW_EXPLAIN_LINE,
            VIEW_FULL_TAIL,
        );
        let range = Some(FileReadRange::new(1, 1, 1).expect("range"));
        let steps = vec![
            model(
                0,
                vec![call("v1", "view_file", args(&[("AbsolutePath", path)]))],
            ),
            result(1, "v1", "view_file", &text, None, range),
        ];
        assert_eq!(full_len(&steps), expect, "view_file len {len}");
    }
}

#[test]
fn timetravel_x10_repeated_call_id_pairs_nth_call_with_nth_result() {
    // SYNTHETIC-FIXTURE: один и тот же (call_id, tool_name) у двух вызовов; как в callPairing.ts
    // i-й вызов получает i-й результат, второй вызов не применяется раньше своего результата,
    // specification: T2 (verifier extra, мутант pair_reuse)
    let path = "f:/repo/dup.txt";
    let steps = vec![
        model(0, vec![write("dup", path, "first\n")]),
        ok(1, "dup", "write_to_file"),
        model(2, vec![write("dup", path, "second\n")]),
        ok(3, "dup", "write_to_file"),
    ];
    let s2 = build_snapshot(&steps, 2).expect("step 2");
    assert_eq!(s2.files[path].content.as_deref(), Some("first\n"));
    let fin = final_state(&steps).expect("final state");
    assert_eq!(fin.files[path].content.as_deref(), Some("second\n"));
}
