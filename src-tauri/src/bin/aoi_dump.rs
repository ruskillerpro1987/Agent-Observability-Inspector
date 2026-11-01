use std::env;
use std::process::ExitCode;

use antigravity_inspector_lib::interfaces::open_session_db_from_path;

fn main() -> ExitCode {
    let args: Vec<String> = env::args().skip(1).collect();
    if args.len() != 1 {
        eprintln!("usage: aoi_dump <path.db>");
        return ExitCode::from(2);
    }
    match open_session_db_from_path(&args[0]) {
        Ok(dto) => match serde_json::to_string(&dto) {
            Ok(json) => {
                println!("{json}");
                ExitCode::SUCCESS
            }
            Err(e) => {
                eprintln!("{e}");
                ExitCode::from(1)
            }
        },
        Err(e) => {
            eprintln!("{}", e.message);
            ExitCode::from(1)
        }
    }
}
