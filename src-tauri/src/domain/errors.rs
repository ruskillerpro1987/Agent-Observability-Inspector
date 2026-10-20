use std::fmt;

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum DomainError {
    MissingField {
        entity: String,
        field: String,
    },
    InvalidRange {
        start_line: u64,
        end_line: u64,
        total_lines: u64,
    },
    UnknownEnumValue {
        enum_name: String,
        value: String,
    },
}

impl fmt::Display for DomainError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            DomainError::MissingField { entity, field } => {
                write!(f, "missing required field '{field}' on entity '{entity}'")
            }
            DomainError::InvalidRange {
                start_line,
                end_line,
                total_lines,
            } => {
                write!(
                    f,
                    "invalid file read range: start_line={start_line}, end_line={end_line}, total_lines={total_lines} (requires 1 <= start_line <= end_line <= total_lines)"
                )
            }
            DomainError::UnknownEnumValue { enum_name, value } => {
                write!(f, "unknown enum value '{value}' for enum '{enum_name}'")
            }
        }
    }
}

impl std::error::Error for DomainError {}
