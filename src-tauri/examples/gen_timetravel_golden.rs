use std::fs;
use std::path::{Path, PathBuf};

use antigravity_inspector_lib::analysis::timetravel::build_snapshot;
use antigravity_inspector_lib::domain::DecodedStep;
use antigravity_inspector_lib::engine::db_reader::read_session_db;
use antigravity_inspector_lib::engine::step_decoder::decode_steps;
use antigravity_inspector_lib::interfaces::timetravel_ipc::TimeTravelSnapshotDto;
use serde::Deserialize;

struct TempCopyDir(PathBuf);

impl TempCopyDir {
    fn new() -> Self {
        let dir = std::env::temp_dir().join(format!("aoi_golden_{}", std::process::id()));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).expect("create temp dir for golden db copy");
        Self(dir)
    }
}

impl Drop for TempCopyDir {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.0);
    }
}

#[derive(Deserialize)]
struct ExcerptFile {
    cascade_id: String,
    steps: Vec<DecodedStep>,
}

fn build_from_real_db(db_src: &Path, tmp_dir: &Path) -> TimeTravelSnapshotDto {
    let file_name = db_src.file_name().expect("db file name");
    let copy_path = tmp_dir.join(file_name);
    fs::copy(db_src, &copy_path).expect("copy fixture db to %TEMP%");

    let raw = read_session_db(&copy_path).expect("read copied fixture db");
    let steps = decode_steps(&raw.steps).expect("decode real fixture steps");
    let first_idx = steps.first().expect("non-empty steps").idx;
    let last_idx = steps.last().expect("non-empty steps").idx;
    let snapshot = build_snapshot(&steps, last_idx).expect("build snapshot at last_idx");

    TimeTravelSnapshotDto {
        cascade_id: raw.trajectory_meta.cascade_id,
        step_count: steps.len() as u64,
        first_idx,
        last_idx,
        snapshot,
    }
}

fn build_from_excerpt(excerpt_path: &Path, target_step_idx: i64) -> TimeTravelSnapshotDto {
    let raw_json = fs::read_to_string(excerpt_path).expect("read excerpt json");
    let excerpt: ExcerptFile = serde_json::from_str(&raw_json).expect("parse excerpt json");
    let first_idx = excerpt.steps.first().expect("non-empty excerpt").idx;
    let last_idx = excerpt.steps.last().expect("non-empty excerpt").idx;
    let snapshot = build_snapshot(&excerpt.steps, target_step_idx).expect("build excerpt snapshot");

    TimeTravelSnapshotDto {
        cascade_id: excerpt.cascade_id,
        step_count: excerpt.steps.len() as u64,
        first_idx,
        last_idx,
        snapshot,
    }
}

fn main() {
    let root = Path::new(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .expect("repo root");

    let tmp = TempCopyDir::new();
    let db_path = root.join("tests/fixtures/antigravity/7363ff4a-5f34-40b5-85c8-0b899c254816.db");
    let dto_7363 = build_from_real_db(&db_path, &tmp.0);

    let excerpt_path = root.join("tests/fixtures/timetravel_conflict_excerpt_55a0438d.json");
    let dto_55a0 = build_from_excerpt(&excerpt_path, 470);

    let golden = vec![dto_7363, dto_55a0];
    let mut json = serde_json::to_string_pretty(&golden).expect("serialize golden dto array");
    json = json.replace("\r\n", "\n");
    json.push('\n');

    let out_path = root.join("tests/fixtures/timetravel_snapshot_golden.json");
    fs::write(&out_path, json.as_bytes()).expect("write timetravel_snapshot_golden.json");
    println!(
        "Wrote {} ({} bytes, {} elements)",
        out_path.display(),
        json.len(),
        golden.len()
    );
}
