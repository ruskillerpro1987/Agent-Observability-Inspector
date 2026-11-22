//! Тесты шага 10.1-B (§5 ТЗ docs/tasks/step_10.1b_tz.md):
//! загрузка баз сабов (`load_subagent_sessions_from`, `SubagentSource`, DTO, регистрация команды).
//! Реальные базы из `tests/fixtures/antigravity/` всегда копируются во временный каталог;
//! оригиналы не открываются.
//! SYNTHETIC-FIXTURE: для сценариев ошибок БД (`identity_mismatch`, `identity`, `step_decode`),
//! дескриптора без базы, граничных длин id и проверки parent_cascade_id создаются минимальные
//! SQLite-базы во временной папке по схеме `read_session_db` / `read_session_identity`
//! (спецификация: docs/tasks/step_10.1b_tz.md §1, §5.1–§5.9).

use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU32, Ordering};

use antigravity_inspector_lib::engine::subagent_links::{ChildError, SubagentLinks};
use antigravity_inspector_lib::interfaces::session_ipc::{
    load_session_details_from_roots, load_subagent_sessions_from, open_session_db_from_path,
    SubagentLoadDto, SubagentSessionDto, SubagentSource,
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

fn repo_root() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .expect("CARGO_MANIFEST_DIR parent")
        .to_path_buf()
}

fn fixtures_antigravity_dir() -> PathBuf {
    repo_root()
        .join("tests")
        .join("fixtures")
        .join("antigravity")
}

fn fixture_db_path(id: &str) -> PathBuf {
    fixtures_antigravity_dir().join(format!("{id}.db"))
}

static COUNTER: AtomicU32 = AtomicU32::new(0);

struct TempDir(PathBuf);

impl TempDir {
    fn new(tag: &str) -> Self {
        let n = COUNTER.fetch_add(1, Ordering::SeqCst);
        let dir =
            std::env::temp_dir().join(format!("agi_sub101b_{}_{}_{}", std::process::id(), tag, n));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).expect("mkdir temp");
        Self(dir)
    }

    fn path(&self) -> &Path {
        &self.0
    }

    fn conv(&self) -> PathBuf {
        let p = self.0.join("conversations");
        fs::create_dir_all(&p).expect("mkdir conversations");
        p
    }

    fn subagents_dir(&self, parent: &str) -> PathBuf {
        let p = self
            .0
            .join("brain")
            .join(parent)
            .join(".system_generated")
            .join("subagents");
        fs::create_dir_all(&p).expect("mkdir subagents");
        p
    }
}

impl Drop for TempDir {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.0);
    }
}

fn copy_real_db(id: &str, dest_path: &Path) {
    if let Some(parent) = dest_path.parent() {
        fs::create_dir_all(parent).expect("mkdir dest parent");
    }
    fs::copy(fixture_db_path(id), dest_path)
        .unwrap_or_else(|e| panic!("copy {id}.db -> {}: {e}", dest_path.display()));
}

fn copy_all_real_to_root(tag: &str) -> TempDir {
    let root = TempDir::new(tag);
    let conv = root.conv();
    for id in std::iter::once(PARENT).chain(SUBS.iter().copied()) {
        copy_real_db(id, &conv.join(format!("{id}.db")));
    }
    root
}

fn copy_all_real_flat(tag: &str) -> TempDir {
    let dir = TempDir::new(tag);
    for id in std::iter::once(PARENT).chain(SUBS.iter().copied()) {
        copy_real_db(id, &dir.path().join(format!("{id}.db")));
    }
    dir
}

fn strip_child_summaries(mut links: SubagentLinks) -> SubagentLinks {
    for link in &mut links.subagents {
        link.child = None;
    }
    links
}

fn sorted_keys(v: &Value) -> Vec<String> {
    let mut keys: Vec<String> = v
        .as_object()
        .expect("expected JSON object")
        .keys()
        .cloned()
        .collect();
    keys.sort();
    keys
}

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

fn pb_bytes(field: u32, data: &[u8]) -> Vec<u8> {
    let mut out = enc_varint((u64::from(field) << 3) | 2);
    out.extend(enc_varint(data.len() as u64));
    out.extend_from_slice(data);
    out
}

fn blob_with_parent(parent: Option<&str>) -> Vec<u8> {
    let mut b = pb_bytes(3, b"some-uuid");
    if let Some(p) = parent {
        b.extend(pb_bytes(5, p.as_bytes()));
    }
    b.extend(pb_bytes(6, b"root"));
    b
}

