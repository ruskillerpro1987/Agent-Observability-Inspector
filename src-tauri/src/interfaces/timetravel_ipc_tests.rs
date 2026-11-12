//! Написан tester по ТЗ 4.2-A.
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::Arc;

use serde::Deserialize;
use serde_json::{json, Map, Value};

use crate::analysis::timetravel::{build_snapshot, FileCompleteness, TimeTravelError};
use crate::domain::{DecodedStep, StepType, ToolCallInfo, ToolResultInfo};
use crate::engine::db_reader::read_session_db;
use crate::engine::step_decoder::decode_steps;
use crate::interfaces::session_ipc::open_session_db_from_path;
use crate::interfaces::timetravel_ipc::{
    remember_session, snapshot_for, LoadedSessionCache, TimeTravelSnapshotDto,
};

static TEMP_SEQ: AtomicU64 = AtomicU64::new(0);

struct TempFixtureCopy {
    dir: PathBuf,
    db_path: PathBuf,
}

impl TempFixtureCopy {
    fn copy_fixture(rel_fixture: &str) -> Self {
        let seq = TEMP_SEQ.fetch_add(1, Ordering::SeqCst);
        let dir =
            std::env::temp_dir().join(format!("aoi_tt_ipc_test_{}_{}", std::process::id(), seq));
        fs::create_dir_all(&dir).expect("create temp fixture dir");
        let src = Path::new(env!("CARGO_MANIFEST_DIR"))
            .join("..")
            .join("tests")
            .join("fixtures")
            .join(rel_fixture);
        let file_name = src.file_name().expect("fixture file name");
        let dst = dir.join(file_name);
        fs::copy(&src, &dst).expect("copy fixture db to %TEMP%");
        Self { dir, db_path: dst }
    }
}

impl Drop for TempFixtureCopy {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.dir);
    }
}

#[derive(Deserialize)]
struct ExcerptFile {
    cascade_id: String,
    steps: Vec<DecodedStep>,
}

fn repo_root() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .expect("repo root")
        .to_path_buf()
}

fn write_file_steps(first_idx: i64, path: &str, content: &str) -> Vec<DecodedStep> {
    let mut args = Map::new();
    args.insert("Path".to_string(), Value::String(path.to_string()));
    args.insert("Content".to_string(), Value::String(content.to_string()));
    vec![
        DecodedStep {
            idx: first_idx,
            step_type: StepType::ModelTurn,
            status: 3,
            user_prompt: None,
            thoughts: None,
            final_response: None,
            tool_calls: vec![ToolCallInfo {
                call_id: format!("call_{first_idx}"),
                tool_name: "write_file".to_string(),
                arguments: args,
            }],
            tool_result: None,
        },
        DecodedStep {
            idx: first_idx + 1,
            step_type: StepType::ToolResult,
            status: 3,
            user_prompt: None,
            thoughts: None,
            final_response: None,
            tool_calls: Vec::new(),
            tool_result: Some(ToolResultInfo {
                call_id: format!("call_{first_idx}"),
                tool_name: "write_file".to_string(),
                status: 3,
                text: "ok".to_string(),
                exit_code: None,
                file_range: None,
            }),
        },
    ]
}

fn empty_prompt_step(idx: i64) -> DecodedStep {
    DecodedStep {
        idx,
        step_type: StepType::UserPrompt,
        status: 3,
        user_prompt: Some(format!("prompt {idx}")),
        thoughts: None,
        final_response: None,
        tool_calls: Vec::new(),
        tool_result: None,
    }
}

