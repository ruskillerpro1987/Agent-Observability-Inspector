use std::collections::BTreeMap;
use std::path::{Path, PathBuf};

use antigravity_inspector_lib::domain::RawStepRow;
use antigravity_inspector_lib::engine::db_reader::read_session_db;
use antigravity_inspector_lib::engine::proto_wire::WireError;
use antigravity_inspector_lib::engine::step_decoder::{
    decode_tool_calls, DecodedToolCall, StepDecoderError,
};
use serde_json::{json, Value};

type CallView<'a> = (&'a str, i64, String, Option<i64>, Option<i64>);
type WantView<'a> = (&'a str, i64, &'a str, Option<i64>, Option<i64>);
type SummaryView<'a> = (&'a str, i64, usize, Option<i64>, Option<i64>);

// Эталоны этого файла получены НЕЗАВИСИМО от Rust-кода:
// - tests/fixtures/step_decoder_golden.json сгенерирован Python-скриптом (свой разбор protobuf wire
//   + json.loads) прямо из 6 реальных баз;
// - таблицы путей/диапазонов в тестах 2 и 3 сверены с тем же Python-разбором;
// - синтетические кадры собраны вручную по спецификации protobuf (см. хелперы enc_*).

fn tests_dir() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .expect("parent")
        .join("tests")
}

fn fixture(name: &str) -> PathBuf {
    tests_dir().join("fixtures/antigravity").join(name)
}

const ROOT: &str = "7363ff4a-5f34-40b5-85c8-0b899c254816.db";

fn decode_fixture(name: &str) -> Vec<DecodedToolCall> {
    let data = read_session_db(&fixture(name)).expect("read fixture");
    decode_tool_calls(&data.steps).unwrap_or_else(|e| panic!("{name}: {e}"))
}

// ---------- синтетические кадры ----------

fn enc_varint(mut v: u64) -> Vec<u8> {
    let mut out = Vec::new();
    loop {
        let b = (v & 0x7F) as u8;
        v >>= 7;
        if v == 0 {
            out.push(b);
            return out;
        }
        out.push(b | 0x80);
    }
}

fn enc_len(number: u32, bytes: &[u8]) -> Vec<u8> {
    let mut out = enc_varint((u64::from(number) << 3) | 2);
    out.extend(enc_varint(bytes.len() as u64));
    out.extend_from_slice(bytes);
    out
}

fn enc_var(number: u32, v: u64) -> Vec<u8> {
    let mut out = enc_varint(u64::from(number) << 3);
    out.extend(enc_varint(v));
    out
}

fn cat(parts: &[Vec<u8>]) -> Vec<u8> {
    parts.iter().flatten().copied().collect()
}

// Сообщение вызова: .1 id, .2 имя, .3 JSON-аргументы, (необязательно) .7 непрозрачный блок
fn call_msg(id: &str, name: &str, args: &str, opaque: Option<&[u8]>) -> Vec<u8> {
    let mut parts = vec![
        enc_len(1, id.as_bytes()),
        enc_len(2, name.as_bytes()),
        enc_len(3, args.as_bytes()),
    ];
    if let Some(o) = opaque {
        parts.push(enc_len(7, o));
    }
    cat(&parts)
}

fn step(idx: i64, step_type: i64, status: i64, payload: Option<Vec<u8>>) -> RawStepRow {
    RawStepRow {
        idx,
        step_type,
        status,
        has_subtrajectory: false,
        metadata: None,
        error_details: None,
        permissions: None,
        task_details: None,
        render_info: None,
        step_payload: payload,
        step_format: 0,
    }
}

// шаг модели: payload.20 содержит повторяющееся поле .7 (вызовы)
fn model_step(idx: i64, calls: &[Vec<u8>]) -> RawStepRow {
    let inner: Vec<Vec<u8>> = calls.iter().map(|c| enc_len(7, c)).collect();
    let payload = cat(&[enc_var(1, 15), enc_var(4, 3), enc_len(20, &cat(&inner))]);
    step(idx, 15, 3, Some(payload))
}

