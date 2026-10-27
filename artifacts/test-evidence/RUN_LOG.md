# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-10-27T06:06:23.680Z, HEAD `0151518`

### RUN-1048 — cargo test full
- Время: 2026-10-27T06:07:32.199Z · длительность 22.7s
- HEAD: `0151518` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1048.log` (sha256 8d76967e981a2ddb)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.51s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.61s
test result: ok. 20 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 20 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
     Running tests\step_decoder_test.rs (src-tauri\target\debug\deps\step_decoder_test-de663f95552b024d.exe)
running 14 tests
test step_decoder_error_display_exact ... ok
test step_decoder_keeps_unknown_tools_and_ignores_other_step_types ... ok
test step_decoder_duplicate_ids_are_errors ... ok
test step_decoder_orphan_result_is_an_error ... ok
test step_decoder_detects_mismatch_between_call_and_result ... ok
test step_decoder_pairs_by_call_id_not_by_position ... ok
test step_decoder_reports_missing_and_empty_required_fields ... ok
test step_decoder_unpaired_call_has_no_result ... ok
test step_decoder_wraps_wire_errors_with_context ... ok
test step_decoder_validates_arguments_json ... ok
test step_decoder_multi_call_steps_pair_results_by_call_id ... ok
test step_decoder_root_file_calls_have_exact_paths_and_ranges ... ok
test step_decoder_real_session_without_some_result_steps_reports_none ... ok
test step_decoder_matches_golden_for_every_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-1049 — cargo clippy
- Время: 2026-10-27T06:08:11.656Z · длительность 3.0s
- HEAD: `0151518` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1049.log` (sha256 97202f18d33a82e2)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 2.80s
```

### RUN-1050 — cargo fmt
- Время: 2026-10-27T06:08:19.102Z · длительность 0.3s
- HEAD: `0151518` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1050.log` (sha256 9d7a7e8f38957385)

```text
Diff in \\?\F:\AI\Antigravity\src-tauri\src\interfaces\session_ipc.rs:230:
     }
     if !p.is_file() {
-        return Err(IpcError::new(
-            "not_a_file",
-            format!("not a file: {path}"),
-        ));
+        return Err(IpcError::new("not_a_file", format!("not a file: {path}")));
     }
     let raw = read_session_db(p).map_err(|e| IpcError::new("db", e.to_string()))?;
Diff in \\?\F:\AI\Antigravity\src-tauri\src\interfaces\session_ipc.rs:284:
         .await
         .map_err(|e| IpcError::new("internal", e.to_string()))?
 }
-
```

### RUN-1051 — cargo fmt
- Время: 2026-10-27T06:08:34.774Z · длительность 0.3s
- HEAD: `0151518` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1051.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-1052 — typecheck
- Время: 2026-10-27T06:08:39.662Z · длительность 2.3s
- HEAD: `0151518` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1052.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-1053 — vitest full suite
- Время: 2026-10-27T06:08:45.551Z · длительность 3.7s
- HEAD: `0151518` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1053.log` (sha256 bca79980856e5403)

```text
 Test Files  11 passed (11)
      Tests  172 passed (172)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 20ms
 ✓ tests/sessions_contract.test.ts (8 tests) 8ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/dev_config.test.ts (7 tests) 6ms
 ✓ src/App.test.tsx (10 tests) 381ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 392ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 546ms
 Test Files  11 passed (11)
      Tests  172 passed (172)
   Start at  07:08:46
   Duration  2.66s (transform 618ms, setup 0ms, collect 2.02s, tests 1.39s, environment 4.35s, prepare 1.79s)
```

### RUN-1054 — npm run build
- Время: 2026-10-27T06:08:53.042Z · длительность 3.1s
- HEAD: `0151518` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1054.log` (sha256 a5bcd19c6704aab6)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 31 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                  0.34 kB │ gzip:  0.25 kB
dist/assets/index-DeMoYlQf.js  225.53 kB │ gzip: 70.34 kB
✓ built in 809ms
```

### RUN-1055 — cargo test full
- Время: 2026-10-27T06:09:53.660Z · длительность 18.1s
- HEAD: `0151518` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1055.log` (sha256 e042ea88b76312c5)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.51s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
test result: ok. 20 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 20 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
     Running tests\step_decoder_test.rs (src-tauri\target\debug\deps\step_decoder_test-de663f95552b024d.exe)
