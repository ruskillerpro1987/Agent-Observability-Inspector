use rusqlite::Connection;
use std::collections::BTreeMap;
use std::fs;
use std::path::{Path, PathBuf};
use std::time::Duration;

use antigravity_inspector_lib::domain::TrajectoryMeta;
use antigravity_inspector_lib::engine::db_reader::{
    read_session_db, read_session_db_with, retry_with_backoff, DbReaderError, ReadOptions,
};

fn repo_root() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .expect("CARGO_MANIFEST_DIR must have a parent")
        .to_path_buf()
}

fn root_fixture_path() -> PathBuf {
    repo_root().join("tests/fixtures/antigravity/7363ff4a-5f34-40b5-85c8-0b899c254816.db")
}

// 1. db_reader_reads_trajectory_meta
#[test]
fn db_reader_reads_trajectory_meta() {
    let path = root_fixture_path();
    let data = read_session_db(&path).expect("read_session_db failed");
    assert_eq!(
        data.trajectory_meta,
        TrajectoryMeta {
            trajectory_id: "11679288-bb7a-4662-bebd-296b56fb2b0c".to_string(),
            cascade_id: "7363ff4a-5f34-40b5-85c8-0b899c254816".to_string(),
            trajectory_type: 4,
            source: 1,
        }
    );
}

// 2. db_reader_reads_all_steps_in_order
#[test]
fn db_reader_reads_all_steps_in_order() {
    let path = root_fixture_path();
    let data = read_session_db(&path).expect("read_session_db failed");
    assert_eq!(data.steps.len(), 103);

    for (i, step) in data.steps.iter().enumerate() {
        assert_eq!(step.idx, i as i64, "step at {i} has idx {}", step.idx);
        assert!(
            !step.has_subtrajectory,
            "fixture step {i} has has_subtrajectory = 0"
        );
    }

    let mut by_type = BTreeMap::new();
    let mut status_7_count = 0;
    for step in &data.steps {
        *by_type.entry(step.step_type).or_insert(0) += 1;
        if step.status == 7 {
            status_7_count += 1;
        }
    }

    assert_eq!(by_type.get(&14).copied().unwrap_or(0), 2);
    assert_eq!(by_type.get(&15).copied().unwrap_or(0), 23);
    assert_eq!(by_type.get(&101).copied().unwrap_or(0), 9);
    assert_eq!(by_type.get(&132).copied().unwrap_or(0), 69);
    assert_eq!(status_7_count, 7);
}

// 3. db_reader_maps_step_columns
#[test]
fn db_reader_maps_step_columns() {
    let path = root_fixture_path();
    let data = read_session_db(&path).expect("read_session_db failed");

    // idx 0
    let s0 = &data.steps[0];
    assert_eq!(s0.idx, 0);
    assert_eq!(s0.step_type, 14);
    assert_eq!(s0.status, 3);
    assert_eq!(s0.step_format, 0);
    assert!(!s0.has_subtrajectory);
    assert_eq!(s0.metadata.as_ref().map(|b| b.len()), Some(152));
    assert_eq!(s0.step_payload.as_ref().map(|b| b.len()), Some(4594));
    assert_eq!(s0.error_details, None);
    assert_eq!(s0.permissions, None);
    assert_eq!(s0.task_details, None);
    assert_eq!(s0.render_info, None);

    // idx 1
    let s1 = &data.steps[1];
    assert_eq!(s1.step_type, 15);
    assert_eq!(s1.status, 3);
    assert_eq!(s1.metadata.as_ref().map(|b| b.len()), Some(352));
    assert_eq!(s1.step_payload.as_ref().map(|b| b.len()), Some(8919));

    // idx 17
    let s17 = &data.steps[17];
    assert_eq!(s17.permissions.as_ref().map(|b| b.len()), Some(76));
    assert_eq!(s17.error_details, None);
    assert_eq!(s17.metadata.as_ref().map(|b| b.len()), Some(566));

    // idx 27
    let s27 = &data.steps[27];
    assert_eq!(s27.render_info.as_ref().map(|b| b.len()), Some(88));

    // idx 51
    let s51 = &data.steps[51];
    assert_eq!(s51.task_details.as_ref().map(|b| b.len()), Some(225));

    // idx 73
    let s73 = &data.steps[73];
    assert_eq!(s73.step_type, 132);
    assert_eq!(s73.status, 7);
    assert_eq!(s73.metadata.as_ref().map(|b| b.len()), Some(503));
    assert_eq!(s73.error_details.as_ref().map(|b| b.len()), Some(150));
    assert_eq!(s73.permissions.as_ref().map(|b| b.len()), Some(62));
    assert_eq!(s73.step_payload.as_ref().map(|b| b.len()), Some(2267));

    // idx 75
    let s75 = &data.steps[75];
    assert_eq!(s75.step_type, 132);
    assert_eq!(s75.status, 7);
    assert_eq!(s75.metadata.as_ref().map(|b| b.len()), Some(541));
    assert_eq!(s75.error_details.as_ref().map(|b| b.len()), Some(334));
    assert_eq!(s75.permissions.as_ref().map(|b| b.len()), Some(78));
    assert_eq!(s75.step_payload.as_ref().map(|b| b.len()), Some(2946));

    // idx 102
    let s102 = &data.steps[102];
    assert_eq!(s102.step_type, 15);
    assert_eq!(s102.status, 3);
    assert_eq!(s102.step_payload.as_ref().map(|b| b.len()), Some(29703));
}

