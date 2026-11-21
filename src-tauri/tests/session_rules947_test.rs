//! Тесты шага 9.47 (п.5 ТЗ): разбор блока `<user_rules>` из `gen_metadata`
//! (`parse_user_rules`, `extract_session_rules`) и проброс `session_rules` в
//! `open_session_db_from_path` и `load_session_details_from_roots`.
//! Реальные базы из `tests/fixtures` открываются строго через копии во временной папке.
//! SYNTHETIC-FIXTURE: синтетические строки `<user_rules>`, `RawGenMetadataRow` и минимальные
//! SQLite-базы для проверки граничных случаев парсера и извлечения;
//! спецификация: docs/tasks/step_9.47_tz.md п.1 и п.5.

use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU32, Ordering};

use antigravity_inspector_lib::domain::RawGenMetadataRow;
use antigravity_inspector_lib::engine::session_rules::{
    extract_session_rules, parse_user_rules, SessionRules,
};
use antigravity_inspector_lib::interfaces::session_ipc::{
    load_session_details_from_roots, open_session_db_from_path, SessionDetailsDto,
};
use serde_json::Value;

const PARENT_ID: &str = "7363ff4a-5f34-40b5-85c8-0b899c254816";
const NO_RULES_ID: &str = "809fe23d-dde9-4f82-b1d0-bb1fd5a48bff";

fn repo_root() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .expect("repo root")
        .to_path_buf()
}

fn fixtures_dir() -> PathBuf {
    repo_root().join("tests").join("fixtures")
}

fn load_session_rules_fixture() -> serde_json::Map<String, Value> {
    let path = fixtures_dir().join("session_rules947.json");
    let raw = fs::read_to_string(&path).unwrap_or_else(|e| panic!("read {}: {e}", path.display()));
    let val: Value =
        serde_json::from_str(&raw).unwrap_or_else(|e| panic!("parse {}: {e}", path.display()));
    val.as_object()
        .expect("session_rules947.json must be a JSON object")
        .clone()
}

static COUNTER: AtomicU32 = AtomicU32::new(0);

struct TempDir(PathBuf);

impl TempDir {
    fn new(tag: &str) -> Self {
        let n = COUNTER.fetch_add(1, Ordering::SeqCst);
        let dir =
            std::env::temp_dir().join(format!("agi_rules947_{}_{}_{}", std::process::id(), tag, n));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).expect("mkdir temp dir");
        TempDir(dir)
    }

    fn path(&self) -> &Path {
        &self.0
    }

    fn conv_dir(&self) -> PathBuf {
        let dir = self.0.join("conversations");
        fs::create_dir_all(&dir).expect("mkdir conversations");
        dir
    }
}

impl Drop for TempDir {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.0);
    }
}

fn path_str(p: &Path) -> String {
    p.to_str().expect("utf-8 temp path").to_string()
}

fn copy_fixture(tmp: &TempDir, src: &Path, dst_name: &str) -> PathBuf {
    let dst = tmp.path().join(dst_name);
    fs::copy(src, &dst)
        .unwrap_or_else(|e| panic!("copy {} -> {}: {e}", src.display(), dst.display()));
    dst
}

fn pb_string(field: u32, payload: &[u8]) -> Vec<u8> {
    let mut out = vec![((field << 3) | 2) as u8, payload.len() as u8];
    out.extend_from_slice(payload);
    out
}

fn make_synthetic_db(path: &Path, cascade_id: &str, gen_rows: &[(i64, Option<&[u8]>)]) {
    let _ = fs::remove_file(path);
    let conn = rusqlite::Connection::open(path).expect("create synthetic db");
    conn.execute_batch(
        "CREATE TABLE trajectory_meta (trajectory_id TEXT, cascade_id TEXT, trajectory_type INT, source INT);
         CREATE TABLE trajectory_metadata_blob (id TEXT PRIMARY KEY, data BLOB);
         CREATE TABLE steps (idx INTEGER PRIMARY KEY, step_type INTEGER NOT NULL, status INTEGER NOT NULL, has_subtrajectory NUMERIC NOT NULL, metadata BLOB, error_details BLOB, permissions BLOB, task_details BLOB, render_info BLOB, step_payload BLOB, step_format INTEGER NOT NULL);
         CREATE TABLE gen_metadata (idx INTEGER PRIMARY KEY, data BLOB, size INTEGER NOT NULL);
         CREATE TABLE executor_metadata (idx INTEGER PRIMARY KEY, data BLOB);",
    )
    .expect("create schema");
    conn.execute(
        "INSERT INTO trajectory_meta VALUES (?1, ?2, 4, 1)",
        rusqlite::params![format!("traj-{cascade_id}"), cascade_id],
    )
    .expect("insert trajectory_meta");
    let mut blob = pb_string(3, b"uuid-rules-947");
    blob.extend(pb_string(6, b"root"));
    conn.execute(
        "INSERT INTO trajectory_metadata_blob VALUES ('main', ?1)",
        rusqlite::params![blob],
    )
    .expect("insert trajectory_metadata_blob");
    for (idx, data) in gen_rows {
        let size = data.map_or(0_i64, |b| b.len() as i64);
        conn.execute(
            "INSERT INTO gen_metadata VALUES (?1, ?2, ?3)",
            rusqlite::params![idx, data, size],
        )
        .expect("insert gen_metadata");
    }
}

