pub mod analysis;
pub mod domain;
pub mod engine;
pub mod interfaces;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .manage(interfaces::timetravel_ipc::LoadedSessionCache::default())
        .invoke_handler(tauri::generate_handler![
            interfaces::ipc_commands::get_system_status,
            interfaces::ipc_commands::set_window_theme,
            interfaces::ipc_commands::window_control,
            interfaces::session_ipc::list_antigravity_sessions,
            interfaces::session_ipc::load_session_details,
            interfaces::session_ipc::open_session_db,
            interfaces::session_ipc::load_subagent_sessions,
            interfaces::ipc_commands::read_project_rules,
            interfaces::ipc_commands::read_commit_files,
            interfaces::timetravel_ipc::get_timetravel_snapshot
        ])
        .setup(|app| {
            // Своя строка заголовка (App.tsx): системную строку Windows убираем.
            if let Some(window) = tauri::Manager::get_webview_window(app, "main") {
                window.set_decorations(false)?;
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