running 14 tests
test step_decoder_error_display_exact ... ok
test step_decoder_keeps_unknown_tools_and_ignores_other_step_types ... ok
test step_decoder_duplicate_ids_are_errors ... ok
test step_decoder_detects_mismatch_between_call_and_result ... ok
test step_decoder_orphan_result_is_an_error ... ok
test step_decoder_pairs_by_call_id_not_by_position ... ok
test step_decoder_reports_missing_and_empty_required_fields ... ok
test step_decoder_unpaired_call_has_no_result ... ok
test step_decoder_wraps_wire_errors_with_context ... ok
test step_decoder_validates_arguments_json ... ok
test step_decoder_root_file_calls_have_exact_paths_and_ranges ... ok
test step_decoder_multi_call_steps_pair_results_by_call_id ... ok
test step_decoder_real_session_without_some_result_steps_reports_none ... ok
test step_decoder_matches_golden_for_every_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-001 — trim check on database path (начат)
### RUN-1056 — MUT-001 baseline
- Время: 2026-10-27T06:11:17.419Z · длительность 6.5s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1056.log` (sha256 21fa1c461360887c)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.35s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-1057 — MUT-001 mutant
- Время: 2026-10-27T06:11:24.040Z · длительность 6.6s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1057.log` (sha256 e039c45237608dfd)

```text
test o7_empty_or_blank_path_is_invalid_path ... FAILED
thread 'o7_empty_or_blank_path_is_invalid_path' (9568) panicked at tests\open_db_test.rs:234:9:
test result: FAILED. 13 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test open_db_test`
--- tail ---
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... FAILED
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
failures:
---- o7_empty_or_blank_path_is_invalid_path stdout ----
thread 'o7_empty_or_blank_path_is_invalid_path' (9568) panicked at tests\open_db_test.rs:234:9:
assertion `left == right` failed: " "
  left: Some("file_not_found")
 right: Some("invalid_path")
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    o7_empty_or_blank_path_is_invalid_path
test result: FAILED. 13 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test open_db_test`
```

### RUN-1058 — MUT-001 restored
- Время: 2026-10-27T06:11:30.735Z · длительность 7.3s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1058.log` (sha256 6f77baa779bbd4af)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.11s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-001 — итог: trim check on database path
- HEAD: `d16ce05`
- blob: `5820e66049b3bb7ae08f427afbda8e27a589b73a`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 731774668491f29cf3726102f71b5610c9c7ee64ad6bd5112c06893b45e95c60 · sha256 до/после: 731774668491 / 731774668491)
- Мутация: `if path.trim().is_empty() {` → `if path.is_empty() {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Прогоны: baseline RUN-1056 (exit 0) · mutant RUN-1057 (exit 101) · restored RUN-1058 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 14 failed)**

### MUT-002 — error code for empty path (начат)
### RUN-1059 — MUT-002 baseline
- Время: 2026-10-27T06:11:48.742Z · длительность 6.5s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1059.log` (sha256 3f3681e81fad16b4)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.29s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o10_non_sqlite_file_is_db_error ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
```

### RUN-1060 — MUT-002 mutant
- Время: 2026-10-27T06:11:55.345Z · длительность 6.7s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1060.log` (sha256 dd4c58cd87317aac)

```text
test o7_empty_or_blank_path_is_invalid_path ... FAILED
thread 'o7_empty_or_blank_path_is_invalid_path' (21924) panicked at tests\open_db_test.rs:234:9:
test result: FAILED. 13 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
error: test failed, to rerun pass `--test open_db_test`
--- tail ---
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o7_empty_or_blank_path_is_invalid_path ... FAILED
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
failures:
---- o7_empty_or_blank_path_is_invalid_path stdout ----
thread 'o7_empty_or_blank_path_is_invalid_path' (21924) panicked at tests\open_db_test.rs:234:9:
assertion `left == right` failed: ""
  left: Some("invalid_path_mut")
 right: Some("invalid_path")
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    o7_empty_or_blank_path_is_invalid_path
test result: FAILED. 13 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
error: test failed, to rerun pass `--test open_db_test`
```

### RUN-1061 — MUT-002 restored
- Время: 2026-10-27T06:12:02.134Z · длительность 6.6s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1061.log` (sha256 970651b158a994d9)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.40s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o10_non_sqlite_file_is_db_error ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-002 — итог: error code for empty path
- HEAD: `d16ce05`
- blob: `5820e66049b3bb7ae08f427afbda8e27a589b73a`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 731774668491f29cf3726102f71b5610c9c7ee64ad6bd5112c06893b45e95c60 · sha256 до/после: 731774668491 / 731774668491)
- Мутация: `invalid_path` → `invalid_path_mut`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Прогоны: baseline RUN-1059 (exit 0) · mutant RUN-1060 (exit 101) · restored RUN-1061 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 14 failed)**

### MUT-003 — error message for empty path (начат)
### RUN-1062 — MUT-003 baseline
- Время: 2026-10-27T06:12:13.374Z · длительность 6.3s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1062.log` (sha256 35eeec16adbc79f1)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.18s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-1063 — MUT-003 mutant
- Время: 2026-10-27T06:12:19.811Z · длительность 6.6s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1063.log` (sha256 f1f11676dc13a794)

```text
test o7_empty_or_blank_path_is_invalid_path ... FAILED
thread 'o7_empty_or_blank_path_is_invalid_path' (19308) panicked at tests\open_db_test.rs:235:9:
test result: FAILED. 13 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test open_db_test`
--- tail ---
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... FAILED
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
failures:
---- o7_empty_or_blank_path_is_invalid_path stdout ----
thread 'o7_empty_or_blank_path_is_invalid_path' (19308) panicked at tests\open_db_test.rs:235:9:
assertion `left == right` failed: ""
  left: "database path empty mut"
 right: "database path must not be empty"
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    o7_empty_or_blank_path_is_invalid_path
test result: FAILED. 13 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test open_db_test`
```

