// Доп. тест верификатора к шагу 9.2 (после мутаций на эталоне верификатора). Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: собранные вручную шаги, сообщения и SQLite-базы, спецификация: docs/tasks/step_9.2_tz.md п.2.4, п.2.7, п.4.2.
// X1 — после `:` нет открывающей `"` → bad_result (мутант «кавычку не проверять» выживал).
// X2 — sender == None при own_parent == None → в unlinked_reports (мутант «None == None → пропуск» выживал).
// X3 — через корни own_parent из базы сессии; ошибка чтения → IpcError identity (правка п.4.2 от 2026-11-15).
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU32, Ordering};

use antigravity_inspector_lib::domain::{DecodedStep, StepType, ToolCallInfo, ToolResultInfo};
use antigravity_inspector_lib::engine::extras_decoder::{IncomingMessageInfo, MessageKind};
use antigravity_inspector_lib::engine::subagent_links::{
    link_subagents, LinkProblem, UnlinkedReport,
};
use antigravity_inspector_lib::interfaces::session_ipc::{
    load_session_details_from_roots, open_session_db_from_path,
};
use serde_json::json;

fn step(
    idx: i64,
    tool_calls: Vec<ToolCallInfo>,
    tool_result: Option<ToolResultInfo>,
) -> DecodedStep {
    DecodedStep {
        idx,
        step_type: if tool_result.is_some() {
            StepType::ToolResult
        } else {
            StepType::ModelTurn
        },
        status: 3,
        user_prompt: None,
        thoughts: None,
        final_response: None,
        tool_calls,
        tool_result,
    }
}

fn invoke(idx: i64, call_id: &str) -> DecodedStep {
    let args = json!({"Prompt": "p", "Role": "r", "TypeName": "t"});
    step(
        idx,
        vec![ToolCallInfo {
            call_id: call_id.to_string(),
            tool_name: "invoke_subagent".to_string(),
            arguments: args.as_object().unwrap().clone(),
        }],
        None,
    )
}

fn answer(idx: i64, call_id: &str, text: &str) -> DecodedStep {
    step(
        idx,
        Vec::new(),
        Some(ToolResultInfo {
            call_id: call_id.to_string(),
            tool_name: "invoke_subagent".to_string(),
            status: 3,
            text: text.to_string(),
            exit_code: None,
            file_range: None,
        }),
    )
}

fn msg(step_idx: i64, sender: Option<&str>) -> IncomingMessageInfo {
    IncomingMessageInfo {
        step_idx,
        kind: MessageKind::AgentMessage,
        sender: sender.map(str::to_string),
        recipient: Some("me".to_string()),
        title: Some("T".to_string()),
        content: "c".to_string(),
        task: None,
    }
}

#[test]
fn x1_missing_opening_quote_is_bad_result() {
    for text in [
        "{\n  \"conversationId\": abc-1\"\n}",
        "{\"conversationId\":abc-1\"}",
        "{\"conversationId\": \nabc-1\"}",
    ] {
        let out = link_subagents(&[invoke(1, "c1"), answer(2, "c1", text)], &[], None);
        assert!(out.subagents.is_empty(), "{text:?}: {:?}", out.subagents);
        assert_eq!(
            out.problems,
            vec![LinkProblem {
                step_idx: 2,
                code: "bad_result".to_string()
            }],
            "{text:?}"
        );
    }
    // Контроль: с кавычкой тот же текст связывается.
    let ok = link_subagents(
        &[
            invoke(1, "c1"),
            answer(2, "c1", "{\"conversationId\": \"abc-1\"}"),
        ],
        &[],
        None,
    );
    assert_eq!(ok.subagents.len(), 1);
    assert_eq!(ok.subagents[0].conversation_id, "abc-1");
    assert!(ok.problems.is_empty());
}

#[test]
fn x2_none_sender_is_unlinked_with_and_without_own_parent() {
    let expected = vec![UnlinkedReport {
        step_idx: 5,
        sender: None,
        title: Some("T".to_string()),
    }];
    for own_parent in [None, Some("parent-1")] {
        let out = link_subagents(&[], &[msg(5, None)], own_parent);
        assert_eq!(out.unlinked_reports, expected, "own_parent {own_parent:?}");
    }
    // Контроль: от своего родителя — пропуск, от чужого — в unlinked.
    let out = link_subagents(
        &[],
        &[msg(6, Some("parent-1")), msg(7, Some("other"))],
        Some("parent-1"),
    );
    assert_eq!(
        out.unlinked_reports,
        vec![UnlinkedReport {
            step_idx: 7,
            sender: Some("other".to_string()),
            title: Some("T".to_string()),
        }]
    );
}

static COUNTER: AtomicU32 = AtomicU32::new(0);

struct TempDir(PathBuf);

