use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU32, Ordering};

use antigravity_inspector_lib::domain::StepType;
use antigravity_inspector_lib::engine::db_reader::read_session_db;
use antigravity_inspector_lib::engine::logs_reader::{
    latest_by_step_index, read_task_logs_dir, read_transcript_jsonl, DataOrigin, LogsReaderError,
    TranscriptEntry, TranscriptSource, TranscriptStatus, TranscriptStepType,
};
use antigravity_inspector_lib::engine::step_decoder::decode_steps;
use serde_json::{json, Value};

// Эталоны этого файла получены НЕЗАВИСИМО от Rust-кода:
// - tests/fixtures/logs_golden.json сгенерирован Python-скриптом (json.loads по строкам + чтение файлов)
//   прямо из реальных файлов tests/fixtures/antigravity_logs/;
// - сверка с .db делается через уже принятые декодеры (db_reader, decode_steps);
// - синтетические файлы собраны вручную (см. хелперы ниже).

const ROOT_ID: &str = "7363ff4a-5f34-40b5-85c8-0b899c254816";
const SESSIONS: [&str; 6] = [
    "1641be95-b9a3-48c2-8b8f-2b57efce3ab5",
    "4e1543fd-4ce5-4034-8430-ae487152a9f7",
    ROOT_ID,
    "809fe23d-dde9-4f82-b1d0-bb1fd5a48bff",
    "a82eeb88-6993-4ddc-b480-60184910fb1b",
    "f9c94f6c-6520-4766-a10f-9340f645b258",
];

fn tests_dir() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .expect("parent")
        .join("tests")
}

fn logs_root() -> PathBuf {
    tests_dir().join("fixtures/antigravity_logs")
}

fn transcript_path(id: &str, file: &str) -> PathBuf {
    logs_root()
        .join(id)
        .join(".system_generated/logs")
        .join(file)
}

fn tasks_dir(id: &str) -> PathBuf {
    logs_root().join(id).join(".system_generated/tasks")
}

fn golden() -> Value {
    serde_json::from_str(
        &fs::read_to_string(tests_dir().join("fixtures/logs_golden.json")).expect("golden"),
    )
    .expect("golden json")
}

fn source_str(s: &TranscriptSource) -> String {
    match s {
        TranscriptSource::UserExplicit => "USER_EXPLICIT".into(),
        TranscriptSource::Model => "MODEL".into(),
        TranscriptSource::System => "SYSTEM".into(),
        TranscriptSource::SystemSdk => "SYSTEM_SDK".into(),
        TranscriptSource::Unknown(v) => format!("?{v}"),
    }
}

fn type_str(s: &TranscriptStepType) -> String {
    match s {
        TranscriptStepType::UserInput => "USER_INPUT".into(),
        TranscriptStepType::PlannerResponse => "PLANNER_RESPONSE".into(),
        TranscriptStepType::Generic => "GENERIC".into(),
        TranscriptStepType::SystemMessage => "SYSTEM_MESSAGE".into(),
        TranscriptStepType::ErrorMessage => "ERROR_MESSAGE".into(),
        TranscriptStepType::Checkpoint => "CHECKPOINT".into(),
        TranscriptStepType::Unknown(v) => format!("?{v}"),
    }
}

fn status_str(s: &TranscriptStatus) -> String {
    match s {
        TranscriptStatus::Done => "DONE".into(),
        TranscriptStatus::Running => "RUNNING".into(),
        TranscriptStatus::Error => "ERROR".into(),
        TranscriptStatus::Invalid => "INVALID".into(),
        TranscriptStatus::Unknown(v) => format!("?{v}"),
    }
}

fn sig(text: &Option<String>) -> Value {
    match text {
        None => Value::Null,
        Some(s) => {
            let chars: Vec<char> = s.chars().collect();
            let head: String = chars.iter().take(40).collect();
            let tail: String = chars[chars.len().saturating_sub(40)..].iter().collect();
            json!({"chars": chars.len(), "bytes": s.len(), "head": head, "tail": tail})
        }
    }
}

fn read_ok(path: &Path) -> Vec<TranscriptEntry> {
    let report = read_transcript_jsonl(path).unwrap_or_else(|e| panic!("{}: {e}", path.display()));
    assert_eq!(report.truncated_final_line, None, "{}", path.display());
    report.entries
}

// ---------- синтетические файлы ----------

static COUNTER: AtomicU32 = AtomicU32::new(0);

struct TempDir(PathBuf);

impl TempDir {
    fn new(tag: &str) -> Self {
        let n = COUNTER.fetch_add(1, Ordering::SeqCst);
        let dir = std::env::temp_dir().join(format!(
            "agi_logs_test_{}_{}_{}",
            std::process::id(),
            tag,
            n
        ));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).expect("mkdir");
        TempDir(dir)
    }
    fn path(&self) -> &Path {
        &self.0
    }
    fn file(&self, name: &str, bytes: &[u8]) -> PathBuf {
        let p = self.0.join(name);
        fs::write(&p, bytes).expect("write");
        p
    }
}

impl Drop for TempDir {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.0);
    }
}

const OK_LINE: &str = r#"{"step_index":0,"source":"MODEL","type":"GENERIC","status":"DONE","created_at":"2026-10-17T23:00:07Z"}"#;

fn line(step: i64) -> String {
    format!(
        r#"{{"step_index":{step},"source":"MODEL","type":"GENERIC","status":"DONE","created_at":"2026-10-17T23:00:07Z"}}"#
    )
}

