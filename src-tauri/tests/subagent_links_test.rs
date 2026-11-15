//! Тесты шага 9.2 (связка оркестратор <-> саб-агенты). Написаны tester по docs/tasks/step_9.2_tz.md (п.6).
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU32, Ordering};

use antigravity_inspector_lib::domain::{DecodedStep, StepType, ToolCallInfo, ToolResultInfo};
use antigravity_inspector_lib::engine::extras_decoder::{IncomingMessageInfo, MessageKind};
use antigravity_inspector_lib::engine::subagent_links::{
    link_subagents, summarize_child_db, ChildReport, ChildSummary, LinkProblem, ParentInstruction,
    SubagentLink, SubagentLinks, UnlinkedReport,
};
use antigravity_inspector_lib::interfaces::session_ipc::{
    load_session_details_from_roots, open_session_db_from_path,
};
use serde_json::{json, Map, Value};

const PARENT_ID: &str = "7363ff4a-5f34-40b5-85c8-0b899c254816";
const SUB_IDS: [&str; 5] = [
    "1641be95-b9a3-48c2-8b8f-2b57efce3ab5",
    "4e1543fd-4ce5-4034-8430-ae487152a9f7",
    "809fe23d-dde9-4f82-b1d0-bb1fd5a48bff",
    "a82eeb88-6993-4ddc-b480-60184910fb1b",
    "f9c94f6c-6520-4766-a10f-9340f645b258",
];

fn repo_root() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .expect("CARGO_MANIFEST_DIR parent")
        .to_path_buf()
}

fn crate_fixtures_dir() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("tests")
        .join("fixtures")
}

fn repo_fixtures_dir() -> PathBuf {
    repo_root().join("tests").join("fixtures")
}

fn read_json_file(path: &Path) -> Value {
    let raw = fs::read_to_string(path).unwrap_or_else(|e| panic!("read {}: {e}", path.display()));
    serde_json::from_str(&raw).unwrap_or_else(|e| panic!("parse {}: {e}", path.display()))
}

fn decode_hex(hex: &str) -> Vec<u8> {
    assert_eq!(hex.len() % 2, 0, "hex length must be even");
    (0..hex.len())
        .step_by(2)
        .map(|i| u8::from_str_radix(&hex[i..i + 2], 16).expect("valid hex byte"))
        .collect()
}

static COUNTER: AtomicU32 = AtomicU32::new(0);

struct TempDir(PathBuf);

impl TempDir {
    fn new(tag: &str) -> Self {
        let n = COUNTER.fetch_add(1, Ordering::SeqCst);
        let dir = std::env::temp_dir().join(format!(
            "agi_subagent_links_{}_{}_{}",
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

    fn conv(&self) -> PathBuf {
        let p = self.0.join("conversations");
        fs::create_dir_all(&p).expect("mkdir conversations");
        p
    }

    fn subagents_dir(&self, parent: &str) -> PathBuf {
        let p = self
            .0
            .join("brain")
            .join(parent)
            .join(".system_generated")
            .join("subagents");
        fs::create_dir_all(&p).expect("mkdir subagents");
        p
    }
}

impl Drop for TempDir {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.0);
    }
}

fn path_str(p: &Path) -> String {
    p.to_str().expect("utf-8 path").to_string()
}

// ---------- хелперы сборки DecodedStep и IncomingMessageInfo ----------

fn obj(v: Value) -> Map<String, Value> {
    v.as_object().expect("json object").clone()
}

fn tool_call(call_id: &str, tool_name: &str, args: Value) -> ToolCallInfo {
    ToolCallInfo {
        call_id: call_id.to_string(),
        tool_name: tool_name.to_string(),
        arguments: obj(args),
    }
}

fn model_step(idx: i64, tool_calls: Vec<ToolCallInfo>) -> DecodedStep {
    DecodedStep {
        idx,
        step_type: StepType::ModelTurn,
        status: 3,
        user_prompt: None,
        thoughts: None,
        final_response: None,
        tool_calls,
        tool_result: None,
    }
}

fn result_step(idx: i64, call_id: &str, tool_name: &str, text: &str) -> DecodedStep {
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
            file_range: None,
        }),
    }
}

fn agent_msg(
    step_idx: i64,
    sender: Option<&str>,
    title: Option<&str>,
    content: &str,
) -> IncomingMessageInfo {
    IncomingMessageInfo {
        step_idx,
        kind: MessageKind::AgentMessage,
        sender: sender.map(str::to_string),
        recipient: Some("orch".to_string()),
        title: title.map(str::to_string),
        content: content.to_string(),
        task: None,
    }
}

