// SYNTHETIC-FIXTURE: собранные кадры для тестов 2 (по спецификации docs/tasks/step_9.6_tz.md п.1, п.5); для тестов 1 и 3 используется временная копия tests/fixtures/live/99e20685-b491-4516-8329-c7f723a7ccd8.db.
use std::fs;
use std::path::{Path, PathBuf};
use std::process::Command;
use std::sync::atomic::{AtomicU32, Ordering};

use antigravity_inspector_lib::domain::{RawStepRow, ToolResultInfo};
use antigravity_inspector_lib::engine::db_reader::read_session_db;
use antigravity_inspector_lib::engine::step_decoder::{decode_steps, StepDecoderError};
use serde_json::Value;

const BIN: &str = env!("CARGO_BIN_EXE_aoi_dump");
const LIVE_DB_NAME: &str = "99e20685-b491-4516-8329-c7f723a7ccd8.db";

static TEMP_COUNTER: AtomicU32 = AtomicU32::new(0);

struct TempDir(PathBuf);

impl TempDir {
    fn new(tag: &str) -> Self {
        let n = TEMP_COUNTER.fetch_add(1, Ordering::SeqCst);
        let dir = std::env::temp_dir().join(format!(
            "agi_pending_test_{}_{}_{}",
            std::process::id(),
            tag,
            n
        ));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).expect("mkdir temp");
        TempDir(dir)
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

fn live_dir() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .expect("parent")
        .join("tests")
        .join("fixtures")
        .join("live")
}

fn sorted_dir_entries(dir: &Path) -> Vec<String> {
    let mut names: Vec<String> = fs::read_dir(dir)
        .expect("read_dir")
        .map(|entry| {
            entry
                .expect("dir entry")
                .file_name()
                .to_string_lossy()
                .into_owned()
        })
        .collect();
    names.sort();
    names
}

fn copy_live_db_to(dir: &Path) -> PathBuf {
    let src = live_dir().join(LIVE_DB_NAME);
    let dst = dir.join(LIVE_DB_NAME);
    fs::copy(&src, &dst).expect("copy live db");
    dst
}

// ---------- синтетические кадры (protobuf wire) ----------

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

fn model_step(idx: i64, calls: &[Vec<u8>]) -> RawStepRow {
    let inner: Vec<Vec<u8>> = calls.iter().map(|c| enc_len(7, c)).collect();
    let payload = cat(&[enc_var(1, 15), enc_var(4, 3), enc_len(20, &cat(&inner))]);
    step(idx, 15, 3, Some(payload))
}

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

fn decode_one(
    step_idx: i64,
    call_id: &str,
    tool: &str,
    status: i64,
    tail: &[Vec<u8>],
) -> Result<ToolResultInfo, StepDecoderError> {
    let call = call_msg(call_id, tool, "{}");
    let steps = vec![
        model_step(1, std::slice::from_ref(&call)),
        result_step_with(step_idx, status, &call, tail),
    ];
    decode_steps(&steps).map(|mut v| v.remove(1).tool_result.expect("result"))
}

// ---------- 1. Настоящий образец ----------

