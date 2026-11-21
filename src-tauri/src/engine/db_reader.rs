use rusqlite::{Connection, OpenFlags};
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};
use std::time::Duration;

use crate::domain::{RawExecutorMetadataRow, RawGenMetadataRow, RawStepRow, TrajectoryMeta};

static SNAPSHOT_COUNTER: AtomicU64 = AtomicU64::new(0);

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct RawSessionData {
    pub trajectory_meta: TrajectoryMeta,
    pub steps: Vec<RawStepRow>,
    pub gen_metadata: Vec<RawGenMetadataRow>,
    pub executor_metadata: Vec<RawExecutorMetadataRow>,
}

#[derive(Debug, Clone)]
pub struct ReadOptions {
    pub max_attempts: u32,
    pub base_delay_ms: u64,
    pub snapshot_root: Option<PathBuf>,
}

impl Default for ReadOptions {
    fn default() -> Self {
        Self {
            max_attempts: 5,
            base_delay_ms: 50,
            snapshot_root: None,
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum DbReaderError {
    NotFound { path: String },
    NotSqlite { path: String, detail: String },
    Sqlite { path: String, detail: String },
    Io { path: String, detail: String },
    Schema { path: String, detail: String },
    LockTimeout { path: String, attempts: u32 },
}

impl std::fmt::Display for DbReaderError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            DbReaderError::NotFound { path } => write!(f, "database file not found: {path}"),
            DbReaderError::NotSqlite { path, detail } => {
                write!(f, "not a SQLite database: {path}: {detail}")
            }
            DbReaderError::Sqlite { path, detail } => {
                write!(f, "SQLite error while reading {path}: {detail}")
            }
            DbReaderError::Io { path, detail } => {
                write!(f, "I/O error while reading {path}: {detail}")
            }
            DbReaderError::Schema { path, detail } => {
                write!(f, "unexpected database schema in {path}: {detail}")
            }
            DbReaderError::LockTimeout { path, attempts } => {
                write!(f, "database {path} stayed locked after {attempts} attempts")
            }
        }
    }
}

impl std::error::Error for DbReaderError {}

pub fn retry_with_backoff<T, E>(
    max_attempts: u32,
    base_delay_ms: u64,
    mut op: impl FnMut() -> Result<T, E>,
    is_transient: impl Fn(&E) -> bool,
    mut sleep: impl FnMut(Duration),
) -> Result<T, E> {
    let mut last_err = None;
    for attempt in 1..=max_attempts {
        match op() {
            Ok(val) => return Ok(val),
            Err(err) => {
                if is_transient(&err) {
                    if attempt < max_attempts {
                        let delay_factor = 1u64 << (attempt - 1);
                        let delay_ms = base_delay_ms.saturating_mul(delay_factor);
                        sleep(Duration::from_millis(delay_ms));
                    }
                    last_err = Some(err);
                } else {
                    return Err(err);
                }
            }
        }
    }

    match last_err {
        Some(err) => Err(err),
        None => panic!("max_attempts must be greater than 0"),
    }
}

