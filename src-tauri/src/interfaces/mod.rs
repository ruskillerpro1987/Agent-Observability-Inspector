pub mod ipc_commands;
pub mod session_ipc;
pub mod timetravel_ipc;

pub use ipc_commands::{get_system_status, IpcError, SystemStatus};
pub use session_ipc::{
    default_roots, discovery_error_code, list_antigravity_sessions, list_sessions_from_roots,
    load_session_details, load_session_details_from_roots, open_session_db,
    open_session_db_from_path, resolve_roots, ProblemDto, SessionDetailsDto, SessionListDto,
    SessionSummaryDto, SubagentDto,
};
pub use timetravel_ipc::{
    get_timetravel_snapshot, remember_session, snapshot_for, LoadedSessionCache,
    TimeTravelSnapshotDto,
};

#[cfg(test)]
mod timetravel_ipc_tests;