fn read_text(
    text: &str,
) -> Result<antigravity_inspector_lib::engine::logs_reader::TranscriptReport, LogsReaderError> {
    let dir = TempDir::new("t");
    let p = dir.file("t.jsonl", text.as_bytes());
    read_transcript_jsonl(&p)
}

fn read_bytes(
    bytes: &[u8],
) -> Result<antigravity_inspector_lib::engine::logs_reader::TranscriptReport, LogsReaderError> {
    let dir = TempDir::new("b");
    let p = dir.file("t.jsonl", bytes);
    read_transcript_jsonl(&p)
}

// ---------- реальные данные ----------

// 1
#[test]
fn logs_reader_transcripts_match_golden() {
    let g = golden();
    let transcripts = g["transcripts"].as_object().expect("transcripts");
    assert_eq!(transcripts.len(), 7);
    let mut total = 0;
    for (rel, want) in transcripts {
        let path = logs_root().join(rel);
        let got = read_ok(&path);
        let want = want.as_array().expect("array");
        assert_eq!(got.len(), want.len(), "{rel}: entries");
        for (g, e) in want.iter().zip(got.iter()) {
            let ctx = format!("{rel} line {}", e.line_number);
            assert_eq!(g["line_number"], e.line_number, "{ctx}");
            assert_eq!(g["step_index"], e.step_index, "{ctx}");
            assert_eq!(g["source"], source_str(&e.source), "{ctx}");
            assert_eq!(g["type"], type_str(&e.step_type), "{ctx}");
            assert_eq!(g["status"], status_str(&e.status), "{ctx}");
            assert_eq!(g["created_at"], e.created_at.as_str(), "{ctx}");
            assert_eq!(g["content"], sig(&e.content), "{ctx} content");
            assert_eq!(g["thinking"], sig(&e.thinking), "{ctx} thinking");
            assert_eq!(g["error"], sig(&e.error), "{ctx} error");
            let calls: Vec<Value> = e
                .tool_calls
                .iter()
                .map(|c| json!({"name": c.name, "args": Value::Object(c.args.clone())}))
                .collect();
            assert_eq!(g["tool_calls"], Value::Array(calls), "{ctx} tool_calls");
            assert_eq!(g["input_tokens"], json!(e.input_tokens), "{ctx}");
            assert_eq!(g["cache_read_tokens"], json!(e.cache_read_tokens), "{ctx}");
            assert_eq!(g["output_tokens"], json!(e.output_tokens), "{ctx}");
            let media: Vec<Value> = e
                .media
                .iter()
                .map(|m| json!({"mime_type": m.mime_type, "uri": m.uri}))
                .collect();
            assert_eq!(g["media"], Value::Array(media), "{ctx} media");
            assert_eq!(g["truncated_fields"], json!(e.truncated_fields), "{ctx}");
            assert_eq!(e.origin, DataOrigin::TranscriptJsonl, "{ctx}");
        }
        total += got.len();
    }
    assert_eq!(total, 103 + 103 + 6 + 4 + 6 + 14 + 8);
}

// 2
#[test]
fn logs_reader_transcripts_agree_with_sqlite_decoder() {
    for id in SESSIONS {
        let db = read_session_db(&tests_dir().join(format!("fixtures/antigravity/{id}.db")))
            .expect("db");
        let steps = decode_steps(&db.steps).unwrap_or_else(|e| panic!("{id}: {e}"));
        let entries = read_ok(&transcript_path(id, "transcript_full.jsonl"));
        assert_eq!(entries.len(), steps.len(), "{id}: number of steps");
        for (i, (e, s)) in entries.iter().zip(steps.iter()).enumerate() {
            let ctx = format!("{id} step {}", s.idx);
            assert_eq!(e.step_index, s.idx, "{ctx}");
            assert_eq!(e.step_index, i as i64, "{ctx}");
            assert_eq!(e.line_number, i + 1, "{ctx}");
            let want_type = match s.step_type {
                StepType::UserPrompt => TranscriptStepType::UserInput,
                StepType::ModelTurn => TranscriptStepType::PlannerResponse,
                StepType::ToolResult => TranscriptStepType::Generic,
                StepType::IncomingMessage => TranscriptStepType::SystemMessage,
                StepType::Unknown(_) => panic!("{ctx}: unexpected step type"),
            };
            assert_eq!(e.step_type, want_type, "{ctx}");
            if s.step_type == StepType::ModelTurn {
                assert_eq!(e.thinking, s.thoughts, "{ctx}: thoughts");
                assert_eq!(e.content, s.final_response, "{ctx}: final response");
                assert_eq!(e.tool_calls.len(), s.tool_calls.len(), "{ctx}: calls");
                for (a, b) in e.tool_calls.iter().zip(s.tool_calls.iter()) {
                    assert_eq!(a.name, b.tool_name, "{ctx}");
                    assert_eq!(a.args, b.arguments, "{ctx}");
                }
                assert!(
                    e.input_tokens.is_some()
                        && e.output_tokens.is_some()
                        && e.cache_read_tokens.is_some(),
                    "{ctx}"
                );
            }
            if let Some(r) = &s.tool_result {
                // статус синхронных результатов совпадает; фоновые задачи в транскрипте «застывают»
                let text_matches = e.content.as_deref().is_some_and(|c| c.ends_with(&r.text));
                let background = matches!(e.status, TranscriptStatus::Running);
                assert!(
                    text_matches || background || e.error.is_some(),
                    "{ctx}: result text"
                );
            }
        }
    }
}

