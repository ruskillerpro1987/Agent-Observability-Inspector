// Тесты верификатора шага 8.12: команда read_project_rules — файлы правил проекта и домашней папки,
// которые aoi_audit читает с диска (ТЗ docs/tasks/step_8.12_tz.md §3).
use antigravity_inspector_lib::interfaces::ipc_commands::{
    collect_project_rules, ProjectRuleDirDto, ProjectRuleFileDto, ProjectRuleFilesDto,
};
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicUsize, Ordering};

static SEQ: AtomicUsize = AtomicUsize::new(0);

/// Временная папка теста; удаляется в конце.
struct TempDir(PathBuf);

impl TempDir {
    fn new(tag: &str) -> Self {
        let dir = std::env::temp_dir().join(format!(
            "aoi_rules812_{tag}_{}_{}",
            std::process::id(),
            SEQ.fetch_add(1, Ordering::SeqCst)
        ));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).expect("mkdir");
        Self(dir)
    }
    /// Путь в виде строки с прямыми косыми — как корень из проверки ("f:/AI/x").
    fn s(&self) -> String {
        self.0.to_string_lossy().replace('\\', "/")
    }
    fn write(&self, rel: &str, bytes: &[u8]) {
        let p = self.0.join(rel);
        fs::create_dir_all(p.parent().unwrap()).unwrap();
        fs::write(p, bytes).unwrap();
    }
    fn mkdir(&self, rel: &str) {
        fs::create_dir_all(self.0.join(rel)).unwrap();
    }
}

impl Drop for TempDir {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.0);
    }
}

fn file(path: String, text: &str) -> ProjectRuleFileDto {
    ProjectRuleFileDto {
        path,
        text: text.to_string(),
    }
}

fn dir(path: String, entries: &[&str]) -> ProjectRuleDirDto {
    ProjectRuleDirDto {
        path,
        entries: entries.iter().map(|s| s.to_string()).collect(),
    }
}

fn src(rel: &str) -> String {
    let path = Path::new(env!("CARGO_MANIFEST_DIR")).join(rel);
    fs::read_to_string(&path).unwrap_or_else(|e| panic!("не прочитан {}: {e}", path.display()))
}

#[test]
fn p1_full_project_and_home_in_fixed_order() {
    let root = TempDir::new("root");
    let home = TempDir::new("home");
    // B.md раньше a.md: имена по байтам (как sort в TS), а не в порядке папки на диске.
    root.write(".agents/rules/B.md", b"---\ntrigger: always_on\n---\nB");
    root.write(".agents/rules/a.md", b"A");
    root.write(".agents/rules/notes.txt", b"not read");
    root.write(".agent/rules/c.MD", b"C");
    root.write("GEMINI.md", b"g");
    root.write("AGENTS.md", b"a");
    root.write("scripts/evidence.mjs", b"// ev");
    root.write("scripts/evidence.config.json", b"{\"x\":1}");
    root.write("PROJECT_RULES.md", b"not read");
    home.write(".gemini/config/rules/r.md", b"R");
    home.write(".gemini/GEMINI.md", b"HG");
    let (r, h) = (root.s(), home.s());

    let got = collect_project_rules(&r, Some(&h));
    let want = ProjectRuleFilesDto {
        home_dir: Some(h.clone()),
        files: vec![
            file(
                format!("{r}/.agents/rules/B.md"),
                "---\ntrigger: always_on\n---\nB",
            ),
            file(format!("{r}/.agents/rules/a.md"), "A"),
            file(format!("{r}/.agent/rules/c.MD"), "C"),
            file(format!("{r}/GEMINI.md"), "g"),
            file(format!("{r}/AGENTS.md"), "a"),
            file(format!("{r}/scripts/evidence.mjs"), "// ev"),
            file(format!("{r}/scripts/evidence.config.json"), "{\"x\":1}"),
            file(format!("{h}/.gemini/config/rules/r.md"), "R"),
            file(format!("{h}/.gemini/GEMINI.md"), "HG"),
        ],
        dirs: vec![
            dir(format!("{r}/.agents/rules"), &["B.md", "a.md", "notes.txt"]),
            dir(format!("{r}/.agent/rules"), &["c.MD"]),
            dir(format!("{h}/.gemini/config/rules"), &["r.md"]),
        ],
    };
    assert_eq!(got, want);
}

#[test]
fn p2_missing_files_and_dirs_are_absent_not_errors() {
    let root = TempDir::new("empty");
    let got = collect_project_rules(&root.s(), None);
    assert_eq!(
        got,
        ProjectRuleFilesDto {
            home_dir: None,
            files: vec![],
            dirs: vec![],
        }
    );
    let nowhere = format!("{}/нет_такой_папки", root.s());
    let got = collect_project_rules(&nowhere, None);
    assert!(got.files.is_empty() && got.dirs.is_empty());
}

