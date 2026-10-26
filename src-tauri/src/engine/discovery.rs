use std::collections::{BTreeMap, BTreeSet};
use std::fmt;
use std::path::{Path, PathBuf};

use crate::engine::db_reader::{read_session_identity, DbReaderError};

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum SubagentState {
    Alive,
    Killed,
    Unknown(String),
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct SubagentDescriptor {
    pub type_name: String,
    pub role: String,
    pub state: SubagentState,
    pub spawn_step_index: i64,
    pub workspace_uris: Vec<String>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct DiscoveredSession {
    pub cascade_id: String,
    pub trajectory_id: Option<String>,
    pub db_path: Option<PathBuf>,
    pub db_size_bytes: Option<u64>,
    pub db_modified_unix_ms: Option<i64>,
    pub brain_dir: Option<PathBuf>,
    pub parent_id: Option<String>,
    pub parent_missing: bool,
    pub descriptor: Option<SubagentDescriptor>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct DiscoveryProblem {
    pub path: String,
    pub error: DiscoveryError,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct SessionGraph {
    pub sessions: BTreeMap<String, DiscoveredSession>,
    pub root_ids: Vec<String>,
    pub children: BTreeMap<String, Vec<String>>,
    pub problems: Vec<DiscoveryProblem>,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum IdentityMode {
    Read,
    Skip,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct DiscoveryOptions {
    pub identity: IdentityMode,
}

impl Default for DiscoveryOptions {
    fn default() -> Self {
        Self {
            identity: IdentityMode::Read,
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum DiscoveryError {
    RootNotFound {
        path: String,
    },
    Io {
        path: String,
        detail: String,
    },
    Db {
        path: String,
        source: DbReaderError,
    },
    DbNameMismatch {
        path: String,
        file_stem: String,
        cascade_id: String,
    },
    InvalidDescriptor {
        path: String,
        detail: String,
    },
    ParentMismatch {
        cascade_id: String,
        db_parent: String,
        descriptor_parent: String,
    },
    DuplicateSession {
        cascade_id: String,
        first_path: String,
        second_path: String,
    },
    CycleDetected {
        cycle: Vec<String>,
    },
}

impl fmt::Display for DiscoveryError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            DiscoveryError::RootNotFound { path } => {
                write!(f, "discovery root not found: {path}")
            }
            DiscoveryError::Io { path, detail } => {
                write!(f, "I/O error during discovery at {path}: {detail}")
            }
            DiscoveryError::Db { path, source } => {
                write!(f, "cannot read session database {path}: {source}")
            }
            DiscoveryError::DbNameMismatch {
                path,
                file_stem,
                cascade_id,
            } => {
                write!(
                    f,
                    "database file name `{file_stem}` does not match cascade_id `{cascade_id}` stored in {path}"
                )
            }
            DiscoveryError::InvalidDescriptor { path, detail } => {
                write!(f, "invalid subagent descriptor {path}: {detail}")
            }
            DiscoveryError::ParentMismatch {
                cascade_id,
                db_parent,
                descriptor_parent,
            } => {
                write!(
                    f,
                    "parent mismatch for session {cascade_id}: database says {db_parent}, descriptor says {descriptor_parent}"
                )
            }
            DiscoveryError::DuplicateSession {
                cascade_id,
                first_path,
                second_path,
            } => {
                write!(
                    f,
                    "duplicate session {cascade_id}: {first_path} and {second_path}"
                )
            }
            DiscoveryError::CycleDetected { cycle } => {
                write!(f, "cycle in session parents: {}", cycle.join(" -> "))
            }
        }
    }
}

impl std::error::Error for DiscoveryError {}

fn read_dir_optional(path: &Path) -> Result<Option<Vec<std::fs::DirEntry>>, DiscoveryError> {
    match std::fs::read_dir(path) {
        Ok(entries) => {
            let mut list = Vec::new();
            for entry in entries {
                let entry = entry.map_err(|e| DiscoveryError::Io {
                    path: path.display().to_string(),
                    detail: e.to_string(),
                })?;
                list.push(entry);
            }
            Ok(Some(list))
        }
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => Ok(None),
        Err(e) => Err(DiscoveryError::Io {
            path: path.display().to_string(),
            detail: e.to_string(),
        }),
    }
}

pub fn parse_subagent_descriptor(
    json_text: &str,
    file_stem: &str,
    path: &str,
) -> Result<SubagentDescriptor, DiscoveryError> {
    let err = |detail: String| DiscoveryError::InvalidDescriptor {
        path: path.to_string(),
        detail,
    };

    let val: serde_json::Value =
        serde_json::from_str(json_text).map_err(|e| err(format!("invalid JSON: {e}")))?;

    let obj = val
        .as_object()
        .ok_or_else(|| err("descriptor is not a JSON object".to_string()))?;

    // 1. conversationId
    let cid_val = obj
        .get("conversationId")
        .ok_or_else(|| err("missing field `conversationId`".to_string()))?;
    let cid = cid_val
        .as_str()
        .ok_or_else(|| err("field `conversationId` must be a string".to_string()))?;

    if cid != file_stem {
        return Err(err(format!(
            "conversationId `{cid}` does not match file name `{file_stem}`"
        )));
    }

    // 2. subagentDescriptor
    let sub_desc_val = obj
        .get("subagentDescriptor")
        .ok_or_else(|| err("missing field `subagentDescriptor`".to_string()))?;
    let sub_desc_obj = sub_desc_val
        .as_object()
        .ok_or_else(|| err("field `subagentDescriptor` must be an object".to_string()))?;

    // 2a. typeName
    let type_name_val = sub_desc_obj
        .get("typeName")
        .ok_or_else(|| err("missing field `subagentDescriptor.typeName`".to_string()))?;
    let type_name = type_name_val
        .as_str()
        .ok_or_else(|| err("field `subagentDescriptor.typeName` must be a string".to_string()))?;

    // 2b. role
    let role_val = sub_desc_obj
        .get("role")
        .ok_or_else(|| err("missing field `subagentDescriptor.role`".to_string()))?;
    let role = role_val
        .as_str()
        .ok_or_else(|| err("field `subagentDescriptor.role` must be a string".to_string()))?;

    // 3. state
    let state_val = obj
        .get("state")
        .ok_or_else(|| err("missing field `state`".to_string()))?;
    let state_str = state_val
        .as_str()
        .ok_or_else(|| err("field `state` must be a string".to_string()))?;

    let state = match state_str {
        "SUBAGENT_STATE_ALIVE" => SubagentState::Alive,
        "SUBAGENT_STATE_KILLED" => SubagentState::Killed,
        other => SubagentState::Unknown(other.to_string()),
    };

    // 4. spawnStepIndex
    let spawn_val = obj
        .get("spawnStepIndex")
        .ok_or_else(|| err("missing field `spawnStepIndex`".to_string()))?;
    let spawn_num = spawn_val
        .as_i64()
        .ok_or_else(|| err("field `spawnStepIndex` must be an integer".to_string()))?;
    if spawn_num < 0 {
        return Err(err(
            "field `spawnStepIndex` must be a non-negative integer".to_string()
        ));
    }
    let spawn_step_index = spawn_num;

    // 5. workspaceUris
    let workspace_uris = match obj.get("workspaceUris") {
        None => Vec::new(),
        Some(uris_val) => {
            let uris_arr = uris_val.as_array().ok_or_else(|| {
                err("field `workspaceUris` must be an array of strings".to_string())
            })?;

            let mut workspace_uris = Vec::new();
            for item in uris_arr {
                let uri = item.as_str().ok_or_else(|| {
                    err("field `workspaceUris` must be an array of strings".to_string())
                })?;
                workspace_uris.push(uri.to_string());
            }
            workspace_uris
        }
    };

    Ok(SubagentDescriptor {
        type_name: type_name.to_string(),
        role: role.to_string(),
        state,
        spawn_step_index,
        workspace_uris,
    })
}

struct DiscoveredDbEntry {
    path: PathBuf,
    trajectory_id: Option<String>,
    parent_cascade_id: Option<String>,
    size_bytes: Option<u64>,
    modified_unix_ms: Option<i64>,
}

pub fn discover_sessions(roots: &[PathBuf]) -> Result<SessionGraph, DiscoveryError> {
    discover_sessions_with(roots, &DiscoveryOptions::default())
}

pub fn discover_sessions_with(
    roots: &[PathBuf],
    options: &DiscoveryOptions,
) -> Result<SessionGraph, DiscoveryError> {
    for root in roots {
        match std::fs::metadata(root) {
            Ok(m) => {
                if !m.is_dir() {
                    return Err(DiscoveryError::Io {
                        path: root.display().to_string(),
                        detail: "not a directory".to_string(),
                    });
                }
            }
            Err(e) if e.kind() == std::io::ErrorKind::NotFound => {
                return Err(DiscoveryError::RootNotFound {
                    path: root.display().to_string(),
                });
            }
            Err(e) => {
                return Err(DiscoveryError::Io {
                    path: root.display().to_string(),
                    detail: e.to_string(),
                });
            }
        }
    }

    let mut db_sessions: BTreeMap<String, DiscoveredDbEntry> = BTreeMap::new();
    let mut descriptors: BTreeMap<String, (PathBuf, String, SubagentDescriptor)> = BTreeMap::new();
    let mut brain_dirs: BTreeMap<String, PathBuf> = BTreeMap::new();
    let mut problems: Vec<DiscoveryProblem> = Vec::new();

    // 1. Scan conversations/*.db
    for root in roots {
        let conv_dir = root.join("conversations");
        if let Some(mut entries) = read_dir_optional(&conv_dir)? {
            entries.sort_by_key(|e| e.file_name());
            for entry in entries {
                let file_type = entry.file_type().map_err(|e| DiscoveryError::Io {
                    path: entry.path().display().to_string(),
                    detail: e.to_string(),
                })?;
                if !file_type.is_file() {
                    continue;
                }
                let file_name = entry.file_name();
                let file_name_str = file_name.to_string_lossy();
                if !file_name_str.ends_with(".db") {
                    continue;
                }
                let db_path = entry.path();
                let file_stem = match db_path.file_stem().and_then(|s| s.to_str()) {
                    Some(s) => s.to_string(),
                    None => {
                        problems.push(DiscoveryProblem {
                            path: db_path.display().to_string(),
                            error: DiscoveryError::Io {
                                path: db_path.display().to_string(),
                                detail: "invalid UTF-8 in file name".to_string(),
                            },
                        });
                        continue;
                    }
                };

                let (db_size_bytes, db_modified_unix_ms) = match std::fs::metadata(&db_path) {
                    Ok(m) => {
                        let size = Some(m.len());
                        let mod_ms = match m.modified() {
                            Ok(sys_time) => match sys_time.duration_since(std::time::UNIX_EPOCH) {
                                Ok(d) => Some(d.as_millis() as i64),
                                Err(e) => Some(-(e.duration().as_millis() as i64)),
                            },
                            Err(e) => {
                                problems.push(DiscoveryProblem {
                                    path: db_path.display().to_string(),
                                    error: DiscoveryError::Io {
                                        path: db_path.display().to_string(),
                                        detail: e.to_string(),
                                    },
                                });
                                None
                            }
                        };
                        (size, mod_ms)
                    }
                    Err(e) => {
                        problems.push(DiscoveryProblem {
                            path: db_path.display().to_string(),
                            error: DiscoveryError::Io {
                                path: db_path.display().to_string(),
                                detail: e.to_string(),
                            },
                        });
                        (None, None)
                    }
                };

                match options.identity {
                    IdentityMode::Skip => {
                        let cascade_id = file_stem;
                        if let Some(first) = db_sessions.get(&cascade_id) {
                            return Err(DiscoveryError::DuplicateSession {
                                cascade_id,
                                first_path: first.path.display().to_string(),
                                second_path: db_path.display().to_string(),
                            });
                        }
                        db_sessions.insert(
                            cascade_id,
                            DiscoveredDbEntry {
                                path: db_path,
                                trajectory_id: None,
                                parent_cascade_id: None,
                                size_bytes: db_size_bytes,
                                modified_unix_ms: db_modified_unix_ms,
                            },
                        );
                    }
                    IdentityMode::Read => {
                        let identity = match read_session_identity(&db_path) {
                            Ok(id) => id,
                            Err(source) => {
                                problems.push(DiscoveryProblem {
                                    path: db_path.display().to_string(),
                                    error: DiscoveryError::Db {
                                        path: db_path.display().to_string(),
                                        source,
                                    },
                                });
                                continue;
                            }
                        };

                        if file_stem != identity.trajectory_meta.cascade_id {
                            problems.push(DiscoveryProblem {
                                path: db_path.display().to_string(),
                                error: DiscoveryError::DbNameMismatch {
                                    path: db_path.display().to_string(),
                                    file_stem,
                                    cascade_id: identity.trajectory_meta.cascade_id,
                                },
                            });
                            continue;
                        }

                        let cascade_id = identity.trajectory_meta.cascade_id;
                        if let Some(first) = db_sessions.get(&cascade_id) {
                            return Err(DiscoveryError::DuplicateSession {
                                cascade_id,
                                first_path: first.path.display().to_string(),
                                second_path: db_path.display().to_string(),
                            });
                        }

                        db_sessions.insert(
                            cascade_id,
                            DiscoveredDbEntry {
                                path: db_path,
                                trajectory_id: Some(identity.trajectory_meta.trajectory_id),
                                parent_cascade_id: identity.parent_cascade_id,
                                size_bytes: db_size_bytes,
                                modified_unix_ms: db_modified_unix_ms,
                            },
                        );
                    }
                }
            }
        }
    }

    // 2. Scan brain/<parent_id>/.system_generated/subagents/*.json
    for root in roots {
        let brain_dir = root.join("brain");
        if let Some(mut parent_entries) = read_dir_optional(&brain_dir)? {
            parent_entries.sort_by_key(|e| e.file_name());
            for parent_entry in parent_entries {
                let file_type = parent_entry.file_type().map_err(|e| DiscoveryError::Io {
                    path: parent_entry.path().display().to_string(),
                    detail: e.to_string(),
                })?;
                if !file_type.is_dir() {
                    continue;
                }
                let parent_id = parent_entry.file_name().to_string_lossy().to_string();
                let subagents_dir = parent_entry
                    .path()
                    .join(".system_generated")
                    .join("subagents");
                if let Some(mut sub_entries) = read_dir_optional(&subagents_dir)? {
                    sub_entries.sort_by_key(|e| e.file_name());
                    for sub_entry in sub_entries {
                        let sub_type = sub_entry.file_type().map_err(|e| DiscoveryError::Io {
                            path: sub_entry.path().display().to_string(),
                            detail: e.to_string(),
                        })?;
                        if !sub_type.is_file() {
                            continue;
                        }
                        let sub_name = sub_entry.file_name();
                        let sub_name_str = sub_name.to_string_lossy();
                        if !sub_name_str.ends_with(".json") {
                            continue;
                        }
                        let json_path = sub_entry.path();
                        let file_stem = match json_path.file_stem().and_then(|s| s.to_str()) {
                            Some(s) => s.to_string(),
                            None => {
                                problems.push(DiscoveryProblem {
                                    path: json_path.display().to_string(),
                                    error: DiscoveryError::Io {
                                        path: json_path.display().to_string(),
                                        detail: "invalid UTF-8 in file name".to_string(),
                                    },
                                });
                                continue;
                            }
                        };

                        let bytes = match std::fs::read(&json_path) {
                            Ok(b) => b,
                            Err(e) => {
                                problems.push(DiscoveryProblem {
                                    path: json_path.display().to_string(),
                                    error: DiscoveryError::Io {
                                        path: json_path.display().to_string(),
                                        detail: e.to_string(),
                                    },
                                });
                                continue;
                            }
                        };

                        let text = match std::str::from_utf8(&bytes) {
                            Ok(t) => t,
                            Err(_) => {
                                problems.push(DiscoveryProblem {
                                    path: json_path.display().to_string(),
                                    error: DiscoveryError::InvalidDescriptor {
                                        path: json_path.display().to_string(),
                                        detail: "file is not valid UTF-8".to_string(),
                                    },
                                });
                                continue;
                            }
                        };

                        let desc = match parse_subagent_descriptor(
                            text,
                            &file_stem,
                            &json_path.display().to_string(),
                        ) {
                            Ok(d) => d,
                            Err(e) => {
                                problems.push(DiscoveryProblem {
                                    path: json_path.display().to_string(),
                                    error: e,
                                });
                                continue;
                            }
                        };

                        let child_id = file_stem;
                        if let Some((first_path, _, _)) = descriptors.get(&child_id) {
                            return Err(DiscoveryError::DuplicateSession {
                                cascade_id: child_id,
                                first_path: first_path.display().to_string(),
                                second_path: json_path.display().to_string(),
                            });
                        }

                        descriptors.insert(child_id, (json_path, parent_id.clone(), desc));
                    }
                }
            }
        }
    }

    // 3. Known session ids
    let mut all_session_ids: BTreeSet<String> = BTreeSet::new();
    for id in db_sessions.keys() {
        all_session_ids.insert(id.clone());
    }
    for id in descriptors.keys() {
        all_session_ids.insert(id.clone());
    }

    // 4. Scan brain/<cascade_id>
    for root in roots {
        let brain_dir = root.join("brain");
        if let Some(mut entries) = read_dir_optional(&brain_dir)? {
            entries.sort_by_key(|e| e.file_name());
            for entry in entries {
                let file_type = entry.file_type().map_err(|e| DiscoveryError::Io {
                    path: entry.path().display().to_string(),
                    detail: e.to_string(),
                })?;
                if !file_type.is_dir() {
                    continue;
                }
                let id = entry.file_name().to_string_lossy().to_string();
                if all_session_ids.contains(&id) {
                    let path = entry.path();
                    if let Some(first_path) = brain_dirs.get(&id) {
                        return Err(DiscoveryError::DuplicateSession {
                            cascade_id: id,
                            first_path: first_path.display().to_string(),
                            second_path: path.display().to_string(),
                        });
                    }
                    brain_dirs.insert(id, path);
                }
            }
        }
    }

    // 5. Build DiscoveredSession map
    let mut sessions: BTreeMap<String, DiscoveredSession> = BTreeMap::new();

    for id in &all_session_ids {
        let db_entry = db_sessions.remove(id);
        let desc_entry = descriptors.remove(id);
        let brain_dir = brain_dirs.remove(id);

        let (db_path, trajectory_id, db_parent, db_size_bytes, db_modified_unix_ms) = match db_entry
        {
            Some(entry) => (
                Some(entry.path),
                entry.trajectory_id,
                entry.parent_cascade_id,
                entry.size_bytes,
                entry.modified_unix_ms,
            ),
            None => (None, None, None, None, None),
        };

        let (descriptor, desc_parent) = match desc_entry {
            Some((_, parent_id, desc)) => (Some(desc), Some(parent_id)),
            None => (None, None),
        };

        let parent_id = match (db_parent, desc_parent) {
            (Some(dbp), Some(descp)) => {
                if dbp != descp {
                    return Err(DiscoveryError::ParentMismatch {
                        cascade_id: id.clone(),
                        db_parent: dbp,
                        descriptor_parent: descp,
                    });
                }
                Some(dbp)
            }
            (Some(dbp), None) => Some(dbp),
            (None, Some(descp)) => Some(descp),
            (None, None) => None,
        };

        sessions.insert(
            id.clone(),
            DiscoveredSession {
                cascade_id: id.clone(),
                trajectory_id,
                db_path,
                db_size_bytes,
                db_modified_unix_ms,
                brain_dir,
                parent_id,
                parent_missing: false,
                descriptor,
            },
        );
    }

    // 6. Detect cycles with canonical rotation
    let mut global_clean: BTreeSet<String> = BTreeSet::new();

    for start_id in sessions.keys() {
        if global_clean.contains(start_id) {
            continue;
        }

        let mut path_list: Vec<String> = Vec::new();
        let mut path_index: BTreeMap<String, usize> = BTreeMap::new();
        let mut curr = start_id.clone();

        loop {
            if let Some(&cycle_start_idx) = path_index.get(&curr) {
                let mut cycle = path_list[cycle_start_idx..].to_vec();
                let min_pos = cycle
                    .iter()
                    .enumerate()
                    .min_by_key(|(_, val)| *val)
                    .map(|(idx, _)| idx)
                    .unwrap_or(0);
                cycle.rotate_left(min_pos);
                return Err(DiscoveryError::CycleDetected { cycle });
            }

            if global_clean.contains(&curr) {
                break;
            }

            path_index.insert(curr.clone(), path_list.len());
            path_list.push(curr.clone());

            let next_parent = match sessions.get(&curr).and_then(|s| s.parent_id.as_ref()) {
                Some(pid) if sessions.contains_key(pid) => pid.clone(),
                _ => break,
            };
            curr = next_parent;
        }

        for id in path_list {
            global_clean.insert(id);
        }
    }

    // 7. Update parent_missing and collect root_ids
    let mut root_ids = Vec::new();
    for (id, session) in sessions.iter_mut() {
        match &session.parent_id {
            Some(pid) => {
                if !all_session_ids.contains(pid) {
                    session.parent_missing = true;
                    root_ids.push(id.clone());
                } else {
                    session.parent_missing = false;
                }
            }
            None => {
                session.parent_missing = false;
                root_ids.push(id.clone());
            }
        }
    }
    root_ids.sort();

    // 8. Build children map
    let mut children: BTreeMap<String, Vec<String>> = BTreeMap::new();
    for (id, session) in &sessions {
        if let Some(parent_id) = &session.parent_id {
            if !session.parent_missing {
                children
                    .entry(parent_id.clone())
                    .or_default()
                    .push(id.clone());
            }
        }
    }

    for child_list in children.values_mut() {
        child_list.sort_by(|a, b| {
            let spawn_a = sessions
                .get(a)
                .and_then(|s| s.descriptor.as_ref())
                .map(|d| d.spawn_step_index)
                .unwrap_or(i64::MAX);
            let spawn_b = sessions
                .get(b)
                .and_then(|s| s.descriptor.as_ref())
                .map(|d| d.spawn_step_index)
                .unwrap_or(i64::MAX);
            spawn_a.cmp(&spawn_b).then_with(|| a.cmp(b))
        });
    }

    // 9. Sort problems
    problems.sort_by(|a, b| {
        a.path
            .cmp(&b.path)
            .then_with(|| a.error.to_string().cmp(&b.error.to_string()))
    });

    Ok(SessionGraph {
        sessions,
        root_ids,
        children,
        problems,
    })
}
