use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU32, Ordering};

use antigravity_inspector_lib::domain::RawStepRow;
use antigravity_inspector_lib::engine::extras_decoder::{
    decode_extras, CheckpointInfo, DecodeReport, IncomingMessageInfo, MessageKind, SessionExtras,
    SystemNoticeInfo, TaskInfo, TaskOutcome, UnknownItem,
};
use antigravity_inspector_lib::engine::step_decoder::StepDecoderError;
use antigravity_inspector_lib::interfaces::session_ipc::{
    load_session_details_from_roots, open_session_db_from_path,
};
use serde_json::Value;

const PARENT: &str = "7363ff4a-5f34-40b5-85c8-0b899c254816";
const SUBS: [&str; 5] = [
    "1641be95-b9a3-48c2-8b8f-2b57efce3ab5",
    "4e1543fd-4ce5-4034-8430-ae487152a9f7",
    "809fe23d-dde9-4f82-b1d0-bb1fd5a48bff",
    "a82eeb88-6993-4ddc-b480-60184910fb1b",
    "f9c94f6c-6520-4766-a10f-9340f645b258",
];

fn fixtures_dir() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("..")
        .join("tests")
        .join("fixtures")
}

fn read_json(rel: &str) -> Value {
    let path = fixtures_dir().join(rel);
    let raw = fs::read_to_string(&path).unwrap_or_else(|e| panic!("read {}: {e}", path.display()));
    serde_json::from_str(&raw).unwrap_or_else(|e| panic!("parse {}: {e}", path.display()))
}

fn decode_hex(hex: &str) -> Vec<u8> {
    assert_eq!(hex.len() % 2, 0, "hex length must be even");
    let bytes = hex.as_bytes();
    let mut out = Vec::with_capacity(bytes.len() / 2);
    for pair in bytes.chunks_exact(2) {
        let s = std::str::from_utf8(pair).expect("ascii hex");
        out.push(u8::from_str_radix(s, 16).expect("valid hex byte"));
    }
    out
}

static TEMP_COUNTER: AtomicU32 = AtomicU32::new(0);

struct TempDir(PathBuf);

impl TempDir {
    fn new(tag: &str) -> Self {
        let n = TEMP_COUNTER.fetch_add(1, Ordering::SeqCst);
        let dir = std::env::temp_dir().join(format!(
            "agi_extras_test_{}_{}_{}",
            std::process::id(),
            tag,
            n
        ));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).expect("mkdir temp");
        Self(dir)
    }

    fn path(&self) -> &Path {
        &self.0
    }
}

impl Drop for TempDir {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.0);
    }
}

// ---------- protobuf wire helpers (как в step_decoder_steps_test.rs) ----------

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

fn msg_101(idx: i64, payload_parts: &[Vec<u8>]) -> RawStepRow {
    let mut parts = vec![enc_var(1, 101), enc_var(4, 3)];
    parts.extend(payload_parts.iter().cloned());
    step(idx, 101, 3, Some(cat(&parts)))
}

fn msg_101_with_114(idx: i64, inner_114: &[Vec<u8>]) -> RawStepRow {
    msg_101(idx, &[enc_len(114, &cat(inner_114))])
}

fn msg_114_4(
    recipient: Option<&[u8]>,
    sender: Option<&[u8]>,
    content: Option<&[u8]>,
    extra: &[Vec<u8>],
) -> Vec<u8> {
    let mut parts = Vec::new();
    if let Some(r) = recipient {
        parts.push(enc_len(2, r));
    }
    if let Some(s) = sender {
        parts.push(enc_len(3, s));
    }
    if let Some(c) = content {
        parts.push(enc_len(4, c));
    }
    parts.extend(extra.iter().cloned());
    cat(&parts)
}

fn task_call_chain(call_id: Option<&[u8]>, tool_name: Option<&[u8]>) -> Vec<u8> {
    let mut inner_3 = Vec::new();
    if let Some(id) = call_id {
        inner_3.push(enc_len(1, id));
    }
    if let Some(tool) = tool_name {
        inner_3.push(enc_len(2, tool));
    }
    enc_len(12, &enc_len(1, &enc_len(3, &cat(&inner_3))))
}

fn task_notif_step(
    idx: i64,
    content: &str,
    call_chain: Option<Vec<u8>>,
    title: Option<&str>,
) -> RawStepRow {
    let mut extra = Vec::new();
    if let Some(t) = title {
        extra.push(enc_len(10, &enc_len(1, t.as_bytes())));
    }
    if let Some(chain) = call_chain {
        extra.push(chain);
    }
    let f4 = msg_114_4(
        Some(b"rec-1"),
        Some(b"rec-1/task-9"),
        Some(content.as_bytes()),
        &extra,
    );
    msg_101_with_114(idx, &[enc_len(3, b"task_notification"), enc_len(4, &f4)])
}

fn assert_wire_err(
    res: Result<SessionExtras, StepDecoderError>,
    expected_step_idx: i64,
    expected_context: &'static str,
    label: &str,
) {
    match res {
        Err(StepDecoderError::Wire {
            step_idx,
            context,
            source: _,
        }) => {
            assert_eq!(
                (step_idx, context),
                (expected_step_idx, expected_context),
                "{label}"
            );
        }
        other => {
            panic!("{label}: expected Wire({expected_step_idx}, {expected_context}), got {other:?}")
        }
    }
}

// ---------- п.1: каждая строка extras_rows.json ----------

#[test]
fn p1_each_extras_row_matches_expect_and_has_empty_unknown() {
    let table = read_json("extras/extras_rows.json");
    let rows = table["rows"].as_array().expect("rows array");
    assert_eq!(rows.len(), 14, "extras_rows.json must have 14 rows");

    for row in rows {
        let name = row["name"].as_str().expect("row name");
        let idx = row["idx"].as_i64().expect("row idx");
        let step_type = row["step_type"].as_i64().expect("row step_type");
        let status = row["status"].as_i64().expect("row status");
        let payload = row["payload_hex"].as_str().map(decode_hex);

        let raw = step(idx, step_type, status, payload);
        let extras = decode_extras(&[raw]).unwrap_or_else(|e| panic!("row {name}: {e}"));

        assert!(
            extras.decode_report.unknown.is_empty(),
            "row {name}: expected empty unknown, got {:?}",
            extras.decode_report.unknown
        );

        let expect = &row["expect"];
        match step_type {
            101 => {
                assert_eq!(extras.messages.len(), 1, "row {name} messages len");
                assert!(extras.notices.is_empty(), "row {name} notices empty");
                assert!(
                    extras.checkpoints.is_empty(),
                    "row {name} checkpoints empty"
                );
                assert_eq!(
                    serde_json::to_value(&extras.messages[0]).unwrap(),
                    *expect,
                    "row {name}"
                );
            }
            17 => {
                assert!(extras.messages.is_empty(), "row {name} messages empty");
                assert_eq!(extras.notices.len(), 1, "row {name} notices len");
                assert!(
                    extras.checkpoints.is_empty(),
                    "row {name} checkpoints empty"
                );
                assert_eq!(
                    serde_json::to_value(&extras.notices[0]).unwrap(),
                    *expect,
                    "row {name}"
                );
            }
            23 => {
                assert!(extras.messages.is_empty(), "row {name} messages empty");
                assert!(extras.notices.is_empty(), "row {name} notices empty");
                assert_eq!(extras.checkpoints.len(), 1, "row {name} checkpoints len");
                assert_eq!(
                    serde_json::to_value(&extras.checkpoints[0]).unwrap(),
                    *expect,
                    "row {name}"
                );
            }
            other => panic!("unexpected step_type {other} in row {name}"),
        }
    }
}

