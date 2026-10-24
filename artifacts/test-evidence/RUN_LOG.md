# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-10-24T11:07:13.395Z, HEAD `fe4d2e5`

### RUN-634 — step-1.5 cargo check
- Время: 2026-10-24T11:07:17.278Z · длительность 1.6s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo check --manifest-path src-tauri/Cargo.toml --tests`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-634.log` (sha256 f9c12cf5c54d8fea)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 1.47s
```

### RUN-635 — step-1.5 cargo test
- Время: 2026-10-24T11:07:23.127Z · длительность 14.1s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-635.log` (sha256 a262720e8a5c5df1)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 20 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 20 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
     Running tests\step_decoder_test.rs (src-tauri\target\debug\deps\step_decoder_test-de663f95552b024d.exe)
running 14 tests
test step_decoder_error_display_exact ... ok
test step_decoder_orphan_result_is_an_error ... ok
test step_decoder_detects_mismatch_between_call_and_result ... ok
test step_decoder_keeps_unknown_tools_and_ignores_other_step_types ... ok
test step_decoder_duplicate_ids_are_errors ... ok
test step_decoder_pairs_by_call_id_not_by_position ... ok
test step_decoder_reports_missing_and_empty_required_fields ... ok
test step_decoder_validates_arguments_json ... ok
test step_decoder_unpaired_call_has_no_result ... ok
test step_decoder_wraps_wire_errors_with_context ... ok
test step_decoder_multi_call_steps_pair_results_by_call_id ... ok
test step_decoder_root_file_calls_have_exact_paths_and_ranges ... ok
test step_decoder_real_session_without_some_result_steps_reports_none ... ok
test step_decoder_matches_golden_for_every_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-636 — step-1.5 npx tsc
- Время: 2026-10-24T11:07:43.816Z · длительность 2.2s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-636.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-637 — step-1.5 npm test
- Время: 2026-10-24T11:07:49.239Z · длительность 3.3s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-637.log` (sha256 e1eb44b312bc52b9)

```text
 Test Files  5 passed (5)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ src/App.test.tsx (10 tests) 352ms
 Test Files  5 passed (5)
      Tests  26 passed (26)
   Start at  13:07:50
   Duration  2.17s (transform 185ms, setup 0ms, collect 571ms, tests 375ms, environment 1.15s, prepare 839ms)
