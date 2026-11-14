//! Доп. тест верификатора к шагу 7.1 (сводка сессий). Написан верификатором; агент не имеет права его менять.
//! SYNTHETIC-FIXTURE: выдуманные строки в базе с настоящей схемой (CREATE TABLE берётся из
//! tests/fixtures/summaries/conversation_summaries.db), спецификация: docs/tasks/step_7.1_tz.md п.2.1.
//! X1 — даты, которые пропускали мутации эталона (год не из цифр, день 0, 31 ноября, смещение без «:»).
//! X2 — порядок row_problems = ORDER BY conversation_id, дробное step_count.
//! X3 — оригинал в режиме WAL не открывается: рядом не появляются -wal/-shm, байты не меняются.

use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU32, Ordering};

use antigravity_inspector_lib::engine::summaries::{
    parse_summary_time, read_conversation_summaries, SummaryRowProblem, SUMMARIES_FILE_NAME,
};
use rusqlite::{params, Connection};

static N: AtomicU32 = AtomicU32::new(0);

struct Tmp(PathBuf);
impl Tmp {
    fn new(tag: &str) -> Self {
        let n = N.fetch_add(1, Ordering::SeqCst);
        let p =
            std::env::temp_dir().join(format!("aoi_sum_extra_{}_{tag}_{n}", std::process::id()));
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

fn ddl() -> String {
    let t = Tmp::new("ddl");
    let copy = t.0.join(SUMMARIES_FILE_NAME);
    let src = Path::new(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .unwrap()
        .join("tests/fixtures/summaries")
        .join(SUMMARIES_FILE_NAME);
    fs::copy(src, &copy).unwrap();
    let c = Connection::open(&copy).unwrap();
    c.query_row(
        "SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'conversation_summaries'",
        [],
        |r| r.get(0),
    )
    .unwrap()
}

const INSERT: &str =
    "INSERT INTO conversation_summaries (conversation_id, title, preview, step_count, \
    last_modified_time, workspace_uris, agent_name, parent_conversation_id, last_user_input_time) \
    VALUES (?1, 't', 'p', ?2, ?3, '[]', '', '', '')";

#[test]
fn x1_more_invalid_times() {
    for s in [
        "abcd-10-17 00:00:00+00:00",
        "2026-10-00 00:00:00+00:00",
        "2026-11-31 00:00:00+00:00",
        "2026-06-31 00:00:00+00:00",
        "2026-09-31 00:00:00+00:00",
        "2026-10-17 23:01:40+01x30",
        "2026-10-17 23:01:40+01:3",
    ] {
        assert_eq!(parse_summary_time(s), None, "{s:?}");
    }
    assert_eq!(
        parse_summary_time("2026-11-30 00:00:00+00:00"),
        Some(1795996800000)
    );
    assert_eq!(
        parse_summary_time("2026-10-01 00:00:00Z"),
        Some(1790812800000)
    );
}

#[test]
fn x2_row_problems_follow_conversation_id_order_and_real_step_count_is_bad() {
    let t = Tmp::new("order");
    let db = t.0.join(SUMMARIES_FILE_NAME);
    let c = Connection::open(&db).unwrap();
    c.execute_batch(&ddl()).unwrap();
    // вставка в обратном порядке: без ORDER BY строки вернулись бы как вставлены
    c.execute(INSERT, params!["zz_bad_time", 1, "never"])
        .unwrap();
    c.execute(
        INSERT,
        params!["mm_real_steps", 1.5, "2026-10-17 23:13:18+00:00"],
    )
    .unwrap();
    c.execute(INSERT, params!["aa_bad_time", 1, "x"]).unwrap();
    drop(c);
    let got = read_conversation_summaries(&db).unwrap().unwrap();
    assert!(got.by_id.is_empty());
    assert_eq!(
        got.row_problems,
        vec![
            SummaryRowProblem {
                conversation_id: "aa_bad_time".into(),
                detail: "bad last_modified_time: x".into()
            },
            SummaryRowProblem {
                conversation_id: "mm_real_steps".into(),
                detail: "bad column step_count".into()
            },
            SummaryRowProblem {
                conversation_id: "zz_bad_time".into(),
                detail: "bad last_modified_time: never".into()
            },
        ]
    );
}

#[test]
fn x3_wal_original_is_not_opened() {
    let t = Tmp::new("walorig");
    let db = t.0.join(SUMMARIES_FILE_NAME);
    let c = Connection::open(&db).unwrap();
    c.execute_batch(&ddl()).unwrap();
    c.execute_batch("PRAGMA journal_mode=WAL;").unwrap();
    c.execute(INSERT, params!["only", 3, "2026-10-17 23:13:18+00:00"])
        .unwrap();
    drop(c); // при закрытии -wal и -shm удаляются, режим WAL остаётся в заголовке
    let side = |suffix: &str| {
        let mut s = db.as_os_str().to_os_string();
        s.push(suffix);
        PathBuf::from(s)
    };
    assert!(!side("-wal").exists() && !side("-shm").exists());
    let before = fs::read(&db).unwrap();
    assert_eq!(before[18], 2, "заголовок: режим WAL");

    let got = read_conversation_summaries(&db).unwrap().unwrap();
    assert_eq!(got.by_id.len(), 1);
    assert_eq!(got.by_id["only"].step_count, 3);
    assert!(!side("-wal").exists(), "рядом с оригиналом появился -wal");
    assert!(!side("-shm").exists(), "рядом с оригиналом появился -shm");
    assert_eq!(fs::read(&db).unwrap(), before);
}
