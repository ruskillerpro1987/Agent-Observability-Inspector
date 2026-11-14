use std::collections::BTreeMap;
use std::fmt::Write as _;
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU32, Ordering};

use antigravity_inspector_lib::engine::summaries::{
    parse_summary_time, parse_workspace_uris, read_conversation_summaries, ConversationInfo,
    ConversationSummaries, SummariesError, SummaryRowProblem, SUMMARIES_FILE_NAME,
};
use rusqlite::{params, Connection};

const FIXTURE_SHA256: &str = "407f79ac87ff11d9347fefd9be577482dad0bb42d2ee253ca4e173ee52b133fd";

static COUNTER: AtomicU32 = AtomicU32::new(0);

struct TempDir(PathBuf);

impl TempDir {
    fn new(tag: &str) -> Self {
        let n = COUNTER.fetch_add(1, Ordering::SeqCst);
        let dir = std::env::temp_dir().join(format!(
            "agi_summaries_test_{}_{}_{}",
            std::process::id(),
            tag,
            n
        ));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).expect("mkdir temp");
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

fn fixture_summaries_path() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .expect("parent")
        .join("tests")
        .join("fixtures")
        .join("summaries")
        .join(SUMMARIES_FILE_NAME)
}

fn copy_fixture_to(dir: &Path) -> PathBuf {
    let dst = dir.join(SUMMARIES_FILE_NAME);
    fs::copy(fixture_summaries_path(), &dst).expect("copy fixture summaries db");
    dst
}

fn real_create_table_sql() -> String {
    let tmp = TempDir::new("ddl");
    let copy = copy_fixture_to(tmp.path());
    let conn = Connection::open(&copy).expect("open copied fixture");
    let ddl: String = conn
        .query_row(
            "SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'conversation_summaries'",
            [],
            |row| row.get(0),
        )
        .expect("read CREATE TABLE from sqlite_master");
    ddl
}

fn sha256_hex(data: &[u8]) -> String {
    const K: [u32; 64] = [
        0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4,
        0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe,
        0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f,
        0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7,
        0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc,
        0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
        0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116,
        0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
        0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7,
        0xc67178f2,
    ];
    let mut h: [u32; 8] = [
        0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab,
        0x5be0cd19,
    ];
    let mut msg = data.to_vec();
    let bit_len = (data.len() as u64).wrapping_mul(8);
    msg.push(0x80);
    while (msg.len() % 64) != 56 {
        msg.push(0);
    }
    msg.extend_from_slice(&bit_len.to_be_bytes());

    for chunk in msg.chunks_exact(64) {
        let mut w = [0u32; 64];
        for i in 0..16 {
            w[i] = u32::from_be_bytes([
                chunk[4 * i],
                chunk[4 * i + 1],
                chunk[4 * i + 2],
                chunk[4 * i + 3],
            ]);
        }
        for i in 16..64 {
            let s0 = w[i - 15].rotate_right(7) ^ w[i - 15].rotate_right(18) ^ (w[i - 15] >> 3);
            let s1 = w[i - 2].rotate_right(17) ^ w[i - 2].rotate_right(19) ^ (w[i - 2] >> 10);
            w[i] = w[i - 16]
                .wrapping_add(s0)
                .wrapping_add(w[i - 7])
                .wrapping_add(s1);
        }
        let [mut a, mut b, mut c, mut d, mut e, mut f, mut g, mut hh] = h;
        for i in 0..64 {
            let s1 = e.rotate_right(6) ^ e.rotate_right(11) ^ e.rotate_right(25);
            let ch = (e & f) ^ ((!e) & g);
            let temp1 = hh
                .wrapping_add(s1)
                .wrapping_add(ch)
                .wrapping_add(K[i])
                .wrapping_add(w[i]);
            let s0 = a.rotate_right(2) ^ a.rotate_right(13) ^ a.rotate_right(22);
            let maj = (a & b) ^ (a & c) ^ (b & c);
            let temp2 = s0.wrapping_add(maj);
            hh = g;
            g = f;
            f = e;
            e = d.wrapping_add(temp1);
            d = c;
            c = b;
            b = a;
            a = temp1.wrapping_add(temp2);
        }
        h[0] = h[0].wrapping_add(a);
        h[1] = h[1].wrapping_add(b);
        h[2] = h[2].wrapping_add(c);
        h[3] = h[3].wrapping_add(d);
        h[4] = h[4].wrapping_add(e);
        h[5] = h[5].wrapping_add(f);
        h[6] = h[6].wrapping_add(g);
        h[7] = h[7].wrapping_add(hh);
    }

    let mut out = String::with_capacity(64);
    for word in h {
        let _ = write!(out, "{word:08x}");
    }
    out
}