#[test]
fn live_99e20685_decodes_8_steps_with_pending_results_and_non_empty_step2() {
    let dir = live_dir();
    let before = sorted_dir_entries(&dir);
    let tmp = TempDir::new("decode");
    let copy_path = copy_live_db_to(tmp.path());

    let data = read_session_db(&copy_path).expect("read_session_db on copy");
    let steps = decode_steps(&data.steps).expect("decode_steps on live 99e20685");

    assert_eq!(steps.len(), 8);
    assert_eq!(steps[3].tool_calls.len(), 4);

    let expected_call_ids: Vec<&str> = steps[3]
        .tool_calls
        .iter()
        .map(|c| c.call_id.as_str())
        .collect();
    let expected_tools = ["run_command", "run_command", "run_command", "call_mcp_tool"];
    let expected_statuses = [2_i64, 1, 1, 1];

    for (offset, ((want_id, want_tool), want_status)) in expected_call_ids
        .iter()
        .zip(expected_tools.iter())
        .zip(expected_statuses.iter())
        .enumerate()
    {
        let step_idx = 4 + offset;
        let res = steps[step_idx]
            .tool_result
            .as_ref()
            .unwrap_or_else(|| panic!("step {step_idx} must have tool_result"));
        assert_eq!(res.call_id, *want_id, "step {step_idx} call_id");
        assert_eq!(res.tool_name, *want_tool, "step {step_idx} tool_name");
        assert_eq!(res.status, *want_status, "step {step_idx} status");
        assert_eq!(res.text, "", "step {step_idx} text");
        assert_eq!(res.exit_code, None, "step {step_idx} exit_code");
    }

    let step2 = steps[2].tool_result.as_ref().expect("step 2 tool_result");
    assert_eq!(step2.tool_name, "read_file");
    assert_eq!(step2.status, 3);
    assert!(!step2.text.is_empty(), "step 2 text must be non-empty");

    assert_eq!(sorted_dir_entries(&dir), before);
}

// ---------- 2. Собранные шаги ----------

#[test]
fn pending_statuses_1_and_2_handle_missing_and_present_text_sources() {
    for status in [1_i64, 2] {
        let empty = decode_one(2, "c_empty", "run_command", status, &[])
            .unwrap_or_else(|e| panic!("status {status} without .140/.31: {e}"));
        assert_eq!(empty.text, "");
        assert_eq!(empty.status, status);
        assert_eq!(empty.exit_code, None);

        let only_140_1 = enc_len(140, &enc_len(1, b"args"));
        let args_only = decode_one(2, "c_args", "run_command", status, &[only_140_1])
            .unwrap_or_else(|e| panic!("status {status} with only .140.1: {e}"));
        assert_eq!(args_only.text, "");
        assert_eq!(args_only.exit_code, None);

        let from_140_2_1 = enc_len(140, &enc_len(2, &enc_len(1, b"x")));
        assert_eq!(
            decode_one(2, "c_140_2_1", "t", status, &[from_140_2_1])
                .unwrap()
                .text,
            "x"
        );

        let from_31_2 = enc_len(31, &enc_len(2, b"y"));
        assert_eq!(
            decode_one(2, "c_31_2", "t", status, &[from_31_2])
                .unwrap()
                .text,
            "y"
        );

        // Шаг 9.74: у работающей команды `.140.2.3.10` — запись о процессе, а не текст результата.
        let from_140_2_3_10 = enc_len(140, &enc_len(2, &enc_len(3, &enc_len(10, b"s"))));
        assert_eq!(
            decode_one(2, "c_140_2_3_10", "t", status, &[from_140_2_3_10])
                .unwrap()
                .text,
            ""
        );
    }
}

#[test]
fn non_pending_statuses_without_sources_return_missing_tool_result_text_with_exact_ids() {
    let only_140_1 = enc_len(140, &enc_len(1, b"args"));
    for status in [0_i64, 3, 5, 7, 8] {
        let step_idx = 10 + status;
        let call_id = format!("call_err_{status}");
        assert_eq!(
            decode_one(step_idx, &call_id, "run_command", status, &[]),
            Err(StepDecoderError::MissingToolResultText {
                step_idx,
                call_id: call_id.clone(),
            }),
            "status {status} without .140/.31"
        );
        assert_eq!(
            decode_one(
                step_idx,
                &call_id,
                "run_command",
                status,
                std::slice::from_ref(&only_140_1),
            ),
            Err(StepDecoderError::MissingToolResultText { step_idx, call_id }),
            "status {status} with only .140.1"
        );
    }
}