/// SYNTHETIC-FIXTURE: минимальная SQLite-база со схемой `read_session_db`/`read_session_identity`.
fn make_synthetic_db(
    path: &Path,
    meta_cascade_id: &str,
    blob: Option<&[u8]>,
    steps: &[(i64, i64, Option<Vec<u8>>)],
) {
    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent).expect("mkdir synthetic db parent");
    }
    let _ = fs::remove_file(path);
    let conn = rusqlite::Connection::open(path).expect("open synthetic sqlite");
    conn.execute_batch(
        "CREATE TABLE trajectory_meta (trajectory_id TEXT, cascade_id TEXT, trajectory_type INT, source INT);
         CREATE TABLE trajectory_metadata_blob (id TEXT PRIMARY KEY, data BLOB);
         CREATE TABLE steps (idx INTEGER PRIMARY KEY, step_type INTEGER NOT NULL, status INTEGER NOT NULL, has_subtrajectory NUMERIC NOT NULL, metadata BLOB, error_details BLOB, permissions BLOB, task_details BLOB, render_info BLOB, step_payload BLOB, step_format INTEGER NOT NULL);
         CREATE TABLE gen_metadata (idx INTEGER PRIMARY KEY, data BLOB, size INTEGER NOT NULL);
         CREATE TABLE executor_metadata (idx INTEGER PRIMARY KEY, data BLOB);",
    )
    .expect("create tables");
    conn.execute(
        "INSERT INTO trajectory_meta VALUES (?1, ?2, 4, 1)",
        rusqlite::params![format!("traj-{meta_cascade_id}"), meta_cascade_id],
    )
    .expect("insert trajectory_meta");
    if let Some(data) = blob {
        conn.execute(
            "INSERT INTO trajectory_metadata_blob VALUES ('main', ?1)",
            rusqlite::params![data],
        )
        .expect("insert metadata blob");
    }
    for (idx, ty, payload) in steps {
        conn.execute(
            "INSERT INTO steps VALUES (?1, ?2, 3, 0, NULL, NULL, NULL, NULL, NULL, ?3, 1)",
            rusqlite::params![idx, ty, payload],
        )
        .expect("insert step");
    }
}

fn tree_state(dir: &Path) -> Vec<(String, u64, std::time::SystemTime, Vec<u8>)> {
    let mut entries: Vec<_> = fs::read_dir(dir)
        .expect("read_dir")
        .map(|entry| {
            let entry = entry.expect("dir entry");
            let meta = entry.metadata().expect("metadata");
            (
                entry.file_name().to_string_lossy().into_owned(),
                meta.len(),
                meta.modified().expect("modified"),
                if meta.is_file() {
                    fs::read(entry.path()).expect("read file")
                } else {
                    Vec::new()
                },
            )
        })
        .collect();
    entries.sort_by(|a, b| a.0.cmp(&b.0));
    entries
}

fn ids_vec(items: &[&str]) -> Vec<String> {
    items.iter().map(|s| (*s).to_string()).collect()
}

// ============================================================================
// §5.1. Roots на реальных базах во временной папке
// ============================================================================

#[test]
fn s1_roots_real_subagents_and_parent_match_open_session_db_with_child_none() {
    let root = copy_all_real_to_root("roots_real");
    let source = SubagentSource::Roots(vec![root.path().to_path_buf()]);

    // Пять сабов 7363ff4a
    let sub_loads = load_subagent_sessions_from(&ids_vec(&SUBS), &source)
        .expect("load five subagents from Roots");
    assert_eq!(sub_loads.len(), SUBS.len());

    for (item, &expected_id) in sub_loads.iter().zip(SUBS.iter()) {
        assert_eq!(item.id, expected_id);
        assert_eq!(item.status, "ok");
        assert_eq!(item.error, None);
        let session = item
            .session
            .as_ref()
            .unwrap_or_else(|| panic!("expected Some(session) for {expected_id}"));
        assert_eq!(session.cascade_id, expected_id);
        assert!(
            !session.steps.is_empty(),
            "real fixture {expected_id} must have steps"
        );

        let copy_path = root.conv().join(format!("{expected_id}.db"));
        let opened = open_session_db_from_path(copy_path.to_str().expect("utf-8"))
            .unwrap_or_else(|e| panic!("open copy {expected_id}: {e:?}"));
        assert_eq!(session.steps, opened.steps, "{expected_id} steps mismatch");
        assert_eq!(
            session.subagents,
            strip_child_summaries(opened.subagents),
            "{expected_id} subagents mismatch"
        );
        assert!(
            session
                .subagents
                .subagents
                .iter()
                .all(|l| l.child.is_none()),
            "{expected_id} must not populate child summaries"
        );
    }

    // Сам оркестратор 7363ff4a: у его 5 связей child должен остаться None
    let parent_loads =
        load_subagent_sessions_from(&ids_vec(&[PARENT]), &source).expect("load parent from Roots");
    assert_eq!(parent_loads.len(), 1);
    let p_item = &parent_loads[0];
    assert_eq!(p_item.id, PARENT);
    assert_eq!(p_item.status, "ok");
    assert_eq!(p_item.error, None);
    let p_session = p_item.session.as_ref().expect("parent session");
    assert_eq!(p_session.cascade_id, PARENT);

    let parent_copy = root.conv().join(format!("{PARENT}.db"));
    let opened_parent =
        open_session_db_from_path(parent_copy.to_str().expect("utf-8")).expect("open parent copy");
    assert_eq!(opened_parent.subagents.subagents.len(), 5);
    assert!(
        opened_parent
            .subagents
            .subagents
            .iter()
            .all(|l| l.child.is_some()),
        "sanity: open_session_db_from_path fills child summaries"
    );

    assert_eq!(p_session.steps, opened_parent.steps);
    assert_eq!(p_session.subagents.subagents.len(), 5);
    assert!(
        p_session
            .subagents
            .subagents
            .iter()
            .all(|l| l.child.is_none()),
        "load_subagent_sessions_from must keep child = None for all links"
    );
    assert_eq!(
        p_session.subagents,
        strip_child_summaries(opened_parent.subagents)
    );
}

