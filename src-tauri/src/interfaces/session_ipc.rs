use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;
use std::path::{Path, PathBuf};
use tauri::Manager;

use crate::domain::{DecodedStep, TrajectoryMeta};
use crate::engine::db_reader::{read_session_db, read_session_identity};
use crate::engine::discovery::{
    discover_sessions_with, DiscoveryError, DiscoveryOptions, IdentityMode, SubagentState,
};
use crate::engine::extras_decoder::{decode_extras, SessionExtras};
use crate::engine::session_rules::{extract_session_rules, SessionRules};
use crate::engine::step_decoder::decode_steps;
use crate::engine::subagent_links::{
    link_subagents, missing_child_summary, summarize_child_db, ChildError, SubagentLinks,
};
use crate::engine::summaries::{
    read_conversation_summaries, ConversationInfo, SUMMARIES_FILE_NAME,
};
use crate::engine::telemetry::{build_session_telemetry, SessionTelemetry};
use crate::interfaces::ipc_commands::IpcError;
use crate::interfaces::timetravel_ipc::{remember_session, LoadedSessionCache};

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct SubagentDto {
    pub type_name: String,
    pub role: String,
    pub state: String,
    pub state_raw: Option<String>,
    pub spawn_step_index: i64,
    pub workspace_uris: Vec<String>,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct SessionSummaryDto {
    pub cascade_id: String,
    pub trajectory_id: Option<String>,
    pub parent_cascade_id: Option<String>,
    pub parent_missing: bool,
    pub has_database: bool,
    pub db_size_bytes: Option<u64>,
    pub db_modified_unix_ms: Option<i64>,
    pub has_brain_dir: bool,
    pub subagent: Option<SubagentDto>,
    pub child_ids: Vec<String>,
    pub info: Option<ConversationInfo>,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct ProblemDto {
    pub path: String,
    pub code: String,
    pub message: String,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq, Eq)]
pub struct SessionListDto {
    pub sessions: Vec<SessionSummaryDto>,
    pub root_ids: Vec<String>,
    pub problems: Vec<ProblemDto>,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq)]
pub struct SessionDetailsDto {
    pub cascade_id: String,
    pub trajectory: TrajectoryMeta,
    pub parent_cascade_id: Option<String>,
    pub parent_missing: bool,
    pub workspace_uri: Option<String>,
    pub session_rules: Option<SessionRules>,
    pub step_count: u64,
    pub steps: Vec<DecodedStep>,
    pub telemetry: SessionTelemetry,
    pub extras: SessionExtras,
    pub subagents: SubagentLinks,
}

pub fn discovery_error_code(e: &DiscoveryError) -> &'static str {
    match e {
        DiscoveryError::RootNotFound { .. } => "root_not_found",
        DiscoveryError::Io { .. } => "io",
        DiscoveryError::Db { .. } => "db",
        DiscoveryError::DbNameMismatch { .. } => "db_name_mismatch",
        DiscoveryError::InvalidDescriptor { .. } => "invalid_descriptor",
        DiscoveryError::ParentMismatch { .. } => "parent_mismatch",
        DiscoveryError::DuplicateSession { .. } => "duplicate_session",
        DiscoveryError::CycleDetected { .. } => "cycle_detected",
    }
}

pub fn default_roots(home: &Path) -> Vec<PathBuf> {
    vec![home.join(".gemini").join("antigravity")]
}

pub fn resolve_roots(
    roots: Option<Vec<String>>,
    home: Option<PathBuf>,
) -> Result<Vec<PathBuf>, IpcError> {
    match roots {
        Some(list) => {
            let mut out = Vec::with_capacity(list.len());
            for item in list {
                if item.trim().is_empty() {
                    return Err(IpcError::new(
                        "invalid_roots",
                        "root path must not be empty",
                    ));
                }
                out.push(PathBuf::from(item));
            }
            Ok(out)
        }
        None => match home {
            Some(h) => Ok(default_roots(&h)),
            None => Err(IpcError::new(
                "home_unavailable",
                "cannot determine home directory",
            )),
        },
    }
}

