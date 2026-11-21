//! Тесты шага 2.1-A (IPC-ядро сессий). Написаны верификатором; агент не имеет права их менять.
//! Эталоны: tests/fixtures/ipc_sessions_golden.json (генерируется независимым Python-скриптом
//! gen_ipc_sessions_golden.py) и tests/fixtures/decoded_steps_golden.json (шаг 1.4).
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU32, Ordering};

use antigravity_inspector_lib::engine::db_reader::DbReaderError;
use antigravity_inspector_lib::engine::discovery::DiscoveryError;
use antigravity_inspector_lib::engine::summaries::{ConversationInfo, SUMMARIES_FILE_NAME};
use antigravity_inspector_lib::interfaces::ipc_commands::IpcError;
use antigravity_inspector_lib::interfaces::session_ipc::{
    default_roots, discovery_error_code, list_sessions_from_roots, load_session_details_from_roots,
    resolve_roots, SessionDetailsDto, SessionListDto,
};
use serde_json::{json, Value};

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

fn read_json(rel: &str) -> Value {
    serde_json::from_str(
        &fs::read_to_string(fixtures().join(rel)).unwrap_or_else(|e| panic!("{rel}: {e}")),
    )
    .unwrap_or_else(|e| panic!("{rel}: {e}"))
}

// ---------- временные каталоги и синтетические данные ----------

static COUNTER: AtomicU32 = AtomicU32::new(0);

struct TempDir(PathBuf);

impl TempDir {
    fn new(tag: &str) -> Self {
        let n = COUNTER.fetch_add(1, Ordering::SeqCst);
        let dir =
            std::env::temp_dir().join(format!("agi_ipc_test_{}_{}_{}", std::process::id(), tag, n));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).expect("mkdir");
        TempDir(dir)
    }
    fn path(&self) -> &Path {
        &self.0
    }
    fn roots(&self) -> Vec<PathBuf> {
        vec![self.0.clone()]
    }
    fn conv(&self) -> PathBuf {
        let p = self.0.join("conversations");
        fs::create_dir_all(&p).unwrap();
        p
    }
    fn subagents(&self, parent: &str) -> PathBuf {
        let p = self
            .0
            .join("brain")
            .join(parent)
            .join(".system_generated")
            .join("subagents");
        fs::create_dir_all(&p).unwrap();
        p
    }
}

impl Drop for TempDir {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.0);
    }
}

fn pb_string(field: u32, s: &[u8]) -> Vec<u8> {
    let mut out = vec![((field << 3) | 2) as u8, s.len() as u8];
    out.extend_from_slice(s);
    out
}

fn blob_with_parent(parent: Option<&str>) -> Vec<u8> {
    let mut b = pb_string(3, b"some-uuid");
    if let Some(p) = parent {
        b.extend(pb_string(5, p.as_bytes()));
    }
    b.extend(pb_string(6, b"root"));
    b
}

