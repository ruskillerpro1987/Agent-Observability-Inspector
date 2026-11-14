// Тесты правила P (шаг 7.2-A): декодирование текста задания (user_prompt) для StepType::UserPrompt (тип 14).
use std::path::{Path, PathBuf};

use antigravity_inspector_lib::domain::{RawStepRow, StepType};
use antigravity_inspector_lib::engine::db_reader::read_session_db;
use antigravity_inspector_lib::engine::step_decoder::{decode_steps, StepDecoderError};
use serde_json::Value;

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

fn tests_dir() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .expect("parent")
        .join("tests")
}

const ROOT: &str = "7363ff4a-5f34-40b5-85c8-0b899c254816.db";
const ALL_FIXTURES: [&str; 6] = [
    "1641be95-b9a3-48c2-8b8f-2b57efce3ab5.db",
    "4e1543fd-4ce5-4034-8430-ae487152a9f7.db",
    ROOT,
    "809fe23d-dde9-4f82-b1d0-bb1fd5a48bff.db",
    "a82eeb88-6993-4ddc-b480-60184910fb1b.db",
    "f9c94f6c-6520-4766-a10f-9340f645b258.db",
];

#[test]
fn p1_user_prompt_text_decoded_and_other_step_fields_stay_empty() {
    // Поле 19 -> поле 2 = текст; прочие поля верхнего уровня и внутри .19 игнорируются
    let payload = cat(&[
        enc_var(1, 14),
        enc_len(5, &[0xFF, 0xFE]),
        enc_len(
            19,
            &cat(&[
                enc_len(1, &[0xFF]),
                enc_len(2, "Проверить правило P".as_bytes()),
                enc_var(3, 99),
            ]),
        ),
    ]);
    let decoded = decode_steps(&[step(0, 14, 3, Some(payload))]).expect("decode");
    assert_eq!(decoded.len(), 1);
    let s = &decoded[0];
    assert_eq!(s.idx, 0);
    assert_eq!(s.step_type, StepType::UserPrompt);
    assert_eq!(s.user_prompt.as_deref(), Some("Проверить правило P"));
    assert!(s.thoughts.is_none());
    assert!(s.final_response.is_none());
    assert!(s.tool_calls.is_empty());
    assert!(s.tool_result.is_none());
}

#[test]
fn p2_user_prompt_null_payload_is_none() {
    let decoded = decode_steps(&[step(0, 14, 3, None)]).expect("decode");
    assert_eq!(decoded[0].step_type, StepType::UserPrompt);
    assert_eq!(decoded[0].user_prompt, None);
}

#[test]
fn p3_user_prompt_without_field_19_is_none() {
    let empty_msg = decode_steps(&[step(0, 14, 3, Some(vec![]))]).expect("decode empty");
    assert_eq!(empty_msg[0].user_prompt, None);

    let only_other = decode_steps(&[step(
        1,
        14,
        3,
        Some(cat(&[enc_var(1, 14), enc_len(2, b"ignored")])),
    )])
    .expect("decode other fields");
    assert_eq!(only_other[0].user_prompt, None);
}

#[test]
fn p4_user_prompt_field_19_without_field_2_is_none() {
    let empty_19 = decode_steps(&[step(0, 14, 3, Some(enc_len(19, &[])))]).expect("empty 19");
    assert_eq!(empty_19[0].user_prompt, None);

    let other_inside_19 = decode_steps(&[step(
        1,
        14,
        3,
        Some(enc_len(19, &cat(&[enc_len(1, b"x"), enc_var(3, 7)]))),
    )])
    .expect("other inside 19");
    assert_eq!(other_inside_19[0].user_prompt, None);
}

#[test]
fn p5_user_prompt_empty_string_is_none() {
    let payload = enc_len(19, &enc_len(2, b""));
    let decoded = decode_steps(&[step(0, 14, 3, Some(payload))]).expect("decode");
    assert_eq!(decoded[0].user_prompt, None);
}