// ---------- п.2: все 14 строк одним срезом ----------

#[test]
fn p2_all_14_rows_together_preserve_order_per_list() {
    let table = read_json("extras/extras_rows.json");
    let rows = table["rows"].as_array().expect("rows array");
    assert_eq!(rows.len(), 14);

    let mut raw_steps = Vec::with_capacity(rows.len());
    let mut expected_messages = Vec::new();
    let mut expected_notices = Vec::new();
    let mut expected_checkpoints = Vec::new();

    for row in rows {
        let idx = row["idx"].as_i64().unwrap();
        let step_type = row["step_type"].as_i64().unwrap();
        let status = row["status"].as_i64().unwrap();
        let payload = row["payload_hex"].as_str().map(decode_hex);
        raw_steps.push(step(idx, step_type, status, payload));

        let exp = row["expect"].clone();
        match step_type {
            101 => expected_messages.push(exp),
            17 => expected_notices.push(exp),
            23 => expected_checkpoints.push(exp),
            other => panic!("unexpected step_type {other}"),
        }
    }

    let extras = decode_extras(&raw_steps).expect("decode all 14 rows");
    assert!(extras.decode_report.unknown.is_empty());

    let got_messages: Vec<Value> = extras
        .messages
        .iter()
        .map(|m| serde_json::to_value(m).unwrap())
        .collect();
    let got_notices: Vec<Value> = extras
        .notices
        .iter()
        .map(|n| serde_json::to_value(n).unwrap())
        .collect();
    let got_checkpoints: Vec<Value> = extras
        .checkpoints
        .iter()
        .map(|c| serde_json::to_value(c).unwrap())
        .collect();

    assert_eq!(got_messages, expected_messages);
    assert_eq!(got_notices, expected_notices);
    assert_eq!(got_checkpoints, expected_checkpoints);
}

// ---------- п.3: правило M (шаг 101) ----------

#[test]
fn p3_rule_m_null_and_missing_or_broken_114() {
    // 1. NULL step_payload -> Plain, content "", rest None
    let ex = decode_extras(&[step(11, 101, 3, None)]).expect("null payload");
    assert_eq!(
        ex.messages,
        vec![IncomingMessageInfo {
            step_idx: 11,
            kind: MessageKind::Plain,
            sender: None,
            recipient: None,
            title: None,
            content: String::new(),
            task: None,
        }]
    );
    assert!(ex.decode_report.unknown.is_empty());

    // 2. Top-level invalid protobuf -> Wire { step_idx, context: "step_payload" }
    assert_wire_err(
        decode_extras(&[step(12, 101, 3, Some(vec![0xFF]))]),
        12,
        "step_payload",
        "bad top-level protobuf",
    );

    // 3. No field 114 -> Plain, content ""
    let ex = decode_extras(&[msg_101(13, &[])]).expect("no 114");
    assert_eq!(
        ex.messages,
        vec![IncomingMessageInfo {
            step_idx: 13,
            kind: MessageKind::Plain,
            sender: None,
            recipient: None,
            title: None,
            content: String::new(),
            task: None,
        }]
    );

    // 4. Field 114 is varint -> Wire { step_idx, context: ".114" }
    assert_wire_err(
        decode_extras(&[msg_101(14, &[enc_var(114, 7)])]),
        14,
        ".114",
        "114 is varint",
    );

    // 4b. Field 114 invalid nested bytes -> Wire { step_idx, context: ".114" }
    assert_wire_err(
        decode_extras(&[msg_101(15, &[enc_len(114, &[0xFF])])]),
        15,
        ".114",
        "114 invalid nested",
    );

    // 5. Duplicate field 114 -> DuplicateField { step_idx, context: "step_payload", field_number: 114 }
    let valid_114 = enc_len(114, &enc_len(1, b"hdr"));
    assert_eq!(
        decode_extras(&[msg_101(16, &[valid_114.clone(), valid_114])]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 16,
            context: "step_payload",
            field_number: 114,
        })
    );

    // 6. Only .114.1 -> Plain, content == header
    let ex = decode_extras(&[msg_101_with_114(17, &[enc_len(1, b"legacy header text")])])
        .expect("only .114.1");
    assert_eq!(
        ex.messages,
        vec![IncomingMessageInfo {
            step_idx: 17,
            kind: MessageKind::Plain,
            sender: None,
            recipient: None,
            title: None,
            content: "legacy header text".to_string(),
            task: None,
        }]
    );

    // 7. Neither .114.1 nor .114.4 (e.g. only .114.3) -> Plain, content ""
    let ex = decode_extras(&[msg_101_with_114(18, &[enc_len(3, b"agent_message")])])
        .expect("neither .114.1 nor .114.4");
    assert_eq!(
        ex.messages,
        vec![IncomingMessageInfo {
            step_idx: 18,
            kind: MessageKind::Plain,
            sender: None,
            recipient: None,
            title: None,
            content: String::new(),
            task: None,
        }]
    );
}

