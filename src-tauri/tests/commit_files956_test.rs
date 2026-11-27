// Написан tester по ТЗ 9.56 (§2.1, §5.1 п. 13): команда read_commit_files и collect_commit_files.
// SYNTHETIC-FIXTURE: временный git-репозиторий с тестовыми коммитами создаётся и удаляется в тесте, спецификация: docs/tasks/step_9.56_tz.md §§2.1, 5.1.
use antigravity_inspector_lib::interfaces::ipc_commands::{
    collect_commit_files, CommitFilesDto, IpcError, MAX_COMMIT_HASHES,
};
use std::fs;
use std::path::{Path, PathBuf};
use std::process::Command;
use std::sync::atomic::{AtomicUsize, Ordering};

static SEQ: AtomicUsize = AtomicUsize::new(0);

/// Временная папка теста; удаляется в конце (снимает readonly внутри себя, если git его поставил).
struct TempDir(PathBuf);

impl TempDir {
    fn new(tag: &str) -> Self {
        let dir = std::env::temp_dir().join(format!(
            "aoi_commits956_{tag}_{}_{}",
            std::process::id(),
            SEQ.fetch_add(1, Ordering::SeqCst)
        ));
        let _ = remove_tree(&dir);
        fs::create_dir_all(&dir).expect("mkdir");
        Self(dir)
    }

    fn s(&self) -> String {
        self.0.to_string_lossy().replace('\\', "/")
    }

    fn write(&self, rel: &str, text: &str) {
        let p = self.0.join(rel);
        fs::create_dir_all(p.parent().unwrap()).unwrap();
        fs::write(p, text).unwrap();
    }

    fn git(&self, args: &[&str]) -> String {
        let out = Command::new("git")
            .arg("-C")
            .arg(&self.0)
            .args(args)
            .output()
            .unwrap_or_else(|e| panic!("не запустился git {args:?}: {e}"));
        assert!(
            out.status.success(),
            "git {args:?} failed ({}): {}",
            out.status,
            String::from_utf8_lossy(&out.stderr)
        );
        String::from_utf8_lossy(&out.stdout).trim().to_string()
    }

    fn init_repo(&self) {
        self.git(&["init"]);
        self.git(&["config", "user.email", "tester@example.com"]);
        self.git(&["config", "user.name", "Tester"]);
        self.git(&["config", "commit.gpgsign", "false"]);
    }
}

#[cfg(windows)]
#[allow(clippy::permissions_set_readonly_false)]
fn clear_readonly(path: &Path) {
    if let Ok(meta) = fs::metadata(path) {
        let mut perms = meta.permissions();
        if perms.readonly() {
            perms.set_readonly(false);
            let _ = fs::set_permissions(path, perms);
        }
    }
    if let Ok(entries) = fs::read_dir(path) {
        for entry in entries.flatten() {
            clear_readonly(&entry.path());
        }
    }
}

#[cfg(not(windows))]
fn clear_readonly(_path: &Path) {}

fn remove_tree(path: &Path) -> std::io::Result<()> {
    if !path.exists() {
        return Ok(());
    }
    clear_readonly(path);
    fs::remove_dir_all(path)
}

impl Drop for TempDir {
    fn drop(&mut self) {
        let _ = remove_tree(&self.0);
    }
}

fn src(rel: &str) -> String {
    let path = Path::new(env!("CARGO_MANIFEST_DIR")).join(rel);
    fs::read_to_string(&path).unwrap_or_else(|e| panic!("не прочитан {}: {e}", path.display()))
}

