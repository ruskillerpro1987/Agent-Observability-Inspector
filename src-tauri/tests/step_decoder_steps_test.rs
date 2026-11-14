use std::path::{Path, PathBuf};

use antigravity_inspector_lib::domain::{DecodedStep, FileReadRange, RawStepRow, StepType};
use antigravity_inspector_lib::engine::db_reader::read_session_db;
use antigravity_inspector_lib::engine::proto_wire::WireError;
use antigravity_inspector_lib::engine::step_decoder::{
    decode_steps, parse_run_command_exit, parse_view_file_range, CommandExitStatus,
    StepDecoderError,
};
use serde_json::Value;

// Эталоны этого файла получены НЕЗАВИСИМО от Rust-кода:
// - tests/fixtures/decoded_steps_golden.json сгенерирован Python-скриптом (свой разбор protobuf wire,
//   регулярные выражения для exit code и заголовка view_file) прямо из 6 реальных баз;
// - точечные проверки реальных шагов сверены с тем же Python-разбором;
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
const FIXTURES: [(&str, usize); 6] = [
    ("1641be95-b9a3-48c2-8b8f-2b57efce3ab5.db", 6),
    ("4e1543fd-4ce5-4034-8430-ae487152a9f7.db", 4),
    (ROOT, 103),
    ("809fe23d-dde9-4f82-b1d0-bb1fd5a48bff.db", 6),
    ("a82eeb88-6993-4ddc-b480-60184910fb1b.db", 14),
    ("f9c94f6c-6520-4766-a10f-9340f645b258.db", 8),
];

fn decode_fixture(name: &str) -> Vec<DecodedStep> {
    let data = read_session_db(&fixture(name)).expect("read fixture");
    decode_steps(&data.steps).unwrap_or_else(|e| panic!("{name}: {e}"))
}

