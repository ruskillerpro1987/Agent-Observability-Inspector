use std::path::{Path, PathBuf};
use std::process::Command;

use antigravity_inspector_lib::interfaces::open_session_db_from_path;
use serde_json::Value;

const BIN: &str = env!("CARGO_BIN_EXE_aoi_dump");

fn fixture_db() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("..")
        .join("tests")
        .join("fixtures")
        .join("real_session_sample.db")
}

#[test]
fn aoi_dump_outputs_valid_json_matching_open_session_db_from_path() {
    let db = fixture_db();
    let db_str = db.to_str().expect("utf-8 fixture path");

    let out = Command::new(BIN)
        .arg(db_str)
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
    assert!(stdout_str.ends_with('\n'));
    let parsed: Value = serde_json::from_str(&stdout_str).expect("valid json");

    let expected_dto = open_session_db_from_path(db_str).expect("open_session_db_from_path");
    let expected_val = serde_json::to_value(&expected_dto).expect("serialize dto");

    assert_eq!(parsed, expected_val);
    let steps = parsed["steps"].as_array().expect("steps array");
    let step_count = parsed["step_count"].as_u64().expect("step_count u64");
    assert!(!steps.is_empty());
    assert_eq!(step_count, steps.len() as u64);
}

#[test]
fn aoi_dump_missing_path_exits_with_code_1_and_stderr() {
    let missing = Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("..")
        .join("tests")
        .join("fixtures")
        .join("does_not_exist_aoi_dump.db");

    let out = Command::new(BIN)
        .arg(missing.to_str().expect("utf-8 path"))
        .output()
        .expect("spawn aoi_dump");

    assert_eq!(out.status.code(), Some(1));
    assert!(out.stdout.is_empty());
    let stderr_str = String::from_utf8_lossy(&out.stderr);
    assert!(!stderr_str.trim().is_empty());
}

#[test]
fn aoi_dump_no_args_or_extra_args_exits_with_code_2() {
    let no_args = Command::new(BIN).output().expect("spawn aoi_dump no args");
    assert_eq!(no_args.status.code(), Some(2));
    assert!(no_args.stdout.is_empty());
    assert!(!String::from_utf8_lossy(&no_args.stderr).trim().is_empty());

    let extra_args = Command::new(BIN)
        .args(["a.db", "b.db"])
        .output()
        .expect("spawn aoi_dump extra args");
    assert_eq!(extra_args.status.code(), Some(2));
    assert!(extra_args.stdout.is_empty());
    assert!(!String::from_utf8_lossy(&extra_args.stderr)
        .trim()
        .is_empty());
}