#[test]
fn s1b_roots_multiple_roots_and_descriptor_only_session_without_db() {
    let root_a = TempDir::new("multi_a");
    let root_b = TempDir::new("multi_b");
    copy_real_db(SUBS[0], &root_a.conv().join(format!("{}.db", SUBS[0])));
    copy_real_db(SUBS[1], &root_b.conv().join(format!("{}.db", SUBS[1])));
    // Дескриптор без базы (db_path = None) в root_a: обязан дать not_found, а не Err
    let desc = r#"{"conversationId":"ghost-no-db","subagentDescriptor":{"typeName":"research","role":"Ghost"},"state":"SUBAGENT_STATE_ALIVE","spawnStepIndex":1,"workspaceUris":["file:///x"]}"#;
    fs::write(root_a.subagents_dir(SUBS[0]).join("ghost-no-db.json"), desc)
        .expect("write descriptor");

    let source = SubagentSource::Roots(vec![
        root_a.path().to_path_buf(),
        root_b.path().to_path_buf(),
    ]);
    let loads = load_subagent_sessions_from(&ids_vec(&[SUBS[1], "ghost-no-db", SUBS[0]]), &source)
        .expect("multi-root load");

    assert_eq!(loads.len(), 3);
    assert_eq!(loads[0].id, SUBS[1]);
    assert_eq!(loads[0].status, "ok");
    assert!(loads[0].session.is_some());
    assert_eq!(loads[0].error, None);

    assert_eq!(
        loads[1],
        SubagentLoadDto {
            id: "ghost-no-db".to_string(),
            status: "not_found".to_string(),
            session: None,
            error: None,
        }
    );

    assert_eq!(loads[2].id, SUBS[0]);
    assert_eq!(loads[2].status, "ok");
    assert!(loads[2].session.is_some());
    assert_eq!(loads[2].error, None);
}

// ============================================================================
// §5.2. Порядок, повторы и неизвестный id
// ============================================================================

#[test]
fn s2_preserves_order_and_duplicates_and_reports_unknown_as_not_found() {
    let root = copy_all_real_to_root("order_roots");
    let flat = copy_all_real_flat("order_near");
    let req = ids_vec(&[
        SUBS[3],
        "missing-alpha",
        SUBS[1],
        SUBS[3],
        "missing-alpha",
        SUBS[1],
    ]);

    for (label, source) in [
        (
            "Roots",
            SubagentSource::Roots(vec![root.path().to_path_buf()]),
        ),
        (
            "NearDb",
            SubagentSource::NearDb(flat.path().join(format!("{PARENT}.db"))),
        ),
    ] {
        let loads =
            load_subagent_sessions_from(&req, &source).unwrap_or_else(|e| panic!("{label}: {e:?}"));
        assert_eq!(loads.len(), req.len(), "{label} length");
        let got_ids: Vec<&str> = loads.iter().map(|d| d.id.as_str()).collect();
        assert_eq!(
            got_ids,
            vec![
                SUBS[3],
                "missing-alpha",
                SUBS[1],
                SUBS[3],
                "missing-alpha",
                SUBS[1]
            ],
            "{label} order"
        );

        assert_eq!(loads[0].status, "ok", "{label}[0]");
        assert_eq!(loads[2].status, "ok", "{label}[2]");
        assert_eq!(loads[0], loads[3], "{label} duplicate SUBS[3]");
        assert_eq!(loads[2], loads[5], "{label} duplicate SUBS[1]");
        assert_ne!(loads[0].session, loads[2].session, "{label} distinct subs");

        for idx in [1, 4] {
            assert_eq!(
                loads[idx],
                SubagentLoadDto {
                    id: "missing-alpha".to_string(),
                    status: "not_found".to_string(),
                    session: None,
                    error: None,
                },
                "{label}[{idx}] not_found"
            );
        }
    }
}