#[test]
fn p3_rule_m_114_field_errors_and_duplicates() {
    let f4 = msg_114_4(Some(b"r"), Some(b"s"), Some(b"c"), &[]);

    // Duplicate .114.1
    assert_eq!(
        decode_extras(&[msg_101_with_114(
            20,
            &[enc_len(1, b"a"), enc_len(1, b"b"), enc_len(4, &f4)],
        )]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 20,
            context: ".114",
            field_number: 1,
        })
    );

    // Duplicate .114.3
    assert_eq!(
        decode_extras(&[msg_101_with_114(
            21,
            &[
                enc_len(3, b"agent_message"),
                enc_len(3, b"task_notification"),
                enc_len(4, &f4),
            ],
        )]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 21,
            context: ".114",
            field_number: 3,
        })
    );

    // Duplicate .114.4
    assert_eq!(
        decode_extras(&[msg_101_with_114(22, &[enc_len(4, &f4), enc_len(4, &f4)],)]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 22,
            context: ".114",
            field_number: 4,
        })
    );

    // .114.4 as varint -> Wire { context: ".114.4" }
    assert_wire_err(
        decode_extras(&[msg_101_with_114(23, &[enc_var(4, 1)])]),
        23,
        ".114.4",
        ".114.4 varint",
    );

    // .114.3 non-UTF-8 -> Wire { context: ".114" }
    assert_wire_err(
        decode_extras(&[msg_101_with_114(
            24,
            &[enc_len(3, &[0xFF, 0xFE]), enc_len(4, &f4)],
        )]),
        24,
        ".114",
        ".114.3 bad utf8",
    );

    // .114.1 wrong wire type -> Wire { context: ".114" }
    assert_wire_err(
        decode_extras(&[msg_101_with_114(25, &[enc_var(1, 9)])]),
        25,
        ".114",
        ".114.1 varint",
    );
}

#[test]
fn p3_rule_m_114_4_required_empty_utf8_and_title() {
    // Missing .2 (recipient)
    assert_eq!(
        decode_extras(&[msg_101_with_114(
            30,
            &[enc_len(4, &msg_114_4(None, Some(b"s"), Some(b"c"), &[]))],
        )]),
        Err(StepDecoderError::MissingField {
            step_idx: 30,
            context: ".114.4",
            field_number: 2,
        })
    );

    // Missing .3 (sender)
    assert_eq!(
        decode_extras(&[msg_101_with_114(
            31,
            &[enc_len(4, &msg_114_4(Some(b"r"), None, Some(b"c"), &[]))],
        )]),
        Err(StepDecoderError::MissingField {
            step_idx: 31,
            context: ".114.4",
            field_number: 3,
        })
    );

    // Missing .4 (content)
    assert_eq!(
        decode_extras(&[msg_101_with_114(
            32,
            &[enc_len(4, &msg_114_4(Some(b"r"), Some(b"s"), None, &[]))],
        )]),
        Err(StepDecoderError::MissingField {
            step_idx: 32,
            context: ".114.4",
            field_number: 4,
        })
    );

    // Empty "" in .2 -> EmptyStringField
    assert_eq!(
        decode_extras(&[msg_101_with_114(
            33,
            &[enc_len(
                4,
                &msg_114_4(Some(b""), Some(b"s"), Some(b"c"), &[])
            )],
        )]),
        Err(StepDecoderError::EmptyStringField {
            step_idx: 33,
            context: ".114.4",
            field_number: 2,
        })
    );

    // Empty "" in .3 -> EmptyStringField
    assert_eq!(
        decode_extras(&[msg_101_with_114(
            34,
            &[enc_len(
                4,
                &msg_114_4(Some(b"r"), Some(b""), Some(b"c"), &[])
            )],
        )]),
        Err(StepDecoderError::EmptyStringField {
            step_idx: 34,
            context: ".114.4",
            field_number: 3,
        })
    );

    // Empty "" in .4 -> allowed!
    let ex = decode_extras(&[msg_101_with_114(
        35,
        &[
            enc_len(3, b"agent_message"),
            enc_len(4, &msg_114_4(Some(b"r"), Some(b"s"), Some(b""), &[])),
        ],
    )])
    .expect("empty content allowed");
    assert_eq!(ex.messages[0].content, "");

    // Non-UTF-8 in .4 -> Wire { context: ".114.4" }
    assert_wire_err(
        decode_extras(&[msg_101_with_114(
            36,
            &[enc_len(
                4,
                &msg_114_4(Some(b"r"), Some(b"s"), Some(&[0x80, 0xFF]), &[]),
            )],
        )]),
        36,
        ".114.4",
        ".114.4.4 invalid utf8",
    );

    // Duplicate .2 / .3 / .4 inside .114.4
    assert_eq!(
        decode_extras(&[msg_101_with_114(
            37,
            &[enc_len(
                4,
                &msg_114_4(Some(b"r1"), Some(b"s"), Some(b"c"), &[enc_len(2, b"r2")],),
            )],
        )]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 37,
            context: ".114.4",
            field_number: 2,
        })
    );
    assert_eq!(
        decode_extras(&[msg_101_with_114(
            38,
            &[enc_len(
                4,
                &msg_114_4(Some(b"r"), Some(b"s1"), Some(b"c"), &[enc_len(3, b"s2")],),
            )],
        )]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 38,
            context: ".114.4",
            field_number: 3,
        })
    );
    assert_eq!(
        decode_extras(&[msg_101_with_114(
            39,
            &[enc_len(
                4,
                &msg_114_4(Some(b"r"), Some(b"s"), Some(b"c1"), &[enc_len(4, b"c2")],),
            )],
        )]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 39,
            context: ".114.4",
            field_number: 4,
        })
    );

    // .10 absent -> title: None
    let ex = decode_extras(&[msg_101_with_114(
        40,
        &[
            enc_len(3, b"agent_message"),
            enc_len(4, &msg_114_4(Some(b"r"), Some(b"s"), Some(b"c"), &[])),
        ],
    )])
    .unwrap();
    assert_eq!(ex.messages[0].title, None);

    // .10 present without .1 -> title: None
    let ex = decode_extras(&[msg_101_with_114(
        41,
        &[
            enc_len(3, b"agent_message"),
            enc_len(
                4,
                &msg_114_4(Some(b"r"), Some(b"s"), Some(b"c"), &[enc_len(10, &[])]),
            ),
        ],
    )])
    .unwrap();
    assert_eq!(ex.messages[0].title, None);

    // .10.1 = "" -> title: None
    let ex = decode_extras(&[msg_101_with_114(
        42,
        &[
            enc_len(3, b"agent_message"),
            enc_len(
                4,
                &msg_114_4(
                    Some(b"r"),
                    Some(b"s"),
                    Some(b"c"),
                    &[enc_len(10, &enc_len(1, b""))],
                ),
            ),
        ],
    )])
    .unwrap();
    assert_eq!(ex.messages[0].title, None);

    // .10.1 = "Hello" -> title: Some("Hello")
    let ex = decode_extras(&[msg_101_with_114(
        43,
        &[
            enc_len(3, b"agent_message"),
            enc_len(
                4,
                &msg_114_4(
                    Some(b"r"),
                    Some(b"s"),
                    Some(b"c"),
                    &[enc_len(10, &enc_len(1, b"Hello"))],
                ),
            ),
        ],
    )])
    .unwrap();
    assert_eq!(ex.messages[0].title.as_deref(), Some("Hello"));

    // Duplicate .10.1 -> DuplicateField { context: ".114.4.10", field_number: 1 }
    assert_eq!(
        decode_extras(&[msg_101_with_114(
            44,
            &[enc_len(
                4,
                &msg_114_4(
                    Some(b"r"),
                    Some(b"s"),
                    Some(b"c"),
                    &[enc_len(10, &cat(&[enc_len(1, b"a"), enc_len(1, b"b")]))],
                ),
            )],
        )]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 44,
            context: ".114.4.10",
            field_number: 1,
        })
    );

    // .10 wrong wire type -> Wire { context: ".114.4.10" }
    assert_wire_err(
        decode_extras(&[msg_101_with_114(
            45,
            &[enc_len(
                4,
                &msg_114_4(Some(b"r"), Some(b"s"), Some(b"c"), &[enc_var(10, 1)]),
            )],
        )]),
        45,
        ".114.4.10",
        ".114.4.10 varint",
    );
}