### RUN-1064 — MUT-003 restored
- Время: 2026-10-27T06:12:26.544Z · длительность 6.4s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1064.log` (sha256 2fa294515d77198b)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.28s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-003 — итог: error message for empty path
- HEAD: `d16ce05`
- blob: `5820e66049b3bb7ae08f427afbda8e27a589b73a`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 731774668491f29cf3726102f71b5610c9c7ee64ad6bd5112c06893b45e95c60 · sha256 до/после: 731774668491 / 731774668491)
- Мутация: `database path must not be empty` → `database path empty mut`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Прогоны: baseline RUN-1062 (exit 0) · mutant RUN-1063 (exit 101) · restored RUN-1064 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 14 failed)**

### MUT-004 — error code for missing database file (начат)
### RUN-1065 — MUT-004 baseline
- Время: 2026-10-27T06:12:38.565Z · длительность 6.4s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1065.log` (sha256 c6f4a6acc80f4f0c)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.27s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-1066 — MUT-004 mutant
- Время: 2026-10-27T06:12:45.093Z · длительность 6.6s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1066.log` (sha256 7ade42a5c8ea6670)

```text
test o8_missing_file_is_file_not_found_with_the_given_path ... FAILED
thread 'o8_missing_file_is_file_not_found_with_the_given_path' (1268) panicked at tests\open_db_test.rs:244:5:
test result: FAILED. 13 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test open_db_test`
--- tail ---
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o10_non_sqlite_file_is_db_error ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... FAILED
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
failures:
---- o8_missing_file_is_file_not_found_with_the_given_path stdout ----
thread 'o8_missing_file_is_file_not_found_with_the_given_path' (1268) panicked at tests\open_db_test.rs:244:5:
assertion `left == right` failed
  left: Some("file_not_found_mut")
 right: Some("file_not_found")
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    o8_missing_file_is_file_not_found_with_the_given_path
test result: FAILED. 13 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test open_db_test`
```

### RUN-1067 — MUT-004 restored
- Время: 2026-10-27T06:12:51.762Z · длительность 6.8s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1067.log` (sha256 772959b21d3e7593)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.66s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-004 — итог: error code for missing database file
- HEAD: `d16ce05`
- blob: `5820e66049b3bb7ae08f427afbda8e27a589b73a`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 731774668491f29cf3726102f71b5610c9c7ee64ad6bd5112c06893b45e95c60 · sha256 до/после: 731774668491 / 731774668491)
- Мутация: `file_not_found` → `file_not_found_mut`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Прогоны: baseline RUN-1065 (exit 0) · mutant RUN-1066 (exit 101) · restored RUN-1067 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 14 failed)**

### MUT-005 — error code for directory path (начат)
### RUN-1068 — MUT-005 baseline
- Время: 2026-10-27T06:13:39.481Z · длительность 6.6s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1068.log` (sha256 b328f0011d46951a)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.41s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-1069 — MUT-005 mutant
- Время: 2026-10-27T06:13:46.174Z · длительность 6.6s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1069.log` (sha256 16f9d559e57bd4da)

```text
test o9_directory_is_not_a_file ... FAILED
thread 'o9_directory_is_not_a_file' (380) panicked at tests\open_db_test.rs:253:5:
test result: FAILED. 13 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
error: test failed, to rerun pass `--test open_db_test`
--- tail ---
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o10_non_sqlite_file_is_db_error ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... FAILED
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
failures:
---- o9_directory_is_not_a_file stdout ----
thread 'o9_directory_is_not_a_file' (380) panicked at tests\open_db_test.rs:253:5:
assertion `left == right` failed
  left: Some("not_a_file_mut")
 right: Some("not_a_file")
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    o9_directory_is_not_a_file
test result: FAILED. 13 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
error: test failed, to rerun pass `--test open_db_test`
```

### RUN-1070 — MUT-005 restored
- Время: 2026-10-27T06:13:52.969Z · длительность 6.6s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1070.log` (sha256 eb14e9211aa74bfa)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.41s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
```

### MUT-005 — итог: error code for directory path
- HEAD: `d16ce05`
- blob: `5820e66049b3bb7ae08f427afbda8e27a589b73a`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 731774668491f29cf3726102f71b5610c9c7ee64ad6bd5112c06893b45e95c60 · sha256 до/после: 731774668491 / 731774668491)
- Мутация: `not_a_file` → `not_a_file_mut`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Прогоны: baseline RUN-1068 (exit 0) · mutant RUN-1069 (exit 101) · restored RUN-1070 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 14 failed)**

