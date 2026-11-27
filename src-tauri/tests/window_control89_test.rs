// Тесты верификатора шага 8.9: своя строка заголовка — команда window_control и окно без системной строки (ТЗ docs/tasks/step_8.9_tz.md §3).
use antigravity_inspector_lib::interfaces::ipc_commands::{
    window_action_from, IpcError, WindowAction,
};
use std::fs;
use std::path::Path;

fn src(rel: &str) -> String {
    let path = Path::new(env!("CARGO_MANIFEST_DIR")).join(rel);
    fs::read_to_string(&path).unwrap_or_else(|e| panic!("не прочитан {}: {e}", path.display()))
}

/// Тело функции от строки `start` до первой строки `}` без отступа.
fn body_of<'a>(text: &'a str, start: &str) -> &'a str {
    let at = text.find(start).unwrap_or_else(|| panic!("нет {start}"));
    let rest = &text[at..];
    &rest[..rest.find("\n}").expect("конец функции")]
}

/// Ветка match от `pat =>` до следующей ветки `WindowAction::` (или до конца match).
fn arm<'a>(body: &'a str, pat: &str) -> &'a str {
    let at = body.find(pat).unwrap_or_else(|| panic!("нет ветки {pat}"));
    let rest = &body[at + pat.len()..];
    match rest.find("WindowAction::") {
        Some(end) => &rest[..end],
        None => rest,
    }
}

#[test]
fn c1_known_actions() {
    assert_eq!(window_action_from("minimize"), Ok(WindowAction::Minimize));
    assert_eq!(
        window_action_from("toggle_maximize"),
        Ok(WindowAction::ToggleMaximize)
    );
    assert_eq!(window_action_from("close"), Ok(WindowAction::Close));
    assert_eq!(
        window_action_from("start_drag"),
        Ok(WindowAction::StartDrag)
    );
    assert_eq!(window_action_from("state"), Ok(WindowAction::State));
}

#[test]
fn c2_unknown_actions_are_errors() {
    for bad in [
        "",
        "Minimize",
        "CLOSE",
        "maximize",
        "unmaximize",
        "restore",
        "toggle-maximize",
        "drag",
        " close",
        "state ",
    ] {
        let err: IpcError = window_action_from(bad).expect_err(bad);
        assert_eq!(
            err.code.as_deref(),
            Some("invalid_window_action"),
            "код для {bad:?}"
        );
        assert_eq!(
            err.message,
            format!("Неизвестное действие с окном: {bad}"),
            "текст для {bad:?}"
        );
    }
}

#[test]
fn c3_command_registered_once_after_set_window_theme() {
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
        list.len(),
        10,
        "в списке команд 10 команд (с шага 9.56 — и read_commit_files): {list:?}"
    );
    assert_eq!(
        list.iter()
            .filter(|s| **s == "interfaces::ipc_commands::window_control")
            .count(),
        1,
        "window_control зарегистрирована ровно один раз: {list:?}"
    );
    let theme = list
        .iter()
        .position(|s| *s == "interfaces::ipc_commands::set_window_theme")
        .expect("set_window_theme в списке");
    assert_eq!(
        list[theme + 1],
        "interfaces::ipc_commands::window_control",
        "window_control сразу после set_window_theme: {list:?}"
    );
}

#[test]
fn c4_setup_removes_system_title_bar_of_main_window() {
    let lib = src("src/lib.rs");
    assert!(
        !lib.contains(".setup(|_app| Ok(()))"),
        "пустой setup заменён"
    );
    let setup = &lib[lib.find(".setup(|app| {").expect(".setup(|app| {")..];
    let setup = &setup[..setup.find("        })").expect("конец setup")];
    let get = setup
        .find("tauri::Manager::get_webview_window(app, \"main\")")
        .expect("окно main через tauri::Manager::get_webview_window");
    let dec = setup
        .find("window.set_decorations(false)?;")
        .expect("set_decorations(false)? — ошибка не глотается");
    let ok = setup.rfind("Ok(())").expect("Ok(()) в конце setup");
    assert!(get < dec && dec < ok, "{setup}");
    assert_eq!(lib.matches("set_decorations(").count(), 1, "{lib}");
}

#[test]
fn c5_command_dispatches_window_calls() {
    let ipc = src("src/interfaces/ipc_commands.rs");
    let start = ipc
        .find("pub fn window_control(")
        .expect("pub fn window_control");
    assert!(
        ipc[..start].trim_end().ends_with("#[tauri::command]"),
        "перед window_control стоит #[tauri::command]"
    );
    let body = body_of(&ipc, "pub fn window_control(");
    assert!(
        body.contains("window: tauri::WebviewWindow, action: String) -> Result<bool, IpcError>"),
        "{body}"
    );
    assert!(
        body.contains("match window_action_from(&action)? {"),
        "{body}"
    );

    let min = arm(body, "WindowAction::Minimize =>");
    assert!(min.contains("window.minimize()"), "{min}");

    let toggle = arm(body, "WindowAction::ToggleMaximize =>");
    assert!(
        toggle.contains("if window.is_maximized().map_err(window_error)? {"),
        "развёрнуто → вернуть: {toggle}"
    );
    assert!(!toggle.contains('!'), "условие без отрицания: {toggle}");
    let is_max = toggle
        .find("window.is_maximized()")
        .unwrap_or_else(|| panic!("is_maximized: {toggle}"));
    let unmax = toggle
        .find("window.unmaximize()")
        .unwrap_or_else(|| panic!("unmaximize: {toggle}"));
    let max = toggle
        .find("window.maximize()")
        .unwrap_or_else(|| panic!("maximize: {toggle}"));
    assert!(
        is_max < unmax && unmax < max,
        "развёрнуто → вернуть, иначе развернуть: {toggle}"
    );

    let close = arm(body, "WindowAction::Close =>");
    let c = close
        .find("window.close()")
        .unwrap_or_else(|| panic!("close: {close}"));
    let r = close
        .find("return Ok(false);")
        .unwrap_or_else(|| panic!("return Ok(false): {close}"));
    assert!(c < r, "{close}");

    let drag = arm(body, "WindowAction::StartDrag =>");
    assert!(drag.contains("window.start_dragging()"), "{drag}");

    let state = arm(body, "WindowAction::State =>");
    assert_eq!(
        state.lines().next().unwrap_or("").trim(),
        "{}",
        "state ничего не делает с окном"
    );

    assert!(
        body.trim_end()
            .ends_with("window.is_maximized().map_err(window_error)"),
        "ответ — развёрнуто ли окно после действия: {body}"
    );
    for call in [
        "window.minimize()",
        "window.unmaximize()",
        "window.maximize()",
        "window.close()",
        "window.start_dragging()",
        "window.is_maximized()",
    ] {
        for (i, _) in body.match_indices(call) {
            assert!(
                body[i + call.len()..].starts_with(".map_err(window_error)"),
                "ошибка {call} не глотается: {body}"
            );
        }
    }
}

#[test]
fn c6_window_error_code_and_text() {
    let ipc = src("src/interfaces/ipc_commands.rs");
    let body = body_of(&ipc, "fn window_error(e: tauri::Error) -> IpcError {");
    let flat: String = body.split_whitespace().collect::<Vec<_>>().join(" ");
    assert!(
        flat.contains(
            "IpcError::new( \"window_error\", format!(\"Не удалось выполнить действие с окном: {e}\"), )"
        ),
        "{flat}"
    );
}