#[test]
fn p3_rule_m_message_kind_branches() {
    // agent_message with sender == "system" -> AgentMessage (not System!), task: None even if .12 exists
    let ex = decode_extras(&[msg_101_with_114(
        50,
        &[
            enc_len(3, b"agent_message"),
            enc_len(
                4,
                &msg_114_4(
                    Some(b"rec"),
                    Some(b"system"),
                    Some(b"body"),
                    &[task_call_chain(Some(b"c1"), Some(b"run_command"))],
                ),
            ),
        ],
    )])
    .unwrap();
    assert_eq!(ex.messages[0].kind, MessageKind::AgentMessage);
    assert_eq!(ex.messages[0].task, None);
    assert!(ex.decode_report.unknown.is_empty());

    // task_notification -> TaskNotification, task: Some(..)
    let ex = decode_extras(&[task_notif_step(51, "hello", None, None)]).unwrap();
    assert_eq!(ex.messages[0].kind, MessageKind::TaskNotification);
    assert!(ex.messages[0].task.is_some());

    // no kind_raw and sender == "system" -> System, task: None
    let ex = decode_extras(&[msg_101_with_114(
        52,
        &[enc_len(
            4,
            &msg_114_4(Some(b"rec"), Some(b"system"), Some(b"sys"), &[]),
        )],
    )])
    .unwrap();
    assert_eq!(ex.messages[0].kind, MessageKind::System);
    assert_eq!(ex.messages[0].task, None);
    assert!(ex.decode_report.unknown.is_empty());

    // no kind_raw and sender != "system" -> Other("")
    let ex = decode_extras(&[msg_101_with_114(
        53,
        &[enc_len(
            4,
            &msg_114_4(Some(b"rec"), Some(b"other-sender"), Some(b"txt"), &[]),
        )],
    )])
    .unwrap();
    assert_eq!(ex.messages[0].kind, MessageKind::Other(String::new()));
    assert_eq!(ex.messages[0].task, None);

    // kind_raw == "" even with sender == "system" -> Other("")
    let ex = decode_extras(&[msg_101_with_114(
        54,
        &[
            enc_len(3, b""),
            enc_len(
                4,
                &msg_114_4(Some(b"rec"), Some(b"system"), Some(b"txt"), &[]),
            ),
        ],
    )])
    .unwrap();
    assert_eq!(ex.messages[0].kind, MessageKind::Other(String::new()));

    // kind_raw == "custom_notice" -> Other("custom_notice")
    let ex = decode_extras(&[msg_101_with_114(
        55,
        &[
            enc_len(3, b"custom_notice"),
            enc_len(4, &msg_114_4(Some(b"rec"), Some(b"s"), Some(b"txt"), &[])),
        ],
    )])
    .unwrap();
    assert_eq!(
        ex.messages[0].kind,
        MessageKind::Other("custom_notice".to_string())
    );
}

#[test]
fn p3_rule_m_task_call_links_and_empty_or_duplicate() {
    // 1. Missing .12 -> call_id: None, tool_name: None
    let ex = decode_extras(&[task_notif_step(60, "plain", None, None)]).unwrap();
    assert_eq!(
        ex.messages[0].task,
        Some(TaskInfo {
            task_id: None,
            outcome: TaskOutcome::Unrecognized,
            call_id: None,
            tool_name: None,
            exit_code: None,
        })
    );

    // 2. .12 present without .1 -> None/None
    let ex = decode_extras(&[task_notif_step(61, "plain", Some(enc_len(12, &[])), None)]).unwrap();
    assert_eq!(ex.messages[0].task.as_ref().unwrap().call_id, None);
    assert_eq!(ex.messages[0].task.as_ref().unwrap().tool_name, None);

    // 3. .12.1 present without .3 -> None/None
    let ex = decode_extras(&[task_notif_step(
        62,
        "plain",
        Some(enc_len(12, &enc_len(1, &[]))),
        None,
    )])
    .unwrap();
    assert_eq!(ex.messages[0].task.as_ref().unwrap().call_id, None);
    assert_eq!(ex.messages[0].task.as_ref().unwrap().tool_name, None);

    // 4. Empty "" in call_id and tool_name -> None/None
    let ex = decode_extras(&[task_notif_step(
        63,
        "plain",
        Some(task_call_chain(Some(b""), Some(b""))),
        None,
    )])
    .unwrap();
    assert_eq!(ex.messages[0].task.as_ref().unwrap().call_id, None);
    assert_eq!(ex.messages[0].task.as_ref().unwrap().tool_name, None);

    // 5. Duplicate .12
    let chain = task_call_chain(Some(b"c1"), Some(b"run_command"));
    let f4_dup12 = msg_114_4(
        Some(b"r"),
        Some(b"s"),
        Some(b"plain"),
        &[chain.clone(), chain],
    );
    assert_eq!(
        decode_extras(&[msg_101_with_114(
            64,
            &[enc_len(3, b"task_notification"), enc_len(4, &f4_dup12)],
        )]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 64,
            context: ".114.4",
            field_number: 12,
        })
    );

    // 6. Duplicate .12.1
    let inner_1 = enc_len(1, &enc_len(3, &enc_len(1, b"c1")));
    assert_eq!(
        decode_extras(&[task_notif_step(
            65,
            "plain",
            Some(enc_len(12, &cat(&[inner_1.clone(), inner_1]))),
            None,
        )]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 65,
            context: ".114.4.12",
            field_number: 1,
        })
    );

    // 7. Duplicate .12.1.3
    let inner_3 = enc_len(3, &enc_len(1, b"c1"));
    assert_eq!(
        decode_extras(&[task_notif_step(
            66,
            "plain",
            Some(enc_len(12, &enc_len(1, &cat(&[inner_3.clone(), inner_3])),)),
            None,
        )]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 66,
            context: ".114.4.12.1",
            field_number: 3,
        })
    );

    // 8. Duplicate .1 / .2 inside .12.1.3
    assert_eq!(
        decode_extras(&[task_notif_step(
            67,
            "plain",
            Some(enc_len(
                12,
                &enc_len(
                    1,
                    &enc_len(3, &cat(&[enc_len(1, b"c1"), enc_len(1, b"c2")])),
                ),
            )),
            None,
        )]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 67,
            context: ".114.4.12.1.3",
            field_number: 1,
        })
    );
    assert_eq!(
        decode_extras(&[task_notif_step(
            68,
            "plain",
            Some(enc_len(
                12,
                &enc_len(
                    1,
                    &enc_len(3, &cat(&[enc_len(2, b"t1"), enc_len(2, b"t2")])),
                ),
            )),
            None,
        )]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 68,
            context: ".114.4.12.1.3",
            field_number: 2,
        })
    );

    // 9. Wrong wire types at each link
    assert_wire_err(
        decode_extras(&[task_notif_step(69, "plain", Some(enc_var(12, 1)), None)]),
        69,
        ".114.4.12",
        ".114.4.12 varint",
    );
    assert_wire_err(
        decode_extras(&[task_notif_step(
            70,
            "plain",
            Some(enc_len(12, &enc_var(1, 1))),
            None,
        )]),
        70,
        ".114.4.12.1",
        ".114.4.12.1 varint",
    );
    assert_wire_err(
        decode_extras(&[task_notif_step(
            71,
            "plain",
            Some(enc_len(12, &enc_len(1, &enc_var(3, 1)))),
            None,
        )]),
        71,
        ".114.4.12.1.3",
        ".114.4.12.1.3 varint",
    );
}

