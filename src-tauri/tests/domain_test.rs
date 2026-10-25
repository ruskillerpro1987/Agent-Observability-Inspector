use antigravity_inspector_lib::domain::{
    AnalysisStatus, DecodedStep, DomainError, FileCoverageStatus, FileReadRange, StepType,
    ToolCallInfo, ToolResultInfo, TrajectoryMeta,
};
use rusqlite::{Connection, OpenFlags};
use serde_json::Value;
use std::fs;
use std::path::{Path, PathBuf};

fn repo_root() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .expect("src-tauri must be inside repo root")
        .to_path_buf()
}

struct TempDbCopy {
    db: PathBuf,
}

impl TempDbCopy {
    fn of(src: &Path) -> Self {
        let name = src
            .file_name()
            .expect("fixture filename missing")
            .to_string_lossy();
        let db =
            std::env::temp_dir().join(format!("ag-domain-test-{}-{}", std::process::id(), name));
        fs::copy(src, &db).unwrap_or_else(|e| panic!("failed to copy {src:?}: {e}"));
        TempDbCopy { db }
    }
}

impl Drop for TempDbCopy {
    fn drop(&mut self) {
        for suffix in ["", "-wal", "-shm"] {
            let mut p = self.db.clone().into_os_string();
            p.push(suffix);
            let _ = fs::remove_file(PathBuf::from(p));
        }
    }
}

fn load_golden() -> Value {
    let golden_path = repo_root().join("tests/fixtures/domain_golden.json");
    let content = fs::read_to_string(&golden_path)
        .unwrap_or_else(|e| panic!("failed to read golden json at {golden_path:?}: {e}"));
    serde_json::from_str(&content)
        .unwrap_or_else(|e| panic!("invalid golden json at {golden_path:?}: {e}"))
}

#[test]
fn domain_trajectory_meta_matches_real_fixture() {
    let root = repo_root();
    let fx_path = root.join("tests/fixtures/antigravity/7363ff4a-5f34-40b5-85c8-0b899c254816.db");
    let copy = TempDbCopy::of(&fx_path);

    let conn = Connection::open_with_flags(&copy.db, OpenFlags::SQLITE_OPEN_READ_ONLY)
        .expect("failed to open fixture DB read-only");

    let from_db: TrajectoryMeta = conn
        .query_row(
            "SELECT trajectory_id, cascade_id, trajectory_type, source FROM trajectory_meta",
            [],
            |r| {
                Ok(TrajectoryMeta {
                    trajectory_id: r.get(0)?,
                    cascade_id: r.get(1)?,
                    trajectory_type: r.get(2)?,
                    source: r.get(3)?,
                })
            },
        )
        .expect("failed to read trajectory_meta row");

    let golden = load_golden();
    let from_golden: TrajectoryMeta = serde_json::from_value(golden["trajectory_meta"].clone())
        .expect("failed to deserialize trajectory_meta from golden");

    assert_eq!(from_db, from_golden);
    assert_eq!(from_db.cascade_id, "7363ff4a-5f34-40b5-85c8-0b899c254816");
    assert_eq!(
        from_db.trajectory_id,
        "11679288-bb7a-4662-bebd-296b56fb2b0c"
    );
    assert_eq!(from_db.trajectory_type, 4);
    assert_eq!(from_db.source, 1);
}

#[test]
fn domain_golden_roundtrip_trajectory_meta() {
    let golden = load_golden();
    let expected = &golden["trajectory_meta"];
    let parsed: TrajectoryMeta =
        serde_json::from_value(expected.clone()).expect("parse TrajectoryMeta");
    let serialized = serde_json::to_value(&parsed).expect("serialize TrajectoryMeta");
    assert_eq!(serialized, *expected);
}

#[test]
fn domain_golden_roundtrip_file_read_range() {
    let golden = load_golden();

    let full_expected = &golden["file_read_range_full"];
    let full_parsed: FileReadRange =
        serde_json::from_value(full_expected.clone()).expect("parse file_read_range_full");
    assert_eq!(serde_json::to_value(&full_parsed).unwrap(), *full_expected);

    let partial_expected = &golden["file_read_range_partial"];
    let partial_parsed: FileReadRange =
        serde_json::from_value(partial_expected.clone()).expect("parse file_read_range_partial");
    assert_eq!(
        serde_json::to_value(&partial_parsed).unwrap(),
        *partial_expected
    );
}

#[test]
fn domain_golden_roundtrip_tool_call_info() {
    let golden = load_golden();
    let expected = &golden["tool_call_info"];
    let parsed: ToolCallInfo =
        serde_json::from_value(expected.clone()).expect("parse ToolCallInfo");
    let serialized = serde_json::to_value(&parsed).expect("serialize ToolCallInfo");
    assert_eq!(serialized, *expected);
    assert_eq!(parsed.call_id, "call_3184980");
    assert_eq!(parsed.tool_name, "view_file");
}