// 4. db_reader_reads_gen_and_executor_metadata
#[test]
fn db_reader_reads_gen_and_executor_metadata() {
    let path = root_fixture_path();
    let data = read_session_db(&path).expect("read_session_db failed");

    assert_eq!(data.gen_metadata.len(), 23);
    for (i, row) in data.gen_metadata.iter().enumerate() {
        assert_eq!(row.idx, i as i64);
    }
    assert_eq!(data.gen_metadata[0].size, 1288);
    assert_eq!(
        data.gen_metadata[0].data.as_ref().map(|d| d.len()),
        Some(1288)
    );

    assert_eq!(data.gen_metadata[1].size, 1284);
    assert_eq!(
        data.gen_metadata[1].data.as_ref().map(|d| d.len()),
        Some(1284)
    );

    assert_eq!(data.gen_metadata[2].size, 1292);
    assert_eq!(
        data.gen_metadata[2].data.as_ref().map(|d| d.len()),
        Some(1292)
    );

    assert_eq!(data.gen_metadata[22].size, 493218);
    assert_eq!(
        data.gen_metadata[22].data.as_ref().map(|d| d.len()),
        Some(493218)
    );

    assert_eq!(data.executor_metadata.len(), 2);
    assert_eq!(data.executor_metadata[0].idx, 0);
    assert_eq!(
        data.executor_metadata[0].data.as_ref().map(|d| d.len()),
        Some(57687)
    );
    assert_eq!(data.executor_metadata[1].idx, 1);
    assert_eq!(
        data.executor_metadata[1].data.as_ref().map(|d| d.len()),
        Some(57687)
    );
}