#[test]
fn parse_summary_time_valid_examples() {
    let cases = [
        ("2026-10-17 23:13:18.170343+00:00", 1792278798170_i64),
        ("2026-10-17 23:01:40.7919701+00:00", 1792278100791_i64),
        ("2026-11-13T21:39:21.6580244+00:00", 1794605961658_i64),
        ("2026-11-13 22:14:45+01:00", 1794604485000_i64),
        ("2026-01-01 00:30:00-01:00", 1767231000000_i64),
        ("2024-02-29 12:00:00Z", 1709208000000_i64),
        ("2000-02-29 23:59:59.5+05:30", 951848999500_i64),
        ("2026-03-01 00:00:00.999999999+00:00", 1772323200999_i64),
        ("1970-01-01 00:00:00+00:00", 0_i64),
        ("1969-12-31 23:59:59.999+00:00", -1_i64),
    ];
    for (input, expected) in cases {
        assert_eq!(parse_summary_time(input), Some(expected), "input: {input}");
    }
}

#[test]
fn parse_summary_time_invalid_returns_none() {
    let invalid = [
        "",
        "2026-02-29 00:00:00+00:00",
        "1900-02-29 00:00:00+00:00",
        "2026-13-01 00:00:00+00:00",
        "2026-00-10 00:00:00+00:00",
        "2026-04-31 00:00:00+00:00",
        "2026-10-17 24:00:00+00:00",
        "2026-10-17 23:60:00+00:00",
        "2026-10-17 23:00:60+00:00",
        "2026-10-17 23:01:40.+00:00",
        "2026-10-17 23:01:40.1234567890+00:00",
        "2026-10-17 23:01:40",
        "2026-10-17 23:01:40+0000",
        "2026-10-17 23:01:40+24:00",
        "2026-10-17 23:01:40+00:60",
        "2026-10-17 23:01:40+00:00 ",
        " 2026-10-17 23:01:40+00:00",
        "2026-10-17_23:01:40+00:00",
        "26-10-17 23:01:40+00:00",
        "2026-1-17 23:01:40+00:00",
        "2026-10-17 23:01:40z",
    ];
    for input in invalid {
        assert_eq!(parse_summary_time(input), None, "input: {input:?}");
    }
}