#[test]
fn p6_user_prompt_preserves_leading_and_trailing_whitespace() {
    let raw = "  \tЗадача с пробелами \r\n ";
    let payload = enc_len(19, &enc_len(2, raw.as_bytes()));
    let decoded = decode_steps(&[step(0, 14, 3, Some(payload))]).expect("decode");
    assert_eq!(decoded[0].user_prompt.as_deref(), Some(raw));
}

#[test]
fn p7_user_prompt_duplicate_field_19_is_error() {
    let payload = cat(&[
        enc_len(19, &enc_len(2, b"first")),
        enc_len(19, &enc_len(2, b"second")),
    ]);
    assert_eq!(
        decode_steps(&[step(5, 14, 3, Some(payload))]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 5,
            context: "step_payload",
            field_number: 19,
        })
    );
}

#[test]
fn p8_user_prompt_duplicate_field_2_inside_19_is_error() {
    let payload = enc_len(19, &cat(&[enc_len(2, b"first"), enc_len(2, b"second")]));
    assert_eq!(
        decode_steps(&[step(6, 14, 3, Some(payload))]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 6,
            context: ".19",
            field_number: 2,
        })
    );
}

#[test]
fn p9_user_prompt_invalid_utf8_is_wire_error() {
    let payload = enc_len(19, &enc_len(2, &[0xFF, 0xFE]));
    match decode_steps(&[step(7, 14, 3, Some(payload))]) {
        Err(StepDecoderError::Wire {
            step_idx,
            context,
            source: _,
        }) => {
            assert_eq!(step_idx, 7);
            assert_eq!(context, ".19");
        }
        other => panic!("expected StepDecoderError::Wire, got {other:?}"),
    }
}

#[test]
fn p10_user_prompt_field_19_varint_is_wire_error() {
    let payload = enc_var(19, 42);
    match decode_steps(&[step(8, 14, 3, Some(payload))]) {
        Err(StepDecoderError::Wire {
            step_idx,
            context,
            source: _,
        }) => {
            assert_eq!(step_idx, 8);
            assert_eq!(context, ".19");
        }
        other => panic!("expected StepDecoderError::Wire, got {other:?}"),
    }
}

#[test]
fn p11_user_prompt_garbage_payload_is_wire_error() {
    match decode_steps(&[step(9, 14, 3, Some(vec![0xFF]))]) {
        Err(StepDecoderError::Wire {
            step_idx,
            context,
            source: _,
        }) => {
            assert_eq!(step_idx, 9);
            assert_eq!(context, "step_payload");
        }
        other => panic!("expected StepDecoderError::Wire, got {other:?}"),
    }
}

#[test]
fn p12_real_fixture_7363ff4a_steps_0_and_48_match_golden_and_others_none() {
    let golden: Value = serde_json::from_str(
        &std::fs::read_to_string(tests_dir().join("fixtures/decoded_steps_golden.json"))
            .expect("golden"),
    )
    .expect("golden json");

    let expected_0 = golden[ROOT][0]["user_prompt"]
        .as_str()
        .expect("golden step 0 user_prompt");
    let expected_48 = golden[ROOT][48]["user_prompt"]
        .as_str()
        .expect("golden step 48 user_prompt");

    for name in ALL_FIXTURES {
        let data = read_session_db(&tests_dir().join("fixtures/antigravity").join(name))
            .expect("read fixture");
        let steps = decode_steps(&data.steps).unwrap_or_else(|e| panic!("{name}: {e}"));
        for s in &steps {
            if name == ROOT && s.idx == 0 {
                assert_eq!(s.step_type, StepType::UserPrompt);
                assert_eq!(s.user_prompt.as_deref(), Some(expected_0));
            } else if name == ROOT && s.idx == 48 {
                assert_eq!(s.step_type, StepType::UserPrompt);
                assert_eq!(s.user_prompt.as_deref(), Some(expected_48));
            } else {
                assert_eq!(s.user_prompt, None, "{name} step {}", s.idx);
            }
        }
    }
}