// шаг результата: payload.5 (метаданные) содержит .4 с копией сообщения вызова
fn result_step(idx: i64, status: i64, call: &[u8]) -> RawStepRow {
    let meta = cat(&[enc_len(4, call), enc_var(3, 2)]);
    let payload = cat(&[
        enc_var(1, 132),
        enc_var(4, status as u64),
        enc_len(5, &meta),
    ]);
    step(idx, 132, status, Some(payload))
}

fn args_map(v: Value) -> serde_json::Map<String, Value> {
    match v {
        Value::Object(m) => m,
        other => panic!("not an object: {other}"),
    }
}

// ---------- реальные данные ----------

// 1
#[test]
fn step_decoder_matches_golden_for_every_real_fixture() {
    let golden: Vec<Value> = serde_json::from_str(
        &std::fs::read_to_string(tests_dir().join("fixtures/step_decoder_golden.json"))
            .expect("golden"),
    )
    .expect("golden json");
    assert_eq!(golden.len(), 82);
    let expected_counts: BTreeMap<&str, usize> = BTreeMap::from([
        ("1641be95-b9a3-48c2-8b8f-2b57efce3ab5.db", 2),
        ("4e1543fd-4ce5-4034-8430-ae487152a9f7.db", 1),
        (ROOT, 69),
        ("809fe23d-dde9-4f82-b1d0-bb1fd5a48bff.db", 2),
        ("a82eeb88-6993-4ddc-b480-60184910fb1b.db", 6),
        ("f9c94f6c-6520-4766-a10f-9340f645b258.db", 2),
    ]);
    for (name, count) in expected_counts {
        let want: Vec<&Value> = golden.iter().filter(|g| g["fixture"] == name).collect();
        let got = decode_fixture(name);
        assert_eq!(got.len(), count, "{name}: number of calls");
        assert_eq!(want.len(), count, "{name}: golden count");
        for (g, d) in want.iter().zip(got.iter()) {
            assert_eq!(g["call_id"], d.call.call_id.as_str(), "{name}");
            assert_eq!(
                g["tool_name"],
                d.call.tool_name.as_str(),
                "{name} {}",
                d.call.call_id
            );
            assert_eq!(
                g["call_step_idx"], d.call_step_idx,
                "{name} {}",
                d.call.call_id
            );
            assert_eq!(
                g["call_index_in_step"], d.call_index_in_step,
                "{name} {}",
                d.call.call_id
            );
            assert_eq!(
                g["result_step_idx"],
                json!(d.result_step_idx),
                "{name} {}",
                d.call.call_id
            );
            assert_eq!(
                g["result_status"],
                json!(d.result_status),
                "{name} {}",
                d.call.call_id
            );
            assert_eq!(
                g["arguments"],
                Value::Object(d.call.arguments.clone()),
                "{name} {}",
                d.call.call_id
            );
        }
    }
}