#[test]
fn cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order() {
    let repo = TempDir::new("basic");
    repo.init_repo();

    repo.write("src/a.ts", "export const a = 1;\n");
    repo.write("docs/notes.md", "# notes\n");
    repo.git(&["add", "src/a.ts", "docs/notes.md"]);
    repo.git(&["commit", "-m", "feat: first commit", "-m", "Role: builder"]);
    let full1 = repo.git(&["rev-parse", "HEAD"]);
    let short1 = repo.git(&["rev-parse", "--short", "HEAD"]);

    repo.write("src-tauri/src/mod.rs", "pub fn x() {}\n");
    repo.git(&["add", "src-tauri/src/mod.rs"]);
    repo.git(&[
        "commit",
        "-m",
        "fix: second commit",
        "-m",
        "details line\n\nRole: tester",
    ]);
    let full2 = repo.git(&["rev-parse", "HEAD"]);
    let short2_upper = repo
        .git(&["rev-parse", "--short", "HEAD"])
        .to_ascii_uppercase();

    let hashes = vec![
        short2_upper.clone(),
        full1.clone(),
        "deadbeef1234".to_string(),
        short1.clone(),
        full2.clone(),
    ];
    let got = collect_commit_files(&repo.s(), &hashes).expect("collect_commit_files ok");
    assert_eq!(got.len(), 5);

    let want_first = |h: String| {
        Some(CommitFilesDto {
            hash: h,
            message: "feat: first commit\n\nRole: builder\n".to_string(),
            files: vec!["docs/notes.md".to_string(), "src/a.ts".to_string()],
        })
    };
    let want_second = |h: String| {
        Some(CommitFilesDto {
            hash: h,
            message: "fix: second commit\n\ndetails line\n\nRole: tester\n".to_string(),
            files: vec!["src-tauri/src/mod.rs".to_string()],
        })
    };

    assert_eq!(got[0], want_second(short2_upper));
    assert_eq!(got[1], want_first(full1));
    assert_eq!(got[2], None, "несуществующий хеш даёт None");
    assert_eq!(got[3], want_first(short1));
    assert_eq!(got[4], want_second(full2));
}

#[test]
fn cf2_root_edge_cases_and_trailing_slash_or_spaces() {
    let repo = TempDir::new("roots");
    repo.init_repo();
    repo.write("src/x.ts", "export const x = 1;\n");
    repo.git(&["add", "src/x.ts"]);
    repo.git(&["commit", "-m", "feat: x"]);
    let short = repo.git(&["rev-parse", "--short", "HEAD"]);
    let hashes = vec![short.clone()];

    let r = repo.s();
    for variant in [
        format!("{r}/"),
        format!("{r}\\"),
        format!("  {r}/  "),
        format!("  {r}\\  "),
    ] {
        let got = collect_commit_files(&variant, &hashes).expect("trimmed root works");
        assert_eq!(
            got,
            vec![Some(CommitFilesDto {
                hash: short.clone(),
                message: "feat: x\n".to_string(),
                files: vec!["src/x.ts".to_string()],
            })],
            "корень «{variant}»"
        );
    }

    let plain_dir = TempDir::new("no_git");
    plain_dir.write("file.txt", "hi");
    let file_as_root = format!("{}/file.txt", plain_dir.s());
    let nonexistent = format!("{}/does_not_exist", plain_dir.s());

    for bad_root in [
        "",
        "   ",
        "/",
        "\\",
        file_as_root.as_str(),
        nonexistent.as_str(),
        plain_dir.s().as_str(),
    ] {
        let got = collect_commit_files(bad_root, &hashes).expect("bad root returns None items");
        assert_eq!(got, vec![None], "корень «{bad_root}»");
    }

    let empty = collect_commit_files(&r, &[]).expect("empty hashes -> empty vec");
    assert!(empty.is_empty());
}

