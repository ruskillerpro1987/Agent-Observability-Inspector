//! Тесты шага 2.2-B1 (открытие произвольного .db без обнаружения). Написаны верификатором;
//! агент не имеет права их менять. Эталоны: ipc_sessions_golden.json и decoded_steps_golden.json.
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU32, Ordering};

use antigravity_inspector_lib::interfaces::ipc_commands::IpcError;
use antigravity_inspector_lib::interfaces::session_ipc::{
    load_session_details_from_roots, open_session_db_from_path, SessionDetailsDto,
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

fn fixtures() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("..")
        .join("tests")
        .join("fixtures")
}

fn fixture_db(id: &str) -> PathBuf {
    fixtures().join("antigravity").join(format!("{id}.db"))
}

fn read_json(rel: &str) -> Value {
    serde_json::from_str(
        &fs::read_to_string(fixtures().join(rel)).unwrap_or_else(|e| panic!("{rel}: {e}")),
    )
    .unwrap_or_else(|e| panic!("{rel}: {e}"))
}

static COUNTER: AtomicU32 = AtomicU32::new(0);

struct TempDir(PathBuf);

impl TempDir {
    fn new(tag: &str) -> Self {
        let n = COUNTER.fetch_add(1, Ordering::SeqCst);
        let dir =
            std::env::temp_dir().join(format!("agi_open_db_{}_{}_{}", std::process::id(), tag, n));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).expect("mkdir");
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

fn s(p: &Path) -> String {
    p.to_str().expect("utf-8 path").to_string()
}

fn open_ok(path: &str) -> SessionDetailsDto {
    open_session_db_from_path(path).unwrap_or_else(|e| panic!("open {path}: {e:?}"))
}

fn open_err(path: &str) -> IpcError {
    open_session_db_from_path(path).expect_err("ожидалась ошибка")
}

fn keys(v: &Value) -> Vec<String> {
    let mut k: Vec<String> = v.as_object().expect("object").keys().cloned().collect();
    k.sort();
    k
}

fn pb_string(field: u32, s: &[u8]) -> Vec<u8> {
    let mut out = vec![((field << 3) | 2) as u8, s.len() as u8];
    out.extend_from_slice(s);
    out
}

fn blob() -> Vec<u8> {
    let mut b = pb_string(3, b"some-uuid");
    b.extend(pb_string(6, b"root"));
    b
}

fn make_full_db(path: &Path, meta_cascade_id: &str, steps: &[(i64, i64, Option<Vec<u8>>)]) {
    let _ = fs::remove_file(path);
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
        rusqlite::params![format!("traj-{meta_cascade_id}"), meta_cascade_id],
    )
    .unwrap();
    c.execute(
        "INSERT INTO trajectory_metadata_blob VALUES ('main', ?1)",
        rusqlite::params![blob()],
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

// ---------- реальные базы ----------

#[test]
fn o1_every_real_fixture_opens_directly_and_matches_goldens() {
    let golden = read_json("ipc_sessions_golden.json");
    let steps_golden = read_json("decoded_steps_golden.json");
    for id in std::iter::once(PARENT).chain(SUBS.iter().copied()) {
        let dto = open_ok(&s(&fixture_db(id)));
        let exp = &golden["details"][id];
        assert_eq!(dto.cascade_id, id);
        assert_eq!(
            serde_json::to_value(&dto.trajectory).unwrap(),
            exp["trajectory"],
            "{id} trajectory"
        );
        assert_eq!(
            dto.step_count,
            exp["step_count"].as_u64().unwrap(),
            "{id} step_count"
        );
        assert_eq!(dto.steps.len() as u64, dto.step_count, "{id}");
        assert_eq!(
            serde_json::to_value(&dto.steps).unwrap(),
            steps_golden[format!("{id}.db")],
            "{id} steps"
        );
    }
}

#[test]
fn o2_opened_file_has_no_parent_info_even_for_a_subagent() {
    let parent_dto = open_ok(&s(&fixture_db(PARENT)));
    assert_eq!(parent_dto.parent_cascade_id, None, "{PARENT}");
    assert!(!parent_dto.parent_missing, "{PARENT}");
    for id in SUBS {
        let dto = open_ok(&s(&fixture_db(id)));
        assert_eq!(dto.parent_cascade_id.as_deref(), Some(PARENT), "{id}");
        assert!(!dto.parent_missing, "{id}");
    }
}

#[test]
fn o3_result_equals_discovery_based_details_except_parent_fields() {
    let root = TempDir::new("diff");
    let conv = root.path().join("conversations");
    fs::create_dir_all(&conv).unwrap();
    for id in [PARENT, SUBS[0]] {
        fs::copy(fixture_db(id), conv.join(format!("{id}.db"))).unwrap();
    }
    for id in [PARENT, SUBS[0]] {
        let via_roots = load_session_details_from_roots(&[root.path().to_path_buf()], id).unwrap();
        let direct = open_ok(&s(&conv.join(format!("{id}.db"))));
        assert_eq!(direct.cascade_id, via_roots.cascade_id);
        assert_eq!(direct.trajectory, via_roots.trajectory);
        assert_eq!(direct.step_count, via_roots.step_count);
        assert_eq!(direct.steps, via_roots.steps);
        assert_eq!(direct.extras, via_roots.extras);
        assert_eq!(direct.subagents, via_roots.subagents);
    }
}

#[test]
fn o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work() {
    let root = TempDir::new("name");
    let dir = root.path().join("Папка с пробелами").join("вложенная (2)");
    fs::create_dir_all(&dir).unwrap();
    let target = dir.join("сессия 1.sqlite");
    fs::copy(fixture_db(SUBS[2]), &target).unwrap();
    let dto = open_ok(&s(&target));
    assert_eq!(dto.cascade_id, SUBS[2]);
    let golden = read_json("ipc_sessions_golden.json");
    assert_eq!(
        dto.step_count,
        golden["details"][SUBS[2]]["step_count"].as_u64().unwrap()
    );
}

#[test]
fn o5_name_that_disagrees_with_cascade_id_is_not_an_error() {
    let root = TempDir::new("mismatch");
    let p = root.path().join("a.db");
    make_full_db(&p, "other-id", &[]);
    let dto = open_ok(&s(&p));
    assert_eq!(dto.cascade_id, "other-id");
    assert_eq!(dto.step_count, 0);
    assert!(dto.steps.is_empty());
}

#[test]
fn o6_json_shape_has_exact_keys_and_roundtrips() {
    let dto = open_ok(&s(&fixture_db(SUBS[1])));
    let v = serde_json::to_value(&dto).unwrap();
    assert_eq!(
        keys(&v),
        vec![
            "cascade_id",
            "extras",
            "parent_cascade_id",
            "parent_missing",
            // Шаг 9.47 (верификатор): правила из блока <user_rules> базы сессии.
            "session_rules",
            "step_count",
            "steps",
            "subagents",
            // Шаг 5.2-A (верификатор): добавлено поле telemetry.
            "telemetry",
            "trajectory",
            // Шаг 9.43 (верификатор): папка проекта из базы.
            "workspace_uri"
        ]
    );
    assert_eq!(v["parent_cascade_id"], Value::String(PARENT.to_string()));
    assert_eq!(v["parent_missing"], Value::Bool(false));
    let back: SessionDetailsDto = serde_json::from_value(v).unwrap();
    assert_eq!(back, dto);
}

// ---------- ошибки ----------

#[test]
fn o7_empty_or_blank_path_is_invalid_path() {
    for p in ["", " ", "   ", "\t", "\n"] {
        let e = open_err(p);
        assert_eq!(e.code.as_deref(), Some("invalid_path"), "{p:?}");
        assert_eq!(e.message, "database path must not be empty", "{p:?}");
    }
}

#[test]
fn o8_missing_file_is_file_not_found_with_the_given_path() {
    let root = TempDir::new("missing");
    let p = s(&root.path().join("нет такого.db"));
    let e = open_err(&p);
    assert_eq!(e.code.as_deref(), Some("file_not_found"));
    assert_eq!(e.message, format!("database file not found: {p}"));
}

#[test]
fn o9_directory_is_not_a_file() {
    let root = TempDir::new("dir");
    let p = s(root.path());
    let e = open_err(&p);
    assert_eq!(e.code.as_deref(), Some("not_a_file"));
    assert_eq!(e.message, format!("not a file: {p}"));
}

#[test]
fn o10_non_sqlite_file_is_db_error() {
    let root = TempDir::new("notsql");
    let p = root.path().join("text.db");
    fs::write(&p, b"this is not sqlite at all").unwrap();
    let e = open_err(&s(&p));
    assert_eq!(e.code.as_deref(), Some("db"));
    assert!(e.message.contains("not a SQLite database"), "{}", e.message);
}

#[test]
fn o11_foreign_sqlite_database_is_db_error_not_empty_success() {
    let root = TempDir::new("foreign");
    let p = root.path().join("other.db");
    let c = rusqlite::Connection::open(&p).unwrap();
    c.execute_batch("CREATE TABLE notes (id INTEGER PRIMARY KEY, body TEXT); INSERT INTO notes VALUES (1, 'x');").unwrap();
    drop(c);
    let e = open_err(&s(&p));
    assert_eq!(e.code.as_deref(), Some("db"));
    assert!(!e.message.is_empty());
}

#[test]
fn o12_step_decoder_errors_keep_exact_text() {
    let root = TempDir::new("decode");
    let p = root.path().join("a.db");
    make_full_db(&p, "a", &[(0, 15, None)]);
    let e = open_err(&s(&p));
    assert_eq!(e.code.as_deref(), Some("step_decode"));
    assert_eq!(e.message, "step 0 (type 15) is missing step_payload");
}

// ---------- только чтение ----------

fn tree_state(dir: &Path) -> Vec<(String, u64, std::time::SystemTime, Vec<u8>)> {
    let mut v: Vec<_> = fs::read_dir(dir)
        .unwrap()
        .map(|e| {
            let e = e.unwrap();
            let m = e.metadata().unwrap();
            (
                e.file_name().to_string_lossy().into_owned(),
                m.len(),
                m.modified().unwrap(),
                if m.is_file() {
                    fs::read(e.path()).unwrap()
                } else {
                    Vec::new()
                },
            )
        })
        .collect();
    v.sort_by(|a, b| a.0.cmp(&b.0));
    v
}

#[test]
fn o13_opening_never_changes_the_file_or_creates_files_next_to_it() {
    let root = TempDir::new("ro");
    let p = root.path().join("real.db");
    fs::copy(fixture_db(PARENT), &p).unwrap();
    let before = tree_state(root.path());
    let _ = open_ok(&s(&p));
    let _ = open_ok(&s(&p));
    assert_eq!(tree_state(root.path()), before);
}

#[test]
fn o14_failed_open_also_leaves_the_directory_untouched() {
    let root = TempDir::new("ro_err");
    let p = root.path().join("bad.db");
    fs::write(&p, b"garbage").unwrap();
    let before = tree_state(root.path());
    let _ = open_err(&s(&p));
    assert_eq!(tree_state(root.path()), before);
}