// 2: DoD - точные пути и диапазоны строк файловых вызовов корневой сессии
#[test]
fn step_decoder_root_file_calls_have_exact_paths_and_ranges() {
    let calls = decode_fixture(ROOT);
    let arg_str = |c: &DecodedToolCall, k: &str| {
        c.call
            .arguments
            .get(k)
            .and_then(Value::as_str)
            .map(str::to_string)
    };
    let arg_int = |c: &DecodedToolCall, k: &str| c.call.arguments.get(k).and_then(Value::as_i64);

    let views: Vec<CallView<'_>> = calls
        .iter()
        .filter(|c| c.call.tool_name == "view_file")
        .map(|c| {
            (
                c.call.call_id.as_str(),
                c.call_step_idx,
                arg_str(c, "AbsolutePath").unwrap(),
                arg_int(c, "StartLine"),
                arg_int(c, "EndLine"),
            )
        })
        .collect();
    let want_views: Vec<WantView<'_>> = vec![
        (
            "call_1565415",
            1,
            r"f:\AI\Antigravity\PROJECT_RULES.md",
            None,
            None,
        ),
        (
            "call_1565421",
            1,
            r"C:\Users\Admin\.gemini\config\skills\orchestration\SKILL.md",
            None,
            None,
        ),
        (
            "call_3518868",
            4,
            r"f:\AI\Antigravity\.agents\skills\task-analysis\SKILL.md",
            None,
            None,
        ),
        (
            "call_3340878",
            6,
            r"C:\Users\Admin\.gemini\antigravity\mcp\context7\resolve-library-id.json",
            None,
            None,
        ),
        (
            "call_3091590",
            8,
            r"C:\Users\Admin\.gemini\antigravity\mcp\codegraph\codegraph_explore.json",
            None,
            None,
        ),
        (
            "call_3392668",
            10,
            r"C:\Users\Admin\.gemini\antigravity\mcp\grep_app\grep_query.json",
            None,
            None,
        ),
        (
            "call_3369726",
            25,
            r"f:\AI\Antigravity\test_sandbox_capability.txt",
            None,
            None,
        ),
        (
            "call_1611930",
            35,
            r"f:\AI\Antigravity\package.json",
            None,
            None,
        ),
        (
            "call_3184980",
            49,
            r"f:\AI\Antigravity\package.json",
            Some(1),
            Some(4),
        ),
        (
            "call_3185033",
            49,
            r"f:\AI\Antigravity\non_existent_file_test_99999.xyz",
            None,
            None,
        ),
        (
            "call_1887442",
            84,
            r"C:\Users\Admin\.gemini\antigravity\mcp\context7\query-docs.json",
            None,
            None,
        ),
        (
            "call_3895951",
            86,
            r"f:\AI\Antigravity\temp_test_image.png",
            None,
            None,
        ),
    ];
    assert_eq!(views.len(), want_views.len());
    for (got, want) in views.iter().zip(want_views.iter()) {
        assert_eq!((got.0, got.1, got.2.as_str(), got.3, got.4), *want);
    }

    let replaces: Vec<(String, i64, i64, bool)> = calls
        .iter()
        .filter(|c| c.call.tool_name == "replace_file_content")
        .map(|c| {
            (
                arg_str(c, "TargetFile").unwrap(),
                arg_int(c, "StartLine").unwrap(),
                arg_int(c, "EndLine").unwrap(),
                c.call
                    .arguments
                    .get("AllowMultiple")
                    .and_then(Value::as_bool)
                    .unwrap(),
            )
        })
        .collect();
    let brain = r"C:\Users\Admin\.gemini\antigravity\brain\7363ff4a-5f34-40b5-85c8-0b899c254816\testing_plan.md";
    let want_replaces = vec![
        (
            r"f:\AI\Antigravity\test_sandbox_capability.txt".to_string(),
            3,
            4,
            false,
        ),
        (brain.to_string(), 22, 37, false),
        (brain.to_string(), 34, 37, false),
        (
            r"f:\AI\Antigravity\temp_replace_test.txt".to_string(),
            1,
            4,
            true,
        ),
        (
            r"f:\AI\Antigravity\temp_replace_test.txt".to_string(),
            1,
            4,
            false,
        ),
    ];
    assert_eq!(replaces, want_replaces);

    let writes: Vec<(String, bool)> = calls
        .iter()
        .filter(|c| c.call.tool_name == "write_to_file")
        .map(|c| {
            (
                arg_str(c, "TargetFile").unwrap(),
                c.call
                    .arguments
                    .get("Overwrite")
                    .and_then(Value::as_bool)
                    .unwrap(),
            )
        })
        .collect();
    assert_eq!(
        writes,
        vec![
            (brain.to_string(), true),
            (
                r"f:\AI\Antigravity\test_sandbox_capability.txt".to_string(),
                true
            ),
            (r"f:\AI\Antigravity\package.json".to_string(), false),
            (r"f:\AI\Antigravity\temp_replace_test.txt".to_string(), true),
        ]
    );

    let commands: Vec<String> = calls
        .iter()
        .filter(|c| c.call.tool_name == "run_command")
        .map(|c| arg_str(c, "CommandLine").unwrap())
        .collect();
    assert_eq!(commands.len(), 14);
    assert_eq!(commands[0], "Get-ChildItem -Name");
    assert_eq!(commands[8], "git status");
    assert_eq!(commands[9], "ping -n 20 127.0.0.1");
    assert_eq!(commands[13], "git status");
}