pub fn list_sessions_from_roots(roots: &[PathBuf]) -> Result<SessionListDto, IpcError> {
    let graph = discover_sessions_with(
        roots,
        &DiscoveryOptions {
            identity: IdentityMode::Skip,
        },
    )
    .map_err(|e| IpcError::new(discovery_error_code(&e), e.to_string()))?;

    let mut summaries_by_id: BTreeMap<String, ConversationInfo> = BTreeMap::new();
    let mut summary_problems: Vec<ProblemDto> = Vec::new();
    for root in roots {
        let summary_path = root.join(SUMMARIES_FILE_NAME);
        match read_conversation_summaries(&summary_path) {
            Ok(None) => {}
            Ok(Some(summaries)) => {
                for (id, info) in summaries.by_id {
                    summaries_by_id.entry(id).or_insert(info);
                }
                let path_str = summary_path.display().to_string();
                for problem in summaries.row_problems {
                    summary_problems.push(ProblemDto {
                        path: format!("{path_str}#{}", problem.conversation_id),
                        code: "summary_row".to_string(),
                        message: problem.detail,
                    });
                }
            }
            Err(err) => {
                summary_problems.push(ProblemDto {
                    path: summary_path.display().to_string(),
                    code: "summaries".to_string(),
                    message: err.to_string(),
                });
            }
        }
    }

    let mut sessions = Vec::with_capacity(graph.sessions.len());
    for (cascade_id, session) in graph.sessions {
        let child_ids = graph.children.get(&cascade_id).cloned().unwrap_or_default();
        let subagent = session.descriptor.map(|d| {
            let (state, state_raw) = match d.state {
                SubagentState::Alive => ("alive".to_string(), None),
                SubagentState::Killed => ("killed".to_string(), None),
                SubagentState::Unknown(raw) => ("unknown".to_string(), Some(raw)),
            };
            SubagentDto {
                type_name: d.type_name,
                role: d.role,
                state,
                state_raw,
                spawn_step_index: d.spawn_step_index,
                workspace_uris: d.workspace_uris,
            }
        });

        let info = summaries_by_id.remove(&session.cascade_id);

        sessions.push(SessionSummaryDto {
            cascade_id: session.cascade_id,
            trajectory_id: session.trajectory_id,
            parent_cascade_id: session.parent_id,
            parent_missing: session.parent_missing,
            has_database: session.db_path.is_some(),
            db_size_bytes: session.db_size_bytes,
            db_modified_unix_ms: session.db_modified_unix_ms,
            has_brain_dir: session.brain_dir.is_some(),
            subagent,
            child_ids,
            info,
        });
    }

    let mut problems: Vec<ProblemDto> = graph
        .problems
        .into_iter()
        .map(|p| ProblemDto {
            path: p.path,
            code: discovery_error_code(&p.error).to_string(),
            message: p.error.to_string(),
        })
        .collect();
    problems.extend(summary_problems);

    Ok(SessionListDto {
        sessions,
        root_ids: graph.root_ids,
        problems,
    })
}

pub fn load_session_details_from_roots(
    roots: &[PathBuf],
    session_id: &str,
) -> Result<SessionDetailsDto, IpcError> {
    let graph = discover_sessions_with(
        roots,
        &DiscoveryOptions {
            identity: IdentityMode::Skip,
        },
    )
    .map_err(|e| IpcError::new(discovery_error_code(&e), e.to_string()))?;

    let discovered = graph.sessions.get(session_id).ok_or_else(|| {
        IpcError::new(
            "session_not_found",
            format!("session not found: {session_id}"),
        )
    })?;

    let db_path = discovered.db_path.as_deref().ok_or_else(|| {
        IpcError::new(
            "session_without_database",
            format!("session {session_id} has no database (known only from a subagent descriptor)"),
        )
    })?;

    let raw = read_session_db(db_path).map_err(|e| IpcError::new("db", e.to_string()))?;

    if raw.trajectory_meta.cascade_id != session_id {
        return Err(IpcError::new(
            "identity_mismatch",
            format!(
                "database of session {session_id} reports cascade_id {}",
                raw.trajectory_meta.cascade_id
            ),
        ));
    }

    let identity =
        read_session_identity(db_path).map_err(|e| IpcError::new("identity", e.to_string()))?;

    let steps =
        decode_steps(&raw.steps).map_err(|e| IpcError::new("step_decode", e.to_string()))?;
    let telemetry = build_session_telemetry(&raw.gen_metadata, &raw.executor_metadata);
    let extras =
        decode_extras(&raw.steps).map_err(|e| IpcError::new("step_decode", e.to_string()))?;
    let mut subagents = link_subagents(
        &steps,
        &extras.messages,
        identity.parent_cascade_id.as_deref(),
    );
    populate_child_summaries(&mut subagents, |id| {
        graph.sessions.get(id).and_then(|s| s.db_path.clone())
    });

    Ok(SessionDetailsDto {
        cascade_id: session_id.to_string(),
        trajectory: raw.trajectory_meta,
        parent_cascade_id: discovered.parent_id.clone(),
        parent_missing: discovered.parent_missing,
        workspace_uri: identity.workspace_uri,
        session_rules: extract_session_rules(&raw.gen_metadata),
        step_count: steps.len() as u64,
        steps,
        telemetry,
        extras,
        subagents,
    })
}

