//! Правила из блока `<user_rules>` запроса модели (`gen_metadata`).

use serde::{Deserialize, Serialize};

use crate::domain::RawGenMetadataRow;

const OPEN_TAG: &[u8] = b"<user_rules>";
const CLOSE_TAG: &[u8] = b"</user_rules>";

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct SessionRules {
    pub injected: Vec<String>,
    pub excluded: Vec<String>,
    pub conditional: Vec<String>,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum ListState {
    None,
    Excluded,
    Conditional,
}

fn push_unique(list: &mut Vec<String>, item: &str) {
    if !list.iter().any(|existing| existing == item) {
        list.push(item.to_string());
    }
}

fn find_bytes(haystack: &[u8], needle: &[u8]) -> Option<usize> {
    haystack.windows(needle.len()).position(|w| w == needle)
}

/// Разбор текста между `<user_rules>` и `</user_rules>`.
pub fn parse_user_rules(text: &str) -> SessionRules {
    let mut injected = Vec::new();
    let mut excluded = Vec::new();
    let mut conditional = Vec::new();
    let mut list_state = ListState::None;

    for raw_line in text.split('\n') {
        let line = raw_line.strip_suffix('\r').unwrap_or(raw_line);
        if line.starts_with("<RULE[") && line.ends_with("]>") && line.len() > 8 {
            push_unique(&mut injected, &line[6..line.len() - 2]);
            list_state = ListState::None;
        } else if line.starts_with("</RULE[") {
            list_state = ListState::None;
        } else if line.contains("exceeded the rules token budget") {
            list_state = ListState::Excluded;
        } else if line.contains("are conditional rules") {
            list_state = ListState::Conditional;
        } else if let Some(rest) = line.strip_prefix("- ") {
            match list_state {
                ListState::None => {}
                ListState::Excluded => {
                    let value = rest.trim();
                    if !value.is_empty() {
                        push_unique(&mut excluded, value);
                    }
                }
                ListState::Conditional => {
                    let before_colon = match rest.split_once(": ") {
                        Some((before, _)) => before,
                        None => rest,
                    };
                    let value = before_colon.trim();
                    if !value.is_empty() {
                        push_unique(&mut conditional, value);
                    }
                }
            }
        }
    }

    SessionRules {
        injected,
        excluded,
        conditional,
    }
}

/// Первая строка `gen_metadata` с полным блоком `<user_rules>` … `</user_rules>`.
pub fn extract_session_rules(rows: &[RawGenMetadataRow]) -> Option<SessionRules> {
    for row in rows {
        let Some(data) = row.data.as_deref() else {
            continue;
        };
        let Some(open_pos) = find_bytes(data, OPEN_TAG) else {
            continue;
        };
        let after_open = &data[open_pos + OPEN_TAG.len()..];
        let Some(close_rel) = find_bytes(after_open, CLOSE_TAG) else {
            continue;
        };
        let body = String::from_utf8_lossy(&after_open[..close_rel]);
        return Some(parse_user_rules(&body));
    }
    None
}
