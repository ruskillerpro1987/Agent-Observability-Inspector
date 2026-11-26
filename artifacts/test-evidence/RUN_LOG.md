# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-26T10:55:04.976Z, HEAD `5106207`

### RUN-8873 — step 8.12 red npm test
- Время: 2026-11-26T10:55:15.348Z · длительность 133.6s
- HEAD: `f4877f3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8873.log` (sha256 75ef36c648826fa3)

```text
   × 8.12 ruleReaderFromFiles > R1 текст файла по пути; пустой текст — есть файл (""), а не null 8ms
   × 8.12 ruleReaderFromFiles > R2 путь сверяется без учёта регистра и вида косой черты 1ms
   × 8.12 ruleReaderFromFiles > R3 чего нет в ответе — null (файл, папка, папка вместо файла и наоборот) 0ms
   × 8.12 ruleReaderFromFiles > R4 listDir отдаёт копию: правка результата не меняет ответ 0ms
   × 8.12 ruleReaderFromFiles > R5 homeDir — home_dir ответа как есть (и null) 0ms
   × 8.12 ruleReaderFromFiles > R6 автоправила по ответу — как по диску: always_on из папки, AGENTS.md, глобальный GEMINI.md 0ms
   × 8.12 ruleReaderFromFiles > R7 одинаковый путь в ответе дважды — берётся последний 0ms
   × 8.12 applySessionInputs — входы проверки, как у aoi_audit > S1 правила сессии из базы (не ветка btw): автоправила из injected, user_global — через homeDir; неподставленные 1ms
   × 8.12 applySessionInputs — входы проверки, как у aoi_audit > S2 правила сессии без файлов правил: user_global — «~/.gemini/GEMINI.md» 0ms
   × 8.12 applySessionInputs — входы проверки, как у aoi_audit > S3 ветка btw (тип 22) или правил сессии нет — автоправила с диска, неподставленных нет 0ms
   × 8.12 applySessionInputs — входы проверки, как у aoi_audit > S4 нет ни правил сессии, ни файлов — автоправила не задаются 0ms
   × 8.12 applySessionInputs — входы проверки, как у aoi_audit > S5 autoRules: false — автоправила не трогаются 0ms
   × 8.12 applySessionInputs — входы проверки, как у aoi_audit > S6 процесс: есть scripts/evidence.mjs (даже пустой) — доступен, правила из evidence.config.json 0ms
   × 8.12 applySessionInputs — входы проверки, как у aoi_audit > S7 процесс: корень с косой в конце — те же пути 0ms
   × 8.12 applySessionInputs — входы проверки, как у aoi_audit > S8 процесс: нет evidence.mjs — недоступен, правила не читаются (даже при config) 0ms
   × 8.12 applySessionInputs — входы проверки, как у aoi_audit > S9 процесс: evidence.mjs есть, config нет — правила null 0ms
   × 8.12 applySessionInputs — входы проверки, как у aoi_audit > S10 process: false — процесс не трогается 0ms
   × 8.12 applySessionInputs — входы проверки, как у aoi_audit > S11 родительская сессия переносится как есть (и null) 0ms
   × 8.12 демо: read_project_rules > D2 известный корень — записанный ответ как есть 6ms
   × 8.12 демо: read_project_rules > D3 незаписанный корень — ошибка demo_rules с корнем в тексте; без корня — пустые кавычки 14ms
   × 8.12 демо: read_project_rules > D4 без раздела project_rules (или не объект) данные не принимаются 8ms
   × 8.12 демо: read_project_rules > D6 Antigravity: правила проекта, evidence.mjs и config есть; aoi_bench — только домашние правила 13ms
   × 8.12 ipcClient.loadProjectRules > I1 команда read_project_rules с аргументом root; ответ как есть 6ms
   × 8.12 ipcClient.loadProjectRules > I2 ошибка команды — IpcCommandError с текстом и кодом 10ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 1113c47e-fc8f-43b0-aece-699d1fd533b7: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1343ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 16d2fec1-6d80-431b-a3fe-9fe1849b1389: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1090ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 2e63b300-bb2e-4b7d-9013-fec018b2eebf: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1065ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 7363ff4a-5f34-40b5-85c8-0b899c254816: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 128ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 75424907-12ef-4f9d-b183-6f53a070d806: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 114ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 8a46eebf-2c82-40fc-966b-e5e35efd6f76: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1047ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 91d11989-e585-4ced-bfc6-576f90c6c43d: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1051ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 99115745-f794-48b4-9b29-899dd25cfab2: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1056ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 a782b9e9-c60c-4b5a-91c0-2ad97c04d255: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1042ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 a8eb3a39-8fe1-44bb-83d6-aeaca9c55541: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1043ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 aa276cad-b809-471b-ae06-ff9451c2de96: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1034ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 ba65fa89-59fc-4241-99d3-268fbebefd6f: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1055ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 1113c47e-fc8f-43b0-aece-699d1fd533b7: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1041ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 2e63b300-bb2e-4b7d-9013-fec018b2eebf: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1061ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 7363ff4a-5f34-40b5-85c8-0b899c254816: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 203ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 75424907-12ef-4f9d-b183-6f53a070d806: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 262ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 8a46eebf-2c82-40fc-966b-e5e35efd6f76: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1062ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 91d11989-e585-4ced-bfc6-576f90c6c43d: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1050ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 99115745-f794-48b4-9b29-899dd25cfab2: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1067ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 a782b9e9-c60c-4b5a-91c0-2ad97c04d255: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1042ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 a8eb3a39-8fe1-44bb-83d6-aeaca9c55541: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1032ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 aa276cad-b809-471b-ae06-ff9451c2de96: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1039ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 ba65fa89-59fc-4241-99d3-268fbebefd6f: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1037ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W3 корень не угадан по командам — берётся папка проекта из базы; настройки закрыты 1025ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W3b корень по командам важнее папки из базы 94ms
   × 8.12 чтение файлов правил > W5 пока правила читаются — «Читаю правила проекта…», ни вердикта, ни кнопок; потом вердикт 105ms
   × 8.12 чтение файлов правил > W6 ошибка чтения — сообщение с текстом ошибки, вердикт без файлов правил (75424907 — «Нарушения» 1/3) 392ms
   × 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules» 316ms
   × 8.12 чтение файлов правил > W8 смена корня — правила читаются для нового корня (без пробелов); поздний ответ старого корня не применяется 71ms
   × 8.12 чтение файлов правил > W8c файлы правил старого корня не попадают в проверку нового, даже на один показ 162ms
   × 8.12 чтение файлов правил > W9 корень стёрт — «Не удалось определить корень», новых чтений нет 82ms
   × 8.12 настройки аудита живут у сессии > W10 снятая галочка и вердикт сохраняются при переходе на «Ленту» и обратно; правила не перечитываются 59ms
   × 8.12 настройки аудита живут у сессии > W11 другая сессия — настройки сначала, правила читаются для её корня 1134ms
   × 8.12 настройки аудита живут у сессии > W12 правила читаются при открытии сессии, ещё на «Ленте» (вкладка «Аудит» не открыта) 8ms
   × 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W15 applySessionInputs: корень, автоправила и процесс включены, правила и тип сессии из базы, файлы правил из ответа 46ms
   × 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W16 тип ветки и родитель берутся из сведений сессии; снятый «Процесс» — process: false 1022ms
--- tail ---
This might cause false positive tests. Resolve unhandled errors to make sure your tests are not affected.
⎯⎯⎯⎯ Unhandled Rejection ⎯⎯⎯⎯⎯
Error: поздно
 ❯ src/components/audit/auditWindow812.test.tsx:218:40
    216|     await waitVerdict();
    217|     const after = verdict()!.textContent;
    218|     await act(async () => first.reject(new Error('поздно')));
       |                                        ^
    219|     expect(screen.queryByRole('alert')).toBeNull();
    220|     expect(verdict()!.textContent).toBe(after);
 ❯ node_modules/@testing-library/react/dist/act-compat.js:47:24
 ❯ process.env.NODE_ENV.exports.act node_modules/react/cjs/react.development.js:890:22
 ❯ Proxy.<anonymous> node_modules/@testing-library/react/dist/act-compat.js:46:25
 ❯ src/components/audit/auditWindow812.test.tsx:218:11
 ❯ node_modules/@vitest/runner/dist/chunk-hooks.js:752:20
This error originated in "src/components/audit/auditWindow812.test.tsx" test file. It doesn't mean the error was thrown inside the file itself, but while it was running.
The latest test that might've caused the error is "W8b поздняя ошибка старого корня тоже не применяется". It might mean one of the following:
- The error was thrown, while Vitest was running this test.
- If the error occurred after the test had been completed, this was the last documented test before it was thrown.
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯
 Test Files  3 failed | 274 passed (277)
      Tests  61 failed | 4512 passed (4573)
     Errors  1 error
   Start at  11:55:16
   Duration  132.47s (transform 11.97s, setup 0ms, collect 47.80s, tests 452.29s, environment 98.78s, prepare 39.07s)
```

### RUN-8874 — step 8.12 red cargo test
- Время: 2026-11-26T10:57:29.075Z · длительность 47.0s
- HEAD: `f4877f3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8874.log` (sha256 1408e31e50e5015e)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.56s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test p10_command_registered_after_load_subagent_sessions ... FAILED
test p2_missing_files_and_dirs_are_absent_not_errors ... FAILED
test p4_empty_root_reads_only_home ... FAILED
test p7_rules_path_that_is_a_file_is_not_a_dir ... FAILED
test p3_root_trimmed_spaces_and_trailing_slashes ... FAILED
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... FAILED
test p8_text_lossy_utf8_and_bom_kept ... FAILED
test p6_directory_named_like_file_is_not_read ... FAILED
test p1_full_project_and_home_in_fixed_order ... FAILED
thread 'p10_command_registered_after_load_subagent_sessions' (6224) panicked at tests\project_rules812_test.rs:257:10:
thread 'p2_missing_files_and_dirs_are_absent_not_errors' (11432) panicked at src\interfaces\ipc_commands.rs:149:5:
thread 'p4_empty_root_reads_only_home' (14824) panicked at src\interfaces\ipc_commands.rs:149:5:
thread 'p7_rules_path_that_is_a_file_is_not_a_dir' (16324) panicked at src\interfaces\ipc_commands.rs:149:5:
thread 'p3_root_trimmed_spaces_and_trailing_slashes' (9048) panicked at src\interfaces\ipc_commands.rs:149:5:
thread 'p5_home_dir_returned_as_given_paths_built_from_trimmed' (39512) panicked at src\interfaces\ipc_commands.rs:149:5:
thread 'p8_text_lossy_utf8_and_bom_kept' (6100) panicked at src\interfaces\ipc_commands.rs:149:5:
thread 'p6_directory_named_like_file_is_not_read' (3204) panicked at src\interfaces\ipc_commands.rs:149:5:
thread 'p1_full_project_and_home_in_fixed_order' (38116) panicked at src\interfaces\ipc_commands.rs:149:5:
test result: FAILED. 1 passed; 9 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test project_rules812_test`
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.48s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.29s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.29s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.45s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test c3_command_registered_once_after_set_window_theme ... FAILED
thread 'c3_command_registered_once_after_set_window_theme' (33268) panicked at tests\window_control89_test.rs:85:5:
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
test w4_command_registered_once ... FAILED
thread 'w4_command_registered_once' (3424) panicked at tests\window_theme88_test.rs:64:5:
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_theme88_test`
--- tail ---
---- w4_command_registered_once stdout ----
thread 'w4_command_registered_once' (3424) panicked at tests\window_theme88_test.rs:64:5:
assertion `left == right` failed: в списке команд 9 команд (с шага 8.9 — и window_control, с 8.12 — read_project_rules): ["interfaces::ipc_commands::get_system_status", "interfaces::ipc_commands::set_window_theme", "interfaces::ipc_commands::window_control", "interfaces::session_ipc::list_antigravity_sessions", "interfaces::session_ipc::load_session_details", "interfaces::session_ipc::open_session_db", "interfaces::session_ipc::load_subagent_sessions", "interfaces::timetravel_ipc::get_timetravel_snapshot"]
  left: 8
 right: 9
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    w4_command_registered_once
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_theme88_test`
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: 3 targets failed:
    `--test project_rules812_test`
    `--test window_control89_test`
    `--test window_theme88_test`
```

### RUN-8875 — step 8.12 typecheck
- Время: 2026-11-26T10:59:54.360Z · длительность 8.2s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8875.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-8876 — step 8.12 build
- Время: 2026-11-26T11:00:02.707Z · длительность 9.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8876.log` (sha256 05ff75a00fd4d607)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 104 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                     0.41 kB │ gzip:   0.28 kB
dist/assets/codicon-CMYWzYni.ttf  149.51 kB
dist/assets/index-BF8kOvsY.css     49.16 kB │ gzip:   9.80 kB
dist/assets/index-elFIs8Sh.js     504.31 kB │ gzip: 157.34 kB
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rollupOptions.output.manualChunks to improve chunking: https://rollupjs.org/configuration-options/#output-manualchunks
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 1.90s
```

### RUN-8877 — step 8.12 cargo fmt
- Время: 2026-11-26T11:00:12.381Z · длительность 0.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8877.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-8878 — step 8.12 cargo clippy
- Время: 2026-11-26T11:00:13.168Z · длительность 6.8s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8878.log` (sha256 dc18626b5642886f)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 6.66s
```

### RUN-8879 — step 8.12 cargo test
- Время: 2026-11-26T11:00:20.169Z · длительность 49.8s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8879.log` (sha256 7ac3860b9f73dd17)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.69s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.23s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.69s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.29s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w5_command_uses_parser_and_window ... ok
test w4_command_registered_once ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8880 — step 8.12 npm test
- Время: 2026-11-26T11:01:10.154Z · длительность 131.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8880.log` (sha256 ff78960879993c1e)

```text
 Test Files  277 passed (277)
      Tests  4573 passed (4573)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  4177ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  672ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  4665ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4799ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6503ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3499ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3481ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1241ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  965ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3709ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3726ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3921ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  620ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  699ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  713ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  727ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  764ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  714ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  566ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  617ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  333ms
 Test Files  277 passed (277)
      Tests  4573 passed (4573)
   Start at  12:01:10
   Duration  130.54s (transform 12.64s, setup 0ms, collect 49.48s, tests 349.26s, environment 100.78s, prepare 39.60s)
```

### MUT-001 — 8.12 ipc_commands: без обрезки пробелов корня (начат)
### RUN-8881 — MUT-001 baseline
- Время: 2026-11-26T11:04:59.438Z · длительность 0.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8881.log` (sha256 6209222160b299ab)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.40s
     Running tests\project_rules812_test.rs (src-tauri\target\debug\deps\project_rules812_test-b059f16cd39de408.exe)
running 10 tests
test p10_command_registered_after_load_subagent_sessions ... ok
test p2_missing_files_and_dirs_are_absent_not_errors ... ok
test p9_serialized_field_names ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p4_empty_root_reads_only_home ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
```

### RUN-8882 — MUT-001 mutant
- Время: 2026-11-26T11:05:00.012Z · длительность 7.2s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8882.log` (sha256 8b73acdc2df7300f)

```text
test p3_root_trimmed_spaces_and_trailing_slashes ... FAILED
thread 'p3_root_trimmed_spaces_and_trailing_slashes' (19828) panicked at tests\project_rules812_test.rs:138:9:
test result: FAILED. 9 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test project_rules812_test`
error: 1 target failed:
--- tail ---
     Running tests\project_rules812_test.rs (src-tauri\target\debug\deps\project_rules812_test-b059f16cd39de408.exe)
running 10 tests
test p10_command_registered_after_load_subagent_sessions ... ok
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... ok
test p2_missing_files_and_dirs_are_absent_not_errors ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p4_empty_root_reads_only_home ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... FAILED
test p9_serialized_field_names ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p1_full_project_and_home_in_fixed_order ... ok
failures:
---- p3_root_trimmed_spaces_and_trailing_slashes stdout ----
thread 'p3_root_trimmed_spaces_and_trailing_slashes' (19828) panicked at tests\project_rules812_test.rs:138:9:
assertion `left == right` failed: корень «  C:/Users/Admin/AppData/Local/Temp/aoi_rules812_trim_41036_1//  »
  left: []
 right: [ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_trim_41036_1/AGENTS.md", text: "x" }]
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    p3_root_trimmed_spaces_and_trailing_slashes
test result: FAILED. 9 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test project_rules812_test`
error: 1 target failed:
    `--test project_rules812_test`
```

### RUN-8883 — MUT-001 restored
- Время: 2026-11-26T11:05:07.258Z · длительность 6.7s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8883.log` (sha256 5811986b40efb3e0)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.65s
     Running tests\project_rules812_test.rs (src-tauri\target\debug\deps\project_rules812_test-b059f16cd39de408.exe)
running 10 tests
test p10_command_registered_after_load_subagent_sessions ... ok
test p2_missing_files_and_dirs_are_absent_not_errors ... ok
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... ok
test p9_serialized_field_names ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p4_empty_root_reads_only_home ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
```

### MUT-001 — итог: 8.12 ipc_commands: без обрезки пробелов корня
- HEAD: `10bc5ff`
- blob: `ab4b3fe344fab7e835b6b9ebc7f42e5d52e19fb0`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: f2fd22c31168d6cf4f6f9a1a98b17e23402cda3a3b1f5d9d7e4fa6a8c483590f · sha256 до/после: f2fd22c31168 / f2fd22c31168)
- Мутация: `path.trim().trim_end_matches(['/', '\\'])` → `path.trim_end_matches(['/', '\\'])`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Прогоны: baseline RUN-8881 (exit 0) · mutant RUN-8882 (exit 101) · restored RUN-8883 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 10 failed)**

### MUT-002 — 8.12 ipc_commands: обрезка только / (начат)
### RUN-8884 — MUT-002 baseline
- Время: 2026-11-26T11:05:14.269Z · длительность 0.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8884.log` (sha256 46ea15b9229f7364)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.45s
     Running tests\project_rules812_test.rs (src-tauri\target\debug\deps\project_rules812_test-b059f16cd39de408.exe)
running 10 tests
test p10_command_registered_after_load_subagent_sessions ... ok
test p2_missing_files_and_dirs_are_absent_not_errors ... ok
test p4_empty_root_reads_only_home ... ok
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... ok
test p9_serialized_field_names ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p1_full_project_and_home_in_fixed_order ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
```

### RUN-8885 — MUT-002 mutant
- Время: 2026-11-26T11:05:14.892Z · длительность 11.3s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8885.log` (sha256 a83108d91d44988b)

```text
test p3_root_trimmed_spaces_and_trailing_slashes ... FAILED
thread 'p3_root_trimmed_spaces_and_trailing_slashes' (37256) panicked at tests\project_rules812_test.rs:138:9:
test result: FAILED. 9 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 4.59s
error: test failed, to rerun pass `--test project_rules812_test`
error: 1 target failed:
--- tail ---
     Running tests\project_rules812_test.rs (src-tauri\target\debug\deps\project_rules812_test-b059f16cd39de408.exe)
running 10 tests
test p10_command_registered_after_load_subagent_sessions ... ok
test p2_missing_files_and_dirs_are_absent_not_errors ... ok
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p9_serialized_field_names ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... FAILED
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... ok
test p4_empty_root_reads_only_home ... ok
failures:
---- p3_root_trimmed_spaces_and_trailing_slashes stdout ----
thread 'p3_root_trimmed_spaces_and_trailing_slashes' (37256) panicked at tests\project_rules812_test.rs:138:9:
assertion `left == right` failed: корень «C:/Users/Admin/AppData/Local/Temp/aoi_rules812_trim_15056_2\»
  left: [ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_trim_15056_2\\/AGENTS.md", text: "x" }]
 right: [ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_trim_15056_2/AGENTS.md", text: "x" }]
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    p3_root_trimmed_spaces_and_trailing_slashes
test result: FAILED. 9 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 4.59s
error: test failed, to rerun pass `--test project_rules812_test`
error: 1 target failed:
    `--test project_rules812_test`
```

### RUN-8886 — MUT-002 restored
- Время: 2026-11-26T11:05:26.237Z · длительность 6.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8886.log` (sha256 b1bb55022a95651b)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.44s
     Running tests\project_rules812_test.rs (src-tauri\target\debug\deps\project_rules812_test-b059f16cd39de408.exe)
running 10 tests
test p10_command_registered_after_load_subagent_sessions ... ok
test p2_missing_files_and_dirs_are_absent_not_errors ... ok
test p9_serialized_field_names ... ok
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... ok
test p4_empty_root_reads_only_home ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
```

### MUT-002 — итог: 8.12 ipc_commands: обрезка только /
- HEAD: `10bc5ff`
- blob: `ab4b3fe344fab7e835b6b9ebc7f42e5d52e19fb0`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: f2fd22c31168d6cf4f6f9a1a98b17e23402cda3a3b1f5d9d7e4fa6a8c483590f · sha256 до/после: f2fd22c31168 / f2fd22c31168)
- Мутация: `path.trim().trim_end_matches(['/', '\\'])` → `path.trim().trim_end_matches('/')`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Прогоны: baseline RUN-8884 (exit 0) · mutant RUN-8885 (exit 101) · restored RUN-8886 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 10 failed)**

### MUT-003 — 8.12 ipc_commands: без сортировки имён (начат)
### RUN-8887 — MUT-003 baseline
- Время: 2026-11-26T11:05:33.036Z · длительность 0.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8887.log` (sha256 f7b3e56a6b06cba7)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.40s
     Running tests\project_rules812_test.rs (src-tauri\target\debug\deps\project_rules812_test-b059f16cd39de408.exe)
running 10 tests
test p10_command_registered_after_load_subagent_sessions ... ok
test p2_missing_files_and_dirs_are_absent_not_errors ... ok
test p9_serialized_field_names ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p4_empty_root_reads_only_home ... ok
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
```

### RUN-8888 — MUT-003 mutant
- Время: 2026-11-26T11:05:33.598Z · длительность 7.8s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8888.log` (sha256 07a7583b85097830)

```text
test p1_full_project_and_home_in_fixed_order ... FAILED
thread 'p1_full_project_and_home_in_fixed_order' (32200) panicked at tests\project_rules812_test.rs:106:5:
test result: FAILED. 9 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test project_rules812_test`
error: 1 target failed:
--- tail ---
     Running tests\project_rules812_test.rs (src-tauri\target\debug\deps\project_rules812_test-b059f16cd39de408.exe)
running 10 tests
test p10_command_registered_after_load_subagent_sessions ... ok
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... ok
test p2_missing_files_and_dirs_are_absent_not_errors ... ok
test p9_serialized_field_names ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p4_empty_root_reads_only_home ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... FAILED
failures:
---- p1_full_project_and_home_in_fixed_order stdout ----
thread 'p1_full_project_and_home_in_fixed_order' (32200) panicked at tests\project_rules812_test.rs:106:5:
assertion `left == right` failed
  left: ProjectRuleFilesDto { home_dir: Some("C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_28752_8"), files: [ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_28752_1/.agents/rules/a.md", text: "A" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_28752_1/.agents/rules/B.md", text: "---\ntrigger: always_on\n---\nB" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_28752_1/.agent/rules/c.MD", text: "C" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_28752_1/GEMINI.md", text: "g" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_28752_1/AGENTS.md", text: "a" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_28752_1/scripts/evidence.mjs", text: "// ev" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_28752_1/scripts/evidence.config.json", text: "{\"x\":1}" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_28752_8/.gemini/config/rules/r.md", text: "R" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_28752_8/.gemini/GEMINI.md", text: "HG" }], dirs: [ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_28752_1/.agents/rules", entries: ["a.md", "B.md", "notes.txt"] }, ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_28752_1/.agent/rules", entries: ["c.MD"] }, ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_28752_8/.gemini/config/rules", entries: ["r.md"] }] }
 right: ProjectRuleFilesDto { home_dir: Some("C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_28752_8"), files: [ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_28752_1/.agents/rules/B.md", text: "---\ntrigger: always_on\n---\nB" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_28752_1/.agents/rules/a.md", text: "A" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_28752_1/.agent/rules/c.MD", text: "C" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_28752_1/GEMINI.md", text: "g" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_28752_1/AGENTS.md", text: "a" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_28752_1/scripts/evidence.mjs", text: "// ev" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_28752_1/scripts/evidence.config.json", text: "{\"x\":1}" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_28752_8/.gemini/config/rules/r.md", text: "R" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_28752_8/.gemini/GEMINI.md", text: "HG" }], dirs: [ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_28752_1/.agents/rules", entries: ["B.md", "a.md", "notes.txt"] }, ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_28752_1/.agent/rules", entries: ["c.MD"] }, ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_28752_8/.gemini/config/rules", entries: ["r.md"] }] }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    p1_full_project_and_home_in_fixed_order
test result: FAILED. 9 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test project_rules812_test`
error: 1 target failed:
    `--test project_rules812_test`