// ============================================================================
// §5.3. invalid_id в обоих режимах + граничные допустимые id + запрет выхода из папки
// ============================================================================

#[test]
fn s3_invalid_ids_rejected_in_both_modes_and_never_escape_directory() {
    // NearDb: кладём валидную x.db в родительскую папку, а source указывает на вложенную папку sub/parent.db
    let outer = TempDir::new("invalid_near");
    let inner = outer.path().join("sub");
    fs::create_dir_all(&inner).expect("mkdir sub");
    copy_real_db(SUBS[0], &inner.join(format!("{}.db", SUBS[0])));
    make_synthetic_db(
        &outer.path().join("x.db"),
        "../x",
        Some(&blob_with_parent(None)),
        &[],
    );
    make_synthetic_db(
        &outer.path().join("a.db"),
        "a",
        Some(&blob_with_parent(None)),
        &[],
    );

    // Roots: кладём x.db рядом с корнем и одну реальную базу в conversations/
    let root = TempDir::new("invalid_roots");
    copy_real_db(SUBS[0], &root.conv().join(format!("{}.db", SUBS[0])));
    make_synthetic_db(
        &root.path().join("x.db"),
        "x",
        Some(&blob_with_parent(None)),
        &[],
    );

    let len_101 = "a".repeat(101);
    let invalid_cases: Vec<&str> = vec![
        "",
        &len_101,
        "../x",
        "a/b",
        "..\\x",
        "has space",
        " leading",
        "trailing ",
        ".",
        "..",
        "x.db",
        "a.b",
        "сессия",
        "id:1",
    ];

    let mut req: Vec<String> = invalid_cases.iter().map(|s| (*s).to_string()).collect();
    req.push(SUBS[0].to_string());

    for (label, source) in [
        ("NearDb", SubagentSource::NearDb(inner.join("parent.db"))),
        (
            "Roots",
            SubagentSource::Roots(vec![root.path().to_path_buf()]),
        ),
    ] {
        let loads =
            load_subagent_sessions_from(&req, &source).unwrap_or_else(|e| panic!("{label}: {e:?}"));
        assert_eq!(loads.len(), req.len(), "{label} count");

        for (item, &bad_id) in loads.iter().zip(invalid_cases.iter()) {
            assert_eq!(
                item,
                &SubagentLoadDto {
                    id: bad_id.to_string(),
                    status: "error".to_string(),
                    session: None,
                    error: Some(ChildError {
                        code: "invalid_id".to_string(),
                        message: format!("invalid session id: {bad_id}"),
                    }),
                },
                "{label} invalid id {bad_id:?}"
            );
        }

        // Валидный сосед в том же пакете всё равно загружен
        let last = loads.last().expect("last valid item");
        assert_eq!(last.id, SUBS[0], "{label} valid neighbor");
        assert_eq!(last.status, "ok", "{label} valid neighbor status");
        assert!(last.session.is_some(), "{label} valid neighbor session");
        assert_eq!(last.error, None, "{label} valid neighbor error");
    }
}

#[test]
fn s3b_boundary_valid_ids_length_1_and_100_and_allowed_charset() {
    let dir = TempDir::new("valid_bounds");
    let id_len_1 = "Z";
    let id_len_100 = format!("A_{}-{}", "9".repeat(48), "b".repeat(49));
    assert_eq!(id_len_100.len(), 100);
    let id_missing_valid = "Az09_-valid";

    make_synthetic_db(
        &dir.path().join(format!("{id_len_1}.db")),
        id_len_1,
        Some(&blob_with_parent(None)),
        &[],
    );
    make_synthetic_db(
        &dir.path().join(format!("{id_len_100}.db")),
        &id_len_100,
        Some(&blob_with_parent(None)),
        &[],
    );

    let source = SubagentSource::NearDb(dir.path().join("anchor.db"));
    let loads = load_subagent_sessions_from(
        &[
            id_len_1.to_string(),
            id_len_100.clone(),
            id_missing_valid.to_string(),
        ],
        &source,
    )
    .expect("valid boundary ids");

    assert_eq!(loads.len(), 3);
    assert_eq!(loads[0].status, "ok");
    assert_eq!(loads[0].session.as_ref().unwrap().cascade_id, id_len_1);
    assert_eq!(loads[1].status, "ok");
    assert_eq!(loads[1].session.as_ref().unwrap().cascade_id, id_len_100);
    assert_eq!(
        loads[2],
        SubagentLoadDto {
            id: id_missing_valid.to_string(),
            status: "not_found".to_string(),
            session: None,
            error: None,
        }
    );
}

// ============================================================================
// §5.4. NearDb
// ============================================================================

