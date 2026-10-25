//! Целостность эталонных фикстур Antigravity.
//!
//! Ожидаемые значения ЗАФИКСИРОВАНЫ константами и получены независимо от репозитория
//! (разбор исходных БД). Их нельзя «вычислять из файла во время теста» и нельзя
//! подгонять под то, что лежит на диске: при расхождении правится ФИКСТУРА, а не тест.

use rusqlite::{Connection, OpenFlags};
use std::collections::BTreeSet;
use std::fs;
use std::path::{Path, PathBuf};

/// Эталонное описание одной БД-фикстуры.
struct Fixture {
    /// Путь относительно корня репозитория.
    rel_path: &'static str,
    /// Точный размер файла в байтах.
    size: u64,
    cascade_id: &'static str,
    trajectory_id: &'static str,
    /// Общее число шагов (строк в `steps`).
    steps: i64,
    /// `step_type` шага с idx = 0: 14 — ввод пользователя (корневая сессия),
    /// 101 — входящее сообщение от родителя (саб-агент).
    step0_type: i64,
    /// Число шагов по типам: (step_type, count), отсортировано по step_type.
    by_type: &'static [(i64, i64)],
}

const ROOT_CASCADE: &str = "7363ff4a-5f34-40b5-85c8-0b899c254816";

const ROOT: Fixture = Fixture {
    rel_path: "tests/fixtures/antigravity/7363ff4a-5f34-40b5-85c8-0b899c254816.db",
    size: 2_097_152,
    cascade_id: ROOT_CASCADE,
    trajectory_id: "11679288-bb7a-4662-bebd-296b56fb2b0c",
    steps: 103,
    step0_type: 14,
    by_type: &[(14, 2), (15, 23), (101, 9), (132, 69)],
};

const SUBAGENTS: [Fixture; 5] = [
    // test-reader
    Fixture {
        rel_path: "tests/fixtures/antigravity/f9c94f6c-6520-4766-a10f-9340f645b258.db",
        size: 622_592,
        cascade_id: "f9c94f6c-6520-4766-a10f-9340f645b258",
        trajectory_id: "45314be9-c05c-49fd-935b-a8f149c738e9",
        steps: 8,
        step0_type: 101,
        by_type: &[(15, 4), (101, 2), (132, 2)],
    },
    // image-generator
    Fixture {
        rel_path: "tests/fixtures/antigravity/809fe23d-dde9-4f82-b1d0-bb1fd5a48bff.db",
        size: 753_664,
        cascade_id: "809fe23d-dde9-4f82-b1d0-bb1fd5a48bff",
        trajectory_id: "674c81ef-f598-45f8-aa5d-38a981eb927a",
        steps: 6,
        step0_type: 101,
        by_type: &[(15, 3), (101, 1), (132, 2)],
    },
    // self
    Fixture {
        rel_path: "tests/fixtures/antigravity/4e1543fd-4ce5-4034-8430-ae487152a9f7.db",
        size: 753_664,
        cascade_id: "4e1543fd-4ce5-4034-8430-ae487152a9f7",
        trajectory_id: "e8f4cd62-4e35-441d-8732-a81bc63ede29",
        steps: 4,
        step0_type: 101,
        by_type: &[(15, 2), (101, 1), (132, 1)],
    },
    // research: Root Directory Auditor
    Fixture {
        rel_path: "tests/fixtures/antigravity/a82eeb88-6993-4ddc-b480-60184910fb1b.db",
        size: 786_432,
        cascade_id: "a82eeb88-6993-4ddc-b480-60184910fb1b",
        trajectory_id: "5859c3f0-06d8-4afb-bca6-c5e9738166c5",
        steps: 14,
        step0_type: 101,
        by_type: &[(15, 7), (101, 1), (132, 6)],
    },
    // research: Git Status Auditor
    Fixture {
        rel_path: "tests/fixtures/antigravity/1641be95-b9a3-48c2-8b8f-2b57efce3ab5.db",
        size: 622_592,
        cascade_id: "1641be95-b9a3-48c2-8b8f-2b57efce3ab5",
        trajectory_id: "072776f0-0eae-46f3-bb3a-8d4e7a635a17",
        steps: 6,
        step0_type: 101,
        by_type: &[(15, 3), (101, 1), (132, 2)],
    },
];

const REAL_SESSION_SAMPLE: &str = "tests/fixtures/real_session_sample.db";
const FIXTURE_DIR: &str = "tests/fixtures/antigravity";

fn repo_root() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .expect("src-tauri должен лежать внутри корня репозитория")
        .to_path_buf()
}

/// Копия фикстуры во временной папке. Файлы в репозитории БД-WAL: даже открытие
/// «только для чтения» может создать рядом `-wal`/`-shm` и испачкать рабочее дерево,
/// поэтому тест всегда работает с копией и удаляет её вместе с побочными файлами.
struct TempCopy {
    db: PathBuf,
}

impl TempCopy {
    fn of(src: &Path) -> Self {
        let name = src
            .file_name()
            .expect("у фикстуры нет имени")
            .to_string_lossy();
        let db = std::env::temp_dir().join(format!("ag-fixture-{}-{}", std::process::id(), name));
        fs::copy(src, &db).unwrap_or_else(|e| panic!("не удалось скопировать {src:?}: {e}"));
        TempCopy { db }
    }
}

impl Drop for TempCopy {
    fn drop(&mut self) {
        for suffix in ["", "-wal", "-shm"] {
            let mut p = self.db.clone().into_os_string();
            p.push(suffix);
            let _ = fs::remove_file(PathBuf::from(p));
        }
    }
}