fn gen_row(idx: i64, data: Option<Vec<u8>>) -> RawGenMetadataRow {
    let size = data.as_ref().map_or(0_i64, |b| b.len() as i64);
    RawGenMetadataRow { idx, data, size }
}

// ---------- п.5.1: реальные базы через open_session_db_from_path ----------

#[test]
fn r1_every_fixture_db_copy_matches_session_rules947_and_json_key() {
    let expected_map = load_session_rules_fixture();
    assert_eq!(
        expected_map.len(),
        8,
        "session_rules947.json must list 8 fixture DBs"
    );

    let non_null_count = expected_map.values().filter(|v| !v.is_null()).count();
    let null_count = expected_map.values().filter(|v| v.is_null()).count();
    assert_eq!(non_null_count, 6);
    assert_eq!(null_count, 2);

    let tmp = TempDir::new("real_open");
    for (idx, (rel_path, expected_val)) in expected_map.iter().enumerate() {
        let src = repo_root().join(rel_path);
        assert!(src.is_file(), "fixture DB missing: {}", src.display());
        let copy = copy_fixture(&tmp, &src, &format!("fixture_{idx}.db"));

        let dto = open_session_db_from_path(&path_str(&copy))
            .unwrap_or_else(|e| panic!("open_session_db_from_path({rel_path}): {e:?}"));

        let expected_rules: Option<SessionRules> = serde_json::from_value(expected_val.clone())
            .unwrap_or_else(|e| panic!("deserialize expected for {rel_path}: {e}"));
        assert_eq!(
            dto.session_rules, expected_rules,
            "session_rules mismatch for {rel_path}"
        );

        let json_val = serde_json::to_value(&dto).expect("serialize SessionDetailsDto");
        let json_obj = json_val.as_object().expect("DTO JSON must be object");
        assert!(
            json_obj.contains_key("session_rules"),
            "DTO JSON must always contain session_rules key for {rel_path}"
        );
        assert_eq!(
            json_obj.get("session_rules"),
            Some(expected_val),
            "DTO JSON session_rules value mismatch for {rel_path}"
        );

        let roundtrip: SessionDetailsDto =
            serde_json::from_value(json_val).expect("roundtrip SessionDetailsDto");
        assert_eq!(roundtrip.session_rules, expected_rules);
    }
}

#[test]
fn r1b_open_session_db_synthetic_with_and_without_user_rules() {
    let tmp = TempDir::new("synth_open");

    let with_rules_path = tmp.path().join("with_rules.db");
    let block = b"\xff\x00<user_rules>\n<RULE[user_global]>\nbody\n</RULE[user_global]>\nThe following user-defined rules exceeded the rules token budget and were excluded:\n- f:\\proj\\AGENTS.md\nThe following are conditional rules:\n- file:///f:/proj/.agents/rules/arch.md: desc\n</user_rules>\xfe";
    make_synthetic_db(
        &with_rules_path,
        "synth-with-rules",
        &[(0, None), (1, Some(block.as_slice()))],
    );

    let dto_with = open_session_db_from_path(&path_str(&with_rules_path))
        .expect("open synthetic db with user_rules");
    let expected = SessionRules {
        injected: vec!["user_global".to_string()],
        excluded: vec!["f:\\proj\\AGENTS.md".to_string()],
        conditional: vec!["file:///f:/proj/.agents/rules/arch.md".to_string()],
    };
    assert_eq!(dto_with.session_rules, Some(expected.clone()));
    let val_with = serde_json::to_value(&dto_with).expect("serialize with_rules");
    assert_eq!(
        val_with["session_rules"],
        serde_json::to_value(&expected).expect("serialize expected")
    );

    let without_rules_path = tmp.path().join("without_rules.db");
    make_synthetic_db(
        &without_rules_path,
        "synth-without-rules",
        &[(0, Some(b"no block"))],
    );
    let dto_without = open_session_db_from_path(&path_str(&without_rules_path))
        .expect("open synthetic db without user_rules");
    assert_eq!(dto_without.session_rules, None);
    let val_without = serde_json::to_value(&dto_without).expect("serialize without_rules");
    let obj_without = val_without.as_object().expect("json object");
    assert!(obj_without.contains_key("session_rules"));
    assert_eq!(obj_without.get("session_rules"), Some(&Value::Null));
}