#[test]
fn p3_rule_m_task_outcome_and_exit_code() {
    let run_cmd = || Some(task_call_chain(Some(b"call-rc"), Some(b"run_command")));
    let other_tool = || Some(task_call_chain(Some(b"call-ot"), Some(b"view_file")));

    // 1. \r\n on first line for Finished & Canceled
    let ex = decode_extras(&[
        task_notif_step(
            80,
            "Task id \"t-fin\" finished with result:\r\nCommand exited with code 0.\r\n",
            run_cmd(),
            None,
        ),
        task_notif_step(
            81,
            "Task id \"t-can\" was canceled with result:\r\nCommand exited with code 2.\r\n",
            run_cmd(),
            None,
        ),
    ])
    .unwrap();
    assert_eq!(
        ex.messages[0].task,
        Some(TaskInfo {
            task_id: Some("t-fin".to_string()),
            outcome: TaskOutcome::Finished,
            call_id: Some("call-rc".to_string()),
            tool_name: Some("run_command".to_string()),
            exit_code: Some(0),
        })
    );
    assert_eq!(
        ex.messages[1].task,
        Some(TaskInfo {
            task_id: Some("t-can".to_string()),
            outcome: TaskOutcome::Canceled,
            call_id: Some("call-rc".to_string()),
            tool_name: Some("run_command".to_string()),
            exit_code: Some(2),
        })
    );

    // 2. Empty X ("")
    let ex = decode_extras(&[
        task_notif_step(
            82,
            "Task id \"\" finished with result:\nCommand exited with code 5.\n",
            run_cmd(),
            None,
        ),
        task_notif_step(
            83,
            "Task id \"\" was canceled with result:\nTool execution was canceled",
            run_cmd(),
            None,
        ),
    ])
    .unwrap();
    assert_eq!(
        ex.messages[0].task,
        Some(TaskInfo {
            task_id: Some(String::new()),
            outcome: TaskOutcome::Finished,
            call_id: Some("call-rc".to_string()),
            tool_name: Some("run_command".to_string()),
            exit_code: Some(5),
        })
    );
    assert_eq!(
        ex.messages[1].task,
        Some(TaskInfo {
            task_id: Some(String::new()),
            outcome: TaskOutcome::Canceled,
            call_id: Some("call-rc".to_string()),
            tool_name: Some("run_command".to_string()),
            exit_code: None,
        })
    );

    // 3. Extra char before/after template or quote inside X -> Unrecognized, task_id: None
    for (idx, bad_line) in [
        (
            84,
            " Task id \"x\" finished with result:\nCommand exited with code 1.",
        ),
        (
            85,
            "Task id \"x\" finished with result:!\nCommand exited with code 1.",
        ),
        (
            86,
            "Task id \"a\"b\" finished with result:\nCommand exited with code 1.",
        ),
        (
            87,
            "Task id \"x\" was canceled with result: extra\nCommand exited with code 1.",
        ),
    ] {
        let ex = decode_extras(&[task_notif_step(idx, bad_line, run_cmd(), None)]).unwrap();
        let t = ex.messages[0].task.as_ref().unwrap();
        assert_eq!(t.outcome, TaskOutcome::Unrecognized, "step {idx}");
        assert_eq!(t.task_id, None, "step {idx}");
        assert_eq!(t.exit_code, None, "step {idx}");
    }

    // 4. Text without \n: matching template -> Finished/Canceled with exit_code: None; non-matching -> Unrecognized
    let ex = decode_extras(&[
        task_notif_step(88, "Task id \"one\" finished with result:", run_cmd(), None),
        task_notif_step(
            89,
            "Task id \"two\" was canceled with result:",
            run_cmd(),
            None,
        ),
        task_notif_step(90, "No newline timer fired", run_cmd(), None),
    ])
    .unwrap();
    assert_eq!(
        ex.messages[0].task.as_ref().unwrap().outcome,
        TaskOutcome::Finished
    );
    assert_eq!(
        ex.messages[0].task.as_ref().unwrap().task_id.as_deref(),
        Some("one")
    );
    assert_eq!(ex.messages[0].task.as_ref().unwrap().exit_code, None);
    assert_eq!(
        ex.messages[1].task.as_ref().unwrap().outcome,
        TaskOutcome::Canceled
    );
    assert_eq!(
        ex.messages[1].task.as_ref().unwrap().task_id.as_deref(),
        Some("two")
    );
    assert_eq!(ex.messages[1].task.as_ref().unwrap().exit_code, None);
    assert_eq!(
        ex.messages[2].task.as_ref().unwrap().outcome,
        TaskOutcome::Unrecognized
    );
    assert_eq!(ex.messages[2].task.as_ref().unwrap().task_id, None);
    assert_eq!(ex.messages[2].task.as_ref().unwrap().exit_code, None);

    // 5. Other tool / Unrecognized: no exit_code even if rest contains exit code line or invalid exit code line
    let ex = decode_extras(&[
        task_notif_step(
            91,
            "Task id \"t\" finished with result:\nCommand exited with code 9.\n",
            other_tool(),
            None,
        ),
        task_notif_step(
            92,
            "Task id \"t\" finished with result:\nCommand exited with code bad.\n",
            other_tool(),
            None,
        ),
        task_notif_step(
            93,
            "Not recognized\nCommand exited with code bad.\n",
            run_cmd(),
            None,
        ),
    ])
    .unwrap();
    assert_eq!(ex.messages[0].task.as_ref().unwrap().exit_code, None);
    assert_eq!(ex.messages[1].task.as_ref().unwrap().exit_code, None);
    assert_eq!(ex.messages[2].task.as_ref().unwrap().exit_code, None);

    // 6. InvalidExitCode propagated with step_idx and call_id (or "" when call_id is absent)
    assert_eq!(
        decode_extras(&[task_notif_step(
            94,
            "Task id \"t\" finished with result:\nCommand exited with code nope.\n",
            run_cmd(),
            None,
        )]),
        Err(StepDecoderError::InvalidExitCode {
            step_idx: 94,
            call_id: "call-rc".to_string(),
            raw_line: "Command exited with code nope.".to_string(),
        })
    );
    assert_eq!(
        decode_extras(&[task_notif_step(
            95,
            "Task id \"t\" was canceled with result:\nCommand exited with code nope.\n",
            Some(task_call_chain(None, Some(b"run_command"))),
            None,
        )]),
        Err(StepDecoderError::InvalidExitCode {
            step_idx: 95,
            call_id: String::new(),
            raw_line: "Command exited with code nope.".to_string(),
        })
    );
}