// 5. db_reader_reads_every_fixture
#[test]
fn db_reader_reads_every_fixture() {
    struct ExpectedFixture {
        name: &'static str,
        steps: usize,
        gen: usize,
        exec: usize,
        trajectory_id: &'static str,
    }

    let cases = [
        ExpectedFixture {
            name: "7363ff4a-5f34-40b5-85c8-0b899c254816",
            steps: 103,
            gen: 23,
            exec: 2,
            trajectory_id: "11679288-bb7a-4662-bebd-296b56fb2b0c",
        },
        ExpectedFixture {
            name: "1641be95-b9a3-48c2-8b8f-2b57efce3ab5",
            steps: 6,
            gen: 3,
            exec: 1,
            trajectory_id: "072776f0-0eae-46f3-bb3a-8d4e7a635a17",
        },
        ExpectedFixture {
            name: "4e1543fd-4ce5-4034-8430-ae487152a9f7",
            steps: 4,
            gen: 2,
            exec: 1,
            trajectory_id: "e8f4cd62-4e35-441d-8732-a81bc63ede29",
        },
        ExpectedFixture {
            name: "809fe23d-dde9-4f82-b1d0-bb1fd5a48bff",
            steps: 6,
            gen: 3,
            exec: 1,
            trajectory_id: "674c81ef-f598-45f8-aa5d-38a981eb927a",
        },
        ExpectedFixture {
            name: "a82eeb88-6993-4ddc-b480-60184910fb1b",
            steps: 14,
            gen: 7,
            exec: 1,
            trajectory_id: "5859c3f0-06d8-4afb-bca6-c5e9738166c5",
        },
        ExpectedFixture {
            name: "f9c94f6c-6520-4766-a10f-9340f645b258",
            steps: 8,
            gen: 4,
            exec: 2,
            trajectory_id: "45314be9-c05c-49fd-935b-a8f149c738e9",
        },
    ];

    let dir = repo_root().join("tests/fixtures/antigravity");
    for case in &cases {
        let p = dir.join(format!("{}.db", case.name));
        let data = read_session_db(&p).unwrap_or_else(|e| panic!("failed on {}: {e}", case.name));
        assert_eq!(data.steps.len(), case.steps, "steps on {}", case.name);
        assert_eq!(data.gen_metadata.len(), case.gen, "gen on {}", case.name);
        assert_eq!(
            data.executor_metadata.len(),
            case.exec,
            "exec on {}",
            case.name
        );
        assert_eq!(
            data.trajectory_meta.trajectory_id, case.trajectory_id,
            "traj on {}",
            case.name
        );
        assert_eq!(
            data.trajectory_meta.cascade_id, case.name,
            "cascade on {}",
            case.name
        );
        assert_eq!(
            data.trajectory_meta.trajectory_type, 4,
            "type on {}",
            case.name
        );
        assert_eq!(data.trajectory_meta.source, 1, "source on {}", case.name);
    }
}

// 6. db_reader_does_not_modify_fixture
#[test]
fn db_reader_does_not_modify_fixture() {
    let path = root_fixture_path();
    let bytes_before = fs::read(&path).expect("read before");
    let mtime_before = fs::metadata(&path)
        .expect("metadata before")
        .modified()
        .expect("mtime before");
    assert_eq!(bytes_before.len(), 2097152);

    let _data = read_session_db(&path).expect("read_session_db failed");

    let bytes_after = fs::read(&path).expect("read after");
    let mtime_after = fs::metadata(&path)
        .expect("metadata after")
        .modified()
        .expect("mtime after");

    assert_eq!(bytes_before, bytes_after);
    assert_eq!(mtime_before, mtime_after);
    assert_eq!(bytes_after.len(), 2097152);
}

// 7. db_reader_leaves_no_sidecar_files (приватная копия: детерминированно, без гонок с параллельными тестами)
#[test]
fn db_reader_leaves_no_sidecar_files() {
    let dir = std::env::temp_dir().join(format!("test-no-sidecar-{}", std::process::id()));
    let _ = fs::remove_dir_all(&dir);
    fs::create_dir_all(&dir).expect("create private dir");
    let copy = dir.join("7363ff4a-5f34-40b5-85c8-0b899c254816.db");
    fs::copy(root_fixture_path(), &copy).expect("copy fixture");

    let list = |d: &Path| {
        let mut v: Vec<String> = fs::read_dir(d)
            .expect("read_dir")
            .map(|e| e.unwrap().file_name().to_string_lossy().to_string())
            .collect();
        v.sort();
        v
    };
    let before = list(&dir);
    assert_eq!(
        before,
        vec!["7363ff4a-5f34-40b5-85c8-0b899c254816.db".to_string()]
    );

    let data = read_session_db(&copy).expect("read_session_db failed");
    assert_eq!(data.steps.len(), 103);

    assert_eq!(list(&dir), before);
    let _ = fs::remove_dir_all(&dir);
}

