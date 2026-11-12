use std::sync::{Arc, Mutex, MutexGuard};

use serde::{Deserialize, Serialize};

use crate::analysis::timetravel::{build_snapshot, SessionSnapshot, TimeTravelError};
use crate::domain::DecodedStep;
use crate::interfaces::ipc_commands::IpcError;

pub(super) struct CachedSession {
    pub(super) cascade_id: String,
    pub(super) steps: Arc<Vec<DecodedStep>>,
}

#[derive(Default)]
pub struct LoadedSessionCache {
    pub(super) inner: Mutex<Option<CachedSession>>,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq)]
pub struct TimeTravelSnapshotDto {
    pub cascade_id: String,
    pub step_count: u64,
    pub first_idx: i64,
    pub last_idx: i64,
    pub snapshot: SessionSnapshot,
}

fn lock_cache(
    cache: &LoadedSessionCache,
) -> Result<MutexGuard<'_, Option<CachedSession>>, IpcError> {
    cache
        .inner
        .lock()
        .map_err(|e| IpcError::new("internal", format!("session cache lock poisoned: {e}")))
}

fn cached_steps(
    cache: &LoadedSessionCache,
    cascade_id: &str,
) -> Result<Arc<Vec<DecodedStep>>, IpcError> {
    let guard = lock_cache(cache)?;
    let Some(cached) = guard.as_ref() else {
        return Err(IpcError::new(
            "session_not_loaded",
            format!("no session is currently loaded in cache (requested '{cascade_id}')"),
        ));
    };
    if cached.cascade_id != cascade_id {
        return Err(IpcError::new(
            "session_not_loaded",
            format!(
                "cached session is '{}', requested '{}'",
                cached.cascade_id, cascade_id
            ),
        ));
    }
    Ok(Arc::clone(&cached.steps))
}

fn map_timetravel_error(err: TimeTravelError) -> IpcError {
    let code = match err {
        TimeTravelError::EmptySession => "empty_session",
        TimeTravelError::OutOfRange { .. } => "out_of_range",
        TimeTravelError::InvalidSession { .. } => "invalid_session",
    };
    IpcError::new(code, err.to_string())
}

fn build_snapshot_dto(
    cascade_id: &str,
    steps: &[DecodedStep],
    step_idx: i64,
) -> Result<TimeTravelSnapshotDto, IpcError> {
    let snapshot = build_snapshot(steps, step_idx).map_err(map_timetravel_error)?;
    let (Some(first), Some(last)) = (steps.first(), steps.last()) else {
        return Err(IpcError::new(
            "empty_session",
            TimeTravelError::EmptySession.to_string(),
        ));
    };
    Ok(TimeTravelSnapshotDto {
        cascade_id: cascade_id.to_string(),
        step_count: steps.len() as u64,
        first_idx: first.idx,
        last_idx: last.idx,
        snapshot,
    })
}

/// Replaces the single cached session with the newly loaded steps.
pub fn remember_session(
    cache: &LoadedSessionCache,
    cascade_id: &str,
    steps: &[DecodedStep],
) -> Result<(), IpcError> {
    let mut guard = lock_cache(cache)?;
    *guard = Some(CachedSession {
        cascade_id: cascade_id.to_string(),
        steps: Arc::new(steps.to_vec()),
    });
    Ok(())
}

/// Builds a time-travel snapshot DTO for `cascade_id` at `step_idx` from the cached session.
pub fn snapshot_for(
    cache: &LoadedSessionCache,
    cascade_id: &str,
    step_idx: i64,
) -> Result<TimeTravelSnapshotDto, IpcError> {
    let steps = cached_steps(cache, cascade_id)?;
    build_snapshot_dto(cascade_id, &steps, step_idx)
}

/// Tauri command returning a time-travel snapshot DTO computed on a blocking thread.
#[tauri::command]
pub async fn get_timetravel_snapshot(
    cache: tauri::State<'_, LoadedSessionCache>,
    cascade_id: String,
    step_idx: i64,
) -> Result<TimeTravelSnapshotDto, IpcError> {
    let steps = cached_steps(&cache, &cascade_id)?;
    tauri::async_runtime::spawn_blocking(move || build_snapshot_dto(&cascade_id, &steps, step_idx))
        .await
        .map_err(|e| IpcError::new("internal", e.to_string()))?
}