#[test]
fn s4_near_db_loads_siblings_ignores_anchor_existence_and_handles_missing_parent() {
    let dir = copy_all_real_flat("near_db");
    // Каталог с именем <id>.db — не файл, обязан дать not_found (не error)
    fs::create_dir_all(dir.path().join("dir-as-db.db")).expect("mkdir dir-as-db.db");

    // Сам файл path не существует — базы рядом всё равно должны загрузиться
    let missing_anchor = dir.path().join("nonexistent-orchestrator.db");
    assert!(!missing_anchor.exists());

    let loads = load_subagent_sessions_from(
        &ids_vec(&[SUBS[0], SUBS[4], PARENT, "no-such-file", "dir-as-db"]),
        &SubagentSource::NearDb(missing_anchor),
    )
    .expect("NearDb with missing anchor");

    assert_eq!(loads.len(), 5);

    for (idx, &id) in [SUBS[0], SUBS[4], PARENT].iter().enumerate() {
        assert_eq!(loads[idx].id, id);
        assert_eq!(loads[idx].status, "ok");
        assert_eq!(loads[idx].error, None);
        let sess = loads[idx].session.as_ref().expect("ok session");
        assert_eq!(sess.cascade_id, id);

        let copy_path = dir.path().join(format!("{id}.db"));
        let opened =
            open_session_db_from_path(copy_path.to_str().expect("utf-8")).expect("open copy");
        assert_eq!(sess.steps, opened.steps);
        assert_eq!(sess.subagents, strip_child_summaries(opened.subagents));
        assert!(sess.subagents.subagents.iter().all(|l| l.child.is_none()));
    }

    assert_eq!(
        loads[3],
        SubagentLoadDto {
            id: "no-such-file".to_string(),
            status: "not_found".to_string(),
            session: None,
            error: None,
        }
    );
    assert_eq!(
        loads[4],
        SubagentLoadDto {
            id: "dir-as-db".to_string(),
            status: "not_found".to_string(),
            session: None,
            error: None,
        }
    );

    // Несуществующая папка у NearDb → not_found, не Err
    let absent_dir_anchor = dir.path().join("does-not-exist-dir").join("parent.db");
    let absent_loads = load_subagent_sessions_from(
        &ids_vec(&["valid-sub"]),
        &SubagentSource::NearDb(absent_dir_anchor),
    )
    .expect("NearDb with missing dir");
    assert_eq!(
        absent_loads,
        vec![SubagentLoadDto {
            id: "valid-sub".to_string(),
            status: "not_found".to_string(),
            session: None,
            error: None,
        }]
    );

    // Путь без родителя (Path::parent() == None) → not_found
    for no_parent in [PathBuf::from(""), PathBuf::from("/")] {
        assert!(
            no_parent.parent().is_none(),
            "sanity: {no_parent:?} must have parent() == None"
        );
        let res = load_subagent_sessions_from(
            &ids_vec(&["valid-sub", "../escape"]),
            &SubagentSource::NearDb(no_parent.clone()),
        )
        .unwrap_or_else(|e| panic!("NearDb({no_parent:?}): {e:?}"));
        assert_eq!(
            res,
            vec![
                SubagentLoadDto {
                    id: "valid-sub".to_string(),
                    status: "not_found".to_string(),
                    session: None,
                    error: None,
                },
                SubagentLoadDto {
                    id: "../escape".to_string(),
                    status: "error".to_string(),
                    session: None,
                    error: Some(ChildError {
                        code: "invalid_id".to_string(),
                        message: "invalid session id: ../escape".to_string(),
                    }),
                },
            ]
        );
    }
}

// ============================================================================
// §5.5. Ошибки чтения баз (db, identity_mismatch, identity, step_decode)
// ============================================================================

