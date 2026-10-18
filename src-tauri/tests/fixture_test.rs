use rusqlite::{Connection, OpenFlags};
use std::fs::File;
use std::io::Read;
use std::path::PathBuf;

fn resolve_path(rel_path: &str) -> PathBuf {
    let p = PathBuf::from(rel_path);
    if p.exists() {
        return p;
    }
    let from_manifest = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("..")
        .join(rel_path);
    if from_manifest.exists() {
        return from_manifest;
    }
    panic!("Target path not found: {} (tried {:?} and {:?})", rel_path, p, from_manifest);
}

#[test]
fn test_real_session_sample_fixture_validity() {
    let db_path = resolve_path("tests/fixtures/real_session_sample.db");
    assert!(db_path.exists(), "real_session_sample.db must exist on disk");

    // 1. Verify SQLite 3 header (first 16 bytes: "SQLite format 3\0")
    let mut file = File::open(&db_path).expect("Failed to open fixture file for binary header inspection");
    let mut header = [0u8; 16];
    file.read_exact(&mut header).expect("Failed to read first 16 bytes");
    assert_eq!(&header, b"SQLite format 3\0", "Database must have valid SQLite 3 magic header");

    // 2. Open in strict read-only mode (Zero-Lock invariant)
    let conn = Connection::open_with_flags(&db_path, OpenFlags::SQLITE_OPEN_READ_ONLY)
        .expect("Failed to open SQLite database in read-only mode");

    // 3. Verify 'steps' table exists and has non-zero records
    let steps_count: i64 = conn
        .query_row("SELECT count(*) FROM steps", [], |row| row.get(0))
        .expect("Failed to query count from steps table");

    assert!(steps_count > 0, "steps table must have non-zero records, got {}", steps_count);

    // 4. Verify 'trajectory_meta' table exists as expected in Antigravity spec
    let meta_count: i64 = conn
        .query_row("SELECT count(*) FROM trajectory_meta", [], |row| row.get(0))
        .expect("Failed to query count from trajectory_meta table");

    assert!(meta_count > 0, "trajectory_meta table must have records, got {}", meta_count);
}

#[test]
fn test_antigravity_reference_session_fixture_validity() {
    let db_path = resolve_path("tests/fixtures/antigravity/7363ff4a-5f34-40b5-85c8-0b899c254816.db");
    assert!(db_path.exists(), "7363ff4a-5f34-40b5-85c8-0b899c254816.db must exist on disk");

    let mut file = File::open(&db_path).expect("Failed to open fixture file for binary header inspection");
    let mut header = [0u8; 16];
    file.read_exact(&mut header).expect("Failed to read first 16 bytes");
    assert_eq!(&header, b"SQLite format 3\0", "Database must have valid SQLite 3 magic header");

    let conn = Connection::open_with_flags(&db_path, OpenFlags::SQLITE_OPEN_READ_ONLY)
        .expect("Failed to open SQLite database in read-only mode");

    let steps_count: i64 = conn
        .query_row("SELECT count(*) FROM steps", [], |row| row.get(0))
        .expect("Failed to query count from steps table");

    assert!(steps_count > 0, "steps table must have non-zero records in reference db, got {}", steps_count);
}