fn populate_child_summaries(
    subagents: &mut SubagentLinks,
    resolve_db: impl Fn(&str) -> Option<PathBuf>,
) {
    for link in &mut subagents.subagents {
        let summary = match resolve_db(&link.conversation_id) {
            Some(child_db) => summarize_child_db(&child_db),
            None => missing_child_summary(),
        };
        link.child = Some(summary);
    }
}

pub fn open_session_db_from_path(path: &str) -> Result<SessionDetailsDto, IpcError> {
    if path.trim().is_empty() {
        return Err(IpcError::new(
            "invalid_path",
            "database path must not be empty",
        ));
    }

    let p = Path::new(path);
    if !p.exists() {
        return Err(IpcError::new(
            "file_not_found",
            format!("database file not found: {path}"),
        ));
    }

    if !p.is_file() {
        return Err(IpcError::new("not_a_file", format!("not a file: {path}")));
    }

    let raw = read_session_db(p).map_err(|e| IpcError::new("db", e.to_string()))?;
    let identity =
        read_session_identity(p).map_err(|e| IpcError::new("identity", e.to_string()))?;

    let steps =
        decode_steps(&raw.steps).map_err(|e| IpcError::new("step_decode", e.to_string()))?;
    let telemetry = build_session_telemetry(&raw.gen_metadata, &raw.executor_metadata);
    let extras =
        decode_extras(&raw.steps).map_err(|e| IpcError::new("step_decode", e.to_string()))?;
    let mut subagents = link_subagents(
        &steps,
        &extras.messages,
        identity.parent_cascade_id.as_deref(),
    );
    let parent_dir = p.parent();
    populate_child_summaries(&mut subagents, |id| {
        let candidate = parent_dir?.join(format!("{id}.db"));
        candidate.is_file().then_some(candidate)
    });

    Ok(SessionDetailsDto {
        cascade_id: raw.trajectory_meta.cascade_id.clone(),
        trajectory: raw.trajectory_meta,
        parent_cascade_id: identity.parent_cascade_id,
        parent_missing: false,
        workspace_uri: identity.workspace_uri,
        session_rules: extract_session_rules(&raw.gen_metadata),
        step_count: steps.len() as u64,
        steps,
        telemetry,
        extras,
        subagents,
    })
}

/// Сессия саба для экрана «Проверка оркестратора»: шаги и связи с его сабами
/// (`child` у связей не заполняется — базы сабов следующего уровня не открываются).
#[derive(Serialize, Deserialize, Debug, Clone, PartialEq)]
pub struct SubagentSessionDto {
    pub cascade_id: String,
    pub steps: Vec<DecodedStep>,
    pub subagents: SubagentLinks,
}

/// Итог загрузки одной базы саба: `status` — `ok`, `not_found` или `error`.
#[derive(Serialize, Deserialize, Debug, Clone, PartialEq)]
pub struct SubagentLoadDto {
    pub id: String,
    pub status: String,
    pub session: Option<SubagentSessionDto>,
    pub error: Option<ChildError>,
}

/// Где искать базы сабов: корни Antigravity (одно сканирование) или папка открытого файла `.db`.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum SubagentSource {
    Roots(Vec<PathBuf>),
    NearDb(PathBuf),
}

fn is_valid_subagent_id(id: &str) -> bool {
    (1..=100).contains(&id.len())
        && id
            .bytes()
            .all(|b| b.is_ascii_alphanumeric() || b == b'-' || b == b'_')
}

fn subagent_not_found(id: &str) -> SubagentLoadDto {
    SubagentLoadDto {
        id: id.to_string(),
        status: "not_found".to_string(),
        session: None,
        error: None,
    }
}

fn subagent_error(id: &str, code: &str, message: impl Into<String>) -> SubagentLoadDto {
    SubagentLoadDto {
        id: id.to_string(),
        status: "error".to_string(),
        session: None,
        error: Some(ChildError {
            code: code.to_string(),
            message: message.into(),
        }),
    }
}

fn load_single_subagent_db(id: &str, db_path: &Path) -> SubagentLoadDto {
    let raw = match read_session_db(db_path) {
        Ok(raw) => raw,
        Err(e) => return subagent_error(id, "db", e.to_string()),
    };

    if raw.trajectory_meta.cascade_id != id {
        return subagent_error(
            id,
            "identity_mismatch",
            format!(
                "database of session {id} reports cascade_id {}",
                raw.trajectory_meta.cascade_id
            ),
        );
    }

    let identity = match read_session_identity(db_path) {
        Ok(identity) => identity,
        Err(e) => return subagent_error(id, "identity", e.to_string()),
    };

    let steps = match decode_steps(&raw.steps) {
        Ok(steps) => steps,
        Err(e) => return subagent_error(id, "step_decode", e.to_string()),
    };

    let extras = match decode_extras(&raw.steps) {
        Ok(extras) => extras,
        Err(e) => return subagent_error(id, "step_decode", e.to_string()),
    };

    let subagents = link_subagents(
        &steps,
        &extras.messages,
        identity.parent_cascade_id.as_deref(),
    );

    SubagentLoadDto {
        id: id.to_string(),
        status: "ok".to_string(),
        session: Some(SubagentSessionDto {
            cascade_id: id.to_string(),
            steps,
            subagents,
        }),
        error: None,
    }
}