### MUT-006 — cascade_id from trajectory metadata (начат)
### RUN-1071 — MUT-006 baseline
- Время: 2026-10-27T06:14:11.425Z · длительность 6.6s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1071.log` (sha256 35fca80178b330cf)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.43s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o10_non_sqlite_file_is_db_error ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
```

### RUN-1072 — MUT-006 mutant
- Время: 2026-10-27T06:14:18.151Z · длительность 1.2s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1072.log` (sha256 f46db64a42c9c6bb)

```text
error[E0425]: cannot find value `mutant_cascade_id` in this scope
error: could not compile `antigravity-inspector` (lib) due to 1 previous error
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
error[E0425]: cannot find value `mutant_cascade_id` in this scope
   --> src\interfaces\session_ipc.rs:242:21
    |
242 |         cascade_id: mutant_cascade_id.to_string(),
    |                     ^^^^^^^^^^^^^^^^^ not found in this scope
For more information about this error, try `rustc --explain E0425`.
error: could not compile `antigravity-inspector` (lib) due to 1 previous error
```

### RUN-1073 — MUT-006 restored
- Время: 2026-10-27T06:14:19.496Z · длительность 6.4s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1073.log` (sha256 8e54b733b5c78786)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.26s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-006 — итог: cascade_id from trajectory metadata
- HEAD: `d16ce05`
- blob: `5820e66049b3bb7ae08f427afbda8e27a589b73a`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 731774668491f29cf3726102f71b5610c9c7ee64ad6bd5112c06893b45e95c60 · sha256 до/после: 731774668491 / 731774668491)
- Мутация: `cascade_id: raw.trajectory_meta.cascade_id.clone(),` → `cascade_id: mutant_cascade_id.to_string(),`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Прогоны: baseline RUN-1071 (exit 0) · mutant RUN-1072 (exit 101) · restored RUN-1073 (exit 0)
- **Вердикт: INVALID (мутант упал не на проверках: не удалось распарсить итог тестов — сборка/импорт/краш раннера)**

### MUT-007 — cascade_id from trajectory metadata (String::new) (начат)
### RUN-1074 — MUT-007 baseline
- Время: 2026-10-27T06:14:43.616Z · длительность 6.6s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1074.log` (sha256 8764b764841bd84f)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.42s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-1075 — MUT-007 mutant
- Время: 2026-10-27T06:14:50.298Z · длительность 6.7s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1075.log` (sha256 5aa82c2629fb6402)

```text
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... FAILED
test o1_every_real_fixture_opens_directly_and_matches_goldens ... FAILED
test o3_result_equals_discovery_based_details_except_parent_fields ... FAILED
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... FAILED
thread 'o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work' (24876) panicked at tests\open_db_test.rs:188:5:
thread 'o1_every_real_fixture_opens_directly_and_matches_goldens' (8840) panicked at tests\open_db_test.rs:133:9:
thread 'o3_result_equals_discovery_based_details_except_parent_fields' (18836) panicked at tests\open_db_test.rs:173:9:
thread 'o5_name_that_disagrees_with_cascade_id_is_not_an_error' (19692) panicked at tests\open_db_test.rs:202:5:
test result: FAILED. 10 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
error: test failed, to rerun pass `--test open_db_test`
--- tail ---
  left: ""
 right: "809fe23d-dde9-4f82-b1d0-bb1fd5a48bff"
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- o1_every_real_fixture_opens_directly_and_matches_goldens stdout ----
thread 'o1_every_real_fixture_opens_directly_and_matches_goldens' (8840) panicked at tests\open_db_test.rs:133:9:
assertion `left == right` failed
  left: ""
 right: "7363ff4a-5f34-40b5-85c8-0b899c254816"
---- o3_result_equals_discovery_based_details_except_parent_fields stdout ----
thread 'o3_result_equals_discovery_based_details_except_parent_fields' (18836) panicked at tests\open_db_test.rs:173:9:
assertion `left == right` failed
  left: ""
 right: "7363ff4a-5f34-40b5-85c8-0b899c254816"
---- o5_name_that_disagrees_with_cascade_id_is_not_an_error stdout ----
thread 'o5_name_that_disagrees_with_cascade_id_is_not_an_error' (19692) panicked at tests\open_db_test.rs:202:5:
assertion `left == right` failed
  left: ""
 right: "other-id"
failures:
    o1_every_real_fixture_opens_directly_and_matches_goldens
    o3_result_equals_discovery_based_details_except_parent_fields
    o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work
    o5_name_that_disagrees_with_cascade_id_is_not_an_error
test result: FAILED. 10 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
error: test failed, to rerun pass `--test open_db_test`
```