/// Полная синтетическая база: все таблицы, которые читает read_session_db, + blob.
/// steps: (idx, step_type, step_payload).
fn make_full_db(
    path: &Path,
    meta_cascade_id: &str,
    blob: &[u8],
    steps: &[(i64, i64, Option<Vec<u8>>)],
) {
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

fn add_session(root: &TempDir, id: &str, parent: Option<&str>) {
    make_full_db(
        &root.conv().join(format!("{id}.db")),
        id,
        &blob_with_parent(parent),
        &[],
    );
}

fn descriptor_json(id: &str, state: &str, spawn: i64) -> String {
    format!(
        "{{\"conversationId\":\"{id}\",\"subagentDescriptor\":{{\"typeName\":\"research\",\"role\":\"R {id}\"}},\"state\":\"{state}\",\"spawnStepIndex\":{spawn},\"workspaceUris\":[\"file:///x\"]}}"
    )
}

fn add_descriptor(root: &TempDir, parent: &str, child: &str, state: &str, spawn: i64) {
    fs::write(
        root.subagents(parent).join(format!("{child}.json")),
        descriptor_json(child, state, spawn),
    )
    .unwrap();
}

/// Реальные 6 фикстур: .db → <root>/conversations, дескрипторы → brain/<родитель>/.system_generated/subagents.
fn real_root() -> TempDir {
    let root = TempDir::new("real");
    for id in std::iter::once(PARENT).chain(SUBS.iter().copied()) {
        fs::copy(
            fixtures().join("antigravity").join(format!("{id}.db")),
            root.conv().join(format!("{id}.db")),
        )
        .unwrap();
    }
    for id in SUBS {
        fs::copy(
            fixtures()
                .join("discovery_descriptors")
                .join(format!("{id}.json")),
            root.subagents(PARENT).join(format!("{id}.json")),
        )
        .unwrap();
    }
    root
}

fn list_ok(roots: &[PathBuf]) -> SessionListDto {
    list_sessions_from_roots(roots).unwrap_or_else(|e| panic!("list: {e:?}"))
}

fn list_err(roots: &[PathBuf]) -> IpcError {
    list_sessions_from_roots(roots).expect_err("ожидалась ошибка")
}

fn details_ok(roots: &[PathBuf], id: &str) -> SessionDetailsDto {
    load_session_details_from_roots(roots, id).unwrap_or_else(|e| panic!("details {id}: {e:?}"))
}

fn details_err(roots: &[PathBuf], id: &str) -> IpcError {
    load_session_details_from_roots(roots, id).expect_err("ожидалась ошибка")
}

fn keys(v: &Value) -> Vec<String> {
    let mut k: Vec<String> = v.as_object().expect("object").keys().cloned().collect();
    k.sort();
    k
}

// ---------- список сессий ----------

#[test]
fn list_real_six_sessions_matches_golden() {
    let root = real_root();
    let dto = list_ok(&root.roots());
    let mut actual = serde_json::to_value(&dto).unwrap();
    // время изменения зависит от момента копирования: сверяем с файловой системой, затем обнуляем
    for s in actual["sessions"].as_array_mut().unwrap() {
        let id = s["cascade_id"].as_str().unwrap().to_string();
        let md = fs::metadata(root.path().join("conversations").join(format!("{id}.db"))).unwrap();
        let ms = md
            .modified()
            .unwrap()
            .duration_since(std::time::UNIX_EPOCH)
            .unwrap()
            .as_millis() as i64;
        assert_eq!(s["db_modified_unix_ms"].as_i64(), Some(ms), "{id} mtime");
        s["db_modified_unix_ms"] = Value::Null;
    }
    let golden = read_json("ipc_sessions_golden.json");
    assert_eq!(actual, golden["list"]);
}

#[test]
fn list_json_shape_has_all_keys_even_when_null() {
    let root = real_root();
    let v = serde_json::to_value(list_ok(&root.roots())).unwrap();
    assert_eq!(keys(&v), vec!["problems", "root_ids", "sessions"]);
    let first = &v["sessions"][0];
    assert_eq!(
        keys(first),
        vec![
            "cascade_id",
            "child_ids",
            "db_modified_unix_ms",
            "db_size_bytes",
            "has_brain_dir",
            "has_database",
            "info",
            "parent_cascade_id",
            "parent_missing",
            "subagent",
            "trajectory_id"
        ]
    );
    let sub = v["sessions"]
        .as_array()
        .unwrap()
        .iter()
        .find(|s| !s["subagent"].is_null())
        .unwrap();
    assert_eq!(
        keys(&sub["subagent"]),
        vec![
            "role",
            "spawn_step_index",
            "state",
            "state_raw",
            "type_name",
            "workspace_uris"
        ]
    );
}

#[test]
fn list_is_sorted_by_cascade_id() {
    let r = TempDir::new("sorted");
    for id in ["m", "b", "z", "a"] {
        add_session(&r, id, None);
    }
    let ids: Vec<String> = list_ok(&r.roots())
        .sessions
        .into_iter()
        .map(|s| s.cascade_id)
        .collect();
    assert_eq!(ids, vec!["a", "b", "m", "z"]);
}

#[test]
fn list_never_opens_databases() {
    // файл с мусором вместо SQLite: в быстром списке он обязан появиться как сессия без проблем
    let r = TempDir::new("noopen");
    fs::write(r.conv().join("garbage.db"), b"this is not sqlite").unwrap();
    let dto = list_ok(&r.roots());
    assert_eq!(dto.sessions.len(), 1);
    let s = &dto.sessions[0];
    assert_eq!(s.cascade_id, "garbage");
    assert!(s.has_database);
    assert_eq!(s.trajectory_id, None);
    assert_eq!(s.db_size_bytes, Some(18));
    assert!(dto.problems.is_empty());
    assert_eq!(dto.root_ids, vec!["garbage"]);
}

#[test]
fn list_descriptor_only_session_has_no_database() {
    let r = TempDir::new("phantom");
    add_session(&r, "p", None);
    add_descriptor(&r, "p", "ghost", "SUBAGENT_STATE_ALIVE", 7);
    let dto = list_ok(&r.roots());
    let g = dto
        .sessions
        .iter()
        .find(|s| s.cascade_id == "ghost")
        .unwrap();
    assert!(!g.has_database);
    assert_eq!(g.db_size_bytes, None);
    assert_eq!(g.db_modified_unix_ms, None);
    assert_eq!(g.parent_cascade_id.as_deref(), Some("p"));
    assert_eq!(g.subagent.as_ref().unwrap().spawn_step_index, 7);
    assert_eq!(
        dto.sessions
            .iter()
            .find(|s| s.cascade_id == "p")
            .unwrap()
            .child_ids,
        vec!["ghost"]
    );
}

#[test]
fn list_unknown_subagent_state_keeps_raw_text() {
    let r = TempDir::new("state");
    add_session(&r, "p", None);
    add_descriptor(&r, "p", "c1", "SUBAGENT_STATE_PAUSED", 0);
    add_descriptor(&r, "p", "c2", "SUBAGENT_STATE_KILLED", 1);
    add_descriptor(&r, "p", "c3", "SUBAGENT_STATE_ALIVE", 2);
    let dto = list_ok(&r.roots());
    let get = |id: &str| {
        dto.sessions
            .iter()
            .find(|s| s.cascade_id == id)
            .unwrap()
            .subagent
            .clone()
            .unwrap()
    };
    let c1 = get("c1");
    assert_eq!(
        (c1.state.as_str(), c1.state_raw.as_deref()),
        ("unknown", Some("SUBAGENT_STATE_PAUSED"))
    );
    let c2 = get("c2");
    assert_eq!((c2.state.as_str(), c2.state_raw), ("killed", None));
    let c3 = get("c3");
    assert_eq!((c3.state.as_str(), c3.state_raw), ("alive", None));
}

#[test]
fn list_orphan_is_root_with_parent_missing() {
    let r = TempDir::new("orphan");
    add_session(&r, "child", None);
    add_descriptor(&r, "lost-parent", "child", "SUBAGENT_STATE_ALIVE", 3);
    let dto = list_ok(&r.roots());
    let c = dto
        .sessions
        .iter()
        .find(|s| s.cascade_id == "child")
        .unwrap();
    assert_eq!(c.parent_cascade_id.as_deref(), Some("lost-parent"));
    assert!(c.parent_missing);
    assert!(dto.root_ids.contains(&"child".to_string()));
}

#[test]
fn list_reports_invalid_descriptor_as_problem_and_keeps_the_rest() {
    let r = TempDir::new("baddesc");
    add_session(&r, "p", None);
    add_descriptor(&r, "p", "ok1", "SUBAGENT_STATE_ALIVE", 1);
    let bad = r.subagents("p").join("bad.json");
    fs::write(&bad, "{ not json").unwrap();
    let dto = list_ok(&r.roots());
    assert_eq!(dto.problems.len(), 1);
    let p = &dto.problems[0];
    assert_eq!(p.code, "invalid_descriptor");
    assert_eq!(p.path, bad.display().to_string());
    assert!(
        p.message.starts_with("invalid subagent descriptor "),
        "{}",
        p.message
    );
    assert!(dto.sessions.iter().any(|s| s.cascade_id == "ok1"));
    assert!(!dto.sessions.iter().any(|s| s.cascade_id == "bad"));
}

#[test]
fn list_empty_roots_is_empty_not_error() {
    let dto = list_ok(&[]);
    assert!(dto.sessions.is_empty() && dto.root_ids.is_empty() && dto.problems.is_empty());
}

#[test]
fn list_missing_root_is_typed_error() {
    let missing = std::env::temp_dir().join(format!("agi_ipc_missing_{}", std::process::id()));
    let _ = fs::remove_dir_all(&missing);
    let e = list_err(std::slice::from_ref(&missing));
    assert_eq!(e.code.as_deref(), Some("root_not_found"));
    assert_eq!(
        e.message,
        format!("discovery root not found: {}", missing.display())
    );
}

#[test]
fn list_structural_errors_keep_code_and_discovery_text() {
    // дубликат базы в двух корнях
    let a = TempDir::new("dupa");
    let b = TempDir::new("dupb");
    add_session(&a, "x", None);
    add_session(&b, "x", None);
    let e = list_err(&[a.path().to_path_buf(), b.path().to_path_buf()]);
    assert_eq!(e.code.as_deref(), Some("duplicate_session"));
    assert_eq!(
        e.message,
        DiscoveryError::DuplicateSession {
            cascade_id: "x".to_string(),
            first_path: a.conv().join("x.db").display().to_string(),
            second_path: b.conv().join("x.db").display().to_string(),
        }
        .to_string()
    );
    // цикл по дескрипторам (в быстром режиме родитель известен только из дескрипторов)
    let c = TempDir::new("cyc");
    add_session(&c, "a", None);
    add_session(&c, "b", None);
    add_descriptor(&c, "a", "b", "SUBAGENT_STATE_ALIVE", 0);
    add_descriptor(&c, "b", "a", "SUBAGENT_STATE_ALIVE", 0);
    let e = list_err(&c.roots());
    assert_eq!(e.code.as_deref(), Some("cycle_detected"));
    assert_eq!(
        e.message,
        DiscoveryError::CycleDetected {
            cycle: vec!["a".to_string(), "b".to_string()]
        }
        .to_string()
    );
}

#[test]
fn discovery_error_codes_are_stable_for_every_variant() {
    let s = |x: &str| x.to_string();
    let cases: Vec<(DiscoveryError, &str)> = vec![
        (
            DiscoveryError::RootNotFound { path: s("p") },
            "root_not_found",
        ),
        (
            DiscoveryError::Io {
                path: s("p"),
                detail: s("d"),
            },
            "io",
        ),
        (
            DiscoveryError::Db {
                path: s("p"),
                source: DbReaderError::NotFound { path: s("p") },
            },
            "db",
        ),
        (
            DiscoveryError::DbNameMismatch {
                path: s("p"),
                file_stem: s("a"),
                cascade_id: s("b"),
            },
            "db_name_mismatch",
        ),
        (
            DiscoveryError::InvalidDescriptor {
                path: s("p"),
                detail: s("d"),
            },
            "invalid_descriptor",
        ),
        (
            DiscoveryError::ParentMismatch {
                cascade_id: s("a"),
                db_parent: s("b"),
                descriptor_parent: s("c"),
            },
            "parent_mismatch",
        ),
        (
            DiscoveryError::DuplicateSession {
                cascade_id: s("a"),
                first_path: s("f"),
                second_path: s("g"),
            },
            "duplicate_session",
        ),
        (
            DiscoveryError::CycleDetected {
                cycle: vec![s("a")],
            },
            "cycle_detected",
        ),
    ];
    for (err, code) in cases {
        assert_eq!(discovery_error_code(&err), code, "{err}");
    }
}

// ---------- детали сессии ----------

#[test]
fn details_of_every_real_session_match_goldens() {
    let root = real_root();
    let golden = read_json("ipc_sessions_golden.json");
    let steps_golden = read_json("decoded_steps_golden.json");
    for id in std::iter::once(PARENT).chain(SUBS.iter().copied()) {
        let dto = details_ok(&root.roots(), id);
        let exp = &golden["details"][id];
        assert_eq!(dto.cascade_id, id);
        assert_eq!(
            serde_json::to_value(&dto.trajectory).unwrap(),
            exp["trajectory"],
            "{id} trajectory"
        );
        assert_eq!(
            dto.parent_cascade_id.as_deref(),
            exp["parent_cascade_id"].as_str(),
            "{id} parent"
        );
        assert!(!dto.parent_missing, "{id}");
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
fn details_json_shape_has_exact_keys() {
    let root = real_root();
    let v = serde_json::to_value(details_ok(&root.roots(), SUBS[0])).unwrap();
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
    assert_eq!(
        keys(&v["trajectory"]),
        vec!["cascade_id", "source", "trajectory_id", "trajectory_type"]
    );
}

#[test]
fn details_dto_roundtrips_through_json() {
    let root = real_root();
    let dto = details_ok(&root.roots(), SUBS[1]);
    let back: SessionDetailsDto =
        serde_json::from_value(serde_json::to_value(&dto).unwrap()).unwrap();
    assert_eq!(back, dto);
    let list = list_ok(&root.roots());
    let back: SessionListDto =
        serde_json::from_value(serde_json::to_value(&list).unwrap()).unwrap();
    assert_eq!(back, list);
}

#[test]
fn details_unknown_session_is_typed_error_and_ids_are_never_paths() {
    let root = real_root();
    for id in [
        "no-such-session",
        "../evil",
        "",
        "conversations/7363ff4a-5f34-40b5-85c8-0b899c254816",
    ] {
        let e = details_err(&root.roots(), id);
        assert_eq!(e.code.as_deref(), Some("session_not_found"), "{id:?}");
        assert_eq!(e.message, format!("session not found: {id}"));
    }
}

#[test]
fn details_of_descriptor_only_session_is_typed_error() {
    let r = TempDir::new("ghost");
    add_session(&r, "p", None);
    add_descriptor(&r, "p", "ghost", "SUBAGENT_STATE_ALIVE", 1);
    let e = details_err(&r.roots(), "ghost");
    assert_eq!(e.code.as_deref(), Some("session_without_database"));
    assert_eq!(
        e.message,
        "session ghost has no database (known only from a subagent descriptor)"
    );
}

#[test]
fn details_of_corrupt_database_is_db_error() {
    let r = TempDir::new("corrupt");
    fs::write(r.conv().join("bad.db"), b"this is not sqlite at all").unwrap();
    let e = details_err(&r.roots(), "bad");
    assert_eq!(e.code.as_deref(), Some("db"));
    assert!(e.message.contains("not a SQLite database"), "{}", e.message);
}

#[test]
fn details_detects_database_identity_mismatch() {
    let r = TempDir::new("ident");
    make_full_db(
        &r.conv().join("a.db"),
        "other-id",
        &blob_with_parent(None),
        &[],
    );
    let e = details_err(&r.roots(), "a");
    assert_eq!(e.code.as_deref(), Some("identity_mismatch"));
    assert_eq!(
        e.message,
        "database of session a reports cascade_id other-id"
    );
}

#[test]
fn details_reports_step_decoder_errors_with_exact_text() {
    let r = TempDir::new("decode");
    // шаг модели (type 15) без step_payload — декодер обязан отказать
    make_full_db(
        &r.conv().join("a.db"),
        "a",
        &blob_with_parent(None),
        &[(0, 15, None)],
    );
    let e = details_err(&r.roots(), "a");
    assert_eq!(e.code.as_deref(), Some("step_decode"));
    assert_eq!(e.message, "step 0 (type 15) is missing step_payload");
}

#[test]
fn details_works_across_multiple_roots_and_keeps_unknown_step_types() {
    let a = TempDir::new("ma");
    let b = TempDir::new("mb");
    add_session(&a, "first", None);
    make_full_db(
        &b.conv().join("second.db"),
        "second",
        &blob_with_parent(Some("first")),
        &[(0, 999, None), (1, 999, None)],
    );
    let roots = vec![a.path().to_path_buf(), b.path().to_path_buf()];
    let dto = details_ok(&roots, "second");
    assert_eq!(dto.step_count, 2);
    assert_eq!(
        dto.steps.iter().map(|s| s.idx).collect::<Vec<_>>(),
        vec![0, 1]
    );
    assert_eq!(
        serde_json::to_value(&dto.steps[0].step_type).unwrap(),
        json!({"Unknown": 999})
    );
    assert_eq!(dto.trajectory.cascade_id, "second");
    // в быстром режиме родитель из базы неизвестен, дескриптора нет → None
    assert_eq!(dto.parent_cascade_id, None);
}

#[test]
fn details_marks_orphan_with_parent_missing() {
    let r = TempDir::new("orphan2");
    make_full_db(
        &r.conv().join("child.db"),
        "child",
        &blob_with_parent(None),
        &[],
    );
    add_descriptor(&r, "lost", "child", "SUBAGENT_STATE_ALIVE", 0);
    let dto = details_ok(&r.roots(), "child");
    assert_eq!(dto.parent_cascade_id.as_deref(), Some("lost"));
    assert!(dto.parent_missing);
    assert_eq!(dto.step_count, 0);
    assert!(dto.steps.is_empty());
}

#[test]
fn details_propagates_discovery_errors() {
    let missing = std::env::temp_dir().join(format!("agi_ipc_missing2_{}", std::process::id()));
    let _ = fs::remove_dir_all(&missing);
    let e = details_err(std::slice::from_ref(&missing), "x");
    assert_eq!(e.code.as_deref(), Some("root_not_found"));
    assert_eq!(
        e.message,
        format!("discovery root not found: {}", missing.display())
    );
}

// ---------- корни ----------

#[test]
fn resolve_roots_uses_explicit_roots_in_order_and_ignores_home() {
    let got = resolve_roots(
        Some(vec!["b".to_string(), "a".to_string()]),
        Some(PathBuf::from("home")),
    )
    .unwrap();
    assert_eq!(got, vec![PathBuf::from("b"), PathBuf::from("a")]);
    assert_eq!(
        resolve_roots(Some(vec![]), None).unwrap(),
        Vec::<PathBuf>::new()
    );
}

#[test]
fn resolve_roots_defaults_to_gemini_antigravity_under_home() {
    let home = PathBuf::from("some").join("home");
    let expected = vec![home.join(".gemini").join("antigravity")];
    assert_eq!(resolve_roots(None, Some(home.clone())).unwrap(), expected);
    assert_eq!(default_roots(&home), expected);
}

#[test]
fn resolve_roots_errors_are_typed() {
    let e = resolve_roots(None, None).unwrap_err();
    assert_eq!(
        (e.code.as_deref(), e.message.as_str()),
        (Some("home_unavailable"), "cannot determine home directory")
    );
    for bad in [
        vec!["".to_string()],
        vec!["ok".to_string(), "  ".to_string()],
    ] {
        let e = resolve_roots(Some(bad), Some(PathBuf::from("h"))).unwrap_err();
        assert_eq!(
            (e.code.as_deref(), e.message.as_str()),
            (Some("invalid_roots"), "root path must not be empty")
        );
    }
}

// ---------- IpcError ----------

#[test]
fn ipc_error_code_is_optional_and_backward_compatible() {
    let old: IpcError = serde_json::from_value(json!({"message": "boom"})).unwrap();
    assert_eq!(old.code, None);
    assert_eq!(
        serde_json::to_value(&old).unwrap(),
        json!({"message": "boom"})
    );
    let coded = IpcError::new("x_code", "text");
    assert_eq!(coded.code.as_deref(), Some("x_code"));
    assert_eq!(coded.message, "text");
    assert_eq!(
        serde_json::to_value(&coded).unwrap(),
        json!({"message": "text", "code": "x_code"})
    );
    let back: IpcError =
        serde_json::from_value(json!({"message": "text", "code": "x_code"})).unwrap();
    assert_eq!(back, coded);
}

// ---------- сводка сессий в списке ----------

fn summary_ddl_from_fixture() -> String {
    let tmp = TempDir::new("sum_ddl");
    let copy = tmp.path().join(SUMMARIES_FILE_NAME);
    fs::copy(
        fixtures().join("summaries").join(SUMMARIES_FILE_NAME),
        &copy,
    )
    .unwrap();
    let conn = rusqlite::Connection::open(&copy).unwrap();
    conn.query_row(
        "SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'conversation_summaries'",
        [],
        |row| row.get(0),
    )
    .unwrap()
}

/// conversation_id, title, preview, step_count, last_modified_time, workspace_uris, agent_name, parent_conversation_id
type SummaryRow<'a> = (
    &'a str,
    &'a str,
    &'a str,
    i64,
    &'a str,
    &'a str,
    &'a str,
    &'a str,
);

fn write_summaries_db(root: &TempDir, rows: &[SummaryRow<'_>]) -> PathBuf {
    let ddl = summary_ddl_from_fixture();
    let db_path = root.path().join(SUMMARIES_FILE_NAME);
    let conn = rusqlite::Connection::open(&db_path).unwrap();
    conn.execute_batch(&ddl).unwrap();
    for (cid, title, preview, step_count, modified, uris, agent, parent) in rows {
        conn.execute(
            "INSERT INTO conversation_summaries (conversation_id, title, preview, step_count, last_modified_time, workspace_uris, agent_name, parent_conversation_id, last_user_input_time) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, '')",
            rusqlite::params![cid, title, preview, step_count, modified, uris, agent, parent],
        )
        .unwrap();
    }
    db_path
}

#[test]
fn list_with_real_summaries_populates_info_for_all_six_sessions() {
    let root = real_root();
    fs::copy(
        fixtures().join("summaries").join(SUMMARIES_FILE_NAME),
        root.path().join(SUMMARIES_FILE_NAME),
    )
    .unwrap();

    let dto = list_ok(&root.roots());
    assert!(dto.problems.is_empty(), "{:?}", dto.problems);
    assert_eq!(dto.sessions.len(), 6);

    let by_id: std::collections::BTreeMap<String, Option<ConversationInfo>> = dto
        .sessions
        .into_iter()
        .map(|s| (s.cascade_id, s.info))
        .collect();

    assert_eq!(
        by_id.get(PARENT).and_then(|o| o.as_ref()),
        Some(&ConversationInfo {
            title: "Comprehensive System Capabilities Test".to_string(),
            preview: "Comprehensive System Capabilities Test".to_string(),
            step_count: 103,
            last_modified_unix_ms: 1792278798170,
            workspace_uris: vec!["file:///f%3A/AI/Antigravity".to_string()],
            agent_name: String::new(),
            parent_conversation_id: None,
        })
    );
    assert_eq!(
        by_id.get(SUBS[0]).and_then(|o| o.as_ref()),
        Some(&ConversationInfo {
            title: String::new(),
            preview: String::new(),
            step_count: 6,
            last_modified_unix_ms: 1792278100791,
            workspace_uris: vec!["file:///f%3A/AI/Antigravity".to_string()],
            agent_name: "research".to_string(),
            parent_conversation_id: Some(PARENT.to_string()),
        })
    );

    let expected_times = [
        (SUBS[0], 1792278100791_i64),
        (SUBS[1], 1792278674540_i64),
        (PARENT, 1792278798170_i64),
        (SUBS[2], 1792278687317_i64),
        (SUBS[3], 1792278115733_i64),
        (SUBS[4], 1792278717326_i64),
    ];
    for (id, expected_ms) in expected_times {
        let info = by_id
            .get(id)
            .and_then(|o| o.as_ref())
            .unwrap_or_else(|| panic!("missing info for {id}"));
        assert_eq!(info.last_modified_unix_ms, expected_ms, "{id}");
    }
}

#[test]
fn list_without_summaries_file_sets_info_none_and_no_problems() {
    let r = TempDir::new("nosum");
    add_session(&r, "s1", None);
    add_session(&r, "s2", None);
    let dto = list_ok(&r.roots());
    assert!(dto.problems.is_empty(), "{:?}", dto.problems);
    assert_eq!(dto.sessions.len(), 2);
    for s in &dto.sessions {
        assert_eq!(s.info, None, "{}", s.cascade_id);
    }
    let val = serde_json::to_value(&dto).unwrap();
    for s in val["sessions"].as_array().unwrap() {
        assert_eq!(s.get("info"), Some(&Value::Null));
    }
}

#[test]
fn list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions() {
    let r = TempDir::new("badsum");
    add_session(&r, "s1", None);
    add_session(&r, "s2", None);
    let sum_path = r.path().join(SUMMARIES_FILE_NAME);
    fs::write(&sum_path, b"not a sqlite file").unwrap();

    let dto = list_ok(&r.roots());
    assert_eq!(dto.sessions.len(), 2);
    for s in &dto.sessions {
        assert_eq!(s.info, None, "{}", s.cascade_id);
    }
    assert_eq!(dto.problems.len(), 1);
    assert_eq!(dto.problems[0].code, "summaries");
    assert_eq!(dto.problems[0].path, sum_path.display().to_string());
    assert!(!dto.problems[0].message.is_empty());
}

#[test]
fn list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others() {
    let r = TempDir::new("badrow");
    add_session(&r, "s1", None);
    add_session(&r, "s2", None);
    let sum_path = write_summaries_db(
        &r,
        &[
            (
                "s1",
                "Title 1",
                "Prev 1",
                10,
                "2026-10-17 23:13:18.170343+00:00",
                r#"["file:///w"]"#,
                "builder",
                "",
            ),
            (
                "s2",
                "Title 2",
                "Prev 2",
                5,
                "not-a-time",
                "[]",
                "research",
                "",
            ),
            (
                "orphan_summary_only",
                "Orphan",
                "",
                1,
                "2026-10-17 23:13:18+00:00",
                "[]",
                "",
                "",
            ),
        ],
    );

    let dto = list_ok(&r.roots());
    assert_eq!(dto.sessions.len(), 2);
    let s1 = dto.sessions.iter().find(|s| s.cascade_id == "s1").unwrap();
    let s2 = dto.sessions.iter().find(|s| s.cascade_id == "s2").unwrap();
    assert!(s1.info.is_some());
    assert_eq!(s1.info.as_ref().unwrap().title, "Title 1");
    assert_eq!(s2.info, None);

    assert_eq!(dto.problems.len(), 1);
    assert_eq!(dto.problems[0].code, "summary_row");
    assert_eq!(dto.problems[0].path, format!("{}#s2", sum_path.display()));
    assert_eq!(
        dto.problems[0].message,
        "bad last_modified_time: not-a-time"
    );
}

#[test]
fn list_across_two_roots_merges_summaries_first_root_wins() {
    let r1 = TempDir::new("sum_r1");
    let r2 = TempDir::new("sum_r2");
    add_session(&r1, "a", None);
    add_session(&r1, "shared", None);
    add_session(&r2, "c", None);

    write_summaries_db(
        &r1,
        &[
            (
                "a",
                "A from r1",
                "",
                1,
                "2026-10-17 23:13:18+00:00",
                "[]",
                "",
                "",
            ),
            (
                "shared",
                "Shared from r1",
                "",
                2,
                "2026-10-17 23:13:18+00:00",
                "[]",
                "first",
                "",
            ),
        ],
    );
    write_summaries_db(
        &r2,
        &[
            (
                "shared",
                "Shared from r2",
                "",
                99,
                "2026-10-17 23:13:18+00:00",
                "[]",
                "second",
                "",
            ),
            (
                "c",
                "C from r2",
                "",
                3,
                "2026-10-17 23:13:18+00:00",
                "[]",
                "",
                "",
            ),
        ],
    );

    let dto = list_ok(&[r1.path().to_path_buf(), r2.path().to_path_buf()]);
    assert!(dto.problems.is_empty(), "{:?}", dto.problems);

    let title_of = |id: &str| {
        dto.sessions
            .iter()
            .find(|s| s.cascade_id == id)
            .unwrap()
            .info
            .as_ref()
            .unwrap()
            .title
            .as_str()
    };
    assert_eq!(title_of("a"), "A from r1");
    assert_eq!(title_of("shared"), "Shared from r1");
    assert_eq!(title_of("c"), "C from r2");
}