```

### RUN-8889 — MUT-003 restored
- Время: 2026-11-26T11:05:41.489Z · длительность 6.4s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8889.log` (sha256 57a997fec03d3a17)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.30s
     Running tests\project_rules812_test.rs (src-tauri\target\debug\deps\project_rules812_test-b059f16cd39de408.exe)
running 10 tests
test p10_command_registered_after_load_subagent_sessions ... ok
test p2_missing_files_and_dirs_are_absent_not_errors ... ok
test p4_empty_root_reads_only_home ... ok
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... ok
test p9_serialized_field_names ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
```

### MUT-003 — итог: 8.12 ipc_commands: без сортировки имён
- HEAD: `10bc5ff`
- blob: `ab4b3fe344fab7e835b6b9ebc7f42e5d52e19fb0`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: f2fd22c31168d6cf4f6f9a1a98b17e23402cda3a3b1f5d9d7e4fa6a8c483590f · sha256 до/после: f2fd22c31168 / f2fd22c31168)
- Мутация: `entries.sort();` → `// entries.sort();`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Прогоны: baseline RUN-8887 (exit 0) · mutant RUN-8888 (exit 101) · restored RUN-8889 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 10 failed)**

### MUT-004 — 8.12 ipc_commands: .md с учётом регистра (начат)
### RUN-8890 — MUT-004 baseline
- Время: 2026-11-26T11:05:48.124Z · длительность 0.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8890.log` (sha256 8f1f84fa4b9a4eb2)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.40s
     Running tests\project_rules812_test.rs (src-tauri\target\debug\deps\project_rules812_test-b059f16cd39de408.exe)
running 10 tests
test p10_command_registered_after_load_subagent_sessions ... ok
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... ok
test p2_missing_files_and_dirs_are_absent_not_errors ... ok
test p9_serialized_field_names ... ok
test p4_empty_root_reads_only_home ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
```

### RUN-8891 — MUT-004 mutant
- Время: 2026-11-26T11:05:48.685Z · длительность 6.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8891.log` (sha256 157b4562052c9fe6)

```text
test p1_full_project_and_home_in_fixed_order ... FAILED
thread 'p1_full_project_and_home_in_fixed_order' (36456) panicked at tests\project_rules812_test.rs:106:5:
test result: FAILED. 9 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test project_rules812_test`
error: 1 target failed:
--- tail ---
     Running tests\project_rules812_test.rs (src-tauri\target\debug\deps\project_rules812_test-b059f16cd39de408.exe)
running 10 tests
test p10_command_registered_after_load_subagent_sessions ... ok
test p2_missing_files_and_dirs_are_absent_not_errors ... ok
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... ok
test p9_serialized_field_names ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p4_empty_root_reads_only_home ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... FAILED
failures:
---- p1_full_project_and_home_in_fixed_order stdout ----
thread 'p1_full_project_and_home_in_fixed_order' (36456) panicked at tests\project_rules812_test.rs:106:5:
assertion `left == right` failed
  left: ProjectRuleFilesDto { home_dir: Some("C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_9300_8"), files: [ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_9300_1/.agents/rules/B.md", text: "---\ntrigger: always_on\n---\nB" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_9300_1/.agents/rules/a.md", text: "A" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_9300_1/GEMINI.md", text: "g" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_9300_1/AGENTS.md", text: "a" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_9300_1/scripts/evidence.mjs", text: "// ev" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_9300_1/scripts/evidence.config.json", text: "{\"x\":1}" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_9300_8/.gemini/config/rules/r.md", text: "R" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_9300_8/.gemini/GEMINI.md", text: "HG" }], dirs: [ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_9300_1/.agents/rules", entries: ["B.md", "a.md", "notes.txt"] }, ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_9300_1/.agent/rules", entries: ["c.MD"] }, ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_9300_8/.gemini/config/rules", entries: ["r.md"] }] }
 right: ProjectRuleFilesDto { home_dir: Some("C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_9300_8"), files: [ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_9300_1/.agents/rules/B.md", text: "---\ntrigger: always_on\n---\nB" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_9300_1/.agents/rules/a.md", text: "A" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_9300_1/.agent/rules/c.MD", text: "C" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_9300_1/GEMINI.md", text: "g" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_9300_1/AGENTS.md", text: "a" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_9300_1/scripts/evidence.mjs", text: "// ev" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_9300_1/scripts/evidence.config.json", text: "{\"x\":1}" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_9300_8/.gemini/config/rules/r.md", text: "R" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_9300_8/.gemini/GEMINI.md", text: "HG" }], dirs: [ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_9300_1/.agents/rules", entries: ["B.md", "a.md", "notes.txt"] }, ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_9300_1/.agent/rules", entries: ["c.MD"] }, ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_9300_8/.gemini/config/rules", entries: ["r.md"] }] }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    p1_full_project_and_home_in_fixed_order
test result: FAILED. 9 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test project_rules812_test`
error: 1 target failed:
    `--test project_rules812_test`
```

### RUN-8892 — MUT-004 restored
- Время: 2026-11-26T11:05:55.242Z · длительность 6.4s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8892.log` (sha256 f0cf952277781066)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.28s
     Running tests\project_rules812_test.rs (src-tauri\target\debug\deps\project_rules812_test-b059f16cd39de408.exe)
running 10 tests
test p10_command_registered_after_load_subagent_sessions ... ok
test p2_missing_files_and_dirs_are_absent_not_errors ... ok
test p4_empty_root_reads_only_home ... ok
test p9_serialized_field_names ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
```

### MUT-004 — итог: 8.12 ipc_commands: .md с учётом регистра
- HEAD: `10bc5ff`
- blob: `ab4b3fe344fab7e835b6b9ebc7f42e5d52e19fb0`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: f2fd22c31168d6cf4f6f9a1a98b17e23402cda3a3b1f5d9d7e4fa6a8c483590f · sha256 до/после: f2fd22c31168 / f2fd22c31168)
- Мутация: `name.to_ascii_lowercase().ends_with(".md")` → `name.ends_with(".md")`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Прогоны: baseline RUN-8890 (exit 0) · mutant RUN-8891 (exit 101) · restored RUN-8892 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 10 failed)**

### MUT-005 — 8.12 ipc_commands: нет scripts/evidence.mjs (начат)
### RUN-8893 — MUT-005 baseline
- Время: 2026-11-26T11:06:01.839Z · длительность 0.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8893.log` (sha256 ebc7309d862618eb)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.40s
     Running tests\project_rules812_test.rs (src-tauri\target\debug\deps\project_rules812_test-b059f16cd39de408.exe)
running 10 tests
test p10_command_registered_after_load_subagent_sessions ... ok
test p2_missing_files_and_dirs_are_absent_not_errors ... ok
test p9_serialized_field_names ... ok
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p4_empty_root_reads_only_home ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
```

### RUN-8894 — MUT-005 mutant
- Время: 2026-11-26T11:06:02.403Z · длительность 6.2s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8894.log` (sha256 bb213020f94cb380)

```text
test p1_full_project_and_home_in_fixed_order ... FAILED
thread 'p1_full_project_and_home_in_fixed_order' (32984) panicked at tests\project_rules812_test.rs:106:5:
test result: FAILED. 9 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test project_rules812_test`
error: 1 target failed:
--- tail ---
     Running tests\project_rules812_test.rs (src-tauri\target\debug\deps\project_rules812_test-b059f16cd39de408.exe)
running 10 tests
test p10_command_registered_after_load_subagent_sessions ... ok
test p2_missing_files_and_dirs_are_absent_not_errors ... ok
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... ok
test p9_serialized_field_names ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p4_empty_root_reads_only_home ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... FAILED
failures:
---- p1_full_project_and_home_in_fixed_order stdout ----
thread 'p1_full_project_and_home_in_fixed_order' (32984) panicked at tests\project_rules812_test.rs:106:5:
assertion `left == right` failed
  left: ProjectRuleFilesDto { home_dir: Some("C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_15268_8"), files: [ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_15268_1/.agents/rules/B.md", text: "---\ntrigger: always_on\n---\nB" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_15268_1/.agents/rules/a.md", text: "A" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_15268_1/.agent/rules/c.MD", text: "C" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_15268_1/GEMINI.md", text: "g" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_15268_1/AGENTS.md", text: "a" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_15268_1/scripts/evidence.config.json", text: "{\"x\":1}" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_15268_8/.gemini/config/rules/r.md", text: "R" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_15268_8/.gemini/GEMINI.md", text: "HG" }], dirs: [ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_15268_1/.agents/rules", entries: ["B.md", "a.md", "notes.txt"] }, ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_15268_1/.agent/rules", entries: ["c.MD"] }, ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_15268_8/.gemini/config/rules", entries: ["r.md"] }] }
 right: ProjectRuleFilesDto { home_dir: Some("C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_15268_8"), files: [ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_15268_1/.agents/rules/B.md", text: "---\ntrigger: always_on\n---\nB" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_15268_1/.agents/rules/a.md", text: "A" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_15268_1/.agent/rules/c.MD", text: "C" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_15268_1/GEMINI.md", text: "g" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_15268_1/AGENTS.md", text: "a" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_15268_1/scripts/evidence.mjs", text: "// ev" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_15268_1/scripts/evidence.config.json", text: "{\"x\":1}" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_15268_8/.gemini/config/rules/r.md", text: "R" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_15268_8/.gemini/GEMINI.md", text: "HG" }], dirs: [ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_15268_1/.agents/rules", entries: ["B.md", "a.md", "notes.txt"] }, ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_15268_1/.agent/rules", entries: ["c.MD"] }, ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_15268_8/.gemini/config/rules", entries: ["r.md"] }] }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    p1_full_project_and_home_in_fixed_order
test result: FAILED. 9 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test project_rules812_test`
error: 1 target failed:
    `--test project_rules812_test`
```

### RUN-8895 — MUT-005 restored
- Время: 2026-11-26T11:06:08.696Z · длительность 6.3s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8895.log` (sha256 46556a4b8377c745)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.17s
     Running tests\project_rules812_test.rs (src-tauri\target\debug\deps\project_rules812_test-b059f16cd39de408.exe)
running 10 tests
test p10_command_registered_after_load_subagent_sessions ... ok
test p2_missing_files_and_dirs_are_absent_not_errors ... ok
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... ok
test p9_serialized_field_names ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p4_empty_root_reads_only_home ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
```

### MUT-005 — итог: 8.12 ipc_commands: нет scripts/evidence.mjs
- HEAD: `10bc5ff`
- blob: `ab4b3fe344fab7e835b6b9ebc7f42e5d52e19fb0`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: f2fd22c31168d6cf4f6f9a1a98b17e23402cda3a3b1f5d9d7e4fa6a8c483590f · sha256 до/после: f2fd22c31168 / f2fd22c31168)
- Мутация: `"scripts/evidence.mjs",` → `"scripts/no_evidence.mjs",`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Прогоны: baseline RUN-8893 (exit 0) · mutant RUN-8894 (exit 101) · restored RUN-8895 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 10 failed)**

### MUT-006 — 8.12 ipc_commands: home_dir None (начат)
### RUN-8896 — MUT-006 baseline
- Время: 2026-11-26T11:06:15.197Z · длительность 0.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8896.log` (sha256 b36d72ca00a478f1)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.38s
     Running tests\project_rules812_test.rs (src-tauri\target\debug\deps\project_rules812_test-b059f16cd39de408.exe)
running 10 tests
test p10_command_registered_after_load_subagent_sessions ... ok
test p2_missing_files_and_dirs_are_absent_not_errors ... ok
test p9_serialized_field_names ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p4_empty_root_reads_only_home ... ok
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
```

### RUN-8897 — MUT-006 mutant
- Время: 2026-11-26T11:06:15.743Z · длительность 6.3s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8897.log` (sha256 6be2ed2b25f52260)

```text
test p4_empty_root_reads_only_home ... FAILED
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... FAILED
test p1_full_project_and_home_in_fixed_order ... FAILED
thread 'p4_empty_root_reads_only_home' (29416) panicked at tests\project_rules812_test.rs:159:9:
thread 'p5_home_dir_returned_as_given_paths_built_from_trimmed' (12164) panicked at tests\project_rules812_test.rs:170:5:
thread 'p1_full_project_and_home_in_fixed_order' (33336) panicked at tests\project_rules812_test.rs:106:5:
test result: FAILED. 7 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test project_rules812_test`
error: 1 target failed:
--- tail ---
failures:
---- p4_empty_root_reads_only_home stdout ----
thread 'p4_empty_root_reads_only_home' (29416) panicked at tests\project_rules812_test.rs:159:9:
assertion `left == right` failed
  left: None
 right: Some("C:/Users/Admin/AppData/Local/Temp/aoi_rules812_homeonly_12980_3")
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- p5_home_dir_returned_as_given_paths_built_from_trimmed stdout ----
thread 'p5_home_dir_returned_as_given_paths_built_from_trimmed' (12164) panicked at tests\project_rules812_test.rs:170:5:
assertion `left == right` failed
  left: None
 right: Some("C:/Users/Admin/AppData/Local/Temp/aoi_rules812_homeslash_12980_4/")
---- p1_full_project_and_home_in_fixed_order stdout ----
thread 'p1_full_project_and_home_in_fixed_order' (33336) panicked at tests\project_rules812_test.rs:106:5:
assertion `left == right` failed
  left: ProjectRuleFilesDto { home_dir: None, files: [ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_12980_0/.agents/rules/B.md", text: "---\ntrigger: always_on\n---\nB" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_12980_0/.agents/rules/a.md", text: "A" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_12980_0/.agent/rules/c.MD", text: "C" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_12980_0/GEMINI.md", text: "g" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_12980_0/AGENTS.md", text: "a" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_12980_0/scripts/evidence.mjs", text: "// ev" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_12980_0/scripts/evidence.config.json", text: "{\"x\":1}" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_12980_8/.gemini/config/rules/r.md", text: "R" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_12980_8/.gemini/GEMINI.md", text: "HG" }], dirs: [ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_12980_0/.agents/rules", entries: ["B.md", "a.md", "notes.txt"] }, ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_12980_0/.agent/rules", entries: ["c.MD"] }, ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_12980_8/.gemini/config/rules", entries: ["r.md"] }] }
 right: ProjectRuleFilesDto { home_dir: Some("C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_12980_8"), files: [ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_12980_0/.agents/rules/B.md", text: "---\ntrigger: always_on\n---\nB" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_12980_0/.agents/rules/a.md", text: "A" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_12980_0/.agent/rules/c.MD", text: "C" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_12980_0/GEMINI.md", text: "g" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_12980_0/AGENTS.md", text: "a" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_12980_0/scripts/evidence.mjs", text: "// ev" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_12980_0/scripts/evidence.config.json", text: "{\"x\":1}" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_12980_8/.gemini/config/rules/r.md", text: "R" }, ProjectRuleFileDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_12980_8/.gemini/GEMINI.md", text: "HG" }], dirs: [ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_12980_0/.agents/rules", entries: ["B.md", "a.md", "notes.txt"] }, ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_root_12980_0/.agent/rules", entries: ["c.MD"] }, ProjectRuleDirDto { path: "C:/Users/Admin/AppData/Local/Temp/aoi_rules812_home_12980_8/.gemini/config/rules", entries: ["r.md"] }] }
failures:
    p1_full_project_and_home_in_fixed_order
    p4_empty_root_reads_only_home
    p5_home_dir_returned_as_given_paths_built_from_trimmed
test result: FAILED. 7 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test project_rules812_test`
error: 1 target failed:
    `--test project_rules812_test`
```

### RUN-8898 — MUT-006 restored
- Время: 2026-11-26T11:06:22.107Z · длительность 6.2s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8898.log` (sha256 04491907c669af81)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.16s
     Running tests\project_rules812_test.rs (src-tauri\target\debug\deps\project_rules812_test-b059f16cd39de408.exe)
running 10 tests
test p10_command_registered_after_load_subagent_sessions ... ok
test p2_missing_files_and_dirs_are_absent_not_errors ... ok
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... ok
test p9_serialized_field_names ... ok
test p4_empty_root_reads_only_home ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
```

### MUT-006 — итог: 8.12 ipc_commands: home_dir None
- HEAD: `10bc5ff`
- blob: `ab4b3fe344fab7e835b6b9ebc7f42e5d52e19fb0`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: f2fd22c31168d6cf4f6f9a1a98b17e23402cda3a3b1f5d9d7e4fa6a8c483590f · sha256 до/после: f2fd22c31168 / f2fd22c31168)
- Мутация: `home_dir: home.map(str::to_string),` → `home_dir: None,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --no-fail-fast`
- Прогоны: baseline RUN-8896 (exit 0) · mutant RUN-8897 (exit 101) · restored RUN-8898 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 10 failed)**

### MUT-007 — 8.12 lib.rs: команда не зарегистрирована (начат)
### RUN-8899 — MUT-007 baseline
- Время: 2026-11-26T11:06:28.579Z · длительность 2.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --test window_control89_test --test window_theme88_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8899.log` (sha256 6ba4dad18ba0b119)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... ok
test p4_empty_root_reads_only_home ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w5_command_uses_parser_and_window ... ok
test w4_command_registered_once ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8900 — MUT-007 mutant
- Время: 2026-11-26T11:06:31.137Z · длительность 10.4s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --test window_control89_test --test window_theme88_test --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8900.log` (sha256 9606ca8d6e71d01f)

```text
test p10_command_registered_after_load_subagent_sessions ... FAILED
thread 'p10_command_registered_after_load_subagent_sessions' (26772) panicked at tests\project_rules812_test.rs:257:10:
test result: FAILED. 9 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test project_rules812_test`
test c3_command_registered_once_after_set_window_theme ... FAILED
thread 'c3_command_registered_once_after_set_window_theme' (41552) panicked at tests\window_control89_test.rs:85:5:
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
test w4_command_registered_once ... FAILED
thread 'w4_command_registered_once' (32836) panicked at tests\window_theme88_test.rs:64:5:
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_theme88_test`
error: 3 targets failed:
--- tail ---
    c3_command_registered_once_after_set_window_theme
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w5_command_uses_parser_and_window ... ok
test w4_command_registered_once ... FAILED
failures:
---- w4_command_registered_once stdout ----
thread 'w4_command_registered_once' (32836) panicked at tests\window_theme88_test.rs:64:5:
assertion `left == right` failed: в списке команд 9 команд (с шага 8.9 — и window_control, с 8.12 — read_project_rules): ["interfaces::ipc_commands::get_system_status", "interfaces::ipc_commands::set_window_theme", "interfaces::ipc_commands::window_control", "interfaces::session_ipc::list_antigravity_sessions", "interfaces::session_ipc::load_session_details", "interfaces::session_ipc::open_session_db", "interfaces::session_ipc::load_subagent_sessions", "interfaces::timetravel_ipc::get_timetravel_snapshot"]
  left: 8
 right: 9
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    w4_command_registered_once
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_theme88_test`
error: 3 targets failed:
    `--test project_rules812_test`
    `--test window_control89_test`
    `--test window_theme88_test`
```

### RUN-8901 — MUT-007 restored
- Время: 2026-11-26T11:06:41.638Z · длительность 10.3s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --test window_control89_test --test window_theme88_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8901.log` (sha256 6f9146a3f86e1aff)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test p4_empty_root_reads_only_home ... ok
test p9_serialized_field_names ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w4_command_registered_once ... ok
test w5_command_uses_parser_and_window ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-007 — итог: 8.12 lib.rs: команда не зарегистрирована
- HEAD: `10bc5ff`
- blob: `323a5cbbe871a54c0be048575c5c86e485d3dbdf`
- Файл: `src-tauri/src/lib.rs` (sha256: 6266169f3f3b9a291b95479af6a3446248a9b0595a101c902fac994d5bc47c2f · sha256 до/после: 6266169f3f3b / 6266169f3f3b)
- Мутация: `            interfaces::ipc_commands::read_project_rules,
` → ``
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --test window_control89_test --test window_theme88_test --no-fail-fast`
- Прогоны: baseline RUN-8899 (exit 0) · mutant RUN-8900 (exit 101) · restored RUN-8901 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 21 failed)**

### MUT-008 — 8.12 lib.rs: window_control не зарегистрирована (начат)
### RUN-8902 — MUT-008 baseline
- Время: 2026-11-26T11:06:52.242Z · длительность 0.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --test window_control89_test --test window_theme88_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8902.log` (sha256 ea7279dad0721820)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p4_empty_root_reads_only_home ... ok
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w4_command_registered_once ... ok
test w5_command_uses_parser_and_window ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8903 — MUT-008 mutant
- Время: 2026-11-26T11:06:52.817Z · длительность 9.7s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --test window_control89_test --test window_theme88_test --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8903.log` (sha256 398ba19134fa8cdc)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test c3_command_registered_once_after_set_window_theme ... FAILED
thread 'c3_command_registered_once_after_set_window_theme' (34568) panicked at tests\window_control89_test.rs:85:5:
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
test w4_command_registered_once ... FAILED
thread 'w4_command_registered_once' (6888) panicked at tests\window_theme88_test.rs:64:5:
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_theme88_test`
error: 2 targets failed:
--- tail ---
failures:
    c3_command_registered_once_after_set_window_theme
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w5_command_uses_parser_and_window ... ok
test w4_command_registered_once ... FAILED
failures:
---- w4_command_registered_once stdout ----
thread 'w4_command_registered_once' (6888) panicked at tests\window_theme88_test.rs:64:5:
assertion `left == right` failed: в списке команд 9 команд (с шага 8.9 — и window_control, с 8.12 — read_project_rules): ["interfaces::ipc_commands::get_system_status", "interfaces::ipc_commands::set_window_theme", "interfaces::session_ipc::list_antigravity_sessions", "interfaces::session_ipc::load_session_details", "interfaces::session_ipc::open_session_db", "interfaces::session_ipc::load_subagent_sessions", "interfaces::ipc_commands::read_project_rules", "interfaces::timetravel_ipc::get_timetravel_snapshot"]
  left: 8
 right: 9
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    w4_command_registered_once
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_theme88_test`
error: 2 targets failed:
    `--test window_control89_test`
    `--test window_theme88_test`
