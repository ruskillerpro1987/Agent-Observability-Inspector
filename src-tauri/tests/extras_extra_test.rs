// Доп. тест верификатора к шагу 9.1. Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: собранные вручную нагрузки и базы, спецификация: docs/tasks/step_9.1_tz.md п.4 (правило U.1) и п.5.
// X1 — у незнакомого типа шага поля не проверяются (мутант: нет `continue` после записи «step_type N»).
// X2 — родитель при открытии по пути берётся из файла; ошибка чтения родителя — код "identity".
// X3 — ошибка decode_extras не проглатывается: код "step_decode" и при открытии по пути, и через корни.
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU32, Ordering};

use antigravity_inspector_lib::domain::RawStepRow;
use antigravity_inspector_lib::engine::extras_decoder::{decode_extras, UnknownItem};
use antigravity_inspector_lib::interfaces::session_ipc::{
    load_session_details_from_roots, open_session_db_from_path,
};

static N: AtomicU32 = AtomicU32::new(0);

struct TempDir(PathBuf);

impl TempDir {
    fn new(tag: &str) -> Self {
        let n = N.fetch_add(1, Ordering::SeqCst);
        let p =
            std::env::temp_dir().join(format!("aoi_extras_extra_{}_{tag}_{n}", std::process::id()));
        let _ = fs::remove_dir_all(&p);
        fs::create_dir_all(&p).unwrap();
        Self(p)
    }
}

impl Drop for TempDir {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.0);
    }
}

fn pb_len(field: u32, bytes: &[u8]) -> Vec<u8> {
    let mut out = vec![((field << 3) | 2) as u8, bytes.len() as u8];
    out.extend_from_slice(bytes);
    out
}

fn pb_var(field: u32, v: u8) -> Vec<u8> {
    vec![(field << 3) as u8, v]
}

fn make_db(path: &Path, cascade_id: &str, blob: &[u8], steps: &[(i64, i64, Option<Vec<u8>>)]) {
    let c = rusqlite::Connection::open(path).unwrap();
    c.execute_batch(
        "CREATE TABLE trajectory_meta (trajectory_id TEXT, cascade_id TEXT, trajectory_type INT, source INT);
         CREATE TABLE trajectory_metadata_blob (id TEXT PRIMARY KEY, data BLOB);
         CREATE TABLE steps (idx INTEGER PRIMARY KEY, step_type INTEGER NOT NULL, status INTEGER NOT NULL, has_subtrajectory NUMERIC NOT NULL, metadata BLOB, error_details BLOB, permissions BLOB, task_details BLOB, render_info BLOB, step_payload BLOB, step_format INTEGER NOT NULL);
         CREATE TABLE gen_metadata (idx INTEGER PRIMARY KEY, data BLOB, size INTEGER NOT NULL);
         CREATE TABLE executor_metadata (idx INTEGER PRIMARY KEY, data BLOB);",
    )
    .unwrap();
    c.execute(
        "INSERT INTO trajectory_meta VALUES (?1, ?2, 4, 1)",
        rusqlite::params![format!("traj-{cascade_id}"), cascade_id],
    )
    .unwrap();
    c.execute(
        "INSERT INTO trajectory_metadata_blob VALUES ('main', ?1)",
        rusqlite::params![blob],
    )
    .unwrap();
    for (idx, ty, payload) in steps {
        c.execute(
            "INSERT INTO steps VALUES (?1, ?2, 3, 0, NULL, NULL, NULL, NULL, NULL, ?3, 1)",
            rusqlite::params![idx, ty, payload],
        )
        .unwrap();
    }
}

fn root_blob() -> Vec<u8> {
    let mut b = pb_len(3, b"some-uuid");
    b.extend(pb_len(6, b"root"));
    b
}

fn s(p: &Path) -> String {
    p.to_str().unwrap().to_string()
}

#[test]
fn x1_unknown_step_type_fields_are_not_checked() {
    // Номера полей < 16: тег в один байт (помощники pb_* однобайтовые).
    let payload = [pb_var(1, 9), pb_var(9, 1), pb_len(12, &pb_var(3, 1))].concat();
    let row = RawStepRow {
        idx: 4,
        step_type: 777,
        status: 3,
        has_subtrajectory: false,
        metadata: None,
        error_details: None,
        permissions: None,
        task_details: None,
        render_info: None,
        step_payload: Some(payload),
        step_format: 1,
    };
    let ex = decode_extras(&[row]).unwrap();
    assert_eq!(
        ex.decode_report.unknown,
        vec![UnknownItem {
            what: "step_type 777".to_string(),
            count: 1,
            first_step_idx: 4,
        }]
    );
}

#[test]
fn x2_parent_from_file_and_identity_error_code() {
    let dir = TempDir::new("ident");

    let with_parent = dir.0.join("child.db");
    let mut blob = root_blob();
    blob.extend(pb_len(5, b"parent-xyz"));
    make_db(&with_parent, "child-1", &blob, &[]);
    let dto = open_session_db_from_path(&s(&with_parent)).unwrap();
    assert_eq!(dto.parent_cascade_id.as_deref(), Some("parent-xyz"));
    assert!(!dto.parent_missing);

    let dup = dir.0.join("dup.db");
    let mut bad = root_blob();
    bad.extend(pb_len(5, b"p1"));
    bad.extend(pb_len(5, b"p2"));
    make_db(&dup, "child-2", &bad, &[]);
    let err = open_session_db_from_path(&s(&dup)).expect_err("duplicate field 5 must fail");
    assert_eq!(err.code.as_deref(), Some("identity"), "{err:?}");
}

#[test]
fn x3_extras_error_is_not_swallowed_in_both_paths() {
    let dir = TempDir::new("extras_err");
    let conv = dir.0.join("conversations");
    fs::create_dir_all(&conv).unwrap();
    let id = "bad-notice-1";
    let db = conv.join(format!("{id}.db"));
    // Шаг 17 без нагрузки: decode_steps его пропускает, decode_extras → MissingStepPayload.
    make_db(&db, id, &root_blob(), &[(0, 17, None)]);

    let err = open_session_db_from_path(&s(&db)).expect_err("open by path must fail");
    assert_eq!(err.code.as_deref(), Some("step_decode"), "{err:?}");

    let err = load_session_details_from_roots(std::slice::from_ref(&dir.0), id)
        .expect_err("roots must fail");
    assert_eq!(err.code.as_deref(), Some("step_decode"), "{err:?}");
}