### RUN-1076 — MUT-007 restored
- Время: 2026-10-27T06:14:57.142Z · длительность 6.8s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1076.log` (sha256 53fefe56c5ea2ed7)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.61s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-007 — итог: cascade_id from trajectory metadata (String::new)
- HEAD: `d16ce05`
- blob: `5820e66049b3bb7ae08f427afbda8e27a589b73a`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 731774668491f29cf3726102f71b5610c9c7ee64ad6bd5112c06893b45e95c60 · sha256 до/после: 731774668491 / 731774668491)
- Мутация: `cascade_id: raw.trajectory_meta.cascade_id.clone(),` → `cascade_id: String::new(),`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Прогоны: baseline RUN-1074 (exit 0) · mutant RUN-1075 (exit 101) · restored RUN-1076 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 14 failed)**

### MUT-008 — parent_cascade_id None invariant (начат)
### RUN-1077 — MUT-008 baseline
- Время: 2026-10-27T06:15:13.178Z · длительность 6.7s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1077.log` (sha256 ec8b55b8ba0ad68f)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.51s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-1078 — MUT-008 mutant
- Время: 2026-10-27T06:15:19.965Z · длительность 6.8s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1078.log` (sha256 86977a3a0c199a59)

```text
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... FAILED
test o6_json_shape_has_exact_keys_and_roundtrips ... FAILED
thread 'o2_opened_file_has_no_parent_info_even_for_a_subagent' (17732) panicked at tests\open_db_test.rs:157:9:
thread 'o6_json_shape_has_exact_keys_and_roundtrips' (9800) panicked at tests\open_db_test.rs:222:5:
test result: FAILED. 12 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test open_db_test`
--- tail ---
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o9_directory_is_not_a_file ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
failures:
---- o2_opened_file_has_no_parent_info_even_for_a_subagent stdout ----
thread 'o2_opened_file_has_no_parent_info_even_for_a_subagent' (17732) panicked at tests\open_db_test.rs:157:9:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5
  left: Some("")
 right: None
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- o6_json_shape_has_exact_keys_and_roundtrips stdout ----
thread 'o6_json_shape_has_exact_keys_and_roundtrips' (9800) panicked at tests\open_db_test.rs:222:5:
assertion `left == right` failed
  left: String("")
 right: Null
failures:
    o2_opened_file_has_no_parent_info_even_for_a_subagent
    o6_json_shape_has_exact_keys_and_roundtrips
test result: FAILED. 12 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test open_db_test`
```

### RUN-1079 — MUT-008 restored
- Время: 2026-10-27T06:15:26.918Z · длительность 6.7s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1079.log` (sha256 19cdaf260b687212)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.58s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-008 — итог: parent_cascade_id None invariant
- HEAD: `d16ce05`
- blob: `5820e66049b3bb7ae08f427afbda8e27a589b73a`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 731774668491f29cf3726102f71b5610c9c7ee64ad6bd5112c06893b45e95c60 · sha256 до/после: 731774668491 / 731774668491)
- Мутация: `parent_cascade_id: None,` → `parent_cascade_id: Some(String::new()),`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Прогоны: baseline RUN-1077 (exit 0) · mutant RUN-1078 (exit 101) · restored RUN-1079 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 14 failed)**

### MUT-009 — parent_missing false invariant (начат)
### RUN-1080 — MUT-009 baseline
- Время: 2026-10-27T06:15:48.709Z · длительность 6.6s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1080.log` (sha256 4202234bc7466e0c)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.45s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o10_non_sqlite_file_is_db_error ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-1081 — MUT-009 mutant
- Время: 2026-10-27T06:15:55.439Z · длительность 6.5s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1081.log` (sha256 782d7e4bc67ecfb2)

```text
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... FAILED
test o6_json_shape_has_exact_keys_and_roundtrips ... FAILED
thread 'o2_opened_file_has_no_parent_info_even_for_a_subagent' (21416) panicked at tests\open_db_test.rs:158:9:
thread 'o6_json_shape_has_exact_keys_and_roundtrips' (24596) panicked at tests\open_db_test.rs:223:5:
test result: FAILED. 12 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
error: test failed, to rerun pass `--test open_db_test`
--- tail ---
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... FAILED
test o9_directory_is_not_a_file ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
failures:
---- o2_opened_file_has_no_parent_info_even_for_a_subagent stdout ----
thread 'o2_opened_file_has_no_parent_info_even_for_a_subagent' (21416) panicked at tests\open_db_test.rs:158:9:
1641be95-b9a3-48c2-8b8f-2b57efce3ab5
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- o6_json_shape_has_exact_keys_and_roundtrips stdout ----
thread 'o6_json_shape_has_exact_keys_and_roundtrips' (24596) panicked at tests\open_db_test.rs:223:5:
assertion `left == right` failed
  left: Bool(true)
 right: Bool(false)
failures:
    o2_opened_file_has_no_parent_info_even_for_a_subagent
    o6_json_shape_has_exact_keys_and_roundtrips
test result: FAILED. 12 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
error: test failed, to rerun pass `--test open_db_test`
```

### RUN-1082 — MUT-009 restored
- Время: 2026-10-27T06:16:02.098Z · длительность 6.5s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1082.log` (sha256 9a33dc3083476c93)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.36s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-009 — итог: parent_missing false invariant
- HEAD: `d16ce05`
- blob: `5820e66049b3bb7ae08f427afbda8e27a589b73a`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 731774668491f29cf3726102f71b5610c9c7ee64ad6bd5112c06893b45e95c60 · sha256 до/после: 731774668491 / 731774668491)
- Мутация: `parent_missing: false,` → `parent_missing: true,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Прогоны: baseline RUN-1080 (exit 0) · mutant RUN-1081 (exit 101) · restored RUN-1082 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 14 failed)**