// 3
#[test]
fn logs_reader_root_transcript_exact_facts() {
    let entries = read_ok(&transcript_path(ROOT_ID, "transcript_full.jsonl"));
    assert_eq!(entries.len(), 103);
    let by_status = |st: TranscriptStatus| entries.iter().filter(|e| e.status == st).count();
    assert_eq!(by_status(TranscriptStatus::Done), 92);
    assert_eq!(by_status(TranscriptStatus::Error), 7);
    assert_eq!(by_status(TranscriptStatus::Running), 4);
    let running: Vec<i64> = entries
        .iter()
        .filter(|e| e.status == TranscriptStatus::Running)
        .map(|e| e.step_index)
        .collect();
    assert_eq!(running, vec![51, 55, 91, 92]);
    let errors: Vec<i64> = entries
        .iter()
        .filter(|e| e.status == TranscriptStatus::Error)
        .map(|e| e.step_index)
        .collect();
    assert_eq!(errors, vec![53, 59, 60, 70, 73, 75, 77]);
    for e in entries
        .iter()
        .filter(|e| e.status == TranscriptStatus::Error)
    {
        assert!(
            e.error.as_deref().is_some_and(|t| !t.is_empty()),
            "step {}",
            e.step_index
        );
    }
    assert!(entries.iter().all(|e| e.truncated_fields.is_empty()));

    let e0 = &entries[0];
    assert_eq!(
        (e0.source.clone(), e0.step_type.clone()),
        (
            TranscriptSource::UserExplicit,
            TranscriptStepType::UserInput
        )
    );
    assert!(e0
        .content
        .as_deref()
        .unwrap()
        .starts_with("<USER_REQUEST>\nЭто тестовая сессия"));
    assert_eq!(e0.created_at, "2026-10-17T23:00:07Z");

    let e1 = &entries[1];
    assert_eq!(e1.step_type, TranscriptStepType::PlannerResponse);
    assert_eq!(
        (e1.input_tokens, e1.cache_read_tokens, e1.output_tokens),
        (Some(25223), Some(0), Some(1500))
    );
    assert_eq!(e1.tool_calls.len(), 2);
    assert_eq!(e1.tool_calls[0].name, "view_file");
    assert_eq!(
        e1.tool_calls[0].args["AbsolutePath"],
        "f:\\AI\\Antigravity\\PROJECT_RULES.md"
    );

    // шаг 2: вывод view_file начинается со строк Created At / Completed At, затем заголовок файла
    let e2 = &entries[2];
    let c2 = e2.content.as_deref().unwrap();
    assert!(c2.starts_with("Created At: 2026-10-18T01:00:17+02:00\nCompleted At: 2026-10-18T01:00:17+02:00\nFile Path: `file:///f:/AI/Antigravity/PROJECT_RULES.md`\nTotal Lines: 154\n"));

    // шаг 51: фоновая команда «застыла» на RUNNING, тогда как в .db она уже отменена
    let e51 = &entries[51];
    assert_eq!(e51.status, TranscriptStatus::Running);
    assert!(e51.content.as_deref().unwrap().contains("Tool is running as a background task with task id: 7363ff4a-5f34-40b5-85c8-0b899c254816/task-51"));

    // шаги 59 и 60: текст ошибки в поле error, в content — с префиксом
    for idx in [59usize, 60] {
        let e = &entries[idx];
        assert_eq!(e.status, TranscriptStatus::Error);
        assert!(e
            .error
            .as_deref()
            .unwrap()
            .starts_with("declaring permissions: cortex tool "));
        assert!(e
            .content
            .as_deref()
            .unwrap()
            .contains("Encountered error in step execution: declaring permissions"));
    }

    // шаг 93: вложение-картинка
    let e93 = &entries[93];
    assert_eq!(e93.media.len(), 1);
    assert_eq!(e93.media[0].mime_type, "image/png");
    assert!(e93.media[0]
        .uri
        .ends_with("/.tempmediaStorage/media_1792278718148_11459fd1.png"));
    assert_eq!(entries.iter().filter(|e| !e.media.is_empty()).count(), 1);

    // последний шаг — итоговый ответ модели с мыслями
    let last = entries.last().unwrap();
    assert_eq!(
        (last.step_index, last.step_type.clone()),
        (102, TranscriptStepType::PlannerResponse)
    );
    assert_eq!(last.thinking.as_ref().unwrap().len(), 1806);
    assert_eq!(last.content.as_ref().unwrap().len(), 9783);
}

// 4
#[test]
fn logs_reader_compact_transcript_exposes_truncated_fields() {
    let compact = read_ok(&transcript_path(ROOT_ID, "transcript.jsonl"));
    let full = read_ok(&transcript_path(ROOT_ID, "transcript_full.jsonl"));
    assert_eq!(compact.len(), 103);
    let marked: Vec<(i64, Vec<String>)> = compact
        .iter()
        .filter(|e| !e.truncated_fields.is_empty())
        .map(|e| (e.step_index, e.truncated_fields.clone()))
        .collect();
    assert_eq!(marked.len(), 8);
    let count = |name: &str| {
        marked
            .iter()
            .filter(|(_, f)| f == &vec![name.to_string()])
            .count()
    };
    assert_eq!(
        (count("content"), count("thinking"), count("tool_calls")),
        (5, 2, 1)
    );
    // у урезанного шага поле действительно короче, чем в полной версии; у остальных — то же самое
    let e2c = compact[2].content.as_ref().unwrap();
    let e2f = full[2].content.as_ref().unwrap();
    assert_eq!(compact[2].truncated_fields, vec!["content".to_string()]);
    assert!(e2c.len() < e2f.len());
    for (c, f) in compact.iter().zip(full.iter()) {
        assert_eq!(c.step_index, f.step_index);
        if c.truncated_fields.is_empty() {
            assert_eq!(c.content, f.content, "step {}", c.step_index);
            assert_eq!(c.thinking, f.thinking, "step {}", c.step_index);
        }
    }
}