// 8. db_reader_cleans_up_snapshot_dir
#[test]
fn db_reader_cleans_up_snapshot_dir() {
    let temp_root =
        std::env::temp_dir().join(format!("test-snapshot-clean-{}", std::process::id()));
    let _ = fs::remove_dir_all(&temp_root);
    fs::create_dir_all(&temp_root).expect("create_dir_all temp_root");

    let opts = ReadOptions {
        max_attempts: 1,
        base_delay_ms: 10,
        snapshot_root: Some(temp_root.clone()),
    };

    // 1. Success case
    let path = root_fixture_path();
    let res = read_session_db_with(&path, &opts);
    assert!(res.is_ok());

    let entries_after_success: Vec<_> = fs::read_dir(&temp_root).unwrap().collect();
    assert!(
        entries_after_success.is_empty(),
        "temp_root must be empty after success, found {:?}",
        entries_after_success
    );

    // 2. Error case (schema error)
    let schema_err_db = temp_root.parent().unwrap().join("test_schema_err.db");
    let conn = Connection::open(&schema_err_db).unwrap();
    conn.execute(
        "CREATE TABLE trajectory_meta (trajectory_id TEXT, cascade_id TEXT, trajectory_type INT, source INT);",
        [],
    )
    .unwrap();
    conn.execute("INSERT INTO trajectory_meta VALUES ('t', 'c', 4, 1);", [])
        .unwrap();
    drop(conn);

    let res_err = read_session_db_with(&schema_err_db, &opts);
    assert!(matches!(res_err, Err(DbReaderError::Schema { .. })));

    let entries_after_err: Vec<_> = fs::read_dir(&temp_root).unwrap().collect();
    assert!(
        entries_after_err.is_empty(),
        "temp_root must be empty after schema error, found {:?}",
        entries_after_err
    );

    let _ = fs::remove_file(schema_err_db);
    let _ = fs::remove_dir_all(temp_root);
}

// 9. db_reader_reads_uncheckpointed_wal_data
#[test]
fn db_reader_reads_uncheckpointed_wal_data() {
    let temp_dir = std::env::temp_dir().join(format!("test-wal-read-{}", std::process::id()));
    let _ = fs::remove_dir_all(&temp_dir);
    fs::create_dir_all(&temp_dir).expect("create temp dir");

    let db_copy = temp_dir.join("live_test.db");
    fs::copy(root_fixture_path(), &db_copy).expect("copy root fixture");

    let writer = Connection::open(&db_copy).expect("open writer");
    writer
        .execute_batch(
            "PRAGMA journal_mode=WAL;
         PRAGMA wal_autocheckpoint=0;
         INSERT INTO steps (idx, step_type, status, has_subtrajectory, step_payload, step_format)
         VALUES (103, 14, 3, 1, X'0A', 0);",
        )
        .expect("execute batch in WAL");

    let mut wal_path_os = db_copy.as_os_str().to_os_string();
    wal_path_os.push("-wal");
    let wal_path = PathBuf::from(wal_path_os);

    assert!(
        wal_path.exists() && fs::metadata(&wal_path).unwrap().len() > 0,
        "WAL file {:?} must exist and be non-empty",
        wal_path
    );

    let data = read_session_db(&db_copy).expect("read_session_db with uncheckpointed WAL failed");
    assert_eq!(data.steps.len(), 104);
    assert_eq!(data.steps[103].idx, 103);
    assert_eq!(data.steps[103].step_type, 14);
    assert_eq!(data.steps[103].status, 3);
    assert_eq!(data.steps[103].step_payload, Some(vec![0x0A]));
    assert!(data.steps[103].has_subtrajectory);

    drop(writer);
    let _ = fs::remove_dir_all(&temp_dir);
}