#[test]
fn s5_db_read_errors_return_per_item_error_without_breaking_siblings() {
    let root = TempDir::new("errs_roots");
    let flat = TempDir::new("errs_near");

    let prepare = |dir: &Path| {
        copy_real_db(SUBS[0], &dir.join(format!("{}.db", SUBS[0])));
        fs::write(
            dir.join("not-sqlite.db"),
            b"definitely not a sqlite database",
        )
        .expect("write garbage");
        make_synthetic_db(
            &dir.join("wrong-id.db"),
            "different-cascade-42",
            Some(&blob_with_parent(None)),
            &[],
        );
        // Отсутствует строка 'main' в trajectory_metadata_blob → read_session_identity падает с кодом identity
        make_synthetic_db(&dir.join("bad-identity.db"), "bad-identity", None, &[]);
        // Шаг type=15 без step_payload → decode_steps падает с кодом step_decode
        make_synthetic_db(
            &dir.join("bad-step.db"),
            "bad-step",
            Some(&blob_with_parent(None)),
            &[(0, 15, None)],
        );
    };

    prepare(&root.conv());
    prepare(flat.path());

    let req = ids_vec(&[
        "not-sqlite",
        "wrong-id",
        "bad-identity",
        "bad-step",
        SUBS[0],
    ]);

    for (label, source) in [
        (
            "Roots",
            SubagentSource::Roots(vec![root.path().to_path_buf()]),
        ),
        ("NearDb", SubagentSource::NearDb(flat.path().join("p.db"))),
    ] {
        let loads =
            load_subagent_sessions_from(&req, &source).unwrap_or_else(|e| panic!("{label}: {e:?}"));
        assert_eq!(loads.len(), 5, "{label} count");

        // 1. не-SQLite → db
        assert_eq!(loads[0].id, "not-sqlite", "{label}[0]");
        assert_eq!(loads[0].status, "error", "{label}[0]");
        assert_eq!(loads[0].session, None, "{label}[0]");
        let e0 = loads[0].error.as_ref().expect("db error");
        assert_eq!(e0.code, "db", "{label}[0]");
        assert!(
            e0.message.contains("not a SQLite database"),
            "{label}[0] msg: {}",
            e0.message
        );

        // 2. другой cascade_id → identity_mismatch с точным текстом §1.6
        assert_eq!(
            loads[1],
            SubagentLoadDto {
                id: "wrong-id".to_string(),
                status: "error".to_string(),
                session: None,
                error: Some(ChildError {
                    code: "identity_mismatch".to_string(),
                    message: "database of session wrong-id reports cascade_id different-cascade-42"
                        .to_string(),
                }),
            },
            "{label}[1]"
        );

        // 3. ошибка read_session_identity → identity
        assert_eq!(loads[2].id, "bad-identity", "{label}[2]");
        assert_eq!(loads[2].status, "error", "{label}[2]");
        assert_eq!(loads[2].session, None, "{label}[2]");
        let e2 = loads[2].error.as_ref().expect("identity error");
        assert_eq!(e2.code, "identity", "{label}[2]");
        assert!(!e2.message.is_empty(), "{label}[2] msg empty");

        // 4. ошибка decode_steps → step_decode
        assert_eq!(
            loads[3],
            SubagentLoadDto {
                id: "bad-step".to_string(),
                status: "error".to_string(),
                session: None,
                error: Some(ChildError {
                    code: "step_decode".to_string(),
                    message: "step 0 (type 15) is missing step_payload".to_string(),
                }),
            },
            "{label}[3]"
        );

        // 5. валидная база в том же пакете успешно загружена
        assert_eq!(loads[4].id, SUBS[0], "{label}[4]");
        assert_eq!(loads[4].status, "ok", "{label}[4]");
        assert!(loads[4].session.is_some(), "{label}[4]");
        assert_eq!(loads[4].error, None, "{label}[4]");
    }
}

// ============================================================================
// §5.6. Пустой ids и ошибки сканирования корня
// ============================================================================

#[test]
fn s6_empty_ids_skips_discovery_while_non_empty_propagates_root_not_found() {
    let missing = std::env::temp_dir().join(format!(
        "agi_sub101b_definitely_missing_{}",
        std::process::id()
    ));
    let _ = fs::remove_dir_all(&missing);
    assert!(!missing.exists());

    // Пустой ids при несуществующем корне → Ok([]) без сканирования
    let empty_roots =
        load_subagent_sessions_from(&[], &SubagentSource::Roots(vec![missing.clone()]))
            .expect("empty ids must succeed even with missing root");
    assert!(empty_roots.is_empty());

    // Пустой ids при несуществующем NearDb → Ok([])
    let empty_near =
        load_subagent_sessions_from(&[], &SubagentSource::NearDb(missing.join("p.db")))
            .expect("empty ids must succeed with missing NearDb");
    assert!(empty_near.is_empty());

    // Непустой ids при несуществующем корне → Err(root_not_found), как у load_session_details_from_roots
    let expected_err = load_session_details_from_roots(std::slice::from_ref(&missing), "valid-id")
        .expect_err("reference load_session_details_from_roots error");
    let got_err = load_subagent_sessions_from(
        &ids_vec(&["valid-id"]),
        &SubagentSource::Roots(vec![missing.clone()]),
    )
    .expect_err("non-empty ids with missing root must fail");
    assert_eq!(got_err.code.as_deref(), Some("root_not_found"));
    assert_eq!(got_err, expected_err);

    // Дубликат сессии в двух корнях → Err(duplicate_session)
    let dup_a = TempDir::new("dup_a");
    let dup_b = TempDir::new("dup_b");
    make_synthetic_db(
        &dup_a.conv().join("dup-1.db"),
        "dup-1",
        Some(&blob_with_parent(None)),
        &[],
    );
    make_synthetic_db(
        &dup_b.conv().join("dup-1.db"),
        "dup-1",
        Some(&blob_with_parent(None)),
        &[],
    );
    let dup_err = load_subagent_sessions_from(
        &ids_vec(&["dup-1"]),
        &SubagentSource::Roots(vec![dup_a.path().to_path_buf(), dup_b.path().to_path_buf()]),
    )
    .expect_err("duplicate session across roots must fail");
    assert_eq!(dup_err.code.as_deref(), Some("duplicate_session"));
}

