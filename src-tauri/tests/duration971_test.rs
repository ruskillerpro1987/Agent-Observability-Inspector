// Шаг 9.71 (тесты верификатора): строка «Duration: …» перед кодом выхода run_command.
// ТЗ — docs/tasks/step_9.71_tz.md. Таблица tests/fixtures/exit_codes/duration971_cases.json — общая с TypeScript.
use std::path::{Path, PathBuf};

use antigravity_inspector_lib::engine::step_decoder::{
    parse_run_command_exit, CommandExitStatus, StepDecoderError,
};
use serde_json::Value;

fn tests_dir() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .expect("parent")
        .join("tests")
}

fn read_json(rel: &str) -> Value {
    let raw = std::fs::read_to_string(tests_dir().join(rel))
        .unwrap_or_else(|e| panic!("read {rel}: {e}"));
    serde_json::from_str(&raw).unwrap_or_else(|e| panic!("parse {rel}: {e}"))
}

#[test]
fn duration971_cases_table() {
    let table = read_json("fixtures/exit_codes/duration971_cases.json");
    let cases = table["cases"].as_array().expect("cases array");
    assert!(
        cases.len() >= 30,
        "таблица короче ожидаемой: {}",
        cases.len()
    );
    let mut with_code = 0;
    let mut without = 0;
    let mut invalid = 0;
    for case in cases {
        let name = case["name"].as_str().expect("case name");
        let text = case["text"].as_str().expect("case text");
        let got = parse_run_command_exit(text, 9, "cid");
        let exp = &case["expect"];
        if let Some(n) = exp.as_i64() {
            with_code += 1;
            let code = i32::try_from(n).unwrap_or_else(|_| panic!("case {name}: out of i32: {n}"));
            assert_eq!(got, Ok(CommandExitStatus::ExitCode(code)), "case {name}");
        } else if exp.is_null() {
            without += 1;
            assert_eq!(got, Ok(CommandExitStatus::MissingExitCode), "case {name}");
        } else if exp.as_str() == Some("invalid") {
            invalid += 1;
            let raw_line = case["raw_line"]
                .as_str()
                .unwrap_or_else(|| panic!("case {name}: missing raw_line"))
                .to_string();
            assert_eq!(
                got,
                Err(StepDecoderError::InvalidExitCode {
                    step_idx: 9,
                    call_id: "cid".into(),
                    raw_line,
                }),
                "case {name}"
            );
        } else {
            panic!("case {name}: unexpected expect value: {exp}");
        }
    }
    assert!(
        with_code >= 15 && without >= 15 && invalid >= 1,
        "{with_code}/{without}/{invalid}"
    );
}

#[test]
fn duration971_real_outputs() {
    let fx = read_json("fixtures/duration971_real.json");
    let outputs = fx["outputs"].as_array().expect("outputs");
    assert_eq!(outputs.len(), 10);
    let mut codes = std::collections::BTreeSet::new();
    for o in outputs {
        let name = format!(
            "{} шаг {}",
            o["session"].as_str().expect("session"),
            o["step_idx"]
        );
        let text = o["text"].as_str().expect("text");
        let exit = i32::try_from(o["exit"].as_i64().expect("exit")).expect("i32");
        codes.insert(exit);
        assert_eq!(
            parse_run_command_exit(text, 9, "cid"),
            Ok(CommandExitStatus::ExitCode(exit)),
            "{name}"
        );
    }
    assert_eq!(codes.into_iter().collect::<Vec<_>>(), vec![0, 1]);
}