### MUT-010 — step_count len mismatch (начат)
### RUN-1083 — MUT-010 baseline
- Время: 2026-10-27T06:16:35.578Z · длительность 6.2s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1083.log` (sha256 3e97d8c123f69cd0)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.06s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-1084 — MUT-010 mutant
- Время: 2026-10-27T06:16:41.880Z · длительность 6.7s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1084.log` (sha256 c29417da8e225063)

```text
test o1_every_real_fixture_opens_directly_and_matches_goldens ... FAILED
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... FAILED
test o3_result_equals_discovery_based_details_except_parent_fields ... FAILED
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... FAILED
thread 'o1_every_real_fixture_opens_directly_and_matches_goldens' (22080) panicked at tests\open_db_test.rs:139:9:
thread 'o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work' (22348) panicked at tests\open_db_test.rs:190:5:
thread 'o3_result_equals_discovery_based_details_except_parent_fields' (3216) panicked at tests\open_db_test.rs:175:9:
thread 'o5_name_that_disagrees_with_cascade_id_is_not_an_error' (16212) panicked at tests\open_db_test.rs:203:5:
test result: FAILED. 10 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test open_db_test`
--- tail ---
  left: 104
 right: 103
---- o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work stdout ----
thread 'o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work' (22348) panicked at tests\open_db_test.rs:190:5:
assertion `left == right` failed
  left: 7
 right: 6
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- o3_result_equals_discovery_based_details_except_parent_fields stdout ----
thread 'o3_result_equals_discovery_based_details_except_parent_fields' (3216) panicked at tests\open_db_test.rs:175:9:
assertion `left == right` failed
  left: 104
 right: 103
---- o5_name_that_disagrees_with_cascade_id_is_not_an_error stdout ----
thread 'o5_name_that_disagrees_with_cascade_id_is_not_an_error' (16212) panicked at tests\open_db_test.rs:203:5:
assertion `left == right` failed
  left: 1
 right: 0
failures:
    o1_every_real_fixture_opens_directly_and_matches_goldens
    o3_result_equals_discovery_based_details_except_parent_fields
    o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work
    o5_name_that_disagrees_with_cascade_id_is_not_an_error
test result: FAILED. 10 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test open_db_test`
```

### RUN-1085 — MUT-010 restored
- Время: 2026-10-27T06:16:48.631Z · длительность 6.3s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1085.log` (sha256 f5e8e4ad256dbdd9)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.11s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-010 — итог: step_count len mismatch
- HEAD: `d16ce05`
- blob: `5820e66049b3bb7ae08f427afbda8e27a589b73a`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 731774668491f29cf3726102f71b5610c9c7ee64ad6bd5112c06893b45e95c60 · sha256 до/после: 731774668491 / 731774668491)
- Мутация: `        parent_missing: false,
        step_count: steps.len() as u64,` → `        parent_missing: false,
        step_count: (steps.len() + 1) as u64,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Прогоны: baseline RUN-1083 (exit 0) · mutant RUN-1084 (exit 101) · restored RUN-1085 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 14 failed)**

### MUT-011 — exists check inversion (начат)
### RUN-1086 — MUT-011 baseline
- Время: 2026-10-27T06:17:07.216Z · длительность 6.1s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1086.log` (sha256 fae2332a0955b7d1)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.93s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-1087 — MUT-011 mutant
- Время: 2026-10-27T06:17:13.391Z · длительность 6.2s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1087.log` (sha256 f290cdc121273d78)

```text
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... FAILED
test o10_non_sqlite_file_is_db_error ... FAILED
test o6_json_shape_has_exact_keys_and_roundtrips ... FAILED
test o8_missing_file_is_file_not_found_with_the_given_path ... FAILED
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... FAILED
test o9_directory_is_not_a_file ... FAILED
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... FAILED
test o1_every_real_fixture_opens_directly_and_matches_goldens ... FAILED
test o3_result_equals_discovery_based_details_except_parent_fields ... FAILED
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... FAILED
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... FAILED
test o12_step_decoder_errors_keep_exact_text ... FAILED
thread 'o2_opened_file_has_no_parent_info_even_for_a_subagent' (28320) panicked at tests\open_db_test.rs:69:56:
thread 'o10_non_sqlite_file_is_db_error' (17452) panicked at tests\open_db_test.rs:263:5:
thread 'o6_json_shape_has_exact_keys_and_roundtrips' (15276) panicked at tests\open_db_test.rs:69:56:
thread 'o8_missing_file_is_file_not_found_with_the_given_path' (28032) panicked at tests\open_db_test.rs:244:5:
thread 'o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work' (27680) panicked at tests\open_db_test.rs:69:56:
thread 'o9_directory_is_not_a_file' (12456) panicked at tests\open_db_test.rs:253:5:
thread 'o13_opening_never_changes_the_file_or_creates_files_next_to_it' (20808) panicked at tests\open_db_test.rs:69:56:
thread 'o1_every_real_fixture_opens_directly_and_matches_goldens' (12292) panicked at tests\open_db_test.rs:69:56:
thread 'o3_result_equals_discovery_based_details_except_parent_fields' (27928) panicked at tests\open_db_test.rs:69:56:
thread 'o11_foreign_sqlite_database_is_db_error_not_empty_success' (19568) panicked at tests\open_db_test.rs:275:5:
thread 'o5_name_that_disagrees_with_cascade_id_is_not_an_error' (148) panicked at tests\open_db_test.rs:69:56:
thread 'o12_step_decoder_errors_keep_exact_text' (11864) panicked at tests\open_db_test.rs:285:5:
test result: FAILED. 2 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test open_db_test`
--- tail ---
  left: Some("file_not_found")
 right: Some("db")