#[test]
fn a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id() {
    // SYNTHETIC-FIXTURE: проверка замены сессии в кэше (другой id и тот же id), спецификация: ТЗ 4.2-A A1 п.1
    let cache = LoadedSessionCache::default();
    let steps_a = write_file_steps(0, "f:/repo/a.ts", "v1\n");
    remember_session(&cache, "sess-a", &steps_a).expect("remember sess-a");

    let snap_a = snapshot_for(&cache, "sess-a", 1).expect("snapshot sess-a");
    assert_eq!(snap_a.cascade_id, "sess-a");
    assert_eq!(snap_a.step_count, 2);
    assert_eq!(snap_a.first_idx, 0);
    assert_eq!(snap_a.last_idx, 1);
    assert!(snap_a.snapshot.files.contains_key("f:/repo/a.ts"));

    // Загрузка другой сессии целиком вытесняет первую.
    let steps_b = write_file_steps(5, "f:/repo/b.ts", "v2\n");
    remember_session(&cache, "sess-b", &steps_b).expect("remember sess-b");

    let err_old = snapshot_for(&cache, "sess-a", 1).expect_err("sess-a must be evicted");
    assert_eq!(err_old.code.as_deref(), Some("session_not_loaded"));
    assert!(err_old.message.contains("sess-a"));
    assert!(err_old.message.contains("sess-b"));

    let snap_b = snapshot_for(&cache, "sess-b", 6).expect("snapshot sess-b");
    assert_eq!(snap_b.first_idx, 5);
    assert_eq!(snap_b.last_idx, 6);
    assert!(!snap_b.snapshot.files.contains_key("f:/repo/a.ts"));
    assert!(snap_b.snapshot.files.contains_key("f:/repo/b.ts"));

    // Повторная загрузка с тем же cascade_id заменяет прежние шаги целиком.
    let mut steps_b_new = write_file_steps(10, "f:/repo/b2.ts", "replaced\n");
    steps_b_new.push(empty_prompt_step(15));
    remember_session(&cache, "sess-b", &steps_b_new).expect("replace sess-b");

    let err_old_range =
        snapshot_for(&cache, "sess-b", 6).expect_err("old step 6 must be out of range");
    assert_eq!(err_old_range.code.as_deref(), Some("out_of_range"));

    let snap_b_new = snapshot_for(&cache, "sess-b", 15).expect("snapshot replaced sess-b");
    assert_eq!(snap_b_new.step_count, 3);
    assert_eq!(snap_b_new.first_idx, 10);
    assert_eq!(snap_b_new.last_idx, 15);
    assert!(!snap_b_new.snapshot.files.contains_key("f:/repo/b.ts"));
    assert_eq!(
        snap_b_new.snapshot.files["f:/repo/b2.ts"]
            .content
            .as_deref(),
        Some("replaced\n")
    );
}

#[test]
fn a1_failed_load_or_snapshot_error_leaves_cached_session_untouched() {
    // SYNTHETIC-FIXTURE: проверка сохранности кэша при ошибках загрузки БД и snapshot_for, спецификация: ТЗ 4.2-A A1 п.2
    let cache = LoadedSessionCache::default();
    let steps = write_file_steps(2, "f:/repo/keep.ts", "keep\n");
    remember_session(&cache, "sess-keep", &steps).expect("remember initial");

    let missing_path = repo_root().join("tests/fixtures/antigravity/__does_not_exist__.db");
    let load_err = open_session_db_from_path(missing_path.to_str().expect("utf8 path"))
        .expect_err("missing db must fail");
    assert_eq!(load_err.code.as_deref(), Some("file_not_found"));

    assert_eq!(
        snapshot_for(&cache, "wrong-id", 3)
            .expect_err("wrong id")
            .code
            .as_deref(),
        Some("session_not_loaded")
    );
    assert_eq!(
        snapshot_for(&cache, "sess-keep", 99)
            .expect_err("out of range")
            .code
            .as_deref(),
        Some("out_of_range")
    );

    let intact = snapshot_for(&cache, "sess-keep", 3).expect("cached session must remain intact");
    assert_eq!(intact.cascade_id, "sess-keep");
    assert_eq!(intact.step_count, 2);
    assert_eq!(
        intact.snapshot.files["f:/repo/keep.ts"].content.as_deref(),
        Some("keep\n")
    );
}

#[test]
fn a1_a2_poisoned_mutex_returns_internal_error_without_panic() {
    // SYNTHETIC-FIXTURE: отравление мьютекса в потоке для проверки обработки PoisonError, спецификация: ТЗ 4.2-A A1 п.3, A2
    let cache = Arc::new(LoadedSessionCache::default());
    let clone = Arc::clone(&cache);
    let join_res = std::thread::spawn(move || {
        let _guard = clone.inner.lock().expect("lock before intentional panic");
        panic!("intentional poison");
    })
    .join();
    assert!(
        join_res.is_err(),
        "spawning thread must panic to poison mutex"
    );

    let steps = write_file_steps(0, "f:/repo/x.ts", "x\n");
    let err_rem = remember_session(&cache, "s1", &steps)
        .expect_err("remember_session on poisoned mutex must return Err");
    assert_eq!(err_rem.code.as_deref(), Some("internal"));
    assert!(!err_rem.message.is_empty());

    let err_snap =
        snapshot_for(&cache, "s1", 0).expect_err("snapshot_for on poisoned mutex must return Err");
    assert_eq!(err_snap.code.as_deref(), Some("internal"));
    assert!(!err_snap.message.is_empty());
}

