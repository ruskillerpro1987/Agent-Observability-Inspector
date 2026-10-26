//! Тесты шага 1.6 (discovery). Написаны верификатором; агент не имеет права их менять.
use std::collections::BTreeMap;
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU32, Ordering};

use antigravity_inspector_lib::engine::db_reader::{read_session_identity, DbReaderError};
use antigravity_inspector_lib::engine::discovery::{
    discover_sessions, discover_sessions_with, parse_subagent_descriptor, DiscoveryError,
    DiscoveryOptions, DiscoveryProblem, IdentityMode, SessionGraph, SubagentState,
};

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

// ---------- временные каталоги и синтетические данные ----------

static COUNTER: AtomicU32 = AtomicU32::new(0);

struct TempDir(PathBuf);

impl TempDir {
    fn new(tag: &str) -> Self {
        let n = COUNTER.fetch_add(1, Ordering::SeqCst);
        let dir = std::env::temp_dir().join(format!(
            "agi_disc_test_{}_{}_{}",
            std::process::id(),
            tag,
            n
        ));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).expect("mkdir");
        TempDir(dir)
    }
    fn path(&self) -> &Path {
        &self.0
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
    fn brain(&self, id: &str) -> PathBuf {
        let p = self.0.join("brain").join(id);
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

fn pb_varint(field: u32, v: u8) -> Vec<u8> {
    vec![(field << 3) as u8, v]
}

/// Синтетическая сессия: trajectory_meta + trajectory_metadata_blob('main') с полем .5 = parent.
fn make_db(path: &Path, trajectory_id: &str, cascade_id: &str, blob: &[u8]) {
    let _ = fs::remove_file(path);
    let c = rusqlite::Connection::open(path).unwrap();
    c.execute_batch(
        "CREATE TABLE trajectory_meta (trajectory_id TEXT, cascade_id TEXT, trajectory_type INTEGER, source INTEGER);
         CREATE TABLE trajectory_metadata_blob (id TEXT PRIMARY KEY, data BLOB);",
    )
    .unwrap();
    c.execute(
        "INSERT INTO trajectory_meta VALUES (?1, ?2, 4, 1)",
        rusqlite::params![trajectory_id, cascade_id],
    )
    .unwrap();
    c.execute(
        "INSERT INTO trajectory_metadata_blob VALUES ('main', ?1)",
        rusqlite::params![blob],
    )
    .unwrap();
}

fn blob_with_parent(parent: Option<&str>) -> Vec<u8> {
    let mut b = pb_string(3, b"some-uuid");
    if let Some(p) = parent {
        b.extend(pb_string(5, p.as_bytes()));
    }
    b.extend(pb_string(6, b"root"));
    b
}

fn add_session(root: &TempDir, id: &str, parent: Option<&str>) {
    make_db(
        &root.conv().join(format!("{id}.db")),
        &format!("traj-{id}"),
        id,
        &blob_with_parent(parent),
    );
}

fn descriptor_json(id: &str, state: &str, spawn: i64) -> String {
    format!(
        "{{\"conversationId\":\"{id}\",\"subagentDescriptor\":{{\"typeName\":\"research\",\"role\":\"R {id}\"}},\"state\":\"{state}\",\"spawnStepIndex\":{spawn},\"workspaceUris\":[\"file:///x\"]}}"
    )
}

fn add_descriptor(root: &TempDir, parent: &str, child: &str, spawn: i64) {
    fs::write(
        root.subagents(parent).join(format!("{child}.json")),
        descriptor_json(child, "SUBAGENT_STATE_ALIVE", spawn),
    )
    .unwrap();
}

/// Реальные 6 фикстур: .db копируются в <root>/conversations, дескрипторы — в brain/<родитель>/.system_generated/subagents.
fn real_root(with_descriptors: bool) -> TempDir {
    let root = TempDir::new("real");
    for id in std::iter::once(PARENT).chain(SUBS.iter().copied()) {
        fs::copy(
            fixtures().join("antigravity").join(format!("{id}.db")),
            root.conv().join(format!("{id}.db")),
        )
        .unwrap();
    }
    if with_descriptors {
        for id in SUBS {
            fs::copy(
                fixtures()
                    .join("discovery_descriptors")
                    .join(format!("{id}.json")),
                root.subagents(PARENT).join(format!("{id}.json")),
            )
            .unwrap();
        }
    }
    root
}

fn err_of(roots: &[PathBuf]) -> DiscoveryError {
    discover_sessions(roots).expect_err("ожидалась ошибка")
}

fn ok_of(roots: &[PathBuf]) -> SessionGraph {
    discover_sessions(roots).unwrap_or_else(|e| panic!("discover_sessions: {e}"))
}

// ---------- реальные данные против golden ----------

#[test]
fn discovery_real_six_sessions_match_golden() {
    let root = real_root(true);
    let g = ok_of(&[root.path().to_path_buf()]);
    let golden: serde_json::Value = serde_json::from_str(
        &fs::read_to_string(fixtures().join("discovery_golden.json")).unwrap(),
    )
    .unwrap();

    assert_eq!(g.sessions.len(), 6);
    let gs = golden["sessions"].as_object().unwrap();
    assert_eq!(
        g.sessions.keys().cloned().collect::<Vec<_>>(),
        gs.keys().cloned().collect::<Vec<_>>()
    );
    for (id, exp) in gs {
        let s = &g.sessions[id];
        assert_eq!(&s.cascade_id, id);
        assert_eq!(
            s.trajectory_id.as_deref(),
            exp["trajectory_id"].as_str(),
            "{id} trajectory_id"
        );
        assert_eq!(
            s.parent_id.as_deref(),
            exp["parent_id"].as_str(),
            "{id} parent_id"
        );
        assert!(!s.parent_missing, "{id}");
        assert_eq!(
            s.db_path,
            Some(root.path().join("conversations").join(format!("{id}.db"))),
            "{id} db_path"
        );
        match exp["descriptor"].as_object() {
            None => assert!(s.descriptor.is_none(), "{id}"),
            Some(d) => {
                let sd = s
                    .descriptor
                    .as_ref()
                    .unwrap_or_else(|| panic!("{id}: нет descriptor"));
                assert_eq!(sd.type_name, d["type_name"].as_str().unwrap());
                assert_eq!(sd.role, d["role"].as_str().unwrap());
                let state = match d["state"].as_str().unwrap() {
                    "SUBAGENT_STATE_ALIVE" => SubagentState::Alive,
                    "SUBAGENT_STATE_KILLED" => SubagentState::Killed,
                    other => panic!("{other}"),
                };
                assert_eq!(sd.state, state, "{id}");
                assert_eq!(sd.spawn_step_index, d["spawn_step_index"].as_i64().unwrap());
                let uris: Vec<&str> = d["workspace_uris"]
                    .as_array()
                    .unwrap()
                    .iter()
                    .map(|x| x.as_str().unwrap())
                    .collect();
                assert_eq!(sd.workspace_uris, uris);
            }
        }
    }
    let roots: Vec<&str> = golden["root_ids"]
        .as_array()
        .unwrap()
        .iter()
        .map(|x| x.as_str().unwrap())
        .collect();
    assert_eq!(g.root_ids, roots);
    let mut exp_children: BTreeMap<String, Vec<String>> = BTreeMap::new();
    for (k, v) in golden["children"].as_object().unwrap() {
        exp_children.insert(
            k.clone(),
            v.as_array()
                .unwrap()
                .iter()
                .map(|x| x.as_str().unwrap().to_string())
                .collect(),
        );
    }
    assert_eq!(g.children, exp_children);
}

#[test]
fn discovery_real_six_sessions_without_descriptors_still_link_by_database() {
    let root = real_root(false);
    let g = ok_of(&[root.path().to_path_buf()]);
    assert_eq!(g.root_ids, vec![PARENT.to_string()]);
    for id in SUBS {
        assert_eq!(g.sessions[id].parent_id.as_deref(), Some(PARENT));
        assert!(g.sessions[id].descriptor.is_none());
    }
    // без дескрипторов порядок детей — по cascade_id (spawn_step_index неизвестен)
    let mut sorted: Vec<String> = SUBS.iter().map(|s| s.to_string()).collect();
    sorted.sort();
    assert_eq!(g.children[PARENT], sorted);
}

#[test]
fn discovery_is_deterministic_regardless_of_root_order() {
    let a = real_root(true);
    let b = TempDir::new("other");
    add_session(&b, "zzzz-other", None);
    let r1 = [a.path().to_path_buf(), b.path().to_path_buf()];
    let r2 = [b.path().to_path_buf(), a.path().to_path_buf()];
    let g1 = ok_of(&r1);
    let g2 = ok_of(&r2);
    assert_eq!(g1, g2);
    assert_eq!(
        g1.root_ids,
        vec![PARENT.to_string(), "zzzz-other".to_string()]
    );
}

// ---------- read_session_identity ----------

#[test]
fn identity_reads_meta_and_parent_from_real_fixtures() {
    let p = read_session_identity(&fixtures().join("antigravity").join(format!("{PARENT}.db")))
        .unwrap();
    assert_eq!(p.trajectory_meta.cascade_id, PARENT);
    assert_eq!(
        p.trajectory_meta.trajectory_id,
        "11679288-bb7a-4662-bebd-296b56fb2b0c"
    );
    assert_eq!(p.parent_cascade_id, None);
    let c = read_session_identity(
        &fixtures()
            .join("antigravity")
            .join(format!("{}.db", SUBS[0])),
    )
    .unwrap();
    assert_eq!(
        c.trajectory_meta.trajectory_id,
        "072776f0-0eae-46f3-bb3a-8d4e7a635a17"
    );
    assert_eq!(c.parent_cascade_id.as_deref(), Some(PARENT));
}

#[test]
fn identity_rejects_bad_parent_field_and_blob_shapes() {
    let dir = TempDir::new("ident");
    let p = dir.path().join("x.db");
    let cases: Vec<(&str, Vec<u8>)> = vec![
        ("пустая строка в .5", pb_string(5, b"")),
        ("не UTF-8 в .5", pb_string(5, &[0xff, 0xfe])),
        ("varint в .5", pb_varint(5, 1)),
        (
            "дубликат .5",
            [pb_string(5, b"a"), pb_string(5, b"b")].concat(),
        ),
        ("битый protobuf", vec![0x2a, 0x05, b'a']),
    ];
    for (name, blob) in cases {
        make_db(&p, "t", "x", &blob);
        match read_session_identity(&p) {
            Err(DbReaderError::Schema { .. }) => {}
            other => panic!("{name}: ожидалась Schema, получено {other:?}"),
        }
    }
    // отсутствие строки 'main'
    make_db(&p, "t", "x", &blob_with_parent(None));
    {
        let c = rusqlite::Connection::open(&p).unwrap();
        c.execute("DELETE FROM trajectory_metadata_blob", [])
            .unwrap();
    }
    assert!(matches!(
        read_session_identity(&p),
        Err(DbReaderError::Schema { .. })
    ));
    // отсутствие таблицы
    make_db(&p, "t", "x", &blob_with_parent(None));
    {
        let c = rusqlite::Connection::open(&p).unwrap();
        c.execute("DROP TABLE trajectory_metadata_blob", [])
            .unwrap();
    }
    assert!(matches!(
        read_session_identity(&p),
        Err(DbReaderError::Schema { .. })
    ));
    // отсутствующий файл
    assert!(matches!(
        read_session_identity(&dir.path().join("none.db")),
        Err(DbReaderError::NotFound { .. })
    ));
}

// ---------- структура графа ----------

#[test]
fn root_session_without_field_5_has_no_parent() {
    let r = TempDir::new("root");
    add_session(&r, "a", None);
    let g = ok_of(&[r.path().to_path_buf()]);
    assert_eq!(g.sessions["a"].parent_id, None);
    assert!(!g.sessions["a"].parent_missing);
    assert_eq!(g.root_ids, vec!["a".to_string()]);
    assert!(g.children.is_empty());
}

#[test]
fn parent_missing_marks_orphan_as_root() {
    let r = TempDir::new("orphan");
    add_session(&r, "child", Some("ghost-parent"));
    let g = ok_of(&[r.path().to_path_buf()]);
    assert_eq!(
        g.sessions["child"].parent_id.as_deref(),
        Some("ghost-parent")
    );
    assert!(g.sessions["child"].parent_missing);
    assert_eq!(g.root_ids, vec!["child".to_string()]);
    assert!(g.children.is_empty());
    assert!(!g.sessions.contains_key("ghost-parent"));
}

#[test]
fn descriptor_without_database_creates_phantom_session() {
    let r = TempDir::new("phantom");
    add_session(&r, "p", None);
    add_descriptor(&r, "p", "c", 7);
    r.brain("c"); // brain-папка у «призрака» есть
    let g = ok_of(&[r.path().to_path_buf()]);
    let c = &g.sessions["c"];
    assert_eq!(c.trajectory_id, None);
    assert_eq!(c.db_path, None);
    assert_eq!(c.brain_dir, Some(r.path().join("brain").join("c")));
    assert_eq!(c.parent_id.as_deref(), Some("p"));
    assert!(!c.parent_missing);
    assert_eq!(c.descriptor.as_ref().unwrap().spawn_step_index, 7);
    assert_eq!(g.children["p"], vec!["c".to_string()]);
    assert_eq!(g.root_ids, vec!["p".to_string()]);
    // у родителя brain-папка есть (создана для subagents/), у «p» без db она тоже есть
    assert_eq!(
        g.sessions["p"].brain_dir,
        Some(r.path().join("brain").join("p"))
    );
}

#[test]
fn descriptor_of_parent_without_database_makes_parent_missing() {
    let r = TempDir::new("noparentdb");
    add_descriptor(&r, "p-no-db", "c", 1);
    let g = ok_of(&[r.path().to_path_buf()]);
    assert!(g.sessions["c"].parent_missing);
    assert_eq!(g.root_ids, vec!["c".to_string()]);
    assert!(!g.sessions.contains_key("p-no-db"));
}

#[test]
fn brain_dir_is_none_without_directory_and_foreign_brain_dirs_are_ignored() {
    let r = TempDir::new("brain");
    add_session(&r, "a", None);
    r.brain("tempmediaStorage");
    let g = ok_of(&[r.path().to_path_buf()]);
    assert_eq!(g.sessions.len(), 1);
    assert_eq!(g.sessions["a"].brain_dir, None);
    r.brain("a");
    let g = ok_of(&[r.path().to_path_buf()]);
    assert_eq!(
        g.sessions["a"].brain_dir,
        Some(r.path().join("brain").join("a"))
    );
}

#[test]
fn foreign_brain_dir_present_in_two_roots_is_not_a_duplicate() {
    let r1 = TempDir::new("foreign1");
    add_session(&r1, "a", None);
    r1.brain("tempmediaStorage");
    let r2 = TempDir::new("foreign2");
    r2.brain("tempmediaStorage");
    let g = ok_of(&[r1.path().to_path_buf(), r2.path().to_path_buf()]);
    assert_eq!(g.sessions.len(), 1);
    assert_eq!(g.sessions["a"].brain_dir, None);
}

#[test]
fn regular_files_in_brain_are_ignored_and_never_become_brain_dir() {
    let r = TempDir::new("brfile");
    add_session(&r, "a", None);
    let brain = r.path().join("brain");
    fs::create_dir_all(&brain).unwrap();
    fs::write(brain.join("a"), b"not a directory").unwrap();
    fs::write(brain.join("stray.txt"), b"x").unwrap();
    let g = ok_of(&[r.path().to_path_buf()]);
    assert_eq!(g.sessions.len(), 1);
    assert_eq!(g.sessions["a"].brain_dir, None);
}

#[test]
fn same_brain_dir_in_two_roots_is_a_duplicate_error() {
    let r1 = TempDir::new("brdup1");
    add_session(&r1, "a", None);
    r1.brain("a");
    let r2 = TempDir::new("brdup2");
    r2.brain("a");
    let first = r1.path().join("brain").join("a").display().to_string();
    let second = r2.path().join("brain").join("a").display().to_string();
    assert_eq!(
        err_of(&[r1.path().to_path_buf(), r2.path().to_path_buf()]),
        DiscoveryError::DuplicateSession {
            cascade_id: "a".to_string(),
            first_path: first,
            second_path: second
        }
    );
}

#[test]
fn children_are_sorted_by_spawn_step_index_then_id() {
    let r = TempDir::new("order");
    add_session(&r, "p", None);
    for (id, spawn) in [("c-b", 5), ("c-a", 5), ("c-z", 1), ("c-nodesc", 0)] {
        add_session(&r, id, Some("p"));
        if id != "c-nodesc" {
            add_descriptor(&r, "p", id, spawn);
        }
    }
    let g = ok_of(&[r.path().to_path_buf()]);
    // spawn 1, затем 5 (по id), без дескриптора — в конце
    assert_eq!(g.children["p"], vec!["c-z", "c-a", "c-b", "c-nodesc"]);
}

#[test]
fn unknown_state_is_preserved_not_rejected() {
    let r = TempDir::new("state");
    add_session(&r, "p", None);
    fs::write(
        r.subagents("p").join("c.json"),
        descriptor_json("c", "SUBAGENT_STATE_PAUSED", 0),
    )
    .unwrap();
    let g = ok_of(&[r.path().to_path_buf()]);
    assert_eq!(
        g.sessions["c"].descriptor.as_ref().unwrap().state,
        SubagentState::Unknown("SUBAGENT_STATE_PAUSED".to_string())
    );
}

#[test]
fn non_session_entries_are_ignored() {
    let r = TempDir::new("noise");
    add_session(&r, "a", None);
    let conv = r.conv();
    fs::write(conv.join("a.db-wal"), b"junk").unwrap();
    fs::write(conv.join("a.db-shm"), b"junk").unwrap();
    fs::write(conv.join("README.txt"), b"x").unwrap();
    fs::create_dir_all(conv.join("dir.db")).unwrap();
    let sub = r.subagents("a");
    fs::write(sub.join("notes.txt"), b"not json").unwrap();
    fs::write(sub.join("c.json.bak"), b"not json").unwrap();
    fs::create_dir_all(sub.join("folder.json")).unwrap();
    let g = ok_of(&[r.path().to_path_buf()]);
    assert_eq!(g.sessions.keys().collect::<Vec<_>>(), vec!["a"]);
}

// ---------- ошибки Fail Loudly ----------

#[test]
fn root_errors_are_typed() {
    let r = TempDir::new("roots");
    let missing = r.path().join("nope");
    assert_eq!(
        err_of(std::slice::from_ref(&missing)),
        DiscoveryError::RootNotFound {
            path: missing.display().to_string()
        }
    );
    let file = r.path().join("file.txt");
    fs::write(&file, b"x").unwrap();
    assert_eq!(
        err_of(std::slice::from_ref(&file)),
        DiscoveryError::Io {
            path: file.display().to_string(),
            detail: "not a directory".to_string()
        }
    );
    // существующий корень без conversations/ и brain/ — пустой граф, не ошибка
    let g = ok_of(&[r.path().to_path_buf()]);
    assert!(g.sessions.is_empty() && g.root_ids.is_empty() && g.children.is_empty());
    // пустой список корней — тоже пустой граф
    assert!(ok_of(&[]).sessions.is_empty());
}

#[test]
fn broken_database_is_a_problem_not_a_failure() {
    let r = TempDir::new("broken");
    add_session(&r, "good", None);
    let bad = r.conv().join("bad.db");
    fs::write(
        &bad,
        b"this is definitely not sqlite, just some text padding padding padding",
    )
    .unwrap();
    let g = ok_of(&[r.path().to_path_buf()]);
    assert_eq!(g.sessions.keys().collect::<Vec<_>>(), vec!["good"]);
    assert_eq!(g.problems.len(), 1);
    assert_eq!(g.problems[0].path, bad.display().to_string());
    match &g.problems[0].error {
        DiscoveryError::Db {
            path,
            source: DbReaderError::NotSqlite { .. },
        } => assert_eq!(path, &bad.display().to_string()),
        other => panic!("{other:?}"),
    }
}

#[test]
fn database_without_metadata_blob_table_is_a_problem() {
    let r = TempDir::new("noblob");
    let p = r.conv().join("a.db");
    make_db(&p, "t", "a", &blob_with_parent(None));
    rusqlite::Connection::open(&p)
        .unwrap()
        .execute("DROP TABLE trajectory_metadata_blob", [])
        .unwrap();
    let g = ok_of(&[r.path().to_path_buf()]);
    assert!(g.sessions.is_empty());
    assert_eq!(g.problems.len(), 1);
    assert_eq!(g.problems[0].path, p.display().to_string());
    assert!(matches!(
        &g.problems[0].error,
        DiscoveryError::Db {
            source: DbReaderError::Schema { .. },
            ..
        }
    ));
}

#[test]
fn file_name_mismatch_is_a_problem_and_the_file_is_not_a_session() {
    let r = TempDir::new("name");
    let p = r.conv().join("wrong-name.db");
    make_db(&p, "t", "real-id", &blob_with_parent(None));
    let g = ok_of(&[r.path().to_path_buf()]);
    assert!(g.sessions.is_empty());
    assert!(g.root_ids.is_empty());
    assert_eq!(
        g.problems,
        vec![DiscoveryProblem {
            path: p.display().to_string(),
            error: DiscoveryError::DbNameMismatch {
                path: p.display().to_string(),
                file_stem: "wrong-name".to_string(),
                cascade_id: "real-id".to_string()
            }
        }]
    );
}

#[test]
fn problems_are_sorted_by_path_and_good_sessions_survive() {
    let r = TempDir::new("manyprob");
    add_session(&r, "ok1", None);
    add_session(&r, "ok2", Some("ok1"));
    let z = r.conv().join("zzz.db");
    let b = r.conv().join("bbb.db");
    fs::write(
        &z,
        b"garbage garbage garbage garbage garbage garbage garbage",
    )
    .unwrap();
    fs::write(
        &b,
        b"garbage garbage garbage garbage garbage garbage garbage",
    )
    .unwrap();
    let g = ok_of(&[r.path().to_path_buf()]);
    assert_eq!(g.sessions.keys().collect::<Vec<_>>(), vec!["ok1", "ok2"]);
    assert_eq!(g.children["ok1"], vec!["ok2".to_string()]);
    let paths: Vec<&str> = g.problems.iter().map(|p| p.path.as_str()).collect();
    assert_eq!(
        paths,
        vec![b.display().to_string(), z.display().to_string()]
    );
}

#[test]
fn duplicate_database_across_roots_is_an_error() {
    let a = TempDir::new("dup_a");
    let b = TempDir::new("dup_b");
    add_session(&a, "same", None);
    add_session(&b, "same", None);
    assert_eq!(
        err_of(&[a.path().to_path_buf(), b.path().to_path_buf()]),
        DiscoveryError::DuplicateSession {
            cascade_id: "same".to_string(),
            first_path: a
                .path()
                .join("conversations")
                .join("same.db")
                .display()
                .to_string(),
            second_path: b
                .path()
                .join("conversations")
                .join("same.db")
                .display()
                .to_string(),
        }
    );
}

#[test]
fn duplicate_descriptor_in_two_parents_is_an_error() {
    let r = TempDir::new("dupdesc");
    add_session(&r, "p1", None);
    add_session(&r, "p2", None);
    add_descriptor(&r, "p1", "c", 1);
    add_descriptor(&r, "p2", "c", 2);
    // каталоги brain обходятся по имени: p1 раньше p2
    let first = r
        .path()
        .join("brain")
        .join("p1")
        .join(".system_generated")
        .join("subagents")
        .join("c.json");
    let second = r
        .path()
        .join("brain")
        .join("p2")
        .join(".system_generated")
        .join("subagents")
        .join("c.json");
    assert_eq!(
        err_of(&[r.path().to_path_buf()]),
        DiscoveryError::DuplicateSession {
            cascade_id: "c".to_string(),
            first_path: first.display().to_string(),
            second_path: second.display().to_string(),
        }
    );
}

#[test]
fn parent_mismatch_between_database_and_descriptor_is_an_error() {
    let r = TempDir::new("mismatch");
    add_session(&r, "p1", None);
    add_session(&r, "p2", None);
    add_session(&r, "c", Some("p1"));
    add_descriptor(&r, "p2", "c", 1);
    assert_eq!(
        err_of(&[r.path().to_path_buf()]),
        DiscoveryError::ParentMismatch {
            cascade_id: "c".to_string(),
            db_parent: "p1".to_string(),
            descriptor_parent: "p2".to_string()
        }
    );
}

#[test]
fn descriptor_parent_is_used_when_database_has_no_parent_field() {
    // db без поля .5 + дескриптор → родитель берётся из дескриптора (нет противоречия)
    let r = TempDir::new("descparent");
    add_session(&r, "p", None);
    add_session(&r, "c", None);
    add_descriptor(&r, "p", "c", 3);
    let g = ok_of(&[r.path().to_path_buf()]);
    assert_eq!(g.sessions["c"].parent_id.as_deref(), Some("p"));
    assert_eq!(g.children["p"], vec!["c".to_string()]);
    assert_eq!(g.root_ids, vec!["p".to_string()]);
}

#[test]
fn cycles_are_detected_with_canonical_rotation() {
    // самоссылка
    let r = TempDir::new("cyc1");
    add_session(&r, "a", Some("a"));
    assert_eq!(
        err_of(&[r.path().to_path_buf()]),
        DiscoveryError::CycleDetected {
            cycle: vec!["a".to_string()]
        }
    );
    // цикл из двух
    let r = TempDir::new("cyc2");
    add_session(&r, "b", Some("a"));
    add_session(&r, "a", Some("b"));
    assert_eq!(
        err_of(&[r.path().to_path_buf()]),
        DiscoveryError::CycleDetected {
            cycle: vec!["a".to_string(), "b".to_string()]
        }
    );
    // цикл из трёх (c → b → d → c) с «хвостом» a → c (a < b, поэтому обход начинается с a); ротация начинается с наименьшего id
    let r = TempDir::new("cyc3");
    add_session(&r, "a", Some("c"));
    add_session(&r, "c", Some("b"));
    add_session(&r, "b", Some("d"));
    add_session(&r, "d", Some("c"));
    assert_eq!(
        err_of(&[r.path().to_path_buf()]),
        DiscoveryError::CycleDetected {
            cycle: vec!["b".to_string(), "d".to_string(), "c".to_string()]
        }
    );
}

// ---------- дескрипторы ----------

fn desc_err(json: &str) -> String {
    match parse_subagent_descriptor(json, "c", "P") {
        Err(DiscoveryError::InvalidDescriptor { path, detail }) => {
            assert_eq!(path, "P");
            detail
        }
        other => panic!("ожидалась InvalidDescriptor для {json}: {other:?}"),
    }
}

#[test]
fn descriptor_parser_accepts_valid_and_extra_keys() {
    let d = parse_subagent_descriptor(
        r#"{"conversationId":"c","subagentDescriptor":{"typeName":"t","role":"r","extra":1},"state":"SUBAGENT_STATE_ALIVE","spawnStepIndex":0,"workspaceUris":[],"unknownKey":true}"#,
        "c",
        "P",
    )
    .unwrap();
    assert_eq!(d.type_name, "t");
    assert_eq!(d.role, "r");
    assert_eq!(d.state, SubagentState::Alive);
    assert_eq!(d.spawn_step_index, 0);
    assert!(d.workspace_uris.is_empty());
}

#[test]
fn descriptor_parser_reports_exact_problems() {
    let ok = |patch: &dyn Fn(&mut serde_json::Value)| -> String {
        let mut v: serde_json::Value = serde_json::from_str(
            r#"{"conversationId":"c","subagentDescriptor":{"typeName":"t","role":"r"},"state":"S","spawnStepIndex":1,"workspaceUris":["u"]}"#,
        )
        .unwrap();
        patch(&mut v);
        desc_err(&v.to_string())
    };
    assert!(desc_err("{oops").starts_with("invalid JSON: "));
    assert_eq!(desc_err("[1]"), "descriptor is not a JSON object");
    assert_eq!(desc_err("\"x\""), "descriptor is not a JSON object");
    assert_eq!(
        ok(&|v| {
            v.as_object_mut().unwrap().remove("conversationId");
        }),
        "missing field `conversationId`"
    );
    assert_eq!(
        ok(&|v| v["conversationId"] = serde_json::json!(5)),
        "field `conversationId` must be a string"
    );
    assert_eq!(
        ok(&|v| {
            v.as_object_mut().unwrap().remove("subagentDescriptor");
        }),
        "missing field `subagentDescriptor`"
    );
    assert_eq!(
        ok(&|v| v["subagentDescriptor"] = serde_json::json!("x")),
        "field `subagentDescriptor` must be an object"
    );
    assert_eq!(
        ok(&|v| {
            v["subagentDescriptor"]
                .as_object_mut()
                .unwrap()
                .remove("typeName");
        }),
        "missing field `subagentDescriptor.typeName`"
    );
    assert_eq!(
        ok(&|v| v["subagentDescriptor"]["typeName"] = serde_json::json!(1)),
        "field `subagentDescriptor.typeName` must be a string"
    );
    assert_eq!(
        ok(&|v| {
            v["subagentDescriptor"]
                .as_object_mut()
                .unwrap()
                .remove("role");
        }),
        "missing field `subagentDescriptor.role`"
    );
    assert_eq!(
        ok(&|v| v["subagentDescriptor"]["role"] = serde_json::json!(null)),
        "field `subagentDescriptor.role` must be a string"
    );
    assert_eq!(
        ok(&|v| {
            v.as_object_mut().unwrap().remove("state");
        }),
        "missing field `state`"
    );
    assert_eq!(
        ok(&|v| v["state"] = serde_json::json!(1)),
        "field `state` must be a string"
    );
    assert_eq!(
        ok(&|v| {
            v.as_object_mut().unwrap().remove("spawnStepIndex");
        }),
        "missing field `spawnStepIndex`"
    );
    assert_eq!(
        ok(&|v| v["spawnStepIndex"] = serde_json::json!("1")),
        "field `spawnStepIndex` must be an integer"
    );
    assert_eq!(
        ok(&|v| v["spawnStepIndex"] = serde_json::json!(1.5)),
        "field `spawnStepIndex` must be an integer"
    );
    assert_eq!(
        ok(&|v| v["spawnStepIndex"] = serde_json::json!(-1)),
        "field `spawnStepIndex` must be a non-negative integer"
    );
    assert_eq!(
        ok(&|v| v["workspaceUris"] = serde_json::json!(null)),
        "field `workspaceUris` must be an array of strings"
    );
    assert_eq!(
        ok(&|v| v["workspaceUris"] = serde_json::json!({"a": 1})),
        "field `workspaceUris` must be an array of strings"
    );
    assert_eq!(
        ok(&|v| v["workspaceUris"] = serde_json::json!("u")),
        "field `workspaceUris` must be an array of strings"
    );
    assert_eq!(
        ok(&|v| v["workspaceUris"] = serde_json::json!(["u", 2])),
        "field `workspaceUris` must be an array of strings"
    );
    assert_eq!(
        ok(&|v| v["conversationId"] = serde_json::json!("other")),
        "conversationId `other` does not match file name `c`"
    );
}

#[test]
fn invalid_descriptor_file_is_a_problem_and_the_descriptor_is_ignored() {
    let r = TempDir::new("baddesc");
    add_session(&r, "p", None);
    add_session(&r, "c", Some("p"));
    let f = r.subagents("p").join("c.json");
    let check = |expected_detail: &dyn Fn(&str) -> bool| {
        let g = ok_of(&[r.path().to_path_buf()]);
        // сессия остаётся, родитель берётся из базы, дескриптора нет
        assert_eq!(g.sessions["c"].parent_id.as_deref(), Some("p"));
        assert!(g.sessions["c"].descriptor.is_none());
        assert_eq!(g.problems.len(), 1);
        assert_eq!(g.problems[0].path, f.display().to_string());
        match &g.problems[0].error {
            DiscoveryError::InvalidDescriptor { path, detail } => {
                assert_eq!(path, &f.display().to_string());
                assert!(expected_detail(detail), "detail: {detail}");
            }
            other => panic!("{other:?}"),
        }
    };
    fs::write(&f, "{broken").unwrap();
    check(&|d| d.starts_with("invalid JSON: "));
    fs::write(&f, descriptor_json("other", "SUBAGENT_STATE_ALIVE", 1)).unwrap();
    check(&|d| d == "conversationId `other` does not match file name `c`");
    fs::write(&f, [0xff, 0xfe, 0x00]).unwrap();
    check(&|d| d == "file is not valid UTF-8");
}

#[test]
fn invalid_descriptor_does_not_count_as_duplicate_or_phantom() {
    let r = TempDir::new("baddesc2");
    add_session(&r, "p", None);
    // дескриптор без базы и невалидный: фантомной сессии быть не должно
    fs::write(r.subagents("p").join("ghost.json"), "{broken").unwrap();
    let g = ok_of(&[r.path().to_path_buf()]);
    assert_eq!(g.sessions.keys().collect::<Vec<_>>(), vec!["p"]);
    assert_eq!(g.problems.len(), 1);
}

// ---------- режим Skip (быстрый список без открытия баз) и факты о файлах ----------

fn skip() -> DiscoveryOptions {
    DiscoveryOptions {
        identity: IdentityMode::Skip,
    }
}

#[test]
fn skip_mode_lists_sessions_from_file_names_and_descriptors_without_opening_databases() {
    let root = real_root(true);
    let g = discover_sessions_with(&[root.path().to_path_buf()], &skip()).unwrap();
    assert!(g.problems.is_empty());
    assert_eq!(g.sessions.len(), 6);
    assert_eq!(g.root_ids, vec![PARENT.to_string()]);
    for id in SUBS {
        let s = &g.sessions[id];
        assert_eq!(s.parent_id.as_deref(), Some(PARENT), "{id}");
        assert!(s.descriptor.is_some(), "{id}");
        assert_eq!(
            s.trajectory_id, None,
            "{id}: trajectory_id не читается в режиме Skip"
        );
    }
    assert_eq!(g.sessions[PARENT].trajectory_id, None);
    assert_eq!(
        g.children[PARENT],
        vec![
            SUBS[0].to_string(),
            SUBS[3].to_string(),
            SUBS[1].to_string(),
            SUBS[2].to_string(),
            SUBS[4].to_string()
        ]
    );
}

#[test]
fn skip_mode_without_descriptors_has_no_parent_links() {
    let root = real_root(false);
    let g = discover_sessions_with(&[root.path().to_path_buf()], &skip()).unwrap();
    assert_eq!(g.sessions.len(), 6);
    assert_eq!(g.root_ids.len(), 6);
    assert!(g.children.is_empty());
    assert!(g
        .sessions
        .values()
        .all(|s| s.parent_id.is_none() && s.descriptor.is_none()));
}

#[test]
fn skip_mode_never_opens_a_database_even_a_broken_one() {
    let r = TempDir::new("skipbroken");
    let bad = r.conv().join("not-a-db.db");
    fs::write(
        &bad,
        b"garbage garbage garbage garbage garbage garbage garbage",
    )
    .unwrap();
    let g = discover_sessions_with(&[r.path().to_path_buf()], &skip()).unwrap();
    assert!(g.problems.is_empty());
    assert_eq!(g.sessions.keys().collect::<Vec<_>>(), vec!["not-a-db"]);
    assert_eq!(g.sessions["not-a-db"].db_path, Some(bad));
}

#[test]
fn skip_mode_still_detects_duplicates_cycles_and_parent_mismatch_sources() {
    let r1 = TempDir::new("skipdup1");
    let r2 = TempDir::new("skipdup2");
    fs::write(r1.conv().join("a.db"), b"x").unwrap();
    fs::write(r2.conv().join("a.db"), b"y").unwrap();
    let e = discover_sessions_with(&[r1.path().to_path_buf(), r2.path().to_path_buf()], &skip())
        .unwrap_err();
    assert!(matches!(e, DiscoveryError::DuplicateSession { .. }));
    // цикл по дескрипторам: a -> b -> a
    let r = TempDir::new("skipcycle");
    fs::write(r.conv().join("a.db"), b"x").unwrap();
    fs::write(r.conv().join("b.db"), b"x").unwrap();
    add_descriptor(&r, "a", "b", 1);
    add_descriptor(&r, "b", "a", 1);
    let e = discover_sessions_with(&[r.path().to_path_buf()], &skip()).unwrap_err();
    assert_eq!(
        e,
        DiscoveryError::CycleDetected {
            cycle: vec!["a".to_string(), "b".to_string()]
        }
    );
}

#[test]
fn file_facts_size_and_modified_time_come_from_the_file_system() {
    let r = TempDir::new("facts");
    add_session(&r, "a", None);
    let p = r.conv().join("a.db");
    let len = fs::metadata(&p).unwrap().len();
    let ms = fs::metadata(&p)
        .unwrap()
        .modified()
        .unwrap()
        .duration_since(std::time::UNIX_EPOCH)
        .unwrap()
        .as_millis() as i64;
    for opts in [
        DiscoveryOptions {
            identity: IdentityMode::Read,
        },
        skip(),
    ] {
        let g = discover_sessions_with(&[r.path().to_path_buf()], &opts).unwrap();
        assert_eq!(g.sessions["a"].db_size_bytes, Some(len));
        assert_eq!(g.sessions["a"].db_modified_unix_ms, Some(ms));
    }
    // фантомная сессия (только дескриптор): фактов нет
    add_descriptor(&r, "a", "ghost", 5);
    let g = ok_of(&[r.path().to_path_buf()]);
    assert_eq!(g.sessions["ghost"].db_size_bytes, None);
    assert_eq!(g.sessions["ghost"].db_modified_unix_ms, None);
}

#[test]
fn file_facts_modified_time_before_unix_epoch_is_negative_not_lost() {
    // время изменения до 1970 года не теряется и не превращается в None: i64 знаковый, значение отрицательное
    let r = TempDir::new("preepoch");
    add_session(&r, "a", None);
    let p = r.conv().join("a.db");
    let day = std::time::Duration::from_secs(86_400);
    let f = fs::OpenOptions::new().write(true).open(&p).unwrap();
    f.set_modified(std::time::UNIX_EPOCH - day).unwrap();
    drop(f);
    for opts in [
        DiscoveryOptions {
            identity: IdentityMode::Read,
        },
        skip(),
    ] {
        let g = discover_sessions_with(&[r.path().to_path_buf()], &opts).unwrap();
        assert_eq!(g.sessions["a"].db_modified_unix_ms, Some(-86_400_000));
        assert!(g.problems.is_empty());
    }
}

#[test]
fn real_six_sessions_have_no_problems() {
    let root = real_root(true);
    let g = ok_of(&[root.path().to_path_buf()]);
    assert!(g.problems.is_empty());
}

#[test]
fn discovery_error_display_exact() {
    let cases: Vec<(DiscoveryError, &str)> = vec![
        (
            DiscoveryError::RootNotFound { path: "R".into() },
            "discovery root not found: R",
        ),
        (
            DiscoveryError::Io {
                path: "P".into(),
                detail: "D".into(),
            },
            "I/O error during discovery at P: D",
        ),
        (
            DiscoveryError::Db {
                path: "P".into(),
                source: DbReaderError::NotFound { path: "Q".into() },
            },
            "cannot read session database P: database file not found: Q",
        ),
        (
            DiscoveryError::DbNameMismatch {
                path: "P".into(),
                file_stem: "S".into(),
                cascade_id: "C".into(),
            },
            "database file name `S` does not match cascade_id `C` stored in P",
        ),
        (
            DiscoveryError::InvalidDescriptor {
                path: "P".into(),
                detail: "D".into(),
            },
            "invalid subagent descriptor P: D",
        ),
        (
            DiscoveryError::ParentMismatch {
                cascade_id: "C".into(),
                db_parent: "A".into(),
                descriptor_parent: "B".into(),
            },
            "parent mismatch for session C: database says A, descriptor says B",
        ),
        (
            DiscoveryError::DuplicateSession {
                cascade_id: "C".into(),
                first_path: "X".into(),
                second_path: "Y".into(),
            },
            "duplicate session C: X and Y",
        ),
        (
            DiscoveryError::CycleDetected {
                cycle: vec!["a".into(), "b".into()],
            },
            "cycle in session parents: a -> b",
        ),
    ];
    for (e, s) in cases {
        assert_eq!(e.to_string(), s);
    }
}

// ---------- шаг 2.1-D: реальные дескрипторы без workspaceUris ----------

const REAL_TOP: &str = "4dddb7de-e5f3-4ae6-8f09-385d50447ff2";
const REAL_MID: &str = "6c8c9cd8-f549-4add-938c-9611919cb1f7";
const REAL_LEAF_A: &str = "0e5b7a2f-662d-43ed-b3a4-854a9d70f952";
const REAL_LEAF_B: &str = "1b7b7cde-625b-4346-8236-b03ea909aba2";

// Дословное содержимое трёх файлов с реальной машины (включая пробелы после запятых).
const REAL_DESC_MID: &str = r#"{"conversationId":"6c8c9cd8-f549-4add-938c-9611919cb1f7", "subagentDescriptor":{"typeName":"DeepCoder", "role":"Theme and UI Developer"}, "state":"SUBAGENT_STATE_ALIVE", "spawnStepIndex":2}"#;
const REAL_DESC_LEAF_A: &str = r#"{"conversationId":"0e5b7a2f-662d-43ed-b3a4-854a9d70f952", "subagentDescriptor":{"typeName":"DeepCoderWorkerL0", "role":"Layer 0 Worker"}, "state":"SUBAGENT_STATE_ALIVE", "spawnStepIndex":3}"#;
const REAL_DESC_LEAF_B: &str = r#"{"conversationId":"1b7b7cde-625b-4346-8236-b03ea909aba2", "subagentDescriptor":{"typeName":"DeepCoderImprovementWorker", "role":"Improvement Worker"}, "state":"SUBAGENT_STATE_ALIVE", "spawnStepIndex":9}"#;

#[test]
fn real_descriptors_without_workspace_uris_parse_with_empty_list() {
    let cases = [
        (
            REAL_DESC_MID,
            REAL_MID,
            "DeepCoder",
            "Theme and UI Developer",
            2,
        ),
        (
            REAL_DESC_LEAF_A,
            REAL_LEAF_A,
            "DeepCoderWorkerL0",
            "Layer 0 Worker",
            3,
        ),
        (
            REAL_DESC_LEAF_B,
            REAL_LEAF_B,
            "DeepCoderImprovementWorker",
            "Improvement Worker",
            9,
        ),
    ];
    for (json, id, type_name, role, spawn) in cases {
        let d = parse_subagent_descriptor(json, id, "P")
            .unwrap_or_else(|e| panic!("реальный дескриптор {id} должен разбираться: {e}"));
        assert_eq!(d.type_name, type_name);
        assert_eq!(d.role, role);
        assert_eq!(d.state, SubagentState::Alive);
        assert_eq!(d.spawn_step_index, spawn);
        assert!(
            d.workspace_uris.is_empty(),
            "без поля список должен быть пустым: {id}"
        );
    }
}

#[test]
fn present_workspace_uris_are_still_preserved_in_order() {
    let d = parse_subagent_descriptor(
        r#"{"conversationId":"c","subagentDescriptor":{"typeName":"t","role":"r"},"state":"SUBAGENT_STATE_ALIVE","spawnStepIndex":0,"workspaceUris":["file:///b","file:///a"]}"#,
        "c",
        "P",
    )
    .unwrap();
    assert_eq!(
        d.workspace_uris,
        vec!["file:///b".to_string(), "file:///a".to_string()]
    );
}

#[test]
fn nested_real_chain_without_workspace_uris_is_linked_with_no_problems() {
    let root = TempDir::new("real-chain");
    add_session(&root, REAL_TOP, None);
    add_session(&root, REAL_MID, Some(REAL_TOP));
    add_session(&root, REAL_LEAF_A, Some(REAL_MID));
    add_session(&root, REAL_LEAF_B, Some(REAL_MID));
    fs::write(
        root.subagents(REAL_TOP).join(format!("{REAL_MID}.json")),
        REAL_DESC_MID,
    )
    .unwrap();
    fs::write(
        root.subagents(REAL_MID).join(format!("{REAL_LEAF_A}.json")),
        REAL_DESC_LEAF_A,
    )
    .unwrap();
    fs::write(
        root.subagents(REAL_MID).join(format!("{REAL_LEAF_B}.json")),
        REAL_DESC_LEAF_B,
    )
    .unwrap();

    let g = ok_of(&[root.path().to_path_buf()]);
    assert!(
        g.problems.is_empty(),
        "не должно быть проблем: {:?}",
        g.problems
    );
    assert_eq!(g.root_ids, vec![REAL_TOP.to_string()]);
    assert_eq!(g.children.get(REAL_TOP), Some(&vec![REAL_MID.to_string()]));
    assert_eq!(
        g.children.get(REAL_MID),
        Some(&vec![REAL_LEAF_A.to_string(), REAL_LEAF_B.to_string()]),
        "дети упорядочены по spawnStepIndex (3, 9)"
    );
    for id in [REAL_MID, REAL_LEAF_A, REAL_LEAF_B] {
        let s = &g.sessions[id];
        let d = s
            .descriptor
            .as_ref()
            .unwrap_or_else(|| panic!("у {id} должен быть дескриптор"));
        assert!(d.workspace_uris.is_empty());
        assert!(!s.parent_missing);
    }
    assert_eq!(g.sessions[REAL_MID].parent_id.as_deref(), Some(REAL_TOP));
    assert!(g.sessions[REAL_TOP].descriptor.is_none());
}

#[test]
fn nested_chain_links_by_descriptor_alone_when_databases_lack_parent_field() {
    // Дескриптор без workspaceUris раньше отбрасывался, и субагент всплывал как корень.
    let root = TempDir::new("real-chain-desc-only");
    add_session(&root, REAL_TOP, None);
    add_session(&root, REAL_MID, None);
    fs::write(
        root.subagents(REAL_TOP).join(format!("{REAL_MID}.json")),
        REAL_DESC_MID,
    )
    .unwrap();

    let g = ok_of(&[root.path().to_path_buf()]);
    assert!(g.problems.is_empty(), "{:?}", g.problems);
    assert_eq!(g.root_ids, vec![REAL_TOP.to_string()]);
    assert_eq!(g.sessions[REAL_MID].parent_id.as_deref(), Some(REAL_TOP));
    assert_eq!(g.children.get(REAL_TOP), Some(&vec![REAL_MID.to_string()]));
}

#[test]
fn skip_mode_links_real_nested_chain_without_workspace_uris_and_without_problems() {
    // Именно этот режим использует список сессий в интерфейсе (IPC list_antigravity_sessions).
    let root = TempDir::new("real-chain-skip");
    for id in [REAL_TOP, REAL_MID, REAL_LEAF_A, REAL_LEAF_B] {
        fs::write(root.conv().join(format!("{id}.db")), b"not a database").unwrap();
    }
    fs::write(
        root.subagents(REAL_TOP).join(format!("{REAL_MID}.json")),
        REAL_DESC_MID,
    )
    .unwrap();
    fs::write(
        root.subagents(REAL_MID).join(format!("{REAL_LEAF_A}.json")),
        REAL_DESC_LEAF_A,
    )
    .unwrap();
    fs::write(
        root.subagents(REAL_MID).join(format!("{REAL_LEAF_B}.json")),
        REAL_DESC_LEAF_B,
    )
    .unwrap();

    let g = discover_sessions_with(&[root.path().to_path_buf()], &skip()).unwrap();
    assert!(g.problems.is_empty(), "{:?}", g.problems);
    assert_eq!(g.root_ids, vec![REAL_TOP.to_string()]);
    assert_eq!(g.children.get(REAL_TOP), Some(&vec![REAL_MID.to_string()]));
    assert_eq!(
        g.children.get(REAL_MID),
        Some(&vec![REAL_LEAF_A.to_string(), REAL_LEAF_B.to_string()])
    );
}