#[test]
fn domain_golden_roundtrip_tool_result_info() {
    let golden = load_golden();
    let expected = &golden["tool_result_info"];
    let parsed: ToolResultInfo =
        serde_json::from_value(expected.clone()).expect("parse ToolResultInfo");
    let serialized = serde_json::to_value(&parsed).expect("serialize ToolResultInfo");
    assert_eq!(serialized, *expected);
    assert_eq!(parsed.call_id, "call_3076432");
    assert_eq!(parsed.tool_name, "run_command");
    assert_eq!(parsed.exit_code, Some(1));
    assert_eq!(parsed.status, 3);
}

#[test]
fn domain_golden_roundtrip_decoded_step() {
    let golden = load_golden();
    let expected = &golden["decoded_step"];
    let parsed: DecodedStep = serde_json::from_value(expected.clone()).expect("parse DecodedStep");
    let serialized = serde_json::to_value(&parsed).expect("serialize DecodedStep");
    assert_eq!(serialized, *expected);
    assert_eq!(parsed.idx, 0);
    assert_eq!(parsed.step_type, StepType::UserPrompt);
    assert_eq!(parsed.status, 3);
}

#[test]
fn domain_golden_roundtrip_step_type() {
    let golden = load_golden();

    let user_prompt: StepType =
        serde_json::from_value(golden["step_type_user_prompt"].clone()).unwrap();
    assert_eq!(user_prompt, StepType::UserPrompt);
    assert_eq!(serde_json::to_value(&user_prompt).unwrap(), "UserPrompt");

    let model_turn: StepType =
        serde_json::from_value(golden["step_type_model_turn"].clone()).unwrap();
    assert_eq!(model_turn, StepType::ModelTurn);
    assert_eq!(serde_json::to_value(&model_turn).unwrap(), "ModelTurn");

    let tool_result: StepType =
        serde_json::from_value(golden["step_type_tool_result"].clone()).unwrap();
    assert_eq!(tool_result, StepType::ToolResult);
    assert_eq!(serde_json::to_value(&tool_result).unwrap(), "ToolResult");

    let incoming: StepType =
        serde_json::from_value(golden["step_type_incoming_message"].clone()).unwrap();
    assert_eq!(incoming, StepType::IncomingMessage);
    assert_eq!(serde_json::to_value(&incoming).unwrap(), "IncomingMessage");

    let unknown: StepType = serde_json::from_value(golden["step_type_unknown"].clone()).unwrap();
    assert_eq!(unknown, StepType::Unknown(17));
    assert_eq!(
        serde_json::to_value(&unknown).unwrap(),
        serde_json::json!({ "Unknown": 17 })
    );
}

#[test]
fn domain_golden_roundtrip_analysis_status() {
    let golden = load_golden();

    let verified: AnalysisStatus =
        serde_json::from_value(golden["analysis_status_verified"].clone()).unwrap();
    assert_eq!(verified, AnalysisStatus::Verified);
    assert_eq!(serde_json::to_value(verified).unwrap(), "Verified");

    let skipped: AnalysisStatus =
        serde_json::from_value(golden["analysis_status_skipped"].clone()).unwrap();
    assert_eq!(skipped, AnalysisStatus::Skipped);
    assert_eq!(serde_json::to_value(skipped).unwrap(), "Skipped");

    let unavailable: AnalysisStatus =
        serde_json::from_value(golden["analysis_status_unavailable"].clone()).unwrap();
    assert_eq!(unavailable, AnalysisStatus::Unavailable);
    assert_eq!(serde_json::to_value(unavailable).unwrap(), "Unavailable");

    let failed: AnalysisStatus =
        serde_json::from_value(golden["analysis_status_failed"].clone()).unwrap();
    assert_eq!(failed, AnalysisStatus::Failed);
    assert_eq!(serde_json::to_value(failed).unwrap(), "Failed");
}

#[test]
fn domain_golden_roundtrip_file_coverage_status() {
    let golden = load_golden();

    let full: FileCoverageStatus =
        serde_json::from_value(golden["file_coverage_status_full_read"].clone()).unwrap();
    assert_eq!(full, FileCoverageStatus::FullRead);
    assert_eq!(serde_json::to_value(full).unwrap(), "FullRead");

    let partial: FileCoverageStatus =
        serde_json::from_value(golden["file_coverage_status_partial_read"].clone()).unwrap();
    assert_eq!(partial, FileCoverageStatus::PartialRead);
    assert_eq!(serde_json::to_value(partial).unwrap(), "PartialRead");

    let never: FileCoverageStatus =
        serde_json::from_value(golden["file_coverage_status_never_opened"].clone()).unwrap();
    assert_eq!(never, FileCoverageStatus::NeverOpened);
    assert_eq!(serde_json::to_value(never).unwrap(), "NeverOpened");
}

