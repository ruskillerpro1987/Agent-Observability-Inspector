//! Тесты шага 9.43 (п.5 ТЗ): чтение поля 7 (`workspace_uri`) из `trajectory_metadata_blob`
//! в `read_session_identity`, `open_session_db_from_path` и `load_session_details_from_roots`.
//! Реальные базы из `tests/fixtures` открываются строго через копии во временной папке.
//! SYNTHETIC-FIXTURE: синтетические SQLite-базы и protobuf-blob для проверки граничных случаев поля 7;
//! спецификация: docs/tasks/step_9.43_tz.md п.1 и п.5.

use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU32, Ordering};

use antigravity_inspector_lib::engine::db_reader::read_session_identity;
use antigravity_inspector_lib::interfaces::session_ipc::{
    load_session_details_from_roots, open_session_db_from_path,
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
const LIVE_DB: &str = "99e20685-b491-4516-8329-c7f723a7ccd8.db";

const ANTIGRAVITY_URI: &str = "file:///f%3A/AI/Antigravity";
const LIVE95_URI: &str = "file:///f%3A/AI/aoi_live95";

fn fixtures() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .join("..")
        .join("tests")
        .join("fixtures")
}

static COUNTER: AtomicU32 = AtomicU32::new(0);

struct TempDir(PathBuf);

impl TempDir {
    fn new(tag: &str) -> Self {
        let n = COUNTER.fetch_add(1, Ordering::SeqCst);
        let dir =
            std::env::temp_dir().join(format!("agi_ws943_{}_{}_{}", std::process::id(), tag, n));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).expect("mkdir temp dir");
        TempDir(dir)
    }

    fn path(&self) -> &Path {
        &self.0
    }

    fn conv_dir(&self) -> PathBuf {
        let dir = self.0.join("conversations");
        fs::create_dir_all(&dir).expect("mkdir conversations");
        dir
    }
}

impl Drop for TempDir {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.0);
    }
}

fn path_str(p: &Path) -> String {
    p.to_str().expect("utf-8 temp path").to_string()
}

fn copy_fixture(tmp: &TempDir, src: &Path, dst_name: &str) -> PathBuf {
    let dst = tmp.path().join(dst_name);
    fs::copy(src, &dst)
        .unwrap_or_else(|e| panic!("copy {} -> {}: {e}", src.display(), dst.display()));
    dst
}

fn push_varint(out: &mut Vec<u8>, mut value: u64) {
    loop {
        let mut byte = (value & 0x7f) as u8;
        value >>= 7;
        if value != 0 {
            byte |= 0x80;
        }
        out.push(byte);
        if value == 0 {
            break;
        }
    }
}

fn pb_bytes(field: u32, payload: &[u8]) -> Vec<u8> {
    let mut out = Vec::new();
    push_varint(&mut out, (u64::from(field) << 3) | 2);
    push_varint(&mut out, payload.len() as u64);
    out.extend_from_slice(payload);
    out
}

fn pb_varint(field: u32, value: u64) -> Vec<u8> {
    let mut out = Vec::new();
    push_varint(&mut out, u64::from(field) << 3);
    push_varint(&mut out, value);
    out
}

fn pb_fixed64(field: u32, value: u64) -> Vec<u8> {
    let mut out = Vec::new();
    push_varint(&mut out, (u64::from(field) << 3) | 1);
    out.extend_from_slice(&value.to_le_bytes());
    out
}

fn base_blob(parent: Option<&str>) -> Vec<u8> {
    let mut blob = pb_bytes(3, b"some-uuid-943");
    if let Some(p) = parent {
        blob.extend(pb_bytes(5, p.as_bytes()));
    }
    blob.extend(pb_bytes(6, b"root"));
    blob
}

