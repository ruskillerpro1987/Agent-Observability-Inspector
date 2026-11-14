use rusqlite::types::ValueRef;
use rusqlite::{Connection, OpenFlags};
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;
use std::fmt;
use std::io::ErrorKind;
use std::path::Path;

use crate::engine::db_reader::{create_snapshot, InternalAttemptError};

pub const SUMMARIES_FILE_NAME: &str = "conversation_summaries.db";

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct ConversationInfo {
    pub title: String,
    pub preview: String,
    pub step_count: i64,
    pub last_modified_unix_ms: i64,
    pub workspace_uris: Vec<String>,
    pub agent_name: String,
    pub parent_conversation_id: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct SummaryRowProblem {
    pub conversation_id: String,
    pub detail: String,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ConversationSummaries {
    pub by_id: BTreeMap<String, ConversationInfo>,
    pub row_problems: Vec<SummaryRowProblem>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum SummariesError {
    Io { path: String, detail: String },
    Db { path: String, detail: String },
}

impl fmt::Display for SummariesError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            SummariesError::Io { path, detail } => {
                write!(f, "summaries io error at {path}: {detail}")
            }
            SummariesError::Db { path, detail } => {
                write!(f, "summaries db error at {path}: {detail}")
            }
        }
    }
}

impl std::error::Error for SummariesError {}

fn parse_ascii_digits(bytes: &[u8]) -> Option<i64> {
    if bytes.is_empty() {
        return None;
    }
    let mut acc = 0_i64;
    for &b in bytes {
        if !b.is_ascii_digit() {
            return None;
        }
        acc = acc * 10 + i64::from(b - b'0');
    }
    Some(acc)
}

fn is_leap_year(year: i64) -> bool {
    (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)
}

fn days_in_month(year: i64, month: i64) -> Option<i64> {
    match month {
        1 | 3 | 5 | 7 | 8 | 10 | 12 => Some(31),
        4 | 6 | 9 | 11 => Some(30),
        2 => Some(if is_leap_year(year) { 29 } else { 28 }),
        _ => None,
    }
}

// Howard Hinnant's civil-from-days inverse: days since 1970-01-01.
fn days_from_civil(year: i64, month: i64, day: i64) -> i64 {
    let y = if month <= 2 { year - 1 } else { year };
    let era = if y >= 0 { y } else { y - 399 } / 400;
    let yoe = y - era * 400;
    let doy = (153 * (month + if month > 2 { -3 } else { 9 }) + 2) / 5 + day - 1;
    let doe = yoe * 365 + yoe / 4 - yoe / 100 + doy;
    era * 146_097 + doe - 719_468
}

pub fn parse_summary_time(s: &str) -> Option<i64> {
    if !s.is_ascii() {
        return None;
    }
    let b = s.as_bytes();
    if b.len() < 20 {
        return None;
    }
    if b[4] != b'-'
        || b[7] != b'-'
        || (b[10] != b' ' && b[10] != b'T')
        || b[13] != b':'
        || b[16] != b':'
    {
        return None;
    }

    let year = parse_ascii_digits(&b[0..4])?;
    let month = parse_ascii_digits(&b[5..7])?;
    let day = parse_ascii_digits(&b[8..10])?;
    let hour = parse_ascii_digits(&b[11..13])?;
    let minute = parse_ascii_digits(&b[14..16])?;
    let second = parse_ascii_digits(&b[17..19])?;

    let max_day = days_in_month(year, month)?;
    if !(1..=max_day).contains(&day) {
        return None;
    }
    if !(0..=23).contains(&hour) || !(0..=59).contains(&minute) || !(0..=59).contains(&second) {
        return None;
    }

    let mut idx = 19;
    let mut frac_ms = 0_i64;
    if b.get(idx) == Some(&b'.') {
        idx += 1;
        let frac_start = idx;
        while b.get(idx).is_some_and(u8::is_ascii_digit) {
            idx += 1;
        }
        let frac_len = idx - frac_start;
        if !(1..=9).contains(&frac_len) {
            return None;
        }
        for i in 0..3 {
            let digit = if i < frac_len {
                i64::from(b[frac_start + i] - b'0')
            } else {
                0
            };
            frac_ms = frac_ms * 10 + digit;
        }
    }

    let offset_sec = if &b[idx..] == b"Z" {
        0_i64
    } else if b.len() == idx + 6 && (b[idx] == b'+' || b[idx] == b'-') && b[idx + 3] == b':' {
        let sign = if b[idx] == b'+' { 1_i64 } else { -1_i64 };
        let off_hour = parse_ascii_digits(&b[idx + 1..idx + 3])?;
        let off_min = parse_ascii_digits(&b[idx + 4..idx + 6])?;
        if !(0..=23).contains(&off_hour) || !(0..=59).contains(&off_min) {
            return None;
        }
        sign * (off_hour * 3_600 + off_min * 60)
    } else {
        return None;
    };

    let days = days_from_civil(year, month, day);
    let utc_secs = days * 86_400 + hour * 3_600 + minute * 60 + second - offset_sec;
    Some(utc_secs * 1_000 + frac_ms)
}

pub fn parse_workspace_uris(s: &str) -> Option<Vec<String>> {
    if s.is_empty() {
        return Some(Vec::new());
    }
    let val: serde_json::Value = serde_json::from_str(s).ok()?;
    let arr = val.as_array()?;
    let mut out = Vec::with_capacity(arr.len());
    for item in arr {
        let uri = item.as_str()?;
        out.push(uri.to_string());
    }
    Some(out)
}