---- o5_name_that_disagrees_with_cascade_id_is_not_an_error stdout ----
thread 'o5_name_that_disagrees_with_cascade_id_is_not_an_error' (148) panicked at tests\open_db_test.rs:69:56:
open C:\Users\Admin\AppData\Local\Temp\agi_open_db_25580_mismatch_7\a.db: IpcError { message: "database file not found: C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_open_db_25580_mismatch_7\\a.db", code: Some("file_not_found") }
---- o12_step_decoder_errors_keep_exact_text stdout ----
thread 'o12_step_decoder_errors_keep_exact_text' (11864) panicked at tests\open_db_test.rs:285:5:
assertion `left == right` failed
  left: Some("file_not_found")
 right: Some("step_decode")
failures:
    o10_non_sqlite_file_is_db_error
    o11_foreign_sqlite_database_is_db_error_not_empty_success
    o12_step_decoder_errors_keep_exact_text
    o13_opening_never_changes_the_file_or_creates_files_next_to_it
    o1_every_real_fixture_opens_directly_and_matches_goldens
    o2_opened_file_has_no_parent_info_even_for_a_subagent
    o3_result_equals_discovery_based_details_except_parent_fields
    o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work
    o5_name_that_disagrees_with_cascade_id_is_not_an_error
    o6_json_shape_has_exact_keys_and_roundtrips
    o8_missing_file_is_file_not_found_with_the_given_path
    o9_directory_is_not_a_file
test result: FAILED. 2 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test open_db_test`
```