fn make_full_db(path: &Path, meta_cascade_id: &str, blob: &[u8]) {
    let _ = fs::remove_file(path);
    let conn = rusqlite::Connection::open(path).expect("create synthetic db");
    conn.execute_batch(
        "CREATE TABLE trajectory_meta (trajectory_id TEXT, cascade_id TEXT, trajectory_type INT, source INT);
         CREATE TABLE trajectory_metadata_blob (id TEXT PRIMARY KEY, data BLOB);
         CREATE TABLE steps (idx INTEGER PRIMARY KEY, step_type INTEGER NOT NULL, status INTEGER NOT NULL, has_subtrajectory NUMERIC NOT NULL, metadata BLOB, error_details BLOB, permissions BLOB, task_details BLOB, render_info BLOB, step_payload BLOB, step_format INTEGER NOT NULL);
         CREATE TABLE gen_metadata (idx INTEGER PRIMARY KEY, data BLOB, size INTEGER NOT NULL);
         CREATE TABLE executor_metadata (idx INTEGER PRIMARY KEY, data BLOB);",
    )
    .expect("create schema");
    conn.execute(
        "INSERT INTO trajectory_meta VALUES (?1, ?2, 4, 1)",
        rusqlite::params![format!("traj-{meta_cascade_id}"), meta_cascade_id],
    )
    .expect("insert trajectory_meta");
    conn.execute(
        "INSERT INTO trajectory_metadata_blob VALUES ('main', ?1)",
        rusqlite::params![blob],
    )
    .expect("insert trajectory_metadata_blob");
}

#[test]
fn w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id() {
    let tmp = TempDir::new("real_all");
    let mut cases: Vec<(PathBuf, &str, &str)> = Vec::new();

    for id in std::iter::once(PARENT).chain(SUBS.iter().copied()) {
        cases.push((
            fixtures().join("antigravity").join(format!("{id}.db")),
            ANTIGRAVITY_URI,
            id,
        ));
    }
    cases.push((
        fixtures().join("real_session_sample.db"),
        ANTIGRAVITY_URI,
        "real_session_sample",
    ));
    cases.push((
        fixtures().join("live").join(LIVE_DB),
        LIVE95_URI,
        "99e20685",
    ));

    for (idx, (src, expected_uri, label)) in cases.iter().enumerate() {
        let copy = copy_fixture(&tmp, src, &format!("copy_{idx}_{label}.db"));

        let ident = read_session_identity(&copy)
            .unwrap_or_else(|e| panic!("read_session_identity({label}): {e}"));
        assert_eq!(
            ident.workspace_uri.as_deref(),
            Some(*expected_uri),
            "read_session_identity workspace_uri mismatch for {label}"
        );

        let dto = open_session_db_from_path(&path_str(&copy))
            .unwrap_or_else(|e| panic!("open_session_db_from_path({label}): {e:?}"));
        assert_eq!(
            dto.workspace_uri.as_deref(),
            Some(*expected_uri),
            "open_session_db_from_path workspace_uri mismatch for {label}"
        );

        let json_val = serde_json::to_value(&dto).expect("serialize SessionDetailsDto");
        assert_eq!(
            json_val.get("workspace_uri"),
            Some(&Value::String((*expected_uri).to_string())),
            "JSON workspace_uri mismatch for {label}"
        );

        if *label == SUBS[0] {
            assert_eq!(
                ident.parent_cascade_id.as_deref(),
                Some(PARENT),
                "subagent parent_cascade_id in identity"
            );
            assert_eq!(
                dto.parent_cascade_id.as_deref(),
                Some(PARENT),
                "subagent parent_cascade_id in dto"
            );
        } else if *label == PARENT {
            assert_eq!(
                ident.parent_cascade_id, None,
                "root session parent_cascade_id must stay None"
            );
        }
    }
}