fn missing_child_summary() -> ChildSummary {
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

// ---------- хелперы сборки SQLite и protobuf wire ----------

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

fn pb_bytes(field: u32, data: &[u8]) -> Vec<u8> {
    let mut out = enc_varint((u64::from(field) << 3) | 2);
    out.extend(enc_varint(data.len() as u64));
    out.extend_from_slice(data);
    out
}

fn blob_with_parents(parents: &[&str]) -> Vec<u8> {
    let mut b = pb_bytes(3, b"some-uuid");
    for p in parents {
        b.extend(pb_bytes(5, p.as_bytes()));
    }
    b.extend(pb_bytes(6, b"root"));
    b
}

fn encode_call_message(call_id: &str, tool_name: &str, args_json: &str) -> Vec<u8> {
    let mut m = pb_bytes(1, call_id.as_bytes());
    m.extend(pb_bytes(2, tool_name.as_bytes()));
    m.extend(pb_bytes(3, args_json.as_bytes()));
    m
}

fn encode_model_turn_invoke(call_id: &str, args_json: &str) -> Vec<u8> {
    let call = encode_call_message(call_id, "invoke_subagent", args_json);
    let msg_20 = pb_bytes(7, &call);
    pb_bytes(20, &msg_20)
}

fn encode_tool_result_invoke(call_id: &str, args_json: &str, text: &str) -> Vec<u8> {
    let call = encode_call_message(call_id, "invoke_subagent", args_json);
    let msg_5 = pb_bytes(4, &call);
    let msg_140_2 = pb_bytes(1, text.as_bytes());
    let msg_140 = pb_bytes(2, &msg_140_2);
    let mut top = pb_bytes(5, &msg_5);
    top.extend(pb_bytes(140, &msg_140));
    top
}

fn encode_incoming_agent_message(
    sender: &str,
    recipient: &str,
    title: Option<&str>,
    content: &str,
) -> Vec<u8> {
    let mut m4 = pb_bytes(2, recipient.as_bytes());
    m4.extend(pb_bytes(3, sender.as_bytes()));
    m4.extend(pb_bytes(4, content.as_bytes()));
    if let Some(t) = title {
        let m10 = pb_bytes(1, t.as_bytes());
        m4.extend(pb_bytes(10, &m10));
    }
    let mut m114 = pb_bytes(3, b"agent_message");
    m114.extend(pb_bytes(4, &m4));
    pb_bytes(114, &m114)
}

fn create_synth_db(
    path: &Path,
    cascade_id: &str,
    metadata_blob: &[u8],
    steps: &[(i64, i64, Option<Vec<u8>>)],
    gen_rows: &[(i64, &[u8])],
    exec_rows: &[(i64, &[u8])],
) {
    let _ = fs::remove_file(path);
    let c = rusqlite::Connection::open(path).expect("open sqlite");
    c.execute_batch(
        "CREATE TABLE trajectory_meta (trajectory_id TEXT, cascade_id TEXT, trajectory_type INT, source INT);
         CREATE TABLE trajectory_metadata_blob (id TEXT PRIMARY KEY, data BLOB);
         CREATE TABLE steps (idx INTEGER PRIMARY KEY, step_type INTEGER NOT NULL, status INTEGER NOT NULL, has_subtrajectory NUMERIC NOT NULL, metadata BLOB, error_details BLOB, permissions BLOB, task_details BLOB, render_info BLOB, step_payload BLOB, step_format INTEGER NOT NULL);
         CREATE TABLE gen_metadata (idx INTEGER PRIMARY KEY, data BLOB, size INTEGER NOT NULL);
         CREATE TABLE executor_metadata (idx INTEGER PRIMARY KEY, data BLOB);",
    )
    .expect("create schema");
    c.execute(
        "INSERT INTO trajectory_meta VALUES (?1, ?2, 4, 1)",
        rusqlite::params![format!("traj-{cascade_id}"), cascade_id],
    )
    .expect("insert trajectory_meta");
    c.execute(
        "INSERT INTO trajectory_metadata_blob VALUES ('main', ?1)",
        rusqlite::params![metadata_blob],
    )
    .expect("insert metadata_blob");
    for (idx, ty, payload) in steps {
        c.execute(
            "INSERT INTO steps VALUES (?1, ?2, 3, 0, NULL, NULL, NULL, NULL, NULL, ?3, 1)",
            rusqlite::params![idx, ty, payload],
        )
        .expect("insert step");
    }
    for (idx, data) in gen_rows {
        c.execute(
            "INSERT INTO gen_metadata VALUES (?1, ?2, ?3)",
            rusqlite::params![idx, data, data.len() as i64],
        )
        .expect("insert gen_metadata");
    }
    for (idx, data) in exec_rows {
        c.execute(
            "INSERT INTO executor_metadata VALUES (?1, ?2)",
            rusqlite::params![idx, data],
        )
        .expect("insert executor_metadata");
    }
}

// ---------- п.6.1: эталон links_real.json ----------

#[test]
fn p1_links_real_json_cases_match_expect() {
    let fixture = read_json_file(
        &crate_fixtures_dir()
            .join("subagents")
            .join("links_real.json"),
    );
    let cases = fixture["cases"].as_array().expect("cases array");
    assert!(cases.len() >= 3, "expected at least 3 real cases");

    for case in cases {
        let name = case["name"].as_str().expect("case name");
        let own_parent = case["own_parent"].as_str();
        let steps: Vec<DecodedStep> =
            serde_json::from_value(case["steps"].clone()).expect("decode steps");
        let messages: Vec<IncomingMessageInfo> =
            serde_json::from_value(case["messages"].clone()).expect("decode messages");

        let got = link_subagents(&steps, &messages, own_parent);
        let got_json = serde_json::to_value(&got).expect("serialize SubagentLinks");
        assert_eq!(got_json, case["expect"], "case {name} json mismatch");

        let expected: SubagentLinks =
            serde_json::from_value(case["expect"].clone()).expect("deserialize expect");
        assert_eq!(got, expected, "case {name} struct mismatch");
    }
}

// ---------- п.6.2: правило L ----------

#[test]
fn p2_1_and_2_invoke_shapes_batch_multi_calls_empty_strings_and_extra_keys() {
    // Два вызова в одном шаге: пакетный из 3 записей (разные опциональные поля + "" в ключах)
    // и одиночный (без Subagents, с лишними ключами).
    let steps = vec![
        model_step(
            10,
            vec![
                tool_call("other_call", "run_command", json!({"CommandLine": "echo 1"})),
                tool_call(
                    "call_batch",
                    "invoke_subagent",
                    json!({
                        "Subagents": [
                            {
                                "Prompt": "P1",
                                "Role": "R1",
                                "TypeName": "research",
                                "Model": "flash",
                                "Workspace": "branch",
                                "IgnoredNested": 999
                            },
                            {
                                "Prompt": "P2",
                                "Role": "R2",
                                "TypeName": "self"
                            },
                            {
                                "Prompt": "",
                                "Role": "",
                                "TypeName": "",
                                "Model": "",
                                "Workspace": ""
                            }
                        ],
                        "toolAction": "Spawning",
                        "toolSummary": "Batch spawn"
                    }),
                ),
                tool_call(
                    "call_single",
                    "invoke_subagent",
                    json!({
                        "Prompt": "Solo",
                        "Role": "Solo Role",
                        "TypeName": "browser",
                        "Model": "pro",
                        "Workspace": "share",
                        "ExtraTop": {"a": 1}
                    }),
                ),
            ],
        ),
        result_step(
            11,
            "call_single",
            "invoke_subagent",
            "Created the following subagent:\n{\"conversationId\": \"child-solo\"}",
        ),
        result_step(
            12,
            "call_batch",
            "invoke_subagent",
            "Created the following subagents:\n{\"conversationId\": \"c-0\"}\n{\"conversationId\": \"c-1\"}\n{\"conversationId\": \"c-2\"}",
        ),
    ];

    let got = link_subagents(&steps, &[], None);
    assert!(got.problems.is_empty(), "{:?}", got.problems);
    assert!(got.unlinked_reports.is_empty());
    assert_eq!(
        got.subagents,
        vec![
            SubagentLink {
                conversation_id: "c-0".to_string(),
                call_step_idx: 10,
                result_step_idx: 12,
                call_id: "call_batch".to_string(),
                batch_index: 0,
                prompt: Some("P1".to_string()),
                role: Some("R1".to_string()),
                type_name: Some("research".to_string()),
                model_requested: Some("flash".to_string()),
                workspace: Some("branch".to_string()),
                instructions: Vec::new(),
                reports: Vec::new(),
                kill_step_idx: None,
                child: None,
            },
            SubagentLink {
                conversation_id: "c-1".to_string(),
                call_step_idx: 10,
                result_step_idx: 12,
                call_id: "call_batch".to_string(),
                batch_index: 1,
                prompt: Some("P2".to_string()),
                role: Some("R2".to_string()),
                type_name: Some("self".to_string()),
                model_requested: None,
                workspace: None,
                instructions: Vec::new(),
                reports: Vec::new(),
                kill_step_idx: None,
                child: None,
            },
            SubagentLink {
                conversation_id: "c-2".to_string(),
                call_step_idx: 10,
                result_step_idx: 12,
                call_id: "call_batch".to_string(),
                batch_index: 2,
                prompt: Some(String::new()),
                role: Some(String::new()),
                type_name: Some(String::new()),
                model_requested: Some(String::new()),
                workspace: Some(String::new()),
                instructions: Vec::new(),
                reports: Vec::new(),
                kill_step_idx: None,
                child: None,
            },
            SubagentLink {
                conversation_id: "child-solo".to_string(),
                call_step_idx: 10,
                result_step_idx: 11,
                call_id: "call_single".to_string(),
                batch_index: 0,
                prompt: Some("Solo".to_string()),
                role: Some("Solo Role".to_string()),
                type_name: Some("browser".to_string()),
                model_requested: Some("pro".to_string()),
                workspace: Some("share".to_string()),
                instructions: Vec::new(),
                reports: Vec::new(),
                kill_step_idx: None,
                child: None,
            },
        ]
    );
}

#[test]
fn p2_2_bad_arguments_for_every_invalid_shape() {
    let invalid_cases: Vec<(i64, Value)> = vec![
        // Subagents не массив
        (1, json!({"Subagents": null})),
        (2, json!({"Subagents": "not-array"})),
        (3, json!({"Subagents": {"Prompt": "x"}})),
        (4, json!({"Subagents": 123})),
        // Subagents пустой массив
        (5, json!({"Subagents": []})),
        // Элемент Subagents не объект
        (6, json!({"Subagents": ["str"]})),
        (7, json!({"Subagents": [{"Prompt": "ok"}, 42]})),
        (8, json!({"Subagents": [null]})),
        // Каждый из 5 ключей не строка (в одиночном и пакетном виде)
        (9, json!({"Prompt": 123})),
        (10, json!({"Role": null})),
        (11, json!({"TypeName": true})),
        (12, json!({"Model": ["flash"]})),
        (13, json!({"Workspace": {"name": "branch"}})),
        (
            14,
            json!({"Subagents": [{"Prompt": "ok"}, {"Prompt": "ok", "Model": 7}]}),
        ),
    ];

    let mut steps = Vec::new();
    let mut expected_problems = Vec::new();
    for (idx, args) in &invalid_cases {
        let cid = format!("bad_{idx}");
        steps.push(model_step(
            *idx,
            vec![tool_call(&cid, "invoke_subagent", args.clone())],
        ));
        steps.push(result_step(
            idx + 100,
            &cid,
            "invoke_subagent",
            "{\"conversationId\": \"should-not-link\"}",
        ));
        expected_problems.push(LinkProblem {
            step_idx: *idx,
            code: "bad_arguments".to_string(),
        });
    }

    // Валидный вызов после всех битых обязан связаться
    steps.push(model_step(
        50,
        vec![tool_call(
            "ok_call",
            "invoke_subagent",
            json!({"Prompt": "ok", "Role": "R", "TypeName": "research"}),
        )],
    ));
    steps.push(result_step(
        51,
        "ok_call",
        "invoke_subagent",
        "{\"conversationId\": \"ok-child\"}",
    ));

    let got = link_subagents(&steps, &[], None);
    assert_eq!(got.problems, expected_problems);
    assert_eq!(got.subagents.len(), 1);
    assert_eq!(got.subagents[0].conversation_id, "ok-child");
}

#[test]
fn p2_3_result_matching_rules_and_recovery() {
    let steps = vec![
        // Ответ до вызова (idx 1 < 5)
        result_step(
            1,
            "c_early",
            "invoke_subagent",
            "{\"conversationId\": \"early-id\"}",
        ),
        // Ответ в том же idx (5 == 5)
        result_step(
            5,
            "c_same_idx",
            "invoke_subagent",
            "{\"conversationId\": \"same-id\"}",
        ),
        model_step(
            5,
            vec![
                // нет ответа вообще
                tool_call("c_missing", "invoke_subagent", json!({"Prompt": "m"})),
                // ответ только раньше
                tool_call("c_early", "invoke_subagent", json!({"Prompt": "e"})),
                // ответ в том же idx (строго > требуется)
                tool_call("c_same_idx", "invoke_subagent", json!({"Prompt": "s"})),
                // ответ с тем же call_id, но другим tool_name
                tool_call("c_wrong_tool", "invoke_subagent", json!({"Prompt": "w"})),
                // два подходящих ответа -> берётся первый (idx 8)
                tool_call("c_two_res", "invoke_subagent", json!({"Prompt": "two"})),
                // вызов без ответа не мешает следующему в том же шаге
                tool_call(
                    "c_after_missing",
                    "invoke_subagent",
                    json!({"Prompt": "ok"}),
                ),
            ],
        ),
        result_step(
            6,
            "c_wrong_tool",
            "send_message",
            "{\"conversationId\": \"wrong-tool-id\"}",
        ),
        result_step(
            8,
            "c_two_res",
            "invoke_subagent",
            "{\"conversationId\": \"first-winner\"}",
        ),
        result_step(
            9,
            "c_two_res",
            "invoke_subagent",
            "{\"conversationId\": \"second-ignored\"}",
        ),
        result_step(
            10,
            "c_after_missing",
            "invoke_subagent",
            "{\"conversationId\": \"recovered-id\"}",
        ),
    ];

    let got = link_subagents(&steps, &[], None);
    assert_eq!(
        got.problems,
        vec![
            LinkProblem {
                step_idx: 5,
                code: "no_result".to_string()
            },
            LinkProblem {
                step_idx: 5,
                code: "no_result".to_string()
            },
            LinkProblem {
                step_idx: 5,
                code: "no_result".to_string()
            },
            LinkProblem {
                step_idx: 5,
                code: "no_result".to_string()
            },
        ]
    );
    assert_eq!(got.subagents.len(), 2);
    assert_eq!(got.subagents[0].conversation_id, "first-winner");
    assert_eq!(got.subagents[0].result_step_idx, 8);
    assert_eq!(got.subagents[1].conversation_id, "recovered-id");
    assert_eq!(got.subagents[1].result_step_idx, 10);
}

#[test]
fn p2_4_result_id_formats_and_errors() {
    // 1. Валидные форматы из п.0.2 и п.2.4
    let old_multi = "Created the following subagents:\n{\n  \"conversationId\": \"id-1_A\",\n  \"workspaceUris\": []\n}\n{\n  \"conversationId\":  \"id_2-B\"\n}\n{\n  \"conversationId\"\t \r\n:\n \"Z9\"\n}";
    let new_single = "Created At: 2026-11-14T21:45:04+01:00\nCompleted At: 2026-11-14T21:45:07+01:00\nCreated the following subagent:\n{\n  \"conversationId\": \"new_fmt-01\",\n  \"logAbsoluteUri\": \"file:///x\"\n}\nThe subagent will send you a message when it has completed its task.";

    let valid_steps = vec![
        model_step(
            1,
            vec![
                tool_call(
                    "c_old",
                    "invoke_subagent",
                    json!({"Subagents": [{"Prompt": "1"}, {"Prompt": "2"}, {"Prompt": "3"}]}),
                ),
                tool_call("c_new", "invoke_subagent", json!({"Prompt": "new"})),
            ],
        ),
        result_step(2, "c_old", "invoke_subagent", old_multi),
        result_step(3, "c_new", "invoke_subagent", new_single),
    ];
    let got_valid = link_subagents(&valid_steps, &[], None);
    assert!(got_valid.problems.is_empty(), "{:?}", got_valid.problems);
    let ids: Vec<&str> = got_valid
        .subagents
        .iter()
        .map(|s| s.conversation_id.as_str())
        .collect();
    assert_eq!(ids, vec!["id-1_A", "id_2-B", "Z9", "new_fmt-01"]);

    // 2. Все нарушения формата id -> bad_result на шаге ответа
    let bad_texts = [
        // нет ':'
        "{\"conversationId\" \"abc\"}",
        // конец строки сразу после "conversationId"
        "{\"conversationId\"",
        // нет '"' после ':'
        "{\"conversationId\": 123}",
        // конец строки сразу после ':'
        "{\"conversationId\": ",
        // нет закрывающей '"'
        "{\"conversationId\": \"abc",
        // пустой id
        "{\"conversationId\": \"\"}",
        // недопустимые символы: '/', '.', ' ', не-ASCII
        "{\"conversationId\": \"abc/def\"}",
        "{\"conversationId\": \"abc.def\"}",
        "{\"conversationId\": \"abc def\"}",
        "{\"conversationId\": \"abcб\"}",
        // первое вхождение валидное, второе битое -> весь вызов пропускается
        "{\"conversationId\": \"ok1\"} {\"conversationId\": \"bad/2\"}",
    ];

    for (i, text) in bad_texts.iter().enumerate() {
        let call_step = (i as i64) * 2 + 10;
        let res_step = call_step + 1;
        let args = if text.contains("ok1") {
            json!({"Subagents": [{"Prompt": "a"}, {"Prompt": "b"}]})
        } else {
            json!({"Prompt": "x"})
        };
        let s = vec![
            model_step(call_step, vec![tool_call("c", "invoke_subagent", args)]),
            result_step(res_step, "c", "invoke_subagent", text),
        ];
        let got = link_subagents(&s, &[], None);
        assert!(got.subagents.is_empty(), "text={text}");
        assert_eq!(
            got.problems,
            vec![LinkProblem {
                step_idx: res_step,
                code: "bad_result".to_string(),
            }],
            "text={text}"
        );
    }

    // 3. no_ids (включая conversationId без кавычек)
    for text in ["", "nothing here", "{conversationId: \"abc\"}"] {
        let s = vec![
            model_step(
                1,
                vec![tool_call("c", "invoke_subagent", json!({"Prompt": "x"}))],
            ),
            result_step(2, "c", "invoke_subagent", text),
        ];
        let got = link_subagents(&s, &[], None);
        assert!(got.subagents.is_empty());
        assert_eq!(
            got.problems,
            vec![LinkProblem {
                step_idx: 2,
                code: "no_ids".to_string()
            }],
            "text={text}"
        );
    }

    // 4. count_mismatch в обе стороны: 1 запись и 2 id; 2 записи и 1 id
    let s_1_vs_2 = vec![
        model_step(
            1,
            vec![tool_call("c", "invoke_subagent", json!({"Prompt": "1"}))],
        ),
        result_step(
            2,
            "c",
            "invoke_subagent",
            "{\"conversationId\": \"a\"}\n{\"conversationId\": \"b\"}",
        ),
    ];
    let got_1_vs_2 = link_subagents(&s_1_vs_2, &[], None);
    assert!(got_1_vs_2.subagents.is_empty());
    assert_eq!(
        got_1_vs_2.problems,
        vec![LinkProblem {
            step_idx: 2,
            code: "count_mismatch".to_string()
        }]
    );

    let s_2_vs_1 = vec![
        model_step(
            1,
            vec![tool_call(
                "c",
                "invoke_subagent",
                json!({"Subagents": [{"Prompt": "1"}, {"Prompt": "2"}]}),
            )],
        ),
        result_step(2, "c", "invoke_subagent", "{\"conversationId\": \"a\"}"),
    ];
    let got_2_vs_1 = link_subagents(&s_2_vs_1, &[], None);
    assert!(got_2_vs_1.subagents.is_empty());
    assert_eq!(
        got_2_vs_1.problems,
        vec![LinkProblem {
            step_idx: 2,
            code: "count_mismatch".to_string()
        }]
    );
}

#[test]
fn p2_5_duplicate_child_across_calls_and_within_batch() {
    let steps = vec![
        // Пакет из 3 записей с дублем внутри одного вызова: [dup-a, dup-a, uniq-b]
        model_step(
            1,
            vec![tool_call(
                "c_batch",
                "invoke_subagent",
                json!({
                    "Subagents": [
                        {"Prompt": "first"},
                        {"Prompt": "dup inside batch"},
                        {"Prompt": "third"}
                    ]
                }),
            )],
        ),
        result_step(
            2,
            "c_batch",
            "invoke_subagent",
            "{\"conversationId\": \"dup-a\"}\n{\"conversationId\": \"dup-a\"}\n{\"conversationId\": \"uniq-b\"}",
        ),
        // Второй вызов с уже связанным dup-a и новым uniq-c
        model_step(
            3,
            vec![tool_call(
                "c_second",
                "invoke_subagent",
                json!({
                    "Subagents": [
                        {"Prompt": "dup across calls"},
                        {"Prompt": "new c"}
                    ]
                }),
            )],
        ),
        result_step(
            4,
            "c_second",
            "invoke_subagent",
            "{\"conversationId\": \"dup-a\"}\n{\"conversationId\": \"uniq-c\"}",
        ),
    ];

    let got = link_subagents(&steps, &[], None);
    assert_eq!(
        got.problems,
        vec![
            LinkProblem {
                step_idx: 2,
                code: "duplicate_child".to_string()
            },
            LinkProblem {
                step_idx: 4,
                code: "duplicate_child".to_string()
            },
        ]
    );
    assert_eq!(got.subagents.len(), 3);
    assert_eq!(got.subagents[0].conversation_id, "dup-a");
    assert_eq!(got.subagents[0].batch_index, 0);
    assert_eq!(got.subagents[0].prompt.as_deref(), Some("first"));

    // Третья запись из пакета сохранила batch_index = 2
    assert_eq!(got.subagents[1].conversation_id, "uniq-b");
    assert_eq!(got.subagents[1].batch_index, 2);
    assert_eq!(got.subagents[1].prompt.as_deref(), Some("third"));

    assert_eq!(got.subagents[2].conversation_id, "uniq-c");
    assert_eq!(got.subagents[2].batch_index, 1);
}

#[test]
fn p2_6_send_message_instructions_and_bad_arguments() {
    let steps = vec![
        model_step(
            1,
            vec![tool_call("c1", "invoke_subagent", json!({"Prompt": "p"}))],
        ),
        result_step(
            2,
            "c1",
            "invoke_subagent",
            "{\"conversationId\": \"sub-1\"}",
        ),
        model_step(
            3,
            vec![
                tool_call(
                    "sm_ok1",
                    "send_message",
                    json!({"Recipient": "sub-1", "Message": "msg 1"}),
                ),
                tool_call(
                    "sm_foreign",
                    "send_message",
                    json!({"Recipient": "not-a-linked-sub", "Message": "ignore"}),
                ),
            ],
        ),
        model_step(
            4,
            vec![
                tool_call(
                    "sm_ok2",
                    "send_message",
                    json!({"Recipient": "sub-1", "Message": "msg 2"}),
                ),
                // bad_arguments на Recipient и Message (отсутствие и не-строка)
                tool_call("sm_bad1", "send_message", json!({"Message": "no rec"})),
                tool_call(
                    "sm_bad2",
                    "send_message",
                    json!({"Recipient": 42, "Message": "int rec"}),
                ),
                tool_call("sm_bad3", "send_message", json!({"Recipient": "sub-1"})),
                tool_call(
                    "sm_bad4",
                    "send_message",
                    json!({"Recipient": "sub-1", "Message": null}),
                ),
            ],
        ),
    ];

    let got = link_subagents(&steps, &[], None);
    assert_eq!(got.subagents.len(), 1);
    assert_eq!(
        got.subagents[0].instructions,
        vec![
            ParentInstruction {
                step_idx: 3,
                text: "msg 1".to_string(),
            },
            ParentInstruction {
                step_idx: 4,
                text: "msg 2".to_string(),
            },
        ]
    );
    assert_eq!(
        got.problems,
        vec![
            LinkProblem {
                step_idx: 4,
                code: "bad_arguments".to_string()
            },
            LinkProblem {
                step_idx: 4,
                code: "bad_arguments".to_string()
            },
            LinkProblem {
                step_idx: 4,
                code: "bad_arguments".to_string()
            },
            LinkProblem {
                step_idx: 4,
                code: "bad_arguments".to_string()
            },
        ]
    );
}

#[test]
fn p2_6_manage_subagents_kill_kill_all_list_and_errors() {
    let steps = vec![
        // kill_all ДО запуска не должен подействовать
        model_step(
            1,
            vec![tool_call(
                "ms_early",
                "manage_subagents",
                json!({"Action": "kill_all"}),
            )],
        ),
        model_step(
            2,
            vec![tool_call(
                "c12",
                "invoke_subagent",
                json!({"Subagents": [{"Prompt": "1"}, {"Prompt": "2"}]}),
            )],
        ),
        // kill в шаге самого запуска (до ответа) — не действует
        model_step(
            3,
            vec![tool_call(
                "ms_before_res",
                "manage_subagents",
                json!({"Action": "kill", "ConversationIds": ["s1", "s2"]}),
            )],
        ),
        // ответ на запуск + kill в том же step_idx (4 < 4 ложно) — не действует
        result_step(
            4,
            "c12",
            "invoke_subagent",
            "{\"conversationId\": \"s1\"}\n{\"conversationId\": \"s2\"}",
        ),
        model_step(
            4,
            vec![tool_call(
                "ms_same_idx",
                "manage_subagents",
                json!({"Action": "kill", "ConversationIds": ["s1"]}),
            )],
        ),
        // Позже запускаем третьего саба s3 (ответ на шаге 8)
        model_step(
            5,
            vec![
                tool_call("c3", "invoke_subagent", json!({"Prompt": "3"})),
                // list — без эффекта
                tool_call("ms_list", "manage_subagents", json!({"Action": "list"})),
                // kill нескольких id (s1, чужой, s2) + s3 (его ответ ещё на шаге 8 -> не убьётся!)
                tool_call(
                    "ms_kill1",
                    "manage_subagents",
                    json!({"Action": "kill", "ConversationIds": ["s1", "foreign", "s2", "s3"]}),
                ),
            ],
        ),
        result_step(8, "c3", "invoke_subagent", "{\"conversationId\": \"s3\"}"),
        // Повторное убийство: kill s1 и kill_all на шаге 9
        // s1 и s2 сохраняют kill_step_idx = 5, а s3 получает 9!
        model_step(
            9,
            vec![
                tool_call(
                    "ms_kill2",
                    "manage_subagents",
                    json!({"Action": "kill", "ConversationIds": ["s1"]}),
                ),
                tool_call(
                    "ms_kill_all",
                    "manage_subagents",
                    json!({"Action": "kill_all"}),
                ),
                // bad_arguments на Action и ConversationIds
                tool_call("ms_bad_act_miss", "manage_subagents", json!({})),
                tool_call(
                    "ms_bad_act_type",
                    "manage_subagents",
                    json!({"Action": 123}),
                ),
                tool_call(
                    "ms_bad_ids_miss",
                    "manage_subagents",
                    json!({"Action": "kill"}),
                ),
                tool_call(
                    "ms_bad_ids_type",
                    "manage_subagents",
                    json!({"Action": "kill", "ConversationIds": "s1"}),
                ),
                tool_call(
                    "ms_bad_ids_elem",
                    "manage_subagents",
                    json!({"Action": "kill", "ConversationIds": ["s1", 42]}),
                ),
            ],
        ),
    ];

    let got = link_subagents(&steps, &[], None);
    assert_eq!(got.subagents.len(), 3);
    assert_eq!(got.subagents[0].conversation_id, "s1");
    assert_eq!(got.subagents[0].kill_step_idx, Some(5));
    assert_eq!(got.subagents[1].conversation_id, "s2");
    assert_eq!(got.subagents[1].kill_step_idx, Some(5));
    assert_eq!(got.subagents[2].conversation_id, "s3");
    assert_eq!(got.subagents[2].kill_step_idx, Some(9));

    assert_eq!(
        got.problems,
        vec![
            LinkProblem {
                step_idx: 9,
                code: "bad_arguments".to_string()
            };
            5
        ]
    );
}

#[test]
fn p2_7_reports_linking_own_parent_and_kinds() {
    let steps = vec![
        model_step(
            1,
            vec![tool_call("c", "invoke_subagent", json!({"Prompt": "p"}))],
        ),
        result_step(2, "c", "invoke_subagent", "{\"conversationId\": \"sub-a\"}"),
    ];

    let messages = vec![
        // own_parent -> пропуск
        agent_msg(0, Some("my-parent"), Some("Task"), "do work"),
        // отчёт связанного саба (с title и без title)
        agent_msg(5, Some("sub-a"), Some("From sub-a"), "part 1"),
        agent_msg(7, Some("sub-a"), None, "part 2"),
        // не AgentMessage (все 4 вида) — игнорируются даже с sender = sub-a или stranger
        IncomingMessageInfo {
            step_idx: 8,
            kind: MessageKind::TaskNotification,
            sender: Some("sub-a".to_string()),
            recipient: None,
            title: Some("TN".to_string()),
            content: "tn".to_string(),
            task: None,
        },
        IncomingMessageInfo {
            step_idx: 9,
            kind: MessageKind::System,
            sender: Some("system".to_string()),
            recipient: None,
            title: None,
            content: "sys".to_string(),
            task: None,
        },
        IncomingMessageInfo {
            step_idx: 10,
            kind: MessageKind::Plain,
            sender: Some("stranger".to_string()),
            recipient: None,
            title: None,
            content: "plain".to_string(),
            task: None,
        },
        IncomingMessageInfo {
            step_idx: 11,
            kind: MessageKind::Other("custom_kind".to_string()),
            sender: None,
            recipient: None,
            title: Some("Other".to_string()),
            content: "other".to_string(),
            task: None,
        },
        // чужой отправитель -> unlinked_reports
        agent_msg(12, Some("stranger"), Some("Unknown"), "hi"),
        // sender == None -> unlinked_reports
        agent_msg(13, None, None, "anon"),
    ];

    let got = link_subagents(&steps, &messages, Some("my-parent"));
    assert!(got.problems.is_empty());
    assert_eq!(got.subagents.len(), 1);
    assert_eq!(
        got.subagents[0].reports,
        vec![
            ChildReport {
                step_idx: 5,
                title: Some("From sub-a".to_string()),
                content: "part 1".to_string(),
            },
            ChildReport {
                step_idx: 7,
                title: None,
                content: "part 2".to_string(),
            },
        ]
    );
    assert_eq!(
        got.unlinked_reports,
        vec![
            UnlinkedReport {
                step_idx: 12,
                sender: Some("stranger".to_string()),
                title: Some("Unknown".to_string()),
            },
            UnlinkedReport {
                step_idx: 13,
                sender: None,
                title: None,
            },
        ]
    );
}

#[test]
fn p2_8_problems_sorting_and_child_always_none() {
    // В шаге 10 возникают сначала no_result, потом duplicate_child? Нет:
    // на шаге 10: call_1 (no_result -> step 10), call_2 (bad_arguments -> step 10),
    // call_3 (валидный, но ответ на шаге 12 -> no_ids на шаге 12).
    // А на шаге 11 (второй обход): send_message (bad_arguments -> step 11).
    let steps = vec![
        model_step(
            10,
            vec![
                tool_call("c_no_res", "invoke_subagent", json!({"Prompt": "1"})),
                tool_call("c_bad_args", "invoke_subagent", json!({"Prompt": 123})),
                tool_call("c_no_ids", "invoke_subagent", json!({"Prompt": "2"})),
                tool_call("c_ok", "invoke_subagent", json!({"Prompt": "ok"})),
            ],
        ),
        model_step(
            11,
            vec![tool_call("sm_bad", "send_message", json!({"Recipient": 1}))],
        ),
        result_step(12, "c_no_ids", "invoke_subagent", "empty"),
        result_step(
            13,
            "c_ok",
            "invoke_subagent",
            "{\"conversationId\": \"ok-1\"}",
        ),
    ];

    let got = link_subagents(&steps, &[], None);
    assert_eq!(got.subagents.len(), 1);
    assert_eq!(got.subagents[0].child, None);
    assert_eq!(
        got.problems,
        vec![
            // На шаге 10 "bad_arguments" < "no_result" (хотя no_result встретился первым)
            LinkProblem {
                step_idx: 10,
                code: "bad_arguments".to_string(),
            },
            LinkProblem {
                step_idx: 10,
                code: "no_result".to_string(),
            },
            // Шаг 11 из второго обхода идёт раньше шага 12 из первого обхода
            LinkProblem {
                step_idx: 11,
                code: "bad_arguments".to_string(),
            },
            LinkProblem {
                step_idx: 12,
                code: "no_ids".to_string(),
            },
        ]
    );
}

// ---------- п.6.3: правило S (summarize_child_db) ----------

#[test]
fn p3_summarize_child_db_normal_with_real_telemetry_rows() {
    let tel_fixture = read_json_file(
        &repo_fixtures_dir()
            .join("telemetry")
            .join("telemetry_rows.json"),
    );
    // gen_metadata[3] = 7423b335 #28 ("Gemini 3.8 Flash (High)")
    // gen_metadata[2] = 59203904 #45 ("Gemini 4 Hydrogen (High)")
    let gen_a = decode_hex(tel_fixture["gen_metadata"][3]["hex"].as_str().unwrap());
    let gen_b = decode_hex(tel_fixture["gen_metadata"][2]["hex"].as_str().unwrap());
    // executor_metadata[1] = 7363ff4a #0 (termination_reason = 4 -> EXECUTOR_TERMINATION_REASON_NO_TOOL_CALL)
    // executor_metadata[0] = ad874d40 #6 (termination_reason = 2 -> EXECUTOR_TERMINATION_REASON_USER_CANCELED)
    let exec_0 = decode_hex(tel_fixture["executor_metadata"][1]["hex"].as_str().unwrap());
    let exec_1 = decode_hex(tel_fixture["executor_metadata"][0]["hex"].as_str().unwrap());

    let tmp = TempDir::new("s_normal");
    let db_path = tmp.path().join("child.db");
    // Намеренно кладём step_type=15 без step_payload — decode_steps бы упал,
    // что доказывает: summarize_child_db шаги не декодирует (п.3 ТЗ).
    create_synth_db(
        &db_path,
        "child-1",
        &blob_with_parents(&["parent-session-123"]),
        &[(0, 14, None), (2, 15, None), (5, 15, None)],
        &[(0, &gen_a), (1, &gen_b)],
        &[(0, &exec_0), (1, &exec_1)],
    );

    let summary = summarize_child_db(&db_path);
    assert_eq!(
        summary,
        ChildSummary {
            db_found: true,
            parent_cascade_id: Some("parent-session-123".to_string()),
            step_count: 3,
            last_step_idx: Some(5),
            models: vec![
                "Gemini 3.8 Flash (High)".to_string(),
                "Gemini 4 Hydrogen (High)".to_string(),
            ],
            last_termination: Some("EXECUTOR_TERMINATION_REASON_USER_CANCELED".to_string()),
            error: None,
        }
    );
}

#[test]
fn p3_summarize_child_db_empty_steps_and_telemetry() {
    let tmp = TempDir::new("s_empty");
    let db_path = tmp.path().join("empty.db");
    create_synth_db(
        &db_path,
        "empty-child",
        &blob_with_parents(&[]),
        &[],
        &[],
        &[],
    );

    let summary = summarize_child_db(&db_path);
    assert_eq!(
        summary,
        ChildSummary {
            db_found: true,
            parent_cascade_id: None,
            step_count: 0,
            last_step_idx: None,
            models: Vec::new(),
            last_termination: None,
            error: None,
        }
    );
}

#[test]
fn p3_summarize_child_db_non_sqlite_is_db_error() {
    let tmp = TempDir::new("s_nonsqlite");
    let db_path = tmp.path().join("bad.db");
    fs::write(&db_path, b"this is not a sqlite database").unwrap();

    let summary = summarize_child_db(&db_path);
    assert!(summary.db_found);
    assert_eq!(summary.parent_cascade_id, None);
    assert_eq!(summary.step_count, 0);
    assert_eq!(summary.last_step_idx, None);
    assert!(summary.models.is_empty());
    assert_eq!(summary.last_termination, None);
    let err = summary.error.expect("expected db error");
    assert_eq!(err.code, "db");
    assert!(!err.message.is_empty());
}

#[test]
fn p3_summarize_child_db_duplicate_parent_field_is_identity_error() {
    let tmp = TempDir::new("s_dup_identity");
    let db_path = tmp.path().join("dup_parent.db");
    create_synth_db(
        &db_path,
        "dup-child",
        &blob_with_parents(&["p1", "p2"]),
        &[],
        &[],
        &[],
    );

    let summary = summarize_child_db(&db_path);
    assert!(summary.db_found);
    assert_eq!(summary.parent_cascade_id, None);
    assert_eq!(summary.step_count, 0);
    assert_eq!(summary.last_step_idx, None);
    assert!(summary.models.is_empty());
    assert_eq!(summary.last_termination, None);
    let err = summary.error.expect("expected identity error");
    assert_eq!(err.code, "identity");
    assert!(
        err.message.contains("duplicate field 5"),
        "unexpected message: {}",
        err.message
    );
}

// ---------- п.6.4: IPC (open_session_db_from_path и load_session_details_from_roots) ----------

#[test]
fn p4_ipc_all_real_fixtures_match_ipc_golden_by_path_and_roots() {
    let golden = read_json_file(
        &crate_fixtures_dir()
            .join("subagents")
            .join("ipc_golden.json"),
    );
    let antigravity_dir = repo_fixtures_dir().join("antigravity");

    // 1. По пути (open_session_db_from_path) для всех 6 фикстур
    let all_ids: Vec<&str> = std::iter::once(PARENT_ID)
        .chain(SUB_IDS.iter().copied())
        .collect();
    for id in &all_ids {
        let db_file = antigravity_dir.join(format!("{id}.db"));
        let dto = open_session_db_from_path(&path_str(&db_file))
            .unwrap_or_else(|e| panic!("open {id}: {e:?}"));
        let expected_json = &golden["files"][format!("{id}.db")]["subagents"];
        assert!(!expected_json.is_null(), "missing golden entry for {id}.db");
        assert_eq!(
            serde_json::to_value(&dto.subagents).unwrap(),
            *expected_json,
            "open_session_db_from_path subagents mismatch for {id}"
        );
        for link in &dto.subagents.subagents {
            assert!(
                link.child.is_some(),
                "IPC must populate child for {}",
                link.conversation_id
            );
        }
    }

    // 2. Через корни (load_session_details_from_roots) на копиях в temp/conversations
    let tmp = TempDir::new("ipc_roots_all");
    let conv = tmp.conv();
    for id in &all_ids {
        fs::copy(
            antigravity_dir.join(format!("{id}.db")),
            conv.join(format!("{id}.db")),
        )
        .unwrap();
    }
    let roots = vec![tmp.path().to_path_buf()];
    for id in &all_ids {
        let dto = load_session_details_from_roots(&roots, id)
            .unwrap_or_else(|e| panic!("load_from_roots {id}: {e:?}"));
        let expected_json = &golden["files"][format!("{id}.db")]["subagents"];
        assert_eq!(
            serde_json::to_value(&dto.subagents).unwrap(),
            *expected_json,
            "load_session_details_from_roots subagents mismatch for {id}"
        );
    }
}

#[test]
fn p4_ipc_missing_some_children_sets_db_found_false() {
    let antigravity_dir = repo_fixtures_dir().join("antigravity");
    let golden = read_json_file(
        &crate_fixtures_dir()
            .join("subagents")
            .join("ipc_golden.json"),
    );
    let expected_parent: SubagentLinks =
        serde_json::from_value(golden["files"][format!("{PARENT_ID}.db")]["subagents"].clone())
            .unwrap();

    let tmp = TempDir::new("ipc_missing_subs");
    let conv = tmp.conv();
    // Копируем только родителя и одного саба (SUB_IDS[0]); остальных 4 не копируем.
    fs::copy(
        antigravity_dir.join(format!("{PARENT_ID}.db")),
        conv.join(format!("{PARENT_ID}.db")),
    )
    .unwrap();
    fs::copy(
        antigravity_dir.join(format!("{}.db", SUB_IDS[0])),
        conv.join(format!("{}.db", SUB_IDS[0])),
    )
    .unwrap();
    // Под именем SUB_IDS[1].db создаём каталог, а не файл — is_file() == false -> не найден
    fs::create_dir_all(conv.join(format!("{}.db", SUB_IDS[1]))).unwrap();

    // По пути:
    let dto_path = open_session_db_from_path(&path_str(&conv.join(format!("{PARENT_ID}.db"))))
        .expect("open parent");
    assert_eq!(dto_path.subagents.subagents.len(), 5);
    for link in &dto_path.subagents.subagents {
        let child = link.child.as_ref().expect("child must be Some");
        if link.conversation_id == SUB_IDS[0] {
            let exp_link = expected_parent
                .subagents
                .iter()
                .find(|l| l.conversation_id == SUB_IDS[0])
                .unwrap();
            assert_eq!(child, exp_link.child.as_ref().unwrap());
        } else {
            assert_eq!(child, &missing_child_summary(), "{}", link.conversation_id);
        }
    }

    // Удаляем мешающий каталог SUB_IDS[1].db, добавляем дескриптор для SUB_IDS[3] без db_path
    fs::remove_dir_all(conv.join(format!("{}.db", SUB_IDS[1]))).unwrap();
    fs::write(
        tmp.subagents_dir(PARENT_ID).join(format!("{}.json", SUB_IDS[3])),
        format!(
            "{{\"conversationId\":\"{}\",\"subagentDescriptor\":{{\"typeName\":\"research\",\"role\":\"R\"}},\"state\":\"SUBAGENT_STATE_ALIVE\",\"spawnStepIndex\":18}}",
            SUB_IDS[3]
        ),
    )
    .unwrap();

    let dto_roots =
        load_session_details_from_roots(&[tmp.path().to_path_buf()], PARENT_ID).expect("roots");
    assert_eq!(dto_roots.subagents.subagents.len(), 5);
    for link in &dto_roots.subagents.subagents {
        let child = link.child.as_ref().expect("child must be Some");
        if link.conversation_id == SUB_IDS[0] {
            assert!(child.db_found);
            assert_eq!(child.error, None);
        } else {
            assert_eq!(child, &missing_child_summary(), "{}", link.conversation_id);
        }
    }
}

#[test]
fn p4_ipc_corrupt_child_db_does_not_break_orchestrator() {
    let antigravity_dir = repo_fixtures_dir().join("antigravity");
    let tmp = TempDir::new("ipc_corrupt_child");
    let conv = tmp.conv();

    fs::copy(
        antigravity_dir.join(format!("{PARENT_ID}.db")),
        conv.join(format!("{PARENT_ID}.db")),
    )
    .unwrap();
    fs::copy(
        antigravity_dir.join(format!("{}.db", SUB_IDS[0])),
        conv.join(format!("{}.db", SUB_IDS[0])),
    )
    .unwrap();
    // Портим базу саба SUB_IDS[3]
    fs::write(
        conv.join(format!("{}.db", SUB_IDS[3])),
        b"corrupted non-sqlite",
    )
    .unwrap();

    for dto in [
        open_session_db_from_path(&path_str(&conv.join(format!("{PARENT_ID}.db"))))
            .expect("open by path must succeed"),
        load_session_details_from_roots(&[tmp.path().to_path_buf()], PARENT_ID)
            .expect("load from roots must succeed"),
    ] {
        let broken = dto
            .subagents
            .subagents
            .iter()
            .find(|l| l.conversation_id == SUB_IDS[3])
            .unwrap()
            .child
            .as_ref()
            .unwrap();
        assert!(broken.db_found);
        assert_eq!(broken.error.as_ref().map(|e| e.code.as_str()), Some("db"));
        assert_eq!(broken.step_count, 0);
        assert_eq!(broken.last_step_idx, None);

        let intact = dto
            .subagents
            .subagents
            .iter()
            .find(|l| l.conversation_id == SUB_IDS[0])
            .unwrap()
            .child
            .as_ref()
            .unwrap();
        assert!(intact.db_found);
        assert_eq!(intact.error, None);
    }
}

#[test]
fn p4_ipc_child_reports_different_parent_in_own_db() {
    let tmp = TempDir::new("ipc_diff_parent");
    let conv = tmp.conv();
    let orch_id = "orch-reparent-test";
    let child_id = "child-reparented";
    let args = r#"{"Prompt":"go","Role":"R","TypeName":"research"}"#;

    create_synth_db(
        &conv.join(format!("{orch_id}.db")),
        orch_id,
        &blob_with_parents(&[]),
        &[
            (0, 15, Some(encode_model_turn_invoke("c1", args))),
            (
                1,
                132,
                Some(encode_tool_result_invoke(
                    "c1",
                    args,
                    "{\"conversationId\": \"child-reparented\"}",
                )),
            ),
        ],
        &[],
        &[],
    );
    // Саб в своей БД называет родителем другую сессию ("other-parent")
    create_synth_db(
        &conv.join(format!("{child_id}.db")),
        child_id,
        &blob_with_parents(&["other-parent"]),
        &[],
        &[],
        &[],
    );

    let dto_path = open_session_db_from_path(&path_str(&conv.join(format!("{orch_id}.db"))))
        .expect("open by path");
    assert_eq!(dto_path.subagents.subagents.len(), 1);
    assert_eq!(
        dto_path.subagents.subagents[0]
            .child
            .as_ref()
            .unwrap()
            .parent_cascade_id
            .as_deref(),
        Some("other-parent")
    );

    let dto_roots =
        load_session_details_from_roots(&[tmp.path().to_path_buf()], orch_id).expect("roots");
    assert_eq!(dto_roots.subagents.subagents.len(), 1);
    assert_eq!(
        dto_roots.subagents.subagents[0]
            .child
            .as_ref()
            .unwrap()
            .parent_cascade_id
            .as_deref(),
        Some("other-parent")
    );
}

#[test]
fn p4_ipc_own_parent_hides_parent_assignment_from_unlinked_reports() {
    let tmp = TempDir::new("ipc_own_parent");
    let conv = tmp.conv();
    let sub_with_parent = "sub-with-parent";
    let sub_without_parent = "sub-without-parent";
    let parent_id = "orch-parent-id";

    let step_msg_from_parent = (
        0,
        101,
        Some(encode_incoming_agent_message(
            parent_id,
            sub_with_parent,
            Some("Message from Parent"),
            "task body",
        )),
    );
    let step_msg_from_stranger = (
        1,
        101,
        Some(encode_incoming_agent_message(
            "stranger-id",
            sub_with_parent,
            Some("Message from Stranger"),
            "hi",
        )),
    );

    create_synth_db(
        &conv.join(format!("{sub_with_parent}.db")),
        sub_with_parent,
        &blob_with_parents(&[parent_id]),
        &[step_msg_from_parent.clone(), step_msg_from_stranger.clone()],
        &[],
        &[],
    );
    create_synth_db(
        &conv.join(format!("{sub_without_parent}.db")),
        sub_without_parent,
        &blob_with_parents(&[]),
        &[step_msg_from_parent],
        &[],
        &[],
    );

    // 1. По пути: own_parent из trajectory_metadata_blob скрывает задание родителя,
    // но оставляет чужого отправителя; без поля 5 — задание попадает в unlinked_reports.
    let dto_with =
        open_session_db_from_path(&path_str(&conv.join(format!("{sub_with_parent}.db"))))
            .expect("open sub_with_parent");
    assert_eq!(
        dto_with.subagents.unlinked_reports,
        vec![UnlinkedReport {
            step_idx: 1,
            sender: Some("stranger-id".to_string()),
            title: Some("Message from Stranger".to_string()),
        }]
    );

    let dto_without =
        open_session_db_from_path(&path_str(&conv.join(format!("{sub_without_parent}.db"))))
            .expect("open sub_without_parent");
    assert_eq!(
        dto_without.subagents.unlinked_reports,
        vec![UnlinkedReport {
            step_idx: 0,
            sender: Some(parent_id.to_string()),
            title: Some("Message from Parent".to_string()),
        }]
    );

    // 2. Через корни: дескриптор задаёт parent_id -> own_parent скрывает задание родителя
    fs::write(
        tmp.subagents_dir(parent_id)
            .join(format!("{sub_with_parent}.json")),
        format!(
            "{{\"conversationId\":\"{sub_with_parent}\",\"subagentDescriptor\":{{\"typeName\":\"research\",\"role\":\"R\"}},\"state\":\"SUBAGENT_STATE_ALIVE\",\"spawnStepIndex\":0}}"
        ),
    )
    .unwrap();
    let dto_roots = load_session_details_from_roots(&[tmp.path().to_path_buf()], sub_with_parent)
        .expect("load sub_with_parent from roots");
    assert_eq!(
        dto_roots.subagents.unlinked_reports,
        vec![UnlinkedReport {
            step_idx: 1,
            sender: Some("stranger-id".to_string()),
            title: Some("Message from Stranger".to_string()),
        }]
    );
}