#[derive(Debug)]
pub(crate) enum InternalAttemptError {
    Transient(#[allow(dead_code)] String),
    Permanent(DbReaderError),
}

impl InternalAttemptError {
    fn is_transient(&self) -> bool {
        matches!(self, InternalAttemptError::Transient(_))
    }
}

pub(crate) struct SnapshotDir {
    dir: PathBuf,
    pub(crate) db_path: PathBuf,
}

impl Drop for SnapshotDir {
    fn drop(&mut self) {
        let _ = std::fs::remove_dir_all(&self.dir);
    }
}

fn map_sqlite_err(path: &Path, err: rusqlite::Error) -> InternalAttemptError {
    let path_str = path.display().to_string();
    match &err {
        rusqlite::Error::SqliteFailure(ffi, msg) => {
            if ffi.code == rusqlite::ErrorCode::DatabaseBusy
                || ffi.code == rusqlite::ErrorCode::DatabaseLocked
            {
                return InternalAttemptError::Transient(format!("sqlite busy/locked: {err}"));
            }
            if ffi.code == rusqlite::ErrorCode::NotADatabase {
                let detail = msg.clone().unwrap_or_else(|| err.to_string());
                return InternalAttemptError::Permanent(DbReaderError::NotSqlite {
                    path: path_str,
                    detail,
                });
            }
            let detail = msg.clone().unwrap_or_else(|| err.to_string());
            if detail.contains("no such table")
                || detail.contains("no such column")
                || detail.contains("has no column")
            {
                return InternalAttemptError::Permanent(DbReaderError::Schema {
                    path: path_str,
                    detail,
                });
            }
            InternalAttemptError::Permanent(DbReaderError::Sqlite {
                path: path_str,
                detail,
            })
        }
        rusqlite::Error::FromSqlConversionFailure(_, _, _)
        | rusqlite::Error::QueryReturnedNoRows => {
            InternalAttemptError::Permanent(DbReaderError::Schema {
                path: path_str,
                detail: err.to_string(),
            })
        }
        _ => {
            let detail = err.to_string();
            if detail.contains("no such table")
                || detail.contains("no such column")
                || detail.contains("has no column")
            {
                InternalAttemptError::Permanent(DbReaderError::Schema {
                    path: path_str,
                    detail,
                })
            } else {
                InternalAttemptError::Permanent(DbReaderError::Sqlite {
                    path: path_str,
                    detail,
                })
            }
        }
    }
}

fn map_io_err(path: &Path, err: std::io::Error) -> InternalAttemptError {
    let path_str = path.display().to_string();
    let raw_os = err.raw_os_error();
    let is_transient = match err.kind() {
        std::io::ErrorKind::PermissionDenied
        | std::io::ErrorKind::WouldBlock
        | std::io::ErrorKind::Interrupted => true,
        _ => raw_os == Some(32) || raw_os == Some(33),
    };
    if is_transient {
        InternalAttemptError::Transient(format!("I/O transient error: {err}"))
    } else {
        InternalAttemptError::Permanent(DbReaderError::Io {
            path: path_str,
            detail: err.to_string(),
        })
    }
}

pub(crate) fn create_snapshot(
    path: &Path,
    root: Option<&Path>,
) -> Result<SnapshotDir, InternalAttemptError> {
    let target_root = root.map(PathBuf::from).unwrap_or_else(std::env::temp_dir);
    let id = SNAPSHOT_COUNTER.fetch_add(1, Ordering::SeqCst);
    let pid = std::process::id();
    let now = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .unwrap_or_default()
        .as_nanos();
    let dir = target_root.join(format!("ag-snapshot-{pid}-{now}-{id}"));
    std::fs::create_dir_all(&dir).map_err(|e| map_io_err(path, e))?;

    let file_name = path.file_name().ok_or_else(|| {
        InternalAttemptError::Permanent(DbReaderError::Io {
            path: path.display().to_string(),
            detail: "invalid database file name".to_string(),
        })
    })?;

    let db_dst = dir.join(file_name);
    std::fs::copy(path, &db_dst).map_err(|e| map_io_err(path, e))?;

    let mut wal_src_os = path.as_os_str().to_os_string();
    wal_src_os.push("-wal");
    let wal_src = PathBuf::from(wal_src_os);

    if wal_src.exists() && wal_src.is_file() {
        let mut wal_dst_os = db_dst.as_os_str().to_os_string();
        wal_dst_os.push("-wal");
        let wal_dst = PathBuf::from(wal_dst_os);
        std::fs::copy(&wal_src, &wal_dst).map_err(|e| map_io_err(path, e))?;
    }

    Ok(SnapshotDir {
        dir,
        db_path: db_dst,
    })
}

fn read_session_from_snapshot(
    original_path: &Path,
    snapshot: &SnapshotDir,
) -> Result<RawSessionData, InternalAttemptError> {
    let conn = Connection::open_with_flags(
        &snapshot.db_path,
        OpenFlags::SQLITE_OPEN_READ_ONLY | OpenFlags::SQLITE_OPEN_NO_MUTEX,
    )
    .map_err(|e| map_sqlite_err(original_path, e))?;

    // 1. trajectory_meta
    let mut stmt = conn
        .prepare("SELECT trajectory_id, cascade_id, trajectory_type, source FROM trajectory_meta")
        .map_err(|e| map_sqlite_err(original_path, e))?;

    let mut rows = stmt
        .query([])
        .map_err(|e| map_sqlite_err(original_path, e))?;

    let mut count = 0;
    let mut meta = None;

    while let Some(row) = rows.next().map_err(|e| map_sqlite_err(original_path, e))? {
        count += 1;
        if count == 1 {
            let tid: Option<String> = row.get(0).map_err(|e| map_sqlite_err(original_path, e))?;
            let cid: Option<String> = row.get(1).map_err(|e| map_sqlite_err(original_path, e))?;
            let ttype: Option<i64> = row.get(2).map_err(|e| map_sqlite_err(original_path, e))?;
            let src: Option<i64> = row.get(3).map_err(|e| map_sqlite_err(original_path, e))?;

            match (tid, cid, ttype, src) {
                (Some(trajectory_id), Some(cascade_id), Some(trajectory_type), Some(source)) => {
                    meta = Some(TrajectoryMeta {
                        trajectory_id,
                        cascade_id,
                        trajectory_type,
                        source,
                    });
                }
                _ => {
                    return Err(InternalAttemptError::Permanent(DbReaderError::Schema {
                        path: original_path.display().to_string(),
                        detail: "trajectory_meta contains NULL column".to_string(),
                    }));
                }
            }
        }
    }

    if count != 1 {
        return Err(InternalAttemptError::Permanent(DbReaderError::Schema {
            path: original_path.display().to_string(),
            detail: format!("expected exactly 1 trajectory_meta row, found {count}"),
        }));
    }

    let trajectory_meta = meta.expect("meta is set when count == 1");

    // 2. steps
    let mut stmt = conn
        .prepare(
            "SELECT idx, step_type, status, has_subtrajectory, metadata, error_details, permissions, task_details, render_info, step_payload, step_format FROM steps ORDER BY idx ASC",
        )
        .map_err(|e| map_sqlite_err(original_path, e))?;

    let mut rows = stmt
        .query([])
        .map_err(|e| map_sqlite_err(original_path, e))?;

    let mut steps = Vec::new();

    while let Some(row) = rows.next().map_err(|e| map_sqlite_err(original_path, e))? {
        let idx: i64 = row.get(0).map_err(|e| map_sqlite_err(original_path, e))?;
        let step_type: i64 = row.get(1).map_err(|e| map_sqlite_err(original_path, e))?;
        let status: i64 = row.get(2).map_err(|e| map_sqlite_err(original_path, e))?;
        let has_sub_val: rusqlite::types::Value =
            row.get(3).map_err(|e| map_sqlite_err(original_path, e))?;
        let has_subtrajectory = match has_sub_val {
            rusqlite::types::Value::Integer(v) => v != 0,
            rusqlite::types::Value::Real(v) => v != 0.0,
            rusqlite::types::Value::Text(s) => s != "0" && !s.eq_ignore_ascii_case("false"),
            _ => false,
        };
        let metadata: Option<Vec<u8>> = row.get(4).map_err(|e| map_sqlite_err(original_path, e))?;
        let error_details: Option<Vec<u8>> =
            row.get(5).map_err(|e| map_sqlite_err(original_path, e))?;
        let permissions: Option<Vec<u8>> =
            row.get(6).map_err(|e| map_sqlite_err(original_path, e))?;
        let task_details: Option<Vec<u8>> =
            row.get(7).map_err(|e| map_sqlite_err(original_path, e))?;
        let render_info: Option<Vec<u8>> =
            row.get(8).map_err(|e| map_sqlite_err(original_path, e))?;
        let step_payload: Option<Vec<u8>> =
            row.get(9).map_err(|e| map_sqlite_err(original_path, e))?;
        let step_format: i64 = row.get(10).map_err(|e| map_sqlite_err(original_path, e))?;

        steps.push(RawStepRow {
            idx,
            step_type,
            status,
            has_subtrajectory,
            metadata,
            error_details,
            permissions,
            task_details,
            render_info,
            step_payload,
            step_format,
        });
    }

    // 3. gen_metadata
    let mut stmt = conn
        .prepare("SELECT idx, data, size FROM gen_metadata ORDER BY idx ASC")
        .map_err(|e| map_sqlite_err(original_path, e))?;

    let mut rows = stmt
        .query([])
        .map_err(|e| map_sqlite_err(original_path, e))?;

    let mut gen_metadata = Vec::new();

    while let Some(row) = rows.next().map_err(|e| map_sqlite_err(original_path, e))? {
        let idx: i64 = row.get(0).map_err(|e| map_sqlite_err(original_path, e))?;
        let data: Option<Vec<u8>> = row.get(1).map_err(|e| map_sqlite_err(original_path, e))?;
        let size: i64 = row.get(2).map_err(|e| map_sqlite_err(original_path, e))?;
        gen_metadata.push(RawGenMetadataRow { idx, data, size });
    }

    // 4. executor_metadata
    let mut stmt = conn
        .prepare("SELECT idx, data FROM executor_metadata ORDER BY idx ASC")
        .map_err(|e| map_sqlite_err(original_path, e))?;

    let mut rows = stmt
        .query([])
        .map_err(|e| map_sqlite_err(original_path, e))?;

    let mut executor_metadata = Vec::new();

    while let Some(row) = rows.next().map_err(|e| map_sqlite_err(original_path, e))? {
        let idx: i64 = row.get(0).map_err(|e| map_sqlite_err(original_path, e))?;
        let data: Option<Vec<u8>> = row.get(1).map_err(|e| map_sqlite_err(original_path, e))?;
        executor_metadata.push(RawExecutorMetadataRow { idx, data });
    }

    Ok(RawSessionData {
        trajectory_meta,
        steps,
        gen_metadata,
        executor_metadata,
    })
}

pub fn read_session_db(path: &Path) -> Result<RawSessionData, DbReaderError> {
    read_session_db_with(path, &ReadOptions::default())
}

pub fn read_session_db_with(
    path: &Path,
    opts: &ReadOptions,
) -> Result<RawSessionData, DbReaderError> {
    if !path.exists() {
        return Err(DbReaderError::NotFound {
            path: path.display().to_string(),
        });
    }

    let op = || {
        let snapshot = create_snapshot(path, opts.snapshot_root.as_deref())?;
        read_session_from_snapshot(path, &snapshot)
    };

    let is_transient_err = |err: &InternalAttemptError| err.is_transient();
    let sleep_fn = |dur: Duration| std::thread::sleep(dur);

    finish_attempts(
        path,
        opts.max_attempts,
        retry_with_backoff(
            opts.max_attempts,
            opts.base_delay_ms,
            op,
            is_transient_err,
            sleep_fn,
        ),
    )
}

fn finish_attempts<T>(
    path: &Path,
    attempts: u32,
    res: Result<T, InternalAttemptError>,
) -> Result<T, DbReaderError> {
    match res {
        Ok(value) => Ok(value),
        Err(InternalAttemptError::Transient(_)) => Err(DbReaderError::LockTimeout {
            path: path.display().to_string(),
            attempts,
        }),
        Err(InternalAttemptError::Permanent(err)) => Err(err),
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct SessionIdentity {
    pub trajectory_meta: TrajectoryMeta,
    pub parent_cascade_id: Option<String>,
    pub workspace_uri: Option<String>,
}

fn read_identity_from_snapshot(
    original_path: &Path,
    snapshot: &SnapshotDir,
) -> Result<SessionIdentity, InternalAttemptError> {
    let conn = Connection::open_with_flags(
        &snapshot.db_path,
        OpenFlags::SQLITE_OPEN_READ_ONLY | OpenFlags::SQLITE_OPEN_NO_MUTEX,
    )
    .map_err(|e| map_sqlite_err(original_path, e))?;

    // 1. trajectory_meta
    let mut stmt = conn
        .prepare("SELECT trajectory_id, cascade_id, trajectory_type, source FROM trajectory_meta")
        .map_err(|e| map_sqlite_err(original_path, e))?;

    let mut rows = stmt
        .query([])
        .map_err(|e| map_sqlite_err(original_path, e))?;

    let mut count = 0;
    let mut meta = None;

    while let Some(row) = rows.next().map_err(|e| map_sqlite_err(original_path, e))? {
        count += 1;
        if count == 1 {
            let tid: Option<String> = row.get(0).map_err(|e| map_sqlite_err(original_path, e))?;
            let cid: Option<String> = row.get(1).map_err(|e| map_sqlite_err(original_path, e))?;
            let ttype: Option<i64> = row.get(2).map_err(|e| map_sqlite_err(original_path, e))?;
            let src: Option<i64> = row.get(3).map_err(|e| map_sqlite_err(original_path, e))?;

            match (tid, cid, ttype, src) {
                (Some(trajectory_id), Some(cascade_id), Some(trajectory_type), Some(source)) => {
                    meta = Some(TrajectoryMeta {
                        trajectory_id,
                        cascade_id,
                        trajectory_type,
                        source,
                    });
                }
                _ => {
                    return Err(InternalAttemptError::Permanent(DbReaderError::Schema {
                        path: original_path.display().to_string(),
                        detail: "trajectory_meta contains NULL column".to_string(),
                    }));
                }
            }
        }
    }

    if count != 1 {
        return Err(InternalAttemptError::Permanent(DbReaderError::Schema {
            path: original_path.display().to_string(),
            detail: format!("expected exactly 1 trajectory_meta row, found {count}"),
        }));
    }

    let trajectory_meta = meta.expect("meta is set when count == 1");

    // 2. trajectory_metadata_blob
    let mut stmt = conn
        .prepare("SELECT data FROM trajectory_metadata_blob WHERE id = 'main'")
        .map_err(|e| map_sqlite_err(original_path, e))?;

    let mut rows = stmt
        .query([])
        .map_err(|e| map_sqlite_err(original_path, e))?;

    let mut blob_count = 0;
    let mut blob_data: Option<Vec<u8>> = None;

    while let Some(row) = rows.next().map_err(|e| map_sqlite_err(original_path, e))? {
        blob_count += 1;
        if blob_count == 1 {
            blob_data = row.get(0).map_err(|e| map_sqlite_err(original_path, e))?;
        }
    }

    if blob_count != 1 {
        return Err(InternalAttemptError::Permanent(DbReaderError::Schema {
            path: original_path.display().to_string(),
            detail: format!(
                "expected exactly 1 trajectory_metadata_blob row with id='main', found {blob_count}"
            ),
        }));
    }

    let raw_blob = blob_data.ok_or_else(|| {
        InternalAttemptError::Permanent(DbReaderError::Schema {
            path: original_path.display().to_string(),
            detail: "trajectory_metadata_blob 'main' contains NULL data".to_string(),
        })
    })?;

    let wire_msg = crate::engine::proto_wire::WireMessage::parse(&raw_blob).map_err(|e| {
        InternalAttemptError::Permanent(DbReaderError::Schema {
            path: original_path.display().to_string(),
            detail: format!("failed to parse trajectory_metadata_blob: {e}"),
        })
    })?;

    let mut parent_cascade_id: Option<String> = None;
    for field in wire_msg.fields_with_number(5) {
        if parent_cascade_id.is_some() {
            return Err(InternalAttemptError::Permanent(DbReaderError::Schema {
                path: original_path.display().to_string(),
                detail: "duplicate field 5 in trajectory_metadata_blob".to_string(),
            }));
        }
        let s = field.as_str().map_err(|e| {
            InternalAttemptError::Permanent(DbReaderError::Schema {
                path: original_path.display().to_string(),
                detail: format!("field 5 in trajectory_metadata_blob is not a valid string: {e}"),
            })
        })?;
        if s.is_empty() {
            return Err(InternalAttemptError::Permanent(DbReaderError::Schema {
                path: original_path.display().to_string(),
                detail: "field 5 in trajectory_metadata_blob is empty".to_string(),
            }));
        }
        parent_cascade_id = Some(s.to_string());
    }

    let field7: Vec<_> = wire_msg.fields_with_number(7).collect();
    let workspace_uri = if field7.len() == 1 {
        field7[0]
            .as_str()
            .ok()
            .filter(|s| !s.is_empty())
            .map(str::to_string)
    } else {
        None
    };

    Ok(SessionIdentity {
        trajectory_meta,
        parent_cascade_id,
        workspace_uri,
    })
}

pub fn read_session_identity(path: &Path) -> Result<SessionIdentity, DbReaderError> {
    read_session_identity_with(path, &ReadOptions::default())
}

pub fn read_session_identity_with(
    path: &Path,
    opts: &ReadOptions,
) -> Result<SessionIdentity, DbReaderError> {
    if !path.exists() {
        return Err(DbReaderError::NotFound {
            path: path.display().to_string(),
        });
    }

    let op = || {
        let snapshot = create_snapshot(path, opts.snapshot_root.as_deref())?;
        read_identity_from_snapshot(path, &snapshot)
    };

    let is_transient_err = |err: &InternalAttemptError| err.is_transient();
    let sleep_fn = |dur: Duration| std::thread::sleep(dur);

    finish_attempts(
        path,
        opts.max_attempts,
        retry_with_backoff(
            opts.max_attempts,
            opts.base_delay_ms,
            op,
            is_transient_err,
            sleep_fn,
        ),
    )
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::io::{Error, ErrorKind};

    fn p() -> &'static Path {
        Path::new("x.db")
    }

    fn is_transient(e: &InternalAttemptError) -> bool {
        matches!(e, InternalAttemptError::Transient(_))
    }

    #[test]
    fn db_reader_unit_io_errors_classified_transient_or_permanent() {
        for kind in [
            ErrorKind::PermissionDenied,
            ErrorKind::WouldBlock,
            ErrorKind::Interrupted,
        ] {
            assert!(
                is_transient(&map_io_err(p(), Error::from(kind))),
                "{kind:?} must be transient"
            );
        }
        for code in [32, 33] {
            assert!(
                is_transient(&map_io_err(p(), Error::from_raw_os_error(code))),
                "os error {code} must be transient"
            );
        }
        match map_io_err(p(), Error::from(ErrorKind::NotFound)) {
            InternalAttemptError::Permanent(DbReaderError::Io { path, .. }) => {
                assert_eq!(path, "x.db")
            }
            other => panic!("NotFound must be a permanent Io error, got {other:?}"),
        }
    }

    #[test]
    fn db_reader_unit_sqlite_errors_classified() {
        let mk = |code: i32| rusqlite::Error::SqliteFailure(rusqlite::ffi::Error::new(code), None);
        assert!(is_transient(&map_sqlite_err(
            p(),
            mk(rusqlite::ffi::SQLITE_BUSY)
        )));
        assert!(is_transient(&map_sqlite_err(
            p(),
            mk(rusqlite::ffi::SQLITE_LOCKED)
        )));
        assert!(matches!(
            map_sqlite_err(p(), mk(rusqlite::ffi::SQLITE_NOTADB)),
            InternalAttemptError::Permanent(DbReaderError::NotSqlite { .. })
        ));
        assert!(matches!(
            map_sqlite_err(p(), mk(rusqlite::ffi::SQLITE_CORRUPT)),
            InternalAttemptError::Permanent(DbReaderError::Sqlite { .. })
        ));
    }

    #[test]
    fn db_reader_unit_exhausted_transient_becomes_lock_timeout() {
        let transient: Result<(), InternalAttemptError> =
            Err(InternalAttemptError::Transient("busy".into()));
        assert_eq!(
            finish_attempts(p(), 5, transient),
            Err(DbReaderError::LockTimeout {
                path: "x.db".to_string(),
                attempts: 5
            })
        );
        let permanent: Result<(), InternalAttemptError> =
            Err(InternalAttemptError::Permanent(DbReaderError::NotFound {
                path: "y.db".to_string(),
            }));
        assert_eq!(
            finish_attempts(p(), 5, permanent),
            Err(DbReaderError::NotFound {
                path: "y.db".to_string()
            })
        );
        assert_eq!(finish_attempts(p(), 5, Ok(3)), Ok(3));
    }
}