// ---------- п.4: правила N (тип 17) и C (тип 23) ----------

#[test]
fn p4_rule_n_type_17_notice_and_errors() {
    // Happy path
    let ok_payload = cat(&[
        enc_var(1, 17),
        enc_len(24, &enc_len(3, &enc_len(2, b"stream interrupted"))),
    ]);
    let ex = decode_extras(&[step(100, 17, 3, Some(ok_payload))]).unwrap();
    assert_eq!(
        ex.notices,
        vec![SystemNoticeInfo {
            step_idx: 100,
            text: "stream interrupted".to_string(),
        }]
    );
    assert!(ex.decode_report.unknown.is_empty());

    // NULL
    assert_eq!(
        decode_extras(&[step(101, 17, 3, None)]),
        Err(StepDecoderError::MissingStepPayload {
            step_idx: 101,
            step_type: 17,
        })
    );

    // Missing 24 / .24.3 / .24.3.2
    assert_eq!(
        decode_extras(&[step(102, 17, 3, Some(enc_var(1, 17)))]),
        Err(StepDecoderError::MissingField {
            step_idx: 102,
            context: "step_payload",
            field_number: 24,
        })
    );
    assert_eq!(
        decode_extras(&[step(103, 17, 3, Some(enc_len(24, &[])))]),
        Err(StepDecoderError::MissingField {
            step_idx: 103,
            context: ".24",
            field_number: 3,
        })
    );
    assert_eq!(
        decode_extras(&[step(104, 17, 3, Some(enc_len(24, &enc_len(3, &[]))))]),
        Err(StepDecoderError::MissingField {
            step_idx: 104,
            context: ".24.3",
            field_number: 2,
        })
    );

    // Duplicates at each level
    let f24 = enc_len(24, &enc_len(3, &enc_len(2, b"x")));
    assert_eq!(
        decode_extras(&[step(105, 17, 3, Some(cat(&[f24.clone(), f24])))]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 105,
            context: "step_payload",
            field_number: 24,
        })
    );
    let f24_3 = enc_len(3, &enc_len(2, b"x"));
    assert_eq!(
        decode_extras(&[step(
            106,
            17,
            3,
            Some(enc_len(24, &cat(&[f24_3.clone(), f24_3]))),
        )]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 106,
            context: ".24",
            field_number: 3,
        })
    );
    assert_eq!(
        decode_extras(&[step(
            107,
            17,
            3,
            Some(enc_len(
                24,
                &enc_len(3, &cat(&[enc_len(2, b"a"), enc_len(2, b"b")])),
            )),
        )]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 107,
            context: ".24.3",
            field_number: 2,
        })
    );

    // Empty ""
    assert_eq!(
        decode_extras(&[step(
            108,
            17,
            3,
            Some(enc_len(24, &enc_len(3, &enc_len(2, b"")))),
        )]),
        Err(StepDecoderError::EmptyStringField {
            step_idx: 108,
            context: ".24.3",
            field_number: 2,
        })
    );

    // Wire errors
    assert_wire_err(
        decode_extras(&[step(109, 17, 3, Some(vec![0xFF]))]),
        109,
        "step_payload",
        "17 bad top",
    );
    assert_wire_err(
        decode_extras(&[step(110, 17, 3, Some(enc_var(24, 1)))]),
        110,
        ".24",
        "17 varint 24",
    );
    assert_wire_err(
        decode_extras(&[step(111, 17, 3, Some(enc_len(24, &enc_var(3, 1))))]),
        111,
        ".24.3",
        "17 varint .24.3",
    );
    assert_wire_err(
        decode_extras(&[step(
            112,
            17,
            3,
            Some(enc_len(24, &enc_len(3, &enc_len(2, &[0xFF])))),
        )]),
        112,
        ".24.3",
        "17 bad utf8 .24.3.2",
    );
}

