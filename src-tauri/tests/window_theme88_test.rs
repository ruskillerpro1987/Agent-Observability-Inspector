// Тесты верификатора шага 8.8: тема строки заголовка окна (ТЗ docs/tasks/step_8.8_tz.md §1).
use antigravity_inspector_lib::interfaces::ipc_commands::{window_theme_from, IpcError};
use std::fs;
use std::path::Path;

fn src(rel: &str) -> String {
    let path = Path::new(env!("CARGO_MANIFEST_DIR")).join(rel);
    fs::read_to_string(&path).unwrap_or_else(|e| panic!("не прочитан {}: {e}", path.display()))
}

#[test]
fn w1_none_follows_system() {
    assert_eq!(window_theme_from(None), Ok(None));
}

#[test]
fn w2_light_and_dark() {
    assert_eq!(
        window_theme_from(Some("light")),
        Ok(Some(tauri::Theme::Light))
    );
    assert_eq!(
        window_theme_from(Some("dark")),
        Ok(Some(tauri::Theme::Dark))
    );
}

#[test]
fn w3_unknown_values_are_errors() {
    for bad in ["system", "Dark", "LIGHT", "", " dark", "dark ", "auto"] {
        let err: IpcError = window_theme_from(Some(bad)).expect_err(bad);
        assert_eq!(
            err.code.as_deref(),
            Some("invalid_theme"),
            "код для {bad:?}"
        );
        assert_eq!(
            err.message,
            format!("Неизвестная тема окна: {bad}"),
            "текст для {bad:?}"
        );
    }
}

#[test]
fn w4_command_registered_once() {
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
            .filter(|s| **s == "interfaces::ipc_commands::set_window_theme")
            .count(),
        1,
        "команда set_window_theme зарегистрирована ровно один раз: {list:?}"
    );
    assert_eq!(
        list.len(),
        10,
        "в списке команд 10 команд (с шага 8.9 — и window_control, с 8.12 — read_project_rules, с 9.56 — read_commit_files): {list:?}"
    );
}

#[test]
fn w5_command_uses_parser_and_window() {
    let ipc = src("src/interfaces/ipc_commands.rs");
    let start = ipc
        .find("pub fn set_window_theme(")
        .expect("pub fn set_window_theme");
    assert!(
        ipc[..start].trim_end().ends_with("#[tauri::command]"),
        "перед set_window_theme стоит #[tauri::command]"
    );
    let body = &ipc[start..];
    let body = &body[..body.find("\n}").expect("конец функции")];
    assert!(body.contains("window: tauri::WebviewWindow"), "{body}");
    assert!(body.contains("theme: Option<String>"), "{body}");
    assert!(
        body.contains("window_theme_from(theme.as_deref())?"),
        "{body}"
    );
    assert!(body.contains(".set_theme(value)"), "{body}");
    assert!(body.contains("\"window_error\""), "{body}");
}