// ---------- п.5.2: load_session_details_from_roots ----------

#[test]
fn r2_load_session_details_from_roots_reads_session_rules_for_7363ff4a_and_null_db() {
    let expected_map = load_session_rules_fixture();
    let parent_key = format!("tests/fixtures/antigravity/{PARENT_ID}.db");
    let null_key = format!("tests/fixtures/antigravity/{NO_RULES_ID}.db");

    let expected_parent_val = expected_map
        .get(&parent_key)
        .expect("parent key in session_rules947.json");
    let expected_parent: Option<SessionRules> =
        serde_json::from_value(expected_parent_val.clone()).expect("parse parent expected");
    assert!(
        expected_parent.is_some(),
        "7363ff4a must have non-null session_rules"
    );

    let expected_null_val = expected_map
        .get(&null_key)
        .expect("809fe23d key in session_rules947.json");
    assert!(
        expected_null_val.is_null(),
        "809fe23d must have null session_rules"
    );

    let root = TempDir::new("roots");
    let conv = root.conv_dir();
    fs::copy(
        fixtures_dir()
            .join("antigravity")
            .join(format!("{PARENT_ID}.db")),
        conv.join(format!("{PARENT_ID}.db")),
    )
    .expect("copy 7363ff4a db");
    fs::copy(
        fixtures_dir()
            .join("antigravity")
            .join(format!("{NO_RULES_ID}.db")),
        conv.join(format!("{NO_RULES_ID}.db")),
    )
    .expect("copy 809fe23d db");

    let roots = vec![root.path().to_path_buf()];

    let dto_parent = load_session_details_from_roots(&roots, PARENT_ID)
        .expect("load_session_details_from_roots(7363ff4a)");
    assert_eq!(dto_parent.session_rules, expected_parent);
    let parent_json = serde_json::to_value(&dto_parent).expect("serialize parent dto");
    assert_eq!(parent_json.get("session_rules"), Some(expected_parent_val));

    let dto_null = load_session_details_from_roots(&roots, NO_RULES_ID)
        .expect("load_session_details_from_roots(809fe23d)");
    assert_eq!(dto_null.session_rules, None);
    let null_json = serde_json::to_value(&dto_null).expect("serialize null dto");
    assert!(null_json
        .as_object()
        .expect("object")
        .contains_key("session_rules"));
    assert_eq!(null_json.get("session_rules"), Some(&Value::Null));
}

// ---------- п.5.3: parse_user_rules на синтетике ----------

#[test]
fn r3a_parse_user_rules_tz_example_full_and_crlf() {
    let example_lf = concat!(
        "The following are user-defined rules that you MUST ALWAYS FOLLOW WITHOUT ANY EXCEPTION.\n",
        "<RULE[user_global]>\n",
        "текст ~/.gemini/GEMINI.md\n",
        "</RULE[user_global]>\n",
        "<RULE[f:\\AI\\Verification\\.agents\\rules\\test-evidence.md]>\n",
        "текст правила\n",
        "</RULE[f:\\AI\\Verification\\.agents\\rules\\test-evidence.md]>\n",
        "The following user-defined rules exceeded the rules token budget and were excluded from inline injection. View the file for further instructions when relevant:\n",
        "- f:\\AI\\Verification\\AGENTS.md\n",
        "The following are conditional rules, formatted as: - [absolute path]: [description].\n",
        "The description provides conditions under which the rule applies. If you believe a rule should apply, view the file for further instructions.\n",
        "- file:///f:/AI/Verification/.agents/rules/architecture.md: Архитектура проекта (поток данных)\n",
        "\n",
    );

    let expected = SessionRules {
        injected: vec![
            "user_global".to_string(),
            "f:\\AI\\Verification\\.agents\\rules\\test-evidence.md".to_string(),
        ],
        excluded: vec!["f:\\AI\\Verification\\AGENTS.md".to_string()],
        conditional: vec!["file:///f:/AI/Verification/.agents/rules/architecture.md".to_string()],
    };

    assert_eq!(parse_user_rules(example_lf), expected);

    let example_crlf = example_lf.replace('\n', "\r\n");
    assert_eq!(parse_user_rules(&example_crlf), expected);

    assert_eq!(
        parse_user_rules(""),
        SessionRules {
            injected: vec![],
            excluded: vec![],
            conditional: vec![],
        }
    );
}

