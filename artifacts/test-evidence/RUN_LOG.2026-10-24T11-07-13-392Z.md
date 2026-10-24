# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-10-24T06:19:11.242Z, HEAD `5618013`

### RUN-546 — step-1.5 cargo check --tests
- Время: 2026-10-24T06:21:38.769Z · длительность 3.7s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo check --manifest-path src-tauri/Cargo.toml --tests`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-546.log` (sha256 236385e1abee793f)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 3.59s
```

### RUN-547 — step-1.5 cargo test
- Время: 2026-10-24T06:21:52.459Z · длительность 19.3s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-547.log` (sha256 d597726d74646631)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test logs_reader_task_logs_reject_unexpected_entries ... FAILED
thread 'logs_reader_task_logs_reject_unexpected_entries' (27812) panicked at tests\logs_reader_test.rs:713:22:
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
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... FAILED
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
failures:
---- logs_reader_task_logs_reject_unexpected_entries stdout ----
thread 'logs_reader_task_logs_reject_unexpected_entries' (27812) panicked at tests\logs_reader_test.rs:713:22:
task-1.LOG: Ok({1: TaskLogFile { origin: SubagentTaskLog, task_step_idx: 1, file_name: "task-1.log", content: "x", byte_len: 1 }})
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    logs_reader_task_logs_reject_unexpected_entries
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-548 — step-1.5 cargo check
- Время: 2026-10-24T10:54:13.923Z · длительность 1.7s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo check --manifest-path src-tauri/Cargo.toml --tests`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-548.log` (sha256 5863b18a095b64b3)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 1.65s
```

### RUN-549 — step-1.5 cargo test
- Время: 2026-10-24T10:54:20.310Z · длительность 13.8s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-549.log` (sha256 91b654f991b82fed)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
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
test step_decoder_orphan_result_is_an_error ... ok
test step_decoder_keeps_unknown_tools_and_ignores_other_step_types ... ok
test step_decoder_pairs_by_call_id_not_by_position ... ok
test step_decoder_duplicate_ids_are_errors ... ok
test step_decoder_detects_mismatch_between_call_and_result ... ok
test step_decoder_reports_missing_and_empty_required_fields ... ok
test step_decoder_unpaired_call_has_no_result ... ok
test step_decoder_wraps_wire_errors_with_context ... ok
test step_decoder_validates_arguments_json ... ok
test step_decoder_root_file_calls_have_exact_paths_and_ranges ... ok
test step_decoder_multi_call_steps_pair_results_by_call_id ... ok
test step_decoder_real_session_without_some_result_steps_reports_none ... ok
test step_decoder_matches_golden_for_every_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-550 — step-1.5 npx tsc
- Время: 2026-10-24T10:54:40.459Z · длительность 2.0s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-550.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-551 — step-1.5 npm test
- Время: 2026-10-24T10:54:46.271Z · длительность 3.1s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-551.log` (sha256 b5e50dcd423d2bf3)

```text
 Test Files  5 passed (5)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 4ms
 ✓ tests/smoke.test.ts (8 tests) 7ms
 ✓ src/App.test.tsx (10 tests) 336ms
 Test Files  5 passed (5)
      Tests  26 passed (26)
   Start at  12:54:47
   Duration  2.07s (transform 185ms, setup 0ms, collect 573ms, tests 353ms, environment 1.13s, prepare 683ms)
```

### RUN-552 — step-1.5 npm run build
- Время: 2026-10-24T10:54:53.565Z · длительность 2.7s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-552.log` (sha256 d9133a2ea44ab0d6)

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
✓ built in 781ms
```

### MUT-001 — latest_by_step_index_prefers_first (начат)
### RUN-553 — MUT-001 baseline
- Время: 2026-10-24T10:56:17.130Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-553.log` (sha256 d9972bee27d5d3c3)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.81s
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

