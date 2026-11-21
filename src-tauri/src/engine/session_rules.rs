//! CONTRACT-STUB 9.47: правила из блока <user_rules> запроса модели (gen_metadata); тела пишет builder.

use serde::{Deserialize, Serialize};

use crate::domain::RawGenMetadataRow;

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct SessionRules {
    pub injected: Vec<String>,
    pub excluded: Vec<String>,
    pub conditional: Vec<String>,
}

/// CONTRACT-STUB 9.47: разбор текста между <user_rules> и </user_rules>.
pub fn parse_user_rules(_text: &str) -> SessionRules {
    todo!("CONTRACT-STUB 9.47: parse_user_rules")
}

/// CONTRACT-STUB 9.47: первая строка gen_metadata с полным блоком <user_rules>.
pub fn extract_session_rules(_rows: &[RawGenMetadataRow]) -> Option<SessionRules> {
    todo!("CONTRACT-STUB 9.47: extract_session_rules")
}