#[test]
fn domain_step_type_from_code() {
    assert_eq!(StepType::from_code(14), StepType::UserPrompt);
    assert_eq!(StepType::UserPrompt.code(), 14);

    assert_eq!(StepType::from_code(15), StepType::ModelTurn);
    assert_eq!(StepType::ModelTurn.code(), 15);

    assert_eq!(StepType::from_code(132), StepType::ToolResult);
    assert_eq!(StepType::ToolResult.code(), 132);

    assert_eq!(StepType::from_code(101), StepType::IncomingMessage);
    assert_eq!(StepType::IncomingMessage.code(), 101);

    assert_eq!(StepType::from_code(17), StepType::Unknown(17));
    assert_eq!(StepType::Unknown(17).code(), 17);

    assert_eq!(StepType::from_code(23), StepType::Unknown(23));
    assert_eq!(StepType::Unknown(23).code(), 23);

    assert_eq!(
        serde_json::to_value(StepType::Unknown(17)).unwrap(),
        serde_json::json!({ "Unknown": 17 })
    );
}

#[test]
fn domain_file_read_range_validation() {
    assert_eq!(
        FileReadRange::new(1, 1, 1),
        Ok(FileReadRange {
            start_line: 1,
            end_line: 1,
            total_lines: 1,
        })
    );
    assert_eq!(
        FileReadRange::new(1, 19, 19),
        Ok(FileReadRange {
            start_line: 1,
            end_line: 19,
            total_lines: 19,
        })
    );
    assert_eq!(
        FileReadRange::new(10, 10, 10),
        Ok(FileReadRange {
            start_line: 10,
            end_line: 10,
            total_lines: 10,
        })
    );

    assert_eq!(
        FileReadRange::new(0, 5, 10),
        Err(DomainError::InvalidRange {
            start_line: 0,
            end_line: 5,
            total_lines: 10,
        })
    );
    assert_eq!(
        FileReadRange::new(5, 4, 10),
        Err(DomainError::InvalidRange {
            start_line: 5,
            end_line: 4,
            total_lines: 10,
        })
    );
    assert_eq!(
        FileReadRange::new(1, 11, 10),
        Err(DomainError::InvalidRange {
            start_line: 1,
            end_line: 11,
            total_lines: 10,
        })
    );
}

#[test]
fn domain_file_read_range_is_full() {
    let full = FileReadRange::new(1, 154, 154).unwrap();
    assert!(full.is_full());

    let partial = FileReadRange::new(1, 4, 8).unwrap();
    assert!(!partial.is_full());

    let offset = FileReadRange::new(2, 19, 19).unwrap();
    assert!(!offset.is_full());
}

#[test]
fn domain_error_display() {
    let err1 = DomainError::MissingField {
        entity: "trajectory_meta".to_string(),
        field: "cascade_id".to_string(),
    };
    assert_eq!(
        err1.to_string(),
        "missing required field 'cascade_id' on entity 'trajectory_meta'"
    );

    let err2 = DomainError::InvalidRange {
        start_line: 5,
        end_line: 4,
        total_lines: 10,
    };
    assert_eq!(
        err2.to_string(),
        "invalid file read range: start_line=5, end_line=4, total_lines=10 (requires 1 <= start_line <= end_line <= total_lines)"
    );

    let err3 = DomainError::UnknownEnumValue {
        enum_name: "AnalysisStatus".to_string(),
        value: "BadStatus".to_string(),
    };
    assert_eq!(
        err3.to_string(),
        "unknown enum value 'BadStatus' for enum 'AnalysisStatus'"
    );
}

#[test]
fn domain_golden_roundtrip_tool_result_info_view_file() {
    // Реальный результат view_file (шаг 50, call_3184980): exit_code = null, file_range = 1..4 из 8.
    let golden = load_golden();
    let expected = &golden["tool_result_info_view_file"];
    let parsed: ToolResultInfo = serde_json::from_value(expected.clone()).expect("parse");
    assert_eq!(parsed.exit_code, None);
    assert_eq!(
        parsed.file_range,
        Some(FileReadRange::new(1, 4, 8).unwrap())
    );
    let serialized = serde_json::to_value(&parsed).expect("serialize");
    assert_eq!(serialized, *expected);
    assert!(serialized.as_object().unwrap().contains_key("exit_code"));
}