/// Загружает базы сабов по списку id — по одному ответу на каждый id в том же порядке.
/// Кэш открытой сессии (`LoadedSessionCache`) не трогает.
pub fn load_subagent_sessions_from(
    ids: &[String],
    source: &SubagentSource,
) -> Result<Vec<SubagentLoadDto>, IpcError> {
    if ids.is_empty() {
        return Ok(Vec::new());
    }

    match source {
        SubagentSource::Roots(roots) => {
            let graph = discover_sessions_with(
                roots,
                &DiscoveryOptions {
                    identity: IdentityMode::Skip,
                },
            )
            .map_err(|e| IpcError::new(discovery_error_code(&e), e.to_string()))?;

            Ok(ids
                .iter()
                .map(|id| {
                    if !is_valid_subagent_id(id) {
                        return subagent_error(
                            id,
                            "invalid_id",
                            format!("invalid session id: {id}"),
                        );
                    }
                    match graph.sessions.get(id).and_then(|s| s.db_path.as_deref()) {
                        Some(db_path) => load_single_subagent_db(id, db_path),
                        None => subagent_not_found(id),
                    }
                })
                .collect())
        }
        SubagentSource::NearDb(path) => {
            let parent_dir = path.parent();
            Ok(ids
                .iter()
                .map(|id| {
                    if !is_valid_subagent_id(id) {
                        return subagent_error(
                            id,
                            "invalid_id",
                            format!("invalid session id: {id}"),
                        );
                    }
                    let Some(dir) = parent_dir else {
                        return subagent_not_found(id);
                    };
                    let candidate = dir.join(format!("{id}.db"));
                    if !candidate.is_file() {
                        return subagent_not_found(id);
                    }
                    load_single_subagent_db(id, &candidate)
                })
                .collect())
        }
    }
}

#[tauri::command]
pub async fn list_antigravity_sessions(
    app: tauri::AppHandle,
    roots: Option<Vec<String>>,
) -> Result<SessionListDto, IpcError> {
    let home = app.path().home_dir().ok();
    let resolved = resolve_roots(roots, home)?;
    tauri::async_runtime::spawn_blocking(move || list_sessions_from_roots(&resolved))
        .await
        .map_err(|e| IpcError::new("internal", e.to_string()))?
}

#[tauri::command]
pub async fn load_session_details(
    app: tauri::AppHandle,
    cache: tauri::State<'_, LoadedSessionCache>,
    session_id: String,
    roots: Option<Vec<String>>,
) -> Result<SessionDetailsDto, IpcError> {
    let home = app.path().home_dir().ok();
    let resolved = resolve_roots(roots, home)?;
    let dto = tauri::async_runtime::spawn_blocking(move || {
        load_session_details_from_roots(&resolved, &session_id)
    })
    .await
    .map_err(|e| IpcError::new("internal", e.to_string()))??;
    remember_session(&cache, &dto.cascade_id, &dto.steps)?;
    Ok(dto)
}

#[tauri::command]
pub async fn open_session_db(
    cache: tauri::State<'_, LoadedSessionCache>,
    path: String,
) -> Result<SessionDetailsDto, IpcError> {
    let dto = tauri::async_runtime::spawn_blocking(move || open_session_db_from_path(&path))
        .await
        .map_err(|e| IpcError::new("internal", e.to_string()))??;
    remember_session(&cache, &dto.cascade_id, &dto.steps)?;
    Ok(dto)
}

#[tauri::command]
pub async fn load_subagent_sessions(
    app: tauri::AppHandle,
    ids: Vec<String>,
    roots: Option<Vec<String>>,
    near_db: Option<String>,
) -> Result<Vec<SubagentLoadDto>, IpcError> {
    let source = match near_db {
        Some(path) if !path.trim().is_empty() => SubagentSource::NearDb(PathBuf::from(path)),
        _ => {
            let home = app.path().home_dir().ok();
            SubagentSource::Roots(resolve_roots(roots, home)?)
        }
    };
    tauri::async_runtime::spawn_blocking(move || load_subagent_sessions_from(&ids, &source))
        .await
        .map_err(|e| IpcError::new("internal", e.to_string()))?
}