### RUN-554 — MUT-001 mutant
- Время: 2026-10-24T10:56:23.169Z · длительность 6.1s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-554.log` (sha256 af5c36a4be24bea5)

```text
test logs_reader_latest_by_step_index_prefers_last_entry ... FAILED
thread 'logs_reader_latest_by_step_index_prefers_last_entry' (32556) panicked at tests\logs_reader_test.rs:664:5:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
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
---- logs_reader_latest_by_step_index_prefers_last_entry stdout ----
thread 'logs_reader_latest_by_step_index_prefers_last_entry' (32556) panicked at tests\logs_reader_test.rs:664:5:
assertion `left == right` failed
  left: "a"
 right: "d"
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    logs_reader_latest_by_step_index_prefers_last_entry
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-555 — MUT-001 restored
- Время: 2026-10-24T10:56:29.384Z · длительность 6.1s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-555.log` (sha256 801f9be9a4323310)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.98s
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

### MUT-001 — итог: latest_by_step_index_prefers_first
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `map.insert(entry.step_index, entry);` → `map.entry(entry.step_index).or_insert(entry);`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-553 (exit 0) · mutant RUN-554 (exit 101) · restored RUN-555 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-002 — read_transcript_not_found_to_io (начат)
### RUN-556 — MUT-002 baseline
- Время: 2026-10-24T10:56:55.331Z · длительность 6.0s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-556.log` (sha256 2c977b2c7adce850)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.87s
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
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-557 — MUT-002 mutant
- Время: 2026-10-24T10:57:01.439Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-557.log` (sha256 3f54a220b2997491)

```text
test logs_reader_errors_carry_the_path_and_file_problems ... FAILED
thread 'logs_reader_errors_carry_the_path_and_file_problems' (22000) panicked at tests\logs_reader_test.rs:636:5:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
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
failures:
---- logs_reader_errors_carry_the_path_and_file_problems stdout ----
thread 'logs_reader_errors_carry_the_path_and_file_problems' (22000) panicked at tests\logs_reader_test.rs:636:5:
assertion `left == right` failed
  left: Err(Io { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_1256_paths_0\\nope.jsonl", detail: "not found mutated" })
 right: Err(NotFound { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_1256_paths_0\\nope.jsonl" })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    logs_reader_errors_carry_the_path_and_file_problems
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-558 — MUT-002 restored
- Время: 2026-10-24T10:57:07.474Z · длительность 6.0s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-558.log` (sha256 9cdac33224a5167b)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.87s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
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

### MUT-002 — итог: read_transcript_not_found_to_io
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `Err(LogsReaderError::NotFound { path: path_str })` → `Err(LogsReaderError::Io { path: path_str, detail: "not found mutated".into() })`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-556 (exit 0) · mutant RUN-557 (exit 101) · restored RUN-558 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-003 — read_transcript_io_to_not_found (начат)
### RUN-559 — MUT-003 baseline
- Время: 2026-10-24T10:57:13.769Z · длительность 5.8s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-559.log` (sha256 456d6bb59d072675)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.66s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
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
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-560 — MUT-003 mutant
- Время: 2026-10-24T10:57:19.647Z · длительность 6.0s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-560.log` (sha256 10b5c0051da75eee)

```text
test logs_reader_errors_carry_the_path_and_file_problems ... FAILED
thread 'logs_reader_errors_carry_the_path_and_file_problems' (14492) panicked at tests\logs_reader_test.rs:643:18:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
test logs_reader_error_display_exact ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... FAILED
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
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
failures:
---- logs_reader_errors_carry_the_path_and_file_problems stdout ----
thread 'logs_reader_errors_carry_the_path_and_file_problems' (14492) panicked at tests\logs_reader_test.rs:643:18:
Err(NotFound { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_31352_paths_0" })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    logs_reader_errors_carry_the_path_and_file_problems
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-561 — MUT-003 restored
- Время: 2026-10-24T10:57:25.727Z · длительность 6.0s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-561.log` (sha256 c4aa6a1cc3a8dac7)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.85s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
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

### MUT-003 — итог: read_transcript_io_to_not_found
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `Err(LogsReaderError::Io {
                    path: path_str,
                    detail: e.to_string(),
                })` → `Err(LogsReaderError::NotFound { path: path_str })`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-559 (exit 0) · mutant RUN-560 (exit 101) · restored RUN-561 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-004 — read_task_logs_not_found_to_io (начат)
### RUN-562 — MUT-004 baseline
- Время: 2026-10-24T10:57:31.999Z · длительность 5.7s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-562.log` (sha256 582362a8c54ff637)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.57s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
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
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### RUN-563 — MUT-004 mutant
- Время: 2026-10-24T10:57:37.794Z · длительность 6.1s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-563.log` (sha256 be685eb21be538b4)

```text
test logs_reader_task_logs_names_and_contents ... FAILED
test logs_reader_task_logs_match_real_files ... FAILED
thread 'logs_reader_task_logs_names_and_contents' (25912) panicked at tests\logs_reader_test.rs:693:62:
thread 'logs_reader_task_logs_match_real_files' (9064) panicked at tests\logs_reader_test.rs:353:55:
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
thread 'logs_reader_task_logs_names_and_contents' (25912) panicked at tests\logs_reader_test.rs:693:62:
ok: Io { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_31468_empty_26\\absent", detail: "not found mutated" }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_task_logs_match_real_files stdout ----
thread 'logs_reader_task_logs_match_real_files' (9064) panicked at tests\logs_reader_test.rs:353:55:
absent: Io { path: "F:\\AI\\Antigravity\\tests\\fixtures/antigravity_logs\\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\\.system_generated/tasks", detail: "not found mutated" }
failures:
    logs_reader_task_logs_match_real_files
    logs_reader_task_logs_names_and_contents
test result: FAILED. 14 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-564 — MUT-004 restored
- Время: 2026-10-24T10:57:43.994Z · длительность 6.0s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-564.log` (sha256 55839c1d0ff2c54e)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.83s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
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

### MUT-004 — итог: read_task_logs_not_found_to_io
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `if e.kind() == std::io::ErrorKind::NotFound {
                Ok(BTreeMap::new())
            } else` → `if e.kind() == std::io::ErrorKind::NotFound {
                Err(LogsReaderError::Io { path: dir_str.clone(), detail: "not found mutated".into() })
            } else`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-562 (exit 0) · mutant RUN-563 (exit 101) · restored RUN-564 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 16 failed)**

### MUT-005 — read_task_logs_io_to_ok (начат)
### RUN-565 — MUT-005 baseline
- Время: 2026-10-24T10:57:50.248Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-565.log` (sha256 cdf461a86272b8b1)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.77s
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

### RUN-566 — MUT-005 mutant
- Время: 2026-10-24T10:57:56.278Z · длительность 6.0s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-566.log` (sha256 5e0381eddbcb7922)

```text
test logs_reader_task_logs_reject_unexpected_entries ... FAILED
thread 'logs_reader_task_logs_reject_unexpected_entries' (1628) panicked at tests\logs_reader_test.rs:733:18:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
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
test logs_reader_task_logs_reject_unexpected_entries ... FAILED
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
failures:
---- logs_reader_task_logs_reject_unexpected_entries stdout ----
thread 'logs_reader_task_logs_reject_unexpected_entries' (1628) panicked at tests\logs_reader_test.rs:733:18:
Ok({})
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    logs_reader_task_logs_reject_unexpected_entries
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-567 — MUT-005 restored
- Время: 2026-10-24T10:58:02.389Z · длительность 6.0s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-567.log` (sha256 471ba0bdfa66c188)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.83s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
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

### MUT-005 — итог: read_task_logs_io_to_ok
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `Err(LogsReaderError::Io {
                    path: dir_str,
                    detail: e.to_string(),
                })` → `Ok(BTreeMap::new())`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-565 (exit 0) · mutant RUN-566 (exit 101) · restored RUN-567 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-006 — step_index_negative_boundary (начат)
### RUN-568 — MUT-006 baseline
- Время: 2026-10-24T10:58:08.638Z · длительность 5.8s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-568.log` (sha256 9322e580a2db375a)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.69s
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
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-569 — MUT-006 mutant
- Время: 2026-10-24T10:58:14.579Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-569.log` (sha256 000007e86d0aa05b)

```text
test logs_reader_compact_transcript_exposes_truncated_fields ... FAILED
test logs_reader_handles_unterminated_final_line ... FAILED
test logs_reader_errors_carry_the_path_and_file_problems ... FAILED
test logs_reader_minimal_line_and_defaults ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... FAILED
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
thread 'logs_reader_compact_transcript_exposes_truncated_fields' (28292) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_handles_unterminated_final_line' (20192) panicked at tests\logs_reader_test.rs:455:60:
thread 'logs_reader_errors_carry_the_path_and_file_problems' (22416) panicked at tests\logs_reader_test.rs:633:18:
thread 'logs_reader_minimal_line_and_defaults' (28064) panicked at tests\logs_reader_test.rs:362:53:
thread 'logs_reader_root_transcript_exact_facts' (30876) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers' (31576) panicked at tests\logs_reader_test.rs:492:18:
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (25820) panicked at tests\logs_reader_test.rs:437:102:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (31932) panicked at tests\logs_reader_test.rs:616:23:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (27600) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_transcripts_match_golden' (32660) panicked at tests\logs_reader_test.rs:96:65:
test result: FAILED. 6 passed; 10 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
---- logs_reader_reads_all_optional_fields_and_ignores_unknown_keys stdout ----
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (25820) panicked at tests\logs_reader_test.rs:437:102:
called `Result::unwrap()` on an `Err` value: NegativeStepIndex { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_28432_t_7\\t.jsonl", line_number: 1, step_index: 0 }
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (31932) panicked at tests\logs_reader_test.rs:616:23:
[1,2]: want NotObject, got Err(NegativeStepIndex { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_28432_t_9\\t.jsonl", line_number: 1, step_index: 0 })
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (27600) panicked at tests\logs_reader_test.rs:96:65:
F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl: negative step_index 0 in F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl at line 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (32660) panicked at tests\logs_reader_test.rs:96:65:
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
test result: FAILED. 6 passed; 10 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-570 — MUT-006 restored
- Время: 2026-10-24T10:58:20.583Z · длительность 6.0s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-570.log` (sha256 b21334d0891566bf)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.81s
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
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-006 — итог: step_index_negative_boundary
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `if i < 0 {` → `if i <= 0 {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-568 (exit 0) · mutant RUN-569 (exit 101) · restored RUN-570 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 10 из 16 failed)**

### MUT-007 — step_index_field_name (начат)
### RUN-571 — MUT-007 baseline
- Время: 2026-10-24T10:58:26.823Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-571.log` (sha256 9f2b549ab445bda1)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.71s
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
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-572 — MUT-007 mutant
- Время: 2026-10-24T10:58:32.768Z · длительность 5.8s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-572.log` (sha256 8f9b5fa9dab82a52)

```text
test logs_reader_compact_transcript_exposes_truncated_fields ... FAILED
test logs_reader_errors_carry_the_path_and_file_problems ... FAILED
test logs_reader_handles_unterminated_final_line ... FAILED
test logs_reader_latest_by_step_index_prefers_last_entry ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... FAILED
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_minimal_line_and_defaults ... FAILED
test logs_reader_maps_known_and_unknown_enum_values ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
thread 'logs_reader_compact_transcript_exposes_truncated_fields' (24756) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_errors_carry_the_path_and_file_problems' (25748) panicked at tests\logs_reader_test.rs:633:18:
thread 'logs_reader_handles_unterminated_final_line' (2592) panicked at tests\logs_reader_test.rs:455:60:
thread 'logs_reader_latest_by_step_index_prefers_last_entry' (21268) panicked at tests\logs_reader_test.rs:660:35:
thread 'logs_reader_root_transcript_exact_facts' (2668) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers' (29584) panicked at tests\logs_reader_test.rs:492:18:
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (30252) panicked at tests\logs_reader_test.rs:424:30:
thread 'logs_reader_minimal_line_and_defaults' (25084) panicked at tests\logs_reader_test.rs:362:53:
thread 'logs_reader_maps_known_and_unknown_enum_values' (29464) panicked at tests\logs_reader_test.rs:396:30:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (5656) panicked at tests\logs_reader_test.rs:616:23:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (14276) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_transcripts_match_golden' (26064) panicked at tests\logs_reader_test.rs:96:65:
test result: FAILED. 4 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
ok: MissingField { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_3960_t_5\\t.jsonl", line_number: 1, field: "step_index" }
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (5656) panicked at tests\logs_reader_test.rs:616:23:
[1,2]: want NotObject, got Err(MissingField { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_3960_t_8\\t.jsonl", line_number: 1, field: "step_index" })
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (14276) panicked at tests\logs_reader_test.rs:96:65:
F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl: missing field 'step_index' in F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl at line 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (26064) panicked at tests\logs_reader_test.rs:96:65:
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
test result: FAILED. 4 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-573 — MUT-007 restored
- Время: 2026-10-24T10:58:38.657Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-573.log` (sha256 d66df78a1e1835ab)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.79s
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
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### MUT-007 — итог: step_index_field_name
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let step_index_val = map.get("step_index").ok_or` → `let step_index_val = map.get("step_index_mut").ok_or`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-571 (exit 0) · mutant RUN-572 (exit 101) · restored RUN-573 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 12 из 16 failed)**

### MUT-008 — source_field_name (начат)
### RUN-574 — MUT-008 baseline
- Время: 2026-10-24T10:58:44.840Z · длительность 5.8s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-574.log` (sha256 6bc0e5b49db01074)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.62s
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

### RUN-575 — MUT-008 mutant
- Время: 2026-10-24T10:58:50.684Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-575.log` (sha256 a1ea3e51fa384ce8)

```text
test logs_reader_compact_transcript_exposes_truncated_fields ... FAILED
test logs_reader_errors_carry_the_path_and_file_problems ... FAILED
test logs_reader_handles_unterminated_final_line ... FAILED
test logs_reader_minimal_line_and_defaults ... FAILED
test logs_reader_latest_by_step_index_prefers_last_entry ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_maps_known_and_unknown_enum_values ... FAILED
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
thread 'logs_reader_compact_transcript_exposes_truncated_fields' (31800) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_errors_carry_the_path_and_file_problems' (16508) panicked at tests\logs_reader_test.rs:633:18:
thread 'logs_reader_handles_unterminated_final_line' (4596) panicked at tests\logs_reader_test.rs:455:60:
thread 'logs_reader_minimal_line_and_defaults' (27344) panicked at tests\logs_reader_test.rs:362:53:
thread 'logs_reader_latest_by_step_index_prefers_last_entry' (24660) panicked at tests\logs_reader_test.rs:660:35:
thread 'logs_reader_root_transcript_exact_facts' (21308) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (19480) panicked at tests\logs_reader_test.rs:424:30:
thread 'logs_reader_maps_known_and_unknown_enum_values' (27020) panicked at tests\logs_reader_test.rs:396:30:
thread 'logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers' (30620) panicked at tests\logs_reader_test.rs:492:18:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (30792) panicked at tests\logs_reader_test.rs:616:23:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (3588) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_transcripts_match_golden' (13252) panicked at tests\logs_reader_test.rs:96:65:
test result: FAILED. 4 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
Err(MissingField { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_17476_t_6\\t.jsonl", line_number: 1, field: "source" })
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (30792) panicked at tests\logs_reader_test.rs:616:23:
[1,2]: want NotObject, got Err(MissingField { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_17476_t_9\\t.jsonl", line_number: 1, field: "source" })
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (3588) panicked at tests\logs_reader_test.rs:96:65:
F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl: missing field 'source' in F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl at line 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (13252) panicked at tests\logs_reader_test.rs:96:65:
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
test result: FAILED. 4 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-576 — MUT-008 restored
- Время: 2026-10-24T10:58:56.682Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-576.log` (sha256 604c588a7e7b1a0e)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.74s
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
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-008 — итог: source_field_name
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let source_val = map.get("source").ok_or` → `let source_val = map.get("source_mut").ok_or`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-574 (exit 0) · mutant RUN-575 (exit 101) · restored RUN-576 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 12 из 16 failed)**

### MUT-009 — type_field_name (начат)
### RUN-577 — MUT-009 baseline
- Время: 2026-10-24T10:59:02.821Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-577.log` (sha256 f054096dc8e0872e)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.76s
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
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-578 — MUT-009 mutant
- Время: 2026-10-24T10:59:08.807Z · длительность 6.0s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-578.log` (sha256 c5e8336c0c66b9cf)

```text
test logs_reader_compact_transcript_exposes_truncated_fields ... FAILED
test logs_reader_handles_unterminated_final_line ... FAILED
test logs_reader_latest_by_step_index_prefers_last_entry ... FAILED
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_maps_known_and_unknown_enum_values ... FAILED
test logs_reader_errors_carry_the_path_and_file_problems ... FAILED
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... FAILED
test logs_reader_minimal_line_and_defaults ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
thread 'logs_reader_compact_transcript_exposes_truncated_fields' (26832) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_handles_unterminated_final_line' (24876) panicked at tests\logs_reader_test.rs:455:60:
thread 'logs_reader_latest_by_step_index_prefers_last_entry' (4812) panicked at tests\logs_reader_test.rs:660:35:
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (24868) panicked at tests\logs_reader_test.rs:424:30:
thread 'logs_reader_root_transcript_exact_facts' (29088) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_maps_known_and_unknown_enum_values' (1172) panicked at tests\logs_reader_test.rs:396:30:
thread 'logs_reader_errors_carry_the_path_and_file_problems' (1384) panicked at tests\logs_reader_test.rs:633:18:
thread 'logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers' (17288) panicked at tests\logs_reader_test.rs:492:18:
thread 'logs_reader_minimal_line_and_defaults' (32388) panicked at tests\logs_reader_test.rs:362:53:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (20428) panicked at tests\logs_reader_test.rs:616:23:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (32096) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_transcripts_match_golden' (21228) panicked at tests\logs_reader_test.rs:96:65:
test result: FAILED. 4 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
ok: MissingField { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_31332_t_5\\t.jsonl", line_number: 1, field: "type" }
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (20428) panicked at tests\logs_reader_test.rs:616:23:
[1,2]: want NotObject, got Err(MissingField { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_31332_t_7\\t.jsonl", line_number: 1, field: "type" })
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (32096) panicked at tests\logs_reader_test.rs:96:65:
F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl: missing field 'type' in F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl at line 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (21228) panicked at tests\logs_reader_test.rs:96:65:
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
test result: FAILED. 4 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-579 — MUT-009 restored
- Время: 2026-10-24T10:59:14.902Z · длительность 6.0s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-579.log` (sha256 3a7f3884a2a62c8e)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.86s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-009 — итог: type_field_name
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let type_val = map.get("type").ok_or` → `let type_val = map.get("type_mut").ok_or`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-577 (exit 0) · mutant RUN-578 (exit 101) · restored RUN-579 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 12 из 16 failed)**

### MUT-010 — status_field_name (начат)
### RUN-580 — MUT-010 baseline
- Время: 2026-10-24T10:59:21.169Z · длительность 6.0s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-580.log` (sha256 45e554bf485a1481)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.80s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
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

### RUN-581 — MUT-010 mutant
- Время: 2026-10-24T10:59:27.233Z · длительность 6.1s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-581.log` (sha256 60ca2088eef47df5)

```text
test logs_reader_compact_transcript_exposes_truncated_fields ... FAILED
test logs_reader_latest_by_step_index_prefers_last_entry ... FAILED
test logs_reader_handles_unterminated_final_line ... FAILED
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_minimal_line_and_defaults ... FAILED
test logs_reader_maps_known_and_unknown_enum_values ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_errors_carry_the_path_and_file_problems ... FAILED
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
thread 'logs_reader_compact_transcript_exposes_truncated_fields' (21004) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_latest_by_step_index_prefers_last_entry' (30816) panicked at tests\logs_reader_test.rs:660:35:
thread 'logs_reader_handles_unterminated_final_line' (22088) panicked at tests\logs_reader_test.rs:455:60:
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (6340) panicked at tests\logs_reader_test.rs:424:30:
thread 'logs_reader_minimal_line_and_defaults' (4360) panicked at tests\logs_reader_test.rs:362:53:
thread 'logs_reader_maps_known_and_unknown_enum_values' (10008) panicked at tests\logs_reader_test.rs:396:30:
thread 'logs_reader_root_transcript_exact_facts' (29932) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_errors_carry_the_path_and_file_problems' (27116) panicked at tests\logs_reader_test.rs:633:18:
thread 'logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers' (12720) panicked at tests\logs_reader_test.rs:492:18:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (10184) panicked at tests\logs_reader_test.rs:616:23:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (12180) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_transcripts_match_golden' (27968) panicked at tests\logs_reader_test.rs:96:65:
test result: FAILED. 4 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
Err(MissingField { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_12080_t_6\\t.jsonl", line_number: 1, field: "status" })
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (10184) panicked at tests\logs_reader_test.rs:616:23:
[1,2]: want NotObject, got Err(MissingField { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_12080_t_9\\t.jsonl", line_number: 1, field: "status" })
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (12180) panicked at tests\logs_reader_test.rs:96:65:
F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl: missing field 'status' in F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl at line 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (27968) panicked at tests\logs_reader_test.rs:96:65:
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

### RUN-582 — MUT-010 restored
- Время: 2026-10-24T10:59:33.399Z · длительность 6.0s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-582.log` (sha256 275f910d84e18752)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.80s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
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

### MUT-010 — итог: status_field_name
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let status_val = map.get("status").ok_or` → `let status_val = map.get("status_mut").ok_or`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-580 (exit 0) · mutant RUN-581 (exit 101) · restored RUN-582 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 12 из 16 failed)**

### MUT-011 — created_at_field_name (начат)
### RUN-583 — MUT-011 baseline
- Время: 2026-10-24T10:59:39.690Z · длительность 5.7s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-583.log` (sha256 c4c0de072059eea0)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.52s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-584 — MUT-011 mutant
- Время: 2026-10-24T10:59:45.465Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-584.log` (sha256 4ef3e2169167da79)

```text
test logs_reader_compact_transcript_exposes_truncated_fields ... FAILED
test logs_reader_handles_unterminated_final_line ... FAILED
test logs_reader_errors_carry_the_path_and_file_problems ... FAILED
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_minimal_line_and_defaults ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_latest_by_step_index_prefers_last_entry ... FAILED
test logs_reader_maps_known_and_unknown_enum_values ... FAILED
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
thread 'logs_reader_compact_transcript_exposes_truncated_fields' (11948) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_handles_unterminated_final_line' (17336) panicked at tests\logs_reader_test.rs:455:60:
thread 'logs_reader_errors_carry_the_path_and_file_problems' (20784) panicked at tests\logs_reader_test.rs:633:18:
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (16900) panicked at tests\logs_reader_test.rs:424:30:
thread 'logs_reader_minimal_line_and_defaults' (29568) panicked at tests\logs_reader_test.rs:362:53:
thread 'logs_reader_root_transcript_exact_facts' (17984) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_latest_by_step_index_prefers_last_entry' (7952) panicked at tests\logs_reader_test.rs:660:35:
thread 'logs_reader_maps_known_and_unknown_enum_values' (31864) panicked at tests\logs_reader_test.rs:396:30:
thread 'logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers' (5432) panicked at tests\logs_reader_test.rs:492:18:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (32308) panicked at tests\logs_reader_test.rs:616:23:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (19200) panicked at tests\logs_reader_test.rs:96:65:
thread 'logs_reader_transcripts_match_golden' (28552) panicked at tests\logs_reader_test.rs:96:65:
test result: FAILED. 4 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
Err(MissingField { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_5284_t_6\\t.jsonl", line_number: 1, field: "created_at" })
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (32308) panicked at tests\logs_reader_test.rs:616:23:
[1,2]: want NotObject, got Err(MissingField { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_5284_t_7\\t.jsonl", line_number: 1, field: "created_at" })
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (19200) panicked at tests\logs_reader_test.rs:96:65:
F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl: missing field 'created_at' in F:\AI\Antigravity\tests\fixtures/antigravity_logs\1641be95-b9a3-48c2-8b8f-2b57efce3ab5\.system_generated/logs\transcript_full.jsonl at line 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (28552) panicked at tests\logs_reader_test.rs:96:65:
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
test result: FAILED. 4 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-585 — MUT-011 restored
- Время: 2026-10-24T10:59:51.499Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-585.log` (sha256 b17558eeb43c696c)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.76s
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

### MUT-011 — итог: created_at_field_name
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let created_at_val = map.get("created_at").ok_or` → `let created_at_val = map.get("created_at_mut").ok_or`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-583 (exit 0) · mutant RUN-584 (exit 101) · restored RUN-585 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 12 из 16 failed)**

### MUT-012 — content_field_name (начат)
### RUN-586 — MUT-012 baseline
- Время: 2026-10-24T10:59:57.666Z · длительность 5.8s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-586.log` (sha256 91b2d0646268eb47)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.61s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_minimal_line_and_defaults ... ok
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

### RUN-587 — MUT-012 mutant
- Время: 2026-10-24T11:00:03.516Z · длительность 5.8s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-587.log` (sha256 348971b91f65a40b)

```text
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_compact_transcript_exposes_truncated_fields ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (32528) panicked at tests\logs_reader_test.rs:426:5:
thread 'logs_reader_root_transcript_exact_facts' (30256) panicked at tests\logs_reader_test.rs:256:35:
thread 'logs_reader_compact_transcript_exposes_truncated_fields' (29836) panicked at tests\logs_reader_test.rs:313:43:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (20576) panicked at tests\logs_reader_test.rs:228:17:
thread 'logs_reader_transcripts_match_golden' (24140) panicked at tests\logs_reader_test.rs:173:13:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (26540) panicked at tests\logs_reader_test.rs:616:23:
{"content":null,"created_at":"t","source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("content"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
test result: FAILED. 10 passed; 6 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
thread 'logs_reader_root_transcript_exact_facts' (30256) panicked at tests\logs_reader_test.rs:256:35:
called `Option::unwrap()` on a `None` value
---- logs_reader_compact_transcript_exposes_truncated_fields stdout ----
thread 'logs_reader_compact_transcript_exposes_truncated_fields' (29836) panicked at tests\logs_reader_test.rs:313:43:
called `Option::unwrap()` on a `None` value
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (20576) panicked at tests\logs_reader_test.rs:228:17:
1641be95-b9a3-48c2-8b8f-2b57efce3ab5 step 2: result text
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (24140) panicked at tests\logs_reader_test.rs:173:13:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl line 1 content
  left: Object {"bytes": Number(450), "chars": Number(450), "head": String("The following is a <SYSTEM_MESSAGE> not "), "tail": String("se 2-sentence summary.\n</SYSTEM_MESSAGE>")}
 right: Null
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (26540) panicked at tests\logs_reader_test.rs:616:23:
{"content":null,"created_at":"t","source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("content"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
failures:
    logs_reader_compact_transcript_exposes_truncated_fields
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_agree_with_sqlite_decoder
    logs_reader_transcripts_match_golden
test result: FAILED. 10 passed; 6 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-588 — MUT-012 restored
- Время: 2026-10-24T11:00:09.434Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-588.log` (sha256 99821203363fc847)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.76s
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
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-012 — итог: content_field_name
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let content = match map.get("content") {` → `let content = match map.get("content_mut") {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-586 (exit 0) · mutant RUN-587 (exit 101) · restored RUN-588 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 6 из 16 failed)**

### MUT-013 — thinking_field_name (начат)
### RUN-589 — MUT-013 baseline
- Время: 2026-10-24T11:00:15.615Z · длительность 5.7s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-589.log` (sha256 9663f17621c0e7f9)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.59s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_names_and_contents ... ok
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

### RUN-590 — MUT-013 mutant
- Время: 2026-10-24T11:00:21.441Z · длительность 5.8s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-590.log` (sha256 389039ad2e90a692)

```text
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (13300) panicked at tests\logs_reader_test.rs:427:5:
thread 'logs_reader_root_transcript_exact_facts' (21840) panicked at tests\logs_reader_test.rs:294:39:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (4628) panicked at tests\logs_reader_test.rs:215:17:
thread 'logs_reader_transcripts_match_golden' (20236) panicked at tests\logs_reader_test.rs:174:13:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (31564) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","source":"MODEL","status":"DONE","step_index":4,"thinking":[],"type":"GENERIC"}: want Type("thinking"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_root_transcript_exact_facts stdout ----
thread 'logs_reader_root_transcript_exact_facts' (21840) panicked at tests\logs_reader_test.rs:294:39:
called `Option::unwrap()` on a `None` value
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (4628) panicked at tests\logs_reader_test.rs:215:17:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5 step 1: thoughts
  left: None
 right: Some("Initiating the audit by checking the Git repository status. The goal is to determine the current branch and assess for any uncommitted changes or discrepancies in the working directory relative to the index.\n\n\n")
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (20236) panicked at tests\logs_reader_test.rs:174:13:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl line 2 thinking
  left: Object {"bytes": Number(210), "chars": Number(210), "head": String("Initiating the audit by checking the Git"), "tail": String("king directory relative to the index.\n\n\n")}
 right: Null
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (31564) panicked at tests\logs_reader_test.rs:616:23:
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

### RUN-591 — MUT-013 restored
- Время: 2026-10-24T11:00:27.317Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-591.log` (sha256 8047f3dcbcae7e67)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.72s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
```

### MUT-013 — итог: thinking_field_name
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let thinking = match map.get("thinking") {` → `let thinking = match map.get("thinking_mut") {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-589 (exit 0) · mutant RUN-590 (exit 101) · restored RUN-591 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 16 failed)**

### MUT-014 — input_tokens_field_name (начат)
### RUN-592 — MUT-014 baseline
- Время: 2026-10-24T11:00:33.461Z · длительность 5.8s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-592.log` (sha256 2e466b2122636739)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.62s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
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

### RUN-593 — MUT-014 mutant
- Время: 2026-10-24T11:00:39.322Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-593.log` (sha256 c4d14af4c95460ed)

```text
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (20064) panicked at tests\logs_reader_test.rs:429:5:
thread 'logs_reader_root_transcript_exact_facts' (10228) panicked at tests\logs_reader_test.rs:261:5:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (23748) panicked at tests\logs_reader_test.rs:222:17:
thread 'logs_reader_transcripts_match_golden' (13156) panicked at tests\logs_reader_test.rs:179:13:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (29476) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","input_tokens":-1,"source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("input_tokens"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_root_transcript_exact_facts stdout ----
thread 'logs_reader_root_transcript_exact_facts' (10228) panicked at tests\logs_reader_test.rs:261:5:
assertion `left == right` failed
  left: (None, Some(0), Some(1500))
 right: (Some(25223), Some(0), Some(1500))
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (23748) panicked at tests\logs_reader_test.rs:222:17:
1641be95-b9a3-48c2-8b8f-2b57efce3ab5 step 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (13156) panicked at tests\logs_reader_test.rs:179:13:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl line 2
  left: Number(18322)
 right: Null
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (29476) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","input_tokens":-1,"source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("input_tokens"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
failures:
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_agree_with_sqlite_decoder
    logs_reader_transcripts_match_golden
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-594 — MUT-014 restored
- Время: 2026-10-24T11:00:45.296Z · длительность 5.8s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-594.log` (sha256 9ca17ffa946191e7)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.70s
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

### MUT-014 — итог: input_tokens_field_name
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let input_tokens = match map.get("input_tokens") {` → `let input_tokens = match map.get("input_tokens_mut") {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-592 (exit 0) · mutant RUN-593 (exit 101) · restored RUN-594 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 16 failed)**

### MUT-015 — cache_read_tokens_field_name (начат)
### RUN-595 — MUT-015 baseline
- Время: 2026-10-24T11:00:51.427Z · длительность 5.7s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-595.log` (sha256 2fd823a32e0c4aea)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.60s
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
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-596 — MUT-015 mutant
- Время: 2026-10-24T11:00:57.261Z · длительность 6.1s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-596.log` (sha256 0e335568aaa51406)

```text
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (30436) panicked at tests\logs_reader_test.rs:429:5:
thread 'logs_reader_root_transcript_exact_facts' (24636) panicked at tests\logs_reader_test.rs:261:5:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (17264) panicked at tests\logs_reader_test.rs:222:17:
thread 'logs_reader_transcripts_match_golden' (2448) panicked at tests\logs_reader_test.rs:180:13:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (10556) panicked at tests\logs_reader_test.rs:616:23:
{"cache_read_tokens":null,"created_at":"t","source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("cache_read_tokens"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_root_transcript_exact_facts stdout ----
thread 'logs_reader_root_transcript_exact_facts' (24636) panicked at tests\logs_reader_test.rs:261:5:
assertion `left == right` failed
  left: (Some(25223), None, Some(1500))
 right: (Some(25223), Some(0), Some(1500))
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (17264) panicked at tests\logs_reader_test.rs:222:17:
1641be95-b9a3-48c2-8b8f-2b57efce3ab5 step 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (2448) panicked at tests\logs_reader_test.rs:180:13:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl line 2
  left: Number(0)
 right: Null
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (10556) panicked at tests\logs_reader_test.rs:616:23:
{"cache_read_tokens":null,"created_at":"t","source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("cache_read_tokens"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
failures:
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_agree_with_sqlite_decoder
    logs_reader_transcripts_match_golden
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-597 — MUT-015 restored
- Время: 2026-10-24T11:01:03.493Z · длительность 6.0s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-597.log` (sha256 dde479be7a42b1e5)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.86s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-015 — итог: cache_read_tokens_field_name
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let cache_read_tokens = match map.get("cache_read_tokens") {` → `let cache_read_tokens = match map.get("cache_read_tokens_mut") {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-595 (exit 0) · mutant RUN-596 (exit 101) · restored RUN-597 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 16 failed)**

### MUT-016 — output_tokens_field_name (начат)
### RUN-598 — MUT-016 baseline
- Время: 2026-10-24T11:01:09.760Z · длительность 5.7s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-598.log` (sha256 a9e0fee2f55a7ec3)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.59s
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
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-599 — MUT-016 mutant
- Время: 2026-10-24T11:01:15.573Z · длительность 5.8s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-599.log` (sha256 e01aeb951f3bc8d2)

```text
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (3768) panicked at tests\logs_reader_test.rs:429:5:
thread 'logs_reader_root_transcript_exact_facts' (12752) panicked at tests\logs_reader_test.rs:261:5:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (22052) panicked at tests\logs_reader_test.rs:222:17:
thread 'logs_reader_transcripts_match_golden' (17848) panicked at tests\logs_reader_test.rs:181:13:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (25880) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","output_tokens":-5,"source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("output_tokens"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_root_transcript_exact_facts stdout ----
thread 'logs_reader_root_transcript_exact_facts' (12752) panicked at tests\logs_reader_test.rs:261:5:
assertion `left == right` failed
  left: (Some(25223), Some(0), None)
 right: (Some(25223), Some(0), Some(1500))
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (22052) panicked at tests\logs_reader_test.rs:222:17:
1641be95-b9a3-48c2-8b8f-2b57efce3ab5 step 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (17848) panicked at tests\logs_reader_test.rs:181:13:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl line 2
  left: Number(407)
 right: Null
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (25880) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","output_tokens":-5,"source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("output_tokens"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
failures:
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_agree_with_sqlite_decoder
    logs_reader_transcripts_match_golden
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-600 — MUT-016 restored
- Время: 2026-10-24T11:01:21.478Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-600.log` (sha256 73e21e484b05e137)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.74s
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
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-016 — итог: output_tokens_field_name
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let output_tokens = match map.get("output_tokens") {` → `let output_tokens = match map.get("output_tokens_mut") {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-598 (exit 0) · mutant RUN-599 (exit 101) · restored RUN-600 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 16 failed)**

### MUT-017 — error_field_name (начат)
### RUN-601 — MUT-017 baseline
- Время: 2026-10-24T11:01:27.612Z · длительность 6.0s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-601.log` (sha256 bef14682cd044ac7)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.88s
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

### RUN-602 — MUT-017 mutant
- Время: 2026-10-24T11:01:33.720Z · длительность 5.8s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-602.log` (sha256 8a9d6469bde54b2e)

```text
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (18640) panicked at tests\logs_reader_test.rs:428:5:
thread 'logs_reader_root_transcript_exact_facts' (10124) panicked at tests\logs_reader_test.rs:250:9:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (12428) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","error":{},"source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("error"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
thread 'logs_reader_transcripts_match_golden' (23512) panicked at tests\logs_reader_test.rs:175:13:
test result: FAILED. 12 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
failures:
---- logs_reader_reads_all_optional_fields_and_ignores_unknown_keys stdout ----
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (18640) panicked at tests\logs_reader_test.rs:428:5:
assertion `left == right` failed
  left: None
 right: Some("err")
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_root_transcript_exact_facts stdout ----
thread 'logs_reader_root_transcript_exact_facts' (10124) panicked at tests\logs_reader_test.rs:250:9:
step 53
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (12428) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","error":{},"source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("error"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (23512) panicked at tests\logs_reader_test.rs:175:13:
assertion `left == right` failed: 7363ff4a-5f34-40b5-85c8-0b899c254816/.system_generated/logs/transcript.jsonl line 54 error
  left: Object {"bytes": Number(310), "chars": Number(310), "head": String("Failed to fetch document content at http"), "tail": String("cp: lookup example.invalid: no such host")}
 right: Null
failures:
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_match_golden
test result: FAILED. 12 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-603 — MUT-017 restored
- Время: 2026-10-24T11:01:39.659Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-603.log` (sha256 7028dd0d2ad56c11)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.78s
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
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-017 — итог: error_field_name
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let error = match map.get("error") {` → `let error = match map.get("error_mut") {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-601 (exit 0) · mutant RUN-602 (exit 101) · restored RUN-603 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 16 failed)**

### MUT-018 — tool_calls_field_name (начат)
### RUN-604 — MUT-018 baseline
- Время: 2026-10-24T11:01:45.837Z · длительность 5.7s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-604.log` (sha256 48cb6c323a58c976)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.57s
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
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-605 — MUT-018 mutant
- Время: 2026-10-24T11:01:51.644Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-605.log` (sha256 8bd9f895a6b86ee3)

```text
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (4020) panicked at tests\logs_reader_test.rs:430:5:
thread 'logs_reader_root_transcript_exact_facts' (27332) panicked at tests\logs_reader_test.rs:262:5:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (24540) panicked at tests\logs_reader_test.rs:217:17:
thread 'logs_reader_transcripts_match_golden' (23960) panicked at tests\logs_reader_test.rs:178:13:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (21552) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","source":"MODEL","status":"DONE","step_index":4,"tool_calls":{},"type":"GENERIC"}: want Type("tool_calls"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
thread 'logs_reader_root_transcript_exact_facts' (27332) panicked at tests\logs_reader_test.rs:262:5:
assertion `left == right` failed
  left: 0
 right: 2
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (24540) panicked at tests\logs_reader_test.rs:217:17:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5 step 1: calls
  left: 0
 right: 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (23960) panicked at tests\logs_reader_test.rs:178:13:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5/.system_generated/logs/transcript_full.jsonl line 2 tool_calls
  left: Array [Object {"args": Object {"CommandLine": String("git status"), "Cwd": String("f:\\AI\\Antigravity"), "IsDaemon": Bool(false), "WaitMsBeforeAsync": Number(5000), "toolAction": String("Checking git status"), "toolSummary": String("Git status check")}, "name": String("run_command")}]
 right: Array []
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (21552) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","source":"MODEL","status":"DONE","step_index":4,"tool_calls":{},"type":"GENERIC"}: want Type("tool_calls"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
failures:
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_agree_with_sqlite_decoder
    logs_reader_transcripts_match_golden
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-606 — MUT-018 restored
- Время: 2026-10-24T11:01:57.592Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-606.log` (sha256 5e2c83cfc4522f34)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.75s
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
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-018 — итог: tool_calls_field_name
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let tool_calls = match map.get("tool_calls") {` → `let tool_calls = match map.get("tool_calls_mut") {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-604 (exit 0) · mutant RUN-605 (exit 101) · restored RUN-606 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 16 failed)**

### MUT-019 — media_field_name (начат)
### RUN-607 — MUT-019 baseline
- Время: 2026-10-24T11:02:03.765Z · длительность 5.7s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-607.log` (sha256 178bb6021aac5125)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.60s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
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
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-608 — MUT-019 mutant
- Время: 2026-10-24T11:02:09.596Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-608.log` (sha256 ad35f7dd544104d0)

```text
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (26172) panicked at tests\logs_reader_test.rs:433:5:
thread 'logs_reader_root_transcript_exact_facts' (25776) panicked at tests\logs_reader_test.rs:286:5:
thread 'logs_reader_transcripts_match_golden' (27692) panicked at tests\logs_reader_test.rs:184:13:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (21796) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","media":"x","source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("media"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
test result: FAILED. 12 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (26172) panicked at tests\logs_reader_test.rs:433:5:
assertion `left == right` failed
  left: 0
 right: 2
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_root_transcript_exact_facts stdout ----
thread 'logs_reader_root_transcript_exact_facts' (25776) panicked at tests\logs_reader_test.rs:286:5:
assertion `left == right` failed
  left: 0
 right: 1
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (27692) panicked at tests\logs_reader_test.rs:184:13:
assertion `left == right` failed: 7363ff4a-5f34-40b5-85c8-0b899c254816/.system_generated/logs/transcript.jsonl line 94 media
  left: Array [Object {"mime_type": String("image/png"), "uri": String("C:/Users/Admin/.gemini/antigravity/brain/7363ff4a-5f34-40b5-85c8-0b899c254816/.tempmediaStorage/media_1792278718148_11459fd1.png")}]
 right: Array []
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (21796) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","media":"x","source":"MODEL","status":"DONE","step_index":4,"type":"GENERIC"}: want Type("media"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
failures:
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_match_golden
test result: FAILED. 12 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-609 — MUT-019 restored
- Время: 2026-10-24T11:02:15.557Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-609.log` (sha256 35596c63b4347c0c)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.75s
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

### MUT-019 — итог: media_field_name
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let media = match map.get("media") {` → `let media = match map.get("media_mut") {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-607 (exit 0) · mutant RUN-608 (exit 101) · restored RUN-609 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 16 failed)**

### MUT-020 — truncated_fields_field_name (начат)
### RUN-610 — MUT-020 baseline
- Время: 2026-10-24T11:02:21.707Z · длительность 5.8s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-610.log` (sha256 d5ae60760348da92)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.64s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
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

### RUN-611 — MUT-020 mutant
- Время: 2026-10-24T11:02:27.584Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-611.log` (sha256 b4666061d6d2e685)

```text
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... FAILED
test logs_reader_compact_transcript_exposes_truncated_fields ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
test logs_reader_rejects_missing_and_mistyped_fields ... FAILED
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (8224) panicked at tests\logs_reader_test.rs:435:5:
thread 'logs_reader_compact_transcript_exposes_truncated_fields' (27928) panicked at tests\logs_reader_test.rs:309:5:
thread 'logs_reader_transcripts_match_golden' (23112) panicked at tests\logs_reader_test.rs:185:13:
thread 'logs_reader_rejects_missing_and_mistyped_fields' (19920) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","source":"MODEL","status":"DONE","step_index":4,"truncated_fields":"content","type":"GENERIC"}: want Type("truncated_fields"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
test result: FAILED. 12 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
thread 'logs_reader_reads_all_optional_fields_and_ignores_unknown_keys' (8224) panicked at tests\logs_reader_test.rs:435:5:
assertion `left == right` failed
  left: []
 right: ["content", "thinking"]
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_compact_transcript_exposes_truncated_fields stdout ----
thread 'logs_reader_compact_transcript_exposes_truncated_fields' (27928) panicked at tests\logs_reader_test.rs:309:5:
assertion `left == right` failed
  left: 0
 right: 8
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (23112) panicked at tests\logs_reader_test.rs:185:13:
assertion `left == right` failed: 7363ff4a-5f34-40b5-85c8-0b899c254816/.system_generated/logs/transcript.jsonl line 3
  left: Array [String("content")]
 right: Array []
---- logs_reader_rejects_missing_and_mistyped_fields stdout ----
thread 'logs_reader_rejects_missing_and_mistyped_fields' (19920) panicked at tests\logs_reader_test.rs:616:23:
{"created_at":"t","source":"MODEL","status":"DONE","step_index":4,"truncated_fields":"content","type":"GENERIC"}: want Type("truncated_fields"), got Ok(TranscriptReport { entries: [TranscriptEntry { origin: TranscriptJsonl, line_number: 1, step_index: 0, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 2, step_index: 1, source: Model, step_type: Generic, status: Done, created_at: "2026-10-17T23:00:07Z", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }, TranscriptEntry { origin: TranscriptJsonl, line_number: 3, step_index: 4, source: Model, step_type: Generic, status: Done, created_at: "t", content: None, thinking: None, tool_calls: [], input_tokens: None, cache_read_tokens: None, output_tokens: None, error: None, media: [], truncated_fields: [] }], truncated_final_line: None })
failures:
    logs_reader_compact_transcript_exposes_truncated_fields
    logs_reader_reads_all_optional_fields_and_ignores_unknown_keys
    logs_reader_rejects_missing_and_mistyped_fields
    logs_reader_transcripts_match_golden
test result: FAILED. 12 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-612 — MUT-020 restored
- Время: 2026-10-24T11:02:33.557Z · длительность 5.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-612.log` (sha256 0b342ec222a95853)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.78s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-020 — итог: truncated_fields_field_name
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let truncated_fields = match map.get("truncated_fields") {` → `let truncated_fields = match map.get("truncated_fields_mut") {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-610 (exit 0) · mutant RUN-611 (exit 101) · restored RUN-612 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 16 failed)**

### MUT-021 — user_explicit_mapping (начат)
### RUN-613 — MUT-021 baseline
- Время: 2026-10-24T11:02:39.747Z · длительность 5.8s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-613.log` (sha256 2d7103f9838df004)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.67s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-614 — MUT-021 mutant
- Время: 2026-10-24T11:02:45.674Z · длительность 5.8s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-614.log` (sha256 f310b3e798dc68d5)

```text
test logs_reader_maps_known_and_unknown_enum_values ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
thread 'logs_reader_maps_known_and_unknown_enum_values' (5352) panicked at tests\logs_reader_test.rs:397:5:
thread 'logs_reader_root_transcript_exact_facts' (6076) panicked at tests\logs_reader_test.rs:255:5:
thread 'logs_reader_transcripts_match_golden' (26760) panicked at tests\logs_reader_test.rs:169:13:
test result: FAILED. 13 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
failures:
---- logs_reader_maps_known_and_unknown_enum_values stdout ----
thread 'logs_reader_maps_known_and_unknown_enum_values' (5352) panicked at tests\logs_reader_test.rs:397:5:
assertion `left == right` failed
  left: Model
 right: UserExplicit
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_root_transcript_exact_facts stdout ----
thread 'logs_reader_root_transcript_exact_facts' (6076) panicked at tests\logs_reader_test.rs:255:5:
assertion `left == right` failed
  left: (Model, UserInput)
 right: (UserExplicit, UserInput)
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (26760) panicked at tests\logs_reader_test.rs:169:13:
assertion `left == right` failed: 7363ff4a-5f34-40b5-85c8-0b899c254816/.system_generated/logs/transcript.jsonl line 1
  left: String("USER_EXPLICIT")
 right: "MODEL"
failures:
    logs_reader_maps_known_and_unknown_enum_values
    logs_reader_root_transcript_exact_facts
    logs_reader_transcripts_match_golden
test result: FAILED. 13 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-615 — MUT-021 restored
- Время: 2026-10-24T11:02:51.616Z · длительность 5.8s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-615.log` (sha256 43174b9af2796a34)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.71s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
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

### MUT-021 — итог: user_explicit_mapping
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `"USER_EXPLICIT" => TranscriptSource::UserExplicit,` → `"USER_EXPLICIT" => TranscriptSource::Model,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-613 (exit 0) · mutant RUN-614 (exit 101) · restored RUN-615 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 16 failed)**

### MUT-022 — planner_response_mapping (начат)
### RUN-616 — MUT-022 baseline
- Время: 2026-10-24T11:02:57.755Z · длительность 6.3s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-616.log` (sha256 e6ad2a51d1b47aab)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.12s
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

### RUN-617 — MUT-022 mutant
- Время: 2026-10-24T11:03:04.155Z · длительность 7.0s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-617.log` (sha256 b5cd0fe3f25c99f5)

```text
test logs_reader_maps_known_and_unknown_enum_values ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_transcripts_agree_with_sqlite_decoder ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
thread 'logs_reader_maps_known_and_unknown_enum_values' (10684) panicked at tests\logs_reader_test.rs:401:5:
thread 'logs_reader_root_transcript_exact_facts' (17828) panicked at tests\logs_reader_test.rs:260:5:
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (28632) panicked at tests\logs_reader_test.rs:213:13:
thread 'logs_reader_transcripts_match_golden' (18296) panicked at tests\logs_reader_test.rs:170:13:
test result: FAILED. 12 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
  left: Generic
 right: PlannerResponse
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_root_transcript_exact_facts stdout ----
thread 'logs_reader_root_transcript_exact_facts' (17828) panicked at tests\logs_reader_test.rs:260:5:
assertion `left == right` failed
  left: Generic
 right: PlannerResponse
---- logs_reader_transcripts_agree_with_sqlite_decoder stdout ----
thread 'logs_reader_transcripts_agree_with_sqlite_decoder' (28632) panicked at tests\logs_reader_test.rs:213:13:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5 step 1
  left: Generic
 right: PlannerResponse
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (18296) panicked at tests\logs_reader_test.rs:170:13:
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

### RUN-618 — MUT-022 restored
- Время: 2026-10-24T11:03:11.272Z · длительность 6.8s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-618.log` (sha256 eb3dbd7f34c1233b)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.59s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-022 — итог: planner_response_mapping
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `"PLANNER_RESPONSE" => TranscriptStepType::PlannerResponse,` → `"PLANNER_RESPONSE" => TranscriptStepType::Generic,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-616 (exit 0) · mutant RUN-617 (exit 101) · restored RUN-618 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 16 failed)**

### MUT-023 — status_done_mapping (начат)
### RUN-619 — MUT-023 baseline
- Время: 2026-10-24T11:03:18.361Z · длительность 6.6s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-619.log` (sha256 5e7e734921d6641c)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.43s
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

### RUN-620 — MUT-023 mutant
- Время: 2026-10-24T11:03:25.032Z · длительность 6.6s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-620.log` (sha256 7c27817e5e9d994c)

```text
test logs_reader_minimal_line_and_defaults ... FAILED
test logs_reader_maps_known_and_unknown_enum_values ... FAILED
test logs_reader_root_transcript_exact_facts ... FAILED
test logs_reader_transcripts_match_golden ... FAILED
thread 'logs_reader_minimal_line_and_defaults' (25880) panicked at tests\logs_reader_test.rs:369:5:
thread 'logs_reader_maps_known_and_unknown_enum_values' (23068) panicked at tests\logs_reader_test.rs:399:5:
thread 'logs_reader_root_transcript_exact_facts' (8948) panicked at tests\logs_reader_test.rs:240:5:
thread 'logs_reader_transcripts_match_golden' (28044) panicked at tests\logs_reader_test.rs:171:13:
test result: FAILED. 12 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
  left: Running
 right: Done
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_maps_known_and_unknown_enum_values stdout ----
thread 'logs_reader_maps_known_and_unknown_enum_values' (23068) panicked at tests\logs_reader_test.rs:399:5:
assertion `left == right` failed
  left: Running
 right: Done
---- logs_reader_root_transcript_exact_facts stdout ----
thread 'logs_reader_root_transcript_exact_facts' (8948) panicked at tests\logs_reader_test.rs:240:5:
assertion `left == right` failed
  left: 0
 right: 92
---- logs_reader_transcripts_match_golden stdout ----
thread 'logs_reader_transcripts_match_golden' (28044) panicked at tests\logs_reader_test.rs:171:13:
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

### RUN-621 — MUT-023 restored
- Время: 2026-10-24T11:03:31.746Z · длительность 6.6s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-621.log` (sha256 0a5b2f708ea5c048)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.45s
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

### MUT-023 — итог: status_done_mapping
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `"DONE" => TranscriptStatus::Done,` → `"DONE" => TranscriptStatus::Running,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-619 (exit 0) · mutant RUN-620 (exit 101) · restored RUN-621 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 16 failed)**

### MUT-024 — task_prefix_check (начат)
### RUN-622 — MUT-024 baseline
- Время: 2026-10-24T11:03:38.637Z · длительность 6.5s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-622.log` (sha256 5ff5eb3e3a7770ef)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.38s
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

### RUN-623 — MUT-024 mutant
- Время: 2026-10-24T11:03:45.274Z · длительность 6.7s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-623.log` (sha256 9af0f075ae0672fc)

```text
test logs_reader_task_logs_match_real_files ... FAILED
test logs_reader_task_logs_names_and_contents ... FAILED
test logs_reader_task_logs_reject_unexpected_entries ... FAILED
thread 'logs_reader_task_logs_match_real_files' (17704) panicked at tests\logs_reader_test.rs:329:56:
thread 'logs_reader_task_logs_names_and_contents' (21060) panicked at tests\logs_reader_test.rs:682:47:
thread 'logs_reader_task_logs_reject_unexpected_entries' (31184) panicked at tests\logs_reader_test.rs:710:17:
test result: FAILED. 13 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
failures:
---- logs_reader_task_logs_match_real_files stdout ----
thread 'logs_reader_task_logs_match_real_files' (17704) panicked at tests\logs_reader_test.rs:329:56:
tasks: InvalidTaskLogFileName { path: "F:\\AI\\Antigravity\\tests\\fixtures/antigravity_logs\\7363ff4a-5f34-40b5-85c8-0b899c254816\\.system_generated/tasks", file_name: "task-51.log" }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_task_logs_names_and_contents stdout ----
thread 'logs_reader_task_logs_names_and_contents' (21060) panicked at tests\logs_reader_test.rs:682:47:
ok: InvalidTaskLogFileName { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_29672_tasks_11", file_name: "task-0.log" }
---- logs_reader_task_logs_reject_unexpected_entries stdout ----
thread 'logs_reader_task_logs_reject_unexpected_entries' (31184) panicked at tests\logs_reader_test.rs:710:17:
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

### RUN-624 — MUT-024 restored
- Время: 2026-10-24T11:03:52.066Z · длительность 6.7s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-624.log` (sha256 613961f750a005f7)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.53s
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

### MUT-024 — итог: task_prefix_check
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `if !file_name.starts_with("task-") || !file_name.ends_with(".log") {` → `if !file_name.starts_with("task_") || !file_name.ends_with(".log") {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-622 (exit 0) · mutant RUN-623 (exit 101) · restored RUN-624 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 16 failed)**

### MUT-025 — task_slice_indices (начат)
### RUN-625 — MUT-025 baseline
- Время: 2026-10-24T11:03:59.087Z · длительность 6.5s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-625.log` (sha256 dc8f59ee459b6e9b)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.32s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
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

### RUN-626 — MUT-025 mutant
- Время: 2026-10-24T11:04:05.679Z · длительность 6.7s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-626.log` (sha256 ec21416cfe43d75f)

```text
test logs_reader_task_logs_match_real_files ... FAILED
test logs_reader_task_logs_names_and_contents ... FAILED
test logs_reader_task_logs_reject_unexpected_entries ... FAILED
thread 'logs_reader_task_logs_match_real_files' (15760) panicked at tests\logs_reader_test.rs:329:56:
thread 'logs_reader_task_logs_names_and_contents' (28292) panicked at tests\logs_reader_test.rs:682:47:
thread 'logs_reader_task_logs_reject_unexpected_entries' (9388) panicked at tests\logs_reader_test.rs:710:17:
test result: FAILED. 13 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
failures:
---- logs_reader_task_logs_match_real_files stdout ----
thread 'logs_reader_task_logs_match_real_files' (15760) panicked at tests\logs_reader_test.rs:329:56:
tasks: InvalidTaskLogFileName { path: "F:\\AI\\Antigravity\\tests\\fixtures/antigravity_logs\\7363ff4a-5f34-40b5-85c8-0b899c254816\\.system_generated/tasks", file_name: "task-51.log" }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- logs_reader_task_logs_names_and_contents stdout ----
thread 'logs_reader_task_logs_names_and_contents' (28292) panicked at tests\logs_reader_test.rs:682:47:
ok: InvalidTaskLogFileName { path: "C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_logs_test_31772_tasks_12", file_name: "task-0.log" }
---- logs_reader_task_logs_reject_unexpected_entries stdout ----
thread 'logs_reader_task_logs_reject_unexpected_entries' (9388) panicked at tests\logs_reader_test.rs:710:17:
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

### RUN-627 — MUT-025 restored
- Время: 2026-10-24T11:04:12.478Z · длительность 6.8s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-627.log` (sha256 d78ad3969ed04a41)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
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
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_root_transcript_exact_facts ... ok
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

### MUT-025 — итог: task_slice_indices
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `let inner = &file_name[5..file_name.len() - 4];` → `let inner = &file_name[4..file_name.len() - 4];`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-625 (exit 0) · mutant RUN-626 (exit 101) · restored RUN-627 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 16 failed)**

### MUT-026 — strict_task_num_leading_zero (начат)
### RUN-628 — MUT-026 baseline
- Время: 2026-10-24T11:04:19.575Z · длительность 6.6s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-628.log` (sha256 f53f5c5f5e1cf736)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.45s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-46a46087903c4a9a.exe)
running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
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

### RUN-629 — MUT-026 mutant
- Время: 2026-10-24T11:04:26.290Z · длительность 6.9s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-629.log` (sha256 33c79708e35ff05c)

```text
test logs_reader_task_logs_reject_unexpected_entries ... FAILED
thread 'logs_reader_task_logs_reject_unexpected_entries' (30308) panicked at tests\logs_reader_test.rs:713:22:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
--- tail ---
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
test logs_reader_task_logs_reject_unexpected_entries ... FAILED
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
failures:
---- logs_reader_task_logs_reject_unexpected_entries stdout ----
thread 'logs_reader_task_logs_reject_unexpected_entries' (30308) panicked at tests\logs_reader_test.rs:713:22:
task-01.log: Ok({1: TaskLogFile { origin: SubagentTaskLog, task_step_idx: 1, file_name: "task-1.log", content: "ok", byte_len: 2 }})
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    logs_reader_task_logs_reject_unexpected_entries
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test logs_reader_test`
```

### RUN-630 — MUT-026 restored
- Время: 2026-10-24T11:04:33.288Z · длительность 6.6s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-630.log` (sha256 d469cd4dc5135810)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.43s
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
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-026 — итог: strict_task_num_leading_zero
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `if num_str.starts_with('0') && num_str.len() > 1 {` → `if num_str.starts_with('0') && num_str.len() > 10 {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-628 (exit 0) · mutant RUN-629 (exit 101) · restored RUN-630 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-027 — strict_task_num_ascii_digit (начат)
### RUN-631 — MUT-027 baseline
- Время: 2026-10-24T11:04:40.191Z · длительность 6.6s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-631.log` (sha256 c2b513c7203f1b30)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.40s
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

### RUN-632 — MUT-027 mutant
- Время: 2026-10-24T11:04:46.841Z · длительность 6.7s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-632.log` (sha256 ed4d37987fbcfedf)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.58s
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

### RUN-633 — MUT-027 restored
- Время: 2026-10-24T11:04:53.676Z · длительность 6.8s
- HEAD: `5618013` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 8
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-633.log` (sha256 d7b04db108286f61)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.68s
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

### MUT-027 — итог: strict_task_num_ascii_digit
- HEAD: `5618013`
- blob: `HEAD:src-tauri/src/engine/logs_reader.rs`
- Файл: `src-tauri/src/engine/logs_reader.rs` (sha256: 693a4fb5f9c84f8e8dbcf51dbc599a792e9a57f7c885dd4ce54da8e8d442f490 · sha256 до/после: 693a4fb5f9c8 / 693a4fb5f9c8)
- Мутация: `if !num_str.chars().all(|c| c.is_ascii_digit()) {` → `if !num_str.chars().all(|c| c.is_alphanumeric()) {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test logs_reader_test`
- Прогоны: baseline RUN-631 (exit 0) · mutant RUN-632 (exit 0) · restored RUN-633 (exit 0)
- **Вердикт: SURVIVED (тест НЕ поймал мутацию)**