fn read_text_col<'a>(
    row: &'a rusqlite::Row<'a>,
    idx: usize,
    path_str: &str,
) -> Result<Option<&'a str>, SummariesError> {
    let val = row.get_ref(idx).map_err(|e| SummariesError::Db {
        path: path_str.to_string(),
        detail: e.to_string(),
    })?;
    match val {
        ValueRef::Text(bytes) => {
            let s = std::str::from_utf8(bytes).map_err(|e| SummariesError::Db {
                path: path_str.to_string(),
                detail: e.to_string(),
            })?;
            Ok(Some(s))
        }
        _ => Ok(None),
    }
}

pub fn read_conversation_summaries(
    path: &Path,
) -> Result<Option<ConversationSummaries>, SummariesError> {
    let path_str = path.display().to_string();
    match std::fs::metadata(path) {
        Err(e) if e.kind() == ErrorKind::NotFound => return Ok(None),
        Err(e) => {
            return Err(SummariesError::Io {
                path: path_str,
                detail: e.to_string(),
            });
        }
        Ok(_) => {}
    }

    let snapshot = create_snapshot(path, None).map_err(|err| match err {
        InternalAttemptError::Transient(detail) => SummariesError::Io {
            path: path_str.clone(),
            detail,
        },
        InternalAttemptError::Permanent(db_err) => SummariesError::Io {
            path: path_str.clone(),
            detail: db_err.to_string(),
        },
    })?;

    let map_db = |e: rusqlite::Error| SummariesError::Db {
        path: path_str.clone(),
        detail: e.to_string(),
    };

    let conn = Connection::open_with_flags(
        &snapshot.db_path,
        OpenFlags::SQLITE_OPEN_READ_ONLY | OpenFlags::SQLITE_OPEN_NO_MUTEX,
    )
    .map_err(&map_db)?;

    let mut stmt = conn
        .prepare(
            "SELECT conversation_id, title, preview, step_count, last_modified_time, \
             workspace_uris, agent_name, parent_conversation_id \
             FROM conversation_summaries ORDER BY conversation_id",
        )
        .map_err(&map_db)?;

    let mut rows = stmt.query([]).map_err(&map_db)?;
    let mut by_id = BTreeMap::new();
    let mut row_problems = Vec::new();

    while let Some(row) = rows.next().map_err(&map_db)? {
        let conversation_id = match row.get_ref(0).map_err(&map_db)? {
            ValueRef::Null => {
                row_problems.push(SummaryRowProblem {
                    conversation_id: String::new(),
                    detail: "empty conversation_id".to_string(),
                });
                continue;
            }
            ValueRef::Text(bytes) => {
                let s = std::str::from_utf8(bytes).map_err(|e| SummariesError::Db {
                    path: path_str.clone(),
                    detail: e.to_string(),
                })?;
                if s.is_empty() {
                    row_problems.push(SummaryRowProblem {
                        conversation_id: String::new(),
                        detail: "empty conversation_id".to_string(),
                    });
                    continue;
                }
                s.to_string()
            }
            _ => {
                row_problems.push(SummaryRowProblem {
                    conversation_id: String::new(),
                    detail: "bad column conversation_id".to_string(),
                });
                continue;
            }
        };

        let Some(title) = read_text_col(row, 1, &path_str)? else {
            row_problems.push(SummaryRowProblem {
                conversation_id,
                detail: "bad column title".to_string(),
            });
            continue;
        };

        let Some(preview) = read_text_col(row, 2, &path_str)? else {
            row_problems.push(SummaryRowProblem {
                conversation_id,
                detail: "bad column preview".to_string(),
            });
            continue;
        };

        let step_count = match row.get_ref(3).map_err(&map_db)? {
            ValueRef::Integer(n) => n,
            _ => {
                row_problems.push(SummaryRowProblem {
                    conversation_id,
                    detail: "bad column step_count".to_string(),
                });
                continue;
            }
        };

        let Some(raw_time) = read_text_col(row, 4, &path_str)? else {
            row_problems.push(SummaryRowProblem {
                conversation_id,
                detail: "bad column last_modified_time".to_string(),
            });
            continue;
        };
        let Some(last_modified_unix_ms) = parse_summary_time(raw_time) else {
            row_problems.push(SummaryRowProblem {
                conversation_id,
                detail: format!("bad last_modified_time: {raw_time}"),
            });
            continue;
        };

        let Some(raw_uris) = read_text_col(row, 5, &path_str)? else {
            row_problems.push(SummaryRowProblem {
                conversation_id,
                detail: "bad column workspace_uris".to_string(),
            });
            continue;
        };
        let Some(workspace_uris) = parse_workspace_uris(raw_uris) else {
            row_problems.push(SummaryRowProblem {
                conversation_id,
                detail: format!("bad workspace_uris: {raw_uris}"),
            });
            continue;
        };

        let Some(agent_name) = read_text_col(row, 6, &path_str)? else {
            row_problems.push(SummaryRowProblem {
                conversation_id,
                detail: "bad column agent_name".to_string(),
            });
            continue;
        };

        let Some(raw_parent) = read_text_col(row, 7, &path_str)? else {
            row_problems.push(SummaryRowProblem {
                conversation_id,
                detail: "bad column parent_conversation_id".to_string(),
            });
            continue;
        };

        let parent_conversation_id = if raw_parent.is_empty() {
            None
        } else {
            Some(raw_parent.to_string())
        };

        by_id.insert(
            conversation_id,
            ConversationInfo {
                title: title.to_string(),
                preview: preview.to_string(),
                step_count,
                last_modified_unix_ms,
                workspace_uris,
                agent_name: agent_name.to_string(),
                parent_conversation_id,
            },
        );
    }

    Ok(Some(ConversationSummaries {
        by_id,
        row_problems,
    }))
}