#[test]
fn p4_rule_c_type_23_checkpoint_and_errors() {
    // Happy path
    let ok_payload = cat(&[
        enc_var(1, 23),
        enc_len(30, &enc_len(5, b"<summary>ok</summary>")),
    ]);
    let ex = decode_extras(&[step(200, 23, 3, Some(ok_payload))]).unwrap();
    assert_eq!(
        ex.checkpoints,
        vec![CheckpointInfo {
            step_idx: 200,
            summary: "<summary>ok</summary>".to_string(),
        }]
    );
    assert!(ex.decode_report.unknown.is_empty());

    // NULL
    assert_eq!(
        decode_extras(&[step(201, 23, 3, None)]),
        Err(StepDecoderError::MissingStepPayload {
            step_idx: 201,
            step_type: 23,
        })
    );

    // Missing 30 / .30.5
    assert_eq!(
        decode_extras(&[step(202, 23, 3, Some(enc_var(1, 23)))]),
        Err(StepDecoderError::MissingField {
            step_idx: 202,
            context: "step_payload",
            field_number: 30,
        })
    );
    assert_eq!(
        decode_extras(&[step(203, 23, 3, Some(enc_len(30, &[])))]),
        Err(StepDecoderError::MissingField {
            step_idx: 203,
            context: ".30",
            field_number: 5,
        })
    );

    // Duplicates
    let f30 = enc_len(30, &enc_len(5, b"s"));
    assert_eq!(
        decode_extras(&[step(204, 23, 3, Some(cat(&[f30.clone(), f30])))]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 204,
            context: "step_payload",
            field_number: 30,
        })
    );
    assert_eq!(
        decode_extras(&[step(
            205,
            23,
            3,
            Some(enc_len(30, &cat(&[enc_len(5, b"a"), enc_len(5, b"b")]))),
        )]),
        Err(StepDecoderError::DuplicateField {
            step_idx: 205,
            context: ".30",
            field_number: 5,
        })
    );

    // Empty ""
    assert_eq!(
        decode_extras(&[step(206, 23, 3, Some(enc_len(30, &enc_len(5, b""))))]),
        Err(StepDecoderError::EmptyStringField {
            step_idx: 206,
            context: ".30",
            field_number: 5,
        })
    );

    // Wire errors
    assert_wire_err(
        decode_extras(&[step(207, 23, 3, Some(vec![0xFF]))]),
        207,
        "step_payload",
        "23 bad top",
    );
    assert_wire_err(
        decode_extras(&[step(208, 23, 3, Some(enc_var(30, 1)))]),
        208,
        ".30",
        "23 varint 30",
    );
    assert_wire_err(
        decode_extras(&[step(209, 23, 3, Some(enc_len(30, &enc_len(5, &[0xFF]))))]),
        209,
        ".30",
        "23 bad utf8 .30.5",
    );
}

// ---------- п.5: правило U (отчёт о незнакомом) ----------

#[test]
fn p5_rule_u_unknown_step_type_and_non_extra_steps_empty() {
    let steps = vec![
        // Unknown step type with garbage payload -> not an error, fields not inspected
        step(1, 777, 3, Some(vec![0xFF, 0x00])),
        // Known step types 14, 15, 132 -> do not populate messages/notices/checkpoints
        step(2, 14, 3, None),             // NULL payload on 14 -> skipped
        step(3, 14, 3, Some(vec![0xFF])), // unparseable top-level on 14 -> skipped
        step(
            4,
            15,
            3,
            Some(cat(&[
                enc_var(1, 15),
                enc_var(4, 3),
                enc_len(5, b"meta"),
                enc_len(20, &enc_var(13, 1)), // .20.13 is known!
            ])),
        ),
        step(
            5,
            132,
            3,
            Some(cat(&[
                enc_var(1, 132),
                enc_var(4, 3),
                enc_len(5, b"meta"),
                enc_var(56, 1), // 56 is known on 132!
                enc_len(140, &cat(&[enc_var(1, 1), enc_len(2, b"x")])),
            ])),
        ),
    ];

    let ex = decode_extras(&steps).expect("rule u non-extra and unknown step");
    assert!(ex.messages.is_empty());
    assert!(ex.notices.is_empty());
    assert!(ex.checkpoints.is_empty());
    assert_eq!(
        ex.decode_report,
        DecodeReport {
            unknown: vec![UnknownItem {
                what: "step_type 777".to_string(),
                count: 1,
                first_step_idx: 1,
            }],
        }
    );
}

#[test]
fn p5_rule_u_known_and_unknown_top_and_nested_fields() {
    // All 6 known step types with unknown top-level fields + nested unknowns, plus unparseable nested
    let steps = vec![
        // 14: known 1,4,5,19; unknown 88
        step(
            10,
            14,
            3,
            Some(cat(&[
                enc_var(1, 14),
                enc_var(4, 3),
                enc_len(5, b"m"),
                enc_len(19, b"u"),
                enc_var(88, 1),
            ])),
        ),
        // 15: known 1,4,5,20; unknown top 89;
        // repeated .20: first is varint (unparseable as msg -> skipped),
        // second has invalid bytes (skipped),
        // third has known .20.{1,3,6,7,8,11,12,13,14} and unknown .20.99!
        step(
            11,
            15,
            3,
            Some(cat(&[
                enc_var(1, 15),
                enc_var(4, 3),
                enc_len(5, b"m"),
                enc_var(89, 1),
                enc_var(20, 7),
                enc_len(20, &[0xFF]),
                enc_len(
                    20,
                    &cat(&[
                        enc_len(1, b"r"),
                        enc_len(3, b"t"),
                        enc_var(6, 1),
                        enc_len(7, b"c"),
                        enc_len(8, b"r"),
                        enc_var(11, 1),
                        enc_var(12, 1),
                        enc_var(13, 1),
                        enc_var(14, 1),
                        enc_var(99, 1),
                    ]),
                ),
            ])),
        ),
        // 17: known 1,4,5,24; unknown top 90
        step(
            12,
            17,
            3,
            Some(cat(&[
                enc_var(1, 17),
                enc_var(4, 3),
                enc_len(5, b"m"),
                enc_len(24, &enc_len(3, &enc_len(2, b"err"))),
                enc_var(90, 1),
            ])),
        ),
        // 23: known 1,4,5,30; unknown top 91
        step(
            13,
            23,
            3,
            Some(cat(&[
                enc_var(1, 23),
                enc_var(4, 3),
                enc_len(5, b"m"),
                enc_len(30, &enc_len(5, b"sum")),
                enc_var(91, 1),
            ])),
        ),
        // 101: known top 1,4,5,114; unknown top 92;
        // inside .114: known 1,2,3,4; unknown .114.77;
        // inside .114.4: known 1,2,3,4,5,6,10,11,12; unknown .114.4.88
        step(
            14,
            101,
            3,
            Some(cat(&[
                enc_var(1, 101),
                enc_var(4, 3),
                enc_len(5, b"m"),
                enc_var(92, 1),
                enc_len(
                    114,
                    &cat(&[
                        enc_len(1, b"hdr"),
                        enc_len(2, b"sub"),
                        enc_len(3, b"agent_message"),
                        enc_var(77, 1),
                        enc_len(
                            4,
                            &cat(&[
                                enc_len(1, b"id"),
                                enc_len(2, b"rec"),
                                enc_len(3, b"snd"),
                                enc_len(4, b"body"),
                                enc_var(5, 1),
                                enc_len(6, b"ts"),
                                // Верификатор: .114.4.10 — вложенное сообщение (п.2.7 ТЗ); b"t" не разбирается.
                                enc_len(10, &enc_len(1, b"t")),
                                enc_var(11, 1),
                                enc_len(12, b"c"),
                                enc_var(88, 1),
                            ]),
                        ),
                    ]),
                ),
            ])),
        ),
        // 132: known top 1,4,5,31,56,133,140,147,148; unknown top 93;
        // .140: first unparseable varint (skipped), second has known 1,2 and unknown .140.55
        step(
            15,
            132,
            3,
            Some(cat(&[
                enc_var(1, 132),
                enc_var(4, 3),
                enc_len(5, b"m"),
                enc_var(31, 1),
                enc_var(56, 1),
                enc_var(133, 1),
                enc_var(147, 1),
                enc_var(148, 1),
                enc_var(93, 1),
                enc_var(140, 1),
                enc_len(
                    140,
                    &cat(&[enc_var(1, 1), enc_len(2, b"x"), enc_var(55, 1)]),
                ),
            ])),
        ),
    ];

    let ex = decode_extras(&steps).expect("rule u known/unknown");
    assert_eq!(
        ex.decode_report.unknown,
        vec![
            UnknownItem {
                what: "step_type 14 field .88".to_string(),
                count: 1,
                first_step_idx: 10,
            },
            UnknownItem {
                what: "step_type 15 field .20.99".to_string(),
                count: 1,
                first_step_idx: 11,
            },
            UnknownItem {
                what: "step_type 15 field .89".to_string(),
                count: 1,
                first_step_idx: 11,
            },
            UnknownItem {
                what: "step_type 17 field .90".to_string(),
                count: 1,
                first_step_idx: 12,
            },
            UnknownItem {
                what: "step_type 23 field .91".to_string(),
                count: 1,
                first_step_idx: 13,
            },
            UnknownItem {
                what: "step_type 101 field .114.4.88".to_string(),
                count: 1,
                first_step_idx: 14,
            },
            UnknownItem {
                what: "step_type 101 field .114.77".to_string(),
                count: 1,
                first_step_idx: 14,
            },
            UnknownItem {
                what: "step_type 101 field .92".to_string(),
                count: 1,
                first_step_idx: 14,
            },
            UnknownItem {
                what: "step_type 132 field .140.55".to_string(),
                count: 1,
                first_step_idx: 15,
            },
            UnknownItem {
                what: "step_type 132 field .93".to_string(),
                count: 1,
                first_step_idx: 15,
            },
        ]
    );
}