// 5
#[test]
fn logs_reader_task_logs_match_real_files() {
    let logs = read_task_logs_dir(&tasks_dir(ROOT_ID)).expect("tasks");
    assert_eq!(
        logs.keys().copied().collect::<Vec<_>>(),
        vec![51, 55, 91, 92]
    );
    let g = golden();
    let want = g["task_logs"].as_object().expect("task_logs");
    assert_eq!(want.len(), 4);
    for (rel, w) in want {
        let n: i64 = rel
            .rsplit('/')
            .next()
            .unwrap()
            .trim_start_matches("task-")
            .trim_end_matches(".log")
            .parse()
            .unwrap();
        let t = &logs[&n];
        assert_eq!(t.task_step_idx, n);
        assert_eq!(t.file_name, format!("task-{n}.log"));
        assert_eq!(t.origin, DataOrigin::SubagentTaskLog);
        assert_eq!(w["byte_len"], t.byte_len, "{rel}");
        assert_eq!(w["text"], t.content.as_str(), "{rel}");
    }
    assert_eq!(logs[&55].content, "");
    assert_eq!(logs[&55].byte_len, 0);
    assert_eq!(logs[&51].byte_len, 1254);
    assert!(logs[&51].content.contains("\r\n"));
    assert!(logs[&51].content.contains('\u{FFFD}'));
    assert!(
        logs[&91].content.ends_with("Timer fired.\n")
            || logs[&91].content.ends_with("Timer fired.")
    );
    assert!(logs[&91]
        .content
        .starts_with("Successfully scheduled one-shot timer.\n"));
    assert!(logs[&92]
        .content
        .starts_with("Successfully scheduled cron job.\nCron Expression: 0 0 1 1 *\n"));
    // у субагентов папки tasks нет — это не ошибка
    for id in SESSIONS.iter().filter(|id| **id != ROOT_ID) {
        assert_eq!(
            read_task_logs_dir(&tasks_dir(id)).expect("absent"),
            Default::default(),
            "{id}"
        );
    }
}

// ---------- синтетика: разбор строк ----------

// 6
#[test]
fn logs_reader_minimal_line_and_defaults() {
    let report = read_text(&format!("{OK_LINE}\n")).expect("ok");
    assert_eq!(report.truncated_final_line, None);
    let e = &report.entries[0];
    assert_eq!(e.origin, DataOrigin::TranscriptJsonl);
    assert_eq!((e.line_number, e.step_index), (1, 0));
    assert_eq!(e.source, TranscriptSource::Model);
    assert_eq!(e.step_type, TranscriptStepType::Generic);
    assert_eq!(e.status, TranscriptStatus::Done);
    assert_eq!(e.created_at, "2026-10-17T23:00:07Z");
    assert!(e.content.is_none() && e.thinking.is_none() && e.error.is_none());
    assert!(e.input_tokens.is_none() && e.cache_read_tokens.is_none() && e.output_tokens.is_none());
    assert!(e.tool_calls.is_empty() && e.media.is_empty() && e.truncated_fields.is_empty());
    // пустой файл — это ноль записей
    let empty = read_text("").expect("empty");
    assert!(empty.entries.is_empty() && empty.truncated_final_line.is_none());
}

// 7
#[test]
fn logs_reader_maps_known_and_unknown_enum_values() {
    let mk = |s: &str, t: &str, st: &str| {
        format!(
            r#"{{"step_index":3,"source":"{s}","type":"{t}","status":"{st}","created_at":"x"}}"#
        )
    };
    let text = [
        mk("USER_EXPLICIT", "USER_INPUT", "DONE"),
        mk("MODEL", "PLANNER_RESPONSE", "RUNNING"),
        mk("SYSTEM", "SYSTEM_MESSAGE", "ERROR"),
        mk("SYSTEM_SDK", "ERROR_MESSAGE", "INVALID"),
        mk("MODEL", "CHECKPOINT", "DONE"),
        mk("ALIEN", "WEIRD", "PAUSED"),
        mk("model", "generic", "done"),
    ]
    .join("\n")
        + "\n";
    let e = read_text(&text).expect("ok").entries;
    assert_eq!(e[0].source, TranscriptSource::UserExplicit);
    assert_eq!(e[0].step_type, TranscriptStepType::UserInput);
    assert_eq!(e[0].status, TranscriptStatus::Done);
    assert_eq!(e[1].source, TranscriptSource::Model);
    assert_eq!(e[1].step_type, TranscriptStepType::PlannerResponse);
    assert_eq!(e[1].status, TranscriptStatus::Running);
    assert_eq!(e[2].source, TranscriptSource::System);
    assert_eq!(e[2].step_type, TranscriptStepType::SystemMessage);
    assert_eq!(e[2].status, TranscriptStatus::Error);
    assert_eq!(e[3].source, TranscriptSource::SystemSdk);
    assert_eq!(e[3].step_type, TranscriptStepType::ErrorMessage);
    assert_eq!(e[3].status, TranscriptStatus::Invalid);
    assert_eq!(e[4].step_type, TranscriptStepType::Checkpoint);
    assert_eq!(e[5].source, TranscriptSource::Unknown("ALIEN".into()));
    assert_eq!(e[5].step_type, TranscriptStepType::Unknown("WEIRD".into()));
    assert_eq!(e[5].status, TranscriptStatus::Unknown("PAUSED".into()));
    // регистр значим: «model» — не MODEL
    assert_eq!(e[6].source, TranscriptSource::Unknown("model".into()));
    assert_eq!(
        e[6].step_type,
        TranscriptStepType::Unknown("generic".into())
    );
    assert_eq!(e[6].status, TranscriptStatus::Unknown("done".into()));
}