#[test]
fn w2_load_session_details_from_roots_reads_workspace_uri() {
    let root = TempDir::new("roots");
    let conv = root.conv_dir();

    fs::copy(
        fixtures().join("antigravity").join(format!("{PARENT}.db")),
        conv.join(format!("{PARENT}.db")),
    )
    .expect("copy real parent db");

    let real_dto = load_session_details_from_roots(&[root.path().to_path_buf()], PARENT)
        .expect("load_session_details_from_roots real");
    assert_eq!(
        real_dto.workspace_uri.as_deref(),
        Some(ANTIGRAVITY_URI),
        "real parent workspace_uri via roots"
    );
    let real_json = serde_json::to_value(&real_dto).expect("serialize real dto");
    assert_eq!(
        real_json.get("workspace_uri"),
        Some(&Value::String(ANTIGRAVITY_URI.to_string()))
    );

    let custom_uri = "file:///d%3A/custom_root_943";
    let mut custom_blob = base_blob(None);
    custom_blob.extend(pb_bytes(7, custom_uri.as_bytes()));
    make_full_db(&conv.join("custom-943.db"), "custom-943", &custom_blob);

    let custom_dto = load_session_details_from_roots(&[root.path().to_path_buf()], "custom-943")
        .expect("load_session_details_from_roots custom");
    assert_eq!(
        custom_dto.workspace_uri.as_deref(),
        Some(custom_uri),
        "custom synthetic workspace_uri via roots"
    );
}

#[test]
fn w3_synthetic_single_field_7_positions_and_raw_value() {
    let root = TempDir::new("synth_ok");
    let conv = root.conv_dir();

    let mut end_blob = base_blob(Some("parent-end"));
    end_blob.extend(pb_bytes(7, b"file:///d%3A/work/proj_end"));

    let mut first_blob = pb_bytes(7, b"file:///home/dev/proj_first");
    first_blob.extend(base_blob(Some("parent-first")));

    let mut non_file_blob = base_blob(None);
    non_file_blob.extend(pb_bytes(7, b"vscode-remote://wsl/x"));

    let cases: [(&str, Vec<u8>, Option<&str>, &str); 3] = [
        (
            "end-943",
            end_blob,
            Some("parent-end"),
            "file:///d%3A/work/proj_end",
        ),
        (
            "first-943",
            first_blob,
            Some("parent-first"),
            "file:///home/dev/proj_first",
        ),
        ("remote-943", non_file_blob, None, "vscode-remote://wsl/x"),
    ];

    for (id, blob, expected_parent, expected_uri) in cases {
        let db_path = conv.join(format!("{id}.db"));
        make_full_db(&db_path, id, &blob);

        let ident =
            read_session_identity(&db_path).unwrap_or_else(|e| panic!("identity {id}: {e}"));
        assert_eq!(
            ident.workspace_uri.as_deref(),
            Some(expected_uri),
            "{id} identity"
        );
        assert_eq!(
            ident.parent_cascade_id.as_deref(),
            expected_parent,
            "{id} parent"
        );

        let direct = open_session_db_from_path(&path_str(&db_path))
            .unwrap_or_else(|e| panic!("open {id}: {e:?}"));
        assert_eq!(
            direct.workspace_uri.as_deref(),
            Some(expected_uri),
            "{id} open_session_db_from_path"
        );
        assert_eq!(
            direct.workspace_uri, ident.workspace_uri,
            "{id} identity == direct"
        );

        let via_roots = load_session_details_from_roots(&[root.path().to_path_buf()], id)
            .unwrap_or_else(|e| panic!("roots {id}: {e:?}"));
        assert_eq!(
            via_roots.workspace_uri.as_deref(),
            Some(expected_uri),
            "{id} load_session_details_from_roots"
        );
    }
}