// ============================================================================
// §5.7. JSON-форма SubagentLoadDto и SubagentSessionDto
// ============================================================================

#[test]
fn s7_json_shape_exact_keys_null_fields_and_roundtrip() {
    let dir = copy_all_real_flat("json_shape");
    let source = SubagentSource::NearDb(dir.path().join(format!("{PARENT}.db")));
    let loads = load_subagent_sessions_from(&ids_vec(&[SUBS[0], "absent-1", "../bad"]), &source)
        .expect("load for json shape");
    assert_eq!(loads.len(), 3);

    let json_arr = serde_json::to_value(&loads).expect("serialize Vec<SubagentLoadDto>");
    let items = json_arr.as_array().expect("JSON array");
    assert_eq!(items.len(), 3);

    for (idx, item) in items.iter().enumerate() {
        assert_eq!(
            sorted_keys(item),
            vec!["error", "id", "session", "status"],
            "SubagentLoadDto[{idx}] keys"
        );
    }

    // ok
    assert_eq!(items[0]["id"], Value::String(SUBS[0].to_string()));
    assert_eq!(items[0]["status"], Value::String("ok".to_string()));
    assert!(items[0]["error"].is_null());
    assert!(items[0]["session"].is_object());
    assert_eq!(
        sorted_keys(&items[0]["session"]),
        vec!["cascade_id", "steps", "subagents"]
    );
    let sess_roundtrip: SubagentSessionDto = serde_json::from_value(items[0]["session"].clone())
        .expect("deserialize SubagentSessionDto");
    assert_eq!(Some(sess_roundtrip), loads[0].session);

    // not_found: оба session и error присутствуют и равны null
    assert_eq!(items[1]["id"], Value::String("absent-1".to_string()));
    assert_eq!(items[1]["status"], Value::String("not_found".to_string()));
    assert!(items[1]["session"].is_null());
    assert!(items[1]["error"].is_null());

    // error: session равен null, error имеет ключи code и message
    assert_eq!(items[2]["id"], Value::String("../bad".to_string()));
    assert_eq!(items[2]["status"], Value::String("error".to_string()));
    assert!(items[2]["session"].is_null());
    assert!(items[2]["error"].is_object());
    assert_eq!(sorted_keys(&items[2]["error"]), vec!["code", "message"]);

    // Обратная десериализация всего массива даёт то же значение
    let back: Vec<SubagentLoadDto> =
        serde_json::from_value(json_arr).expect("deserialize Vec<SubagentLoadDto>");
    assert_eq!(back, loads);
}

// ============================================================================
// §5.8. Регистрация команды Tauri и неприкосновенность LoadedSessionCache
// ============================================================================