// 10. db_reader_errors_on_missing_file
#[test]
fn db_reader_errors_on_missing_file() {
    let missing = std::env::temp_dir().join("non_existent_file_987654.db");
    if missing.exists() {
        let _ = fs::remove_file(&missing);
    }
    let res = read_session_db(&missing);
    match res {
        Err(DbReaderError::NotFound { path }) => {
            assert_eq!(path, missing.display().to_string());
        }
        other => panic!("expected NotFound, got {:?}", other),
    }
}

// 11. db_reader_errors_on_non_sqlite_file
#[test]
fn db_reader_errors_on_non_sqlite_file() {
    let bad_file = std::env::temp_dir().join(format!("bad_db_{}.txt", std::process::id()));
    fs::write(&bad_file, b"this is not a database").expect("write bad file");

    let res = read_session_db(&bad_file);
    let _ = fs::remove_file(&bad_file);

    match res {
        Err(DbReaderError::NotSqlite { path: _, detail: _ }) => {}
        other => panic!("expected NotSqlite, got {:?}", other),
    }
}

// 12. db_reader_errors_on_missing_table
#[test]
fn db_reader_errors_on_missing_table() {
    let test_dir = std::env::temp_dir().join(format!("test-missing-table-{}", std::process::id()));
    let _ = fs::remove_dir_all(&test_dir);
    fs::create_dir_all(&test_dir).unwrap();
    let db_path = test_dir.join("partial.db");

    let conn = Connection::open(&db_path).unwrap();
    conn.execute(
        "CREATE TABLE trajectory_meta (trajectory_id TEXT, cascade_id TEXT, trajectory_type INT, source INT);",
        [],
    )
    .unwrap();
    conn.execute(
        "INSERT INTO trajectory_meta VALUES ('11679288', '7363ff4a', 4, 1);",
        [],
    )
    .unwrap();
    drop(conn);

    let res = read_session_db(&db_path);
    let _ = fs::remove_dir_all(&test_dir);

    match res {
        Err(DbReaderError::Schema { path: _, detail }) => {
            assert!(
                detail.contains("steps"),
                "detail should mention steps, got: {detail}"
            );
        }
        other => panic!("expected Schema error mentioning steps, got {:?}", other),
    }
}

// 13. db_reader_retry_recovers_after_transient_failures
#[test]
fn db_reader_retry_recovers_after_transient_failures() {
    let mut call_count = 0;
    let mut recorded_sleeps = Vec::new();

    let res = retry_with_backoff(
        5,
        50,
        || {
            call_count += 1;
            if call_count <= 2 {
                Err("transient lock")
            } else {
                Ok(7)
            }
        },
        |err| *err == "transient lock",
        |dur| recorded_sleeps.push(dur),
    );

    assert_eq!(res, Ok(7));
    assert_eq!(call_count, 3);
    assert_eq!(
        recorded_sleeps,
        vec![Duration::from_millis(50), Duration::from_millis(100)]
    );
}

// 14. db_reader_retry_gives_up_after_max_attempts
#[test]
fn db_reader_retry_gives_up_after_max_attempts() {
    let mut call_count = 0;
    let mut recorded_sleeps = Vec::new();

    let res: Result<i32, &str> = retry_with_backoff(
        3,
        50,
        || {
            call_count += 1;
            Err("busy")
        },
        |err| *err == "busy",
        |dur| recorded_sleeps.push(dur),
    );

    assert_eq!(res, Err("busy"));
    assert_eq!(call_count, 3);
    assert_eq!(
        recorded_sleeps,
        vec![Duration::from_millis(50), Duration::from_millis(100)]
    );
}

// 15. db_reader_retry_does_not_retry_permanent_errors
#[test]
fn db_reader_retry_does_not_retry_permanent_errors() {
    let mut call_count = 0;
    let mut recorded_sleeps = Vec::new();

    let res: Result<i32, &str> = retry_with_backoff(
        5,
        50,
        || {
            call_count += 1;
            Err("not a database")
        },
        |err| *err == "transient error",
        |dur| recorded_sleeps.push(dur),
    );

    assert_eq!(res, Err("not a database"));
    assert_eq!(call_count, 1);
    assert!(recorded_sleeps.is_empty());
}