#[test]
fn pending_steps_between_completed_steps_preserve_neighbour_texts() {
    let c_before = call_msg("c_before", "run_command", r#"{"CommandLine":"echo 1"}"#);
    let c_running = call_msg("c_running", "run_command", r#"{"CommandLine":"sleep 5"}"#);
    let c_queued = call_msg("c_queued", "call_mcp_tool", r#"{"ToolName":"check"}"#);
    let c_after = call_msg("c_after", "run_command", r#"{"CommandLine":"echo 2"}"#);

    let out_before = enc_len(
        140,
        &enc_len(
            2,
            &enc_len(1, b"\nCommand exited with code 0.\nOutput:\nfirst"),
        ),
    );
    let out_after = enc_len(
        140,
        &enc_len(
            2,
            &enc_len(1, b"\nCommand exited with code 0.\nOutput:\nthird"),
        ),
    );

    let steps = vec![
        model_step(
            1,
            &[
                c_before.clone(),
                c_running.clone(),
                c_queued.clone(),
                c_after.clone(),
            ],
        ),
        result_step_with(2, 3, &c_before, &[out_before]),
        result_step_with(3, 2, &c_running, &[enc_len(140, &enc_len(1, b"args"))]),
        result_step_with(4, 1, &c_queued, &[]),
        result_step_with(5, 3, &c_after, &[out_after]),
    ];

    let decoded = decode_steps(&steps).expect("decode mixed completed and pending steps");
    assert_eq!(decoded.len(), 5);

    let r_before = decoded[1].tool_result.as_ref().expect("r_before");
    let r_running = decoded[2].tool_result.as_ref().expect("r_running");
    let r_queued = decoded[3].tool_result.as_ref().expect("r_queued");
    let r_after = decoded[4].tool_result.as_ref().expect("r_after");

    assert_eq!(
        (
            r_before.call_id.as_str(),
            r_before.status,
            r_before.exit_code
        ),
        ("c_before", 3, Some(0))
    );
    assert!(r_before.text.ends_with("first"));

    assert_eq!(
        (
            r_running.call_id.as_str(),
            r_running.status,
            r_running.text.as_str(),
            r_running.exit_code
        ),
        ("c_running", 2, "", None)
    );
    assert_eq!(
        (
            r_queued.call_id.as_str(),
            r_queued.status,
            r_queued.text.as_str(),
            r_queued.exit_code
        ),
        ("c_queued", 1, "", None)
    );

    assert_eq!(
        (r_after.call_id.as_str(), r_after.status, r_after.exit_code),
        ("c_after", 3, Some(0))
    );
    assert!(r_after.text.ends_with("third"));
}

// ---------- 3. Сквозь aoi_dump ----------

#[test]
fn aoi_dump_outputs_json_with_pending_statuses_and_empty_texts_on_live_99e20685() {
    let dir = live_dir();
    let before = sorted_dir_entries(&dir);
    let tmp = TempDir::new("dump");
    let copy_path = copy_live_db_to(tmp.path());

    let out = Command::new(BIN)
        .arg(copy_path.to_str().expect("utf-8 temp db path"))
        .output()
        .expect("spawn aoi_dump");

    assert_eq!(
        out.status.code(),
        Some(0),
        "stderr: {}",
        String::from_utf8_lossy(&out.stderr)
    );
    assert!(out.stderr.is_empty());

    let stdout_str = String::from_utf8(out.stdout).expect("utf-8 stdout");
    let parsed: Value = serde_json::from_str(&stdout_str).expect("valid json from aoi_dump");
    let steps = parsed["steps"].as_array().expect("steps array");
    assert_eq!(steps.len(), 8);

    let step3_calls = steps[3]["tool_calls"]
        .as_array()
        .expect("step 3 tool_calls");
    assert_eq!(step3_calls.len(), 4);

    let expected_tools = ["run_command", "run_command", "run_command", "call_mcp_tool"];
    let expected_statuses = [2_i64, 1, 1, 1];

    for offset in 0..4 {
        let tr = &steps[4 + offset]["tool_result"];
        assert_eq!(
            tr["call_id"].as_str(),
            step3_calls[offset]["call_id"].as_str()
        );
        assert_eq!(tr["tool_name"].as_str(), Some(expected_tools[offset]));
        assert_eq!(tr["status"].as_i64(), Some(expected_statuses[offset]));
        assert_eq!(tr["text"].as_str(), Some(""));
        assert_eq!(tr["exit_code"], Value::Null);
    }

    assert_eq!(sorted_dir_entries(&dir), before);
}