#[test]
fn s8_tauri_command_registered_in_lib_rs_and_does_not_touch_session_cache() {
    let lib_rs = fs::read_to_string(
        Path::new(env!("CARGO_MANIFEST_DIR"))
            .join("src")
            .join("lib.rs"),
    )
    .expect("read src-tauri/src/lib.rs");

    let gh_start = lib_rs
        .find("tauri::generate_handler![")
        .expect("generate_handler! in lib.rs");
    let after_open = &lib_rs[gh_start + "tauri::generate_handler![".len()..];
    let gh_end = after_open
        .find(']')
        .expect("closing ] of generate_handler!");
    let handlers_block = &after_open[..gh_end];
    let handlers: Vec<&str> = handlers_block
        .lines()
        .map(|l| {
            l.split("//")
                .next()
                .unwrap_or("")
                .trim()
                .trim_end_matches(',')
        })
        .filter(|l| !l.is_empty())
        .collect();

    assert!(
        handlers.contains(&"interfaces::session_ipc::load_subagent_sessions"),
        "interfaces::session_ipc::load_subagent_sessions must be registered in generate_handler!, found: {handlers:?}"
    );
    let open_pos = handlers
        .iter()
        .position(|h| *h == "interfaces::session_ipc::open_session_db")
        .expect("open_session_db in generate_handler!");
    let load_subs_pos = handlers
        .iter()
        .position(|h| *h == "interfaces::session_ipc::load_subagent_sessions")
        .expect("load_subagent_sessions in generate_handler!");
    assert_eq!(
        load_subs_pos,
        open_pos + 1,
        "load_subagent_sessions should follow open_session_db in generate_handler!: {handlers:?}"
    );

    let session_ipc_rs = fs::read_to_string(
        Path::new(env!("CARGO_MANIFEST_DIR"))
            .join("src")
            .join("interfaces")
            .join("session_ipc.rs"),
    )
    .expect("read session_ipc.rs");

    let fn_marker = "pub async fn load_subagent_sessions(";
    let fn_start = session_ipc_rs
        .find(fn_marker)
        .expect("pub async fn load_subagent_sessions must exist in session_ipc.rs");
    let has_tauri_cmd_attr = session_ipc_rs[..fn_start]
        .lines()
        .rev()
        .take_while(|line| {
            let t = line.trim();
            t.is_empty() || t.starts_with("///") || t.starts_with("#[")
        })
        .any(|line| line.trim() == "#[tauri::command]");
    assert!(
        has_tauri_cmd_attr,
        "load_subagent_sessions must be annotated with #[tauri::command]"
    );

    let sig_and_rest = &session_ipc_rs[fn_start..];
    let params_open = sig_and_rest.find('(').expect("params '('");
    let params_close = sig_and_rest.find(')').expect("params ')'");
    let params = &sig_and_rest[params_open + 1..params_close];

    assert!(
        !params.contains("LoadedSessionCache"),
        "load_subagent_sessions must NOT take LoadedSessionCache: {params}"
    );
    assert!(
        !params.contains("tauri::State"),
        "load_subagent_sessions must NOT take tauri::State: {params}"
    );
    for expected_param in ["ids", "roots", "near_db"] {
        assert!(
            params.contains(expected_param),
            "load_subagent_sessions params must contain `{expected_param}`: {params}"
        );
    }

    // Извлекаем тело функции до парной закрывающей скобки и проверяем, что remember_session не вызывается
    let body_start = sig_and_rest[params_close..]
        .find('{')
        .map(|i| params_close + i)
        .expect("body '{'");
    let mut depth = 0usize;
    let mut body_end = None;
    for (offset, ch) in sig_and_rest[body_start..].char_indices() {
        match ch {
            '{' => depth += 1,
            '}' => {
                depth -= 1;
                if depth == 0 {
                    body_end = Some(body_start + offset + 1);
                    break;
                }
            }
            _ => {}
        }
    }
    let body = &sig_and_rest[body_start..body_end.expect("matching '}'")];
    assert!(
        !body.contains("LoadedSessionCache") && !body.contains("remember_session"),
        "load_subagent_sessions must not touch LoadedSessionCache: {body}"
    );
}

// ============================================================================
// §5.9. Оригиналы в tests/fixtures/antigravity/ без -wal/-shm и только чтение
// ============================================================================

#[test]
fn s9_fixture_originals_have_no_wal_shm_and_temp_copies_are_read_only() {
    let root = copy_all_real_to_root("ro_roots");
    let flat = copy_all_real_flat("ro_near");
    fs::write(flat.path().join("broken.db"), b"not sqlite").expect("write broken");

    let root_before = tree_state(&root.conv());
    let flat_before = tree_state(flat.path());

    let all_ids = ids_vec(&[PARENT, SUBS[0], SUBS[1], SUBS[2], SUBS[3], SUBS[4]]);
    let r_loads = load_subagent_sessions_from(
        &all_ids,
        &SubagentSource::Roots(vec![root.path().to_path_buf()]),
    )
    .expect("read-only Roots load");
    assert!(r_loads.iter().all(|d| d.status == "ok"));

    let mut near_ids = all_ids;
    near_ids.push("broken".to_string());
    let n_loads = load_subagent_sessions_from(
        &near_ids,
        &SubagentSource::NearDb(flat.path().join(format!("{PARENT}.db"))),
    )
    .expect("read-only NearDb load");
    assert_eq!(n_loads.iter().filter(|d| d.status == "ok").count(), 6);
    assert_eq!(n_loads[6].status, "error");

    assert_eq!(
        tree_state(&root.conv()),
        root_before,
        "Roots conversations dir must remain completely unchanged"
    );
    assert_eq!(
        tree_state(flat.path()),
        flat_before,
        "NearDb dir must remain completely unchanged"
    );

    // В оригинальной папке tests/fixtures/antigravity/ не должно быть -wal / -shm
    let sidecars: Vec<String> = fs::read_dir(fixtures_antigravity_dir())
        .expect("read fixtures/antigravity")
        .filter_map(|e| {
            let name = e.expect("entry").file_name().to_string_lossy().into_owned();
            if name.ends_with("-wal") || name.ends_with("-shm") {
                Some(name)
            } else {
                None
            }
        })
        .collect();
    assert!(
        sidecars.is_empty(),
        "tests/fixtures/antigravity/ must have no -wal/-shm sidecars, found: {sidecars:?}"
    );
}