#[test]
fn a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded() {
    // SYNTHETIC-FIXTURE: пустой кэш и несовпадение cascade_id, спецификация: ТЗ 4.2-A A2
    let cache = LoadedSessionCache::default();
    let empty_err = snapshot_for(&cache, "req-id", 0).expect_err("empty cache");
    assert_eq!(empty_err.code.as_deref(), Some("session_not_loaded"));
    assert!(!empty_err.message.is_empty());

    let steps = vec![empty_prompt_step(0)];
    remember_session(&cache, "cached-alpha", &steps).expect("remember cached-alpha");

    let mismatch_err = snapshot_for(&cache, "requested-beta", 0).expect_err("mismatch id");
    assert_eq!(mismatch_err.code.as_deref(), Some("session_not_loaded"));
    assert!(
        mismatch_err.message.contains("cached-alpha"),
        "error message must contain cached id: {}",
        mismatch_err.message
    );
    assert!(
        mismatch_err.message.contains("requested-beta"),
        "error message must contain requested id: {}",
        mismatch_err.message
    );
}

#[test]
fn a2_empty_session_in_cache_returns_empty_session_without_out_of_range_or_panic() {
    // SYNTHETIC-FIXTURE: пустая сессия в кэше, спецификация: ТЗ 4.2-A A2 п.3
    let cache = LoadedSessionCache::default();
    remember_session(&cache, "empty-sess", &[]).expect("remember empty steps");

    for probe_idx in [-1, 0, 5] {
        let err = snapshot_for(&cache, "empty-sess", probe_idx)
            .expect_err("empty session must fail without panic");
        assert_eq!(err.code.as_deref(), Some("empty_session"));
        assert_eq!(err.message, TimeTravelError::EmptySession.to_string());
    }
}

#[test]
fn a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages() {
    // SYNTHETIC-FIXTURE: проверка кодов и Display-сообщений OutOfRange и InvalidSession, спецификация: ТЗ 4.2-A A2
    let cache = LoadedSessionCache::default();
    let sparse = vec![empty_prompt_step(10), empty_prompt_step(15)];
    remember_session(&cache, "sparse", &sparse).expect("remember sparse");

    let low = snapshot_for(&cache, "sparse", 9).expect_err("below first_idx");
    assert_eq!(low.code.as_deref(), Some("out_of_range"));
    assert_eq!(
        low.message,
        TimeTravelError::OutOfRange {
            step_idx: 9,
            first_idx: 10,
            last_idx: 15,
        }
        .to_string()
    );

    let high = snapshot_for(&cache, "sparse", 16).expect_err("above last_idx");
    assert_eq!(high.code.as_deref(), Some("out_of_range"));
    assert_eq!(
        high.message,
        TimeTravelError::OutOfRange {
            step_idx: 16,
            first_idx: 10,
            last_idx: 15,
        }
        .to_string()
    );

    let duplicate_idx = vec![empty_prompt_step(5), empty_prompt_step(5)];
    remember_session(&cache, "dup", &duplicate_idx).expect("remember invalid steps");
    let inv_dup = snapshot_for(&cache, "dup", 5).expect_err("duplicate idx must fail");
    assert_eq!(inv_dup.code.as_deref(), Some("invalid_session"));
    assert_eq!(
        inv_dup.message,
        TimeTravelError::InvalidSession {
            prev_idx: 5,
            step_idx: 5,
        }
        .to_string()
    );

    let unsorted_idx = vec![empty_prompt_step(8), empty_prompt_step(3)];
    remember_session(&cache, "unsorted", &unsorted_idx).expect("remember unsorted steps");
    let inv_unsorted = snapshot_for(&cache, "unsorted", 3).expect_err("unsorted idx must fail");
    assert_eq!(inv_unsorted.code.as_deref(), Some("invalid_session"));
    assert_eq!(
        inv_unsorted.message,
        TimeTravelError::InvalidSession {
            prev_idx: 8,
            step_idx: 3,
        }
        .to_string()
    );
}