#[test]
fn cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed() {
    let repo = TempDir::new("bad_hash");
    repo.init_repo();
    repo.write("a.txt", "1");
    repo.git(&["add", "a.txt"]);
    repo.git(&["commit", "-m", "init"]);
    let valid = repo.git(&["rev-parse", "--short", "HEAD"]);

    let too_long = "a".repeat(41);
    let bad_hashes = [
        "",
        "abcdef",
        too_long.as_str(),
        "123456g",
        "123456G",
        "--output=x",
        "abcdef1 ",
        " abcdef1",
        "abc def1",
        "HEAD",
    ];

    for bad in bad_hashes {
        let err: IpcError = collect_commit_files(&repo.s(), &[valid.clone(), bad.to_string()])
            .expect_err(&format!("должна быть ошибка для {bad:?}"));
        assert_eq!(
            err.code.as_deref(),
            Some("invalid_argument"),
            "код для {bad:?}"
        );
        assert_eq!(
            err.message,
            format!("не хеш коммита: «{bad}»"),
            "текст для {bad:?}"
        );

        let err_empty_root: IpcError =
            collect_commit_files("", &[bad.to_string()]).expect_err("проверка до чтения git");
        assert_eq!(err_empty_root.code.as_deref(), Some("invalid_argument"));
        assert_eq!(err_empty_root.message, format!("не хеш коммита: «{bad}»"));
    }

    let upper_7 = "ABCDEF0".to_string();
    let upper_40 = "0123456789ABCDEF0123456789abcdef01234567".to_string();
    let ok = collect_commit_files("", &[upper_7, upper_40]).expect("uppercase hex valid");
    assert_eq!(ok, vec![None, None]);
}

#[test]
fn cf4_max_commit_hashes_limit_exact_boundary() {
    assert_eq!(MAX_COMMIT_HASHES, 500);

    let at_limit = vec!["abcdef1".to_string(); MAX_COMMIT_HASHES];
    let ok = collect_commit_files("", &at_limit).expect("ровно MAX_COMMIT_HASHES допустимо");
    assert_eq!(ok.len(), MAX_COMMIT_HASHES);
    assert!(ok.iter().all(Option::is_none));

    let over_limit = vec!["abcdef1".to_string(); MAX_COMMIT_HASHES + 1];
    let err: IpcError =
        collect_commit_files("", &over_limit).expect_err("MAX_COMMIT_HASHES + 1 — ошибка");
    assert_eq!(err.code.as_deref(), Some("invalid_argument"));
    assert!(
        err.message.starts_with("слишком много коммитов"),
        "ожидалось начало «слишком много коммитов», получено: {}",
        err.message
    );
}

#[test]
fn cf5_dto_serialized_field_names() {
    let dto = CommitFilesDto {
        hash: "1a2b3c4".to_string(),
        message: "feat: msg\n".to_string(),
        files: vec!["src/a.ts".to_string()],
    };
    let json = serde_json::to_value(&dto).unwrap();
    assert_eq!(
        json,
        serde_json::json!({
            "hash": "1a2b3c4",
            "message": "feat: msg\n",
            "files": ["src/a.ts"]
        })
    );
}

#[test]
fn cf6_command_registered_once_after_read_project_rules_and_uses_no_window() {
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

    assert_eq!(
        list.iter()
            .filter(|s| **s == "interfaces::ipc_commands::read_commit_files")
            .count(),
        1,
        "read_commit_files зарегистрирована ровно один раз: {list:?}"
    );
    let rules_idx = list
        .iter()
        .position(|s| *s == "interfaces::ipc_commands::read_project_rules")
        .expect("read_project_rules в generate_handler!");
    assert_eq!(
        list.get(rules_idx + 1).copied(),
        Some("interfaces::ipc_commands::read_commit_files"),
        "read_commit_files должна стоять сразу после read_project_rules: {list:?}"
    );

    let ipc = src("src/interfaces/ipc_commands.rs");
    assert!(
        ipc.contains("command.creation_flags(CREATE_NO_WINDOW);"),
        "в коде команды должен быть флаг CREATE_NO_WINDOW"
    );
    let fn_start = ipc
        .find("pub async fn read_commit_files(")
        .expect("pub async fn read_commit_files в ipc_commands.rs");
    assert!(
        ipc[..fn_start].trim_end().ends_with("#[tauri::command]"),
        "перед read_commit_files стоит #[tauri::command]"
    );
    let body = &ipc[fn_start..];
    let body = &body[..body.find("\n}").expect("конец функции read_commit_files")];
    assert!(
        body.contains("spawn_blocking"),
        "read_commit_files должна работать через spawn_blocking: {body}"
    );
    assert!(
        body.contains("\"internal\""),
        "ошибка потока в read_commit_files должна иметь код internal: {body}"
    );
}