#[test]
fn p5_rule_u_message_kind_count_first_idx_and_sorting() {
    let steps = vec![
        // Step 5: Other("zeta"), repeated unknown field .99 twice within one step, and unknown .10
        // Tie-break at first_step_idx = 5: "message kind \"zeta\"" < "step_type 101 field .10" < "step_type 101 field .99"
        msg_101(
            5,
            &[
                enc_var(99, 1),
                enc_var(99, 2),
                enc_var(10, 1),
                enc_len(
                    114,
                    &cat(&[
                        enc_len(3, b"zeta"),
                        enc_len(4, &msg_114_4(Some(b"r"), Some(b"s"), Some(b"c1"), &[])),
                    ]),
                ),
            ],
        ),
        // Step 8: Other("") and again unknown .99 -> count for .99 becomes 2, first_step_idx stays 5
        msg_101(
            8,
            &[
                enc_var(99, 3),
                enc_len(
                    114,
                    &cat(&[enc_len(
                        4,
                        &msg_114_4(Some(b"r"), Some(b"other"), Some(b"c2"), &[]),
                    )]),
                ),
            ],
        ),
    ];

    let ex = decode_extras(&steps).expect("rule u count and sorting");
    assert_eq!(
        ex.decode_report.unknown,
        vec![
            UnknownItem {
                what: "message kind \"zeta\"".to_string(),
                count: 1,
                first_step_idx: 5,
            },
            UnknownItem {
                what: "step_type 101 field .10".to_string(),
                count: 1,
                first_step_idx: 5,
            },
            UnknownItem {
                what: "step_type 101 field .99".to_string(),
                count: 2,
                first_step_idx: 5,
            },
            UnknownItem {
                what: "message kind \"\"".to_string(),
                count: 1,
                first_step_idx: 8,
            },
        ]
    );
}

// ---------- п.6: реальные фикстуры .db ----------

#[test]
fn p6_open_session_db_from_path_matches_extras_golden() {
    let golden = read_json("extras_golden.json");
    let files = golden["files"].as_object().expect("files object");
    assert_eq!(files.len(), 6, "extras_golden.json must cover 6 fixtures");

    let tmp = TempDir::new("open_path");
    for id in std::iter::once(PARENT).chain(SUBS.iter().copied()) {
        let filename = format!("{id}.db");
        let copy_path = tmp.path().join(&filename);
        fs::copy(
            fixtures_dir().join("antigravity").join(&filename),
            &copy_path,
        )
        .unwrap();

        let dto = open_session_db_from_path(copy_path.to_str().unwrap())
            .unwrap_or_else(|e| panic!("open {filename}: {e:?}"));

        let exp = &files[&filename];
        assert_eq!(
            dto.parent_cascade_id.as_deref(),
            exp["parent_cascade_id"].as_str(),
            "{filename} parent_cascade_id"
        );
        assert_eq!(
            serde_json::to_value(&dto.extras).unwrap(),
            exp["extras"],
            "{filename} extras"
        );
    }
}

#[test]
fn p6_load_session_details_from_roots_matches_open_by_path_extras() {
    let golden = read_json("extras_golden.json");
    let files = golden["files"].as_object().expect("files object");

    let root = TempDir::new("roots");
    let conv = root.path().join("conversations");
    let subagents = root
        .path()
        .join("brain")
        .join(PARENT)
        .join(".system_generated")
        .join("subagents");
    fs::create_dir_all(&conv).unwrap();
    fs::create_dir_all(&subagents).unwrap();

    for id in std::iter::once(PARENT).chain(SUBS.iter().copied()) {
        fs::copy(
            fixtures_dir().join("antigravity").join(format!("{id}.db")),
            conv.join(format!("{id}.db")),
        )
        .unwrap();
    }
    for id in SUBS {
        fs::copy(
            fixtures_dir()
                .join("discovery_descriptors")
                .join(format!("{id}.json")),
            subagents.join(format!("{id}.json")),
        )
        .unwrap();
    }

    let roots = vec![root.path().to_path_buf()];
    for id in std::iter::once(PARENT).chain(SUBS.iter().copied()) {
        let via_roots = load_session_details_from_roots(&roots, id)
            .unwrap_or_else(|e| panic!("via_roots {id}: {e:?}"));
        let direct = open_session_db_from_path(conv.join(format!("{id}.db")).to_str().unwrap())
            .unwrap_or_else(|e| panic!("direct {id}: {e:?}"));

        assert_eq!(via_roots.extras, direct.extras, "{id} extras parity");
        assert_eq!(
            serde_json::to_value(&via_roots.extras).unwrap(),
            files[&format!("{id}.db")]["extras"],
            "{id} extras golden"
        );
    }
}