fn check_fixture(fx: &Fixture) {
    let src = repo_root().join(fx.rel_path);
    assert!(src.is_file(), "фикстура отсутствует: {}", fx.rel_path);

    // Имя файла = cascade_id (правило идентификации сессии).
    let stem = src.file_stem().unwrap().to_string_lossy().to_string();
    assert_eq!(
        stem, fx.cascade_id,
        "имя файла должно совпадать с cascade_id"
    );

    // Точный размер и сигнатура SQLite.
    let len = fs::metadata(&src).unwrap().len();
    assert_eq!(
        len, fx.size,
        "размер {} изменился — фикстуру подменили или усекли",
        fx.rel_path
    );
    let bytes = fs::read(&src).unwrap();
    assert_eq!(
        &bytes[..16],
        b"SQLite format 3\0",
        "{}: нет сигнатуры SQLite",
        fx.rel_path
    );

    // Открываем КОПИЮ только для чтения.
    let copy = TempCopy::of(&src);
    let conn = Connection::open_with_flags(&copy.db, OpenFlags::SQLITE_OPEN_READ_ONLY)
        .unwrap_or_else(|e| panic!("{}: не открылась в read-only: {e}", fx.rel_path));

    // trajectory_meta: ровно одна строка с ожидаемыми идентификаторами.
    let metas: Vec<(String, String)> = conn
        .prepare("SELECT trajectory_id, cascade_id FROM trajectory_meta")
        .unwrap()
        .query_map([], |r| Ok((r.get(0)?, r.get(1)?)))
        .unwrap()
        .collect::<Result<_, _>>()
        .unwrap();
    assert_eq!(
        metas,
        vec![(fx.trajectory_id.to_string(), fx.cascade_id.to_string())],
        "{}: trajectory_meta не совпадает с эталоном",
        fx.rel_path
    );

    // steps: общее число, плотная нумерация idx 0..N-1, тип шага 0 и разбивка по типам.
    let (count, min_idx, max_idx): (i64, i64, i64) = conn
        .query_row("SELECT count(*), min(idx), max(idx) FROM steps", [], |r| {
            Ok((r.get(0)?, r.get(1)?, r.get(2)?))
        })
        .unwrap();
    assert_eq!(count, fx.steps, "{}: число шагов", fx.rel_path);
    assert_eq!(
        (min_idx, max_idx),
        (0, fx.steps - 1),
        "{}: idx должны идти 0..N-1 без пропусков",
        fx.rel_path
    );

    let step0: i64 = conn
        .query_row("SELECT step_type FROM steps WHERE idx = 0", [], |r| {
            r.get(0)
        })
        .unwrap();
    assert_eq!(step0, fx.step0_type, "{}: тип шага 0", fx.rel_path);

    let by_type: Vec<(i64, i64)> = conn
        .prepare("SELECT step_type, count(*) FROM steps GROUP BY step_type ORDER BY step_type")
        .unwrap()
        .query_map([], |r| Ok((r.get(0)?, r.get(1)?)))
        .unwrap()
        .collect::<Result<_, _>>()
        .unwrap();
    assert_eq!(
        by_type,
        fx.by_type.to_vec(),
        "{}: разбивка шагов по типам",
        fx.rel_path
    );

    // Оригинал рядом не должен обрасти побочными файлами SQLite.
    for suffix in ["-wal", "-shm"] {
        let mut p = src.clone().into_os_string();
        p.push(suffix);
        assert!(
            !PathBuf::from(p).exists(),
            "рядом с {} появился файл {}",
            fx.rel_path,
            suffix
        );
    }
}

#[test]
fn root_session_fixture_is_intact() {
    check_fixture(&ROOT);
}

#[test]
fn subagent_test_reader_fixture_is_intact() {
    check_fixture(&SUBAGENTS[0]);
}

#[test]
fn subagent_image_generator_fixture_is_intact() {
    check_fixture(&SUBAGENTS[1]);
}

#[test]
fn subagent_self_fixture_is_intact() {
    check_fixture(&SUBAGENTS[2]);
}

#[test]
fn subagent_research_root_dir_fixture_is_intact() {
    check_fixture(&SUBAGENTS[3]);
}

#[test]
fn subagent_research_git_fixture_is_intact() {
    check_fixture(&SUBAGENTS[4]);
}

#[test]
fn real_session_sample_is_byte_identical_to_root_fixture() {
    let root = repo_root();
    let sample =
        fs::read(root.join(REAL_SESSION_SAMPLE)).expect("real_session_sample.db отсутствует");
    let original = fs::read(root.join(ROOT.rel_path)).expect("корневая фикстура отсутствует");
    assert_eq!(
        sample.len() as u64,
        ROOT.size,
        "размер real_session_sample.db"
    );
    assert!(
        sample == original,
        "real_session_sample.db должен быть побайтовой копией {}",
        ROOT.rel_path
    );
}

#[test]
fn fixture_directory_contains_exactly_the_expected_databases() {
    let dir = repo_root().join(FIXTURE_DIR);
    let found: BTreeSet<String> = fs::read_dir(&dir)
        .unwrap_or_else(|e| panic!("нет папки {dir:?}: {e}"))
        .map(|e| e.unwrap().file_name().to_string_lossy().to_string())
        .collect();
    let expected: BTreeSet<String> = std::iter::once(&ROOT)
        .chain(SUBAGENTS.iter())
        .map(|f| format!("{}.db", f.cascade_id))
        .collect();
    assert_eq!(
        found, expected,
        "в {FIXTURE_DIR} лишние или недостающие файлы (старые снимки, -wal, -shm)"
    );
}