#[test]
fn w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error() {
    let root = TempDir::new("synth_none");
    let conv = root.conv_dir();

    let parent = "parent-keep-943";

    let absent_blob = base_blob(Some(parent));

    let mut dup_distinct_blob = base_blob(Some(parent));
    dup_distinct_blob.extend(pb_bytes(7, b"file:///f%3A/AI/first"));
    dup_distinct_blob.extend(pb_bytes(7, b"file:///f%3A/AI/second"));

    let mut dup_same_blob = base_blob(Some(parent));
    dup_same_blob.extend(pb_bytes(7, b"file:///f%3A/AI/same"));
    dup_same_blob.extend(pb_bytes(7, b"file:///f%3A/AI/same"));

    let mut dup_with_empty_blob = base_blob(Some(parent));
    dup_with_empty_blob.extend(pb_bytes(7, b"file:///f%3A/AI/valid"));
    dup_with_empty_blob.extend(pb_bytes(7, b""));

    let mut empty_blob = base_blob(Some(parent));
    empty_blob.extend(pb_bytes(7, b""));

    let mut invalid_utf8_blob = base_blob(Some(parent));
    invalid_utf8_blob.extend(pb_bytes(7, &[0xff, 0xfe, 0x80]));

    let mut varint_blob = base_blob(Some(parent));
    varint_blob.extend(pb_varint(7, 42));

    let mut fixed64_blob = base_blob(Some(parent));
    fixed64_blob.extend(pb_fixed64(7, 0x1122_3344_5566_7788));

    let mut other_field_blob = base_blob(Some(parent));
    other_field_blob.extend(pb_bytes(15, b"file:///f%3A/AI/wrong_field"));

    let nested_inner = pb_bytes(7, b"file:///f%3A/AI/nested_field_7");
    let mut nested_blob = base_blob(Some(parent));
    nested_blob.extend(pb_bytes(12, &nested_inner));

    let cases: [(&str, Vec<u8>); 10] = [
        ("absent", absent_blob),
        ("dup-distinct", dup_distinct_blob),
        ("dup-same", dup_same_blob),
        ("dup-with-empty", dup_with_empty_blob),
        ("empty", empty_blob),
        ("bad-utf8", invalid_utf8_blob),
        ("varint", varint_blob),
        ("fixed64", fixed64_blob),
        ("other-field-15", other_field_blob),
        ("nested-field-7", nested_blob),
    ];

    for (name, blob) in cases {
        let db_path = conv.join(format!("{name}.db"));
        make_full_db(&db_path, name, &blob);

        let ident = read_session_identity(&db_path)
            .unwrap_or_else(|e| panic!("identity {name} must not fail: {e}"));
        assert_eq!(ident.workspace_uri, None, "{name}: identity workspace_uri");
        assert_eq!(
            ident.parent_cascade_id.as_deref(),
            Some(parent),
            "{name}: parent_cascade_id must stay intact"
        );

        let direct = open_session_db_from_path(&path_str(&db_path))
            .unwrap_or_else(|e| panic!("open {name} must not fail: {e:?}"));
        assert_eq!(direct.workspace_uri, None, "{name}: direct workspace_uri");
        assert_eq!(
            direct.workspace_uri, ident.workspace_uri,
            "{name}: identity == direct"
        );
        assert_eq!(
            direct.parent_cascade_id.as_deref(),
            Some(parent),
            "{name}: direct parent_cascade_id"
        );

        let via_roots = load_session_details_from_roots(&[root.path().to_path_buf()], name)
            .unwrap_or_else(|e| panic!("roots {name} must not fail: {e:?}"));
        assert_eq!(via_roots.workspace_uri, None, "{name}: roots workspace_uri");
    }
}

#[test]
fn w5_json_dto_without_field_7_always_has_null_workspace_uri_key() {
    let root = TempDir::new("json_null");
    let conv = root.conv_dir();
    let db_path = conv.join("no-ws-943.db");
    make_full_db(&db_path, "no-ws-943", &base_blob(None));

    let direct = open_session_db_from_path(&path_str(&db_path)).expect("open without field 7");
    let direct_val = serde_json::to_value(&direct).expect("serialize direct");
    let direct_obj = direct_val.as_object().expect("json object");
    assert!(
        direct_obj.contains_key("workspace_uri"),
        "direct JSON DTO must always contain workspace_uri key"
    );
    assert_eq!(direct_obj.get("workspace_uri"), Some(&Value::Null));

    let via_roots = load_session_details_from_roots(&[root.path().to_path_buf()], "no-ws-943")
        .expect("roots without field 7");
    let roots_val = serde_json::to_value(&via_roots).expect("serialize roots");
    let roots_obj = roots_val.as_object().expect("json object");
    assert!(
        roots_obj.contains_key("workspace_uri"),
        "roots JSON DTO must always contain workspace_uri key"
    );
    assert_eq!(roots_obj.get("workspace_uri"), Some(&Value::Null));
}
