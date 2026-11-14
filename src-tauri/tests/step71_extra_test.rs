//! Доп. тест верификатора к шагу 7.1 (второй). Написан верификатором; агент не имеет права его менять.
//! SYNTHETIC-FIXTURE: выдуманные строки времени и выдуманный корень сессий, спецификация:
//! docs/tasks/step_7.1_tz.md п.2.1 (вид времени) и п.2.2 (проблемы сводки — после проблем обхода).
//! X6 (п.1 правило G): текст, начинающийся с «The tool's output», но не с полного уведомления об обрезке,
//! уведомлением не считается.
//! Закрывает мутации верификатора по коду 62d9dad: s_colon16, s_Z, i_order, d_tstart.

use std::fs;
use std::path::PathBuf;
use std::sync::atomic::{AtomicU32, Ordering};

use antigravity_inspector_lib::engine::step_decoder::{parse_run_command_exit, CommandExitStatus};
use antigravity_inspector_lib::engine::summaries::{parse_summary_time, SUMMARIES_FILE_NAME};
use antigravity_inspector_lib::interfaces::session_ipc::list_sessions_from_roots;

static N: AtomicU32 = AtomicU32::new(0);

struct Tmp(PathBuf);
impl Tmp {
    fn new(tag: &str) -> Self {
        let n = N.fetch_add(1, Ordering::SeqCst);
        let p =
            std::env::temp_dir().join(format!("aoi_sum_extra2_{}_{tag}_{n}", std::process::id()));
        let _ = fs::remove_dir_all(&p);
        fs::create_dir_all(&p).unwrap();
        Tmp(p)
    }
}
impl Drop for Tmp {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.0);
    }
}

#[test]
fn x4_time_separators_and_trailing_text_after_z() {
    for s in [
        "2026-10-17 23:01x40+00:00",
        "2026-10-17 23x01:40+00:00",
        "2026-10-17 23:01:40Zjunk",
        "2026-10-17 23:01:40ZZ",
        "2026-10-17 23:01:40.5Z ",
    ] {
        assert_eq!(parse_summary_time(s), None, "{s:?}");
    }
    assert_eq!(
        parse_summary_time("2026-10-17 23:01:40.5Z"),
        Some(1792278100500)
    );
}

#[test]
fn x5_summary_problems_come_after_discovery_problems() {
    let root = Tmp::new("order");
    let subagents = root
        .0
        .join("brain")
        .join("p")
        .join(".system_generated")
        .join("subagents");
    fs::create_dir_all(&subagents).unwrap();
    let bad_desc = subagents.join("bad.json");
    fs::write(&bad_desc, "{ not json").unwrap();
    let sum = root.0.join(SUMMARIES_FILE_NAME);
    fs::write(&sum, b"not a sqlite file").unwrap();

    let dto = list_sessions_from_roots(std::slice::from_ref(&root.0)).expect("list");
    let got: Vec<(String, String)> = dto
        .problems
        .iter()
        .map(|p| (p.code.clone(), p.path.clone()))
        .collect();
    assert_eq!(
        got,
        vec![
            (
                "invalid_descriptor".to_string(),
                bad_desc.display().to_string()
            ),
            ("summaries".to_string(), sum.display().to_string()),
        ]
    );
}

#[test]
fn x6_partial_truncation_notice_is_not_a_notice() {
    assert_eq!(
        parse_run_command_exit(
            "The tool's output is odd
Command exited with code 1.
",
            1,
            "c"
        ),
        Ok(CommandExitStatus::MissingExitCode)
    );
    assert_eq!(
        parse_run_command_exit(
            "Command exited with code -0.
",
            1,
            "c"
        ),
        Ok(CommandExitStatus::ExitCode(0))
    );
}