#[test]
fn r3b_parse_user_rules_dedup_order_and_short_or_malformed_rule_tags() {
    let text = concat!(
        "<RULE[b]>\n",
        "<RULE[a]>\n",
        "<RULE[b]>\n",
        "<RULE[]>\n",
        "<RULE[x]\n",
        " <RULE[leading_space]>\n",
        "<RULE[z]>\n",
        "The following rules exceeded the rules token budget:\n",
        "- f:\\p\\two.md\n",
        "- f:\\p\\one.md\n",
        "- f:\\p\\two.md\n",
        "The following are conditional rules:\n",
        "- C:\\cond2.md: first desc\n",
        "- C:\\cond1.md: desc\n",
        "- C:\\cond2.md: different desc\n",
    );

    assert_eq!(
        parse_user_rules(text),
        SessionRules {
            injected: vec!["b".to_string(), "a".to_string(), "z".to_string()],
            excluded: vec!["f:\\p\\two.md".to_string(), "f:\\p\\one.md".to_string()],
            conditional: vec!["C:\\cond2.md".to_string(), "C:\\cond1.md".to_string()],
        }
    );
}

#[test]
fn r3c_parse_user_rules_list_state_transitions_and_closing_tags() {
    let text = concat!(
        "- y_before_any_list\n",
        "The following rules exceeded the rules token budget:\n",
        "- kept_excluded.md\n",
        "- \n",
        "-    \t  \n",
        "-no_space_ignored\n",
        "\n",
        "- kept_after_blank.md\n",
        "</RULE[something]>\n",
        "- ignored_after_close_rule.md\n",
        "The following rules exceeded the rules token budget:\n",
        "- before_open_rule.md\n",
        "<RULE[x]>\n",
        "- ignored_after_open_rule.md\n",
        "The following are conditional rules:\n",
        "The description provides conditions.\n",
        "- kept_cond.md: info\n",
        "</RULE[x]>\n",
        "- ignored_after_cond_close.md: info\n",
    );

    assert_eq!(
        parse_user_rules(text),
        SessionRules {
            injected: vec!["x".to_string()],
            excluded: vec![
                "kept_excluded.md".to_string(),
                "kept_after_blank.md".to_string(),
                "before_open_rule.md".to_string(),
            ],
            conditional: vec!["kept_cond.md".to_string()],
        }
    );
}

#[test]
fn r3d_parse_user_rules_colon_split_trim_and_reverse_header_order() {
    let text = concat!(
        "The following are conditional rules:\n",
        "- C:\\no_colon_path.md\n",
        "- C:\\a.md: описание: ещё\n",
        "-    a.md   : d\n",
        "-    : только описание без пути\n",
        "- \n",
        "The following user-defined rules exceeded the rules token budget:\n",
        "- f:\\proj\\AGENTS.md: описание не обрезается\n",
        "-   e.md  \n",
        "-    \n",
    );

    assert_eq!(
        parse_user_rules(text),
        SessionRules {
            injected: vec![],
            excluded: vec![
                "f:\\proj\\AGENTS.md: описание не обрезается".to_string(),
                "e.md".to_string(),
            ],
            conditional: vec![
                "C:\\no_colon_path.md".to_string(),
                "C:\\a.md".to_string(),
                "a.md".to_string(),
            ],
        }
    );
}

// ---------- п.5.4: extract_session_rules на синтетике ----------

