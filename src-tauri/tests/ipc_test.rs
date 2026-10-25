use antigravity_inspector_lib::domain::DomainError;
use antigravity_inspector_lib::interfaces::ipc_commands::{
    get_system_status, IpcError, SystemStatus,
};
use serde_json::Value;
use std::fs;
use std::path::{Path, PathBuf};

fn repo_root() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .expect("src-tauri must be inside repo root")
        .to_path_buf()
}

fn load_golden() -> Value {
    let golden_path = repo_root().join("tests/fixtures/ipc_golden.json");
    let content = fs::read_to_string(&golden_path)
        .unwrap_or_else(|e| panic!("failed to read golden json at {golden_path:?}: {e}"));
    serde_json::from_str(&content)
        .unwrap_or_else(|e| panic!("invalid golden json at {golden_path:?}: {e}"))
}

#[test]
fn ipc_system_status_golden_roundtrip() {
    let golden = load_golden();
    let expected = &golden["system_status"];
    let parsed: SystemStatus =
        serde_json::from_value(expected.clone()).expect("parse SystemStatus");
    assert_eq!(parsed.app_version, "0.1.0");
    assert_eq!(parsed.session_count, 0);

    let serialized = serde_json::to_value(&parsed).expect("serialize SystemStatus");
    assert_eq!(serialized, *expected);
}

#[test]
fn ipc_app_version_matches_cargo_toml() {
    let cargo_toml_path = Path::new(env!("CARGO_MANIFEST_DIR")).join("Cargo.toml");
    let cargo_content = fs::read_to_string(&cargo_toml_path)
        .unwrap_or_else(|e| panic!("failed to read Cargo.toml at {cargo_toml_path:?}: {e}"));

    let mut in_package = false;
    let mut version = None;
    for line in cargo_content.lines() {
        let trimmed = line.trim();
        if trimmed.starts_with('[') {
            in_package = trimmed == "[package]";
        } else if in_package && trimmed.starts_with("version") {
            if let Some((_, v)) = trimmed.split_once('=') {
                version = Some(v.trim().trim_matches('"').to_string());
                break;
            }
        }
    }
    let expected_version = version.expect("version not found under [package] in Cargo.toml");
    let status = get_system_status().expect("get_system_status should succeed");
    assert_eq!(status.app_version, expected_version);
}

#[test]
fn ipc_get_system_status_reports_zero_sessions() {
    let res = get_system_status();
    assert!(res.is_ok());
    let status = res.unwrap();
    assert_eq!(status.session_count, 0);
    assert_eq!(status.app_version, env!("CARGO_PKG_VERSION"));
}

#[test]
fn ipc_error_preserves_domain_error_display() {
    let err1 = DomainError::MissingField {
        entity: "trajectory_meta".to_string(),
        field: "cascade_id".to_string(),
    };
    let ipc_err1 = IpcError::from(&err1);
    assert_eq!(
        ipc_err1.message,
        "missing required field 'cascade_id' on entity 'trajectory_meta'"
    );

    let err2 = DomainError::InvalidRange {
        start_line: 5,
        end_line: 4,
        total_lines: 10,
    };
    let ipc_err2 = IpcError::from(&err2);
    assert_eq!(
        ipc_err2.message,
        "invalid file read range: start_line=5, end_line=4, total_lines=10 (requires 1 <= start_line <= end_line <= total_lines)"
    );

    let err3 = DomainError::UnknownEnumValue {
        enum_name: "AnalysisStatus".to_string(),
        value: "BadStatus".to_string(),
    };
    let ipc_err3 = IpcError::from(&err3);
    assert_eq!(
        ipc_err3.message,
        "unknown enum value 'BadStatus' for enum 'AnalysisStatus'"
    );

    let golden = load_golden();
    let serialized1 = serde_json::to_value(&ipc_err1).expect("serialize IpcError");
    assert_eq!(serialized1, golden["ipc_error"]);

    // by-value конвертация (From<DomainError>) обязана давать тот же текст, что и по ссылке
    let by_value = IpcError::from(err2.clone());
    assert_eq!(
        by_value.message,
        "invalid file read range: start_line=5, end_line=4, total_lines=10 (requires 1 <= start_line <= end_line <= total_lines)"
    );
}