impl TempDir {
    fn new(tag: &str) -> Self {
        let n = COUNTER.fetch_add(1, Ordering::SeqCst);
        let dir = std::env::temp_dir().join(format!(
            "agi_s92_extra_{}_{}_{}",
            std::process::id(),
            tag,
            n
        ));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(dir.join("conversations")).expect("mkdir temp");
        Self(dir)
    }
}

impl Drop for TempDir {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.0);
    }
}

fn varint(mut v: u64) -> Vec<u8> {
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

fn len_field(n: u32, bytes: &[u8]) -> Vec<u8> {
    let mut out = varint((u64::from(n) << 3) | 2);
    out.extend(varint(bytes.len() as u64));
    out.extend_from_slice(bytes);
    out
}

/// Сообщение agent_message (шаг типа 101), как в extras_decoder.
fn agent_message_payload(sender: &str) -> Vec<u8> {
    let mut m4 = len_field(2, b"me");
    m4.extend(len_field(3, sender.as_bytes()));
    m4.extend(len_field(4, b"task body"));
    m4.extend(len_field(10, &len_field(1, b"Message from Parent")));
    let mut m114 = len_field(3, b"agent_message");
    m114.extend(len_field(4, &m4));
    len_field(114, &m114)
}

fn make_db(path: &Path, cascade_id: &str, parents: &[&str], steps: &[(i64, i64, Vec<u8>)]) {
    let c = rusqlite::Connection::open(path).expect("open sqlite");
    c.execute_batch(
        "CREATE TABLE trajectory_meta (trajectory_id TEXT, cascade_id TEXT, trajectory_type INT, source INT);
         CREATE TABLE trajectory_metadata_blob (id TEXT PRIMARY KEY, data BLOB);
         CREATE TABLE steps (idx INTEGER PRIMARY KEY, step_type INTEGER NOT NULL, status INTEGER NOT NULL, has_subtrajectory NUMERIC NOT NULL, metadata BLOB, error_details BLOB, permissions BLOB, task_details BLOB, render_info BLOB, step_payload BLOB, step_format INTEGER NOT NULL);
         CREATE TABLE gen_metadata (idx INTEGER PRIMARY KEY, data BLOB, size INTEGER NOT NULL);
         CREATE TABLE executor_metadata (idx INTEGER PRIMARY KEY, data BLOB);",
    )
    .expect("schema");
    c.execute(
        "INSERT INTO trajectory_meta VALUES (?1, ?2, 4, 1)",
        rusqlite::params![format!("traj-{cascade_id}"), cascade_id],
    )
    .expect("meta");
    let mut blob = len_field(3, b"some-uuid");
    for p in parents {
        blob.extend(len_field(5, p.as_bytes()));
    }
    c.execute(
        "INSERT INTO trajectory_metadata_blob VALUES ('main', ?1)",
        rusqlite::params![blob],
    )
    .expect("blob");
    for (idx, ty, payload) in steps {
        c.execute(
            "INSERT INTO steps VALUES (?1, ?2, 3, 0, NULL, NULL, NULL, NULL, NULL, ?3, 1)",
            rusqlite::params![idx, ty, payload],
        )
        .expect("step");
    }
}

#[test]
fn x3_roots_own_parent_comes_from_session_db_and_identity_error_is_loud() {
    let tmp = TempDir::new("x3");
    let conv = tmp.0.join("conversations");
    // Описателей нет: обнаружение родителя не знает, база саба знает.
    make_db(
        &conv.join("sub-a.db"),
        "sub-a",
        &["parent-a"],
        &[
            (0, 101, agent_message_payload("parent-a")),
            (1, 101, agent_message_payload("stranger")),
        ],
    );
    let dto = load_session_details_from_roots(std::slice::from_ref(&tmp.0), "sub-a")
        .expect("roots sub-a");
    assert_eq!(
        dto.parent_cascade_id, None,
        "родитель DTO через корни — из обнаружения"
    );
    assert_eq!(
        dto.subagents.unlinked_reports,
        vec![UnlinkedReport {
            step_idx: 1,
            sender: Some("stranger".to_string()),
            title: Some("Message from Parent".to_string()),
        }]
    );

    // Дубль поля 5 → ошибка identity и по пути, и через корни.
    make_db(&conv.join("sub-b.db"), "sub-b", &["p1", "p2"], &[]);
    let by_path = open_session_db_from_path(conv.join("sub-b.db").to_str().unwrap())
        .expect_err("path must fail");
    assert_eq!(by_path.code.as_deref(), Some("identity"), "{by_path:?}");
    let by_roots = load_session_details_from_roots(std::slice::from_ref(&tmp.0), "sub-b")
        .expect_err("roots must fail");
    assert_eq!(by_roots.code.as_deref(), Some("identity"), "{by_roots:?}");
    assert!(!by_roots.message.is_empty());
}