// 16. db_reader_error_display_exact
#[test]
fn db_reader_error_display_exact() {
    let e1 = DbReaderError::NotFound {
        path: "/path/to/db".to_string(),
    };
    assert_eq!(e1.to_string(), "database file not found: /path/to/db");

    let e2 = DbReaderError::NotSqlite {
        path: "/path/to/db".to_string(),
        detail: "bad header".to_string(),
    };
    assert_eq!(
        e2.to_string(),
        "not a SQLite database: /path/to/db: bad header"
    );

    let e3 = DbReaderError::Sqlite {
        path: "/path/to/db".to_string(),
        detail: "disk I/O error".to_string(),
    };
    assert_eq!(
        e3.to_string(),
        "SQLite error while reading /path/to/db: disk I/O error"
    );

    let e4 = DbReaderError::Io {
        path: "/path/to/db".to_string(),
        detail: "permission denied".to_string(),
    };
    assert_eq!(
        e4.to_string(),
        "I/O error while reading /path/to/db: permission denied"
    );

    let e5 = DbReaderError::Schema {
        path: "/path/to/db".to_string(),
        detail: "missing column idx".to_string(),
    };
    assert_eq!(
        e5.to_string(),
        "unexpected database schema in /path/to/db: missing column idx"
    );

    let e6 = DbReaderError::LockTimeout {
        path: "/path/to/db".to_string(),
        attempts: 5,
    };
    assert_eq!(
        e6.to_string(),
        "database /path/to/db stayed locked after 5 attempts"
    );
}

// 17. db_reader_errors_on_wrong_trajectory_meta_rows
#[test]
fn db_reader_errors_on_wrong_trajectory_meta_rows() {
    let dir = std::env::temp_dir().join(format!("test-meta-rows-{}", std::process::id()));
    let _ = fs::remove_dir_all(&dir);
    fs::create_dir_all(&dir).unwrap();

    let make = |name: &str, rows: &[&str]| -> PathBuf {
        let path = dir.join(name);
        let conn = Connection::open(&path).unwrap();
        conn.execute_batch(
            "CREATE TABLE trajectory_meta (trajectory_id TEXT, cascade_id TEXT, trajectory_type INT, source INT);
             CREATE TABLE steps (idx INTEGER PRIMARY KEY, step_type INTEGER NOT NULL, status INTEGER NOT NULL, has_subtrajectory NUMERIC NOT NULL, metadata BLOB, error_details BLOB, permissions BLOB, task_details BLOB, render_info BLOB, step_payload BLOB, step_format INTEGER NOT NULL);
             CREATE TABLE gen_metadata (idx INTEGER PRIMARY KEY, data BLOB, size INTEGER NOT NULL);
             CREATE TABLE executor_metadata (idx INTEGER PRIMARY KEY, data BLOB);",
        )
        .unwrap();
        for r in rows {
            conn.execute(&format!("INSERT INTO trajectory_meta VALUES {r};"), [])
                .unwrap();
        }
        path
    };

    let zero = make("zero.db", &[]);
    let two = make("two.db", &["('a','b',4,1)", "('c','d',4,1)"]);
    let null_col = make("null.db", &["('a',NULL,4,1)"]);
    let ok = make("ok.db", &["('a','b',4,1)"]);

    for path in [&zero, &two, &null_col] {
        match read_session_db(path) {
            Err(DbReaderError::Schema { detail, .. }) => {
                assert!(detail.contains("trajectory_meta"), "detail: {detail}")
            }
            other => panic!("expected Schema error for {path:?}, got {other:?}"),
        }
    }

    let good = read_session_db(&ok).expect("one valid trajectory_meta row must be accepted");
    assert_eq!(good.trajectory_meta.trajectory_id, "a");
    assert_eq!(good.trajectory_meta.cascade_id, "b");
    assert!(good.steps.is_empty());

    let _ = fs::remove_dir_all(&dir);
}