// 3: несколько вызовов в одном шаге; результаты идут отдельными шагами N+1+k
#[test]
fn step_decoder_multi_call_steps_pair_results_by_call_id() {
    let calls = decode_fixture(ROOT);
    let of_step = |n: i64| -> Vec<&DecodedToolCall> {
        calls.iter().filter(|c| c.call_step_idx == n).collect()
    };

    let s18 = of_step(18);
    assert_eq!(s18.len(), 6);
    assert_eq!(
        s18.iter()
            .map(|c| (c.call_index_in_step, c.result_step_idx, c.result_status))
            .collect::<Vec<_>>(),
        vec![
            (0, Some(19), Some(3)),
            (1, Some(20), Some(3)),
            (2, Some(21), Some(3)),
            (3, Some(22), Some(3)),
            (4, Some(23), Some(3)),
            (5, Some(24), Some(3))
        ]
    );
    assert_eq!(
        s18.iter()
            .map(|c| c.call.tool_name.as_str())
            .collect::<Vec<_>>(),
        vec![
            "replace_file_content",
            "run_command",
            "run_command",
            "run_command",
            "run_command",
            "invoke_subagent"
        ]
    );

    let s49 = of_step(49);
    assert_eq!(s49.len(), 12);
    let statuses: Vec<(usize, Option<i64>, Option<i64>)> = s49
        .iter()
        .map(|c| (c.call_index_in_step, c.result_step_idx, c.result_status))
        .collect();
    assert_eq!(
        statuses,
        vec![
            (0, Some(50), Some(3)),
            (1, Some(51), Some(6)),
            (2, Some(52), Some(3)),
            (3, Some(53), Some(7)),
            (4, Some(54), Some(3)),
            (5, Some(55), Some(6)),
            (6, Some(56), Some(3)),
            (7, Some(57), Some(3)),
            (8, Some(58), Some(3)),
            (9, Some(59), Some(7)),
            (10, Some(60), Some(7)),
            (11, Some(61), Some(3)),
        ]
    );
    assert_eq!(of_step(62).len(), 16);
    assert_eq!(
        of_step(62).last().map(|c| c.result_step_idx),
        Some(Some(78))
    );
    // шаги без вызовов (47, 102) и шаги других типов вызовов не порождают
    assert!(of_step(47).is_empty());
    assert!(of_step(102).is_empty());
    assert!(of_step(0).is_empty());
    // порядок результата: каждый результат строго после вызова
    assert!(calls
        .iter()
        .all(|c| c.result_step_idx.unwrap() > c.call_step_idx));
}

// 4: реальная сессия, обрезанная как «живая»: результата ещё нет
#[test]
fn step_decoder_real_session_without_some_result_steps_reports_none() {
    let data = read_session_db(&fixture(ROOT)).expect("read");
    let full = decode_tool_calls(&data.steps).unwrap();

    let mut steps = data.steps.clone();
    steps.retain(|s| s.idx != 19); // результат call_3076405
    let partial = decode_tool_calls(&steps).expect("must decode");
    assert_eq!(partial.len(), full.len());
    for (p, f) in partial.iter().zip(full.iter()) {
        if f.call.call_id == "call_3076405" {
            assert_eq!(p.result_step_idx, None);
            assert_eq!(p.result_status, None);
            assert_eq!(p.call, f.call);
        } else {
            assert_eq!(p, f);
        }
    }

    // убрали шаг с вызовом, а его результат остался: честная ошибка
    let mut steps = data.steps.clone();
    steps.retain(|s| s.idx != 18);
    let err = decode_tool_calls(&steps).expect_err("orphan results must fail");
    assert_eq!(
        err,
        StepDecoderError::OrphanResult {
            result_step_idx: 19,
            call_id: "call_3076405".to_string()
        }
    );
}

// ---------- синтетические случаи ----------