```

### RUN-8904 — MUT-008 restored
- Время: 2026-11-26T11:07:02.570Z · длительность 9.7s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --test window_control89_test --test window_theme88_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8904.log` (sha256 1b6b393c649070dd)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test p9_serialized_field_names ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p4_empty_root_reads_only_home ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p1_full_project_and_home_in_fixed_order ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w4_command_registered_once ... ok
test w5_command_uses_parser_and_window ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-008 — итог: 8.12 lib.rs: window_control не зарегистрирована
- HEAD: `10bc5ff`
- blob: `323a5cbbe871a54c0be048575c5c86e485d3dbdf`
- Файл: `src-tauri/src/lib.rs` (sha256: 6266169f3f3b9a291b95479af6a3446248a9b0595a101c902fac994d5bc47c2f · sha256 до/после: 6266169f3f3b / 6266169f3f3b)
- Мутация: `            interfaces::ipc_commands::window_control,
` → ``
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --test window_control89_test --test window_theme88_test --no-fail-fast`
- Прогоны: baseline RUN-8902 (exit 0) · mutant RUN-8903 (exit 101) · restored RUN-8904 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 21 failed)**

### MUT-009 — 8.12 lib.rs: set_window_theme не зарегистрирована (начат)
### RUN-8905 — MUT-009 baseline
- Время: 2026-11-26T11:07:12.579Z · длительность 0.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --test window_control89_test --test window_theme88_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8905.log` (sha256 71c209e5f1fb8741)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test p9_serialized_field_names ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p4_empty_root_reads_only_home ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w4_command_registered_once ... ok
test w5_command_uses_parser_and_window ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8906 — MUT-009 mutant
- Время: 2026-11-26T11:07:13.147Z · длительность 9.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --test window_control89_test --test window_theme88_test --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8906.log` (sha256 fb3eb74e9698a805)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test c3_command_registered_once_after_set_window_theme ... FAILED
thread 'c3_command_registered_once_after_set_window_theme' (13552) panicked at tests\window_control89_test.rs:85:5:
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
test w4_command_registered_once ... FAILED
thread 'w4_command_registered_once' (36992) panicked at tests\window_theme88_test.rs:57:5:
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_theme88_test`
error: 2 targets failed:
--- tail ---
failures:
    c3_command_registered_once_after_set_window_theme
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w5_command_uses_parser_and_window ... ok
test w4_command_registered_once ... FAILED
failures:
---- w4_command_registered_once stdout ----
thread 'w4_command_registered_once' (36992) panicked at tests\window_theme88_test.rs:57:5:
assertion `left == right` failed: команда set_window_theme зарегистрирована ровно один раз: ["interfaces::ipc_commands::get_system_status", "interfaces::ipc_commands::window_control", "interfaces::session_ipc::list_antigravity_sessions", "interfaces::session_ipc::load_session_details", "interfaces::session_ipc::open_session_db", "interfaces::session_ipc::load_subagent_sessions", "interfaces::ipc_commands::read_project_rules", "interfaces::timetravel_ipc::get_timetravel_snapshot"]
  left: 0
 right: 1
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    w4_command_registered_once
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_theme88_test`
error: 2 targets failed:
    `--test window_control89_test`
    `--test window_theme88_test`
```

### RUN-8907 — MUT-009 restored
- Время: 2026-11-26T11:07:22.868Z · длительность 9.8s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --test window_control89_test --test window_theme88_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8907.log` (sha256 0c990be8929d3fea)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test p9_serialized_field_names ... ok
test p4_empty_root_reads_only_home ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w4_command_registered_once ... ok
test w5_command_uses_parser_and_window ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-009 — итог: 8.12 lib.rs: set_window_theme не зарегистрирована
- HEAD: `10bc5ff`
- blob: `323a5cbbe871a54c0be048575c5c86e485d3dbdf`
- Файл: `src-tauri/src/lib.rs` (sha256: 6266169f3f3b9a291b95479af6a3446248a9b0595a101c902fac994d5bc47c2f · sha256 до/после: 6266169f3f3b / 6266169f3f3b)
- Мутация: `            interfaces::ipc_commands::set_window_theme,
` → ``
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --test window_control89_test --test window_theme88_test --no-fail-fast`
- Прогоны: baseline RUN-8905 (exit 0) · mutant RUN-8906 (exit 101) · restored RUN-8907 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 21 failed)**

### MUT-010 — 8.12 lib.rs: системная рамка не скрыта (начат)
### RUN-8908 — MUT-010 baseline
- Время: 2026-11-26T11:07:32.920Z · длительность 0.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --test window_control89_test --test window_theme88_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8908.log` (sha256 3a3b17a66d9cd2b7)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... ok
test p9_serialized_field_names ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w5_command_uses_parser_and_window ... ok
test w4_command_registered_once ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-8909 — MUT-010 mutant
- Время: 2026-11-26T11:07:33.470Z · длительность 9.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --test window_control89_test --test window_theme88_test --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8909.log` (sha256 2c939679bdd57054)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test c4_setup_removes_system_title_bar_of_main_window ... FAILED
thread 'c4_setup_removes_system_title_bar_of_main_window' (22428) panicked at tests\window_control89_test.rs:118:10:
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: 1 target failed:
--- tail ---
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test c4_setup_removes_system_title_bar_of_main_window ... FAILED
test c5_command_dispatches_window_calls ... ok
failures:
---- c4_setup_removes_system_title_bar_of_main_window stdout ----
thread 'c4_setup_removes_system_title_bar_of_main_window' (22428) panicked at tests\window_control89_test.rs:118:10:
set_decorations(false)? — ошибка не глотается
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    c4_setup_removes_system_title_bar_of_main_window
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w2_light_and_dark ... ok
test w1_none_follows_system ... ok
test w3_unknown_values_are_errors ... ok
test w4_command_registered_once ... ok
test w5_command_uses_parser_and_window ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: 1 target failed:
    `--test window_control89_test`
```

### RUN-8910 — MUT-010 restored
- Время: 2026-11-26T11:07:43.135Z · длительность 9.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --test window_control89_test --test window_theme88_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8910.log` (sha256 3966b9ac05a2c497)

```text
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test p9_serialized_field_names ... ok
test p4_empty_root_reads_only_home ... ok
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w5_command_uses_parser_and_window ... ok
test w4_command_registered_once ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-010 — итог: 8.12 lib.rs: системная рамка не скрыта
- HEAD: `10bc5ff`
- blob: `323a5cbbe871a54c0be048575c5c86e485d3dbdf`
- Файл: `src-tauri/src/lib.rs` (sha256: 6266169f3f3b9a291b95479af6a3446248a9b0595a101c902fac994d5bc47c2f · sha256 до/после: 6266169f3f3b / 6266169f3f3b)
- Мутация: `window.set_decorations(false)?;` → `window.set_decorations(true)?;`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test project_rules812_test --test window_control89_test --test window_theme88_test --no-fail-fast`
- Прогоны: baseline RUN-8908 (exit 0) · mutant RUN-8909 (exit 101) · restored RUN-8910 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 21 failed)**

### MUT-011 — 8.12 auditCli: ветка btw не отличается (начат)
### RUN-8911 — MUT-011 baseline
- Время: 2026-11-26T11:07:52.964Z · длительность 1.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8911.log` (sha256 03868fb0bd271b06)

```text
 Test Files  1 passed (1)
      Tests  18 passed (18)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/projectRules812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/projectRules812.test.ts (18 tests) 7ms
 Test Files  1 passed (1)
      Tests  18 passed (18)
   Start at  12:07:53
   Duration  565ms (transform 215ms, setup 0ms, collect 281ms, tests 7ms, environment 0ms, prepare 92ms)
```

### RUN-8912 — MUT-011 mutant
- Время: 2026-11-26T11:07:54.548Z · длительность 1.4s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8912.log` (sha256 a12cc881d7a457f6)

```text
   × 8.12 applySessionInputs — входы проверки, как у aoi_audit > S3 ветка btw (тип 22) или правил сессии нет — автоправила с диска, неподставленных нет 7ms
AssertionError: expected [ 'f:/AI/Proj/GEMINI.md', …(1) ] to deeply equal [ …(3) ]
 Test Files  1 failed (1)
      Tests  1 failed | 17 passed (18)
--- tail ---
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S10 process: false — процесс не трогается 0ms
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S11 родительская сессия переносится как есть (и null) 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/projectRules812.test.ts > 8.12 applySessionInputs — входы проверки, как у aoi_audit > S3 ветка btw (тип 22) или правил сессии нет — автоправила с диска, неподставленных нет
AssertionError: expected [ 'f:/AI/Proj/GEMINI.md', …(1) ] to deeply equal [ …(3) ]
- Expected
+ Received
  [
-   "f:/AI/Proj/.agents/rules/always.md",
-   "f:/AI/Proj/AGENTS.md",
+   "f:/AI/Proj/GEMINI.md",
    "C:\\Users\\Tester/.gemini/GEMINI.md",
  ]
 ❯ src/analysis/projectRules812.test.ts:130:35
    128|       const cfg = base();
    129|       applySessionInputs(cfg, ROOT, { autoRules: true, process: false …
    130|       expect(cfg.autoLoadedRules).toEqual([
       |                                   ^
    131|         `${ROOT}/.agents/rules/always.md`,
    132|         `${ROOT}/AGENTS.md`,
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 17 passed (18)
   Start at  12:07:55
   Duration  549ms (transform 188ms, setup 0ms, collect 252ms, tests 14ms, environment 0ms, prepare 87ms)
```

### RUN-8913 — MUT-011 restored
- Время: 2026-11-26T11:07:56.062Z · длительность 1.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8913.log` (sha256 b508acb0e56fbe28)

```text
 Test Files  1 passed (1)
      Tests  18 passed (18)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/projectRules812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/projectRules812.test.ts (18 tests) 7ms
 Test Files  1 passed (1)
      Tests  18 passed (18)
   Start at  12:07:56
   Duration  567ms (transform 214ms, setup 0ms, collect 283ms, tests 7ms, environment 0ms, prepare 86ms)
```

### MUT-011 — итог: 8.12 auditCli: ветка btw не отличается
- HEAD: `10bc5ff`
- blob: `a59274c6a9244b5eb9d57613112c9d0acdf12eee`
- Файл: `src/analysis/auditCli.ts` (sha256: 5fe11d97c3be6ef6fc8d1a931b84ab2b4e272a5a16a5a50ebf13b6e31e0d3a6f · sha256 до/после: 5fe11d97c3be / 5fe11d97c3be)
- Мутация: `sessionRules !== null && trajectoryType !== BTW_TRAJECTORY_TYPE` → `sessionRules !== null`
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Прогоны: baseline RUN-8911 (exit 0) · mutant RUN-8912 (exit 1) · restored RUN-8913 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 18 failed)**

### MUT-012 — 8.12 auditCli: homeDir всегда null (начат)
### RUN-8914 — MUT-012 baseline
- Время: 2026-11-26T11:07:57.742Z · длительность 1.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8914.log` (sha256 c075b5c742df9820)

```text
 Test Files  1 passed (1)
      Tests  18 passed (18)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/projectRules812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/projectRules812.test.ts (18 tests) 8ms
 Test Files  1 passed (1)
      Tests  18 passed (18)
   Start at  12:07:58
   Duration  558ms (transform 195ms, setup 0ms, collect 260ms, tests 8ms, environment 0ms, prepare 106ms)
```

### RUN-8915 — MUT-012 mutant
- Время: 2026-11-26T11:07:59.285Z · длительность 1.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8915.log` (sha256 fb632c958a0b2064)

```text
   × 8.12 applySessionInputs — входы проверки, как у aoi_audit > S1 правила сессии из базы (не ветка btw): автоправила из injected, user_global — через homeDir; неподставленные 7ms
AssertionError: expected [ 'f:/AI/Proj/GEMINI.md', …(1) ] to deeply equal [ 'f:/AI/Proj/GEMINI.md', …(1) ]
 Test Files  1 failed (1)
      Tests  1 failed | 17 passed (18)