### RUN-1088 — MUT-011 restored
- Время: 2026-10-27T06:17:19.710Z · длительность 6.2s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1088.log` (sha256 5086fd98051e2c3c)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.10s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-011 — итог: exists check inversion
- HEAD: `d16ce05`
- blob: `5820e66049b3bb7ae08f427afbda8e27a589b73a`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 731774668491f29cf3726102f71b5610c9c7ee64ad6bd5112c06893b45e95c60 · sha256 до/после: 731774668491 / 731774668491)
- Мутация: `if !p.exists() {` → `if p.exists() {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Прогоны: baseline RUN-1086 (exit 0) · mutant RUN-1087 (exit 101) · restored RUN-1088 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 12 из 14 failed)**

### MUT-012 — is_file check inversion (начат)
### RUN-1089 — MUT-012 baseline
- Время: 2026-10-27T06:17:30.683Z · длительность 5.9s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1089.log` (sha256 02835b7e02e71262)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.77s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-1090 — MUT-012 mutant
- Время: 2026-10-27T06:17:36.713Z · длительность 6.8s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1090.log` (sha256 31ae57863f74a482)

```text
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... FAILED
test o10_non_sqlite_file_is_db_error ... FAILED
test o6_json_shape_has_exact_keys_and_roundtrips ... FAILED
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... FAILED
test o1_every_real_fixture_opens_directly_and_matches_goldens ... FAILED
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... FAILED
test o3_result_equals_discovery_based_details_except_parent_fields ... FAILED
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... FAILED
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... FAILED
test o12_step_decoder_errors_keep_exact_text ... FAILED
test o9_directory_is_not_a_file ... FAILED
thread 'o2_opened_file_has_no_parent_info_even_for_a_subagent' (27156) panicked at tests\open_db_test.rs:69:56:
thread 'o10_non_sqlite_file_is_db_error' (26036) panicked at tests\open_db_test.rs:263:5:
thread 'o6_json_shape_has_exact_keys_and_roundtrips' (8668) panicked at tests\open_db_test.rs:69:56:
thread 'o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work' (9880) panicked at tests\open_db_test.rs:69:56:
thread 'o1_every_real_fixture_opens_directly_and_matches_goldens' (240) panicked at tests\open_db_test.rs:69:56:
thread 'o13_opening_never_changes_the_file_or_creates_files_next_to_it' (18940) panicked at tests\open_db_test.rs:69:56:
thread 'o3_result_equals_discovery_based_details_except_parent_fields' (27384) panicked at tests\open_db_test.rs:69:56:
thread 'o11_foreign_sqlite_database_is_db_error_not_empty_success' (11292) panicked at tests\open_db_test.rs:275:5:
thread 'o5_name_that_disagrees_with_cascade_id_is_not_an_error' (4676) panicked at tests\open_db_test.rs:69:56:
thread 'o12_step_decoder_errors_keep_exact_text' (23632) panicked at tests\open_db_test.rs:285:5:
thread 'o9_directory_is_not_a_file' (21388) panicked at tests\open_db_test.rs:253:5:
test result: FAILED. 3 passed; 11 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.76s
error: test failed, to rerun pass `--test open_db_test`
--- tail ---
open C:\Users\Admin\AppData\Local\Temp\agi_open_db_26716_mismatch_7\a.db: IpcError { message: "not a file: C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_open_db_26716_mismatch_7\\a.db", code: Some("not_a_file") }
---- o12_step_decoder_errors_keep_exact_text stdout ----
thread 'o12_step_decoder_errors_keep_exact_text' (23632) panicked at tests\open_db_test.rs:285:5:
assertion `left == right` failed
  left: Some("not_a_file")
 right: Some("step_decode")
---- o9_directory_is_not_a_file stdout ----
thread 'o9_directory_is_not_a_file' (21388) panicked at tests\open_db_test.rs:253:5:
assertion `left == right` failed
  left: Some("db")
 right: Some("not_a_file")
failures:
    o10_non_sqlite_file_is_db_error
    o11_foreign_sqlite_database_is_db_error_not_empty_success
    o12_step_decoder_errors_keep_exact_text
    o13_opening_never_changes_the_file_or_creates_files_next_to_it
    o1_every_real_fixture_opens_directly_and_matches_goldens
    o2_opened_file_has_no_parent_info_even_for_a_subagent
    o3_result_equals_discovery_based_details_except_parent_fields
    o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work
    o5_name_that_disagrees_with_cascade_id_is_not_an_error
    o6_json_shape_has_exact_keys_and_roundtrips
    o9_directory_is_not_a_file
test result: FAILED. 3 passed; 11 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.76s
error: test failed, to rerun pass `--test open_db_test`
```

### RUN-1091 — MUT-012 restored
- Время: 2026-10-27T06:17:43.649Z · длительность 6.2s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1091.log` (sha256 0c9dc2310d5c118b)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.00s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-b9f43e39b3176113.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
```

### MUT-012 — итог: is_file check inversion
- HEAD: `d16ce05`
- blob: `5820e66049b3bb7ae08f427afbda8e27a589b73a`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 731774668491f29cf3726102f71b5610c9c7ee64ad6bd5112c06893b45e95c60 · sha256 до/после: 731774668491 / 731774668491)
- Мутация: `if !p.is_file() {` → `if p.is_file() {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Прогоны: baseline RUN-1089 (exit 0) · mutant RUN-1090 (exit 101) · restored RUN-1091 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 11 из 14 failed)**

### RUN-1092 — capture UNIT_RESULTS.md
- Время: 2026-10-27T06:18:14.114Z · длительность 3.4s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1092.log` (sha256 9e6681e106a4824e)

```text
 Test Files  11 passed (11)
      Tests  172 passed (172)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.sessions.test.ts (35 tests) 14ms
 ✓ tests/sessions_contract.test.ts (8 tests) 9ms
 ✓ src/store/useSessionStore.test.ts (34 tests) 16ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/dev_config.test.ts (7 tests) 8ms
 ✓ src/App.test.tsx (10 tests) 341ms
 ✓ src/components/sidebar/SessionSidebar.test.tsx (31 tests) 331ms
 ✓ src/components/sidebar/SubagentTree.test.tsx (31 tests) 461ms
 Test Files  11 passed (11)
      Tests  172 passed (172)
   Start at  07:18:14
   Duration  2.43s (transform 523ms, setup 0ms, collect 1.88s, tests 1.20s, environment 3.99s, prepare 1.65s)
```

### RUN-1093 — TASK verify
- Время: 2026-10-27T06:18:29.743Z · длительность 0.5s
- HEAD: `d16ce05` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 0151518 --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1093.log` (sha256 3737857dc6f4e5d6)

```text
Задача 0151518..d16ce05 · последний коммит с кодом d16ce05 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-1092 на d16ce05: 172 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-1092 на d16ce05: 172 passed, 0 failed
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 45
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
~ изменённых файлов кода для мутаций нет
TASK DONE
```

### RUN-1094 — TASK verify final
- Время: 2026-10-27T06:20:16.391Z · длительность 0.6s
- HEAD: `795e2b5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 0151518 --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-1094.log` (sha256 37f083d04ac35722)

```text
Задача 0151518..795e2b5 · последний коммит с кодом d16ce05 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-1092 на d16ce05: 172 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-1092 на d16ce05: 172 passed, 0 failed
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 46
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
~ изменённых файлов кода для мутаций нет
TASK DONE
```