#[test]
fn p3_root_trimmed_spaces_and_trailing_slashes() {
    let root = TempDir::new("trim");
    root.write("AGENTS.md", b"x");
    let r = root.s();
    for variant in [
        format!("{r}/"),
        format!("{r}\\"),
        format!("  {r}//  "),
        format!("{r}/\\/"),
    ] {
        let got = collect_project_rules(&variant, None);
        assert_eq!(
            got.files,
            vec![file(format!("{r}/AGENTS.md"), "x")],
            "корень «{variant}»"
        );
    }
}

#[test]
fn p4_empty_root_reads_only_home() {
    let home = TempDir::new("homeonly");
    home.write(".gemini/GEMINI.md", b"HG");
    let h = home.s();
    for root in ["", "   ", "/", "\\"] {
        let got = collect_project_rules(root, Some(&h));
        assert_eq!(
            got.files,
            vec![file(format!("{h}/.gemini/GEMINI.md"), "HG")],
            "корень «{root}»"
        );
        assert!(got.dirs.is_empty());
        assert_eq!(got.home_dir, Some(h.clone()));
    }
}

#[test]
fn p5_home_dir_returned_as_given_paths_built_from_trimmed() {
    let home = TempDir::new("homeslash");
    home.write(".gemini/GEMINI.md", b"HG");
    let h = home.s();
    let given = format!("{h}/");
    let got = collect_project_rules("", Some(&given));
    assert_eq!(got.home_dir, Some(given.clone()));
    assert_eq!(
        got.files,
        vec![file(format!("{h}/.gemini/GEMINI.md"), "HG")]
    );
    let got = collect_project_rules("", Some("   "));
    assert_eq!(got.home_dir, Some("   ".to_string()));
    assert!(got.files.is_empty() && got.dirs.is_empty());
}

#[test]
fn p6_directory_named_like_file_is_not_read() {
    let root = TempDir::new("dirnames");
    root.mkdir(".agents/rules/folder.md");
    root.mkdir("AGENTS.md");
    root.mkdir("scripts/evidence.mjs");
    root.write(".agents/rules/z.md", b"Z");
    let r = root.s();
    let got = collect_project_rules(&r, None);
    assert_eq!(
        got.files,
        vec![file(format!("{r}/.agents/rules/z.md"), "Z")]
    );
    assert_eq!(
        got.dirs,
        vec![dir(format!("{r}/.agents/rules"), &["folder.md", "z.md"])]
    );
}

#[test]
fn p7_rules_path_that_is_a_file_is_not_a_dir() {
    let root = TempDir::new("rulesfile");
    root.write(".agents/rules", b"file, not dir");
    let got = collect_project_rules(&root.s(), None);
    assert!(got.dirs.is_empty());
    assert!(got.files.is_empty());
}

#[test]
fn p8_text_lossy_utf8_and_bom_kept() {
    let root = TempDir::new("utf");
    root.write("GEMINI.md", b"\xEF\xBB\xBF\xD0\x9F\xD1\x80\xFF!");
    root.write("scripts/evidence.config.json", b"{\r\n}\r\n");
    let r = root.s();
    let got = collect_project_rules(&r, None);
    assert_eq!(
        got.files,
        vec![
            file(format!("{r}/GEMINI.md"), "\u{FEFF}Пр\u{FFFD}!"),
            file(format!("{r}/scripts/evidence.config.json"), "{\r\n}\r\n"),
        ]
    );
}

#[test]
fn p9_serialized_field_names() {
    let dto = ProjectRuleFilesDto {
        home_dir: None,
        files: vec![file("a".into(), "b")],
        dirs: vec![dir("c".into(), &["d"])],
    };
    let json = serde_json::to_value(&dto).unwrap();
    assert_eq!(
        json,
        serde_json::json!({
            "home_dir": null,
            "files": [{ "path": "a", "text": "b" }],
            "dirs": [{ "path": "c", "entries": ["d"] }]
        })
    );
}

#[test]
fn p10_command_registered_after_load_subagent_sessions() {
    let lib = src("src/lib.rs");
    let start = lib
        .find("generate_handler![")
        .expect("generate_handler! в lib.rs");
    let end = start + lib[start..].find(']').expect("конец generate_handler!");
    let list: Vec<&str> = lib[start + "generate_handler![".len()..end]
        .split(',')
        .map(|s| s.trim())
        .filter(|s| !s.is_empty())
        .collect();
    let at = list
        .iter()
        .position(|s| *s == "interfaces::ipc_commands::read_project_rules")
        .expect("read_project_rules в списке команд");
    assert_eq!(
        list[at - 1],
        "interfaces::session_ipc::load_subagent_sessions",
        "{list:?}"
    );
    assert_eq!(
        list.iter()
            .filter(|s| s.ends_with("read_project_rules"))
            .count(),
        1
    );
    let module = src("src/interfaces/ipc_commands.rs");
    let cmd = &module[module
        .find("pub async fn read_project_rules")
        .expect("команда")..];
    assert!(cmd.contains("home_dir()"), "домашняя папка — из tauri path");
    assert!(
        cmd.contains("spawn_blocking"),
        "чтение диска не в главном потоке"
    );
}