// 8
#[test]
fn logs_reader_reads_all_optional_fields_and_ignores_unknown_keys() {
    let text = r#"{"step_index":7,"source":"MODEL","type":"PLANNER_RESPONSE","status":"DONE","created_at":"2026-10-17T23:00:07Z","content":"ответ","thinking":"мысль","error":"err","input_tokens":10,"cache_read_tokens":20,"output_tokens":30,"tool_calls":[{"name":"a","args":{"x":1}},{"name":"b","args":{}}],"media":[{"mime_type":"image/png","uri":"u1"},{"mime_type":"image/jpeg","uri":"u2"}],"truncated_fields":["content","thinking"],"future_field":{"a":[1,2]}}
"#;
    let e = &read_text(text).expect("ok").entries[0];
    assert_eq!(e.step_index, 7);
    assert_eq!(e.content.as_deref(), Some("ответ"));
    assert_eq!(e.thinking.as_deref(), Some("мысль"));
    assert_eq!(e.error.as_deref(), Some("err"));
    assert_eq!(
        (e.input_tokens, e.cache_read_tokens, e.output_tokens),
        (Some(10), Some(20), Some(30))
    );
    assert_eq!(e.tool_calls.len(), 2);
    assert_eq!(
        (
            e.tool_calls[0].name.as_str(),
            e.tool_calls[0].args["x"].clone()
        ),
        ("a", json!(1))
    );
    assert!(e.tool_calls[1].args.is_empty());
    assert_eq!(e.media.len(), 2);
    assert_eq!(
        (e.media[1].mime_type.as_str(), e.media[1].uri.as_str()),
        ("image/jpeg", "u2")
    );
    assert_eq!(
        e.truncated_fields,
        vec!["content".to_string(), "thinking".to_string()]
    );
    // пустая строка в content допустима и отличается от отсутствия
    let e = &read_text(&format!(
        "{}\n",
        OK_LINE.replace("}", r#","content":"","input_tokens":0}"#)
    ))
    .unwrap()
    .entries[0];
    assert_eq!(e.content.as_deref(), Some(""));
    assert_eq!(e.input_tokens, Some(0));
    // максимальный u64 в токенах и максимальный i64 в step_index
    let e = &read_text(&format!(
        "{}\n",
        OK_LINE.replace(
            r#""step_index":0"#,
            r#""step_index":9223372036854775807,"output_tokens":18446744073709551615"#
        )
    ))
    .unwrap()
    .entries[0];
    assert_eq!((e.step_index, e.output_tokens), (i64::MAX, Some(u64::MAX)));
}

// 9
#[test]
fn logs_reader_handles_unterminated_final_line() {
    // обрезанный JSON в конце: записи до него сохраняются, обрезок возвращается отдельно
    let cut = &line(1)[..30];
    let report = read_text(&format!("{}\n{cut}", line(0))).expect("ok");
    assert_eq!(report.entries.len(), 1);
    assert_eq!(report.entries[0].step_index, 0);
    assert_eq!(report.truncated_final_line.as_deref(), Some(cut));
    // последняя строка без \n, но целая — обычная запись
    let report = read_text(&format!("{}\n{}", line(0), line(1))).expect("ok");
    assert_eq!(report.entries.len(), 2);
    assert_eq!(report.entries[1].line_number, 2);
    assert_eq!(report.truncated_final_line, None);
    // файл целиком состоит из обрезка
    let report = read_text(&line(5)[..10]).expect("ok");
    assert!(report.entries.is_empty());
    assert_eq!(report.truncated_final_line.as_deref(), Some(&line(5)[..10]));
    // обрыв посередине многобайтового символа в конце файла
    let mut bytes = format!("{}\n", line(0)).into_bytes();
    bytes.extend_from_slice(br#"{"step_index":1,"content":""#);
    bytes.extend_from_slice(&"Ж".as_bytes()[..1]);
    let report = read_bytes(&bytes).expect("ok");
    assert_eq!(report.entries.len(), 1);
    assert!(report
        .truncated_final_line
        .as_deref()
        .unwrap()
        .starts_with(r#"{"step_index":1,"content":""#));
    // последняя строка из одних пробелов без \n — тоже обрезок, а не EmptyLine (пустой только завершённый \n)
    let report = read_text(&format!("{}\n   ", line(0))).expect("ok");
    assert_eq!(report.entries.len(), 1);
    assert_eq!(report.truncated_final_line.as_deref(), Some("   "));
    // та же битая строка, но завершённая \n — это ошибка, а не обрезок
    match read_text(&format!("{}\n{cut}\n", line(0))) {
        Err(LogsReaderError::InvalidJsonLine { line_number: 2, .. }) => {}
        other => panic!("expected InvalidJsonLine at line 2, got {other:?}"),
    }
}

// 10
#[test]
fn logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers() {
    // пустая строка в середине
    match read_text(&format!("{}\n\n{}\n", line(0), line(1))) {
        Err(LogsReaderError::EmptyLine { line_number: 2, .. }) => {}
        other => panic!("{other:?}"),
    }
    // строка из пробелов
    match read_text(&format!("{}\n   \n", line(0))) {
        Err(LogsReaderError::EmptyLine { line_number: 2, .. }) => {}
        other => panic!("{other:?}"),
    }
    // лишний перевод строки в конце файла
    match read_text(&format!("{}\n\n", line(0))) {
        Err(LogsReaderError::EmptyLine { line_number: 2, .. }) => {}
        other => panic!("{other:?}"),
    }
    // файл из одного перевода строки
    match read_text("\n") {
        Err(LogsReaderError::EmptyLine { line_number: 1, .. }) => {}
        other => panic!("{other:?}"),
    }
    // битый JSON в середине и в последней завершённой строке
    match read_text(&format!("{}\n{{oops}}\n{}\n", line(0), line(2))) {
        Err(LogsReaderError::InvalidJsonLine { line_number: 2, .. }) => {}
        other => panic!("{other:?}"),
    }
    match read_text(&format!("{}\n{}\n{{\"a\":\n", line(0), line(1))) {
        Err(LogsReaderError::InvalidJsonLine { line_number: 3, .. }) => {}
        other => panic!("{other:?}"),
    }
    // невалидный UTF-8 в завершённой строке (в середине и в последней)
    let mut mid = format!("{}\n", line(0)).into_bytes();
    mid.extend_from_slice(&[b'{', 0xFF, 0xFE, b'}', b'\n']);
    mid.extend_from_slice(format!("{}\n", line(2)).as_bytes());
    match read_bytes(&mid) {
        Err(LogsReaderError::InvalidUtf8 {
            line_number: Some(2),
            ..
        }) => {}
        other => panic!("{other:?}"),
    }
    let mut last = format!("{}\n", line(0)).into_bytes();
    last.extend_from_slice(&[0xC3, 0x28, b'\n']);
    match read_bytes(&last) {
        Err(LogsReaderError::InvalidUtf8 {
            line_number: Some(2),
            ..
        }) => {}
        other => panic!("{other:?}"),
    }
    // ошибка в записи после обрезка невозможна: обрезок всегда последний
    let ok = read_text(&format!("{}\n{}\n{}", line(0), line(1), &line(2)[..5])).expect("ok");
    assert_eq!(ok.entries.len(), 2);
}

// 11
#[test]
fn logs_reader_rejects_missing_and_mistyped_fields() {
    #[derive(Debug)]
    enum Want {
        Missing(&'static str),
        Type(&'static str),
        NotObject,
        Negative(i64),
    }
    let base = |extra: &str| -> String {
        format!(
            r#"{{"step_index":4,"source":"MODEL","type":"GENERIC","status":"DONE","created_at":"t"{extra}}}"#
        )
    };
    let without = |key: &str| -> String {
        let mut v: Value = serde_json::from_str(&base("")).unwrap();
        v.as_object_mut().unwrap().remove(key);
        v.to_string()
    };
    let with = |key: &str, value: &str| -> String {
        let mut v: Value = serde_json::from_str(&base("")).unwrap();
        v.as_object_mut()
            .unwrap()
            .insert(key.to_string(), serde_json::from_str(value).unwrap());
        v.to_string()
    };
    let cases: Vec<(String, Want)> = vec![
        ("[1,2]".into(), Want::NotObject),
        ("5".into(), Want::NotObject),
        ("\"str\"".into(), Want::NotObject),
        ("null".into(), Want::NotObject),
        (without("step_index"), Want::Missing("step_index")),
        (without("source"), Want::Missing("source")),
        (without("type"), Want::Missing("type")),
        (without("status"), Want::Missing("status")),
        (without("created_at"), Want::Missing("created_at")),
        (with("step_index", "\"5\""), Want::Type("step_index")),
        (with("step_index", "5.5"), Want::Type("step_index")),
        (with("step_index", "null"), Want::Type("step_index")),
        (
            with("step_index", "18446744073709551615"),
            Want::Type("step_index"),
        ),
        (with("step_index", "-1"), Want::Negative(-1)),
        (
            with("step_index", "-9223372036854775808"),
            Want::Negative(i64::MIN),
        ),
        (with("source", "1"), Want::Type("source")),
        (with("type", "null"), Want::Type("type")),
        (with("status", "true"), Want::Type("status")),
        (with("created_at", "123"), Want::Type("created_at")),
        (with("content", "null"), Want::Type("content")),
        (with("content", "5"), Want::Type("content")),
        (with("thinking", "[]"), Want::Type("thinking")),
        (with("error", "{}"), Want::Type("error")),
        (with("input_tokens", "-1"), Want::Type("input_tokens")),
        (with("input_tokens", "1.5"), Want::Type("input_tokens")),
        (with("input_tokens", "\"7\""), Want::Type("input_tokens")),
        (
            with("cache_read_tokens", "null"),
            Want::Type("cache_read_tokens"),
        ),
        (with("output_tokens", "-5"), Want::Type("output_tokens")),
        (with("tool_calls", "{}"), Want::Type("tool_calls")),
        (with("tool_calls", "null"), Want::Type("tool_calls")),
        (with("tool_calls", "[1]"), Want::Type("tool_calls")),
        (
            with("tool_calls", "[{\"name\":\"a\"}]"),
            Want::Type("tool_calls"),
        ),
        (
            with("tool_calls", "[{\"args\":{}}]"),
            Want::Type("tool_calls"),
        ),
        (
            with("tool_calls", "[{\"name\":1,\"args\":{}}]"),
            Want::Type("tool_calls"),
        ),
        (
            with("tool_calls", "[{\"name\":\"a\",\"args\":[]}]"),
            Want::Type("tool_calls"),
        ),
        (
            with("tool_calls", "[{\"name\":\"a\",\"args\":\"{}\"}]"),
            Want::Type("tool_calls"),
        ),
        (with("media", "\"x\""), Want::Type("media")),
        (
            with("media", "[{\"mime_type\":\"a\"}]"),
            Want::Type("media"),
        ),
        (with("media", "[{\"uri\":\"a\"}]"), Want::Type("media")),
        (
            with("media", "[{\"mime_type\":1,\"uri\":\"a\"}]"),
            Want::Type("media"),
        ),
        (with("media", "[\"a\"]"), Want::Type("media")),
        (
            with("truncated_fields", "\"content\""),
            Want::Type("truncated_fields"),
        ),
        (
            with("truncated_fields", "[1]"),
            Want::Type("truncated_fields"),
        ),
    ];
    for (text, want) in cases {
        // ошибка должна указывать на строку 3 (две корректные строки перед ней)
        let input = format!("{}\n{}\n{text}\n", line(0), line(1));
        let got = read_text(&input);
        match (&want, got) {
            (
                Want::Missing(f),
                Err(LogsReaderError::MissingField {
                    line_number: 3,
                    field,
                    ..
                }),
            ) => assert_eq!(f, &field, "{text}"),
            (
                Want::Type(f),
                Err(LogsReaderError::InvalidFieldType {
                    line_number: 3,
                    field,
                    ..
                }),
            ) => assert_eq!(f, &field, "{text}"),
            (Want::NotObject, Err(LogsReaderError::LineNotObject { line_number: 3, .. })) => {}
            (
                Want::Negative(n),
                Err(LogsReaderError::NegativeStepIndex {
                    line_number: 3,
                    step_index,
                    ..
                }),
            ) => assert_eq!(n, &step_index, "{text}"),
            (w, g) => panic!("{text}: want {w:?}, got {g:?}"),
        }
    }
    // такая же ошибка в единственной строке без \n: целый, но неполный объект — не «обрезок»
    match read_text(&without("created_at")) {
        Err(LogsReaderError::MissingField {
            line_number: 1,
            field: "created_at",
            ..
        }) => {}
        other => panic!("{other:?}"),
    }
}

// 12
#[test]
fn logs_reader_errors_carry_the_path_and_file_problems() {
    let dir = TempDir::new("paths");
    let p = dir.file("bad.jsonl", format!("{}\n[]\n", line(0)).as_bytes());
    match read_transcript_jsonl(&p) {
        Err(LogsReaderError::LineNotObject {
            path,
            line_number: 2,
        }) => assert_eq!(path, p.display().to_string()),
        other => panic!("{other:?}"),
    }
    let missing = dir.path().join("nope.jsonl");
    assert_eq!(
        read_transcript_jsonl(&missing),
        Err(LogsReaderError::NotFound {
            path: missing.display().to_string()
        })
    );
    // каталог вместо файла — ошибка ввода-вывода, не «не найдено»
    match read_transcript_jsonl(dir.path()) {
        Err(LogsReaderError::Io { path, .. }) => assert_eq!(path, dir.path().display().to_string()),
        other => panic!("{other:?}"),
    }
}

// 13
#[test]
fn logs_reader_latest_by_step_index_prefers_last_entry() {
    assert!(latest_by_step_index(&[]).is_empty());
    let text = [
        r#"{"step_index":5,"source":"MODEL","type":"GENERIC","status":"RUNNING","created_at":"a"}"#,
        r#"{"step_index":2,"source":"MODEL","type":"GENERIC","status":"DONE","created_at":"b"}"#,
        r#"{"step_index":5,"source":"MODEL","type":"GENERIC","status":"DONE","created_at":"c"}"#,
        r#"{"step_index":5,"source":"MODEL","type":"GENERIC","status":"ERROR","created_at":"d"}"#,
        r#"{"step_index":9,"source":"MODEL","type":"GENERIC","status":"DONE","created_at":"e"}"#,
    ]
    .join("\n")
        + "\n";
    let report = read_text(&text).expect("ok");
    assert_eq!(report.entries.len(), 5);
    let latest = latest_by_step_index(&report.entries);
    assert_eq!(latest.keys().copied().collect::<Vec<_>>(), vec![2, 5, 9]);
    assert_eq!(latest[&5].created_at, "d");
    assert_eq!(latest[&5].status, TranscriptStatus::Error);
    assert_eq!(latest[&5].line_number, 4);
    assert_eq!(latest[&2].created_at, "b");
    // читатель сам ничего не склеивает: все 5 строк на месте и по порядку файла
    assert_eq!(
        report
            .entries
            .iter()
            .map(|e| e.line_number)
            .collect::<Vec<_>>(),
        vec![1, 2, 3, 4, 5]
    );
}

// ---------- логи задач ----------

// 14
#[test]
fn logs_reader_task_logs_names_and_contents() {
    let dir = TempDir::new("tasks");
    dir.file("task-0.log", b"zero");
    dir.file("task-7.log", "é".as_bytes());
    dir.file("task-10.log", b"");
    dir.file("task-9223372036854775807.log", b"max");
    let logs = read_task_logs_dir(dir.path()).expect("ok");
    assert_eq!(
        logs.keys().copied().collect::<Vec<_>>(),
        vec![0, 7, 10, i64::MAX]
    );
    assert_eq!(logs[&7].content, "é");
    assert_eq!(logs[&7].byte_len, 2);
    assert_eq!(logs[&10].byte_len, 0);
    assert_eq!(logs[&0].file_name, "task-0.log");
    assert_eq!(logs[&i64::MAX].task_step_idx, i64::MAX);
    assert!(logs
        .values()
        .all(|t| t.origin == DataOrigin::SubagentTaskLog));
    // пустой каталог и отсутствующий каталог — пустой результат
    let empty = TempDir::new("empty");
    assert!(read_task_logs_dir(empty.path()).expect("ok").is_empty());
    assert!(read_task_logs_dir(&empty.path().join("absent"))
        .expect("ok")
        .is_empty());
}

// 15
#[test]
fn logs_reader_task_logs_reject_unexpected_entries() {
    let bad_names = [
        "task-.log",
        "task-a.log",
        "task-01.log",
        "task-00.log",
        "task-1.txt",
        "task-1.log.bak",
        "notes.txt",
        "Task-5.log",
        "task--5.log",
        "task-+5.log",
        "task-5 .log",
        "task_5.log",
        "task-5",
        "5.log",
        "task-9223372036854775808.log",
        "task-18446744073709551616.log",
        ".log",
        "task-2.LOG",
    ];
    for name in bad_names {
        let dir = TempDir::new("badname");
        dir.file("task-1.log", b"ok");
        dir.file(name, b"x");
        match read_task_logs_dir(dir.path()) {
            Err(LogsReaderError::InvalidTaskLogFileName { path, file_name }) => {
                assert_eq!(file_name, name);
                assert_eq!(path, dir.path().display().to_string());
            }
            other => panic!("{name}: {other:?}"),
        }
    }
    // подкаталог, даже с «правильным» именем
    let dir = TempDir::new("subdir");
    fs::create_dir(dir.path().join("task-9.log")).expect("mkdir");
    match read_task_logs_dir(dir.path()) {
        Err(LogsReaderError::InvalidTaskLogFileName { file_name, .. }) => {
            assert_eq!(file_name, "task-9.log")
        }
        other => panic!("{other:?}"),
    }
    // невалидный UTF-8 в содержимом
    let dir = TempDir::new("utf8");
    let p = dir.file("task-3.log", &[b'o', b'k', 0xFF]);
    match read_task_logs_dir(dir.path()) {
        Err(LogsReaderError::InvalidUtf8 {
            path,
            line_number: None,
        }) => assert_eq!(path, p.display().to_string()),
        other => panic!("{other:?}"),
    }
    // путь указывает на файл, а не на каталог
    match read_task_logs_dir(&p) {
        Err(LogsReaderError::Io { .. }) => {}
        other => panic!("{other:?}"),
    }
}

// 16
#[test]
fn logs_reader_error_display_exact() {
    let cases: Vec<(LogsReaderError, &str)> = vec![
        (
            LogsReaderError::NotFound { path: "p".into() },
            "file not found: p",
        ),
        (
            LogsReaderError::Io {
                path: "p".into(),
                detail: "boom".into(),
            },
            "I/O error for p: boom",
        ),
        (
            LogsReaderError::InvalidUtf8 {
                path: "p".into(),
                line_number: Some(4),
            },
            "invalid UTF-8 in p at line 4",
        ),
        (
            LogsReaderError::InvalidUtf8 {
                path: "p".into(),
                line_number: None,
            },
            "invalid UTF-8 in p",
        ),
        (
            LogsReaderError::EmptyLine {
                path: "p".into(),
                line_number: 2,
            },
            "empty line in p at line 2",
        ),
        (
            LogsReaderError::InvalidJsonLine {
                path: "p".into(),
                line_number: 3,
                detail: "eof".into(),
            },
            "invalid JSON in p at line 3: eof",
        ),
        (
            LogsReaderError::LineNotObject {
                path: "p".into(),
                line_number: 5,
            },
            "line 5 of p is not a JSON object",
        ),
        (
            LogsReaderError::MissingField {
                path: "p".into(),
                line_number: 6,
                field: "status",
            },
            "missing field 'status' in p at line 6",
        ),
        (
            LogsReaderError::InvalidFieldType {
                path: "p".into(),
                line_number: 7,
                field: "media",
                expected: "an array",
            },
            "field 'media' in p at line 7 must be an array",
        ),
        (
            LogsReaderError::NegativeStepIndex {
                path: "p".into(),
                line_number: 8,
                step_index: -3,
            },
            "negative step_index -3 in p at line 8",
        ),
        (
            LogsReaderError::InvalidTaskLogFileName {
                path: "d".into(),
                file_name: "x.txt".into(),
            },
            "unexpected entry 'x.txt' in task log directory d",
        ),
    ];
    for (err, text) in cases {
        assert_eq!(err.to_string(), text);
    }
    let boxed: Box<dyn std::error::Error> =
        Box::new(LogsReaderError::NotFound { path: "x".into() });
    assert_eq!(boxed.to_string(), "file not found: x");
}