fn by_idx(steps: &[DecodedStep], idx: i64) -> &DecodedStep {
    steps
        .iter()
        .find(|s| s.idx == idx)
        .unwrap_or_else(|| panic!("no step {idx}"))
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

fn call_msg(id: &str, name: &str, args: &str) -> Vec<u8> {
    cat(&[
        enc_len(1, id.as_bytes()),
        enc_len(2, name.as_bytes()),
        enc_len(3, args.as_bytes()),
    ])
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

// шаг модели: extra — дополнительные поля внутри .20 (.1/.3/.8 и т.п.), calls — вызовы .20.7
fn model_step_with(idx: i64, extra: &[Vec<u8>], calls: &[Vec<u8>]) -> RawStepRow {
    let mut inner: Vec<Vec<u8>> = extra.to_vec();
    inner.extend(calls.iter().map(|c| enc_len(7, c)));
    let payload = cat(&[enc_var(1, 15), enc_len(20, &cat(&inner))]);
    step(idx, 15, 3, Some(payload))
}

// шаг результата: .5.4 — копия вызова, .140 — произвольные байты вывода, .31 — блок ошибки
fn result_step_with(idx: i64, status: i64, call: &[u8], tail: &[Vec<u8>]) -> RawStepRow {
    let meta = cat(&[enc_len(4, call), enc_var(3, 2)]);
    let mut parts = vec![
        enc_var(1, 132),
        enc_var(4, status as u64),
        enc_len(5, &meta),
    ];
    parts.extend(tail.iter().cloned());
    step(idx, 132, status, Some(cat(&parts)))
}

// .140.2.1 = text
fn out_140(text: &[u8]) -> Vec<u8> {
    enc_len(140, &enc_len(2, &enc_len(1, text)))
}

// .31.2 = text
fn err_31(text: &[u8]) -> Vec<u8> {
    enc_len(31, &cat(&[enc_len(2, text), enc_len(3, text)]))
}

// пара «вызов + результат» с заданным текстом вывода
fn pair(tool: &str, args: &str, status: i64, tail: &[Vec<u8>]) -> Vec<RawStepRow> {
    let call = call_msg("c1", tool, args);
    vec![
        model_step_with(1, &[], std::slice::from_ref(&call)),
        result_step_with(2, status, &call, tail),
    ]
}

fn decode_pair(tool: &str, args: &str, text: &str) -> Result<DecodedStep, StepDecoderError> {
    let steps = pair(tool, args, 3, &[out_140(text.as_bytes())]);
    decode_steps(&steps).map(|mut v| v.remove(1))
}

// ---------- реальные данные ----------

// 1
#[test]
fn decode_steps_matches_golden_for_every_real_fixture() {
    let golden: Value = serde_json::from_str(
        &std::fs::read_to_string(tests_dir().join("fixtures/decoded_steps_golden.json"))
            .expect("golden"),
    )
    .expect("golden json");
    assert_eq!(golden.as_object().expect("object").len(), 6);
    let mut total = 0;
    for (name, count) in FIXTURES {
        let got = decode_fixture(name);
        assert_eq!(got.len(), count, "{name}: steps");
        let want = golden[name]
            .as_array()
            .unwrap_or_else(|| panic!("{name}: golden"));
        assert_eq!(want.len(), count, "{name}: golden steps");
        for (g, d) in want.iter().zip(got.iter()) {
            assert_eq!(
                *g,
                serde_json::to_value(d).expect("serialize"),
                "{name} step {}",
                d.idx
            );
        }
        total += got.len();
    }
    assert_eq!(total, 141);
}

// 2
#[test]
fn decode_steps_real_counters_across_all_fixtures() {
    let (
        mut prompts,
        mut thoughts,
        mut finals,
        mut calls,
        mut results,
        mut exits,
        mut ranges,
        mut full,
    ) = (0, 0, 0, 0, 0, 0, 0, 0);
    let mut exit_values = std::collections::BTreeSet::new();
    for (name, _) in FIXTURES {
        for s in decode_fixture(name) {
            prompts += usize::from(s.user_prompt.is_some());
            thoughts += usize::from(s.thoughts.is_some());
            finals += usize::from(s.final_response.is_some());
            calls += s.tool_calls.len();
            if s.step_type != StepType::ModelTurn {
                assert!(
                    s.thoughts.is_none() && s.final_response.is_none() && s.tool_calls.is_empty()
                );
            }
            if s.step_type != StepType::ToolResult {
                assert!(s.tool_result.is_none());
            }
            if s.step_type == StepType::UserPrompt {
                assert!(s.user_prompt.is_some(), "{name} step {}", s.idx);
            } else {
                assert!(s.user_prompt.is_none(), "{name} step {}", s.idx);
            }
            if let Some(r) = &s.tool_result {
                results += 1;
                if let Some(code) = r.exit_code {
                    exits += 1;
                    exit_values.insert(code);
                    assert_eq!(r.tool_name, "run_command");
                }
                if let Some(fr) = &r.file_range {
                    ranges += 1;
                    full += usize::from(fr.is_full());
                    assert_eq!(r.tool_name, "view_file");
                }
            }
        }
    }
    assert_eq!(
        (prompts, thoughts, finals, calls, results, exits, ranges, full),
        (2, 25, 8, 82, 82, 16, 13, 12)
    );
    assert_eq!(exit_values.into_iter().collect::<Vec<_>>(), vec![0, 1]);
}

// 3
#[test]
fn decode_steps_root_model_turns_have_exact_thoughts_and_responses() {
    let steps = decode_fixture(ROOT);
    let s1 = by_idx(&steps, 1);
    assert_eq!(s1.step_type, StepType::ModelTurn);
    assert_eq!(s1.thoughts.as_ref().expect("thoughts").len(), 1251);
    assert!(s1
        .thoughts
        .as_ref()
        .unwrap()
        .starts_with("Initiating a comprehensive capabilities"));
    assert_eq!(s1.tool_calls.len(), 2);
    assert!(s1.final_response.is_none());

    let s4 = by_idx(&steps, 4);
    assert!(s4.thoughts.is_none());
    assert_eq!(s4.tool_calls.len(), 1);

    let s47 = by_idx(&steps, 47);
    assert_eq!(s47.thoughts.as_ref().expect("thoughts").len(), 685);
    assert!(s47.tool_calls.is_empty());
    let r47 = s47.final_response.as_ref().expect("final");
    assert_eq!(r47.len(), 9141);
    assert!(
        r47.starts_with("Загружено: PROJECT_RULES.md, orchestration, task-analysis\n\n### 1. Реес")
    );

    let s102 = by_idx(&steps, 102);
    assert_eq!(s102.thoughts.as_ref().expect("thoughts").len(), 1806);
    let r102 = s102.final_response.as_ref().expect("final");
    assert_eq!(r102.len(), 9783);
    assert!(r102
        .starts_with("Загружено: PROJECT_RULES.md, orchestration, task-analysis\n\n### Итогова"));

    // шаги с несколькими вызовами сохраняют все вызовы в порядке
    for (idx, n) in [(12, 5), (18, 6), (25, 5), (49, 12), (62, 16), (86, 8)] {
        assert_eq!(by_idx(&steps, idx).tool_calls.len(), n, "step {idx}");
    }
    assert_eq!(
        by_idx(&steps, 49)
            .thoughts
            .as_ref()
            .expect("thoughts")
            .len(),
        5398
    );
}

// 4
#[test]
fn decode_steps_root_tool_results_have_exact_exit_codes_and_ranges() {
    let steps = decode_fixture(ROOT);
    let res = |idx: i64| {
        by_idx(&steps, idx)
            .tool_result
            .clone()
            .unwrap_or_else(|| panic!("no result {idx}"))
    };

    let r20 = res(20);
    assert_eq!(
        (r20.call_id.as_str(), r20.tool_name.as_str(), r20.status),
        ("call_3076408", "run_command", 3)
    );
    assert_eq!(r20.exit_code, Some(0));
    assert!(r20
        .text
        .starts_with("\nThe command exited with code 0.\nOutput:\n.agents\r\n"));

    let r23 = res(23);
    assert_eq!(r23.exit_code, Some(1));
    assert_eq!(r23.text.matches('\u{FFFD}').count(), 11);

    let r28 = res(28);
    assert_eq!(r28.exit_code, Some(0));
    assert_eq!(
        r28.text,
        "\nThe command exited with code 0.\nStdout:\n\nStderr:\n\n"
    );

    for idx in [51, 55] {
        let r = res(idx);
        assert_eq!(
            (r.tool_name.as_str(), r.status),
            ("run_command", 6),
            "step {idx}"
        );
        assert_eq!(r.exit_code, None, "step {idx}");
        assert!(r
            .text
            .starts_with("\nEncountered error in step execution: context canceled\n"));
    }
    assert_eq!(res(51).text.matches('\u{FFFD}').count(), 161);

    assert_eq!(
        res(5).file_range,
        Some(FileReadRange {
            start_line: 1,
            end_line: 20,
            total_lines: 20
        })
    );
    assert_eq!(
        res(50).file_range,
        Some(FileReadRange {
            start_line: 1,
            end_line: 4,
            total_lines: 8
        })
    );
    assert!(!res(50).file_range.unwrap().is_full());

    // ошибка чтения: текст берётся из .31.2, диапазона нет
    let r59 = res(59);
    assert_eq!((r59.tool_name.as_str(), r59.status), ("view_file", 7));
    assert!(r59
        .text
        .starts_with("declaring permissions: cortex tool view_file"));
    assert_eq!(r59.file_range, None);
    assert_eq!(r59.exit_code, None);

    // картинка: заголовка нет, диапазона нет
    let r93 = res(93);
    assert_eq!(
        r93.text,
        "The following is the entire, complete content of the requested file."
    );
    assert_eq!(r93.file_range, None);

    // не-view_file / не-run_command: ни кода, ни диапазона, текст сохранён полностью
    let r63 = res(63);
    assert_eq!(r63.tool_name, "manage_task");
    assert_eq!((r63.exit_code, r63.file_range), (None, None));
    assert_eq!(r63.text.matches('\u{FFFD}').count(), 126);
}

// 5
#[test]
fn decode_steps_subagent_session_keeps_two_final_responses() {
    let steps = decode_fixture("f9c94f6c-6520-4766-a10f-9340f645b258.db");
    let kinds: Vec<StepType> = steps.iter().map(|s| s.step_type.clone()).collect();
    assert_eq!(
        kinds,
        vec![
            StepType::IncomingMessage,
            StepType::ModelTurn,
            StepType::ToolResult,
            StepType::ModelTurn,
            StepType::ToolResult,
            StepType::ModelTurn,
            StepType::IncomingMessage,
            StepType::ModelTurn,
        ]
    );
    assert!(by_idx(&steps, 5).thoughts.is_none());
    assert!(by_idx(&steps, 5)
        .final_response
        .as_ref()
        .unwrap()
        .starts_with("Summary sent to the caller: The file"));
    assert!(by_idx(&steps, 7).thoughts.is_some());
    assert!(by_idx(&steps, 7)
        .final_response
        .as_ref()
        .unwrap()
        .starts_with("Задача завершена."));
}

// ---------- синтетика: ход модели ----------

// 6
#[test]
fn decode_steps_reads_thoughts_final_response_and_calls() {
    let c1 = call_msg("a", "view_file", r#"{"AbsolutePath":"x"}"#);
    let c2 = call_msg("b", "run_command", r#"{"CommandLine":"dir"}"#);
    let steps = vec![
        model_step_with(
            0,
            &[
                enc_len(3, "мысль".as_bytes()),
                enc_len(1, "ответ".as_bytes()),
                enc_len(8, "ответ".as_bytes()),
            ],
            &[],
        ),
        model_step_with(
            1,
            &[enc_len(3, b"only thoughts")],
            &[c1.clone(), c2.clone()],
        ),
        model_step_with(2, &[], &[]),
    ];
    let out = decode_steps(&steps).expect("decode");
    assert_eq!(out.len(), 3);
    assert_eq!(out[0].thoughts.as_deref(), Some("мысль"));
    assert_eq!(out[0].final_response.as_deref(), Some("ответ"));
    assert!(out[0].tool_calls.is_empty());
    assert_eq!(out[1].thoughts.as_deref(), Some("only thoughts"));
    assert_eq!(out[1].final_response, None);
    let ids: Vec<&str> = out[1]
        .tool_calls
        .iter()
        .map(|c| c.call_id.as_str())
        .collect();
    assert_eq!(ids, vec!["a", "b"]);
    assert_eq!(out[1].tool_calls[1].tool_name, "run_command");
    assert_eq!(out[2].thoughts, None);
    assert_eq!(out[2].final_response, None);
    assert!(out[2].tool_calls.is_empty());
    assert_eq!(out[2].step_type, StepType::ModelTurn);
}

// 7
#[test]
fn decode_steps_final_response_copy_must_match() {
    let mismatch = |idx: i64, extra: Vec<Vec<u8>>| {
        assert_eq!(
            decode_steps(&[model_step_with(idx, &extra, &[])]),
            Err(StepDecoderError::FinalResponseMismatch { step_idx: idx })
        );
    };
    mismatch(1, vec![enc_len(1, b"abc"), enc_len(8, b"abd")]);
    mismatch(2, vec![enc_len(8, b"abc")]); // копия без оригинала
    mismatch(3, vec![enc_len(1, b"abc"), enc_len(8, b"abcd")]);
    mismatch(4, vec![enc_len(1, b"abc"), enc_len(8, b"")]);
    // оригинал без копии — допустимо (копия необязательна)
    let ok = decode_steps(&[model_step_with(5, &[enc_len(1, b"abc")], &[])]).expect("ok");
    assert_eq!(ok[0].final_response.as_deref(), Some("abc"));
}

// 8
#[test]
fn decode_steps_rejects_duplicate_and_empty_model_fields() {
    let dup = |number: u32, extra: Vec<Vec<u8>>| {
        assert_eq!(
            decode_steps(&[model_step_with(7, &extra, &[])]),
            Err(StepDecoderError::DuplicateField {
                step_idx: 7,
                context: ".20",
                field_number: number
            }),
            "field {number}"
        );
    };
    dup(3, vec![enc_len(3, b"a"), enc_len(3, b"b")]);
    dup(1, vec![enc_len(1, b"a"), enc_len(1, b"a")]);
    dup(
        8,
        vec![enc_len(1, b"a"), enc_len(8, b"a"), enc_len(8, b"a")],
    );

    let empty = |number: u32, extra: Vec<Vec<u8>>| {
        assert_eq!(
            decode_steps(&[model_step_with(8, &extra, &[])]),
            Err(StepDecoderError::EmptyStringField {
                step_idx: 8,
                context: ".20",
                field_number: number
            }),
            "field {number}"
        );
    };
    empty(3, vec![enc_len(3, b"")]);
    empty(1, vec![enc_len(1, b""), enc_len(8, b"")]);
}

// 9
#[test]
fn decode_steps_wraps_wire_errors_in_model_and_result_fields() {
    // невалидный UTF-8 в мыслях и в ответе
    assert_eq!(
        decode_steps(&[model_step_with(1, &[enc_len(3, &[0xFF])], &[])]),
        Err(StepDecoderError::Wire {
            step_idx: 1,
            context: ".20",
            source: WireError::InvalidUtf8 { valid_up_to: 0 }
        })
    );
    assert_eq!(
        decode_steps(&[model_step_with(2, &[enc_len(1, &[b'a', 0xC3])], &[])]),
        Err(StepDecoderError::Wire {
            step_idx: 2,
            context: ".20",
            source: WireError::InvalidUtf8 { valid_up_to: 1 }
        })
    );
    // невалидный UTF-8 в копии ответа
    assert_eq!(
        decode_steps(&[model_step_with(
            3,
            &[enc_len(1, b"a"), enc_len(8, &[0xFF])],
            &[]
        )]),
        Err(StepDecoderError::Wire {
            step_idx: 3,
            context: ".20",
            source: WireError::InvalidUtf8 { valid_up_to: 0 }
        })
    );
    // невалидный UTF-8 в тексте вывода .140.2.1 и в .31.2
    let bad_140 = pair("t", "{}", 3, &[out_140(&[0x80])]);
    assert_eq!(
        decode_steps(&bad_140),
        Err(StepDecoderError::Wire {
            step_idx: 2,
            context: ".140.2",
            source: WireError::InvalidUtf8 { valid_up_to: 0 }
        })
    );
    let bad_31 = pair("t", "{}", 7, &[err_31(&[b'o', b'k', 0xFF])]);
    assert_eq!(
        decode_steps(&bad_31),
        Err(StepDecoderError::Wire {
            step_idx: 2,
            context: ".31",
            source: WireError::InvalidUtf8 { valid_up_to: 2 }
        })
    );
    // битое вложенное сообщение .140 / .140.2 / .31
    assert_eq!(
        decode_steps(&pair("t", "{}", 3, &[enc_len(140, &[0x38])])),
        Err(StepDecoderError::Wire {
            step_idx: 2,
            context: ".140",
            source: WireError::UnexpectedEof { offset: 1 }
        })
    );
    assert_eq!(
        decode_steps(&pair("t", "{}", 3, &[enc_len(140, &enc_len(2, &[0x38]))])),
        Err(StepDecoderError::Wire {
            step_idx: 2,
            context: ".140.2",
            source: WireError::UnexpectedEof { offset: 1 }
        })
    );
    assert_eq!(
        decode_steps(&pair("t", "{}", 7, &[enc_len(31, &[0x38])])),
        Err(StepDecoderError::Wire {
            step_idx: 2,
            context: ".31",
            source: WireError::UnexpectedEof { offset: 1 }
        })
    );
}

// ---------- синтетика: текст результата ----------

// 10
#[test]
fn decode_steps_tool_result_text_sources() {
    let text_of = |tail: Vec<Vec<u8>>| -> Result<String, StepDecoderError> {
        decode_steps(&pair("t", "{}", 3, &tail))
            .map(|mut v| v.remove(1).tool_result.expect("result").text)
    };
    // .140.2.1 главнее .31.2
    assert_eq!(
        text_of(vec![out_140("основной".as_bytes()), err_31(b"fallback")]),
        Ok("основной".to_string())
    );
    // пустой вывод — валидный результат
    assert_eq!(text_of(vec![out_140(b"")]), Ok(String::new()));
    // нет .140 — берём .31.2
    assert_eq!(text_of(vec![err_31(b"boom")]), Ok("boom".to_string()));
    // .140 есть, но без .2 — тоже .31.2
    assert_eq!(
        text_of(vec![enc_len(140, &enc_len(1, b"x")), err_31(b"boom2")]),
        Ok("boom2".to_string())
    );
    // .140.2 есть, но без .1 — текст берётся из .31.2 (так выглядит чтение несуществующего файла в реальных данных)
    assert_eq!(
        text_of(vec![
            enc_len(140, &enc_len(2, &enc_len(2, b"y"))),
            err_31(b"z")
        ]),
        Ok("z".to_string())
    );
    // порядок полей в кадре значения не имеет: .31 может стоять и после .140
    assert_eq!(
        text_of(vec![
            err_31(b"z2"),
            enc_len(140, &enc_len(2, &enc_len(2, b"y")))
        ]),
        Ok("z2".to_string())
    );
    // .140.2 без .1 и без .31.2 и без описания — это не ошибка, а пустой текст (инструмент не вернул вывода)
    assert_eq!(
        text_of(vec![enc_len(140, &enc_len(2, &enc_len(2, b"y")))]),
        Ok(String::new())
    );
    assert_eq!(
        text_of(vec![
            enc_len(140, &enc_len(2, &enc_len(2, b"y"))),
            enc_len(31, &enc_len(3, b"only 3"))
        ]),
        Ok(String::new())
    );
    // .1 главнее .31.2 и в этом случае: пустое .1 — валидный текст, откат не нужен
    assert_eq!(
        text_of(vec![out_140(b""), err_31(b"fallback")]),
        Ok(String::new())
    );
    // ни .140.2, ни .31.2
    let missing = Err(StepDecoderError::MissingToolResultText {
        step_idx: 2,
        call_id: "c1".into(),
    });
    assert_eq!(text_of(vec![]), missing);
    assert_eq!(text_of(vec![enc_len(31, &enc_len(3, b"only 3"))]), missing);
    assert_eq!(text_of(vec![enc_len(140, &enc_len(1, b"x"))]), missing);
    // статус сам по себе источник не выбирает
    let steps = pair("t", "{}", 7, &[out_140(b"main"), err_31(b"fb")]);
    assert_eq!(
        decode_steps(&steps).unwrap()[1]
            .tool_result
            .as_ref()
            .unwrap()
            .text,
        "main"
    );
    assert_eq!(
        decode_steps(&steps).unwrap()[1]
            .tool_result
            .as_ref()
            .unwrap()
            .status,
        7
    );
}

// .140.2.3.10 = описание результата (так отвечают schedule, manage_task и другие инструменты без обычного вывода)
fn summary_140(text: &[u8]) -> Vec<u8> {
    enc_len(140, &enc_len(2, &enc_len(3, &enc_len(10, text))))
}

// Реальный кадр результата инструмента schedule из сессии 4ee638ce (шаг 69): .140.1 — аргументы, .140.2.3 — описание,
// .140.2.6 — тип. Поля .140.2.1 нет. Раньше весь сеанс не открывался (ни в приложении, ни в аудите, код 66).
fn real_schedule_tail() -> Vec<Vec<u8>> {
    let arg = |k: &[u8], v: &[u8]| enc_len(1, &cat(&[enc_len(1, k), enc_len(2, v)]));
    let note = cat(&[
        enc_len(5, b"Timed"),
        enc_len(6, b"timer"),
        enc_len(7, b"timers"),
        enc_len(9, &enc_len(1, b"5s")),
        enc_len(10, b"\n)> Check task-35 status\n\n**Status**: Fired"),
    ]);
    let kind = cat(&[
        enc_len(1, b"type.googleapis.com/exa.cortex.core.tools.Schedule"),
        enc_len(2, &cat(&[enc_len(1, b"timer"), enc_len(2, b"fired")])),
    ]);
    vec![enc_len(
        140,
        &cat(&[
            arg(b"Prompt", b"Check task-35 status"),
            arg(b"DurationSeconds", b"5"),
            enc_len(2, &cat(&[enc_len(3, &note), enc_len(6, &kind)])),
        ]),
    )]
}

#[test]
fn decode_steps_tool_without_output_text_uses_summary() {
    let text_of = |status: i64, tail: Vec<Vec<u8>>| -> Result<String, StepDecoderError> {
        decode_steps(&pair("schedule", "{}", status, &tail))
            .map(|mut v| v.remove(1).tool_result.expect("result").text)
    };
    // реальная форма: ни .140.2.1, ни .31.2, есть только описание .140.2.3.10
    assert_eq!(
        text_of(3, real_schedule_tail()),
        Ok("\n)> Check task-35 status\n\n**Status**: Fired".to_string())
    );
    // простая форма и пустое описание
    assert_eq!(
        text_of(3, vec![summary_140(b"Fired")]),
        Ok("Fired".to_string())
    );
    assert_eq!(text_of(3, vec![summary_140(b"")]), Ok(String::new()));
    // статус 7 тоже читается, а описание берётся, если нет .31.2
    assert_eq!(
        text_of(7, vec![summary_140(b"oops")]),
        Ok("oops".to_string())
    );
    // приоритет: .140.2.1 > .31.2 > .140.2.3.10
    let full = enc_len(
        140,
        &enc_len(
            2,
            &cat(&[enc_len(1, b"main"), enc_len(3, &enc_len(10, b"sum"))]),
        ),
    );
    assert_eq!(text_of(3, vec![full]), Ok("main".to_string()));
    assert_eq!(
        text_of(3, vec![summary_140(b"sum"), err_31(b"err")]),
        Ok("err".to_string())
    );
    // у отменённого шага описание не берём: вывода не было, как и раньше
    assert_eq!(text_of(6, vec![summary_140(b"sum")]), Ok(String::new()));
    assert_eq!(text_of(6, vec![]), Ok(String::new()));
    // отменённый с .31.2 или .140.2.1 — по-прежнему берёт их
    assert_eq!(
        text_of(6, vec![summary_140(b"sum"), err_31(b"cut")]),
        Ok("cut".to_string())
    );
    // .140.2 есть, но совсем пустой — пустой текст при любом статусе
    for status in [3, 6, 7] {
        assert_eq!(
            text_of(status, vec![enc_len(140, &enc_len(2, &[]))]),
            Ok(String::new()),
            "status {status}"
        );
    }
    // .140.2.3 без .10 — пустой текст
    assert_eq!(
        text_of(
            3,
            vec![enc_len(
                140,
                &enc_len(2, &enc_len(3, &enc_len(5, b"Timed")))
            )]
        ),
        Ok(String::new())
    );
    // без .140.2 описание не ищется: нет текста — прежняя ошибка
    assert_eq!(
        text_of(3, vec![]),
        Err(StepDecoderError::MissingToolResultText {
            step_idx: 2,
            call_id: "c1".into()
        })
    );
}

#[test]
fn decode_steps_summary_fallback_keeps_strict_structure_errors() {
    let run = |tail: Vec<Vec<u8>>| decode_steps(&pair("schedule", "{}", 3, &tail));
    // повтор .140.2.3 и повтор .140.2.3.10 — по-прежнему ошибки
    assert_eq!(
        run(vec![enc_len(
            140,
            &enc_len(
                2,
                &cat(&[
                    enc_len(3, &enc_len(10, b"a")),
                    enc_len(3, &enc_len(10, b"b"))
                ])
            )
        )]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 2,
            context: ".140.2",
            field_number: 3
        })
    );
    assert_eq!(
        run(vec![enc_len(
            140,
            &enc_len(
                2,
                &enc_len(3, &cat(&[enc_len(10, b"a"), enc_len(10, b"b")]))
            )
        )]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 2,
            context: ".140.2.3",
            field_number: 10
        })
    );
    // невалидный UTF-8 в описании
    assert_eq!(
        run(vec![summary_140(&[b'o', 0xFF])]),
        Err(StepDecoderError::Wire {
            step_idx: 2,
            context: ".140.2.3",
            source: WireError::InvalidUtf8 { valid_up_to: 1 }
        })
    );
    // битое вложенное .140.2.3
    assert_eq!(
        run(vec![enc_len(140, &enc_len(2, &enc_len(3, &[0x38])))]),
        Err(StepDecoderError::Wire {
            step_idx: 2,
            context: ".140.2.3",
            source: WireError::UnexpectedEof { offset: 1 }
        })
    );
    // соседние шаги читаются, шаг с описанием не ломает сеанс
    let call1 = call_msg("c1", "schedule", "{}");
    let call2 = call_msg("c2", "run_command", "{\"CommandLine\":\"git status\"}");
    let steps = vec![
        model_step_with(1, &[], std::slice::from_ref(&call1)),
        result_step_with(2, 3, &call1, &real_schedule_tail()),
        model_step_with(3, &[], std::slice::from_ref(&call2)),
        result_step_with(4, 3, &call2, &[out_140(b"On branch main")]),
    ];
    let decoded = decode_steps(&steps).expect("decode");
    assert_eq!(decoded.len(), 4);
    let r = decoded[1].tool_result.as_ref().unwrap();
    assert_eq!(r.tool_name, "schedule");
    assert_eq!(r.call_id, "c1");
    assert_eq!(r.status, 3);
    assert!(r.text.contains("**Status**: Fired"));
    assert_eq!(
        decoded[3].tool_result.as_ref().unwrap().text,
        "On branch main"
    );
}

// Реальный кадр из сессии 21730188 (шаг 29): чтение несуществующего файла. Статус 7, .31.2 = «file does not exist»,
// в .140.2 нет .1 (содержимого файла), есть только .140.2.3 с описанием. Раньше весь сеанс не открывался из-за этого шага.
fn real_missing_file_tail() -> Vec<Vec<u8>> {
    let note = cat(&[
        enc_len(5, b"Analyzing"),
        enc_len(6, b"description"),
        enc_len(7, b"files"),
        enc_len(
            9,
            &enc_len(2, b"\n/file:///f:/AI/Antigravity/src/cli/audit.test.ts"),
        ),
    ]);
    let args = cat(&[
        enc_len(1, b"Path"),
        enc_len(2, b"f:\\AI\\Antigravity\\src\\cli\\audit.test.ts"),
    ]);
    vec![
        enc_len(
            31,
            &cat(&[
                enc_len(2, b"file does not exist"),
                enc_len(3, b"file does not exist"),
            ]),
        ),
        enc_len(
            140,
            &cat(&[enc_len(1, &args), enc_len(2, &enc_len(3, &note))]),
        ),
    ]
}

#[test]
fn decode_steps_real_read_of_missing_file_gives_error_text() {
    let steps = pair(
        "read_file",
        "{\"Path\":\"f:\\\\x.ts\"}",
        7,
        &real_missing_file_tail(),
    );
    let decoded =
        decode_steps(&steps).expect("сеанс с чтением несуществующего файла должен читаться");
    assert_eq!(decoded.len(), 2);
    let r = decoded[1].tool_result.as_ref().expect("result");
    assert_eq!(r.text, "file does not exist");
    assert_eq!(r.status, 7);
    assert_eq!(r.tool_name, "read_file");
    assert_eq!(r.call_id, "c1");
}

#[test]
fn decode_steps_failed_read_does_not_break_neighbouring_steps() {
    let call1 = call_msg("c1", "read_file", "{}");
    let call2 = call_msg("c2", "run_command", "{\"CommandLine\":\"git status\"}");
    let steps = vec![
        model_step_with(1, &[], std::slice::from_ref(&call1)),
        result_step_with(2, 7, &call1, &real_missing_file_tail()),
        model_step_with(3, &[], std::slice::from_ref(&call2)),
        result_step_with(4, 3, &call2, &[out_140(b"On branch main")]),
    ];
    let decoded = decode_steps(&steps).expect("decode");
    assert_eq!(decoded.len(), 4);
    assert_eq!(
        decoded[1].tool_result.as_ref().unwrap().text,
        "file does not exist"
    );
    assert_eq!(
        decoded[3].tool_result.as_ref().unwrap().text,
        "On branch main"
    );
    assert_eq!(decoded[2].tool_calls[0].tool_name, "run_command");
}

// 11
#[test]
fn decode_steps_rejects_duplicate_result_fields() {
    let dup = |tail: Vec<Vec<u8>>, context: &'static str, number: u32| {
        assert_eq!(
            decode_steps(&pair("t", "{}", 3, &tail)),
            Err(StepDecoderError::DuplicateField {
                step_idx: 2,
                context,
                field_number: number
            }),
            "{context}.{number}"
        );
    };
    dup(vec![out_140(b"a"), out_140(b"b")], "step_payload", 140);
    dup(
        vec![enc_len(
            140,
            &cat(&[enc_len(2, &enc_len(1, b"a")), enc_len(2, &enc_len(1, b"b"))]),
        )],
        ".140",
        2,
    );
    dup(
        vec![enc_len(
            140,
            &enc_len(2, &cat(&[enc_len(1, b"a"), enc_len(1, b"b")])),
        )],
        ".140.2",
        1,
    );
    dup(vec![err_31(b"a"), err_31(b"b")], "step_payload", 31);
    dup(
        vec![enc_len(31, &cat(&[enc_len(2, b"a"), enc_len(2, b"b")]))],
        ".31",
        2,
    );
}

// 12
#[test]
fn decode_steps_result_carries_call_identity_and_status() {
    let call = call_msg("zz9", "my_tool", "{}");
    let steps = vec![
        model_step_with(10, &[], std::slice::from_ref(&call)),
        result_step_with(11, 6, &call, &[out_140(b"hi")]),
    ];
    let out = decode_steps(&steps).expect("decode");
    let r = out[1].tool_result.as_ref().expect("result");
    assert_eq!(
        (r.call_id.as_str(), r.tool_name.as_str(), r.status),
        ("zz9", "my_tool", 6)
    );
    assert_eq!(out[1].status, 6);
    assert_eq!(out[1].idx, 11);
    assert_eq!(out[1].step_type, StepType::ToolResult);
    assert!(
        out[1].tool_calls.is_empty()
            && out[1].thoughts.is_none()
            && out[1].final_response.is_none()
    );
}

// ---------- exit code ----------

// 13
#[test]
fn parse_run_command_exit_cases() {
    let p = |t: &str| parse_run_command_exit(t, 9, "cid");
    assert_eq!(
        p("\nThe command exited with code 0.\nOutput:\nx"),
        Ok(CommandExitStatus::ExitCode(0))
    );
    assert_eq!(
        p("\nThe command exited with code 1.\nOutput:\n"),
        Ok(CommandExitStatus::ExitCode(1))
    );
    assert_eq!(
        p("\nThe command exited with code 255.\n"),
        Ok(CommandExitStatus::ExitCode(255))
    );
    assert_eq!(
        p("\nThe command exited with code -1.\n"),
        Ok(CommandExitStatus::ExitCode(-1))
    );
    assert_eq!(
        p("\nThe command exited with code 2147483647.\n"),
        Ok(CommandExitStatus::ExitCode(i32::MAX))
    );
    assert_eq!(
        p("\nThe command exited with code -2147483648.\n"),
        Ok(CommandExitStatus::ExitCode(i32::MIN))
    );
    assert_eq!(
        p("\nThe command exited with code 7."),
        Ok(CommandExitStatus::ExitCode(7))
    );
    assert_eq!(
        p("\nThe command exited with code 007.\n"),
        Ok(CommandExitStatus::ExitCode(7))
    );
    // кода нет — явный статус, не ошибка
    assert_eq!(p(""), Ok(CommandExitStatus::MissingExitCode));
    assert_eq!(
        p("\nEncountered error in step execution: context canceled\n"),
        Ok(CommandExitStatus::MissingExitCode)
    );
    assert_eq!(
        p("The command exited with code 0.\n"),
        Ok(CommandExitStatus::ExitCode(0))
    ); // правило G: ведущий \n не обязателен
    assert_eq!(
        p("x\nThe command exited with code 0.\n"),
        Ok(CommandExitStatus::MissingExitCode)
    ); // не в начале
    assert_eq!(
        p("\n\nThe command exited with code 0.\n"),
        Ok(CommandExitStatus::ExitCode(0))
    ); // правило G: пустые строки перед кодом пропускаются
       // префикс есть, значение битое — ошибка
    let bad = |t: &str, raw: &str| {
        assert_eq!(
            p(t),
            Err(StepDecoderError::InvalidExitCode {
                step_idx: 9,
                call_id: "cid".into(),
                raw_line: raw.into()
            }),
            "{t:?}"
        );
    };
    bad(
        "\nThe command exited with code 2147483648.\n",
        "The command exited with code 2147483648.",
    );
    bad(
        "\nThe command exited with code -2147483649.\n",
        "The command exited with code -2147483649.",
    );
    bad(
        "\nThe command exited with code abc.\nOutput:\n",
        "The command exited with code abc.",
    );
    bad(
        "\nThe command exited with code 5\nOutput:\n",
        "The command exited with code 5",
    );
    bad(
        "\nThe command exited with code 5x.\n",
        "The command exited with code 5x.",
    );
    bad(
        "\nThe command exited with code 5.x\n",
        "The command exited with code 5.x",
    );
    bad(
        "\nThe command exited with code .\n",
        "The command exited with code .",
    );
    bad(
        "\nThe command exited with code +5.\n",
        "The command exited with code +5.",
    );
    bad(
        "\nThe command exited with code --5.\n",
        "The command exited with code --5.",
    );
    bad(
        "\nThe command exited with code -.\n",
        "The command exited with code -.",
    );
    bad(
        "\nThe command exited with code 5 .\n",
        "The command exited with code 5 .",
    );
    bad(
        "\nThe command exited with code ",
        "The command exited with code ",
    );
    bad(
        "\nThe command exited with code 5",
        "The command exited with code 5",
    ); // нет точки, только цифры
    bad(
        "\nThe command exited with code 5\n",
        "The command exited with code 5",
    );
}

// 14
#[test]
fn decode_steps_exit_code_only_for_run_command() {
    let text = "\nThe command exited with code 3.\nOutput:\n";
    assert_eq!(
        decode_pair("run_command", "{}", text)
            .unwrap()
            .tool_result
            .unwrap()
            .exit_code,
        Some(3)
    );
    assert_eq!(
        decode_pair("other_tool", "{}", text)
            .unwrap()
            .tool_result
            .unwrap()
            .exit_code,
        None
    );
    assert_eq!(
        decode_pair("view_file", "{}", text)
            .unwrap()
            .tool_result
            .unwrap()
            .exit_code,
        None
    );
    // у run_command без префикса — None, текст сохраняется как есть
    let r = decode_pair(
        "run_command",
        "{}",
        "\nEncountered error in step execution: context canceled\n",
    )
    .unwrap()
    .tool_result
    .unwrap();
    assert_eq!(r.exit_code, None);
    assert_eq!(
        r.text,
        "\nEncountered error in step execution: context canceled\n"
    );
    // битый код у run_command — ошибка с шагом и call_id; у другого инструмента строка не разбирается вообще
    assert_eq!(
        decode_pair("run_command", "{}", "\nThe command exited with code x.\n"),
        Err(StepDecoderError::InvalidExitCode {
            step_idx: 2,
            call_id: "c1".into(),
            raw_line: "The command exited with code x.".into()
        })
    );
    assert!(decode_pair("other_tool", "{}", "\nThe command exited with code x.\n").is_ok());
}

// 14a
#[test]
fn parse_run_command_exit_matches_exit_cases_table() {
    let raw = std::fs::read_to_string(tests_dir().join("fixtures/exit_codes/exit_cases.json"))
        .expect("read exit_cases.json");
    let table: Value = serde_json::from_str(&raw).expect("parse exit_cases.json");
    let cases = table["cases"].as_array().expect("cases array");
    assert!(!cases.is_empty(), "exit_cases.json must not be empty");

    for case in cases {
        let name = case["name"].as_str().expect("case name");
        let text = case["text"].as_str().expect("case text");
        let got = parse_run_command_exit(text, 9, "cid");
        let exp = &case["expect"];
        if let Some(n) = exp.as_i64() {
            let code = i32::try_from(n).unwrap_or_else(|_| panic!("case {name}: out of i32: {n}"));
            assert_eq!(got, Ok(CommandExitStatus::ExitCode(code)), "case {name}");
        } else if exp.is_null() {
            assert_eq!(got, Ok(CommandExitStatus::MissingExitCode), "case {name}");
        } else if exp.as_str() == Some("invalid") {
            let raw_line = case["raw_line"]
                .as_str()
                .unwrap_or_else(|| panic!("case {name}: missing raw_line"))
                .to_string();
            assert_eq!(
                got,
                Err(StepDecoderError::InvalidExitCode {
                    step_idx: 9,
                    call_id: "cid".into(),
                    raw_line,
                }),
                "case {name}"
            );
        } else {
            panic!("case {name}: unexpected expect value: {exp}");
        }
    }
}

// 14b
#[test]
fn decode_steps_rule_g_new_formats_and_non_run_command() {
    let r_new = decode_pair(
        "run_command",
        "{}",
        "Command exited with code 2.\n\nCommand output:\nfail",
    )
    .unwrap()
    .tool_result
    .unwrap();
    assert_eq!(r_new.exit_code, Some(2));

    let r_header = decode_pair(
        "run_command",
        "{}",
        "Created At: 2026-11-13T22:14:45+01:00\nCompleted At: 2026-11-13T22:14:47+01:00\nCommand exited with code 1.\n",
    )
    .unwrap()
    .tool_result
    .unwrap();
    assert_eq!(r_header.exit_code, Some(1));

    let r_trunc_header = decode_pair(
        "run_command",
        "{}",
        "The tool's output was truncated due to being too long. You can find the full output in a file at file:///C:/x/output.txt.\n\nHere is a preview with the middle of the output truncated:\nCreated At: 2026-11-13T22:33:21+01:00\nCompleted At: 2026-11-13T22:33:23+01:00\nCommand exited with code 4.\n",
    )
    .unwrap()
    .tool_result
    .unwrap();
    assert_eq!(r_trunc_header.exit_code, Some(4));

    assert_eq!(
        decode_pair(
            "run_command",
            "{}",
            "Created At: 2026-11-13T22:14:45+01:00\nCommand exited with code x.\n",
        ),
        Err(StepDecoderError::InvalidExitCode {
            step_idx: 2,
            call_id: "c1".into(),
            raw_line: "Command exited with code x.".into(),
        })
    );

    let r_view = decode_pair("view_file", "{}", "Command exited with code 1.\n")
        .unwrap()
        .tool_result
        .unwrap();
    assert_eq!(r_view.exit_code, None);

    let r_other = decode_pair("other_tool", "{}", "Command exited with code 1.\n")
        .unwrap()
        .tool_result
        .unwrap();
    assert_eq!(r_other.exit_code, None);
}

// ---------- view_file ----------

fn header(total: &str, showing: &str) -> String {
    format!(
        "File Path: `file:///f:/x.txt`\nTotal Lines: {total}\nTotal Bytes: 10\nShowing lines {showing}\nThe following code has been modified.\n1: a\n"
    )
}

// 15
#[test]
fn parse_view_file_range_cases() {
    let p = |t: &str| parse_view_file_range(t, 4, "cid");
    let fr = |a, b, t| {
        Ok(Some(FileReadRange {
            start_line: a,
            end_line: b,
            total_lines: t,
        }))
    };
    assert_eq!(p(&header("8", "1 to 4")), fr(1, 4, 8));
    assert_eq!(p(&header("20", "1 to 20")), fr(1, 20, 20));
    assert_eq!(p(&header("1", "1 to 1")), fr(1, 1, 1));
    assert_eq!(p(&header("100", "10 to 10")), fr(10, 10, 100));
    assert_eq!(p(&header("5", "2 to 5")), fr(2, 5, 5));
    let max = u64::MAX.to_string();
    assert_eq!(
        p(&header(&max, &format!("1 to {max}"))),
        fr(1, u64::MAX, u64::MAX)
    );
    // только 4 строки заголовка, без тела
    assert_eq!(
        p("File Path: `f`\nTotal Lines: 8\nTotal Bytes: 143\nShowing lines 1 to 4"),
        fr(1, 4, 8)
    );
    // нет заголовка File Path — это не текстовый вывод view_file: диапазона нет, ошибки нет
    assert_eq!(
        p("The following is the entire, complete content of the requested file."),
        Ok(None)
    );
    assert_eq!(p(""), Ok(None));
    assert_eq!(
        p("declaring permissions: cortex tool view_file: boom"),
        Ok(None)
    );
    // слова из заголовка в теле/не в начале не считаются заголовком
    assert_eq!(
        p("some text\nTotal Lines: 8\nTotal Bytes: 1\nShowing lines 1 to 4\n"),
        Ok(None)
    );
    assert_eq!(
        p("\nFile Path: `f`\nTotal Lines: 8\nTotal Bytes: 1\nShowing lines 1 to 4\n"),
        Ok(None)
    );
    assert_eq!(
        p(" File Path: `f`\nTotal Lines: 8\nTotal Bytes: 1\nShowing lines 1 to 4\n"),
        Ok(None)
    );
}

// 16
#[test]
fn parse_view_file_range_rejects_broken_headers() {
    let bad = |t: String, what: &str| match parse_view_file_range(&t, 4, "cid") {
        Err(StepDecoderError::InvalidViewFileHeader {
            step_idx: 4,
            call_id,
            ..
        }) => assert_eq!(call_id, "cid"),
        other => panic!("{what}: expected InvalidViewFileHeader, got {other:?}"),
    };
    bad(
        "File Path: `f`\nTotal Lines: 8\nTotal Bytes: 1".into(),
        "3 lines",
    );
    bad("File Path: `f`".into(), "only path");
    bad(header("abc", "1 to 4"), "total not a number");
    bad(header("+8", "1 to 4"), "total with plus");
    bad(header("-8", "1 to 4"), "negative total");
    bad(header("8x", "1 to 4"), "total with suffix");
    bad(header("", "1 to 4"), "empty total");
    bad(header("8", "1 to"), "no end");
    bad(header("8", "to 4"), "no start");
    bad(header("8", "1-4"), "no separator");
    bad(header("8", "a to 4"), "start not a number");
    bad(header("8", "1 to b"), "end not a number");
    bad(header("8", "1 to 4x"), "end suffix");
    bad(header("8", "5 to 2"), "start after end");
    bad(header("8", "0 to 4"), "zero start");
    bad(header("8", "1 to 9"), "end beyond total");
    bad(header("0", "1 to 1"), "zero total");
    bad(header("99999999999999999999", "1 to 4"), "total overflow");
    bad(header("8", "1 to 99999999999999999999"), "end overflow");
    bad(
        "File Path: `f`\nTotal Lines: 8\nSomething: 1\nShowing lines 1 to 4\n".into(),
        "no Total Bytes",
    );
    bad(
        "File Path: `f`\nShowing lines 1 to 4\nTotal Lines: 8\nTotal Bytes: 1\n".into(),
        "wrong order",
    );
    bad(
        "File Path: `f`\nTotal Lines: 8\nTotal Bytes: 1\nShowing 1 to 4\n".into(),
        "bad showing label",
    );
    bad(
        "File Path: `f`\nTotal Lines:8\nTotal Bytes: 1\nShowing lines 1 to 4\n".into(),
        "no space after colon",
    );
    bad(
        "File Path: `f`\r\nTotal Lines: 8\r\nTotal Bytes: 1\r\nShowing lines 1 to 4\r\n".into(),
        "crlf",
    );
}

// 17
#[test]
fn decode_steps_file_range_only_for_view_file() {
    let text = header("8", "1 to 4");
    let r = decode_pair("view_file", "{}", &text)
        .unwrap()
        .tool_result
        .unwrap();
    assert_eq!(
        r.file_range,
        Some(FileReadRange {
            start_line: 1,
            end_line: 4,
            total_lines: 8
        })
    );
    assert_eq!(r.exit_code, None);
    assert_eq!(r.text, text);
    assert_eq!(
        decode_pair("run_command", "{}", &text)
            .unwrap()
            .tool_result
            .unwrap()
            .file_range,
        None
    );
    assert_eq!(
        decode_pair("other_tool", "{}", &text)
            .unwrap()
            .tool_result
            .unwrap()
            .file_range,
        None
    );
    // view_file без заголовка и view_file из .31.2 — диапазона нет
    assert_eq!(
        decode_pair("view_file", "{}", "png")
            .unwrap()
            .tool_result
            .unwrap()
            .file_range,
        None
    );
    let err_pair = pair("view_file", "{}", 7, &[err_31(b"cannot find")]);
    assert_eq!(
        decode_steps(&err_pair).unwrap()[1]
            .tool_result
            .as_ref()
            .unwrap()
            .file_range,
        None
    );
    // битый заголовок у view_file — ошибка с шагом и call_id; у другого инструмента не разбирается
    match decode_pair("view_file", "{}", &header("8", "5 to 2")) {
        Err(StepDecoderError::InvalidViewFileHeader {
            step_idx: 2,
            call_id,
            ..
        }) => assert_eq!(call_id, "c1"),
        other => panic!("{other:?}"),
    }
    assert!(decode_pair("other_tool", "{}", &header("8", "5 to 2")).is_ok());
}

// ---------- общие свойства ----------

// 18
#[test]
fn decode_steps_returns_one_entry_per_step_in_order() {
    let call = call_msg("c", "t", "{}");
    let steps = vec![
        step(0, 14, 3, None), // пользовательский запрос: полезная нагрузка не читается
        step(1, 101, 3, Some(vec![0xFF])), // входящее сообщение: мусор не мешает
        step(2, 17, 3, Some(vec![0x00])), // неизвестный тип
        model_step_with(3, &[enc_len(3, b"th")], std::slice::from_ref(&call)),
        result_step_with(4, 3, &call, &[out_140(b"out")]),
    ];
    let out = decode_steps(&steps).expect("decode");
    assert_eq!(
        out.iter().map(|s| s.idx).collect::<Vec<_>>(),
        vec![0, 1, 2, 3, 4]
    );
    assert_eq!(
        out.iter().map(|s| s.step_type.clone()).collect::<Vec<_>>(),
        vec![
            StepType::UserPrompt,
            StepType::IncomingMessage,
            StepType::Unknown(17),
            StepType::ModelTurn,
            StepType::ToolResult
        ]
    );
    for s in &out[..3] {
        assert_eq!(s.status, 3);
        assert!(s.user_prompt.is_none() && s.thoughts.is_none() && s.final_response.is_none());
        assert!(s.tool_calls.is_empty() && s.tool_result.is_none());
    }
    assert_eq!(decode_steps(&[]), Ok(vec![]));
}

// 19
#[test]
fn decode_steps_propagates_linking_errors_and_missing_payloads() {
    let call = call_msg("c", "t", "{}");
    // результат без вызова
    assert_eq!(
        decode_steps(&[result_step_with(2, 3, &call, &[out_140(b"x")])]),
        Err(StepDecoderError::OrphanResult {
            result_step_idx: 2,
            call_id: "c".into()
        })
    );
    // дубликат id вызова
    assert_eq!(
        decode_steps(&[
            model_step_with(1, &[], std::slice::from_ref(&call)),
            model_step_with(2, &[], std::slice::from_ref(&call))
        ]),
        Err(StepDecoderError::DuplicateCallId {
            call_id: "c".into(),
            first_step_idx: 1,
            second_step_idx: 2
        })
    );
    // отсутствующий payload у шагов 15 и 132
    assert_eq!(
        decode_steps(&[step(5, 15, 3, None)]),
        Err(StepDecoderError::MissingStepPayload {
            step_idx: 5,
            step_type: 15
        })
    );
    assert_eq!(
        decode_steps(&[step(6, 132, 3, None)]),
        Err(StepDecoderError::MissingStepPayload {
            step_idx: 6,
            step_type: 132
        })
    );
    // одна аномалия роняет всю сессию (Fail Loudly, без частичного результата)
    let steps = vec![
        model_step_with(1, &[enc_len(3, b"ok")], &[]),
        model_step_with(2, &[enc_len(3, b"")], &[]),
    ];
    assert_eq!(
        decode_steps(&steps),
        Err(StepDecoderError::EmptyStringField {
            step_idx: 2,
            context: ".20",
            field_number: 3
        })
    );
}

// 20
#[test]
fn decode_steps_error_display_exact() {
    let cases: Vec<(StepDecoderError, &str)> = vec![
        (
            StepDecoderError::DuplicateField {
                step_idx: 3,
                context: ".20",
                field_number: 3,
            },
            "duplicate protobuf field .3 at step 3 (.20)",
        ),
        (
            StepDecoderError::FinalResponseMismatch { step_idx: 4 },
            "final response copy .20.8 differs from .20.1 at step 4",
        ),
        (
            StepDecoderError::MissingToolResultText {
                step_idx: 5,
                call_id: "c".into(),
            },
            "tool result text is missing for call 'c' at step 5",
        ),
        (
            StepDecoderError::InvalidViewFileHeader {
                step_idx: 6,
                call_id: "c".into(),
                detail: "boom".into(),
            },
            "invalid view_file header for call 'c' at step 6: boom",
        ),
        (
            StepDecoderError::InvalidExitCode {
                step_idx: 7,
                call_id: "c".into(),
                raw_line: "The command exited with code x.".into(),
            },
            "invalid exit code line for call 'c' at step 7: The command exited with code x.",
        ),
    ];
    for (err, text) in cases {
        assert_eq!(err.to_string(), text);
    }
}