```

### RUN-638 — step-1.5 npm run build
- Время: 2026-10-24T11:07:56.237Z · длительность 3.0s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-638.log` (sha256 d86271e83dfd0f7f)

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
✓ built in 902ms
```

### MUT-001 — read_transcript_not_found_to_io (начат)
### RUN-639 — MUT-001 baseline
- Время: 2026-10-24T11:08:19.448Z · длительность 7.0s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-639.log` (sha256 72a52a7c66469039)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.82s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-640 — MUT-001 mutant
- Время: 2026-10-24T11:08:26.538Z · длительность 7.0s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-640.log` (sha256 0b42731dcb32c65b)

```text
test logs_reader_errors_carry_the_path_and_file_problems ... FAILED
thread 'logs_reader_errors_carry_the_path_and_file_problems' (6696) panicked at tests\logs_reader_test.rs:636:5:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
test logs_reader_errors_carry_the_path_and_file_problems ... FAILED
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
failures:
---- logs_reader_errors_carry_the_path_and_file_problems stdout ----
thread 'logs_reader_errors_carry_the_path_and_file_problems' (6696) panicked at tests\logs_reader_test.rs:636:5:
assertion `left == right` failed
  left: Err(Io { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_18064_paths_0\\nope.jsonl", detail: "not found mutated" })
 right: Err(NotFound { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_18064_paths_0\\nope.jsonl" })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    logs_reader_errors_carry_the_path_and_file_problems
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-641 — MUT-001 restored
- Время: 2026-10-24T11:08:33.682Z · длительность 6.9s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-641.log` (sha256 0e565353971b97d8)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.69s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-001 — итог: read_transcript_not_found_to_io
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `Err(LogsReaderError::NotFound { path: path_str })` → `Err(LogsReaderError::Io { path: path_str, detail: "not found mutated".into() })`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-639 (exit 0) · mutant RUN-640 (exit 101) · restored RUN-641 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-002 — read_transcript_io_to_not_found (начат)
### RUN-642 — MUT-002 baseline
- Время: 2026-10-24T11:08:40.886Z · длительность 6.6s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-642.log` (sha256 92bfd2623f82fdf3)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.43s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-643 — MUT-002 mutant
- Время: 2026-10-24T11:08:47.557Z · длительность 6.9s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-643.log` (sha256 6b4ce3d0d570f01d)

```text
test logs_reader_errors_carry_the_path_and_file_problems ... FAILED
thread 'logs_reader_errors_carry_the_path_and_file_problems' (26744) panicked at tests\logs_reader_test.rs:643:18:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... FAILED
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
failures:
---- logs_reader_errors_carry_the_path_and_file_problems stdout ----
thread 'logs_reader_errors_carry_the_path_and_file_problems' (26744) panicked at tests\logs_reader_test.rs:643:18:
Err(NotFound { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_30652_paths_0" })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    logs_reader_errors_carry_the_path_and_file_problems
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-644 — MUT-002 restored
- Время: 2026-10-24T11:08:54.578Z · длительность 7.0s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-644.log` (sha256 553a471dca306514)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.83s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
```

### MUT-002 — итог: read_transcript_io_to_not_found
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `Err(LogsReaderError::Io {
                    path: path_str,
                    detail: e.to_string(),
                })` → `Err(LogsReaderError::NotFound { path: path_str })`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-642 (exit 0) · mutant RUN-643 (exit 101) · restored RUN-644 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-003 — read_task_logs_not_found_to_io (начат)
### RUN-645 — MUT-003 baseline
- Время: 2026-10-24T11:09:01.921Z · длительность 6.9s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-645.log` (sha256 8f6c65d81cd269c6)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.74s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-646 — MUT-003 mutant
- Время: 2026-10-24T11:09:08.949Z · длительность 7.1s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-646.log` (sha256 5c5cf982d7a791d8)

```text
test logs_reader_task_logs_names_and_contents ... FAILED
test logs_reader_task_logs_match_real_files ... FAILED
thread 'logs_reader_task_logs_names_and_contents' (20924) panicked at tests\logs_reader_test.rs:693:62:
thread 'logs_reader_task_logs_match_real_files' (27744) panicked at tests\logs_reader_test.rs:353:55:
test result: FAILED. 14 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... FAILED
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... FAILED
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
failures:
---- logs_reader_task_logs_names_and_contents stdout ----
thread 'logs_reader_task_logs_names_and_contents' (20924) panicked at tests\logs_reader_test.rs:693:62:
ok: Io { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_17024_empty_25\\absent", detail: "not found mutated" }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_task_logs_match_real_files stdout ----
thread 'logs_reader_task_logs_match_real_files' (27744) panicked at tests\logs_reader_test.rs:353:55:
absent: Io { path: "F:\\AI\\Antigravity\\tests\\fixtures/antigravity_logs\\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\\.system_generated/tasks", detail: "not found mutated" }
failures:
    logs_reader_task_logs_match_real_files
    logs_reader_task_logs_names_and_contents
test result: FAILED. 14 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-647 — MUT-003 restored
- Время: 2026-10-24T11:09:16.105Z · длительность 7.4s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-647.log` (sha256 c87a4560810f47a3)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.21s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-003 — итог: read_task_logs_not_found_to_io
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `if e.kind() == std::io::ErrorKind::NotFound {
                Ok(BTreeMap::new())
            } else` → `if e.kind() == std::io::ErrorKind::NotFound {
                Err(LogsReaderError::Io { path: dir_str.clone(), detail: "not found mutated".into() })
            } else`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-645 (exit 0) · mutant RUN-646 (exit 101) · restored RUN-647 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 16 failed)**

### MUT-004 — read_task_logs_io_to_ok (начат)
### RUN-648 — MUT-004 baseline
- Время: 2026-10-24T11:09:23.817Z · длительность 6.8s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-648.log` (sha256 d4f74d963b89174f)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.60s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-649 — MUT-004 mutant
- Время: 2026-10-24T11:09:30.730Z · длительность 8.0s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-649.log` (sha256 9ad7434c4c4db78b)

```text
test logs_reader_task_logs_reject_unexpected_entries ... FAILED
thread 'logs_reader_task_logs_reject_unexpected_entries' (28088) panicked at tests\logs_reader_test.rs:733:18:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... FAILED
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
failures:
---- logs_reader_task_logs_reject_unexpected_entries stdout ----
thread 'logs_reader_task_logs_reject_unexpected_entries' (28088) panicked at tests\logs_reader_test.rs:733:18:
Ok({})
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    logs_reader_task_logs_reject_unexpected_entries
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-650 — MUT-004 restored
- Время: 2026-10-24T11:09:38.867Z · длительность 7.6s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-650.log` (sha256 cbfe0800b27e5c28)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.46s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-004 — итог: read_task_logs_io_to_ok
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `Err(LogsReaderError::Io {
                    path: dir_str,
                    detail: e.to_string(),
                })` → `Ok(BTreeMap::new())`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-648 (exit 0) · mutant RUN-649 (exit 101) · restored RUN-650 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-005 — step_index_negative_boundary (начат)
### RUN-651 — MUT-005 baseline
- Время: 2026-10-24T11:09:46.767Z · длительность 6.6s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-651.log` (sha256 d1dd1e53807957cd)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.45s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-652 — MUT-005 mutant
- Время: 2026-10-24T11:09:53.486Z · длительность 6.8s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-652.log` (sha256 8863e92e05863660)

```text
test logs_reader_compact_transcript_exposes_truncated_fields ... FAILED
test logs_reader_errors_carry_the_path_and_file_problems ... FAILED
test logs_reader_minimal_line_and_defaults ... FAILED
test logs_reader_handles_unterminated_final_line ... FAILED
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
thread 'logs_reader_compact_transcript_exposes_truncated_fields' (3424) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_errors_carry_the_path_and_file_problems' (25764) panicked at tests\logs_reader_test.rs:633:18:
thread 'logs_reader_minimal_line_and_defaults' (21636) panicked at tests\logs_reader_test.rs:362:53:
thread 'logs_reader_handles_unterminated_final_line' (7324) panicked at tests\logs_reader_test.rs:455:60:
thread 'logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers' (19440) panicked at tests\logs_reader_test.rs:492:18:
thread 'logs_reader_root_transcript_exact_facts' (4680) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (30708) panicked at tests\logs_reader_test.rs:616:23:
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (32456) panicked at tests\logs_reader_test.rs:437:102:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (15776) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_transcripts_match_golden' (32708) panicked at tests\logs_reader_test.rs:96:65:
test result: FAILED. 6 passed; 10 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (30708) panicked at tests\logs_reader_test.rs:616:23:
[1,2]: want NotObject, got Err(NegativeStepIndex { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_15392_t_7\\t.jsonl", line_number: 1, step_index: 0 })
---- logs_reader_reads_all_optional_fields_and_ignores_unknown_keys stdout ----
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (32456) panicked at tests\logs_reader_test.rs:437:102:
called `Result::unwrap()` on an `Err` value: NegativeStepIndex { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_15392_t_8\\t.jsonl", line_number: 1, step_index: 0 }
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (15776) panicked at tests\logs_reader_test.rs:96:65:
F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl: negative step_index 0 in F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl at line 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (32708) panicked at tests\logs_reader_test.rs:96:65:
F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl: negative step_index 0 in F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl at line 1
failures:
    logs_reader_compact_transcript_exposes_truncated_fields
    logs_reader_errors_carry_the_path_and_file_problems
    logs_reader_handles_unterminated_final_line
    logs_reader_minimal_line_and_defaults
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_agree_with_sqlite_decoder
    logs_reader_transcripts_match_golden
test result: FAILED. 6 passed; 10 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-653 — MUT-005 restored
- Время: 2026-10-24T11:10:00.383Z · длительность 6.9s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-653.log` (sha256 996c037bb47fbe3b)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.75s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-005 — итог: step_index_negative_boundary
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `if i < 0 {` → `if i <= 0 {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-651 (exit 0) · mutant RUN-652 (exit 101) · restored RUN-653 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 10 из 16 failed)**

### MUT-006 — step_index_field_name (начат)
### RUN-654 — MUT-006 baseline
- Время: 2026-10-24T11:10:07.624Z · длительность 6.8s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-654.log` (sha256 8bbb4fc3a2e9a507)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.63s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
```

### RUN-655 — MUT-006 mutant
- Время: 2026-10-24T11:10:14.531Z · длительность 7.0s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-655.log` (sha256 1722f705d0ff7635)

```text
test logs_reader_compact_transcript_exposes_truncated_fields ... FAILED
test logs_reader_errors_carry_the_path_and_file_problems ... FAILED
test logs_reader_latest_by_step_index_prefers_last_entry ... FAILED
test logs_reader_maps_known_and_unknown_enum_values ... FAILED
test logs_reader_minimal_line_and_defaults ... FAILED
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_handles_unterminated_final_line ... FAILED
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
thread 'logs_reader_compact_transcript_exposes_truncated_fields' (6888) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_errors_carry_the_path_and_file_problems' (13764) panicked at tests\logs_reader_test.rs:633:18:
thread 'logs_reader_latest_by_step_index_prefers_last_entry' (11524) panicked at tests\logs_reader_test.rs:660:35:
thread 'logs_reader_maps_known_and_unknown_enum_values' (22088) panicked at tests\logs_reader_test.rs:396:30:
thread 'logs_reader_minimal_line_and_defaults' (27496) panicked at tests\logs_reader_test.rs:362:53:
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (20884) panicked at tests\logs_reader_test.rs:424:30:
thread 'logs_reader_root_transcript_exact_facts' (9952) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_handles_unterminated_final_line' (18780) panicked at tests\logs_reader_test.rs:455:60:
thread 'logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers' (21480) panicked at tests\logs_reader_test.rs:492:18:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (27736) panicked at tests\logs_reader_test.rs:616:23:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (31280) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_transcripts_match_golden' (20536) panicked at tests\logs_reader_test.rs:96:65:
test result: FAILED. 4 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
Err(MissingField { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_13228_t_6\\t.jsonl", line_number: 1, field: "step_index" })
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (27736) panicked at tests\logs_reader_test.rs:616:23:
[1,2]: want NotObject, got Err(MissingField { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_13228_t_7\\t.jsonl", line_number: 1, field: "step_index" })
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (31280) panicked at tests\logs_reader_test.rs:96:65:
F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl: missing field 'step_index' in F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl at line 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (20536) panicked at tests\logs_reader_test.rs:96:65:
F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl: missing field 'step_index' in F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl at line 1
failures:
    logs_reader_compact_transcript_exposes_truncated_fields
    logs_reader_errors_carry_the_path_and_file_problems
    logs_reader_handles_unterminated_final_line
    logs_reader_latest_by_step_index_prefers_last_entry
    logs_reader_maps_known_and_unknown_enum_values
    logs_reader_minimal_line_and_defaults
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_agree_with_sqlite_decoder
    logs_reader_transcripts_match_golden
test result: FAILED. 4 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-656 — MUT-006 restored
- Время: 2026-10-24T11:10:21.635Z · длительность 6.9s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-656.log` (sha256 0b398bd71b80d5e7)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.74s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-006 — итог: step_index_field_name
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let step_index_val = map.get("step_index").ok_or` → `let step_index_val = map.get("step_index_mut").ok_or`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-654 (exit 0) · mutant RUN-655 (exit 101) · restored RUN-656 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 12 из 16 failed)**

### MUT-007 — source_field_name (начат)
### RUN-657 — MUT-007 baseline
- Время: 2026-10-24T11:10:28.885Z · длительность 6.9s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-657.log` (sha256 195d31fdc57296ef)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.70s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-658 — MUT-007 mutant
- Время: 2026-10-24T11:10:35.881Z · длительность 6.8s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-658.log` (sha256 a5d7859ffe6cc42b)

```text
test logs_reader_compact_transcript_exposes_truncated_fields ... FAILED
test logs_reader_errors_carry_the_path_and_file_problems ... FAILED
test logs_reader_maps_known_and_unknown_enum_values ... FAILED
test logs_reader_minimal_line_and_defaults ... FAILED
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_latest_by_step_index_prefers_last_entry ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_handles_unterminated_final_line ... FAILED
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
thread 'logs_reader_compact_transcript_exposes_truncated_fields' (22152) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_errors_carry_the_path_and_file_problems' (31388) panicked at tests\logs_reader_test.rs:633:18:
thread 'logs_reader_maps_known_and_unknown_enum_values' (29700) panicked at tests\logs_reader_test.rs:396:30:
thread 'logs_reader_minimal_line_and_defaults' (9228) panicked at tests\logs_reader_test.rs:362:53:
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (17688) panicked at tests\logs_reader_test.rs:424:30:
thread 'logs_reader_latest_by_step_index_prefers_last_entry' (16668) panicked at tests\logs_reader_test.rs:660:35:
thread 'logs_reader_root_transcript_exact_facts' (19744) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_handles_unterminated_final_line' (25940) panicked at tests\logs_reader_test.rs:455:60:
thread 'logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers' (27208) panicked at tests\logs_reader_test.rs:492:18:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (6224) panicked at tests\logs_reader_test.rs:616:23:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (32196) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_transcripts_match_golden' (24180) panicked at tests\logs_reader_test.rs:96:65:
test result: FAILED. 4 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
Err(MissingField { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_14648_t_6\\t.jsonl", line_number: 1, field: "source" })
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (6224) panicked at tests\logs_reader_test.rs:616:23:
[1,2]: want NotObject, got Err(MissingField { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_14648_t_9\\t.jsonl", line_number: 1, field: "source" })
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (32196) panicked at tests\logs_reader_test.rs:96:65:
F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl: missing field 'source' in F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl at line 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (24180) panicked at tests\logs_reader_test.rs:96:65:
F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl: missing field 'source' in F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl at line 1
failures:
    logs_reader_compact_transcript_exposes_truncated_fields
    logs_reader_errors_carry_the_path_and_file_problems
    logs_reader_handles_unterminated_final_line
    logs_reader_latest_by_step_index_prefers_last_entry
    logs_reader_maps_known_and_unknown_enum_values
    logs_reader_minimal_line_and_defaults
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_agree_with_sqlite_decoder
    logs_reader_transcripts_match_golden
test result: FAILED. 4 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-659 — MUT-007 restored
- Время: 2026-10-24T11:10:42.878Z · длительность 7.6s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-659.log` (sha256 32b91f4c996dbd1f)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.46s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
```

### MUT-007 — итог: source_field_name
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let source_val = map.get("source").ok_or` → `let source_val = map.get("source_mut").ok_or`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-657 (exit 0) · mutant RUN-658 (exit 101) · restored RUN-659 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 12 из 16 failed)**

### MUT-008 — type_field_name (начат)
### RUN-660 — MUT-008 baseline
- Время: 2026-10-24T11:10:50.919Z · длительность 7.1s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-660.log` (sha256 38eaef51bbbaff3e)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.93s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-661 — MUT-008 mutant
- Время: 2026-10-24T11:10:58.158Z · длительность 7.0s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-661.log` (sha256 c53580f25d15a0f9)

```text
test logs_reader_compact_transcript_exposes_truncated_fields ... FAILED
test logs_reader_errors_carry_the_path_and_file_problems ... FAILED
test logs_reader_minimal_line_and_defaults ... FAILED
test logs_reader_maps_known_and_unknown_enum_values ... FAILED
test logs_reader_handles_unterminated_final_line ... FAILED
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_latest_by_step_index_prefers_last_entry ... FAILED
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
thread 'logs_reader_compact_transcript_exposes_truncated_fields' (1452) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_errors_carry_the_path_and_file_problems' (1476) panicked at tests\logs_reader_test.rs:633:18:
thread 'logs_reader_minimal_line_and_defaults' (32184) panicked at tests\logs_reader_test.rs:362:53:
thread 'logs_reader_maps_known_and_unknown_enum_values' (31824) panicked at tests\logs_reader_test.rs:396:30:
thread 'logs_reader_handles_unterminated_final_line' (14796) panicked at tests\logs_reader_test.rs:455:60:
thread 'logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers' (2556) panicked at tests\logs_reader_test.rs:492:18:
thread 'logs_reader_root_transcript_exact_facts' (17828) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_latest_by_step_index_prefers_last_entry' (17532) panicked at tests\logs_reader_test.rs:660:35:
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (22544) panicked at tests\logs_reader_test.rs:424:30:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (20176) panicked at tests\logs_reader_test.rs:616:23:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (17604) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_transcripts_match_golden' (22852) panicked at tests\logs_reader_test.rs:96:65:
test result: FAILED. 4 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
ok: MissingField { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_30148_t_3\\t.jsonl", line_number: 1, field: "type" }
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (20176) panicked at tests\logs_reader_test.rs:616:23:
[1,2]: want NotObject, got Err(MissingField { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_30148_t_7\\t.jsonl", line_number: 1, field: "type" })
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (17604) panicked at tests\logs_reader_test.rs:96:65:
F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl: missing field 'type' in F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl at line 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (22852) panicked at tests\logs_reader_test.rs:96:65:
F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl: missing field 'type' in F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl at line 1
failures:
    logs_reader_compact_transcript_exposes_truncated_fields
    logs_reader_errors_carry_the_path_and_file_problems
    logs_reader_handles_unterminated_final_line
    logs_reader_latest_by_step_index_prefers_last_entry
    logs_reader_maps_known_and_unknown_enum_values
    logs_reader_minimal_line_and_defaults
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_agree_with_sqlite_decoder
    logs_reader_transcripts_match_golden
test result: FAILED. 4 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-662 — MUT-008 restored
- Время: 2026-10-24T11:11:05.275Z · длительность 6.9s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-662.log` (sha256 3a92cfdb3c11f408)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.73s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-008 — итог: type_field_name
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let type_val = map.get("type").ok_or` → `let type_val = map.get("type_mut").ok_or`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-660 (exit 0) · mutant RUN-661 (exit 101) · restored RUN-662 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 12 из 16 failed)**

### MUT-009 — status_field_name (начат)
### RUN-663 — MUT-009 baseline
- Время: 2026-10-24T11:11:12.561Z · длительность 7.4s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-663.log` (sha256 22f42c2471b03282)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.26s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-664 — MUT-009 mutant
- Время: 2026-10-24T11:11:20.137Z · длительность 7.2s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-664.log` (sha256 874350a1f33719bc)

```text
test logs_reader_compact_transcript_exposes_truncated_fields ... FAILED
test logs_reader_handles_unterminated_final_line ... FAILED
test logs_reader_errors_carry_the_path_and_file_problems ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_maps_known_and_unknown_enum_values ... FAILED
test logs_reader_latest_by_step_index_prefers_last_entry ... FAILED
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... FAILED
test logs_reader_minimal_line_and_defaults ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
thread 'logs_reader_compact_transcript_exposes_truncated_fields' (5984) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_handles_unterminated_final_line' (19284) panicked at tests\logs_reader_test.rs:455:60:
thread 'logs_reader_errors_carry_the_path_and_file_problems' (7468) panicked at tests\logs_reader_test.rs:633:18:
thread 'logs_reader_root_transcript_exact_facts' (30096) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_maps_known_and_unknown_enum_values' (19036) panicked at tests\logs_reader_test.rs:396:30:
thread 'logs_reader_latest_by_step_index_prefers_last_entry' (19088) panicked at tests\logs_reader_test.rs:660:35:
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (30972) panicked at tests\logs_reader_test.rs:424:30:
thread 'logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers' (26400) panicked at tests\logs_reader_test.rs:492:18:
thread 'logs_reader_minimal_line_and_defaults' (24540) panicked at tests\logs_reader_test.rs:362:53:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (23296) panicked at tests\logs_reader_test.rs:616:23:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (23748) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_transcripts_match_golden' (31776) panicked at tests\logs_reader_test.rs:96:65:
test result: FAILED. 4 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
ok: MissingField { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_17664_t_4\\t.jsonl", line_number: 1, field: "status" }
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (23296) panicked at tests\logs_reader_test.rs:616:23:
[1,2]: want NotObject, got Err(MissingField { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_17664_t_7\\t.jsonl", line_number: 1, field: "status" })
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (23748) panicked at tests\logs_reader_test.rs:96:65:
F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl: missing field 'status' in F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl at line 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (31776) panicked at tests\logs_reader_test.rs:96:65:
F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl: missing field 'status' in F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl at line 1
failures:
    logs_reader_compact_transcript_exposes_truncated_fields
    logs_reader_errors_carry_the_path_and_file_problems
    logs_reader_handles_unterminated_final_line
    logs_reader_latest_by_step_index_prefers_last_entry
    logs_reader_maps_known_and_unknown_enum_values
    logs_reader_minimal_line_and_defaults
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_agree_with_sqlite_decoder
    logs_reader_transcripts_match_golden
test result: FAILED. 4 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-665 — MUT-009 restored
- Время: 2026-10-24T11:11:27.446Z · длительность 7.1s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-665.log` (sha256 3f2792054b5e90be)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.94s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-009 — итог: status_field_name
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let status_val = map.get("status").ok_or` → `let status_val = map.get("status_mut").ok_or`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-663 (exit 0) · mutant RUN-664 (exit 101) · restored RUN-665 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 12 из 16 failed)**

### MUT-010 — created_at_field_name (начат)
### RUN-666 — MUT-010 baseline
- Время: 2026-10-24T11:11:34.936Z · длительность 7.2s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-666.log` (sha256 7b2e14a7e22eaba8)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.99s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-667 — MUT-010 mutant
- Время: 2026-10-24T11:11:42.194Z · длительность 6.9s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-667.log` (sha256 13ef286e38809630)

```text
test logs_reader_compact_transcript_exposes_truncated_fields ... FAILED
test logs_reader_handles_unterminated_final_line ... FAILED
test logs_reader_errors_carry_the_path_and_file_problems ... FAILED
test logs_reader_maps_known_and_unknown_enum_values ... FAILED
test logs_reader_minimal_line_and_defaults ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_latest_by_step_index_prefers_last_entry ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
thread 'logs_reader_compact_transcript_exposes_truncated_fields' (11276) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_handles_unterminated_final_line' (32532) panicked at tests\logs_reader_test.rs:455:60:
thread 'logs_reader_errors_carry_the_path_and_file_problems' (20064) panicked at tests\logs_reader_test.rs:633:18:
thread 'logs_reader_maps_known_and_unknown_enum_values' (23696) panicked at tests\logs_reader_test.rs:396:30:
thread 'logs_reader_minimal_line_and_defaults' (31988) panicked at tests\logs_reader_test.rs:362:53:
thread 'logs_reader_root_transcript_exact_facts' (20152) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (32584) panicked at tests\logs_reader_test.rs:424:30:
thread 'logs_reader_latest_by_step_index_prefers_last_entry' (17676) panicked at tests\logs_reader_test.rs:660:35:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (2316) panicked at tests\logs_reader_test.rs:616:23:
thread 'logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers' (1688) panicked at tests\logs_reader_test.rs:492:18:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (32140) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_transcripts_match_golden' (7964) panicked at tests\logs_reader_test.rs:96:65:
test result: FAILED. 4 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
[1,2]: want NotObject, got Err(MissingField { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_22480_t_7\\t.jsonl", line_number: 1, field: "created_at" })
---- logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers stdout ----
thread 'logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers' (1688) panicked at tests\logs_reader_test.rs:492:18:
Err(MissingField { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_22480_t_6\\t.jsonl", line_number: 1, field: "created_at" })
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (32140) panicked at tests\logs_reader_test.rs:96:65:
F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl: missing field 'created_at' in F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl at line 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (7964) panicked at tests\logs_reader_test.rs:96:65:
F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl: missing field 'created_at' in F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl at line 1
failures:
    logs_reader_compact_transcript_exposes_truncated_fields
    logs_reader_errors_carry_the_path_and_file_problems
    logs_reader_handles_unterminated_final_line
    logs_reader_latest_by_step_index_prefers_last_entry
    logs_reader_maps_known_and_unknown_enum_values
    logs_reader_minimal_line_and_defaults
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_agree_with_sqlite_decoder
    logs_reader_transcripts_match_golden
test result: FAILED. 4 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-668 — MUT-010 restored
- Время: 2026-10-24T11:11:49.226Z · длительность 7.1s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-668.log` (sha256 10fa2c967aedf87f)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.91s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-010 — итог: created_at_field_name
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let created_at_val = map.get("created_at").ok_or` → `let created_at_val = map.get("created_at_mut").ok_or`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-666 (exit 0) · mutant RUN-667 (exit 101) · restored RUN-668 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 12 из 16 failed)**

### MUT-011 — content_field_name (начат)
### RUN-669 — MUT-011 baseline
- Время: 2026-10-24T11:11:56.649Z · длительность 6.8s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-669.log` (sha256 d3e01a82d84004e1)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.60s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-670 — MUT-011 mutant
- Время: 2026-10-24T11:12:03.553Z · длительность 6.9s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-670.log` (sha256 7bf2b339588a3535)

```text
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_compact_transcript_exposes_truncated_fields ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (27756) panicked at tests\logs_reader_test.rs:426:5:
thread 'logs_reader_root_transcript_exact_facts' (14572) panicked at tests\logs_reader_test.rs:256:35:
thread 'logs_reader_compact_transcript_exposes_truncated_fields' (7768) panicked at tests\logs_reader_test.rs:313:43:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (14132) panicked at tests\logs_reader_test.rs:228:17:
thread 'logs_reader_transcripts_match_golden' (20968) panicked at tests\logs_reader_test.rs:173:13:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (20356) panicked at tests\logs_reader_test.rs:616:23:
{"content":null,"created_at":"t","source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("content"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
test result: FAILED. 10 passed; 6 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
thread 'logs_reader_root_transcript_exact_facts' (14572) panicked at tests\logs_reader_test.rs:256:35:
called `Option::unwrap()` on a `None` value
---- logs_reader_compact_transcript_exposes_truncated_fields stdout ----
thread 'logs_reader_compact_transcript_exposes_truncated_fields' (7768) panicked at tests\logs_reader_test.rs:313:43:
called `Option::unwrap()` on a `None` value
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (14132) panicked at tests\logs_reader_test.rs:228:17:
1641be95-b9a3-48c2-8b8f-2b57efce3ab5 step 2: result text
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (20968) panicked at tests\logs_reader_test.rs:173:13:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl line 1 content
  left: Object {"bytes": Number(450), "chars": Number(450), "head": String("The following is a <SYSTEM_MESSAGE> not "), "tail": String("se 2-sentence summary.\n</SYSTEM_MESSAGE>")}
 right: Null
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (20356) panicked at tests\logs_reader_test.rs:616:23:
{"content":null,"created_at":"t","source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("content"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
failures:
    logs_reader_compact_transcript_exposes_truncated_fields
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_agree_with_sqlite_decoder
    logs_reader_transcripts_match_golden
test result: FAILED. 10 passed; 6 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-671 — MUT-011 restored
- Время: 2026-10-24T11:12:10.560Z · длительность 7.0s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-671.log` (sha256 276270d0011e1d50)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.85s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test logs_reader_transcripts_match_golden ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-011 — итог: content_field_name
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let content = match map.get("content") {` → `let content = match map.get("content_mut") {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-669 (exit 0) · mutant RUN-670 (exit 101) · restored RUN-671 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 6 из 16 failed)**

### MUT-012 — thinking_field_name (начат)
### RUN-672 — MUT-012 baseline
- Время: 2026-10-24T11:12:17.934Z · длительность 6.8s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-672.log` (sha256 dabd5632dff2e8d9)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.66s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-673 — MUT-012 mutant
- Время: 2026-10-24T11:12:24.900Z · длительность 6.9s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-673.log` (sha256 de500735bf2a01f6)

```text
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (23116) panicked at tests\logs_reader_test.rs:427:5:
thread 'logs_reader_root_transcript_exact_facts' (6776) panicked at tests\logs_reader_test.rs:294:39:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (12760) panicked at tests\logs_reader_test.rs:215:17:
thread 'logs_reader_transcripts_match_golden' (6668) panicked at tests\logs_reader_test.rs:174:13:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (12420) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","source":"MODEL","status":"DONE","step_index":4,"thinking":[],"type":"GENERIC"}: want Type("thinking"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_root_transcript_exact_facts stdout ----
thread 'logs_reader_root_transcript_exact_facts' (6776) panicked at tests\logs_reader_test.rs:294:39:
called `Option::unwrap()` on a `None` value
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (12760) panicked at tests\logs_reader_test.rs:215:17:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5 step 1: thoughts
  left: None
 right: Some("Initiating the audit by checking the Git repository status. The goal is to determine the current branch and assess for any uncommitted changes or discrepancies in the working directory relative to the index.\n\n\n")
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (6668) panicked at tests\logs_reader_test.rs:174:13:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl line 2 thinking
  left: Object {"bytes": Number(210), "chars": Number(210), "head": String("Initiating the audit by checking the Git"), "tail": String("king directory relative to the index.\n\n\n")}
 right: Null
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (12420) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","source":"MODEL","status":"DONE","step_index":4,"thinking":[],"type":"GENERIC"}: want Type("thinking"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
failures:
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_agree_with_sqlite_decoder
    logs_reader_transcripts_match_golden
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-674 — MUT-012 restored
- Время: 2026-10-24T11:12:31.941Z · длительность 7.0s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-674.log` (sha256 2ee0293e638cf656)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.79s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-012 — итог: thinking_field_name
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let thinking = match map.get("thinking") {` → `let thinking = match map.get("thinking_mut") {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-672 (exit 0) · mutant RUN-673 (exit 101) · restored RUN-674 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 16 failed)**

### MUT-013 — input_tokens_field_name (начат)
### RUN-675 — MUT-013 baseline
- Время: 2026-10-24T11:12:39.259Z · длительность 6.8s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-675.log` (sha256 e0d48a865eb34eaf)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.64s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-676 — MUT-013 mutant
- Время: 2026-10-24T11:12:46.170Z · длительность 7.2s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-676.log` (sha256 3bbeb54988ce735a)

```text
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (29968) panicked at tests\logs_reader_test.rs:429:5:
thread 'logs_reader_root_transcript_exact_facts' (26672) panicked at tests\logs_reader_test.rs:261:5:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (4080) panicked at tests\logs_reader_test.rs:222:17:
thread 'logs_reader_transcripts_match_golden' (16320) panicked at tests\logs_reader_test.rs:179:13:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (18504) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","input_tokens":-1,"source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("input_tokens"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_root_transcript_exact_facts stdout ----
thread 'logs_reader_root_transcript_exact_facts' (26672) panicked at tests\logs_reader_test.rs:261:5:
assertion `left == right` failed
  left: (None, Some(0), Some(1500))
 right: (Some(25223), Some(0), Some(1500))
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (4080) panicked at tests\logs_reader_test.rs:222:17:
1641be95-b9a3-48c2-8b8f-2b57efce3ab5 step 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (16320) panicked at tests\logs_reader_test.rs:179:13:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl line 2
  left: Number(18322)
 right: Null
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (18504) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","input_tokens":-1,"source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("input_tokens"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
failures:
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_agree_with_sqlite_decoder
    logs_reader_transcripts_match_golden
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-677 — MUT-013 restored
- Время: 2026-10-24T11:12:53.498Z · длительность 7.2s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-677.log` (sha256 7512e3815b12245f)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.00s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-013 — итог: input_tokens_field_name
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let input_tokens = match map.get("input_tokens") {` → `let input_tokens = match map.get("input_tokens_mut") {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-675 (exit 0) · mutant RUN-676 (exit 101) · restored RUN-677 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 16 failed)**

### MUT-014 — cache_read_tokens_field_name (начат)
### RUN-678 — MUT-014 baseline
- Время: 2026-10-24T11:13:01.029Z · длительность 6.8s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-678.log` (sha256 19877a4d21822e58)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.61s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-679 — MUT-014 mutant
- Время: 2026-10-24T11:13:07.917Z · длительность 7.0s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-679.log` (sha256 3570af5f472c59e1)

```text
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (27116) panicked at tests\logs_reader_test.rs:429:5:
thread 'logs_reader_root_transcript_exact_facts' (28420) panicked at tests\logs_reader_test.rs:261:5:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (14016) panicked at tests\logs_reader_test.rs:222:17:
thread 'logs_reader_transcripts_match_golden' (14824) panicked at tests\logs_reader_test.rs:180:13:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (31496) panicked at tests\logs_reader_test.rs:616:23:
{"cache_read_tokens":null,"created_at":"t","source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("cache_read_tokens"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_root_transcript_exact_facts stdout ----
thread 'logs_reader_root_transcript_exact_facts' (28420) panicked at tests\logs_reader_test.rs:261:5:
assertion `left == right` failed
  left: (Some(25223), None, Some(1500))
 right: (Some(25223), Some(0), Some(1500))
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (14016) panicked at tests\logs_reader_test.rs:222:17:
1641be95-b9a3-48c2-8b8f-2b57efce3ab5 step 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (14824) panicked at tests\logs_reader_test.rs:180:13:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl line 2
  left: Number(0)
 right: Null
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (31496) panicked at tests\logs_reader_test.rs:616:23:
{"cache_read_tokens":null,"created_at":"t","source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("cache_read_tokens"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
failures:
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_agree_with_sqlite_decoder
    logs_reader_transcripts_match_golden
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-680 — MUT-014 restored
- Время: 2026-10-24T11:13:15.018Z · длительность 7.8s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-680.log` (sha256 7affed76bb15040a)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.67s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-014 — итог: cache_read_tokens_field_name
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let cache_read_tokens = match map.get("cache_read_tokens") {` → `let cache_read_tokens = match map.get("cache_read_tokens_mut") {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-678 (exit 0) · mutant RUN-679 (exit 101) · restored RUN-680 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 16 failed)**

### MUT-015 — output_tokens_field_name (начат)
### RUN-681 — MUT-015 baseline
- Время: 2026-10-24T11:13:23.200Z · длительность 7.0s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-681.log` (sha256 de0fa9d21e36e651)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.81s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-682 — MUT-015 mutant
- Время: 2026-10-24T11:13:30.285Z · длительность 6.9s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-682.log` (sha256 af1a3035c04308df)

```text
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (30788) panicked at tests\logs_reader_test.rs:429:5:
thread 'logs_reader_root_transcript_exact_facts' (18124) panicked at tests\logs_reader_test.rs:261:5:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (30316) panicked at tests\logs_reader_test.rs:222:17:
thread 'logs_reader_transcripts_match_golden' (30600) panicked at tests\logs_reader_test.rs:181:13:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (5084) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","output_tokens":-5,"source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("output_tokens"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_root_transcript_exact_facts stdout ----
thread 'logs_reader_root_transcript_exact_facts' (18124) panicked at tests\logs_reader_test.rs:261:5:
assertion `left == right` failed
  left: (Some(25223), Some(0), None)
 right: (Some(25223), Some(0), Some(1500))
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (30316) panicked at tests\logs_reader_test.rs:222:17:
1641be95-b9a3-48c2-8b8f-2b57efce3ab5 step 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (30600) panicked at tests\logs_reader_test.rs:181:13:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl line 2
  left: Number(407)
 right: Null
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (5084) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","output_tokens":-5,"source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("output_tokens"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
failures:
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_agree_with_sqlite_decoder
    logs_reader_transcripts_match_golden
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-683 — MUT-015 restored
- Время: 2026-10-24T11:13:37.243Z · длительность 7.2s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-683.log` (sha256 9063430e4412aca5)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.01s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
```

### MUT-015 — итог: output_tokens_field_name
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let output_tokens = match map.get("output_tokens") {` → `let output_tokens = match map.get("output_tokens_mut") {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-681 (exit 0) · mutant RUN-682 (exit 101) · restored RUN-683 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 16 failed)**

### MUT-016 — error_field_name (начат)
### RUN-684 — MUT-016 baseline
- Время: 2026-10-24T11:13:44.872Z · длительность 6.9s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-684.log` (sha256 4c8d622d22b6469f)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.73s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-685 — MUT-016 mutant
- Время: 2026-10-24T11:13:51.874Z · длительность 7.0s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-685.log` (sha256 c5e1314cf07e6e35)

```text
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (31820) panicked at tests\logs_reader_test.rs:428:5:
thread 'logs_reader_root_transcript_exact_facts' (18132) panicked at tests\logs_reader_test.rs:250:9:
thread 'logs_reader_transcripts_match_golden' (31248) panicked at tests\logs_reader_test.rs:175:13:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (11244) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","error":{},"source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("error"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
test result: FAILED. 12 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
failures:
---- logs_reader_reads_all_optional_fields_and_ignores_unknown_keys stdout ----
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (31820) panicked at tests\logs_reader_test.rs:428:5:
assertion `left == right` failed
  left: None
 right: Some("err")
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_root_transcript_exact_facts stdout ----
thread 'logs_reader_root_transcript_exact_facts' (18132) panicked at tests\logs_reader_test.rs:250:9:
step 53
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (31248) panicked at tests\logs_reader_test.rs:175:13:
assertion `left == right` failed: 7363ff4a-5f34-40b5-85c8-0b899c254816/.system_generated/logs/transcript.jsonl line 54 error
  left: Object {"bytes": Number(310), "chars": Number(310), "head": String("Failed to fetch document content at http"), "tail": String("cp: lookup example.invalid: no such host")}
 right: Null
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (11244) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","error":{},"source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("error"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
failures:
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_match_golden
test result: FAILED. 12 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-686 — MUT-016 restored
- Время: 2026-10-24T11:13:59.023Z · длительность 7.6s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-686.log` (sha256 a64d10b0b46727dd)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.43s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-016 — итог: error_field_name
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let error = match map.get("error") {` → `let error = match map.get("error_mut") {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-684 (exit 0) · mutant RUN-685 (exit 101) · restored RUN-686 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 16 failed)**

### MUT-017 — tool_calls_field_name (начат)
### RUN-687 — MUT-017 baseline
- Время: 2026-10-24T11:14:07.219Z · длительность 7.5s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-687.log` (sha256 9604cd28f144cca3)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.26s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-688 — MUT-017 mutant
- Время: 2026-10-24T11:14:14.827Z · длительность 8.2s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-688.log` (sha256 9d2460c0fd54790c)

```text
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (4284) panicked at tests\logs_reader_test.rs:430:5:
thread 'logs_reader_root_transcript_exact_facts' (30744) panicked at tests\logs_reader_test.rs:262:5:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (17688) panicked at tests\logs_reader_test.rs:217:17:
thread 'logs_reader_transcripts_match_golden' (32596) panicked at tests\logs_reader_test.rs:178:13:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (23460) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","source":"MODEL","status":"DONE","step_index":4,"tool_calls":{},"type":"GENERIC"}: want Type("tool_calls"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
thread 'logs_reader_root_transcript_exact_facts' (30744) panicked at tests\logs_reader_test.rs:262:5:
assertion `left == right` failed
  left: 0
 right: 2
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (17688) panicked at tests\logs_reader_test.rs:217:17:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5 step 1: calls
  left: 0
 right: 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (32596) panicked at tests\logs_reader_test.rs:178:13:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl line 2 tool_calls
  left: Array [Object {"args": Object {"CommandLine": String("git status"), "Cwd": String("f:\\AI\\Antigravity"), "IsDaemon": Bool(false), "WaitMsBeforeAsync": Number(5000), "toolAction": String("Checking git status"), "toolSummary": String("Git status check")}, "name": String("run_command")}]
 right: Array []
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (23460) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","source":"MODEL","status":"DONE","step_index":4,"tool_calls":{},"type":"GENERIC"}: want Type("tool_calls"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
failures:
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_agree_with_sqlite_decoder
    logs_reader_transcripts_match_golden
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-689 — MUT-017 restored
- Время: 2026-10-24T11:14:23.184Z · длительность 6.9s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-689.log` (sha256 4b5d08c6cbd1fa47)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.72s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-017 — итог: tool_calls_field_name
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let tool_calls = match map.get("tool_calls") {` → `let tool_calls = match map.get("tool_calls_mut") {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-687 (exit 0) · mutant RUN-688 (exit 101) · restored RUN-689 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 16 failed)**

### MUT-018 — media_field_name (начат)
### RUN-690 — MUT-018 baseline
- Время: 2026-10-24T11:14:30.465Z · длительность 6.7s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-690.log` (sha256 91f745882bb0d2ea)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.54s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-691 — MUT-018 mutant
- Время: 2026-10-24T11:14:37.268Z · длительность 6.7s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-691.log` (sha256 2804050cff1385f0)

```text
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (4324) panicked at tests\logs_reader_test.rs:433:5:
thread 'logs_reader_root_transcript_exact_facts' (31252) panicked at tests\logs_reader_test.rs:286:5:
thread 'logs_reader_transcripts_match_golden' (22448) panicked at tests\logs_reader_test.rs:184:13:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (30320) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","media":"x","source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("media"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
test result: FAILED. 12 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (4324) panicked at tests\logs_reader_test.rs:433:5:
assertion `left == right` failed
  left: 0
 right: 2
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_root_transcript_exact_facts stdout ----
thread 'logs_reader_root_transcript_exact_facts' (31252) panicked at tests\logs_reader_test.rs:286:5:
assertion `left == right` failed
  left: 0
 right: 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (22448) panicked at tests\logs_reader_test.rs:184:13:
assertion `left == right` failed: 7363ff4a-5f34-40b5-85c8-0b899c254816/.system_generated/logs/transcript.jsonl line 94 media
  left: Array [Object {"mime_type": String("image/png"), "uri": String("C:/Users/Admin/.gemini/antigravity/brain/7363ff4a-5f34-40b5-85c8-0b899c254816/.tempmediaStorage/media_1792278718148_11459fd1.png")}]
 right: Array []
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (30320) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","media":"x","source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("media"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
failures:
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_match_golden
test result: FAILED. 12 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-692 — MUT-018 restored
- Время: 2026-10-24T11:14:44.102Z · длительность 6.9s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-692.log` (sha256 3675500b19ca0575)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.72s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-018 — итог: media_field_name
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let media = match map.get("media") {` → `let media = match map.get("media_mut") {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-690 (exit 0) · mutant RUN-691 (exit 101) · restored RUN-692 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 16 failed)**

### MUT-019 — truncated_fields_field_name (начат)
### RUN-693 — MUT-019 baseline
- Время: 2026-10-24T11:14:51.342Z · длительность 6.8s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-693.log` (sha256 33f16e96831d85db)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.57s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-694 — MUT-019 mutant
- Время: 2026-10-24T11:14:58.215Z · длительность 7.1s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-694.log` (sha256 6ba71bbd1c48b549)

```text
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_compact_transcript_exposes_truncated_fields ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (32212) panicked at tests\logs_reader_test.rs:435:5:
thread 'logs_reader_compact_transcript_exposes_truncated_fields' (23704) panicked at tests\logs_reader_test.rs:309:5:
thread 'logs_reader_transcripts_match_golden' (23096) panicked at tests\logs_reader_test.rs:185:13:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (26520) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","source":"MODEL","status":"DONE","step_index":4,"truncated_fields":"content","type":"GENERIC"}: want Type("truncated_fields"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
test result: FAILED. 12 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (32212) panicked at tests\logs_reader_test.rs:435:5:
assertion `left == right` failed
  left: []
 right: ["content", "thinking"]
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_compact_transcript_exposes_truncated_fields stdout ----
thread 'logs_reader_compact_transcript_exposes_truncated_fields' (23704) panicked at tests\logs_reader_test.rs:309:5:
assertion `left == right` failed
  left: 0
 right: 8
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (23096) panicked at tests\logs_reader_test.rs:185:13:
assertion `left == right` failed: 7363ff4a-5f34-40b5-85c8-0b899c254816/.system_generated/logs/transcript.jsonl line 3
  left: Array [String("content")]
 right: Array []
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (26520) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","source":"MODEL","status":"DONE","step_index":4,"truncated_fields":"content","type":"GENERIC"}: want Type("truncated_fields"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
failures:
    logs_reader_compact_transcript_exposes_truncated_fields
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_transcripts_match_golden
test result: FAILED. 12 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-695 — MUT-019 restored
- Время: 2026-10-24T11:15:05.409Z · длительность 6.8s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-695.log` (sha256 fa18e5e0c56aa668)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.61s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
```

### MUT-019 — итог: truncated_fields_field_name
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let truncated_fields = match map.get("truncated_fields") {` → `let truncated_fields = match map.get("truncated_fields_mut") {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-693 (exit 0) · mutant RUN-694 (exit 101) · restored RUN-695 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 16 failed)**

### MUT-020 — user_explicit_mapping (начат)
### RUN-696 — MUT-020 baseline
- Время: 2026-10-24T11:15:12.616Z · длительность 7.1s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-696.log` (sha256 eecae77ae5d29ee9)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.92s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-697 — MUT-020 mutant
- Время: 2026-10-24T11:15:19.843Z · длительность 7.2s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-697.log` (sha256 dc34364257e46435)

```text
test logs_reader_maps_known_and_unknown_enum_values ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
thread 'logs_reader_maps_known_and_unknown_enum_values' (8548) panicked at tests\logs_reader_test.rs:397:5:
thread 'logs_reader_root_transcript_exact_facts' (20324) panicked at tests\logs_reader_test.rs:255:5:
thread 'logs_reader_transcripts_match_golden' (24812) panicked at tests\logs_reader_test.rs:169:13:
test result: FAILED. 13 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
failures:
---- logs_reader_maps_known_and_unknown_enum_values stdout ----
thread 'logs_reader_maps_known_and_unknown_enum_values' (8548) panicked at tests\logs_reader_test.rs:397:5:
assertion `left == right` failed
  left: Model
 right: UserExplicit
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_root_transcript_exact_facts stdout ----
thread 'logs_reader_root_transcript_exact_facts' (20324) panicked at tests\logs_reader_test.rs:255:5:
assertion `left == right` failed
  left: (Model, UserInput)
 right: (UserExplicit, UserInput)
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (24812) panicked at tests\logs_reader_test.rs:169:13:
assertion `left == right` failed: 7363ff4a-5f34-40b5-85c8-0b899c254816/.system_generated/logs/transcript.jsonl line 1
  left: String("USER_EXPLICIT")
 right: "MODEL"
failures:
    logs_reader_maps_known_and_unknown_enum_values
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_match_golden
test result: FAILED. 13 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-698 — MUT-020 restored
- Время: 2026-10-24T11:15:27.144Z · длительность 7.3s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-698.log` (sha256 8e84e8ca0e4ca865)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.14s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-020 — итог: user_explicit_mapping
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `"USER_EXPLICIT" => TranscriptSource::UserExplicit,` → `"USER_EXPLICIT" => TranscriptSource::Model,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-696 (exit 0) · mutant RUN-697 (exit 101) · restored RUN-698 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 16 failed)**

### MUT-021 — planner_response_mapping (начат)
### RUN-699 — MUT-021 baseline
- Время: 2026-10-24T11:15:34.878Z · длительность 7.0s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-699.log` (sha256 e79bf06605644274)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.83s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-700 — MUT-021 mutant
- Время: 2026-10-24T11:15:41.960Z · длительность 6.9s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-700.log` (sha256 59153459e27b8dcc)

```text
test logs_reader_maps_known_and_unknown_enum_values ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
thread 'logs_reader_maps_known_and_unknown_enum_values' (30624) panicked at tests\logs_reader_test.rs:401:5:
thread 'logs_reader_root_transcript_exact_facts' (31952) panicked at tests\logs_reader_test.rs:260:5:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (7428) panicked at tests\logs_reader_test.rs:213:13:
thread 'logs_reader_transcripts_match_golden' (32036) panicked at tests\logs_reader_test.rs:170:13:
test result: FAILED. 12 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
  left: Generic
 right: PlannerResponse
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_root_transcript_exact_facts stdout ----
thread 'logs_reader_root_transcript_exact_facts' (31952) panicked at tests\logs_reader_test.rs:260:5:
assertion `left == right` failed
  left: Generic
 right: PlannerResponse
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (7428) panicked at tests\logs_reader_test.rs:213:13:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5 step 1
  left: Generic
 right: PlannerResponse
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (32036) panicked at tests\logs_reader_test.rs:170:13:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl line 2
  left: String("PLANNER_RESPONSE")
 right: "GENERIC"
failures:
    logs_reader_maps_known_and_unknown_enum_values
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_agree_with_sqlite_decoder
    logs_reader_transcripts_match_golden
test result: FAILED. 12 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-701 — MUT-021 restored
- Время: 2026-10-24T11:15:48.984Z · длительность 7.1s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-701.log` (sha256 c95985ae70df6f88)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.93s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
```

### MUT-021 — итог: planner_response_mapping
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `"PLANNER_RESPONSE" => TranscriptStepType::PlannerResponse,` → `"PLANNER_RESPONSE" => TranscriptStepType::Generic,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-699 (exit 0) · mutant RUN-700 (exit 101) · restored RUN-701 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 16 failed)**

### MUT-022 — status_done_mapping (начат)
### RUN-702 — MUT-022 baseline
- Время: 2026-10-24T11:15:56.436Z · длительность 6.8s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-702.log` (sha256 d7ca17f9f0c80535)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.66s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-703 — MUT-022 mutant
- Время: 2026-10-24T11:16:03.376Z · длительность 7.2s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-703.log` (sha256 a9b08019cfa5e9ec)

```text
test logs_reader_maps_known_and_unknown_enum_values ... FAILED
test logs_reader_minimal_line_and_defaults ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
thread 'logs_reader_maps_known_and_unknown_enum_values' (21936) panicked at tests\logs_reader_test.rs:399:5:
thread 'logs_reader_minimal_line_and_defaults' (22088) panicked at tests\logs_reader_test.rs:369:5:
thread 'logs_reader_root_transcript_exact_facts' (28876) panicked at tests\logs_reader_test.rs:240:5:
thread 'logs_reader_transcripts_match_golden' (10232) panicked at tests\logs_reader_test.rs:171:13:
test result: FAILED. 12 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
  left: Running
 right: Done
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_minimal_line_and_defaults stdout ----
thread 'logs_reader_minimal_line_and_defaults' (22088) panicked at tests\logs_reader_test.rs:369:5:
assertion `left == right` failed
  left: Running
 right: Done
---- logs_reader_root_transcript_exact_facts stdout ----
thread 'logs_reader_root_transcript_exact_facts' (28876) panicked at tests\logs_reader_test.rs:240:5:
assertion `left == right` failed
  left: 0
 right: 92
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (10232) panicked at tests\logs_reader_test.rs:171:13:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl line 1
  left: String("DONE")
 right: "RUNNING"
failures:
    logs_reader_maps_known_and_unknown_enum_values
    logs_reader_minimal_line_and_defaults
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_match_golden
test result: FAILED. 12 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-704 — MUT-022 restored
- Время: 2026-10-24T11:16:10.621Z · длительность 7.1s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-704.log` (sha256 14b439aea5b15235)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.98s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-022 — итог: status_done_mapping
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `"DONE" => TranscriptStatus::Done,` → `"DONE" => TranscriptStatus::Running,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-702 (exit 0) · mutant RUN-703 (exit 101) · restored RUN-704 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 16 failed)**

### MUT-023 — task_prefix_check (начат)
### RUN-705 — MUT-023 baseline
- Время: 2026-10-24T11:16:18.083Z · длительность 7.3s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-705.log` (sha256 8e102e5b70e7f60e)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.16s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-706 — MUT-023 mutant
- Время: 2026-10-24T11:16:25.524Z · длительность 7.8s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-706.log` (sha256 10fbbf422c614168)

```text
test logs_reader_task_logs_match_real_files ... FAILED
test logs_reader_task_logs_names_and_contents ... FAILED
test logs_reader_task_logs_reject_unexpected_entries ... FAILED
thread 'logs_reader_task_logs_match_real_files' (21552) panicked at tests\logs_reader_test.rs:329:56:
thread 'logs_reader_task_logs_names_and_contents' (29240) panicked at tests\logs_reader_test.rs:682:47:
thread 'logs_reader_task_logs_reject_unexpected_entries' (21228) panicked at tests\logs_reader_test.rs:710:17:
test result: FAILED. 13 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
failures:
---- logs_reader_task_logs_match_real_files stdout ----
thread 'logs_reader_task_logs_match_real_files' (21552) panicked at tests\logs_reader_test.rs:329:56:
tasks: InvalidTaskLogFileName { path: "F:\\AI\\Antigravity\\tests\\fixtures/antigravity_logs\\7363ff4a-5f34-40b5-85c8-0b899c254816\\.system_generated/tasks", file_name: "task-51.log" }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_task_logs_names_and_contents stdout ----
thread 'logs_reader_task_logs_names_and_contents' (29240) panicked at tests\logs_reader_test.rs:682:47:
ok: InvalidTaskLogFileName { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_25440_tasks_14", file_name: "task-0.log" }
---- logs_reader_task_logs_reject_unexpected_entries stdout ----
thread 'logs_reader_task_logs_reject_unexpected_entries' (21228) panicked at tests\logs_reader_test.rs:710:17:
assertion `left == right` failed
  left: "task-1.log"
 right: "task-a.log"
failures:
    logs_reader_task_logs_match_real_files
    logs_reader_task_logs_names_and_contents
    logs_reader_task_logs_reject_unexpected_entries
test result: FAILED. 13 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-707 — MUT-023 restored
- Время: 2026-10-24T11:16:33.404Z · длительность 6.9s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-707.log` (sha256 cedf33a7db8211ad)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.75s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-023 — итог: task_prefix_check
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `if !file_name.starts_with("task-") || !file_name.ends_with(".log") {` → `if !file_name.starts_with("task_") || !file_name.ends_with(".log") {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-705 (exit 0) · mutant RUN-706 (exit 101) · restored RUN-707 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 16 failed)**

### MUT-024 — task_slice_indices (начат)
### RUN-708 — MUT-024 baseline
- Время: 2026-10-24T11:16:40.660Z · длительность 7.0s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-708.log` (sha256 3b4c1364368abb0a)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.87s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-709 — MUT-024 mutant
- Время: 2026-10-24T11:16:47.811Z · длительность 7.1s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-709.log` (sha256 05132088b522f655)

```text
test logs_reader_task_logs_match_real_files ... FAILED
test logs_reader_task_logs_reject_unexpected_entries ... FAILED
test logs_reader_task_logs_names_and_contents ... FAILED
thread 'logs_reader_task_logs_match_real_files' (12712) panicked at tests\logs_reader_test.rs:329:56:
thread 'logs_reader_task_logs_reject_unexpected_entries' (7372) panicked at tests\logs_reader_test.rs:710:17:
thread 'logs_reader_task_logs_names_and_contents' (32060) panicked at tests\logs_reader_test.rs:682:47:
test result: FAILED. 13 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
failures:
---- logs_reader_task_logs_match_real_files stdout ----
thread 'logs_reader_task_logs_match_real_files' (12712) panicked at tests\logs_reader_test.rs:329:56:
tasks: InvalidTaskLogFileName { path: "F:\\AI\\Antigravity\\tests\\fixtures/antigravity_logs\\7363ff4a-5f34-40b5-85c8-0b899c254816\\.system_generated/tasks", file_name: "task-51.log" }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_task_logs_reject_unexpected_entries stdout ----
thread 'logs_reader_task_logs_reject_unexpected_entries' (7372) panicked at tests\logs_reader_test.rs:710:17:
assertion `left == right` failed
  left: "task-1.log"
 right: "task-a.log"
---- logs_reader_task_logs_names_and_contents stdout ----
thread 'logs_reader_task_logs_names_and_contents' (32060) panicked at tests\logs_reader_test.rs:682:47:
ok: InvalidTaskLogFileName { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_5472_tasks_12", file_name: "task-0.log" }
failures:
    logs_reader_task_logs_match_real_files
    logs_reader_task_logs_names_and_contents
    logs_reader_task_logs_reject_unexpected_entries
test result: FAILED. 13 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-710 — MUT-024 restored
- Время: 2026-10-24T11:16:55.031Z · длительность 7.0s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-710.log` (sha256 cc51754397f2a9c8)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.82s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-024 — итог: task_slice_indices
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let inner = &file_name[5..file_name.len() - 4];` → `let inner = &file_name[4..file_name.len() - 4];`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-708 (exit 0) · mutant RUN-709 (exit 101) · restored RUN-710 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 16 failed)**

### MUT-025 — strict_task_num_leading_zero (начат)
### RUN-711 — MUT-025 baseline
- Время: 2026-10-24T11:17:02.380Z · длительность 6.9s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-711.log` (sha256 c9f5416e0e3041b2)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.74s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-712 — MUT-025 mutant
- Время: 2026-10-24T11:17:09.392Z · длительность 7.1s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-712.log` (sha256 62343848d4c72fcd)

```text
test logs_reader_task_logs_reject_unexpected_entries ... FAILED
thread 'logs_reader_task_logs_reject_unexpected_entries' (8648) panicked at tests\logs_reader_test.rs:713:22:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_reject_unexpected_entries ... FAILED
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
failures:
---- logs_reader_task_logs_reject_unexpected_entries stdout ----
thread 'logs_reader_task_logs_reject_unexpected_entries' (8648) panicked at tests\logs_reader_test.rs:713:22:
task-01.log: Ok({1: TaskLogFile { origin: SubagentTaskLog, task_step_idx: 1, file_name: "task-1.log", content: "ok", byte_len: 2 }})
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    logs_reader_task_logs_reject_unexpected_entries
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-713 — MUT-025 restored
- Время: 2026-10-24T11:17:16.543Z · длительность 7.0s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-713.log` (sha256 dfcaa60673e6526b)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.83s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
```

### MUT-025 — итог: strict_task_num_leading_zero
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `if num_str.starts_with('0') && num_str.len() > 1 {` → `if num_str.starts_with('0') && num_str.len() > 10 {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-711 (exit 0) · mutant RUN-712 (exit 101) · restored RUN-713 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-026 — latest_by_step_index_prefers_first (начат)
### RUN-714 — MUT-026 baseline
- Время: 2026-10-24T11:17:23.913Z · длительность 6.8s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-714.log` (sha256 d9d373261b051446)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.64s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-715 — MUT-026 mutant
- Время: 2026-10-24T11:17:30.839Z · длительность 7.1s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-715.log` (sha256 33d8dc88565e918d)

```text
test logs_reader_latest_by_step_index_prefers_last_entry ... FAILED
thread 'logs_reader_latest_by_step_index_prefers_last_entry' (18360) panicked at tests\logs_reader_test.rs:664:5:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
failures:
---- logs_reader_latest_by_step_index_prefers_last_entry stdout ----
thread 'logs_reader_latest_by_step_index_prefers_last_entry' (18360) panicked at tests\logs_reader_test.rs:664:5:
assertion `left == right` failed
  left: "a"
 right: "d"
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    logs_reader_latest_by_step_index_prefers_last_entry
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-716 — MUT-026 restored
- Время: 2026-10-24T11:17:38.043Z · длительность 7.1s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-716.log` (sha256 cfdd088f8a0f4373)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.95s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-026 — итог: latest_by_step_index_prefers_first
- HEAD: `fe4d2e5`
- blob: `157b3f493ccd71625fc7b44b918313717393b952`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `map.insert(entry.step_index, entry);` → `map.entry(entry.step_index).or_insert(entry);`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-714 (exit 0) · mutant RUN-715 (exit 101) · restored RUN-716 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### RUN-717 — capture UNIT_RESULTS.md
- Время: 2026-10-24T11:17:49.464Z · длительность 3.4s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-717.log` (sha256 3b76dd17e3d61e90)

```text
 Test Files  5 passed (5)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ src/App.test.tsx (10 tests) 340ms
 Test Files  5 passed (5)
      Tests  26 passed (26)
   Start at  13:17:50
   Duration  2.25s (transform 237ms, setup 0ms, collect 707ms, tests 360ms, environment 1.21s, prepare 868ms)
```

### RUN-718 — step-1.5 verify solo
- Время: 2026-10-24T11:17:58.042Z · длительность 0.1s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --solo`
- Код выхода: **2**
- Полный вывод: `artifacts/test-evidence/runs/RUN-718.log` (sha256 dc1e3ccf23f72812)

```text
[verify] не задан --base
usage: node scripts/verify_task.mjs --base <SHA> [--head <SHA>] [--solo] [--json]
```

### RUN-719 — step-1.5 verify solo
- Время: 2026-10-24T11:18:04.714Z · длительность 0.5s
- HEAD: `fe4d2e5` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 5618013 --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-719.log` (sha256 44b5e1cbccfe60e2)

```text
Задача 5618013..fe4d2e5 · последний коммит с кодом fe4d2e5 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-717 на fe4d2e5: 26 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-717 на fe4d2e5: 26 passed, 0 failed
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 85
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
~ изменённых файлов кода для мутаций нет
TASK DONE
```