--- tail ---
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S9 процесс: evidence.mjs есть, config нет — правила null 0ms
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S10 process: false — процесс не трогается 0ms
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S11 родительская сессия переносится как есть (и null) 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/projectRules812.test.ts > 8.12 applySessionInputs — входы проверки, как у aoi_audit > S1 правила сессии из базы (не ветка btw): автоправила из injected, user_global — через homeDir; неподставленные
AssertionError: expected [ 'f:/AI/Proj/GEMINI.md', …(1) ] to deeply equal [ 'f:/AI/Proj/GEMINI.md', …(1) ]
- Expected
+ Received
  [
    "f:/AI/Proj/GEMINI.md",
-   "C:\\Users\\Tester/.gemini/GEMINI.md",
+   "~/.gemini/GEMINI.md",
  ]
 ❯ src/analysis/projectRules812.test.ts:116:33
    114|     const cfg = base();
    115|     applySessionInputs(cfg, ROOT, { autoRules: true, process: false },…
    116|     expect(cfg.autoLoadedRules).toEqual(['f:/AI/Proj/GEMINI.md', `${HO…
       |                                 ^
    117|     expect(cfg.notInjectedRules).toEqual({ excluded: ['x.md'], conditi…
    118|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 17 passed (18)
   Start at  12:08:00
   Duration  613ms (transform 227ms, setup 0ms, collect 291ms, tests 14ms, environment 0ms, prepare 115ms)
```

### RUN-8916 — MUT-012 restored
- Время: 2026-11-26T11:08:00.857Z · длительность 1.4s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8916.log` (sha256 be36f7ddd4f66b78)

```text
 Test Files  1 passed (1)
      Tests  18 passed (18)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/projectRules812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/projectRules812.test.ts (18 tests) 7ms
 Test Files  1 passed (1)
      Tests  18 passed (18)
   Start at  12:08:01
   Duration  535ms (transform 189ms, setup 0ms, collect 252ms, tests 7ms, environment 0ms, prepare 85ms)
```

### MUT-012 — итог: 8.12 auditCli: homeDir всегда null
- HEAD: `10bc5ff`
- blob: `a59274c6a9244b5eb9d57613112c9d0acdf12eee`
- Файл: `src/analysis/auditCli.ts` (sha256: 5fe11d97c3be6ef6fc8d1a931b84ab2b4e272a5a16a5a50ebf13b6e31e0d3a6f · sha256 до/после: 5fe11d97c3be / 5fe11d97c3be)
- Мутация: `ruleReader?.homeDir ?? null` → `null`
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Прогоны: baseline RUN-8914 (exit 0) · mutant RUN-8915 (exit 1) · restored RUN-8916 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 18 failed)**

### MUT-013 — 8.12 auditCli: процесс без галочки (начат)
### RUN-8917 — MUT-013 baseline
- Время: 2026-11-26T11:08:02.521Z · длительность 1.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8917.log` (sha256 f1dcdef50c63a8d4)

```text
 Test Files  1 passed (1)
      Tests  18 passed (18)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/projectRules812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/projectRules812.test.ts (18 tests) 8ms
 Test Files  1 passed (1)
      Tests  18 passed (18)
   Start at  12:08:03
   Duration  576ms (transform 191ms, setup 0ms, collect 257ms, tests 8ms, environment 0ms, prepare 101ms)
```

### RUN-8918 — MUT-013 mutant
- Время: 2026-11-26T11:08:04.085Z · длительность 1.4s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8918.log` (sha256 9c2c86ef7671f416)

```text
   × 8.12 applySessionInputs — входы проверки, как у aoi_audit > S10 process: false — процесс не трогается 5ms
AssertionError: expected true to be undefined
 Test Files  1 failed (1)
      Tests  1 failed | 17 passed (18)
--- tail ---
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S7 процесс: корень с косой в конце — те же пути 1ms
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S8 процесс: нет evidence.mjs — недоступен, правила не читаются (даже при config) 0ms
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S9 процесс: evidence.mjs есть, config нет — правила null 0ms
   × 8.12 applySessionInputs — входы проверки, как у aoi_audit > S10 process: false — процесс не трогается 5ms
     → expected true to be undefined
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S11 родительская сессия переносится как есть (и null) 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/projectRules812.test.ts > 8.12 applySessionInputs — входы проверки, как у aoi_audit > S10 process: false — процесс не трогается
AssertionError: expected true to be undefined
- Expected: 
undefined
+ Received: 
true
 ❯ src/analysis/projectRules812.test.ts:189:34
    187|     const cfg = base();
    188|     applySessionInputs(cfg, ROOT, { autoRules: false, process: false }…
    189|     expect(cfg.processAvailable).toBeUndefined();
       |                                  ^
    190|     expect(cfg.processRules).toBeUndefined();
    191|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 17 passed (18)
   Start at  12:08:04
   Duration  549ms (transform 192ms, setup 0ms, collect 255ms, tests 12ms, environment 0ms, prepare 85ms)
```

### RUN-8919 — MUT-013 restored
- Время: 2026-11-26T11:08:05.584Z · длительность 1.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8919.log` (sha256 a02e91c024239c4e)

```text
 Test Files  1 passed (1)
      Tests  18 passed (18)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/projectRules812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/projectRules812.test.ts (18 tests) 8ms
 Test Files  1 passed (1)
      Tests  18 passed (18)
   Start at  12:08:06
   Duration  600ms (transform 192ms, setup 0ms, collect 257ms, tests 8ms, environment 0ms, prepare 111ms)
```

### MUT-013 — итог: 8.12 auditCli: процесс без галочки
- HEAD: `10bc5ff`
- blob: `a59274c6a9244b5eb9d57613112c9d0acdf12eee`
- Файл: `src/analysis/auditCli.ts` (sha256: 5fe11d97c3be6ef6fc8d1a931b84ab2b4e272a5a16a5a50ebf13b6e31e0d3a6f · sha256 до/после: 5fe11d97c3be / 5fe11d97c3be)
- Мутация: `if (options.process && ruleReader !== null)` → `if (ruleReader !== null)`
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Прогоны: baseline RUN-8917 (exit 0) · mutant RUN-8918 (exit 1) · restored RUN-8919 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 18 failed)**

### MUT-014 — 8.12 auditCli: доступность процесса всегда true (начат)
### RUN-8920 — MUT-014 baseline
- Время: 2026-11-26T11:08:07.301Z · длительность 1.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8920.log` (sha256 358974eae620f1ef)

```text
 Test Files  1 passed (1)
      Tests  18 passed (18)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/projectRules812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/projectRules812.test.ts (18 tests) 8ms
 Test Files  1 passed (1)
      Tests  18 passed (18)
   Start at  12:08:08
   Duration  559ms (transform 194ms, setup 0ms, collect 260ms, tests 8ms, environment 0ms, prepare 81ms)
```

### RUN-8921 — MUT-014 mutant
- Время: 2026-11-26T11:08:08.843Z · длительность 1.4s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8921.log` (sha256 fa8a5b6b4c3c374a)

```text
   × 8.12 applySessionInputs — входы проверки, как у aoi_audit > S8 процесс: нет evidence.mjs — недоступен, правила не читаются (даже при config) 6ms
AssertionError: expected true to be false // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 17 passed (18)
--- tail ---
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S7 процесс: корень с косой в конце — те же пути 1ms
   × 8.12 applySessionInputs — входы проверки, как у aoi_audit > S8 процесс: нет evidence.mjs — недоступен, правила не читаются (даже при config) 6ms
     → expected true to be false // Object.is equality
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S9 процесс: evidence.mjs есть, config нет — правила null 0ms
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S10 process: false — процесс не трогается 0ms
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S11 родительская сессия переносится как есть (и null) 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/projectRules812.test.ts > 8.12 applySessionInputs — входы проверки, как у aoi_audit > S8 процесс: нет evidence.mjs — недоступен, правила не читаются (даже при config)
AssertionError: expected true to be false // Object.is equality
- Expected
+ Received
- false
+ true
 ❯ src/analysis/projectRules812.test.ts:174:34
    172|     const cfg = base();
    173|     applySessionInputs(cfg, ROOT, { autoRules: false, process: true },…
    174|     expect(cfg.processAvailable).toBe(false);
       |                                  ^
    175|     expect(cfg.processRules).toBeUndefined();
    176|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 17 passed (18)
   Start at  12:08:09
   Duration  554ms (transform 193ms, setup 0ms, collect 258ms, tests 13ms, environment 0ms, prepare 94ms)
```

### RUN-8922 — MUT-014 restored
- Время: 2026-11-26T11:08:10.353Z · длительность 1.4s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8922.log` (sha256 f442a6c13efd033d)

```text
 Test Files  1 passed (1)
      Tests  18 passed (18)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/projectRules812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/projectRules812.test.ts (18 tests) 8ms
 Test Files  1 passed (1)
      Tests  18 passed (18)
   Start at  12:08:11
   Duration  539ms (transform 193ms, setup 0ms, collect 260ms, tests 8ms, environment 0ms, prepare 89ms)
```

### MUT-014 — итог: 8.12 auditCli: доступность процесса всегда true
- HEAD: `10bc5ff`
- blob: `a59274c6a9244b5eb9d57613112c9d0acdf12eee`
- Файл: `src/analysis/auditCli.ts` (sha256: 5fe11d97c3be6ef6fc8d1a931b84ab2b4e272a5a16a5a50ebf13b6e31e0d3a6f · sha256 до/после: 5fe11d97c3be / 5fe11d97c3be)
- Мутация: `const processAvailable = ruleReader.readText(evidencePath) !== null;` → `const processAvailable = true;`
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Прогоны: baseline RUN-8920 (exit 0) · mutant RUN-8921 (exit 1) · restored RUN-8922 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 18 failed)**

### MUT-015 — 8.12 auditCli: родитель не переносится (начат)
### RUN-8923 — MUT-015 baseline
- Время: 2026-11-26T11:08:12.008Z · длительность 1.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8923.log` (sha256 40610f1fd85242fb)

```text
 Test Files  1 passed (1)
      Tests  18 passed (18)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/projectRules812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/projectRules812.test.ts (18 tests) 8ms
 Test Files  1 passed (1)
      Tests  18 passed (18)
   Start at  12:08:12
   Duration  544ms (transform 201ms, setup 0ms, collect 265ms, tests 8ms, environment 0ms, prepare 89ms)
```

### RUN-8924 — MUT-015 mutant
- Время: 2026-11-26T11:08:13.557Z · длительность 1.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8924.log` (sha256 c85ddc66eac798eb)

```text
   × 8.12 applySessionInputs — входы проверки, как у aoi_audit > S11 родительская сессия переносится как есть (и null) 5ms
AssertionError: expected null to be 'p-1' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 17 passed (18)
--- tail ---
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S7 процесс: корень с косой в конце — те же пути 1ms
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S8 процесс: нет evidence.mjs — недоступен, правила не читаются (даже при config) 0ms
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S9 процесс: evidence.mjs есть, config нет — правила null 0ms
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S10 process: false — процесс не трогается 0ms
   × 8.12 applySessionInputs — входы проверки, как у aoi_audit > S11 родительская сессия переносится как есть (и null) 5ms
     → expected null to be 'p-1' // Object.is equality
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/projectRules812.test.ts > 8.12 applySessionInputs — входы проверки, как у aoi_audit > S11 родительская сессия переносится как есть (и null)
AssertionError: expected null to be 'p-1' // Object.is equality
- Expected: 
"p-1"
+ Received: 
null
 ❯ src/analysis/projectRules812.test.ts:196:33
    194|     const cfg = base();
    195|     applySessionInputs(cfg, ROOT, { autoRules: false, process: false }…
    196|     expect(cfg.parentCascadeId).toBe('p-1');
       |                                 ^
    197|     applySessionInputs(cfg, ROOT, { autoRules: false, process: false }…
    198|     expect(cfg.parentCascadeId).toBeNull();
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 17 passed (18)
   Start at  12:08:14
   Duration  572ms (transform 195ms, setup 0ms, collect 259ms, tests 12ms, environment 0ms, prepare 99ms)
```

### RUN-8925 — MUT-015 restored
- Время: 2026-11-26T11:08:15.077Z · длительность 1.4s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8925.log` (sha256 8d0aa868a135f23b)

```text
 Test Files  1 passed (1)
      Tests  18 passed (18)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/projectRules812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/projectRules812.test.ts (18 tests) 8ms
 Test Files  1 passed (1)
      Tests  18 passed (18)
   Start at  12:08:15
   Duration  548ms (transform 190ms, setup 0ms, collect 254ms, tests 8ms, environment 0ms, prepare 95ms)
```

### MUT-015 — итог: 8.12 auditCli: родитель не переносится
- HEAD: `10bc5ff`
- blob: `a59274c6a9244b5eb9d57613112c9d0acdf12eee`
- Файл: `src/analysis/auditCli.ts` (sha256: 5fe11d97c3be6ef6fc8d1a931b84ab2b4e272a5a16a5a50ebf13b6e31e0d3a6f · sha256 до/после: 5fe11d97c3be / 5fe11d97c3be)
- Мутация: `config.parentCascadeId = parentCascadeId;` → `config.parentCascadeId = null;`
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Прогоны: baseline RUN-8923 (exit 0) · mutant RUN-8924 (exit 1) · restored RUN-8925 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 18 failed)**

### MUT-016 — 8.12 autoRules: ключ с учётом регистра (начат)
### RUN-8926 — MUT-016 baseline
- Время: 2026-11-26T11:08:16.791Z · длительность 1.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8926.log` (sha256 5ac1216aabefc2b9)

```text
 Test Files  1 passed (1)
      Tests  18 passed (18)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/projectRules812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/projectRules812.test.ts (18 tests) 8ms
 Test Files  1 passed (1)
      Tests  18 passed (18)
   Start at  12:08:17
   Duration  576ms (transform 188ms, setup 0ms, collect 252ms, tests 8ms, environment 0ms, prepare 97ms)
```

### RUN-8927 — MUT-016 mutant
- Время: 2026-11-26T11:08:18.343Z · длительность 1.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8927.log` (sha256 a6ca4510b1a2f16e)

```text
   × 8.12 ruleReaderFromFiles > R2 путь сверяется без учёта регистра и вида косой черты 5ms
   × 8.12 ruleReaderFromFiles > R7 одинаковый путь в ответе дважды — берётся последний 1ms
AssertionError: expected null to be 'agents' // Object.is equality
AssertionError: expected null to be '2' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 16 passed (18)
--- tail ---
     62| 
     63|   it('R2 путь сверяется без учёта регистра и вида косой черты', () => {
     64|     expect(reader.readText('F:/ai/PROJ/agents.md')).toBe('agents');
       |                                                     ^
     65|     expect(reader.readText('f:\\AI\\Proj\\AGENTS.md')).toBe('agents');
     66|     expect(reader.readText('c:/users/tester/.gemini/gemini.md')).toBe(…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/analysis/projectRules812.test.ts > 8.12 ruleReaderFromFiles > R7 одинаковый путь в ответе дважды — берётся последний
AssertionError: expected null to be '2' // Object.is equality
- Expected: 
"2"
+ Received: 
null
 ❯ src/analysis/projectRules812.test.ts:108:34
    106|       dirs: [],
    107|     });
    108|     expect(r.readText('a/b.md')).toBe('2');
       |                                  ^
    109|   });
    110| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 16 passed (18)
   Start at  12:08:19
   Duration  556ms (transform 189ms, setup 0ms, collect 251ms, tests 13ms, environment 0ms, prepare 86ms)
```

### RUN-8928 — MUT-016 restored
- Время: 2026-11-26T11:08:19.879Z · длительность 1.4s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8928.log` (sha256 b14b2ecaada42d6a)

```text
 Test Files  1 passed (1)
      Tests  18 passed (18)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/projectRules812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/projectRules812.test.ts (18 tests) 7ms
 Test Files  1 passed (1)
      Tests  18 passed (18)
   Start at  12:08:20
   Duration  558ms (transform 188ms, setup 0ms, collect 250ms, tests 7ms, environment 0ms, prepare 105ms)
```

### MUT-016 — итог: 8.12 autoRules: ключ с учётом регистра
- HEAD: `10bc5ff`
- blob: `6194bcde695c6d9b0923e9a68008e1df4dc4b001`
- Файл: `src/analysis/autoRules.ts` (sha256: a04584db2085e5037e281cf251f78fc0fab41a61056954818dd77ca4ad2b630b · sha256 до/после: a04584db2085 / a04584db2085)
- Мутация: `return path.replace(/\\/g, '/').toLowerCase();` → `return path.replace(/\\/g, '/');`
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Прогоны: baseline RUN-8926 (exit 0) · mutant RUN-8927 (exit 1) · restored RUN-8928 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 18 failed)**

### MUT-017 — 8.12 autoRules: без замены \ (начат)
### RUN-8929 — MUT-017 baseline
- Время: 2026-11-26T11:08:21.544Z · длительность 1.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8929.log` (sha256 9a54a52f9beec84e)

```text
 Test Files  1 passed (1)
      Tests  18 passed (18)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/projectRules812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/projectRules812.test.ts (18 tests) 7ms
 Test Files  1 passed (1)
      Tests  18 passed (18)
   Start at  12:08:22
   Duration  547ms (transform 191ms, setup 0ms, collect 256ms, tests 7ms, environment 0ms, prepare 98ms)
```

### RUN-8930 — MUT-017 mutant
- Время: 2026-11-26T11:08:23.104Z · длительность 1.4s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8930.log` (sha256 4ca8e5551a3f2b91)

```text
   × 8.12 ruleReaderFromFiles > R2 путь сверяется без учёта регистра и вида косой черты 5ms
AssertionError: expected null to be 'agents' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 17 passed (18)
--- tail ---
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S6 процесс: есть scripts/evidence.mjs (даже пустой) — доступен, правила из evidence.config.json 1ms
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S7 процесс: корень с косой в конце — те же пути 1ms
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S8 процесс: нет evidence.mjs — недоступен, правила не читаются (даже при config) 0ms
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S9 процесс: evidence.mjs есть, config нет — правила null 0ms
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S10 process: false — процесс не трогается 0ms
   ✓ 8.12 applySessionInputs — входы проверки, как у aoi_audit > S11 родительская сессия переносится как есть (и null) 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/projectRules812.test.ts > 8.12 ruleReaderFromFiles > R2 путь сверяется без учёта регистра и вида косой черты
AssertionError: expected null to be 'agents' // Object.is equality
- Expected: 
"agents"
+ Received: 
null
 ❯ src/analysis/projectRules812.test.ts:65:56
     63|   it('R2 путь сверяется без учёта регистра и вида косой черты', () => {
     64|     expect(reader.readText('F:/ai/PROJ/agents.md')).toBe('agents');
     65|     expect(reader.readText('f:\\AI\\Proj\\AGENTS.md')).toBe('agents');
       |                                                        ^
     66|     expect(reader.readText('c:/users/tester/.gemini/gemini.md')).toBe(…
     67|     expect(reader.listDir('F:\\AI\\PROJ\\.agents\\rules')).toEqual(['a…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 17 passed (18)
   Start at  12:08:23
   Duration  548ms (transform 192ms, setup 0ms, collect 258ms, tests 12ms, environment 0ms, prepare 91ms)
```

### RUN-8931 — MUT-017 restored
- Время: 2026-11-26T11:08:24.599Z · длительность 1.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8931.log` (sha256 69c0051c339e490b)

```text
 Test Files  1 passed (1)
      Tests  18 passed (18)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/projectRules812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/projectRules812.test.ts (18 tests) 7ms
 Test Files  1 passed (1)
      Tests  18 passed (18)
   Start at  12:08:25
   Duration  546ms (transform 191ms, setup 0ms, collect 259ms, tests 7ms, environment 0ms, prepare 87ms)
```

### MUT-017 — итог: 8.12 autoRules: без замены \
- HEAD: `10bc5ff`
- blob: `6194bcde695c6d9b0923e9a68008e1df4dc4b001`
- Файл: `src/analysis/autoRules.ts` (sha256: a04584db2085e5037e281cf251f78fc0fab41a61056954818dd77ca4ad2b630b · sha256 до/после: a04584db2085 / a04584db2085)
- Мутация: `return path.replace(/\\/g, '/').toLowerCase();` → `return path.toLowerCase();`
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Прогоны: baseline RUN-8929 (exit 0) · mutant RUN-8930 (exit 1) · restored RUN-8931 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 18 failed)**

### MUT-018 — 8.12 autoRules: listDir без копии (начат)
### RUN-8932 — MUT-018 baseline
- Время: 2026-11-26T11:08:26.288Z · длительность 1.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8932.log` (sha256 a8b1c1d26e522c40)

```text
 Test Files  1 passed (1)
      Tests  18 passed (18)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/projectRules812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/projectRules812.test.ts (18 tests) 8ms
 Test Files  1 passed (1)
      Tests  18 passed (18)
   Start at  12:08:27
   Duration  545ms (transform 190ms, setup 0ms, collect 253ms, tests 8ms, environment 0ms, prepare 91ms)
```

### RUN-8933 — MUT-018 mutant
- Время: 2026-11-26T11:08:27.841Z · длительность 1.4s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8933.log` (sha256 119e793fc77079aa)

```text
   × 8.12 ruleReaderFromFiles > R4 listDir отдаёт копию: правка результата не меняет ответ 7ms
AssertionError: expected [ 'sub', 'model.md', 'extra.md', …(1) ] to deeply equal [ 'always.md', 'model.md', 'sub' ]
 Test Files  1 failed (1)
      Tests  1 failed | 17 passed (18)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/projectRules812.test.ts > 8.12 ruleReaderFromFiles > R4 listDir отдаёт копию: правка результата не меняет ответ
AssertionError: expected [ 'sub', 'model.md', 'extra.md', …(1) ] to deeply equal [ 'always.md', 'model.md', 'sub' ]
- Expected
+ Received
  [
+   "sub",
+   "model.md",
+   "extra.md",
    "always.md",
-   "model.md",
-   "sub",
  ]
 ❯ src/analysis/projectRules812.test.ts:82:53
     80|     first.push('extra.md');
     81|     first.sort().reverse();
     82|     expect(reader.listDir(`${ROOT}/.agents/rules`)).toEqual(['always.m…
       |                                                     ^
     83|     expect(FILES.dirs[0].entries).toEqual(['always.md', 'model.md', 's…
     84|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 17 passed (18)
   Start at  12:08:28
   Duration  543ms (transform 192ms, setup 0ms, collect 256ms, tests 14ms, environment 0ms, prepare 97ms)
```

### RUN-8934 — MUT-018 restored
- Время: 2026-11-26T11:08:29.329Z · длительность 1.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8934.log` (sha256 f59feb07b77dc7ce)

```text
 Test Files  1 passed (1)
      Tests  18 passed (18)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/projectRules812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/projectRules812.test.ts (18 tests) 7ms
 Test Files  1 passed (1)
      Tests  18 passed (18)
   Start at  12:08:30
   Duration  541ms (transform 190ms, setup 0ms, collect 253ms, tests 7ms, environment 0ms, prepare 89ms)
```

### MUT-018 — итог: 8.12 autoRules: listDir без копии
- HEAD: `10bc5ff`
- blob: `6194bcde695c6d9b0923e9a68008e1df4dc4b001`
- Файл: `src/analysis/autoRules.ts` (sha256: a04584db2085e5037e281cf251f78fc0fab41a61056954818dd77ca4ad2b630b · sha256 до/после: a04584db2085 / a04584db2085)
- Мутация: `return entries === undefined ? null : [...entries];` → `return entries === undefined ? null : entries;`
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Прогоны: baseline RUN-8932 (exit 0) · mutant RUN-8933 (exit 1) · restored RUN-8934 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 18 failed)**

### MUT-019 — 8.12 autoRules: homeDir null (начат)
### RUN-8935 — MUT-019 baseline
- Время: 2026-11-26T11:08:31.023Z · длительность 1.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8935.log` (sha256 49cb3ece5660124b)

```text
 Test Files  1 passed (1)
      Tests  18 passed (18)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/projectRules812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/projectRules812.test.ts (18 tests) 7ms
 Test Files  1 passed (1)
      Tests  18 passed (18)
   Start at  12:08:31
   Duration  555ms (transform 185ms, setup 0ms, collect 251ms, tests 7ms, environment 0ms, prepare 81ms)
```

### RUN-8936 — MUT-019 mutant
- Время: 2026-11-26T11:08:32.572Z · длительность 1.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8936.log` (sha256 8bfed50e241d78bb)

```text
   × 8.12 ruleReaderFromFiles > R5 homeDir — home_dir ответа как есть (и null) 6ms
   × 8.12 ruleReaderFromFiles > R6 автоправила по ответу — как по диску: always_on из папки, AGENTS.md, глобальный GEMINI.md 3ms
   × 8.12 applySessionInputs — входы проверки, как у aoi_audit > S1 правила сессии из базы (не ветка btw): автоправила из injected, user_global — через homeDir; неподставленные 2ms
   × 8.12 applySessionInputs — входы проверки, как у aoi_audit > S3 ветка btw (тип 22) или правил сессии нет — автоправила с диска, неподставленных нет 1ms
AssertionError: expected null to be 'C:\Users\Tester' // Object.is equality
AssertionError: expected [ …(2) ] to deeply equal [ …(3) ]
AssertionError: expected [ 'f:/AI/Proj/GEMINI.md', …(1) ] to deeply equal [ 'f:/AI/Proj/GEMINI.md', …(1) ]
AssertionError: expected [ …(2) ] to deeply equal [ …(3) ]
 Test Files  1 failed (1)
      Tests  4 failed | 14 passed (18)
--- tail ---
       |                                 ^
    117|     expect(cfg.notInjectedRules).toEqual({ excluded: ['x.md'], conditi…
    118|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯
 FAIL  src/analysis/projectRules812.test.ts > 8.12 applySessionInputs — входы проверки, как у aoi_audit > S3 ветка btw (тип 22) или правил сессии нет — автоправила с диска, неподставленных нет
AssertionError: expected [ …(2) ] to deeply equal [ …(3) ]
- Expected
+ Received
  [
    "f:/AI/Proj/.agents/rules/always.md",
    "f:/AI/Proj/AGENTS.md",
-   "C:\\Users\\Tester/.gemini/GEMINI.md",
  ]
 ❯ src/analysis/projectRules812.test.ts:130:35
    128|       const cfg = base();
    129|       applySessionInputs(cfg, ROOT, { autoRules: true, process: false …
    130|       expect(cfg.autoLoadedRules).toEqual([
       |                                   ^
    131|         `${ROOT}/.agents/rules/always.md`,
    132|         `${ROOT}/AGENTS.md`,
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 14 passed (18)
   Start at  12:08:33
   Duration  574ms (transform 199ms, setup 0ms, collect 271ms, tests 18ms, environment 0ms, prepare 87ms)
```

### RUN-8937 — MUT-019 restored
- Время: 2026-11-26T11:08:34.119Z · длительность 1.4s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8937.log` (sha256 c1ad9fc6590bcd78)

```text
 Test Files  1 passed (1)
      Tests  18 passed (18)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/projectRules812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/projectRules812.test.ts (18 tests) 8ms
 Test Files  1 passed (1)
      Tests  18 passed (18)
   Start at  12:08:34
   Duration  553ms (transform 191ms, setup 0ms, collect 254ms, tests 8ms, environment 0ms, prepare 93ms)
```

### MUT-019 — итог: 8.12 autoRules: homeDir null
- HEAD: `10bc5ff`
- blob: `6194bcde695c6d9b0923e9a68008e1df4dc4b001`
- Файл: `src/analysis/autoRules.ts` (sha256: a04584db2085e5037e281cf251f78fc0fab41a61056954818dd77ca4ad2b630b · sha256 до/после: a04584db2085 / a04584db2085)
- Мутация: `homeDir: files.home_dir,` → `homeDir: null,`
- Команда: `npm test -- --run src/analysis/projectRules812.test.ts`
- Прогоны: baseline RUN-8935 (exit 0) · mutant RUN-8936 (exit 1) · restored RUN-8937 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 18 failed)**

### MUT-020 — 8.12 ipcClient: другое имя команды (начат)
### RUN-8938 — MUT-020 baseline
- Время: 2026-11-26T11:08:35.834Z · длительность 2.1s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8938.log` (sha256 c5856187e6232e77)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo812.test.ts (8 tests) 42ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  12:08:36
   Duration  1.14s (transform 56ms, setup 0ms, collect 77ms, tests 42ms, environment 727ms, prepare 108ms)
```

### RUN-8939 — MUT-020 mutant
- Время: 2026-11-26T11:08:37.969Z · длительность 2.0s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8939.log` (sha256 7bc17d6b3d015312)

```text
   × 8.12 ipcClient.loadProjectRules > I1 команда read_project_rules с аргументом root; ответ как есть 8ms
   × 8.12 ipcClient.loadProjectRules > I2 ошибка команды — IpcCommandError с текстом и кодом 6ms
AssertionError: promise rejected "IpcCommandError: Command read_rules not f… { code: null }" instead of resolving
AssertionError: expected 'Command read_rules not found' to be 'демо: правила проекта для «x:/нет» не…' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
--- tail ---
    124|     expect(calls).toEqual([['read_project_rules', { root: 'f:/AI/aoi_b…
    125|   });
Caused by: IpcCommandError: Command read_rules not found
 ❯ normalizeIpcError src/services/ipcClient.ts:32:12
 ❯ loadProjectRules src/services/ipcClient.ts:127:11
 ❯ src/demo/demo812.test.ts:123:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯
Serialized Error: { code: null }
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/demo/demo812.test.ts > 8.12 ipcClient.loadProjectRules > I2 ошибка команды — IpcCommandError с текстом и кодом
AssertionError: expected 'Command read_rules not found' to be 'демо: правила проекта для «x:/нет» не…' // Object.is equality
Expected: "демо: правила проекта для «x:/нет» не записаны"
Received: "Command read_rules not found"
 ❯ src/demo/demo812.test.ts:132:46
    130|     const err = await loadProjectRules('x:/нет').catch((e: unknown) =>…
    131|     expect(err).toBeInstanceOf(IpcCommandError);
    132|     expect((err as IpcCommandError).message).toBe('демо: правила проек…
       |                                              ^
    133|     expect((err as IpcCommandError).code).toBe('demo_rules');
    134|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
   Start at  12:08:38
   Duration  1.12s (transform 55ms, setup 0ms, collect 79ms, tests 44ms, environment 690ms, prepare 99ms)
```

### RUN-8940 — MUT-020 restored
- Время: 2026-11-26T11:08:40.084Z · длительность 2.0s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8940.log` (sha256 f32e8b8493eae1a4)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo812.test.ts (8 tests) 44ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  12:08:40
   Duration  1.11s (transform 57ms, setup 0ms, collect 81ms, tests 44ms, environment 689ms, prepare 86ms)
```

### MUT-020 — итог: 8.12 ipcClient: другое имя команды
- HEAD: `10bc5ff`
- blob: `dd7f29ac5ef4c603358e518ed9ea27cf59da504e`
- Файл: `src/services/ipcClient.ts` (sha256: 3d7501e8f4f52f3e3c0d624aa2e62609ce7289315f6fb4a8012e156f3424d514 · sha256 до/после: 3d7501e8f4f5 / 3d7501e8f4f5)
- Мутация: `invoke<ProjectRuleFiles>('read_project_rules', { root })` → `invoke<ProjectRuleFiles>('read_rules', { root })`
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Прогоны: baseline RUN-8938 (exit 0) · mutant RUN-8939 (exit 1) · restored RUN-8940 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 8 failed)**

### MUT-021 — 8.12 ipcClient: другое имя аргумента (начат)
### RUN-8941 — MUT-021 baseline
- Время: 2026-11-26T11:08:42.312Z · длительность 2.0s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8941.log` (sha256 330a833bebc1a716)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo812.test.ts (8 tests) 42ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  12:08:43
   Duration  1.11s (transform 55ms, setup 0ms, collect 80ms, tests 42ms, environment 696ms, prepare 95ms)
```

### RUN-8942 — MUT-021 mutant
- Время: 2026-11-26T11:08:44.418Z · длительность 2.0s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8942.log` (sha256 f06c56dbcc1fa2fa)

```text
   × 8.12 ipcClient.loadProjectRules > I1 команда read_project_rules с аргументом root; ответ как есть 10ms
   × 8.12 ipcClient.loadProjectRules > I2 ошибка команды — IpcCommandError с текстом и кодом 7ms
AssertionError: promise rejected "IpcCommandError: демо: правила проекта дл… { code: '…' }" instead of resolving
AssertionError: expected 'демо: правила проекта для «» не запис…' to be 'демо: правила проекта для «x:/нет» не…' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
--- tail ---
    124|     expect(calls).toEqual([['read_project_rules', { root: 'f:/AI/aoi_b…
    125|   });
Caused by: IpcCommandError: демо: правила проекта для «» не записаны
 ❯ normalizeIpcError src/services/ipcClient.ts:43:14
 ❯ loadProjectRules src/services/ipcClient.ts:127:11
 ❯ src/demo/demo812.test.ts:123:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯
Serialized Error: { code: 'demo_rules' }
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/demo/demo812.test.ts > 8.12 ipcClient.loadProjectRules > I2 ошибка команды — IpcCommandError с текстом и кодом
AssertionError: expected 'демо: правила проекта для «» не запис…' to be 'демо: правила проекта для «x:/нет» не…' // Object.is equality
Expected: "демо: правила проекта для «x:/нет» не записаны"
Received: "демо: правила проекта для «» не записаны"
 ❯ src/demo/demo812.test.ts:132:46
    130|     const err = await loadProjectRules('x:/нет').catch((e: unknown) =>…
    131|     expect(err).toBeInstanceOf(IpcCommandError);
    132|     expect((err as IpcCommandError).message).toBe('демо: правила проек…
       |                                              ^
    133|     expect((err as IpcCommandError).code).toBe('demo_rules');
    134|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
   Start at  12:08:45
   Duration  1.14s (transform 55ms, setup 0ms, collect 79ms, tests 54ms, environment 727ms, prepare 89ms)
```

### RUN-8943 — MUT-021 restored
- Время: 2026-11-26T11:08:46.511Z · длительность 2.0s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8943.log` (sha256 9e7d85cbe2c63c05)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo812.test.ts (8 tests) 43ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  12:08:47
   Duration  1.10s (transform 55ms, setup 0ms, collect 79ms, tests 43ms, environment 698ms, prepare 91ms)
```

### MUT-021 — итог: 8.12 ipcClient: другое имя аргумента
- HEAD: `10bc5ff`
- blob: `dd7f29ac5ef4c603358e518ed9ea27cf59da504e`
- Файл: `src/services/ipcClient.ts` (sha256: 3d7501e8f4f52f3e3c0d624aa2e62609ce7289315f6fb4a8012e156f3424d514 · sha256 до/после: 3d7501e8f4f5 / 3d7501e8f4f5)
- Мутация: `invoke<ProjectRuleFiles>('read_project_rules', { root })` → `invoke<ProjectRuleFiles>('read_project_rules', { workspaceRoot: root })`
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Прогоны: baseline RUN-8941 (exit 0) · mutant RUN-8942 (exit 1) · restored RUN-8943 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 8 failed)**

### MUT-022 — 8.12 ipcClient: ошибка без normalizeIpcError (начат)
### RUN-8944 — MUT-022 baseline
- Время: 2026-11-26T11:08:48.720Z · длительность 2.0s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8944.log` (sha256 14dd4bf26f8ad071)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo812.test.ts (8 tests) 43ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  12:08:49
   Duration  1.10s (transform 55ms, setup 0ms, collect 79ms, tests 43ms, environment 698ms, prepare 87ms)
```

### RUN-8945 — MUT-022 mutant
- Время: 2026-11-26T11:08:50.833Z · длительность 2.0s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8945.log` (sha256 4af8b72432cdfa79)

```text
   × 8.12 ipcClient.loadProjectRules > I2 ошибка команды — IpcCommandError с текстом и кодом 8ms
AssertionError: expected { code: 'demo_rules', …(1) } to be an instance of IpcCommandError
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
 ❯ src/demo/demo812.test.ts (8 tests | 1 failed) 42ms
   ✓ 8.12 демо: read_project_rules > D1 записаны ответы ровно для корней демо-сессий: f:/AI/Antigravity и f:/AI/aoi_bench 4ms
   ✓ 8.12 демо: read_project_rules > D2 известный корень — записанный ответ как есть 3ms
   ✓ 8.12 демо: read_project_rules > D3 незаписанный корень — ошибка demo_rules с корнем в тексте; без корня — пустые кавычки 3ms
   ✓ 8.12 демо: read_project_rules > D4 без раздела project_rules (или не объект) данные не принимаются 11ms
   ✓ 8.12 демо: read_project_rules > D5 тексты скрыты: правила в папках — шапка --- … --- (если есть) и маркер; прочее — маркер; evidence.config.json — целиком 4ms
   ✓ 8.12 демо: read_project_rules > D6 Antigravity: правила проекта, evidence.mjs и config есть; aoi_bench — только домашние правила 4ms
   ✓ 8.12 ipcClient.loadProjectRules > I1 команда read_project_rules с аргументом root; ответ как есть 4ms
   × 8.12 ipcClient.loadProjectRules > I2 ошибка команды — IpcCommandError с текстом и кодом 8ms
     → expected { code: 'demo_rules', …(1) } to be an instance of IpcCommandError
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/demo/demo812.test.ts > 8.12 ipcClient.loadProjectRules > I2 ошибка команды — IpcCommandError с текстом и кодом
AssertionError: expected { code: 'demo_rules', …(1) } to be an instance of IpcCommandError
 ❯ src/demo/demo812.test.ts:131:17
    129|     mockIPC((cmd, args) => backend(cmd, args));
    130|     const err = await loadProjectRules('x:/нет').catch((e: unknown) =>…
    131|     expect(err).toBeInstanceOf(IpcCommandError);
       |                 ^
    132|     expect((err as IpcCommandError).message).toBe('демо: правила проек…
    133|     expect((err as IpcCommandError).code).toBe('demo_rules');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  12:08:51
   Duration  1.16s (transform 54ms, setup 0ms, collect 78ms, tests 42ms, environment 752ms, prepare 93ms)
```

### RUN-8946 — MUT-022 restored
- Время: 2026-11-26T11:08:52.945Z · длительность 2.0s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8946.log` (sha256 31af4cb42b0256e3)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo812.test.ts (8 tests) 43ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  12:08:53
   Duration  1.12s (transform 55ms, setup 0ms, collect 79ms, tests 43ms, environment 695ms, prepare 108ms)
```

### MUT-022 — итог: 8.12 ipcClient: ошибка без normalizeIpcError
- HEAD: `10bc5ff`
- blob: `dd7f29ac5ef4c603358e518ed9ea27cf59da504e`
- Файл: `src/services/ipcClient.ts` (sha256: 3d7501e8f4f52f3e3c0d624aa2e62609ce7289315f6fb4a8012e156f3424d514 · sha256 до/после: 3d7501e8f4f5 / 3d7501e8f4f5)
- Мутация: `    return await invoke<ProjectRuleFiles>('read_project_rules', { root });
  } catch (err: unknown) {
    throw normalizeIpcError(err);` → `    return await invoke<ProjectRuleFiles>('read_project_rules', { root });
  } catch (err: unknown) {
    throw err;`
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Прогоны: baseline RUN-8944 (exit 0) · mutant RUN-8945 (exit 1) · restored RUN-8946 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-023 — 8.12 ipcClient: другое имя команды open_session_db (начат)
### RUN-8947 — MUT-023 baseline
- Время: 2026-11-26T11:08:55.187Z · длительность 1.3s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.open.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8947.log` (sha256 88e5136dcdef31a1)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.open.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.open.test.ts (10 tests) 6ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  12:08:56
   Duration  343ms (transform 50ms, setup 0ms, collect 63ms, tests 6ms, environment 0ms, prepare 95ms)
```

### RUN-8948 — MUT-023 mutant
- Время: 2026-11-26T11:08:56.548Z · длительность 1.2s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.open.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8948.log` (sha256 1f3fe92f740ccf16)

```text
   × openSessionDb > P1: вызывает команду open_session_db с единственным ключом path и возвращает ответ как есть 8ms
   × openSessionDb > P2: путь передаётся без изменений (пробелы, кириллица, пустая строка тоже: проверку делает бэкенд) 1ms
AssertionError: expected [ 'open_session', …(1) ] to deeply equal [ 'open_session_db', …(1) ]
AssertionError: expected [ 'open_session', …(1) ] to deeply equal [ 'open_session_db', …(1) ]
 Test Files  1 failed (1)
      Tests  2 failed | 8 passed (10)
--- tail ---
     39|     expect(res).toBe(DETAILS);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/services/ipcClient.open.test.ts > openSessionDb > P2: путь передаётся без изменений (пробелы, кириллица, пустая строка тоже: проверку делает бэкенд)
AssertionError: expected [ 'open_session', …(1) ] to deeply equal [ 'open_session_db', …(1) ]
- Expected
+ Received
  [
-   "open_session_db",
+   "open_session",
    {
      "path": "D:\\Мои сессии\\сессия (1).db",
    },
  ]
 ❯ src/services/ipcClient.open.test.ts:46:44
     44|       invokeMock.mockResolvedValueOnce(DETAILS);
     45|       await openSessionDb(path);
     46|       expect(invokeMock.mock.calls.at(-1)).toEqual(['open_session_db',…
       |                                            ^
     47|     }
     48|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 8 passed (10)
   Start at  12:08:57
   Duration  352ms (transform 51ms, setup 0ms, collect 63ms, tests 13ms, environment 0ms, prepare 87ms)
```

### RUN-8949 — MUT-023 restored
- Время: 2026-11-26T11:08:57.833Z · длительность 1.3s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.open.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8949.log` (sha256 cac0e7f2fffe0fcb)

```text
 Test Files  1 passed (1)
      Tests  10 passed (10)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.open.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.open.test.ts (10 tests) 6ms
 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  12:08:58
   Duration  358ms (transform 51ms, setup 0ms, collect 63ms, tests 6ms, environment 0ms, prepare 90ms)
```

### MUT-023 — итог: 8.12 ipcClient: другое имя команды open_session_db
- HEAD: `10bc5ff`
- blob: `dd7f29ac5ef4c603358e518ed9ea27cf59da504e`
- Файл: `src/services/ipcClient.ts` (sha256: 3d7501e8f4f52f3e3c0d624aa2e62609ce7289315f6fb4a8012e156f3424d514 · sha256 до/после: 3d7501e8f4f5 / 3d7501e8f4f5)
- Мутация: `invoke<SessionDetails>('open_session_db', { path })` → `invoke<SessionDetails>('open_session', { path })`
- Команда: `npm test -- --run src/services/ipcClient.open.test.ts`
- Прогоны: baseline RUN-8947 (exit 0) · mutant RUN-8948 (exit 1) · restored RUN-8949 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 10 failed)**

### MUT-024 — 8.12 demoBackend: нет проверки project_rules (начат)
### RUN-8950 — MUT-024 baseline
- Время: 2026-11-26T11:08:59.327Z · длительность 2.0s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8950.log` (sha256 5e99e3b2e8377656)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo812.test.ts (8 tests) 43ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  12:09:00
   Duration  1.10s (transform 58ms, setup 0ms, collect 84ms, tests 43ms, environment 695ms, prepare 83ms)
```

### RUN-8951 — MUT-024 mutant
- Время: 2026-11-26T11:09:01.446Z · длительность 2.0s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8951.log` (sha256 095c707b315e5f2d)

```text
   × 8.12 демо: read_project_rules > D4 без раздела project_rules (или не объект) данные не принимаются 13ms
AssertionError: expected [Function] to throw an error
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
   × 8.12 демо: read_project_rules > D4 без раздела project_rules (или не объект) данные не принимаются 13ms
     → expected [Function] to throw an error
   ✓ 8.12 демо: read_project_rules > D5 тексты скрыты: правила в папках — шапка --- … --- (если есть) и маркер; прочее — маркер; evidence.config.json — целиком 4ms
   ✓ 8.12 демо: read_project_rules > D6 Antigravity: правила проекта, evidence.mjs и config есть; aoi_bench — только домашние правила 4ms
   ✓ 8.12 ipcClient.loadProjectRules > I1 команда read_project_rules с аргументом root; ответ как есть 4ms
   ✓ 8.12 ipcClient.loadProjectRules > I2 ошибка команды — IpcCommandError с текстом и кодом 3ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/demo/demo812.test.ts > 8.12 демо: read_project_rules > D4 без раздела project_rules (или не объект) данные не принимаются
AssertionError: expected [Function] to throw an error
- Expected: 
null
+ Received: 
undefined
 ❯ src/demo/demo812.test.ts:71:41
     69|         data.project_rules = bad;
     70|       }
     71|       expect(() => parseDemoData(data)).toThrow('демо: нет project_rul…
       |                                         ^
     72|     }
     73|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  12:09:02
   Duration  1.10s (transform 55ms, setup 0ms, collect 81ms, tests 40ms, environment 705ms, prepare 88ms)
```

### RUN-8952 — MUT-024 restored
- Время: 2026-11-26T11:09:03.502Z · длительность 2.0s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8952.log` (sha256 04af52afe8a6d7a4)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo812.test.ts (8 tests) 43ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  12:09:04
   Duration  1.16s (transform 56ms, setup 0ms, collect 79ms, tests 43ms, environment 705ms, prepare 104ms)
```

### MUT-024 — итог: 8.12 demoBackend: нет проверки project_rules
- HEAD: `10bc5ff`
- blob: `5ef3ed9a9e387f5158be7603557dd532ec9e3767`
- Файл: `src/demo/demoBackend.ts` (sha256: 7458f2aafde0a9e1490dbf2d97218897022edd29ee0f04f4d433d6a2bd7018f8 · sha256 до/после: 7458f2aafde0 / 7458f2aafde0)
- Мутация: `if (!isPlainObject(raw.project_rules)) {` → `if (false) {`
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Прогоны: baseline RUN-8950 (exit 0) · mutant RUN-8951 (exit 1) · restored RUN-8952 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-025 — 8.12 demoBackend: ключ через in (начат)
### RUN-8953 — MUT-025 baseline
- Время: 2026-11-26T11:09:05.783Z · длительность 2.0s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8953.log` (sha256 889be5a69aa19054)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo812.test.ts (8 tests) 43ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  12:09:06
   Duration  1.15s (transform 57ms, setup 0ms, collect 83ms, tests 43ms, environment 741ms, prepare 88ms)
```

### RUN-8954 — MUT-025 mutant
- Время: 2026-11-26T11:09:07.902Z · длительность 2.0s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8954.log` (sha256 5f1c659fa4ee3a23)

```text
   × 8.12 демо: read_project_rules > D3 незаписанный корень — ошибка demo_rules с корнем в тексте; без корня — пустые кавычки 6ms
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
--- tail ---
   ✓ 8.12 демо: read_project_rules > D1 записаны ответы ровно для корней демо-сессий: f:/AI/Antigravity и f:/AI/aoi_bench 4ms
   ✓ 8.12 демо: read_project_rules > D2 известный корень — записанный ответ как есть 4ms
   × 8.12 демо: read_project_rules > D3 незаписанный корень — ошибка demo_rules с корнем в тексте; без корня — пустые кавычки 6ms
     → ожидалась ошибка
   ✓ 8.12 демо: read_project_rules > D4 без раздела project_rules (или не объект) данные не принимаются 16ms
   ✓ 8.12 демо: read_project_rules > D5 тексты скрыты: правила в папках — шапка --- … --- (если есть) и маркер; прочее — маркер; evidence.config.json — целиком 4ms
   ✓ 8.12 демо: read_project_rules > D6 Antigravity: правила проекта, evidence.mjs и config есть; aoi_bench — только домашние правила 4ms
   ✓ 8.12 ipcClient.loadProjectRules > I1 команда read_project_rules с аргументом root; ответ как есть 4ms
   ✓ 8.12 ipcClient.loadProjectRules > I2 ошибка команды — IpcCommandError с текстом и кодом 3ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/demo/demo812.test.ts > 8.12 демо: read_project_rules > D3 незаписанный корень — ошибка demo_rules с корнем в тексте; без корня — пустые кавычки
Error: ожидалась ошибка
 ❯ caught src/demo/demo812.test.ts:23:9
     21|     return e;
     22|   }
     23|   throw new Error('ожидалась ошибка');
       |         ^
     24| };
     25| 
 ❯ src/demo/demo812.test.ts:57:12
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  12:09:08
   Duration  1.11s (transform 54ms, setup 0ms, collect 78ms, tests 45ms, environment 695ms, prepare 86ms)
```

### RUN-8955 — MUT-025 restored
- Время: 2026-11-26T11:09:09.945Z · длительность 2.0s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8955.log` (sha256 b9d251480b307623)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo812.test.ts (8 tests) 42ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  12:09:10
   Duration  1.11s (transform 55ms, setup 0ms, collect 83ms, tests 42ms, environment 694ms, prepare 92ms)
```

### MUT-025 — итог: 8.12 demoBackend: ключ через in
- HEAD: `10bc5ff`
- blob: `5ef3ed9a9e387f5158be7603557dd532ec9e3767`
- Файл: `src/demo/demoBackend.ts` (sha256: 7458f2aafde0a9e1490dbf2d97218897022edd29ee0f04f4d433d6a2bd7018f8 · sha256 до/после: 7458f2aafde0 / 7458f2aafde0)
- Мутация: `if (typeof root === 'string' && hasOwn(data.project_rules, root)) {` → `if (typeof root === 'string' && root in data.project_rules) {`
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Прогоны: baseline RUN-8953 (exit 0) · mutant RUN-8954 (exit 1) · restored RUN-8955 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-026 — 8.12 demoBackend: другой код ошибки (начат)
### RUN-8956 — MUT-026 baseline
- Время: 2026-11-26T11:09:12.213Z · длительность 2.0s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8956.log` (sha256 71b759dd1d3140c7)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo812.test.ts (8 tests) 43ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  12:09:12
   Duration  1.14s (transform 55ms, setup 0ms, collect 79ms, tests 43ms, environment 729ms, prepare 96ms)
```

### RUN-8957 — MUT-026 mutant
- Время: 2026-11-26T11:09:14.334Z · длительность 2.0s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8957.log` (sha256 fba84cc423c9bae3)

```text
   × 8.12 демо: read_project_rules > D3 незаписанный корень — ошибка demo_rules с корнем в тексте; без корня — пустые кавычки 10ms
   × 8.12 ipcClient.loadProjectRules > I2 ошибка команды — IpcCommandError с текстом и кодом 4ms
AssertionError: expected { code: 'rules_missing', …(1) } to deeply equal { code: 'demo_rules', …(1) }
AssertionError: expected 'rules_missing' to be 'demo_rules' // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
--- tail ---
  }
 ❯ src/demo/demo812.test.ts:41:88
     39|   it('D3 незаписанный корень — ошибка demo_rules с корнем в тексте; бе…
     40|     const backend = createDemoBackend(fresh());
     41|     expect(caught(() => backend('read_project_rules', { root: 'F:/AI/A…
       |                                                                                        ^
     42|       code: 'demo_rules',
     43|       message: 'демо: правила проекта для «F:/AI/Antigravity» не запис…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/demo/demo812.test.ts > 8.12 ipcClient.loadProjectRules > I2 ошибка команды — IpcCommandError с текстом и кодом
AssertionError: expected 'rules_missing' to be 'demo_rules' // Object.is equality
Expected: "demo_rules"
Received: "rules_missing"
 ❯ src/demo/demo812.test.ts:133:43
    131|     expect(err).toBeInstanceOf(IpcCommandError);
    132|     expect((err as IpcCommandError).message).toBe('демо: правила проек…
    133|     expect((err as IpcCommandError).code).toBe('demo_rules');
       |                                           ^
    134|   });
    135| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
   Start at  12:09:15
   Duration  1.11s (transform 55ms, setup 0ms, collect 80ms, tests 51ms, environment 684ms, prepare 82ms)
```

### RUN-8958 — MUT-026 restored
- Время: 2026-11-26T11:09:16.397Z · длительность 2.0s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8958.log` (sha256 71ac3006edeb06cc)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo812.test.ts (8 tests) 44ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  12:09:17
   Duration  1.10s (transform 58ms, setup 0ms, collect 83ms, tests 44ms, environment 692ms, prepare 96ms)
```

### MUT-026 — итог: 8.12 demoBackend: другой код ошибки
- HEAD: `10bc5ff`
- blob: `5ef3ed9a9e387f5158be7603557dd532ec9e3767`
- Файл: `src/demo/demoBackend.ts` (sha256: 7458f2aafde0a9e1490dbf2d97218897022edd29ee0f04f4d433d6a2bd7018f8 · sha256 до/после: 7458f2aafde0 / 7458f2aafde0)
- Мутация: `'demo_rules',` → `'rules_missing',`
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Прогоны: baseline RUN-8956 (exit 0) · mutant RUN-8957 (exit 1) · restored RUN-8958 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 8 failed)**

### MUT-027 — 8.12 demoBackend: пустые правила (начат)
### RUN-8959 — MUT-027 baseline
- Время: 2026-11-26T11:09:18.706Z · длительность 2.1s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8959.log` (sha256 e4ebbc95b16fa97b)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo812.test.ts (8 tests) 43ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  12:09:19
   Duration  1.16s (transform 59ms, setup 0ms, collect 80ms, tests 43ms, environment 699ms, prepare 104ms)
```

### RUN-8960 — MUT-027 mutant
- Время: 2026-11-26T11:09:20.852Z · длительность 2.1s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8960.log` (sha256 bbbff1f47a68c92e)

```text
   × 8.12 демо: read_project_rules > D2 известный корень — записанный ответ как есть 13ms
   × 8.12 ipcClient.loadProjectRules > I1 команда read_project_rules с аргументом root; ответ как есть 5ms
AssertionError: expected { home_dir: null, files: [], dirs: [] } to deeply equal { home_dir: 'C:\Users\Admin', …(2) }
AssertionError: expected { home_dir: null, files: [], dirs: [] } to deeply equal { home_dir: 'C:\Users\Admin', …(2) }
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
--- tail ---
- ---
- [Демо AOI: содержимое файла правил или навыка скрыто]",
-     },
-     {
-       "path": "C:\\Users\\Admin/.gemini/GEMINI.md",
-       "text": "[Демо AOI: содержимое файла правил или навыка скрыто]",
-     },
-   ],
-   "home_dir": "C:\\Users\\Admin",
+   "dirs": [],
+   "files": [],
+   "home_dir": null,
  }
 ❯ src/demo/demo812.test.ts:123:5
    121|       return backend(cmd, args);
    122|     });
    123|     await expect(loadProjectRules('f:/AI/aoi_bench')).resolves.toEqual…
       |     ^
    124|     expect(calls).toEqual([['read_project_rules', { root: 'f:/AI/aoi_b…
    125|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
   Start at  12:09:21
   Duration  1.15s (transform 57ms, setup 0ms, collect 82ms, tests 62ms, environment 709ms, prepare 95ms)
```

### RUN-8961 — MUT-027 restored
- Время: 2026-11-26T11:09:22.972Z · длительность 2.0s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8961.log` (sha256 e2e21bec0aa70a7a)

```text
 Test Files  1 passed (1)
      Tests  8 passed (8)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/demo/demo812.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/demo/demo812.test.ts (8 tests) 43ms
 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  12:09:23
   Duration  1.11s (transform 55ms, setup 0ms, collect 79ms, tests 43ms, environment 698ms, prepare 90ms)
```

### MUT-027 — итог: 8.12 demoBackend: пустые правила
- HEAD: `10bc5ff`
- blob: `5ef3ed9a9e387f5158be7603557dd532ec9e3767`
- Файл: `src/demo/demoBackend.ts` (sha256: 7458f2aafde0a9e1490dbf2d97218897022edd29ee0f04f4d433d6a2bd7018f8 · sha256 до/после: 7458f2aafde0 / 7458f2aafde0)
- Мутация: `return data.project_rules[root];` → `return { home_dir: null, files: [], dirs: [] };`
- Команда: `npm test -- --run src/demo/demo812.test.ts`
- Прогоны: baseline RUN-8959 (exit 0) · mutant RUN-8960 (exit 1) · restored RUN-8961 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 8 failed)**

### MUT-028 — 8.12 useAuditState: корень только из команд (начат)
### RUN-8962 — MUT-028 baseline
- Время: 2026-11-26T11:09:52.774Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8962.log` (sha256 09cc71656832c429)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2004ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  326ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:09:53
   Duration  3.66s (transform 356ms, setup 0ms, collect 631ms, tests 2.00s, environment 704ms, prepare 85ms)
```

### RUN-8963 — MUT-028 mutant
- Время: 2026-11-26T11:09:57.419Z · длительность 26.4s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8963.log` (sha256 02fab4749b245852)

```text
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 1113c47e-fc8f-43b0-aece-699d1fd533b7: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1133ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 16d2fec1-6d80-431b-a3fe-9fe1849b1389: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1027ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 2e63b300-bb2e-4b7d-9013-fec018b2eebf: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1028ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 8a46eebf-2c82-40fc-966b-e5e35efd6f76: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1016ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 91d11989-e585-4ced-bfc6-576f90c6c43d: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1019ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 99115745-f794-48b4-9b29-899dd25cfab2: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1019ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 a782b9e9-c60c-4b5a-91c0-2ad97c04d255: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1021ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 a8eb3a39-8fe1-44bb-83d6-aeaca9c55541: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1018ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 aa276cad-b809-471b-ae06-ff9451c2de96: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1024ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 ba65fa89-59fc-4241-99d3-268fbebefd6f: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1015ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 1113c47e-fc8f-43b0-aece-699d1fd533b7: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1021ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 2e63b300-bb2e-4b7d-9013-fec018b2eebf: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1022ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 8a46eebf-2c82-40fc-966b-e5e35efd6f76: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1022ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 91d11989-e585-4ced-bfc6-576f90c6c43d: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1017ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 99115745-f794-48b4-9b29-899dd25cfab2: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1013ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 a782b9e9-c60c-4b5a-91c0-2ad97c04d255: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1016ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 a8eb3a39-8fe1-44bb-83d6-aeaca9c55541: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1014ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 aa276cad-b809-471b-ae06-ff9451c2de96: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1016ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 ba65fa89-59fc-4241-99d3-268fbebefd6f: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1030ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W3 корень не угадан по командам — берётся папка проекта из базы; настройки закрыты 1032ms
   × 8.12 настройки аудита живут у сессии > W11 другая сессия — настройки сначала, правила читаются для её корня 1071ms
   × 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W16 тип ветки и родитель берутся из сведений сессии; снятый «Процесс» — process: false 1013ms
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
 Test Files  1 failed (1)
      Tests  22 failed | 19 passed (41)
--- tail ---
          <p
            role="status"
          >
            Не удалось определить корень проекта — укажите его в поле выше.
          </p>
        </div>
      </section>
    </div>
  </body>
</html>
 ❯ src/components/audit/auditWindow812.test.tsx:73:63
     71| const rootInput = () => screen.getByLabelText('Корень проекта') as HTM…
     72| const processBox = () => screen.getByLabelText('Процесс по правилам пр…
     73| const waitVerdict = () => waitFor(() => expect(verdict()).not.toBeNull…
       |                                                               ^
     74| const openAudit = async (details: SessionDetails) => {
     75|   seed(details);
 ❯ runWithExpensiveErrorDiagnosticsDisabled node_modules/@testing-library/dom/dist/config.js:47:12
 ❯ checkCallback node_modules/@testing-library/dom/dist/wait-for.js:124:77
 ❯ Timeout.checkRealTimersCallback node_modules/@testing-library/dom/dist/wait-for.js:118:16
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/22]⎯
 Test Files  1 failed (1)
      Tests  22 failed | 19 passed (41)
   Start at  12:09:58
   Duration  25.56s (transform 372ms, setup 0ms, collect 657ms, tests 23.91s, environment 708ms, prepare 90ms)
```

### RUN-8964 — MUT-028 restored
- Время: 2026-11-26T11:10:23.923Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8964.log` (sha256 df21a79927ec7795)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2079ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  331ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:10:24
   Duration  3.72s (transform 371ms, setup 0ms, collect 648ms, tests 2.08s, environment 693ms, prepare 94ms)
```

### MUT-028 — итог: 8.12 useAuditState: корень только из команд
- HEAD: `10bc5ff`
- blob: `9e70c5e4f1fc40bdd0f21870056e24c28ac0dd96`
- Файл: `src/components/audit/useAuditState.ts` (sha256: 8673010543a4552e436e0599d47b30f2898734363b06e9a384f628321a9a4423 · sha256 до/после: 8673010543a4 / 8673010543a4)
- Мутация: `return guessWorkspaceRoot(steps) ?? workspaceFromUri(workspaceUri);` → `return guessWorkspaceRoot(steps);`
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Прогоны: baseline RUN-8962 (exit 0) · mutant RUN-8963 (exit 1) · restored RUN-8964 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 22 из 41 failed)**

### MUT-029 — 8.12 useAuditState: файлы читаются и без сессии (начат)
### RUN-8965 — MUT-029 baseline
- Время: 2026-11-26T11:10:28.756Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8965.log` (sha256 ef7ad028bfd96d38)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 1974ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  330ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:10:29
   Duration  3.65s (transform 348ms, setup 0ms, collect 621ms, tests 1.97s, environment 707ms, prepare 121ms)
```

### RUN-8966 — MUT-029 mutant
- Время: 2026-11-26T11:10:33.390Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8966.log` (sha256 50b7ac0e189d8cc8)

```text
   × 8.12 AuditPanel без сессии > W13 свои настройки, файлы правил не читаются, вердикт сразу (75424907 — «Нарушения» 1/3) 5ms
   × 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W17 ошибка чтения файлов — ruleReader: null; без сессии (AuditPanel) — все входы null 43ms
 Test Files  1 failed (1)
      Tests  2 failed | 39 passed (41)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/audit/auditWindow812.test.tsx > 8.12 AuditPanel без сессии > W13 свои настройки, файлы правил не читаются, вердикт сразу (75424907 — «Нарушения» 1/3)
TypeError: Cannot read properties of null (reading 'textContent')
 ❯ src/components/audit/auditWindow812.test.tsx:294:20
    292|     const d = DEMO.sessions[id('75424907')];
    293|     render(<AuditPanel steps={d.steps} sessionId={d.cascade_id} />);
    294|     expect(verdict()!.textContent).toBe('Вердикт: Нарушения');
       |                    ^
    295|     expect(countsText()).toBe('Ошибок: 1 · Предупреждений: 3');
    296|     await act(async () => {});
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/audit/auditWindow812.test.tsx > 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W17 ошибка чтения файлов — ruleReader: null; без сессии (AuditPanel) — все входы null
TypeError: Cannot read properties of undefined (reading '3')
 ❯ src/components/audit/auditWindow812.test.tsx:350:22
    348|     const d = DEMO.sessions[id('75424907')];
    349|     render(<AuditPanel steps={d.steps} sessionId={d.cascade_id} />);
    350|     expect(lastApply()[3]).toEqual({ ruleReader: null, sessionRules: n…
       |                      ^
    351|   });
    352| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 39 passed (41)
   Start at  12:10:34
   Duration  3.71s (transform 351ms, setup 0ms, collect 623ms, tests 2.08s, environment 704ms, prepare 92ms)
```

### RUN-8967 — MUT-029 restored
- Время: 2026-11-26T11:10:38.090Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8967.log` (sha256 cd3f70cb7ea87bd6)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2036ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  331ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:10:38
   Duration  3.70s (transform 355ms, setup 0ms, collect 640ms, tests 2.04s, environment 695ms, prepare 113ms)
```

### MUT-029 — итог: 8.12 useAuditState: файлы читаются и без сессии
- HEAD: `10bc5ff`
- blob: `9e70c5e4f1fc40bdd0f21870056e24c28ac0dd96`
- Файл: `src/components/audit/useAuditState.ts` (sha256: 8673010543a4552e436e0599d47b30f2898734363b06e9a384f628321a9a4423 · sha256 до/после: 8673010543a4 / 8673010543a4)
- Мутация: `const readRules = source !== null;` → `const readRules = true;`
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Прогоны: baseline RUN-8965 (exit 0) · mutant RUN-8966 (exit 1) · restored RUN-8967 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 41 failed)**

### MUT-030 — 8.12 useAuditState: не дожидаться файлов (начат)
### RUN-8968 — MUT-030 baseline
- Время: 2026-11-26T11:10:42.921Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8968.log` (sha256 6f89a72ca746c1c0)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2038ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  331ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:10:43
   Duration  3.69s (transform 364ms, setup 0ms, collect 642ms, tests 2.04s, environment 712ms, prepare 90ms)
```

### RUN-8969 — MUT-030 mutant
- Время: 2026-11-26T11:10:47.602Z · длительность 4.7s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8969.log` (sha256 8ed13cb292e5ac08)

```text
   × 8.12 чтение файлов правил > W5 пока правила читаются — «Читаю правила проекта…», ни вердикта, ни кнопок; потом вердикт 39ms
   × 8.12 чтение файлов правил > W8 смена корня — правила читаются для нового корня (без пробелов); поздний ответ старого корня не применяется 78ms
   × 8.12 чтение файлов правил > W8c файлы правил старого корня не попадают в проверку нового, даже на один показ 73ms
 Test Files  1 failed (1)
      Tests  3 failed | 38 passed (41)
--- tail ---
              />
              Сверять правки защищённых файлов с заданием
            </label>
            <label>
              <input
                checked=""
                type="checkbox"
              />
              Процесс по правилам ...
 ❯ Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/components/audit/auditWindow812.test.tsx:231:19
    229|     fireEvent.change(rootInput(), { target: { value: 'f:/AI/aoi_bench'…
    230|     await act(async () => {});
    231|     expect(screen.getByText('Читаю правила проекта…')).toBeTruthy();
       |                   ^
    232|     expect(verdict()).toBeNull();
    233|     for (const [, root, , inputs] of applyMock.mock.calls) {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 38 passed (41)
   Start at  12:10:48
   Duration  3.76s (transform 359ms, setup 0ms, collect 642ms, tests 2.10s, environment 698ms, prepare 84ms)
```

### RUN-8970 — MUT-030 restored
- Время: 2026-11-26T11:10:52.354Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8970.log` (sha256 6ab5a4b587dd2ed4)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2008ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  327ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:10:53
   Duration  3.73s (transform 366ms, setup 0ms, collect 665ms, tests 2.01s, environment 715ms, prepare 103ms)
```

### MUT-030 — итог: 8.12 useAuditState: не дожидаться файлов
- HEAD: `10bc5ff`
- blob: `9e70c5e4f1fc40bdd0f21870056e24c28ac0dd96`
- Файл: `src/components/audit/useAuditState.ts` (sha256: 8673010543a4552e436e0599d47b30f2898734363b06e9a384f628321a9a4423 · sha256 до/после: 8673010543a4 / 8673010543a4)
- Мутация: `if (config.workspaceRoot === '' || rulesStatus === 'loading')` → `if (config.workspaceRoot === '')`
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Прогоны: baseline RUN-8968 (exit 0) · mutant RUN-8969 (exit 1) · restored RUN-8970 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 41 failed)**

### MUT-031 — 8.12 useAuditState: поздний ответ применяется (начат)
### RUN-8971 — MUT-031 baseline
- Время: 2026-11-26T11:10:57.185Z · длительность 4.7s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8971.log` (sha256 506862c2bcc1cba8)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2068ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  328ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:10:57
   Duration  3.76s (transform 362ms, setup 0ms, collect 646ms, tests 2.07s, environment 724ms, prepare 93ms)
```

### RUN-8972 — MUT-031 mutant
- Время: 2026-11-26T11:11:01.951Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8972.log` (sha256 62c2dc8f94215090)

```text
   × 8.12 чтение файлов правил > W8 смена корня — правила читаются для нового корня (без пробелов); поздний ответ старого корня не применяется 65ms
 Test Files  1 failed (1)
      Tests  1 failed | 40 passed (41)
--- tail ---
   ✓ 8.12 чтение файлов правил > W8c файлы правил старого корня не попадают в проверку нового, даже на один показ 61ms
   ✓ 8.12 чтение файлов правил > W9 корень стёрт — «Не удалось определить корень», новых чтений нет 34ms
   ✓ 8.12 настройки аудита живут у сессии > W10 снятая галочка и вердикт сохраняются при переходе на «Ленту» и обратно; правила не перечитываются 73ms
   ✓ 8.12 настройки аудита живут у сессии > W11 другая сессия — настройки сначала, правила читаются для её корня 66ms
   ✓ 8.12 настройки аудита живут у сессии > W12 правила читаются при открытии сессии, ещё на «Ленте» (вкладка «Аудит» не открыта) 7ms
   ✓ 8.12 AuditPanel без сессии > W13 свои настройки, файлы правил не читаются, вердикт сразу (75424907 — «Нарушения» 1/3) 16ms
   ✓ 8.12 AuditPanel без сессии > W14 без сессии корень только из команд: 99115745 — «Не удалось определить корень» 2ms
   ✓ 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W15 applySessionInputs: корень, автоправила и процесс включены, правила и тип сессии из базы, файлы правил из ответа 22ms
   ✓ 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W16 тип ветки и родитель берутся из сведений сессии; снятый «Процесс» — process: false 20ms
   ✓ 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W17 ошибка чтения файлов — ruleReader: null; без сессии (AuditPanel) — все входы null 42ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/audit/auditWindow812.test.tsx > 8.12 чтение файлов правил > W8 смена корня — правила читаются для нового корня (без пробелов); поздний ответ старого корня не применяется
TypeError: Cannot read properties of null (reading 'textContent')
 ❯ src/components/audit/auditWindow812.test.tsx:201:20
    199|     const counts = countsText();
    200|     await act(async () => first.resolve(DEMO.project_rules['f:/AI/Anti…
    201|     expect(verdict()!.textContent).toBe(after);
       |                    ^
    202|     expect(countsText()).toBe(counts);
    203|     // процесс без scripts/evidence.mjs в aoi_bench — пункты процесса …
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 40 passed (41)
   Start at  12:11:02
   Duration  3.68s (transform 354ms, setup 0ms, collect 636ms, tests 2.02s, environment 719ms, prepare 94ms)
```

### RUN-8973 — MUT-031 restored
- Время: 2026-11-26T11:11:06.584Z · длительность 4.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8973.log` (sha256 b2f4a15fec575e79)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 1999ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  316ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:11:07
   Duration  3.62s (transform 352ms, setup 0ms, collect 639ms, tests 2.00s, environment 689ms, prepare 92ms)
```

### MUT-031 — итог: 8.12 useAuditState: поздний ответ применяется
- HEAD: `10bc5ff`
- blob: `9e70c5e4f1fc40bdd0f21870056e24c28ac0dd96`
- Файл: `src/components/audit/useAuditState.ts` (sha256: 8673010543a4552e436e0599d47b30f2898734363b06e9a384f628321a9a4423 · sha256 до/после: 8673010543a4 / 8673010543a4)
- Мутация: `if (!current) {` → `if (false) {`
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Прогоны: baseline RUN-8971 (exit 0) · mutant RUN-8972 (exit 1) · restored RUN-8973 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 41 failed)**

### MUT-032 — 8.12 useAuditState: проверка без файлов правил (начат)
### RUN-8974 — MUT-032 baseline
- Время: 2026-11-26T11:11:11.337Z · длительность 4.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8974.log` (sha256 0b52705881b063a3)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2014ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  327ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:11:12
   Duration  3.65s (transform 341ms, setup 0ms, collect 604ms, tests 2.01s, environment 721ms, prepare 92ms)
```

### RUN-8975 — MUT-032 mutant
- Время: 2026-11-26T11:11:15.956Z · длительность 4.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8975.log` (sha256 cb48da7976183a5d)

```text
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 1113c47e-fc8f-43b0-aece-699d1fd533b7: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 155ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 16d2fec1-6d80-431b-a3fe-9fe1849b1389: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 70ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 2e63b300-bb2e-4b7d-9013-fec018b2eebf: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 28ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 75424907-12ef-4f9d-b183-6f53a070d806: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 68ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 8a46eebf-2c82-40fc-966b-e5e35efd6f76: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 31ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 91d11989-e585-4ced-bfc6-576f90c6c43d: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 30ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 99115745-f794-48b4-9b29-899dd25cfab2: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 31ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 a782b9e9-c60c-4b5a-91c0-2ad97c04d255: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 20ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 a8eb3a39-8fe1-44bb-83d6-aeaca9c55541: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 29ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 aa276cad-b809-471b-ae06-ff9451c2de96: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 31ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 ba65fa89-59fc-4241-99d3-268fbebefd6f: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 31ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 1113c47e-fc8f-43b0-aece-699d1fd533b7: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 48ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 2e63b300-bb2e-4b7d-9013-fec018b2eebf: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 41ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 7363ff4a-5f34-40b5-85c8-0b899c254816: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 63ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 75424907-12ef-4f9d-b183-6f53a070d806: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 85ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 8a46eebf-2c82-40fc-966b-e5e35efd6f76: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 33ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 91d11989-e585-4ced-bfc6-576f90c6c43d: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 34ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 99115745-f794-48b4-9b29-899dd25cfab2: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 50ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 a782b9e9-c60c-4b5a-91c0-2ad97c04d255: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 29ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 a8eb3a39-8fe1-44bb-83d6-aeaca9c55541: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 32ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 aa276cad-b809-471b-ae06-ff9451c2de96: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 33ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 ba65fa89-59fc-4241-99d3-268fbebefd6f: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 46ms
   × 8.12 чтение файлов правил > W5 пока правила читаются — «Читаю правила проекта…», ни вердикта, ни кнопок; потом вердикт 50ms
   × 8.12 чтение файлов правил > W8 смена корня — правила читаются для нового корня (без пробелов); поздний ответ старого корня не применяется 69ms
   × 8.12 настройки аудита живут у сессии > W10 снятая галочка и вердикт сохраняются при переходе на «Ленту» и обратно; правила не перечитываются 22ms
   × 8.12 настройки аудита живут у сессии > W11 другая сессия — настройки сначала, правила читаются для её корня 66ms
   × 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W15 applySessionInputs: корень, автоправила и процесс включены, правила и тип сессии из базы, файлы правил из ответа 17ms
AssertionError: expected 'Ошибок: 1 · Предупреждений: 2' to be 'Ошибок: 1 · Предупреждений: 1' // Object.is equality
AssertionError: expected 'Ошибок: 0 · Предупреждений: 2' to be 'Ошибок: 0 · Предупреждений: 1' // Object.is equality
AssertionError: expected 'Ошибок: 1 · Предупреждений: 3' to be 'Ошибок: 1 · Предупреждений: 2' // Object.is equality
AssertionError: expected 'Вердикт: Нарушения' to be 'Вердикт: Предупреждения' // Object.is equality
AssertionError: expected 'Ошибок: 2 · Предупреждений: 3' to be 'Ошибок: 2 · Предупреждений: 2' // Object.is equality
AssertionError: expected 'Вердикт: Предупреждения' to be 'Вердикт: Чисто' // Object.is equality
AssertionError: expected 'Ошибок: 2 · Предупреждений: 2' to be 'Ошибок: 2 · Предупреждений: 1' // Object.is equality
AssertionError: expected 'AB486B7AD1DE37FF8AD708630DBF7C2C06749…' to be '8ACFC4710AA7E15AA993B529395ADCBFC4ADF…' // Object.is equality
AssertionError: expected 'D6BA941DFE8A4A89B7FDA09070EC0C86AD74C…' to be '34838C2D4D8E6971C970E5D09EEBA044FD3BF…' // Object.is equality
AssertionError: expected '6F7E5A8C702E58D8EE9E8460178F6DACFC107…' to be 'CB2DF2C64B3F2675C4D592859A76AFA51AEA4…' // Object.is equality
AssertionError: expected '52004BBE2F30DE5F84091B8D9A683FD5D3EEE…' to be '31E27C49383749CB01C17687DF29280C00F8E…' // Object.is equality
AssertionError: expected 'A8965AD21E3406025EDDF61F96E123EE9536A…' to be 'C9002097BB412D8ECF04CCA8506953D51ACE8…' // Object.is equality
AssertionError: expected '4942BC8717D9A865D8E5299C0AB597BDCFFF3…' to be '80D242E6951F69C9383E568FB935017E71AD4…' // Object.is equality
AssertionError: expected 'F2E0FAB7A382DF407E22348B4281060C64AFF…' to be 'A4E4003EA94224F5D97DC907293C25B099CF2…' // Object.is equality
AssertionError: expected 'EBCB17C10C633FB51F0A03C032F3512F2C7CF…' to be '1F8242C29BDB0D8219A371695EFEF721497E0…' // Object.is equality
AssertionError: expected 'DD9D7334274A4203C3B15BFD65F449DE2E3A9…' to be 'D4327A094BD77534D43114D78E6EFEB7EF3E5…' // Object.is equality
AssertionError: expected '02F97787EC435A833A9A40F0DF6ADFC39CF95…' to be '54D39D0616349CFC371D4E989D1ED23977EC9…' // Object.is equality
AssertionError: expected 'B1BDFC98038C770E5C4E1A3D3393C66A62DE9…' to be '106171DDD921974C0E20C37371D79F5250D59…' // Object.is equality
AssertionError: expected 'Вердикт: Нарушения' to be 'Вердикт: Предупреждения' // Object.is equality
AssertionError: expected 'Процесс (0 из 2 не выполнено)' to be 'Процесс (0 из 0 не выполнено)' // Object.is equality
AssertionError: expected 'Вердикт: Нарушения' to be 'Вердикт: Предупреждения' // Object.is equality
AssertionError: expected 'Вердикт: Нарушения' to be 'Вердикт: Предупреждения' // Object.is equality
 Test Files  1 failed (1)
      Tests  27 failed | 14 passed (41)
--- tail ---
AssertionError: expected 'Вердикт: Нарушения' to be 'Вердикт: Предупреждения' // Object.is equality
Expected: "Вердикт: Предупреждения"
Received: "Вердикт: Нарушения"
 ❯ src/components/audit/auditWindow812.test.tsx:278:36
    276|     expect(processBox().checked).toBe(true);
    277|     expect(rulesMock.mock.calls).toEqual([['f:/AI/Antigravity'], ['f:/…
    278|     expect(verdict()!.textContent).toBe(`Вердикт: ${LABEL[CLI.sessions…
       |                                    ^
    279|   });
    280| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[22/27]⎯
 FAIL  src/components/audit/auditWindow812.test.tsx > 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W15 applySessionInputs: корень, автоправила и процесс включены, правила и тип сессии из базы, файлы правил из ответа
TypeError: Cannot read properties of null (reading 'homeDir')
 ❯ src/components/audit/auditWindow812.test.tsx:323:31
    321|     expect(inputs.parentCascadeId).toBeNull();
    322|     const files = DEMO.project_rules['f:/AI/Antigravity'];
    323|     expect(inputs.ruleReader!.homeDir).toBe(files.home_dir);
       |                               ^
    324|     const cfg = files.files.find((f) => f.path.endsWith('/scripts/evid…
    325|     expect(inputs.ruleReader!.readText('f:/AI/Antigravity/scripts/evid…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[23/27]⎯
 Test Files  1 failed (1)
      Tests  27 failed | 14 passed (41)
   Start at  12:11:16
   Duration  3.65s (transform 351ms, setup 0ms, collect 626ms, tests 2.01s, environment 705ms, prepare 97ms)
```

### RUN-8976 — MUT-032 restored
- Время: 2026-11-26T11:11:20.550Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8976.log` (sha256 ba91e7356edc175b)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2050ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  332ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:11:21
   Duration  3.72s (transform 352ms, setup 0ms, collect 622ms, tests 2.05s, environment 752ms, prepare 94ms)
```

### MUT-032 — итог: 8.12 useAuditState: проверка без файлов правил
- HEAD: `10bc5ff`
- blob: `9e70c5e4f1fc40bdd0f21870056e24c28ac0dd96`
- Файл: `src/components/audit/useAuditState.ts` (sha256: 8673010543a4552e436e0599d47b30f2898734363b06e9a384f628321a9a4423 · sha256 до/после: 8673010543a4 / 8673010543a4)
- Мутация: `ruleReader: rulesFiles !== null ? ruleReaderFromFiles(rulesFiles) : null,` → `ruleReader: null,`
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Прогоны: baseline RUN-8974 (exit 0) · mutant RUN-8975 (exit 1) · restored RUN-8976 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 27 из 41 failed)**

### MUT-033 — 8.12 useAuditState: правила сессии null (начат)
### RUN-8977 — MUT-033 baseline
- Время: 2026-11-26T11:11:25.382Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8977.log` (sha256 37e7781012981170)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2012ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  326ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:11:26
   Duration  3.66s (transform 360ms, setup 0ms, collect 634ms, tests 2.01s, environment 708ms, prepare 93ms)
```

### RUN-8978 — MUT-033 mutant
- Время: 2026-11-26T11:11:30.027Z · длительность 4.7s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8978.log` (sha256 3a83614a5b6eb79e)

```text
   × 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W15 applySessionInputs: корень, автоправила и процесс включены, правила и тип сессии из базы, файлы правил из ответа 31ms
AssertionError: expected null to deeply equal { …(3) }
 Test Files  1 failed (1)
      Tests  1 failed | 40 passed (41)
--- tail ---
    "f:\\AI\\Antigravity\\.agents\\rules\\invariants.md",
    "f:\\AI\\Antigravity\\.agents\\rules\\roles.md",
    "f:\\AI\\Antigravity\\.agents\\rules\\safety.md",
    "f:\\AI\\Antigravity\\.agents\\rules\\test-evidence.md",
    "f:\\AI\\Antigravity\\.agents\\rules\\workflow.md",
    "C:\\Users\\Admin\\.gemini\\config\\rules\\Memory.md",
    "C:\\Users\\Admin\\.gemini\\config\\rules\\project-state.md",
    "C:\\Users\\Admin\\.gemini\\config\\rules\\safety.md",
    "C:\\Users\\Admin\\.gemini\\config\\rules\\slash-commands.md",
  ],
}
+ Received: 
null
 ❯ src/components/audit/auditWindow812.test.tsx:319:33
    317|     expect(root).toBe('f:/AI/Antigravity');
    318|     expect(options).toEqual({ autoRules: true, process: true });
    319|     expect(inputs.sessionRules).toEqual(d.session_rules);
       |                                 ^
    320|     expect(inputs.trajectoryType).toBe(4);
    321|     expect(inputs.parentCascadeId).toBeNull();
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 40 passed (41)
   Start at  12:11:30
   Duration  3.80s (transform 365ms, setup 0ms, collect 638ms, tests 2.09s, environment 702ms, prepare 99ms)
```

### RUN-8979 — MUT-033 restored
- Время: 2026-11-26T11:11:34.773Z · длительность 4.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8979.log` (sha256 e673ec6f9d0c3445)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 1960ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  322ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:11:35
   Duration  3.64s (transform 388ms, setup 0ms, collect 673ms, tests 1.96s, environment 693ms, prepare 100ms)
```

### MUT-033 — итог: 8.12 useAuditState: правила сессии null
- HEAD: `10bc5ff`
- blob: `9e70c5e4f1fc40bdd0f21870056e24c28ac0dd96`
- Файл: `src/components/audit/useAuditState.ts` (sha256: 8673010543a4552e436e0599d47b30f2898734363b06e9a384f628321a9a4423 · sha256 до/после: 8673010543a4 / 8673010543a4)
- Мутация: `const sessionRules = source?.sessionRules ?? null;` → `const sessionRules = null;`
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Прогоны: baseline RUN-8977 (exit 0) · mutant RUN-8978 (exit 1) · restored RUN-8979 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 41 failed)**

### MUT-034 — 8.12 useAuditState: тип траектории null (начат)
### RUN-8980 — MUT-034 baseline
- Время: 2026-11-26T11:11:39.538Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8980.log` (sha256 58223d62620b4e83)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2050ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  312ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:11:40
   Duration  3.70s (transform 365ms, setup 0ms, collect 647ms, tests 2.05s, environment 696ms, prepare 84ms)
```

### RUN-8981 — MUT-034 mutant
- Время: 2026-11-26T11:11:44.242Z · длительность 4.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8981.log` (sha256 a69888a69fad277f)

```text
   × 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W15 applySessionInputs: корень, автоправила и процесс включены, правила и тип сессии из базы, файлы правил из ответа 26ms
   × 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W16 тип ветки и родитель берутся из сведений сессии; снятый «Процесс» — process: false 27ms
AssertionError: expected null to be 4 // Object.is equality
AssertionError: expected null to be 22 // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 39 passed (41)
--- tail ---
    318|     expect(options).toEqual({ autoRules: true, process: true });
    319|     expect(inputs.sessionRules).toEqual(d.session_rules);
    320|     expect(inputs.trajectoryType).toBe(4);
       |                                   ^
    321|     expect(inputs.parentCascadeId).toBeNull();
    322|     const files = DEMO.project_rules['f:/AI/Antigravity'];
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/audit/auditWindow812.test.tsx > 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W16 тип ветки и родитель берутся из сведений сессии; снятый «Процесс» — process: false
AssertionError: expected null to be 22 // Object.is equality
- Expected: 
22
+ Received: 
null
 ❯ src/components/audit/auditWindow812.test.tsx:332:35
    330|     await openAudit({ ...d, trajectory: { ...d.trajectory, trajectory_…
    331|     let [, , options, inputs] = lastApply();
    332|     expect(inputs.trajectoryType).toBe(22);
       |                                   ^
    333|     expect(inputs.sessionRules).toBeNull();
    334|     expect(inputs.parentCascadeId).toBe(d.parent_cascade_id);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 39 passed (41)
   Start at  12:11:44
   Duration  3.64s (transform 370ms, setup 0ms, collect 675ms, tests 1.98s, environment 679ms, prepare 92ms)
```

### RUN-8982 — MUT-034 restored
- Время: 2026-11-26T11:11:48.838Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8982.log` (sha256 1453ce47f0a53485)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2051ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  331ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:11:49
   Duration  3.68s (transform 363ms, setup 0ms, collect 642ms, tests 2.05s, environment 692ms, prepare 85ms)
```

### MUT-034 — итог: 8.12 useAuditState: тип траектории null
- HEAD: `10bc5ff`
- blob: `9e70c5e4f1fc40bdd0f21870056e24c28ac0dd96`
- Файл: `src/components/audit/useAuditState.ts` (sha256: 8673010543a4552e436e0599d47b30f2898734363b06e9a384f628321a9a4423 · sha256 до/после: 8673010543a4 / 8673010543a4)
- Мутация: `const trajectoryType = source?.trajectoryType ?? null;` → `const trajectoryType = null;`
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Прогоны: baseline RUN-8980 (exit 0) · mutant RUN-8981 (exit 1) · restored RUN-8982 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 41 failed)**

### MUT-035 — 8.12 AuditPanel: нет строки ошибки (начат)
### RUN-8983 — MUT-035 baseline
- Время: 2026-11-26T11:11:53.693Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8983.log` (sha256 1dea0d046aabe21a)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2049ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  326ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:11:54
   Duration  3.69s (transform 348ms, setup 0ms, collect 620ms, tests 2.05s, environment 720ms, prepare 91ms)
```

### RUN-8984 — MUT-035 mutant
- Время: 2026-11-26T11:11:58.388Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8984.log` (sha256 87cc427d07eeda7e)

```text
   × 8.12 чтение файлов правил > W6 ошибка чтения — сообщение с текстом ошибки, вердикт без файлов правил (75424907 — «Нарушения» 1/3) 186ms
   × 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules» 169ms
 Test Files  1 failed (1)
      Tests  2 failed | 39 passed (41)
--- tail ---
              Сверять правки защищённых файлов с заданием
            </label>
            <label>
              <input
                checked=""
                type="checkbox"
              />
              Процесс по правилам проекта
            </label>...
 ❯ Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/components/audit/auditWindow812.test.tsx:170:19
    168|     rulesMock.mockRejectedValue('сбой IPC');
    169|     await openAudit(DEMO.sessions[id('75424907')]);
    170|     expect(screen.getByRole('alert').textContent).toContain('не прочит…
       |                   ^
    171|     for (const bad of [undefined, null, 'x', { files: [] }, { dirs: []…
    172|       cleanup();
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 39 passed (41)
   Start at  12:11:59
   Duration  3.75s (transform 355ms, setup 0ms, collect 635ms, tests 2.13s, environment 695ms, prepare 93ms)
```

### RUN-8985 — MUT-035 restored
- Время: 2026-11-26T11:12:03.069Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8985.log` (sha256 82bc59510b3166d6)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2129ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  349ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:12:03
   Duration  3.76s (transform 339ms, setup 0ms, collect 607ms, tests 2.13s, environment 733ms, prepare 85ms)
```

### MUT-035 — итог: 8.12 AuditPanel: нет строки ошибки
- HEAD: `10bc5ff`
- blob: `4d15dbe513886f2016cf0c51f38ec9a55027f33d`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: 0f05c0511f30fc268e90193ef2ae0ccaf9217795511c2392c9a3ba282605535d · sha256 до/после: 0f05c0511f30 / 0f05c0511f30)
- Мутация: `{audit.rulesError !== null && (` → `{false && (`
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Прогоны: baseline RUN-8983 (exit 0) · mutant RUN-8984 (exit 1) · restored RUN-8985 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 41 failed)**

### MUT-036 — 8.12 AuditPanel: audit не используется (начат)
### RUN-8986 — MUT-036 baseline
- Время: 2026-11-26T11:12:07.943Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8986.log` (sha256 3f6589b404490100)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2042ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  330ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:12:08
   Duration  3.66s (transform 353ms, setup 0ms, collect 625ms, tests 2.04s, environment 689ms, prepare 93ms)
```

### RUN-8987 — MUT-036 mutant
- Время: 2026-11-26T11:12:12.584Z · длительность 26.7s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8987.log` (sha256 b3d100beff981c15)

```text
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 1113c47e-fc8f-43b0-aece-699d1fd533b7: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1137ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 16d2fec1-6d80-431b-a3fe-9fe1849b1389: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1022ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 2e63b300-bb2e-4b7d-9013-fec018b2eebf: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1032ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 75424907-12ef-4f9d-b183-6f53a070d806: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 71ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 8a46eebf-2c82-40fc-966b-e5e35efd6f76: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1027ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 91d11989-e585-4ced-bfc6-576f90c6c43d: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1014ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 99115745-f794-48b4-9b29-899dd25cfab2: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1022ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 a782b9e9-c60c-4b5a-91c0-2ad97c04d255: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1029ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 a8eb3a39-8fe1-44bb-83d6-aeaca9c55541: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1020ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 aa276cad-b809-471b-ae06-ff9451c2de96: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1023ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 ba65fa89-59fc-4241-99d3-268fbebefd6f: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1022ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 1113c47e-fc8f-43b0-aece-699d1fd533b7: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1027ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 2e63b300-bb2e-4b7d-9013-fec018b2eebf: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1035ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 7363ff4a-5f34-40b5-85c8-0b899c254816: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 80ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 75424907-12ef-4f9d-b183-6f53a070d806: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 122ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 8a46eebf-2c82-40fc-966b-e5e35efd6f76: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1016ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 91d11989-e585-4ced-bfc6-576f90c6c43d: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1028ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 99115745-f794-48b4-9b29-899dd25cfab2: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1021ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 a782b9e9-c60c-4b5a-91c0-2ad97c04d255: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1025ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 a8eb3a39-8fe1-44bb-83d6-aeaca9c55541: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1016ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 aa276cad-b809-471b-ae06-ff9451c2de96: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1027ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 ba65fa89-59fc-4241-99d3-268fbebefd6f: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1024ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W3 корень не угадан по командам — берётся папка проекта из базы; настройки закрыты 1040ms
   × 8.12 чтение файлов правил > W5 пока правила читаются — «Читаю правила проекта…», ни вердикта, ни кнопок; потом вердикт 52ms
   × 8.12 чтение файлов правил > W6 ошибка чтения — сообщение с текстом ошибки, вердикт без файлов правил (75424907 — «Нарушения» 1/3) 230ms
   × 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules» 195ms
   × 8.12 чтение файлов правил > W8 смена корня — правила читаются для нового корня (без пробелов); поздний ответ старого корня не применяется 79ms
   × 8.12 чтение файлов правил > W8c файлы правил старого корня не попадают в проверку нового, даже на один показ 105ms
   × 8.12 настройки аудита живут у сессии > W10 снятая галочка и вердикт сохраняются при переходе на «Ленту» и обратно; правила не перечитываются 33ms
   × 8.12 настройки аудита живут у сессии > W11 другая сессия — настройки сначала, правила читаются для её корня 1071ms
   × 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W16 тип ветки и родитель берутся из сведений сессии; снятый «Процесс» — process: false 1028ms
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected 'Вердикт: Нарушения' to be 'Вердикт: Предупреждения' // Object.is equality
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected '6F7E5A8C702E58D8EE9E8460178F6DACFC107…' to be 'CB2DF2C64B3F2675C4D592859A76AFA51AEA4…' // Object.is equality
AssertionError: expected '52004BBE2F30DE5F84091B8D9A683FD5D3EEE…' to be '31E27C49383749CB01C17687DF29280C00F8E…' // Object.is equality
AssertionError: expected [ [ 'f:/AI/Antigravity' ] ] to deeply equal [ [ 'f:/AI/Antigravity' ], …(1) ]
AssertionError: expected 'Вердикт: Нарушения' to be 'Вердикт: Предупреждения' // Object.is equality
 Test Files  1 failed (1)
      Tests  31 failed | 10 passed (41)
--- tail ---
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/components/audit/auditWindow812.test.tsx:231:19
    229|     fireEvent.change(rootInput(), { target: { value: 'f:/AI/aoi_bench'…
    230|     await act(async () => {});
    231|     expect(screen.getByText('Читаю правила проекта…')).toBeTruthy();
       |                   ^
    232|     expect(verdict()).toBeNull();
    233|     for (const [, root, , inputs] of applyMock.mock.calls) {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[18/31]⎯
 FAIL  src/components/audit/auditWindow812.test.tsx > 8.12 настройки аудита живут у сессии > W10 снятая галочка и вердикт сохраняются при переходе на «Ленту» и обратно; правила не перечитываются
AssertionError: expected 'Вердикт: Нарушения' to be 'Вердикт: Предупреждения' // Object.is equality
Expected: "Вердикт: Предупреждения"
Received: "Вердикт: Нарушения"
 ❯ src/components/audit/auditWindow812.test.tsx:255:36
    253|   it('W10 снятая галочка и вердикт сохраняются при переходе на «Ленту»…
    254|     await openAudit(DEMO.sessions[id('75424907')]);
    255|     expect(verdict()!.textContent).toBe('Вердикт: Предупреждения');
       |                                    ^
    256|     fireEvent.click(screen.getByText('Настройки проверки'));
    257|     fireEvent.click(processBox());
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[19/31]⎯
 Test Files  1 failed (1)
      Tests  31 failed | 10 passed (41)
   Start at  12:12:13
   Duration  25.80s (transform 355ms, setup 0ms, collect 631ms, tests 24.15s, environment 698ms, prepare 110ms)
```

### RUN-8988 — MUT-036 restored
- Время: 2026-11-26T11:12:39.336Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8988.log` (sha256 2ec6dd2dba0d6fdb)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2073ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  327ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:12:40
   Duration  3.73s (transform 364ms, setup 0ms, collect 633ms, tests 2.07s, environment 725ms, prepare 89ms)
```

### MUT-036 — итог: 8.12 AuditPanel: audit не используется
- HEAD: `10bc5ff`
- blob: `4d15dbe513886f2016cf0c51f38ec9a55027f33d`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: 0f05c0511f30fc268e90193ef2ae0ccaf9217795511c2392c9a3ba282605535d · sha256 до/после: 0f05c0511f30 / 0f05c0511f30)
- Мутация: `if (audit !== undefined) {` → `if (false) {`
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Прогоны: baseline RUN-8986 (exit 0) · mutant RUN-8987 (exit 1) · restored RUN-8988 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 31 из 41 failed)**

### MUT-037 — 8.12 AuditPanel: чтение файлов у AuditPanel без сессии (начат)
### RUN-8989 — MUT-037 baseline
- Время: 2026-11-26T11:12:44.206Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8989.log` (sha256 d06eee9ecc8699b5)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2006ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  318ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:12:44
   Duration  3.70s (transform 359ms, setup 0ms, collect 632ms, tests 2.01s, environment 691ms, prepare 91ms)
```

### RUN-8990 — MUT-037 mutant
- Время: 2026-11-26T11:12:48.875Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8990.log` (sha256 6661e91c55c51ff7)

```text
   × 8.12 AuditPanel без сессии > W13 свои настройки, файлы правил не читаются, вердикт сразу (75424907 — «Нарушения» 1/3) 5ms
   × 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W17 ошибка чтения файлов — ruleReader: null; без сессии (AuditPanel) — все входы null 33ms
 Test Files  1 failed (1)
      Tests  2 failed | 39 passed (41)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/audit/auditWindow812.test.tsx > 8.12 AuditPanel без сессии > W13 свои настройки, файлы правил не читаются, вердикт сразу (75424907 — «Нарушения» 1/3)
TypeError: Cannot read properties of null (reading 'textContent')
 ❯ src/components/audit/auditWindow812.test.tsx:294:20
    292|     const d = DEMO.sessions[id('75424907')];
    293|     render(<AuditPanel steps={d.steps} sessionId={d.cascade_id} />);
    294|     expect(verdict()!.textContent).toBe('Вердикт: Нарушения');
       |                    ^
    295|     expect(countsText()).toBe('Ошибок: 1 · Предупреждений: 3');
    296|     await act(async () => {});
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/audit/auditWindow812.test.tsx > 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W17 ошибка чтения файлов — ruleReader: null; без сессии (AuditPanel) — все входы null
TypeError: Cannot read properties of undefined (reading '3')
 ❯ src/components/audit/auditWindow812.test.tsx:350:22
    348|     const d = DEMO.sessions[id('75424907')];
    349|     render(<AuditPanel steps={d.steps} sessionId={d.cascade_id} />);
    350|     expect(lastApply()[3]).toEqual({ ruleReader: null, sessionRules: n…
       |                      ^
    351|   });
    352| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 39 passed (41)
   Start at  12:12:49
   Duration  3.70s (transform 363ms, setup 0ms, collect 642ms, tests 2.03s, environment 729ms, prepare 94ms)
```

### RUN-8991 — MUT-037 restored
- Время: 2026-11-26T11:12:53.521Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8991.log` (sha256 c3dd17b3d3fb2a4b)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2067ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  330ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:12:54
   Duration  3.68s (transform 357ms, setup 0ms, collect 636ms, tests 2.07s, environment 690ms, prepare 92ms)
```

### MUT-037 — итог: 8.12 AuditPanel: чтение файлов у AuditPanel без сессии
- HEAD: `10bc5ff`
- blob: `4d15dbe513886f2016cf0c51f38ec9a55027f33d`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: 0f05c0511f30fc268e90193ef2ae0ccaf9217795511c2392c9a3ba282605535d · sha256 до/после: 0f05c0511f30 / 0f05c0511f30)
- Мутация: `const audit = useAuditState(steps, null);` → `const audit = useAuditState(steps, { workspaceUri: null, sessionRules: null, parentCascadeId: null, trajectoryType: null });`
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Прогоны: baseline RUN-8989 (exit 0) · mutant RUN-8990 (exit 1) · restored RUN-8991 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 41 failed)**

### MUT-038 — 8.12 AuditPanel: текст ожидания правил (начат)
### RUN-8992 — MUT-038 baseline
- Время: 2026-11-26T11:12:58.333Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8992.log` (sha256 26f8c9bf327e8f4d)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2071ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  325ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:12:59
   Duration  3.72s (transform 358ms, setup 0ms, collect 631ms, tests 2.07s, environment 699ms, prepare 110ms)
```

### RUN-8993 — MUT-038 mutant
- Время: 2026-11-26T11:13:03.044Z · длительность 4.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8993.log` (sha256 b159205fbb49fd30)

```text
   × 8.12 чтение файлов правил > W5 пока правила читаются — «Читаю правила проекта…», ни вердикта, ни кнопок; потом вердикт 19ms
   × 8.12 чтение файлов правил > W8 смена корня — правила читаются для нового корня (без пробелов); поздний ответ старого корня не применяется 21ms
   × 8.12 чтение файлов правил > W8c файлы правил старого корня не попадают в проверку нового, даже на один показ 56ms
 Test Files  1 failed (1)
      Tests  3 failed | 38 passed (41)
--- tail ---
        <p
          role="status"
        >
          Загрузка…
        </p>
      </div>
    </section>
  </div>
</body>
 ❯ Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/components/audit/auditWindow812.test.tsx:231:19
    229|     fireEvent.change(rootInput(), { target: { value: 'f:/AI/aoi_bench'…
    230|     await act(async () => {});
    231|     expect(screen.getByText('Читаю правила проекта…')).toBeTruthy();
       |                   ^
    232|     expect(verdict()).toBeNull();
    233|     for (const [, root, , inputs] of applyMock.mock.calls) {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 38 passed (41)
   Start at  12:13:03
   Duration  3.61s (transform 358ms, setup 0ms, collect 631ms, tests 1.97s, environment 698ms, prepare 87ms)
```

### RUN-8994 — MUT-038 restored
- Время: 2026-11-26T11:13:07.616Z · длительность 4.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8994.log` (sha256 9b861965f25a59d7)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 1964ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  317ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:13:08
   Duration  3.65s (transform 359ms, setup 0ms, collect 626ms, tests 1.96s, environment 718ms, prepare 111ms)
```

### MUT-038 — итог: 8.12 AuditPanel: текст ожидания правил
- HEAD: `10bc5ff`
- blob: `4d15dbe513886f2016cf0c51f38ec9a55027f33d`
- Файл: `src/components/audit/AuditPanel.tsx` (sha256: 0f05c0511f30fc268e90193ef2ae0ccaf9217795511c2392c9a3ba282605535d · sha256 до/после: 0f05c0511f30 / 0f05c0511f30)
- Мутация: `Читаю правила проекта…` → `Загрузка…`
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Прогоны: baseline RUN-8992 (exit 0) · mutant RUN-8993 (exit 1) · restored RUN-8994 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 41 failed)**

### MUT-039 — 8.12 SessionPane: workspace_uri не передаётся (начат)
### RUN-8995 — MUT-039 baseline
- Время: 2026-11-26T11:13:12.396Z · длительность 4.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8995.log` (sha256 8aa7233d99647070)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 1975ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  329ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:13:13
   Duration  3.62s (transform 368ms, setup 0ms, collect 651ms, tests 1.98s, environment 696ms, prepare 92ms)
```

### RUN-8996 — MUT-039 mutant
- Время: 2026-11-26T11:13:16.984Z · длительность 26.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8996.log` (sha256 3af0166682632aa6)

```text
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 1113c47e-fc8f-43b0-aece-699d1fd533b7: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1136ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 16d2fec1-6d80-431b-a3fe-9fe1849b1389: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1026ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 2e63b300-bb2e-4b7d-9013-fec018b2eebf: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1019ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 8a46eebf-2c82-40fc-966b-e5e35efd6f76: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1018ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 91d11989-e585-4ced-bfc6-576f90c6c43d: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1023ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 99115745-f794-48b4-9b29-899dd25cfab2: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1027ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 a782b9e9-c60c-4b5a-91c0-2ad97c04d255: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1017ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 a8eb3a39-8fe1-44bb-83d6-aeaca9c55541: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1013ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 aa276cad-b809-471b-ae06-ff9451c2de96: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1019ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 ba65fa89-59fc-4241-99d3-268fbebefd6f: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1018ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 1113c47e-fc8f-43b0-aece-699d1fd533b7: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1012ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 2e63b300-bb2e-4b7d-9013-fec018b2eebf: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1028ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 8a46eebf-2c82-40fc-966b-e5e35efd6f76: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1024ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 91d11989-e585-4ced-bfc6-576f90c6c43d: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1018ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 99115745-f794-48b4-9b29-899dd25cfab2: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1022ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 a782b9e9-c60c-4b5a-91c0-2ad97c04d255: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1022ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 a8eb3a39-8fe1-44bb-83d6-aeaca9c55541: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1022ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 aa276cad-b809-471b-ae06-ff9451c2de96: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1044ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 ba65fa89-59fc-4241-99d3-268fbebefd6f: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1023ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W3 корень не угадан по командам — берётся папка проекта из базы; настройки закрыты 1017ms
   × 8.12 настройки аудита живут у сессии > W11 другая сессия — настройки сначала, правила читаются для её корня 1059ms
   × 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W16 тип ветки и родитель берутся из сведений сессии; снятый «Процесс» — process: false 1014ms
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
 Test Files  1 failed (1)
      Tests  22 failed | 19 passed (41)
--- tail ---
          <p
            role="status"
          >
            Не удалось определить корень проекта — укажите его в поле выше.
          </p>
        </div>
      </section>
    </div>
  </body>
</html>
 ❯ src/components/audit/auditWindow812.test.tsx:73:63
     71| const rootInput = () => screen.getByLabelText('Корень проекта') as HTM…
     72| const processBox = () => screen.getByLabelText('Процесс по правилам пр…
     73| const waitVerdict = () => waitFor(() => expect(verdict()).not.toBeNull…
       |                                                               ^
     74| const openAudit = async (details: SessionDetails) => {
     75|   seed(details);
 ❯ runWithExpensiveErrorDiagnosticsDisabled node_modules/@testing-library/dom/dist/config.js:47:12
 ❯ checkCallback node_modules/@testing-library/dom/dist/wait-for.js:124:77
 ❯ Timeout.checkRealTimersCallback node_modules/@testing-library/dom/dist/wait-for.js:118:16
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/22]⎯
 Test Files  1 failed (1)
      Tests  22 failed | 19 passed (41)
   Start at  12:13:17
   Duration  25.60s (transform 354ms, setup 0ms, collect 627ms, tests 23.95s, environment 695ms, prepare 93ms)
```

### RUN-8997 — MUT-039 restored
- Время: 2026-11-26T11:13:43.549Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8997.log` (sha256 e9fd686d494dfc72)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2055ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  325ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:13:44
   Duration  3.72s (transform 353ms, setup 0ms, collect 627ms, tests 2.05s, environment 739ms, prepare 87ms)
```

### MUT-039 — итог: 8.12 SessionPane: workspace_uri не передаётся
- HEAD: `10bc5ff`
- blob: `f8c2bd05b8179dd3ff40229eb7759094c2267a70`
- Файл: `src/components/session/SessionPane.tsx` (sha256: 8e8d6b9d462fb334ed0339a9b51fbd68cdfdb2341c619284315de718aa6eb995 · sha256 до/после: 8e8d6b9d462f / 8e8d6b9d462f)
- Мутация: `workspaceUri: details.workspace_uri ?? null,` → `workspaceUri: null,`
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Прогоны: baseline RUN-8995 (exit 0) · mutant RUN-8996 (exit 1) · restored RUN-8997 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 22 из 41 failed)**

### MUT-040 — 8.12 SessionPane: audit не передаётся (начат)
### RUN-8998 — MUT-040 baseline
- Время: 2026-11-26T11:13:48.423Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8998.log` (sha256 1edb4519602306aa)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2003ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  328ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:13:49
   Duration  3.65s (transform 354ms, setup 0ms, collect 634ms, tests 2.00s, environment 694ms, prepare 102ms)
```

### RUN-8999 — MUT-040 mutant
- Время: 2026-11-26T11:13:53.073Z · длительность 26.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-8999.log` (sha256 1efc14bd6d19dbfb)

```text
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 1113c47e-fc8f-43b0-aece-699d1fd533b7: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1140ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 16d2fec1-6d80-431b-a3fe-9fe1849b1389: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1030ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 2e63b300-bb2e-4b7d-9013-fec018b2eebf: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1027ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 75424907-12ef-4f9d-b183-6f53a070d806: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 76ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 8a46eebf-2c82-40fc-966b-e5e35efd6f76: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1026ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 91d11989-e585-4ced-bfc6-576f90c6c43d: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1017ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 99115745-f794-48b4-9b29-899dd25cfab2: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1021ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 a782b9e9-c60c-4b5a-91c0-2ad97c04d255: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1016ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 a8eb3a39-8fe1-44bb-83d6-aeaca9c55541: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1019ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 aa276cad-b809-471b-ae06-ff9451c2de96: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1015ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 ba65fa89-59fc-4241-99d3-268fbebefd6f: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 1023ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 1113c47e-fc8f-43b0-aece-699d1fd533b7: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1024ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 2e63b300-bb2e-4b7d-9013-fec018b2eebf: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1032ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 7363ff4a-5f34-40b5-85c8-0b899c254816: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 81ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 75424907-12ef-4f9d-b183-6f53a070d806: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 125ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 8a46eebf-2c82-40fc-966b-e5e35efd6f76: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1026ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 91d11989-e585-4ced-bfc6-576f90c6c43d: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1021ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 99115745-f794-48b4-9b29-899dd25cfab2: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1013ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 a782b9e9-c60c-4b5a-91c0-2ad97c04d255: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1017ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 a8eb3a39-8fe1-44bb-83d6-aeaca9c55541: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1019ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 aa276cad-b809-471b-ae06-ff9451c2de96: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1018ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 ba65fa89-59fc-4241-99d3-268fbebefd6f: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 1019ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W3 корень не угадан по командам — берётся папка проекта из базы; настройки закрыты 1022ms
   × 8.12 чтение файлов правил > W5 пока правила читаются — «Читаю правила проекта…», ни вердикта, ни кнопок; потом вердикт 51ms
   × 8.12 чтение файлов правил > W6 ошибка чтения — сообщение с текстом ошибки, вердикт без файлов правил (75424907 — «Нарушения» 1/3) 185ms
   × 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules» 204ms
   × 8.12 чтение файлов правил > W8 смена корня — правила читаются для нового корня (без пробелов); поздний ответ старого корня не применяется 78ms
   × 8.12 чтение файлов правил > W8c файлы правил старого корня не попадают в проверку нового, даже на один показ 108ms
   × 8.12 настройки аудита живут у сессии > W10 снятая галочка и вердикт сохраняются при переходе на «Ленту» и обратно; правила не перечитываются 34ms
   × 8.12 настройки аудита живут у сессии > W11 другая сессия — настройки сначала, правила читаются для её корня 1071ms
   × 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W16 тип ветки и родитель берутся из сведений сессии; снятый «Процесс» — process: false 1016ms
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected 'Вердикт: Нарушения' to be 'Вердикт: Предупреждения' // Object.is equality
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected null not to be null
AssertionError: expected '6F7E5A8C702E58D8EE9E8460178F6DACFC107…' to be 'CB2DF2C64B3F2675C4D592859A76AFA51AEA4…' // Object.is equality
AssertionError: expected '52004BBE2F30DE5F84091B8D9A683FD5D3EEE…' to be '31E27C49383749CB01C17687DF29280C00F8E…' // Object.is equality
AssertionError: expected [ [ 'f:/AI/Antigravity' ] ] to deeply equal [ [ 'f:/AI/Antigravity' ], …(1) ]
AssertionError: expected 'Вердикт: Нарушения' to be 'Вердикт: Предупреждения' // Object.is equality
 Test Files  1 failed (1)
      Tests  31 failed | 10 passed (41)
--- tail ---
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/components/audit/auditWindow812.test.tsx:231:19
    229|     fireEvent.change(rootInput(), { target: { value: 'f:/AI/aoi_bench'…
    230|     await act(async () => {});
    231|     expect(screen.getByText('Читаю правила проекта…')).toBeTruthy();
       |                   ^
    232|     expect(verdict()).toBeNull();
    233|     for (const [, root, , inputs] of applyMock.mock.calls) {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[18/31]⎯
 FAIL  src/components/audit/auditWindow812.test.tsx > 8.12 настройки аудита живут у сессии > W10 снятая галочка и вердикт сохраняются при переходе на «Ленту» и обратно; правила не перечитываются
AssertionError: expected 'Вердикт: Нарушения' to be 'Вердикт: Предупреждения' // Object.is equality
Expected: "Вердикт: Предупреждения"
Received: "Вердикт: Нарушения"
 ❯ src/components/audit/auditWindow812.test.tsx:255:36
    253|   it('W10 снятая галочка и вердикт сохраняются при переходе на «Ленту»…
    254|     await openAudit(DEMO.sessions[id('75424907')]);
    255|     expect(verdict()!.textContent).toBe('Вердикт: Предупреждения');
       |                                    ^
    256|     fireEvent.click(screen.getByText('Настройки проверки'));
    257|     fireEvent.click(processBox());
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[19/31]⎯
 Test Files  1 failed (1)
      Tests  31 failed | 10 passed (41)
   Start at  12:13:53
   Duration  25.72s (transform 353ms, setup 0ms, collect 623ms, tests 24.06s, environment 738ms, prepare 86ms)
```

### RUN-9000 — MUT-040 restored
- Время: 2026-11-26T11:14:19.754Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9000.log` (sha256 1f063b81146a93d2)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 1989ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  327ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:14:20
   Duration  3.69s (transform 410ms, setup 0ms, collect 696ms, tests 1.99s, environment 693ms, prepare 92ms)
```

### MUT-040 — итог: 8.12 SessionPane: audit не передаётся
- HEAD: `10bc5ff`
- blob: `f8c2bd05b8179dd3ff40229eb7759094c2267a70`
- Файл: `src/components/session/SessionPane.tsx` (sha256: 8e8d6b9d462fb334ed0339a9b51fbd68cdfdb2341c619284315de718aa6eb995 · sha256 до/после: 8e8d6b9d462f / 8e8d6b9d462f)
- Мутация: `<AuditPanel steps={details.steps} sessionId={details.cascade_id} audit={audit} />` → `<AuditPanel steps={details.steps} sessionId={details.cascade_id} />`
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Прогоны: baseline RUN-8998 (exit 0) · mutant RUN-8999 (exit 1) · restored RUN-9000 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 31 из 41 failed)**

### MUT-041 — 8.12 SessionPane: родитель не передаётся (начат)
### RUN-9001 — MUT-041 baseline
- Время: 2026-11-26T11:14:24.568Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9001.log` (sha256 df0f984fedc4b58f)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 1983ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  329ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:14:25
   Duration  3.66s (transform 353ms, setup 0ms, collect 623ms, tests 1.98s, environment 720ms, prepare 86ms)
```

### RUN-9002 — MUT-041 mutant
- Время: 2026-11-26T11:14:29.239Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9002.log` (sha256 48dd50f8a48cedcc)

```text
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 1113c47e-fc8f-43b0-aece-699d1fd533b7: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 155ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 2e63b300-bb2e-4b7d-9013-fec018b2eebf: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 43ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 8a46eebf-2c82-40fc-966b-e5e35efd6f76: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 35ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 91d11989-e585-4ced-bfc6-576f90c6c43d: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 31ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 a782b9e9-c60c-4b5a-91c0-2ad97c04d255: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 27ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 a8eb3a39-8fe1-44bb-83d6-aeaca9c55541: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 33ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 aa276cad-b809-471b-ae06-ff9451c2de96: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 31ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W1 ba65fa89-59fc-4241-99d3-268fbebefd6f: вердикт и счёт как у aoi_audit; корень; правила прочитаны один раз для этого корня 32ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 1113c47e-fc8f-43b0-aece-699d1fd533b7: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 47ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 2e63b300-bb2e-4b7d-9013-fec018b2eebf: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 39ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 8a46eebf-2c82-40fc-966b-e5e35efd6f76: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 30ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 91d11989-e585-4ced-bfc6-576f90c6c43d: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 32ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 a782b9e9-c60c-4b5a-91c0-2ad97c04d255: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 29ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 a8eb3a39-8fe1-44bb-83d6-aeaca9c55541: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 33ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 aa276cad-b809-471b-ae06-ff9451c2de96: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 32ms
   × 8.12 вердикт окна = aoi_audit (умолчания MCP) на демо-сессиях > W2 ba65fa89-59fc-4241-99d3-268fbebefd6f: «Скопировать JSON» — тот же JSON, что у aoi_audit (SHA-256) 34ms
   × 8.12 настройки аудита живут у сессии > W11 другая сессия — настройки сначала, правила читаются для её корня 67ms
   × 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W16 тип ветки и родитель берутся из сведений сессии; снятый «Процесс» — process: false 16ms
AssertionError: expected 'Ошибок: 1 · Предупреждений: 0' to be 'Ошибок: 1 · Предупреждений: 1' // Object.is equality
AssertionError: expected 'Ошибок: 1 · Предупреждений: 1' to be 'Ошибок: 1 · Предупреждений: 2' // Object.is equality
AssertionError: expected 'Ошибок: 2 · Предупреждений: 1' to be 'Ошибок: 2 · Предупреждений: 2' // Object.is equality
AssertionError: expected 'Вердикт: Чисто' to be 'Вердикт: Предупреждения' // Object.is equality
AssertionError: expected 'Ошибок: 2 · Предупреждений: 0' to be 'Ошибок: 2 · Предупреждений: 1' // Object.is equality
AssertionError: expected '1E0774B035C82D709F893666FFC8816A393BD…' to be '8ACFC4710AA7E15AA993B529395ADCBFC4ADF…' // Object.is equality
AssertionError: expected '3E282FE3C72C5307A43A0EB37E544CDD5DCB2…' to be '34838C2D4D8E6971C970E5D09EEBA044FD3BF…' // Object.is equality
AssertionError: expected 'DB42AF8FE8121074A6D3F59F6DFB12F17685D…' to be 'C9002097BB412D8ECF04CCA8506953D51ACE8…' // Object.is equality
AssertionError: expected '4B93B6CA5DC80701A08D17D7E5284D778BAE7…' to be '80D242E6951F69C9383E568FB935017E71AD4…' // Object.is equality
AssertionError: expected '8E52E424AB56426D01DE23FCE5723276D6D09…' to be '1F8242C29BDB0D8219A371695EFEF721497E0…' // Object.is equality
AssertionError: expected 'E9380290E683F2D7FE17EADBEDF9085C74FB2…' to be 'D4327A094BD77534D43114D78E6EFEB7EF3E5…' // Object.is equality
AssertionError: expected 'E5C442CF3C1A4D88AF246EE31702FDBC4D99F…' to be '54D39D0616349CFC371D4E989D1ED23977EC9…' // Object.is equality
AssertionError: expected '27B363EEE9358B528B6279C3F1CD3889F9404…' to be '106171DDD921974C0E20C37371D79F5250D59…' // Object.is equality
AssertionError: expected 'Вердикт: Чисто' to be 'Вердикт: Предупреждения' // Object.is equality
AssertionError: expected null to be '99115745-f794-48b4-9b29-899dd25cfab2' // Object.is equality
 Test Files  1 failed (1)
      Tests  18 failed | 23 passed (41)
--- tail ---
    276|     expect(processBox().checked).toBe(true);
    277|     expect(rulesMock.mock.calls).toEqual([['f:/AI/Antigravity'], ['f:/…
    278|     expect(verdict()!.textContent).toBe(`Вердикт: ${LABEL[CLI.sessions…
       |                                    ^
    279|   });
    280| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/18]⎯
 FAIL  src/components/audit/auditWindow812.test.tsx > 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W16 тип ветки и родитель берутся из сведений сессии; снятый «Процесс» — process: false
AssertionError: expected null to be '99115745-f794-48b4-9b29-899dd25cfab2' // Object.is equality
- Expected: 
"99115745-f794-48b4-9b29-899dd25cfab2"
+ Received: 
null
 ❯ src/components/audit/auditWindow812.test.tsx:334:36
    332|     expect(inputs.trajectoryType).toBe(22);
    333|     expect(inputs.sessionRules).toBeNull();
    334|     expect(inputs.parentCascadeId).toBe(d.parent_cascade_id);
       |                                    ^
    335|     expect(options.process).toBe(true);
    336|     fireEvent.click(screen.getByText('Настройки проверки'));
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[15/18]⎯
 Test Files  1 failed (1)
      Tests  18 failed | 23 passed (41)
   Start at  12:14:29
   Duration  3.71s (transform 347ms, setup 0ms, collect 622ms, tests 2.04s, environment 719ms, prepare 87ms)
```

### RUN-9003 — MUT-041 restored
- Время: 2026-11-26T11:14:33.910Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9003.log` (sha256 1a28cdd1317426f0)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2065ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  327ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:14:34
   Duration  3.68s (transform 348ms, setup 0ms, collect 621ms, tests 2.06s, environment 695ms, prepare 85ms)
```

### MUT-041 — итог: 8.12 SessionPane: родитель не передаётся
- HEAD: `10bc5ff`
- blob: `f8c2bd05b8179dd3ff40229eb7759094c2267a70`
- Файл: `src/components/session/SessionPane.tsx` (sha256: 8e8d6b9d462fb334ed0339a9b51fbd68cdfdb2341c619284315de718aa6eb995 · sha256 до/после: 8e8d6b9d462f / 8e8d6b9d462f)
- Мутация: `parentCascadeId: details.parent_cascade_id,` → `parentCascadeId: null,`
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Прогоны: baseline RUN-9001 (exit 0) · mutant RUN-9002 (exit 1) · restored RUN-9003 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 18 из 41 failed)**

### MUT-042 — 8.12 SessionPane: тип траектории не передаётся (начат)
### RUN-9004 — MUT-042 baseline
- Время: 2026-11-26T11:14:38.690Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9004.log` (sha256 a41363d55605d02f)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2047ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  330ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:14:39
   Duration  3.69s (transform 350ms, setup 0ms, collect 624ms, tests 2.05s, environment 717ms, prepare 89ms)
```

### RUN-9005 — MUT-042 mutant
- Время: 2026-11-26T11:14:43.358Z · длительность 4.5s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9005.log` (sha256 a3df7f64398881ae)

```text
   × 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W15 applySessionInputs: корень, автоправила и процесс включены, правила и тип сессии из базы, файлы правил из ответа 24ms
   × 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W16 тип ветки и родитель берутся из сведений сессии; снятый «Процесс» — process: false 28ms
AssertionError: expected null to be 4 // Object.is equality
AssertionError: expected null to be 22 // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 39 passed (41)
--- tail ---
    318|     expect(options).toEqual({ autoRules: true, process: true });
    319|     expect(inputs.sessionRules).toEqual(d.session_rules);
    320|     expect(inputs.trajectoryType).toBe(4);
       |                                   ^
    321|     expect(inputs.parentCascadeId).toBeNull();
    322|     const files = DEMO.project_rules['f:/AI/Antigravity'];
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/audit/auditWindow812.test.tsx > 8.12 окно собирает входы проверки той же функцией, что aoi_audit > W16 тип ветки и родитель берутся из сведений сессии; снятый «Процесс» — process: false
AssertionError: expected null to be 22 // Object.is equality
- Expected: 
22
+ Received: 
null
 ❯ src/components/audit/auditWindow812.test.tsx:332:35
    330|     await openAudit({ ...d, trajectory: { ...d.trajectory, trajectory_…
    331|     let [, , options, inputs] = lastApply();
    332|     expect(inputs.trajectoryType).toBe(22);
       |                                   ^
    333|     expect(inputs.sessionRules).toBeNull();
    334|     expect(inputs.parentCascadeId).toBe(d.parent_cascade_id);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 39 passed (41)
   Start at  12:14:44
   Duration  3.67s (transform 354ms, setup 0ms, collect 647ms, tests 2.01s, environment 688ms, prepare 97ms)
```

### RUN-9006 — MUT-042 restored
- Время: 2026-11-26T11:14:47.973Z · длительность 4.6s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9006.log` (sha256 de8a678a474d16ea)

```text
 Test Files  1 passed (1)
      Tests  41 passed (41)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2009ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  328ms
 Test Files  1 passed (1)
      Tests  41 passed (41)
   Start at  12:14:48
   Duration  3.70s (transform 351ms, setup 0ms, collect 624ms, tests 2.01s, environment 749ms, prepare 94ms)
```

### MUT-042 — итог: 8.12 SessionPane: тип траектории не передаётся
- HEAD: `10bc5ff`
- blob: `f8c2bd05b8179dd3ff40229eb7759094c2267a70`
- Файл: `src/components/session/SessionPane.tsx` (sha256: 8e8d6b9d462fb334ed0339a9b51fbd68cdfdb2341c619284315de718aa6eb995 · sha256 до/после: 8e8d6b9d462f / 8e8d6b9d462f)
- Мутация: `trajectoryType: details.trajectory.trajectory_type,` → `trajectoryType: null,`
- Команда: `npm test -- --run src/components/audit/auditWindow812.test.tsx`
- Прогоны: baseline RUN-9004 (exit 0) · mutant RUN-9005 (exit 1) · restored RUN-9006 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 41 failed)**

### RUN-9007 — step 8.12 demo measure Chrome Playwright
- Время: 2026-11-26T11:15:08.131Z · длительность 8.8s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node C:/Users/Admin/.gemini/antigravity/brain/a4a2d05f-eeda-4731-84a5-82dec12b3926/scratch/measure_demo_812.mjs`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9007.log` (sha256 5622cbd8abb60da2)

```text
      "countsText": "Ошибок: 0 · Предупреждений: 1",
      "rootValue": "f:/AI/aoi_bench",
      "alertText": null
    },
    {
      "session": "ba65fa89",
      "verdictText": "Вердикт: Нарушения",
      "dataVerdict": "violations",
      "countsText": "Ошибок: 2 · Предупреждений: 2",
      "rootValue": "f:/AI/aoi_bench",
      "alertText": null
    }
  ],
  "persistence75424907": {
    "beforeUncheck": true,
    "afterUncheck": false,
    "hasProcessSecAfterUncheck": false,
    "afterReturn": false,
    "hasProcessSecAfterReturn": false
  },
  "pageErrors": [],
  "consoleErrors": [
    "Failed to load resource: the server responded with a status of 404 (Not Found)"
  ]
}
```

### RUN-9008 — capture UNIT_RESULTS.md
- Время: 2026-11-26T11:15:31.518Z · длительность 121.7s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9008.log` (sha256 af0e26b0f0b3b0af)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  342ms
 Test Files  277 passed (277)
      Tests  4573 passed (4573)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  10133ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1512ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  12325ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  8710ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6014ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3265ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3283ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1166ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  938ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3639ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3624ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3824ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  603ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  690ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  700ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  686ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  721ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  694ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  553ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  596ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  316ms
 Test Files  277 passed (277)
      Tests  4573 passed (4573)
   Start at  12:15:32
   Duration  120.79s (transform 10.60s, setup 0ms, collect 46.58s, tests 393.14s, environment 95.77s, prepare 39.74s)
```

### RUN-9009 — capture RUST_RESULTS.md
- Время: 2026-11-26T11:17:33.290Z · длительность 28.3s
- HEAD: `10bc5ff` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9009.log` (sha256 d064a92063fad1f4)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.60s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.21s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.27s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.56s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.42s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c2_unknown_actions_are_errors ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w4_command_registered_once ... ok
test w5_command_uses_parser_and_window ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.42s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-9010 — step 8.12 verify_task
- Время: 2026-11-26T11:19:12.040Z · длительность 1.0s
- HEAD: `c81afeb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 5106207`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9010.log` (sha256 5f88737bd54a15a7)

```text
✔ Роли (check_roles): ROLES OK, 4 коммитов
✔ Красный гейт [UNIT]: RUN-8873 на f4877f3: exit 1, 4512 passed, 61 failed
✔ Красный гейт [RUST]: RUN-8874 на f4877f3: exit 101, 424 passed, 11 failed
✔ Зелёный гейт [UNIT]: RUN-8880 на 10bc5ff: 4573 passed, 0 failed
✔ Зелёный гейт [RUST]: RUN-8879 на 10bc5ff: 435 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-8875 на 10bc5ff: exit 0
✔ Обязательная команда «npm run build»: RUN-8876 на 10bc5ff: exit 0
✔ Обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check»: RUN-8877 на 10bc5ff: exit 0
✔ Обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings»: RUN-8878 на 10bc5ff: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-9008 на 10bc5ff: 4573 passed, 0 failed
✔ Capture [RUST_RESULTS.md]: RUN-9009 на 10bc5ff: 435 passed, 0 failed
✔ Мутации [src-tauri/src/interfaces/ipc_commands.rs]: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005, MUT-006 (6/4 разных KILLED на текущей версии, на 10bc5ff: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005, MUT-006)
✔ Мутации [src-tauri/src/lib.rs]: MUT-007, MUT-008, MUT-009, MUT-010 (4/4 разных KILLED на текущей версии, на 10bc5ff: MUT-007, MUT-008, MUT-009, MUT-010)
✔ Мутации [src/analysis/auditCli.ts]: MUT-011, MUT-012, MUT-013, MUT-014, MUT-015 (5/4 разных KILLED на текущей версии, на 10bc5ff: MUT-011, MUT-012, MUT-013, MUT-014, MUT-015)
✔ Мутации [src/analysis/autoRules.ts]: MUT-016, MUT-017, MUT-018, MUT-019 (4/4 разных KILLED на текущей версии, на 10bc5ff: MUT-016, MUT-017, MUT-018, MUT-019)
✔ Мутации [src/components/audit/AuditPanel.tsx]: MUT-035, MUT-036, MUT-037, MUT-038 (4/4 разных KILLED на текущей версии, на 10bc5ff: MUT-035, MUT-036, MUT-037, MUT-038)
✔ Мутации [src/components/audit/useAuditState.ts]: MUT-028, MUT-029, MUT-030, MUT-031, MUT-032, MUT-033, MUT-034 (7/4 разных KILLED на текущей версии, на 10bc5ff: MUT-028, MUT-029, MUT-030, MUT-031, MUT-032, MUT-033, MUT-034)
✔ Мутации [src/components/session/SessionPane.tsx]: MUT-039, MUT-040, MUT-041, MUT-042 (4/4 разных KILLED на текущей версии, на 10bc5ff: MUT-039, MUT-040, MUT-041, MUT-042)
✔ Мутации [src/demo/demoBackend.ts]: MUT-024, MUT-025, MUT-026, MUT-027 (4/4 разных KILLED на текущей версии, на 10bc5ff: MUT-024, MUT-025, MUT-026, MUT-027)
✔ Мутации [src/services/ipcClient.ts]: MUT-020, MUT-021, MUT-022, MUT-023 (4/4 разных KILLED на текущей версии, на 10bc5ff: MUT-020, MUT-021, MUT-022, MUT-023)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 137
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
TASK DONE
```

