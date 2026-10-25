use serde_json::Value;
use std::collections::BTreeMap;
use std::fmt;
use std::fs::File;
use std::io::{BufRead, BufReader};
use std::path::Path;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum DataOrigin {
    SqliteBlob,
    TranscriptJsonl,
    SubagentTaskLog,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum TranscriptSource {
    UserExplicit,
    Model,
    System,
    SystemSdk,
    Unknown(String),
}

impl TranscriptSource {
    pub fn from_str_val(s: &str) -> Self {
        match s {
            "USER_EXPLICIT" => TranscriptSource::UserExplicit,
            "MODEL" => TranscriptSource::Model,
            "SYSTEM" => TranscriptSource::System,
            "SYSTEM_SDK" => TranscriptSource::SystemSdk,
            other => TranscriptSource::Unknown(other.to_string()),
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum TranscriptStepType {
    UserInput,
    PlannerResponse,
    Generic,
    SystemMessage,
    ErrorMessage,
    Checkpoint,
    Unknown(String),
}

impl TranscriptStepType {
    pub fn from_str_val(s: &str) -> Self {
        match s {
            "USER_INPUT" => TranscriptStepType::UserInput,
            "PLANNER_RESPONSE" => TranscriptStepType::PlannerResponse,
            "GENERIC" => TranscriptStepType::Generic,
            "SYSTEM_MESSAGE" => TranscriptStepType::SystemMessage,
            "ERROR_MESSAGE" => TranscriptStepType::ErrorMessage,
            "CHECKPOINT" => TranscriptStepType::Checkpoint,
            other => TranscriptStepType::Unknown(other.to_string()),
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum TranscriptStatus {
    Done,
    Running,
    Error,
    Invalid,
    Unknown(String),
}

impl TranscriptStatus {
    pub fn from_str_val(s: &str) -> Self {
        match s {
            "DONE" => TranscriptStatus::Done,
            "RUNNING" => TranscriptStatus::Running,
            "ERROR" => TranscriptStatus::Error,
            "INVALID" => TranscriptStatus::Invalid,
            other => TranscriptStatus::Unknown(other.to_string()),
        }
    }
}

#[derive(Debug, Clone, PartialEq)]
pub struct TranscriptToolCall {
    pub name: String,
    pub args: serde_json::Map<String, Value>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct TranscriptMedia {
    pub mime_type: String,
    pub uri: String,
}

#[derive(Debug, Clone, PartialEq)]
pub struct TranscriptEntry {
    pub origin: DataOrigin,
    pub line_number: usize,
    pub step_index: i64,
    pub source: TranscriptSource,
    pub step_type: TranscriptStepType,
    pub status: TranscriptStatus,
    pub created_at: String,
    pub content: Option<String>,
    pub thinking: Option<String>,
    pub tool_calls: Vec<TranscriptToolCall>,
    pub input_tokens: Option<u64>,
    pub cache_read_tokens: Option<u64>,
    pub output_tokens: Option<u64>,
    pub error: Option<String>,
    pub media: Vec<TranscriptMedia>,
    pub truncated_fields: Vec<String>,
}

#[derive(Debug, Clone, PartialEq)]
pub struct TranscriptReport {
    pub entries: Vec<TranscriptEntry>,
    pub truncated_final_line: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct TaskLogFile {
    pub origin: DataOrigin,
    pub task_step_idx: i64,
    pub file_name: String,
    pub content: String,
    pub byte_len: u64,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum LogsReaderError {
    NotFound {
        path: String,
    },
    Io {
        path: String,
        detail: String,
    },
    InvalidUtf8 {
        path: String,
        line_number: Option<usize>,
    },
    EmptyLine {
        path: String,
        line_number: usize,
    },
    InvalidJsonLine {
        path: String,
        line_number: usize,
        detail: String,
    },
    LineNotObject {
        path: String,
        line_number: usize,
    },
    MissingField {
        path: String,
        line_number: usize,
        field: &'static str,
    },
    InvalidFieldType {
        path: String,
        line_number: usize,
        field: &'static str,
        expected: &'static str,
    },
    NegativeStepIndex {
        path: String,
        line_number: usize,
        step_index: i64,
    },
    InvalidTaskLogFileName {
        path: String,
        file_name: String,
    },
}

impl fmt::Display for LogsReaderError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            LogsReaderError::NotFound { path } => write!(f, "file not found: {path}"),
            LogsReaderError::Io { path, detail } => write!(f, "I/O error for {path}: {detail}"),
            LogsReaderError::InvalidUtf8 {
                path,
                line_number: Some(ln),
            } => {
                write!(f, "invalid UTF-8 in {path} at line {ln}")
            }
            LogsReaderError::InvalidUtf8 {
                path,
                line_number: None,
            } => {
                write!(f, "invalid UTF-8 in {path}")
            }
            LogsReaderError::EmptyLine { path, line_number } => {
                write!(f, "empty line in {path} at line {line_number}")
            }
            LogsReaderError::InvalidJsonLine {
                path,
                line_number,
                detail,
            } => {
                write!(f, "invalid JSON in {path} at line {line_number}: {detail}")
            }
            LogsReaderError::LineNotObject { path, line_number } => {
                write!(f, "line {line_number} of {path} is not a JSON object")
            }
            LogsReaderError::MissingField {
                path,
                line_number,
                field,
            } => {
                write!(f, "missing field '{field}' in {path} at line {line_number}")
            }
            LogsReaderError::InvalidFieldType {
                path,
                line_number,
                field,
                expected,
            } => {
                write!(
                    f,
                    "field '{field}' in {path} at line {line_number} must be {expected}"
                )
            }
            LogsReaderError::NegativeStepIndex {
                path,
                line_number,
                step_index,
            } => {
                write!(
                    f,
                    "negative step_index {step_index} in {path} at line {line_number}"
                )
            }
            LogsReaderError::InvalidTaskLogFileName { path, file_name } => {
                write!(
                    f,
                    "unexpected entry '{file_name}' in task log directory {path}"
                )
            }
        }
    }
}

impl std::error::Error for LogsReaderError {}

fn validate_and_parse_entry(
    map: &serde_json::Map<String, Value>,
    path_str: &str,
    line_number: usize,
) -> Result<TranscriptEntry, LogsReaderError> {
    // 1. step_index
    let step_index_val = map.get("step_index").ok_or(LogsReaderError::MissingField {
        path: path_str.to_string(),
        line_number,
        field: "step_index",
    })?;
    let step_index = match step_index_val {
        Value::Number(n) => {
            if let Some(i) = n.as_i64() {
                if i < 0 {
                    return Err(LogsReaderError::NegativeStepIndex {
                        path: path_str.to_string(),
                        line_number,
                        step_index: i,
                    });
                }
                i
            } else {
                return Err(LogsReaderError::InvalidFieldType {
                    path: path_str.to_string(),
                    line_number,
                    field: "step_index",
                    expected: "an integer",
                });
            }
        }
        _ => {
            return Err(LogsReaderError::InvalidFieldType {
                path: path_str.to_string(),
                line_number,
                field: "step_index",
                expected: "an integer",
            });
        }
    };

    // 2. source
    let source_val = map.get("source").ok_or(LogsReaderError::MissingField {
        path: path_str.to_string(),
        line_number,
        field: "source",
    })?;
    let source_str = source_val
        .as_str()
        .ok_or(LogsReaderError::InvalidFieldType {
            path: path_str.to_string(),
            line_number,
            field: "source",
            expected: "a string",
        })?;
    let source = TranscriptSource::from_str_val(source_str);

    // 3. type
    let type_val = map.get("type").ok_or(LogsReaderError::MissingField {
        path: path_str.to_string(),
        line_number,
        field: "type",
    })?;
    let type_str = type_val.as_str().ok_or(LogsReaderError::InvalidFieldType {
        path: path_str.to_string(),
        line_number,
        field: "type",
        expected: "a string",
    })?;
    let step_type = TranscriptStepType::from_str_val(type_str);

    // 4. status
    let status_val = map.get("status").ok_or(LogsReaderError::MissingField {
        path: path_str.to_string(),
        line_number,
        field: "status",
    })?;
    let status_str = status_val
        .as_str()
        .ok_or(LogsReaderError::InvalidFieldType {
            path: path_str.to_string(),
            line_number,
            field: "status",
            expected: "a string",
        })?;
    let status = TranscriptStatus::from_str_val(status_str);

    // 5. created_at
    let created_at_val = map.get("created_at").ok_or(LogsReaderError::MissingField {
        path: path_str.to_string(),
        line_number,
        field: "created_at",
    })?;
    let created_at = created_at_val
        .as_str()
        .ok_or(LogsReaderError::InvalidFieldType {
            path: path_str.to_string(),
            line_number,
            field: "created_at",
            expected: "a string",
        })?
        .to_string();

    // 6. content
    let content = match map.get("content") {
        Some(val) => {
            let s = val.as_str().ok_or(LogsReaderError::InvalidFieldType {
                path: path_str.to_string(),
                line_number,
                field: "content",
                expected: "a string",
            })?;
            Some(s.to_string())
        }
        None => None,
    };

    // 7. thinking
    let thinking = match map.get("thinking") {
        Some(val) => {
            let s = val.as_str().ok_or(LogsReaderError::InvalidFieldType {
                path: path_str.to_string(),
                line_number,
                field: "thinking",
                expected: "a string",
            })?;
            Some(s.to_string())
        }
        None => None,
    };

    // 8. error
    let error = match map.get("error") {
        Some(val) => {
            let s = val.as_str().ok_or(LogsReaderError::InvalidFieldType {
                path: path_str.to_string(),
                line_number,
                field: "error",
                expected: "a string",
            })?;
            Some(s.to_string())
        }
        None => None,
    };

    // 9. input_tokens
    let input_tokens = match map.get("input_tokens") {
        Some(val) => {
            let n = val.as_u64().ok_or(LogsReaderError::InvalidFieldType {
                path: path_str.to_string(),
                line_number,
                field: "input_tokens",
                expected: "a non-negative integer",
            })?;
            Some(n)
        }
        None => None,
    };

    // 10. cache_read_tokens
    let cache_read_tokens = match map.get("cache_read_tokens") {
        Some(val) => {
            let n = val.as_u64().ok_or(LogsReaderError::InvalidFieldType {
                path: path_str.to_string(),
                line_number,
                field: "cache_read_tokens",
                expected: "a non-negative integer",
            })?;
            Some(n)
        }
        None => None,
    };

    // 11. output_tokens
    let output_tokens = match map.get("output_tokens") {
        Some(val) => {
            let n = val.as_u64().ok_or(LogsReaderError::InvalidFieldType {
                path: path_str.to_string(),
                line_number,
                field: "output_tokens",
                expected: "a non-negative integer",
            })?;
            Some(n)
        }
        None => None,
    };

    // 12. tool_calls
    let tool_calls = match map.get("tool_calls") {
        Some(val) => {
            let arr = val.as_array().ok_or(LogsReaderError::InvalidFieldType {
                path: path_str.to_string(),
                line_number,
                field: "tool_calls",
                expected: "an array of {name: string, args: object}",
            })?;
            let mut calls = Vec::with_capacity(arr.len());
            for item in arr {
                let obj = item.as_object().ok_or(LogsReaderError::InvalidFieldType {
                    path: path_str.to_string(),
                    line_number,
                    field: "tool_calls",
                    expected: "an array of {name: string, args: object}",
                })?;
                let name = obj.get("name").and_then(|v| v.as_str()).ok_or(
                    LogsReaderError::InvalidFieldType {
                        path: path_str.to_string(),
                        line_number,
                        field: "tool_calls",
                        expected: "an array of {name: string, args: object}",
                    },
                )?;
                let args = obj.get("args").and_then(|v| v.as_object()).ok_or(
                    LogsReaderError::InvalidFieldType {
                        path: path_str.to_string(),
                        line_number,
                        field: "tool_calls",
                        expected: "an array of {name: string, args: object}",
                    },
                )?;
                calls.push(TranscriptToolCall {
                    name: name.to_string(),
                    args: args.clone(),
                });
            }
            calls
        }
        None => Vec::new(),
    };

    // 13. media
    let media = match map.get("media") {
        Some(val) => {
            let arr = val.as_array().ok_or(LogsReaderError::InvalidFieldType {
                path: path_str.to_string(),
                line_number,
                field: "media",
                expected: "an array of {mime_type: string, uri: string}",
            })?;
            let mut medias = Vec::with_capacity(arr.len());
            for item in arr {
                let obj = item.as_object().ok_or(LogsReaderError::InvalidFieldType {
                    path: path_str.to_string(),
                    line_number,
                    field: "media",
                    expected: "an array of {mime_type: string, uri: string}",
                })?;
                let mime_type = obj.get("mime_type").and_then(|v| v.as_str()).ok_or(
                    LogsReaderError::InvalidFieldType {
                        path: path_str.to_string(),
                        line_number,
                        field: "media",
                        expected: "an array of {mime_type: string, uri: string}",
                    },
                )?;
                let uri = obj.get("uri").and_then(|v| v.as_str()).ok_or(
                    LogsReaderError::InvalidFieldType {
                        path: path_str.to_string(),
                        line_number,
                        field: "media",
                        expected: "an array of {mime_type: string, uri: string}",
                    },
                )?;
                medias.push(TranscriptMedia {
                    mime_type: mime_type.to_string(),
                    uri: uri.to_string(),
                });
            }
            medias
        }
        None => Vec::new(),
    };

    // 14. truncated_fields
    let truncated_fields = match map.get("truncated_fields") {
        Some(val) => {
            let arr = val.as_array().ok_or(LogsReaderError::InvalidFieldType {
                path: path_str.to_string(),
                line_number,
                field: "truncated_fields",
                expected: "an array of strings",
            })?;
            let mut fields = Vec::with_capacity(arr.len());
            for item in arr {
                let s = item.as_str().ok_or(LogsReaderError::InvalidFieldType {
                    path: path_str.to_string(),
                    line_number,
                    field: "truncated_fields",
                    expected: "an array of strings",
                })?;
                fields.push(s.to_string());
            }
            fields
        }
        None => Vec::new(),
    };

    Ok(TranscriptEntry {
        origin: DataOrigin::TranscriptJsonl,
        line_number,
        step_index,
        source,
        step_type,
        status,
        created_at,
        content,
        thinking,
        tool_calls,
        input_tokens,
        cache_read_tokens,
        output_tokens,
        error,
        media,
        truncated_fields,
    })
}

pub fn read_transcript_jsonl(path: &Path) -> Result<TranscriptReport, LogsReaderError> {
    let path_str = path.display().to_string();

    let file = match File::open(path) {
        Ok(f) => f,
        Err(e) => {
            return if e.kind() == std::io::ErrorKind::NotFound {
                Err(LogsReaderError::NotFound { path: path_str })
            } else {
                Err(LogsReaderError::Io {
                    path: path_str,
                    detail: e.to_string(),
                })
            };
        }
    };

    let mut reader = BufReader::new(file);
    let mut entries = Vec::new();
    let mut line_number = 0usize;
    let mut truncated_final_line = None;

    loop {
        let mut line_buf = Vec::new();
        let bytes_read =
            reader
                .read_until(b'\n', &mut line_buf)
                .map_err(|e| LogsReaderError::Io {
                    path: path_str.clone(),
                    detail: e.to_string(),
                })?;

        if bytes_read == 0 {
            break;
        }

        line_number += 1;
        let has_newline = line_buf.ends_with(b"\n");

        if has_newline {
            // Completed line ending with \n
            line_buf.pop();
            if line_buf.ends_with(b"\r") {
                line_buf.pop();
            }

            let text = match std::str::from_utf8(&line_buf) {
                Ok(s) => s,
                Err(_) => {
                    return Err(LogsReaderError::InvalidUtf8 {
                        path: path_str,
                        line_number: Some(line_number),
                    });
                }
            };

            if text.trim().is_empty() {
                return Err(LogsReaderError::EmptyLine {
                    path: path_str,
                    line_number,
                });
            }

            let val: Value = match serde_json::from_str(text) {
                Ok(v) => v,
                Err(e) => {
                    return Err(LogsReaderError::InvalidJsonLine {
                        path: path_str,
                        line_number,
                        detail: e.to_string(),
                    });
                }
            };

            let map = match val {
                Value::Object(m) => m,
                _ => {
                    return Err(LogsReaderError::LineNotObject {
                        path: path_str,
                        line_number,
                    });
                }
            };

            let entry = validate_and_parse_entry(&map, &path_str, line_number)?;
            entries.push(entry);
        } else {
            // Unterminated final line at EOF (without trailing \n)
            let text_opt = std::str::from_utf8(&line_buf).ok();
            let is_whitespace_or_bad_utf8 = match text_opt {
                Some(s) => s.trim().is_empty(),
                None => true,
            };

            if is_whitespace_or_bad_utf8 {
                let lossy = match text_opt {
                    Some(s) => s.to_string(),
                    None => String::from_utf8_lossy(&line_buf).into_owned(),
                };
                truncated_final_line = Some(lossy);
                break;
            }

            let text = text_opt.expect("checked above");
            let clean_text = text.strip_suffix('\r').unwrap_or(text);

            match serde_json::from_str::<Value>(clean_text) {
                Ok(val) => {
                    let map = match val {
                        Value::Object(m) => m,
                        _ => {
                            return Err(LogsReaderError::LineNotObject {
                                path: path_str,
                                line_number,
                            });
                        }
                    };
                    let entry = validate_and_parse_entry(&map, &path_str, line_number)?;
                    entries.push(entry);
                }
                Err(_) => {
                    // Incomplete JSON at EOF without \n
                    truncated_final_line = Some(clean_text.to_string());
                }
            }
            break;
        }
    }

    Ok(TranscriptReport {
        entries,
        truncated_final_line,
    })
}

pub fn latest_by_step_index(entries: &[TranscriptEntry]) -> BTreeMap<i64, &TranscriptEntry> {
    let mut map = BTreeMap::new();
    for entry in entries {
        map.insert(entry.step_index, entry);
    }
    map
}

fn parse_task_log_file_name(file_name: &str) -> Option<&str> {
    if !file_name.starts_with("task-") || !file_name.ends_with(".log") {
        return None;
    }
    let inner = &file_name[5..file_name.len() - 4];
    Some(inner)
}

fn parse_strict_task_num(num_str: &str) -> Option<i64> {
    if num_str.is_empty() {
        return None;
    }
    if !num_str.chars().all(|c| c.is_ascii_digit()) {
        return None;
    }
    if num_str.starts_with('0') && num_str.len() > 1 {
        return None;
    }
    num_str.parse::<i64>().ok()
}

pub fn read_task_logs_dir(dir: &Path) -> Result<BTreeMap<i64, TaskLogFile>, LogsReaderError> {
    let dir_str = dir.display().to_string();

    let read_dir = match std::fs::read_dir(dir) {
        Ok(rd) => rd,
        Err(e) => {
            return if e.kind() == std::io::ErrorKind::NotFound {
                Ok(BTreeMap::new())
            } else {
                Err(LogsReaderError::Io {
                    path: dir_str,
                    detail: e.to_string(),
                })
            };
        }
    };

    let mut result = BTreeMap::new();

    for entry_res in read_dir {
        let entry = entry_res.map_err(|e| LogsReaderError::Io {
            path: dir_str.clone(),
            detail: e.to_string(),
        })?;
        let file_type = entry.file_type().map_err(|e| LogsReaderError::Io {
            path: dir_str.clone(),
            detail: e.to_string(),
        })?;
        let file_name_os = entry.file_name();
        let file_name = file_name_os.to_string_lossy().to_string();

        if !file_type.is_file() {
            return Err(LogsReaderError::InvalidTaskLogFileName {
                path: dir_str,
                file_name,
            });
        }

        let Some(num_str) = parse_task_log_file_name(&file_name) else {
            return Err(LogsReaderError::InvalidTaskLogFileName {
                path: dir_str,
                file_name,
            });
        };

        let task_step_idx = match parse_strict_task_num(num_str) {
            Some(n) => n,
            None => {
                return Err(LogsReaderError::InvalidTaskLogFileName {
                    path: dir_str,
                    file_name,
                });
            }
        };

        let file_path = entry.path();
        let file_path_str = file_path.display().to_string();
        let raw_bytes = std::fs::read(&file_path).map_err(|e| LogsReaderError::Io {
            path: file_path_str.clone(),
            detail: e.to_string(),
        })?;

        let content = std::str::from_utf8(&raw_bytes)
            .map_err(|_| LogsReaderError::InvalidUtf8 {
                path: file_path_str,
                line_number: None,
            })?
            .to_string();

        let byte_len = raw_bytes.len() as u64;

        result.insert(
            task_step_idx,
            TaskLogFile {
                origin: DataOrigin::SubagentTaskLog,
                task_step_idx,
                file_name,
                content,
                byte_len,
            },
        );
    }

    Ok(result)
}