#[test]
fn parse_workspace_uris_cases() {
    assert_eq!(parse_workspace_uris(""), Some(Vec::new()));
    assert_eq!(parse_workspace_uris("[]"), Some(Vec::new()));
    assert_eq!(
        parse_workspace_uris(r#"["file:///b","file:///a"]"#),
        Some(vec!["file:///b".to_string(), "file:///a".to_string()])
    );

    let invalid = [
        "not json",
        "{}",
        r#"{"a":"b"}"#,
        "[1]",
        r#"["a",null]"#,
        r#"["a",true]"#,
        "null",
        r#""file:///a""#,
        "42",
    ];
    for input in invalid {
        assert_eq!(parse_workspace_uris(input), None, "input: {input:?}");
    }
}

#[test]
fn read_conversation_summaries_missing_file_returns_ok_none() {
    let tmp = TempDir::new("missing");
    let missing = tmp.path().join(SUMMARIES_FILE_NAME);
    assert_eq!(read_conversation_summaries(&missing), Ok(None));
}

#[test]
fn read_conversation_summaries_real_fixture_copy_unchanged_and_exact() {
    let tmp = TempDir::new("real");
    let copy = copy_fixture_to(tmp.path());
    let before_bytes = fs::read(&copy).expect("read copy before");
    assert_eq!(sha256_hex(&before_bytes), FIXTURE_SHA256);

    let summaries = read_conversation_summaries(&copy)
        .expect("read real summaries")
        .expect("Some(summaries)");

    let wal = copy.with_extension("db-wal");
    let shm = copy.with_extension("db-shm");
    assert!(!wal.exists(), "must not create -wal next to copy");
    assert!(!shm.exists(), "must not create -shm next to copy");
    let after_bytes = fs::read(&copy).expect("read copy after");
    assert_eq!(sha256_hex(&after_bytes), FIXTURE_SHA256);

    assert!(
        summaries.row_problems.is_empty(),
        "row_problems must be empty"
    );
    assert_eq!(summaries.by_id.len(), 6);

    let root_id = "7363ff4a-5f34-40b5-85c8-0b899c254816";
    assert_eq!(
        summaries.by_id.get(root_id),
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
        summaries.by_id.get("1641be95-b9a3-48c2-8b8f-2b57efce3ab5"),
        Some(&ConversationInfo {
            title: String::new(),
            preview: String::new(),
            step_count: 6,
            last_modified_unix_ms: 1792278100791,
            workspace_uris: vec!["file:///f%3A/AI/Antigravity".to_string()],
            agent_name: "research".to_string(),
            parent_conversation_id: Some(root_id.to_string()),
        })
    );

    let expected_times = [
        ("1641be95-b9a3-48c2-8b8f-2b57efce3ab5", 1792278100791_i64),
        ("4e1543fd-4ce5-4034-8430-ae487152a9f7", 1792278674540_i64),
        ("7363ff4a-5f34-40b5-85c8-0b899c254816", 1792278798170_i64),
        ("809fe23d-dde9-4f82-b1d0-bb1fd5a48bff", 1792278687317_i64),
        ("a82eeb88-6993-4ddc-b480-60184910fb1b", 1792278115733_i64),
        ("f9c94f6c-6520-4766-a10f-9340f645b258", 1792278717326_i64),
    ];
    for (id, expected_ms) in expected_times {
        let info = summaries
            .by_id
            .get(id)
            .unwrap_or_else(|| panic!("missing summary {id}"));
        assert_eq!(info.last_modified_unix_ms, expected_ms, "id {id}");
    }
}

#[test]
fn read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows() {
    let ddl = real_create_table_sql();
    let tmp = TempDir::new("synthetic");
    let db_path = tmp.path().join(SUMMARIES_FILE_NAME);
    let conn = Connection::open(&db_path).expect("create synthetic db");
    conn.execute_batch(&ddl)
        .expect("create table from fixture ddl");

    let insert_sql = "INSERT INTO conversation_summaries (conversation_id, title, preview, step_count, last_modified_time, workspace_uris, agent_name, parent_conversation_id, last_user_input_time) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, '')";

    // 1. conversation_id ''
    conn.execute(
        insert_sql,
        params![
            "",
            "empty id",
            "p",
            1,
            "2026-10-17 23:13:18.170343+00:00",
            "[]",
            "agent",
            ""
        ],
    )
    .unwrap();
    // 2. хорошая
    conn.execute(
        insert_sql,
        params![
            "01_good",
            "Good Title",
            "Good Preview",
            42,
            "2026-10-17 23:13:18.170343+00:00",
            r#"["file:///a","file:///b"]"#,
            "builder",
            "parent_1"
        ],
    )
    .unwrap();
    // 3. с плохим временем
    conn.execute(
        insert_sql,
        params!["02_bad_time", "T", "P", 2, "not-a-timestamp", "[]", "a", ""],
    )
    .unwrap();
    // 4. с плохим workspace_uris
    conn.execute(
        insert_sql,
        params![
            "03_bad_uris",
            "T",
            "P",
            3,
            "2026-10-17 23:13:18+00:00",
            "{not-an-array}",
            "a",
            ""
        ],
    )
    .unwrap();
    // 5. с blob в title (в настоящей схеме у title TEXT affinity и NOT NULL)
    conn.execute(
        insert_sql,
        params![
            "04_blob_title",
            vec![1_u8, 2_u8],
            "P",
            4,
            "2026-10-17 23:13:18+00:00",
            "[]",
            "a",
            ""
        ],
    )
    .unwrap();
    // 6. с текстом в step_count (в настоящей схеме у step_count NOT NULL)
    conn.execute(
        insert_sql,
        params![
            "05_text_steps",
            "T",
            "P",
            "abc",
            "2026-10-17 23:13:18+00:00",
            "[]",
            "a",
            ""
        ],
    )
    .unwrap();
    // 7. с workspace_uris '' (хорошая, [])
    conn.execute(
        insert_sql,
        params![
            "06_empty_uris",
            "Empty URIs",
            "",
            0,
            "2026-11-13 22:14:45+01:00",
            "",
            "",
            ""
        ],
    )
    .unwrap();
    drop(conn);

    let got = read_conversation_summaries(&db_path)
        .expect("read synthetic db")
        .expect("Some(summaries)");

    let mut expected_by_id = BTreeMap::new();
    expected_by_id.insert(
        "01_good".to_string(),
        ConversationInfo {
            title: "Good Title".to_string(),
            preview: "Good Preview".to_string(),
            step_count: 42,
            last_modified_unix_ms: 1792278798170,
            workspace_uris: vec!["file:///a".to_string(), "file:///b".to_string()],
            agent_name: "builder".to_string(),
            parent_conversation_id: Some("parent_1".to_string()),
        },
    );
    expected_by_id.insert(
        "06_empty_uris".to_string(),
        ConversationInfo {
            title: "Empty URIs".to_string(),
            preview: String::new(),
            step_count: 0,
            last_modified_unix_ms: 1794604485000,
            workspace_uris: Vec::new(),
            agent_name: String::new(),
            parent_conversation_id: None,
        },
    );

    let expected_problems = vec![
        SummaryRowProblem {
            conversation_id: String::new(),
            detail: "empty conversation_id".to_string(),
        },
        SummaryRowProblem {
            conversation_id: "02_bad_time".to_string(),
            detail: "bad last_modified_time: not-a-timestamp".to_string(),
        },
        SummaryRowProblem {
            conversation_id: "03_bad_uris".to_string(),
            detail: "bad workspace_uris: {not-an-array}".to_string(),
        },
        SummaryRowProblem {
            conversation_id: "04_blob_title".to_string(),
            detail: "bad column title".to_string(),
        },
        SummaryRowProblem {
            conversation_id: "05_text_steps".to_string(),
            detail: "bad column step_count".to_string(),
        },
    ];

    assert_eq!(
        got,
        ConversationSummaries {
            by_id: expected_by_id,
            row_problems: expected_problems,
        }
    );
}

#[test]
fn read_conversation_summaries_reads_uncheckpointed_wal_row() {
    let ddl = real_create_table_sql();
    let tmp = TempDir::new("wal");
    let db_path = tmp.path().join(SUMMARIES_FILE_NAME);
    let writer = Connection::open(&db_path).expect("open writer");
    writer.execute_batch(&ddl).expect("create table");
    writer
        .execute_batch(
            "PRAGMA journal_mode=WAL;
             PRAGMA wal_autocheckpoint=0;
             INSERT INTO conversation_summaries (conversation_id, title, preview, step_count, last_modified_time, workspace_uris, agent_name, parent_conversation_id, last_user_input_time)
             VALUES ('wal_row', 'WAL Title', 'WAL Preview', 9, '2026-10-17 23:13:18.170343+00:00', '[]', 'research', '', '');",
        )
        .expect("insert into WAL");

    let mut wal_os = db_path.as_os_str().to_os_string();
    wal_os.push("-wal");
    let wal_path = PathBuf::from(wal_os);
    assert!(
        wal_path.exists() && fs::metadata(&wal_path).unwrap().len() > 0,
        "WAL file must exist and be non-empty"
    );

    let got = read_conversation_summaries(&db_path)
        .expect("read summaries with uncheckpointed WAL")
        .expect("Some(summaries)");
    assert!(got.row_problems.is_empty());
    assert_eq!(got.by_id.len(), 1);
    assert_eq!(
        got.by_id.get("wal_row"),
        Some(&ConversationInfo {
            title: "WAL Title".to_string(),
            preview: "WAL Preview".to_string(),
            step_count: 9,
            last_modified_unix_ms: 1792278798170,
            workspace_uris: Vec::new(),
            agent_name: "research".to_string(),
            parent_conversation_id: None,
        })
    );
    drop(writer);
}

#[test]
fn read_conversation_summaries_db_errors_include_original_path() {
    let tmp = TempDir::new("errors");

    let not_sqlite = tmp.path().join("text.db");
    fs::write(&not_sqlite, b"this is plain text, not sqlite").expect("write text file");
    let err1 = read_conversation_summaries(&not_sqlite).expect_err("non-sqlite must fail");
    match &err1 {
        SummariesError::Db { path, detail } => {
            assert_eq!(path, &not_sqlite.display().to_string());
            assert!(!detail.is_empty());
        }
        other => panic!("expected SummariesError::Db, got {other:?}"),
    }

    let no_table = tmp.path().join("empty.db");
    let c = Connection::open(&no_table).expect("create empty sqlite");
    c.execute_batch("CREATE TABLE other (id TEXT);").unwrap();
    drop(c);
    let err2 = read_conversation_summaries(&no_table).expect_err("missing table must fail");
    match &err2 {
        SummariesError::Db { path, detail } => {
            assert_eq!(path, &no_table.display().to_string());
            assert!(detail.contains("conversation_summaries"), "{detail}");
        }
        other => panic!("expected SummariesError::Db, got {other:?}"),
    }

    let io_err = SummariesError::Io {
        path: "p".into(),
        detail: "d".into(),
    };
    assert_eq!(io_err.to_string(), "summaries io error at p: d");
    let db_err = SummariesError::Db {
        path: "p".into(),
        detail: "d".into(),
    };
    assert_eq!(db_err.to_string(), "summaries db error at p: d");
}
