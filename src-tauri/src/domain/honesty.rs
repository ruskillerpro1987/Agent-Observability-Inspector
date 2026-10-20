use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, Clone, Copy, PartialEq, Eq)]
pub enum AnalysisStatus {
    Verified,
    Skipped,
    Unavailable,
    Failed,
}

#[derive(Serialize, Deserialize, Debug, Clone, Copy, PartialEq, Eq)]
pub enum FileCoverageStatus {
    FullRead,
    PartialRead,
    NeverOpened,
}