#[test]
fn r4a_extract_session_rules_empty_none_and_incomplete_blocks() {
    assert_eq!(extract_session_rules(&[]), None);

    let only_none = vec![gen_row(0, None), gen_row(1, None)];
    assert_eq!(extract_session_rules(&only_none), None);

    let no_tags = vec![gen_row(0, Some(b"plain request metadata".to_vec()))];
    assert_eq!(extract_session_rules(&no_tags), None);

    let only_open = vec![gen_row(
        0,
        Some(b"<user_rules>\n<RULE[incomplete]>\n".to_vec()),
    )];
    assert_eq!(extract_session_rules(&only_open), None);

    // Закрывающий тег до открывающего не считается концом блока
    let close_before_open = vec![gen_row(
        0,
        Some(b"</user_rules><user_rules>\n<RULE[still_open]>\n".to_vec()),
    )];
    assert_eq!(extract_session_rules(&close_before_open), None);

    // Пропуск None и незакрытого блока → берётся следующая полная строка
    let skip_to_complete = vec![
        gen_row(0, None),
        gen_row(1, Some(b"<user_rules>\n<RULE[truncated]>\n".to_vec())),
        gen_row(
            2,
            Some(
                b"</user_rules><user_rules>\n<RULE[ok_rule]>\n</RULE[ok_rule]>\n</user_rules>"
                    .to_vec(),
            ),
        ),
    ];
    assert_eq!(
        extract_session_rules(&skip_to_complete),
        Some(SessionRules {
            injected: vec!["ok_rule".to_string()],
            excluded: vec![],
            conditional: vec![],
        })
    );
}

#[test]
fn r4b_extract_session_rules_binary_surround_first_complete_and_lossy_utf8() {
    // Произвольные не-UTF-8 байты до и после блока
    let mut wrapped = vec![0xff, 0xfe, 0x00, 0x80, 0xc3, 0x28];
    wrapped.extend_from_slice(
        b"<user_rules>\n<RULE[wrapped_first]>\n</RULE[wrapped_first]>\n</user_rules>",
    );
    wrapped.extend_from_slice(&[0x80, 0xc0, 0xfe, 0xff, 0x00]);

    let second =
        b"<user_rules>\n<RULE[wrapped_second]>\n</RULE[wrapped_second]>\n</user_rules>".to_vec();

    // Две строки с разными полными блоками → берётся строго первая
    let two_rows = vec![gen_row(0, Some(wrapped)), gen_row(1, Some(second))];
    assert_eq!(
        extract_session_rules(&two_rows),
        Some(SessionRules {
            injected: vec!["wrapped_first".to_string()],
            excluded: vec![],
            conditional: vec![],
        })
    );

    // Битые UTF-8 байты внутри самого блока не мешают разбору соседних строк
    let mut lossy_block = Vec::new();
    lossy_block.extend_from_slice(b"<user_rules>\n<RULE[before_bad]>\n");
    lossy_block.extend_from_slice(&[0xff, 0xfe, 0x80]);
    lossy_block.extend_from_slice(b"\n</RULE[before_bad]>\n<RULE[after_bad]>\n");
    lossy_block.extend_from_slice(b"The following rules exceeded the rules token budget:\n");
    lossy_block.extend_from_slice(b"- f:\\proj\\AGENTS.md\n");
    lossy_block.extend_from_slice(&[0xc0, 0xaf]);
    lossy_block.extend_from_slice(b"\nThe following are conditional rules:\n");
    lossy_block.extend_from_slice(b"- file:///f:/proj/arch.md: desc ");
    lossy_block.extend_from_slice(&[0xff, 0xfe]);
    lossy_block.extend_from_slice(b"\n</user_rules>");

    assert_eq!(
        extract_session_rules(&[gen_row(5, Some(lossy_block))]),
        Some(SessionRules {
            injected: vec!["before_bad".to_string(), "after_bad".to_string()],
            excluded: vec!["f:\\proj\\AGENTS.md".to_string()],
            conditional: vec!["file:///f:/proj/arch.md".to_string()],
        })
    );

    // Пустой, но полный блок <user_rules></user_rules> в первой строке — берётся он, а не вторая строка
    let empty_first = vec![
        gen_row(0, Some(b"<user_rules></user_rules>".to_vec())),
        gen_row(
            1,
            Some(b"<user_rules>\n<RULE[later]>\n</user_rules>".to_vec()),
        ),
    ];
    assert_eq!(
        extract_session_rules(&empty_first),
        Some(SessionRules {
            injected: vec![],
            excluded: vec![],
            conditional: vec![],
        })
    );
}