#[test]
fn a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds() {
    let temp = TempFixtureCopy::copy_fixture("antigravity/7363ff4a-5f34-40b5-85c8-0b899c254816.db");
    let raw = read_session_db(&temp.db_path).expect("read copied fixture");
    let steps = decode_steps(&raw.steps).expect("decode real steps");
    let cascade_id = raw.trajectory_meta.cascade_id.clone();

    let cache = LoadedSessionCache::default();
    remember_session(&cache, &cascade_id, &steps).expect("remember real 7363ff4a");

    for step_idx in [0_i64, 40, 76, 102] {
        let dto = snapshot_for(&cache, &cascade_id, step_idx).expect("snapshot on real step");
        assert_eq!(dto.cascade_id, cascade_id);
        assert_eq!(dto.step_count, 103);
        assert_eq!(dto.first_idx, 0);
        assert_eq!(dto.last_idx, 102);
        let expected = build_snapshot(&steps, step_idx).expect("direct build_snapshot");
        assert_eq!(dto.snapshot, expected, "mismatch at step {step_idx}");
    }

    // SYNTHETIC-FIXTURE: проверка ненулевой базы first_idx и пропуска idx внутри интервала, спецификация: ТЗ 4.2-A A2
    let mut sparse = write_file_steps(10, "f:/repo/gap.ts", "gap\n");
    sparse.push(empty_prompt_step(42));
    remember_session(&cache, "gap-sess", &sparse).expect("remember sparse");

    let mid = snapshot_for(&cache, "gap-sess", 25).expect("snapshot in idx gap");
    assert_eq!(mid.step_count, 3);
    assert_eq!(mid.first_idx, 10);
    assert_eq!(mid.last_idx, 42);
    assert_eq!(
        mid.snapshot,
        build_snapshot(&sparse, 25).expect("direct gap")
    );
}

#[test]
fn a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt() {
    let root = repo_root();
    let golden_raw =
        fs::read_to_string(root.join("tests/fixtures/timetravel_snapshot_golden.json"))
            .expect("read timetravel_snapshot_golden.json");
    let golden: Vec<Value> = serde_json::from_str(&golden_raw).expect("parse golden array");
    assert_eq!(golden.len(), 2, "golden must contain exactly 2 elements");

    // Элемент 0: реальная БД 7363ff4a через копию в %TEMP%.
    let temp = TempFixtureCopy::copy_fixture("antigravity/7363ff4a-5f34-40b5-85c8-0b899c254816.db");
    let raw = read_session_db(&temp.db_path).expect("read copied 7363ff4a");
    let steps_7363 = decode_steps(&raw.steps).expect("decode 7363ff4a");

    let cache = LoadedSessionCache::default();
    remember_session(&cache, &raw.trajectory_meta.cascade_id, &steps_7363)
        .expect("remember 7363ff4a");
    let dto_0 = snapshot_for(&cache, &raw.trajectory_meta.cascade_id, 102)
        .expect("snapshot 7363ff4a step 102");
    assert_eq!(
        serde_json::to_value(&dto_0).expect("serialize dto_0"),
        golden[0]
    );

    // Элемент 1: реальная выдержка 55a0438d на шаге 470.
    let excerpt_raw =
        fs::read_to_string(root.join("tests/fixtures/timetravel_conflict_excerpt_55a0438d.json"))
            .expect("read 55a0438d excerpt");
    let excerpt: ExcerptFile = serde_json::from_str(&excerpt_raw).expect("parse excerpt");
    remember_session(&cache, &excerpt.cascade_id, &excerpt.steps).expect("remember excerpt");
    let dto_1 = snapshot_for(&cache, &excerpt.cascade_id, 470).expect("snapshot excerpt step 470");
    assert_eq!(
        serde_json::to_value(&dto_1).expect("serialize dto_1"),
        golden[1]
    );

    // Во всём эталоне есть все 3 значения completeness и TargetNotFound, плюс проверка JSON roundtrip.
    let mut saw_full = false;
    let mut saw_partial = false;
    let mut saw_conflict = false;
    let mut saw_target_not_found = false;
    for dto in [&dto_0, &dto_1] {
        let roundtrip: TimeTravelSnapshotDto =
            serde_json::from_str(&serde_json::to_string(dto).expect("serialize dto"))
                .expect("deserialize dto");
        assert_eq!(&roundtrip, dto);
        for file in dto.snapshot.files.values() {
            match file.completeness {
                FileCompleteness::Full => saw_full = true,
                FileCompleteness::Partial => saw_partial = true,
                FileCompleteness::Conflict => {
                    saw_conflict = true;
                    if file.conflicts.iter().any(|c| {
                        c.reason == crate::analysis::timetravel::ConflictReason::TargetNotFound
                    }) {
                        saw_target_not_found = true;
                    }
                }
            }
        }
    }
    assert!(saw_full && saw_partial && saw_conflict && saw_target_not_found);

    // Проверка сериализации пустых/отсутствующих значений в стиле serde без rename.
    let serialized_1 = serde_json::to_value(&dto_1).expect("dto_1 json");
    assert_eq!(
        serialized_1["snapshot"]["gates"],
        json!({
            "typecheck": null,
            "build": null,
            "tests": null,
            "cargo_test": null
        })
    );
}