// 5
#[test]
fn step_decoder_pairs_by_call_id_not_by_position() {
    let a = call_msg(
        "call_A",
        "view_file",
        r#"{"AbsolutePath":"a.txt"}"#,
        Some(&[1, 2, 3]),
    );
    let b = call_msg("call_B", "run_command", r#"{"CommandLine":"ls"}"#, None);
    let c = call_msg("call_C", "write_to_file", r#"{"TargetFile":"c.txt"}"#, None);
    let steps = vec![
        model_step(10, &[a.clone(), b.clone(), c.clone()]),
        step(11, 17, 3, Some(vec![0x08, 0x11])), // неизвестный тип шага между вызовами и результатами
        result_step(12, 3, &c),
        result_step(13, 7, &a),
        result_step(14, 3, &b),
    ];
    let got = decode_tool_calls(&steps).expect("decode");
    let summary: Vec<SummaryView<'_>> = got
        .iter()
        .map(|d| {
            (
                d.call.call_id.as_str(),
                d.call_step_idx,
                d.call_index_in_step,
                d.result_step_idx,
                d.result_status,
            )
        })
        .collect();
    assert_eq!(
        summary,
        vec![
            ("call_A", 10, 0, Some(13), Some(7)),
            ("call_B", 10, 1, Some(14), Some(3)),
            ("call_C", 10, 2, Some(12), Some(3)),
        ]
    );
    assert_eq!(got[0].call.tool_name, "view_file");
    assert_eq!(
        got[0].call.arguments,
        args_map(json!({"AbsolutePath": "a.txt"}))
    );
}

// 6
#[test]
fn step_decoder_unpaired_call_has_no_result() {
    let a = call_msg("call_1", "run_command", r#"{"CommandLine":"x"}"#, None);
    let b = call_msg("call_2", "run_command", r#"{"CommandLine":"y"}"#, None);
    let steps = vec![model_step(1, &[a.clone(), b]), result_step(2, 3, &a)];
    let got = decode_tool_calls(&steps).unwrap();
    assert_eq!(got.len(), 2);
    assert_eq!(
        (got[0].result_step_idx, got[0].result_status),
        (Some(2), Some(3))
    );
    assert_eq!((got[1].result_step_idx, got[1].result_status), (None, None));
}

// 7
#[test]
fn step_decoder_orphan_result_is_an_error() {
    let a = call_msg("call_1", "run_command", "{}", None);
    let ghost = call_msg("call_999", "run_command", "{}", None);
    let steps = vec![
        model_step(1, std::slice::from_ref(&a)),
        result_step(2, 3, &a),
        result_step(5, 3, &ghost),
    ];
    assert_eq!(
        decode_tool_calls(&steps),
        Err(StepDecoderError::OrphanResult {
            result_step_idx: 5,
            call_id: "call_999".to_string()
        })
    );
}

// 8
// Одинаковый call_id у РАЗНЫХ вызовов допустим (короткие случайные id иногда совпадают, см. step_decoder_collision_test.rs).
// Ошибкой остаются только вызовы, неотличимые друг от друга (одинаковые id, имя и аргументы), и дубли результатов.
#[test]
fn step_decoder_duplicate_ids_are_errors() {
    let a = call_msg("call_1", "run_command", "{}", None);
    // в одном шаге: полностью одинаковые вызовы
    assert_eq!(
        decode_tool_calls(&[model_step(3, &[a.clone(), a.clone()])]),
        Err(StepDecoderError::DuplicateCallId {
            call_id: "call_1".to_string(),
            first_step_idx: 3,
            second_step_idx: 3
        })
    );
    // в разных шагах
    assert_eq!(
        decode_tool_calls(&[
            model_step(3, std::slice::from_ref(&a)),
            model_step(7, std::slice::from_ref(&a))
        ]),
        Err(StepDecoderError::DuplicateCallId {
            call_id: "call_1".to_string(),
            first_step_idx: 3,
            second_step_idx: 7
        })
    );
    // два результата на один вызов
    assert_eq!(
        decode_tool_calls(&[
            model_step(1, std::slice::from_ref(&a)),
            result_step(2, 3, &a),
            result_step(4, 3, &a)
        ]),
        Err(StepDecoderError::DuplicateResultCallId {
            call_id: "call_1".to_string(),
            first_result_step_idx: 2,
            second_result_step_idx: 4
        })
    );
}

// 9
#[test]
fn step_decoder_validates_arguments_json() {
    let bad = decode_tool_calls(&[model_step(1, &[call_msg("c1", "t", "{bad", None)])]);
    match bad {
        Err(StepDecoderError::InvalidArgumentsJson {
            step_idx,
            call_id,
            detail,
        }) => {
            assert_eq!((step_idx, call_id.as_str()), (1, "c1"));
            assert!(!detail.is_empty());
        }
        other => panic!("expected InvalidArgumentsJson, got {other:?}"),
    }
    for raw in ["[1,2]", "\"str\"", "42", "null", "true"] {
        assert_eq!(
            decode_tool_calls(&[model_step(2, &[call_msg("c2", "t", raw, None)])]),
            Err(StepDecoderError::ArgumentsNotJsonObject {
                step_idx: 2,
                call_id: "c2".to_string()
            }),
            "{raw}"
        );
    }
    // пустой объект и кириллица/юникод в аргументах допустимы
    let ok = decode_tool_calls(&[model_step(
        3,
        &[
            call_msg("c3", "t", "{}", None),
            call_msg("c4", "t", r#"{"Description":"Привет \u0041 \ufffd"}"#, None),
        ],
    )])
    .unwrap();
    assert!(ok[0].call.arguments.is_empty());
    assert_eq!(ok[1].call.arguments["Description"], "Привет A \u{fffd}");
    // ошибка JSON в результате указывает на шаг результата
    let a = call_msg("c5", "t", "{}", None);
    let broken_result = result_step(9, 3, &call_msg("c5", "t", "{bad", None));
    assert!(matches!(
        decode_tool_calls(&[model_step(8, &[a]), broken_result]),
        Err(StepDecoderError::InvalidArgumentsJson { step_idx: 9, .. })
    ));
}

// 10
#[test]
fn step_decoder_keeps_unknown_tools_and_ignores_other_step_types() {
    let u = call_msg(
        "call_u",
        "custom_future_tool_v2",
        r#"{"x":1,"toolAction":"A","toolSummary":"S"}"#,
        None,
    );
    // вызов, «лежащий» в шаге типа 101/14, вызовом не считается
    let ignored_payload = cat(&[
        enc_var(1, 101),
        enc_len(
            20,
            &enc_len(7, &call_msg("call_x", "view_file", "{}", None)),
        ),
    ]);
    let steps = vec![
        step(0, 14, 3, Some(enc_var(1, 14))),
        step(1, 101, 3, Some(ignored_payload)),
        model_step(2, std::slice::from_ref(&u)),
        // шаг модели с .20, но без вызовов (финальный ответ)
        step(
            3,
            15,
            3,
            Some(cat(&[
                enc_var(1, 15),
                enc_len(20, &enc_len(3, b"final answer")),
            ])),
        ),
        result_step(4, 3, &u),
        step(5, 14, 3, None), // пользовательский шаг без payload допустим
    ];
    let got = decode_tool_calls(&steps).unwrap();
    assert_eq!(got.len(), 1);
    assert_eq!(got[0].call.tool_name, "custom_future_tool_v2");
    // служебные ключи НЕ удаляются
    assert_eq!(
        got[0].call.arguments,
        args_map(json!({"x": 1, "toolAction": "A", "toolSummary": "S"}))
    );
    assert_eq!(got[0].result_step_idx, Some(4));
}

// 11
#[test]
fn step_decoder_reports_missing_and_empty_required_fields() {
    // нет payload у шага модели / результата
    assert_eq!(
        decode_tool_calls(&[step(4, 15, 3, None)]),
        Err(StepDecoderError::MissingStepPayload {
            step_idx: 4,
            step_type: 15
        })
    );
    assert_eq!(
        decode_tool_calls(&[step(6, 132, 3, None)]),
        Err(StepDecoderError::MissingStepPayload {
            step_idx: 6,
            step_type: 132
        })
    );
    // нет .20 в шаге модели
    assert_eq!(
        decode_tool_calls(&[step(1, 15, 3, Some(enc_var(1, 15)))]),
        Err(StepDecoderError::MissingField {
            step_idx: 1,
            context: "step_payload",
            field_number: 20
        })
    );
    // нет .5 и нет .5.4 в шаге результата
    assert_eq!(
        decode_tool_calls(&[step(2, 132, 3, Some(enc_var(1, 132)))]),
        Err(StepDecoderError::MissingField {
            step_idx: 2,
            context: "step_payload",
            field_number: 5
        })
    );
    assert_eq!(
        decode_tool_calls(&[step(
            2,
            132,
            3,
            Some(cat(&[enc_var(1, 132), enc_len(5, &enc_var(3, 2))]))
        )]),
        Err(StepDecoderError::MissingField {
            step_idx: 2,
            context: ".5",
            field_number: 4
        })
    );
    // нет .1 / .2 / .3 в вызове
    for (missing, parts) in [
        (1u32, vec![enc_len(2, b"t"), enc_len(3, b"{}")]),
        (2, vec![enc_len(1, b"c"), enc_len(3, b"{}")]),
        (3, vec![enc_len(1, b"c"), enc_len(2, b"t")]),
    ] {
        assert_eq!(
            decode_tool_calls(&[model_step(7, &[cat(&parts)])]),
            Err(StepDecoderError::MissingField {
                step_idx: 7,
                context: ".20.7",
                field_number: missing
            })
        );
    }
    // пустые call_id и tool_name
    assert_eq!(
        decode_tool_calls(&[model_step(8, &[call_msg("", "t", "{}", None)])]),
        Err(StepDecoderError::EmptyStringField {
            step_idx: 8,
            context: ".20.7",
            field_number: 1
        })
    );
    assert_eq!(
        decode_tool_calls(&[model_step(8, &[call_msg("c", "", "{}", None)])]),
        Err(StepDecoderError::EmptyStringField {
            step_idx: 8,
            context: ".20.7",
            field_number: 2
        })
    );
    // пустая строка аргументов - это невалидный JSON, а не молчаливый {}
    assert!(matches!(
        decode_tool_calls(&[model_step(9, &[call_msg("c", "t", "", None)])]),
        Err(StepDecoderError::InvalidArgumentsJson { step_idx: 9, .. })
    ));
}

// 12
#[test]
fn step_decoder_wraps_wire_errors_with_context() {
    // битый верхний уровень
    assert_eq!(
        decode_tool_calls(&[step(1, 15, 3, Some(vec![0x00]))]),
        Err(StepDecoderError::Wire {
            step_idx: 1,
            context: "step_payload",
            source: WireError::ZeroFieldNumber { offset: 0 }
        })
    );
    // битое .20 (обрезанный varint внутри)
    assert_eq!(
        decode_tool_calls(&[step(2, 15, 3, Some(enc_len(20, &[0x38])))]),
        Err(StepDecoderError::Wire {
            step_idx: 2,
            context: ".20",
            source: WireError::UnexpectedEof { offset: 1 }
        })
    );
    // битый вызов .20.7
    assert_eq!(
        decode_tool_calls(&[step(3, 15, 3, Some(enc_len(20, &enc_len(7, &[0x08]))))]),
        Err(StepDecoderError::Wire {
            step_idx: 3,
            context: ".20.7",
            source: WireError::UnexpectedEof { offset: 1 }
        })
    );
    // невалидный UTF-8 в имени инструмента
    let bad_name = cat(&[
        enc_len(1, b"c"),
        enc_len(2, &[0xFF, 0xFE]),
        enc_len(3, b"{}"),
    ]);
    assert_eq!(
        decode_tool_calls(&[model_step(4, &[bad_name])]),
        Err(StepDecoderError::Wire {
            step_idx: 4,
            context: ".20.7",
            source: WireError::InvalidUtf8 { valid_up_to: 0 }
        })
    );
    // битое .5 / .5.4 в результате
    assert_eq!(
        decode_tool_calls(&[step(5, 132, 3, Some(enc_len(5, &[0x38])))]),
        Err(StepDecoderError::Wire {
            step_idx: 5,
            context: ".5",
            source: WireError::UnexpectedEof { offset: 1 }
        })
    );
    assert_eq!(
        decode_tool_calls(&[step(6, 132, 3, Some(enc_len(5, &enc_len(4, &[0x08]))))]),
        Err(StepDecoderError::Wire {
            step_idx: 6,
            context: ".5.4",
            source: WireError::UnexpectedEof { offset: 1 }
        })
    );
}

// 13
#[test]
fn step_decoder_detects_mismatch_between_call_and_result() {
    let call = call_msg("c1", "view_file", r#"{"AbsolutePath":"a"}"#, Some(&[9, 9]));
    // другое имя
    let other_name = call_msg("c1", "run_command", r#"{"AbsolutePath":"a"}"#, None);
    assert_eq!(
        decode_tool_calls(&[
            model_step(1, std::slice::from_ref(&call)),
            result_step(2, 3, &other_name)
        ]),
        Err(StepDecoderError::ResultCallMismatch {
            call_id: "c1".to_string(),
            call_step_idx: 1,
            result_step_idx: 2,
            field: "tool_name"
        })
    );
    // другие аргументы
    let other_args = call_msg("c1", "view_file", r#"{"AbsolutePath":"b"}"#, None);
    assert_eq!(
        decode_tool_calls(&[
            model_step(1, std::slice::from_ref(&call)),
            result_step(2, 3, &other_args)
        ]),
        Err(StepDecoderError::ResultCallMismatch {
            call_id: "c1".to_string(),
            call_step_idx: 1,
            result_step_idx: 2,
            field: "arguments"
        })
    );
    // разный порядок ключей и отсутствие .7 в копии - не расхождение
    let call2 = call_msg("c2", "t", r#"{"a":1,"b":2}"#, Some(&[1]));
    let same = call_msg("c2", "t", r#"{"b":2,"a":1}"#, None);
    let got = decode_tool_calls(&[model_step(3, &[call2]), result_step(4, 3, &same)]).unwrap();
    assert_eq!(got[0].result_step_idx, Some(4));
}

// 14
#[test]
fn step_decoder_error_display_exact() {
    let wire = WireError::UnexpectedEof { offset: 3 };
    let cases: Vec<(StepDecoderError, &str)> = vec![
        (
            StepDecoderError::MissingStepPayload {
                step_idx: 4,
                step_type: 15,
            },
            "step 4 (type 15) is missing step_payload",
        ),
        (
            StepDecoderError::Wire {
                step_idx: 5,
                context: ".20",
                source: wire,
            },
            "protobuf wire error at step 5 (.20): unexpected end of buffer at offset 3",
        ),
        (
            StepDecoderError::MissingField {
                step_idx: 6,
                context: ".5",
                field_number: 4,
            },
            "missing required protobuf field .4 at step 6 (.5)",
        ),
        (
            StepDecoderError::EmptyStringField {
                step_idx: 7,
                context: ".20.7",
                field_number: 1,
            },
            "empty required string field .1 at step 7 (.20.7)",
        ),
        (
            StepDecoderError::InvalidArgumentsJson {
                step_idx: 8,
                call_id: "c".into(),
                detail: "boom".into(),
            },
            "invalid JSON in arguments for call 'c' at step 8: boom",
        ),
        (
            StepDecoderError::ArgumentsNotJsonObject {
                step_idx: 9,
                call_id: "c".into(),
            },
            "arguments JSON for call 'c' at step 9 is not a JSON object",
        ),
        (
            StepDecoderError::DuplicateCallId {
                call_id: "c".into(),
                first_step_idx: 1,
                second_step_idx: 2,
            },
            "duplicate tool call_id 'c' at steps 1 and 2",
        ),
        (
            StepDecoderError::DuplicateResultCallId {
                call_id: "c".into(),
                first_result_step_idx: 3,
                second_result_step_idx: 4,
            },
            "duplicate tool result for call_id 'c' at steps 3 and 4",
        ),
        (
            StepDecoderError::OrphanResult {
                result_step_idx: 5,
                call_id: "c".into(),
            },
            "tool result at step 5 references unknown call_id 'c'",
        ),
        (
            StepDecoderError::ResultCallMismatch {
                call_id: "c".into(),
                call_step_idx: 1,
                result_step_idx: 2,
                field: "arguments",
            },
            "tool result at step 2 mismatches call 'c' from step 1 on field 'arguments'",
        ),
    ];
    for (err, text) in cases {
        assert_eq!(err.to_string(), text);
    }
    let boxed: Box<dyn std::error::Error> = Box::new(StepDecoderError::OrphanResult {
        result_step_idx: 1,
        call_id: "x".into(),
    });
    assert_eq!(
        boxed.to_string(),
        "tool result at step 1 references unknown call_id 'x'"
    );
}
