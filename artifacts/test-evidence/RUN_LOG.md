# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-10-25T20:40:56.065Z, HEAD `50bd490`

### RUN-879 — cargo test
- Время: 2026-10-25T20:42:14.761Z · длительность 18.4s
- HEAD: `50bd490` · изменённых отслеживаемых файлов: 7 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-879.log` (sha256 35645bbb6cbb3b02)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 38 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.49s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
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
test step_decoder_duplicate_ids_are_errors ... ok
test step_decoder_keeps_unknown_tools_and_ignores_other_step_types ... ok
test step_decoder_detects_mismatch_between_call_and_result ... ok
test step_decoder_orphan_result_is_an_error ... ok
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

### RUN-880 — clippy all targets
- Время: 2026-10-25T20:42:40.321Z · длительность 3.1s
- HEAD: `50bd490` · изменённых отслеживаемых файлов: 7 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-880.log` (sha256 4193043b9b637170)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 2.83s
```

### RUN-881 — clippy bins lib
- Время: 2026-10-25T20:42:48.317Z · длительность 1.4s
- HEAD: `50bd490` · изменённых отслеживаемых файлов: 7 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --bins --lib -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-881.log` (sha256 5502f3de15b36bd3)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 1.28s
```

### RUN-882 — npm test
- Время: 2026-10-25T20:42:54.616Z · длительность 3.0s
- HEAD: `50bd490` · изменённых отслеживаемых файлов: 7 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-882.log` (sha256 7c7c91e719bfd77d)

```text
 Test Files  5 passed (5)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 4ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/App.test.tsx (10 tests) 333ms
 Test Files  5 passed (5)
      Tests  26 passed (26)
   Start at  21:42:55
   Duration  2.00s (transform 246ms, setup 0ms, collect 615ms, tests 352ms, environment 1.02s, prepare 799ms)
```

### RUN-883 — tsc noEmit
- Время: 2026-10-25T20:43:00.689Z · длительность 2.2s
- HEAD: `50bd490` · изменённых отслеживаемых файлов: 7 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-883.log` (sha256 e3b0c44298fc1c14)

```text

```

### MUT-001 — mut-1 Err(before_epoch) -> None (начат)
### RUN-884 — MUT-001 baseline
- Время: 2026-10-25T20:56:49.838Z · длительность 7.1s
- HEAD: `2c9c164` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-884.log` (sha256 df43d8574e82e1f4)

```text
test result: ok. 38 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.58s
--- tail ---
test duplicate_descriptor_in_two_parents_is_an_error ... ok
test file_name_mismatch_is_a_problem_and_the_file_is_not_a_session ... ok
test discovery_is_deterministic_regardless_of_root_order ... ok
test file_facts_size_and_modified_time_come_from_the_file_system ... ok
test foreign_brain_dir_present_in_two_roots_is_not_a_duplicate ... ok
test invalid_descriptor_does_not_count_as_duplicate_or_phantom ... ok
test children_are_sorted_by_spawn_step_index_then_id ... ok
test parent_missing_marks_orphan_as_root ... ok
test non_session_entries_are_ignored ... ok
test root_errors_are_typed ... ok
test real_six_sessions_have_no_problems ... ok
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test root_session_without_field_5_has_no_parent ... ok
test invalid_descriptor_file_is_a_problem_and_the_descriptor_is_ignored ... ok
test skip_mode_never_opens_a_database_even_a_broken_one ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test skip_mode_without_descriptors_has_no_parent_links ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test skip_mode_still_detects_duplicates_cycles_and_parent_mismatch_sources ... ok
test skip_mode_lists_sessions_from_file_names_and_descriptors_without_opening_databases ... ok
test problems_are_sorted_by_path_and_good_sessions_survive ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test unknown_state_is_preserved_not_rejected ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
test result: ok. 38 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.58s
```

### RUN-885 — MUT-001 mutant
- Время: 2026-10-25T20:56:57.046Z · длительность 7.4s
- HEAD: `2c9c164` · изменённых отслеживаемых файлов: 6 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-885.log` (sha256 9d294f28656b7b87)

```text
test file_facts_modified_time_before_unix_epoch_is_negative_not_lost ... FAILED
thread 'file_facts_modified_time_before_unix_epoch_is_negative_not_lost' (1860) panicked at tests\discovery_test.rs:794:9:
test result: FAILED. 37 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.57s
error: test failed, to rerun pass `--test discovery_test`
--- tail ---
test real_six_sessions_have_no_problems ... ok
test root_session_without_field_5_has_no_parent ... ok
test invalid_descriptor_file_is_a_problem_and_the_descriptor_is_ignored ... ok
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test skip_mode_never_opens_a_database_even_a_broken_one ... ok
test problems_are_sorted_by_path_and_good_sessions_survive ... ok
test skip_mode_still_detects_duplicates_cycles_and_parent_mismatch_sources ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test skip_mode_without_descriptors_has_no_parent_links ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test skip_mode_lists_sessions_from_file_names_and_descriptors_without_opening_databases ... ok
test unknown_state_is_preserved_not_rejected ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
failures:
---- file_facts_modified_time_before_unix_epoch_is_negative_not_lost stdout ----
thread 'file_facts_modified_time_before_unix_epoch_is_negative_not_lost' (1860) panicked at tests\discovery_test.rs:794:9:
assertion `left == right` failed
  left: None
 right: Some(-86400000)
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    file_facts_modified_time_before_unix_epoch_is_negative_not_lost
test result: FAILED. 37 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.57s
error: test failed, to rerun pass `--test discovery_test`
```

### RUN-886 — MUT-001 restored
- Время: 2026-10-25T20:57:04.535Z · длительность 7.5s
- HEAD: `2c9c164` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-886.log` (sha256 3d95a17e82e4d649)

```text
test result: ok. 38 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.59s
--- tail ---
test identity_reads_meta_and_parent_from_real_fixtures ... ok
test file_name_mismatch_is_a_problem_and_the_file_is_not_a_session ... ok
test file_facts_size_and_modified_time_come_from_the_file_system ... ok
test discovery_is_deterministic_regardless_of_root_order ... ok
test foreign_brain_dir_present_in_two_roots_is_not_a_duplicate ... ok
test invalid_descriptor_does_not_count_as_duplicate_or_phantom ... ok
test children_are_sorted_by_spawn_step_index_then_id ... ok
test non_session_entries_are_ignored ... ok
test parent_missing_marks_orphan_as_root ... ok
test root_errors_are_typed ... ok
test real_six_sessions_have_no_problems ... ok
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test skip_mode_never_opens_a_database_even_a_broken_one ... ok
test root_session_without_field_5_has_no_parent ... ok
test invalid_descriptor_file_is_a_problem_and_the_descriptor_is_ignored ... ok
test problems_are_sorted_by_path_and_good_sessions_survive ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test skip_mode_lists_sessions_from_file_names_and_descriptors_without_opening_databases ... ok
test skip_mode_without_descriptors_has_no_parent_links ... ok
test skip_mode_still_detects_duplicates_cycles_and_parent_mismatch_sources ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test unknown_state_is_preserved_not_rejected ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
test result: ok. 38 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.59s
```

### MUT-001 — итог: mut-1 Err(before_epoch) -> None
- HEAD: `2c9c164`
- blob: `0a18481918507838f13312724457cbd536a8cf80`
- Файл: `src-tauri/src/engine/discovery.rs` (sha256: f8aac6a5983e9eb6c10062056c23e0d10b8406b032a53281e3662c32380f12f2 · sha256 до/после: f8aac6a5983e / f8aac6a5983e)
- Мутация: `Err(e) => Some(-(e.duration().as_millis() as i64)),` → `Err(_) => None,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test` · режим: только код выхода
- Прогоны: baseline RUN-884 (exit 0) · mutant RUN-885 (exit 101) · restored RUN-886 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-002 — mut-2 remove minus from negative ms (начат)
### RUN-887 — MUT-002 baseline
- Время: 2026-10-25T20:57:27.750Z · длительность 6.6s
- HEAD: `2c9c164` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-887.log` (sha256 b681a030865f8c10)

```text
test result: ok. 38 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
--- tail ---
test identity_reads_meta_and_parent_from_real_fixtures ... ok
test file_name_mismatch_is_a_problem_and_the_file_is_not_a_session ... ok
test discovery_is_deterministic_regardless_of_root_order ... ok
test foreign_brain_dir_present_in_two_roots_is_not_a_duplicate ... ok
test file_facts_size_and_modified_time_come_from_the_file_system ... ok
test children_are_sorted_by_spawn_step_index_then_id ... ok
test invalid_descriptor_does_not_count_as_duplicate_or_phantom ... ok
test non_session_entries_are_ignored ... ok
test parent_missing_marks_orphan_as_root ... ok
test root_errors_are_typed ... ok
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test invalid_descriptor_file_is_a_problem_and_the_descriptor_is_ignored ... ok
test root_session_without_field_5_has_no_parent ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test skip_mode_never_opens_a_database_even_a_broken_one ... ok
test real_six_sessions_have_no_problems ... ok
test problems_are_sorted_by_path_and_good_sessions_survive ... ok
test skip_mode_without_descriptors_has_no_parent_links ... ok
test skip_mode_still_detects_duplicates_cycles_and_parent_mismatch_sources ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test skip_mode_lists_sessions_from_file_names_and_descriptors_without_opening_databases ... ok
test unknown_state_is_preserved_not_rejected ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
test result: ok. 38 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
```

### RUN-888 — MUT-002 mutant
- Время: 2026-10-25T20:57:34.481Z · длительность 6.8s
- HEAD: `2c9c164` · изменённых отслеживаемых файлов: 6 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-888.log` (sha256 c073554a1716d2ee)

```text
test file_facts_modified_time_before_unix_epoch_is_negative_not_lost ... FAILED
thread 'file_facts_modified_time_before_unix_epoch_is_negative_not_lost' (17264) panicked at tests\discovery_test.rs:794:9:
test result: FAILED. 37 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.49s
error: test failed, to rerun pass `--test discovery_test`
--- tail ---
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test invalid_descriptor_file_is_a_problem_and_the_descriptor_is_ignored ... ok
test real_six_sessions_have_no_problems ... ok
test root_session_without_field_5_has_no_parent ... ok
test skip_mode_never_opens_a_database_even_a_broken_one ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test problems_are_sorted_by_path_and_good_sessions_survive ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test skip_mode_without_descriptors_has_no_parent_links ... ok
test skip_mode_still_detects_duplicates_cycles_and_parent_mismatch_sources ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test skip_mode_lists_sessions_from_file_names_and_descriptors_without_opening_databases ... ok
test unknown_state_is_preserved_not_rejected ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
failures:
---- file_facts_modified_time_before_unix_epoch_is_negative_not_lost stdout ----
thread 'file_facts_modified_time_before_unix_epoch_is_negative_not_lost' (17264) panicked at tests\discovery_test.rs:794:9:
assertion `left == right` failed
  left: Some(86400000)
 right: Some(-86400000)
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    file_facts_modified_time_before_unix_epoch_is_negative_not_lost
test result: FAILED. 37 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.49s
error: test failed, to rerun pass `--test discovery_test`
```

### RUN-889 — MUT-002 restored
- Время: 2026-10-25T20:57:41.424Z · длительность 6.9s
- HEAD: `2c9c164` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-889.log` (sha256 5f4b85a15ce4b76e)

```text
test result: ok. 38 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
--- tail ---
test file_name_mismatch_is_a_problem_and_the_file_is_not_a_session ... ok
test discovery_is_deterministic_regardless_of_root_order ... ok
test identity_reads_meta_and_parent_from_real_fixtures ... ok
test file_facts_size_and_modified_time_come_from_the_file_system ... ok
test foreign_brain_dir_present_in_two_roots_is_not_a_duplicate ... ok
test invalid_descriptor_does_not_count_as_duplicate_or_phantom ... ok
test children_are_sorted_by_spawn_step_index_then_id ... ok
test parent_missing_marks_orphan_as_root ... ok
test non_session_entries_are_ignored ... ok
test root_errors_are_typed ... ok
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test root_session_without_field_5_has_no_parent ... ok
test invalid_descriptor_file_is_a_problem_and_the_descriptor_is_ignored ... ok
test skip_mode_never_opens_a_database_even_a_broken_one ... ok
test real_six_sessions_have_no_problems ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test problems_are_sorted_by_path_and_good_sessions_survive ... ok
test skip_mode_without_descriptors_has_no_parent_links ... ok
test skip_mode_still_detects_duplicates_cycles_and_parent_mismatch_sources ... ok
test skip_mode_lists_sessions_from_file_names_and_descriptors_without_opening_databases ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test unknown_state_is_preserved_not_rejected ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
test result: ok. 38 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
```

### MUT-002 — итог: mut-2 remove minus from negative ms
- HEAD: `2c9c164`
- blob: `0a18481918507838f13312724457cbd536a8cf80`
- Файл: `src-tauri/src/engine/discovery.rs` (sha256: f8aac6a5983e9eb6c10062056c23e0d10b8406b032a53281e3662c32380f12f2 · sha256 до/после: f8aac6a5983e / f8aac6a5983e)
- Мутация: `Err(e) => Some(-(e.duration().as_millis() as i64)),` → `Err(e) => Some(e.duration().as_millis() as i64),`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test` · режим: только код выхода
- Прогоны: baseline RUN-887 (exit 0) · mutant RUN-888 (exit 101) · restored RUN-889 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-003 — mut-3 as_millis to as_secs for pre-epoch (начат)
### RUN-890 — MUT-003 baseline
- Время: 2026-10-25T20:58:03.103Z · длительность 6.7s
- HEAD: `2c9c164` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-890.log` (sha256 6058347af6d2993d)

```text
test result: ok. 38 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.52s
--- tail ---
test identity_reads_meta_and_parent_from_real_fixtures ... ok
test file_name_mismatch_is_a_problem_and_the_file_is_not_a_session ... ok
test file_facts_size_and_modified_time_come_from_the_file_system ... ok
test discovery_is_deterministic_regardless_of_root_order ... ok
test foreign_brain_dir_present_in_two_roots_is_not_a_duplicate ... ok
test children_are_sorted_by_spawn_step_index_then_id ... ok
test invalid_descriptor_does_not_count_as_duplicate_or_phantom ... ok
test parent_missing_marks_orphan_as_root ... ok
test non_session_entries_are_ignored ... ok
test root_errors_are_typed ... ok
test root_session_without_field_5_has_no_parent ... ok
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test invalid_descriptor_file_is_a_problem_and_the_descriptor_is_ignored ... ok
test real_six_sessions_have_no_problems ... ok
test skip_mode_never_opens_a_database_even_a_broken_one ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test problems_are_sorted_by_path_and_good_sessions_survive ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test skip_mode_without_descriptors_has_no_parent_links ... ok
test skip_mode_still_detects_duplicates_cycles_and_parent_mismatch_sources ... ok
test skip_mode_lists_sessions_from_file_names_and_descriptors_without_opening_databases ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test unknown_state_is_preserved_not_rejected ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
test result: ok. 38 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.52s
```

### RUN-891 — MUT-003 mutant
- Время: 2026-10-25T20:58:09.935Z · длительность 7.7s
- HEAD: `2c9c164` · изменённых отслеживаемых файлов: 6 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-891.log` (sha256 05b62a0d241d73c9)

```text
test file_facts_modified_time_before_unix_epoch_is_negative_not_lost ... FAILED
thread 'file_facts_modified_time_before_unix_epoch_is_negative_not_lost' (10912) panicked at tests\discovery_test.rs:794:9:
test result: FAILED. 37 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.61s
error: test failed, to rerun pass `--test discovery_test`
--- tail ---
test real_six_sessions_have_no_problems ... ok
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test root_session_without_field_5_has_no_parent ... ok
test invalid_descriptor_file_is_a_problem_and_the_descriptor_is_ignored ... ok
test skip_mode_never_opens_a_database_even_a_broken_one ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test skip_mode_without_descriptors_has_no_parent_links ... ok
test skip_mode_still_detects_duplicates_cycles_and_parent_mismatch_sources ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test problems_are_sorted_by_path_and_good_sessions_survive ... ok
test skip_mode_lists_sessions_from_file_names_and_descriptors_without_opening_databases ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test unknown_state_is_preserved_not_rejected ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
failures:
---- file_facts_modified_time_before_unix_epoch_is_negative_not_lost stdout ----
thread 'file_facts_modified_time_before_unix_epoch_is_negative_not_lost' (10912) panicked at tests\discovery_test.rs:794:9:
assertion `left == right` failed
  left: Some(-86400)
 right: Some(-86400000)
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    file_facts_modified_time_before_unix_epoch_is_negative_not_lost
test result: FAILED. 37 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.61s
error: test failed, to rerun pass `--test discovery_test`
```

### RUN-892 — MUT-003 restored
- Время: 2026-10-25T20:58:17.729Z · длительность 7.9s
- HEAD: `2c9c164` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-892.log` (sha256 6e967a7a9e9de0d4)

```text
test result: ok. 38 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.57s
--- tail ---
test identity_reads_meta_and_parent_from_real_fixtures ... ok
test file_name_mismatch_is_a_problem_and_the_file_is_not_a_session ... ok
test discovery_is_deterministic_regardless_of_root_order ... ok
test file_facts_size_and_modified_time_come_from_the_file_system ... ok
test foreign_brain_dir_present_in_two_roots_is_not_a_duplicate ... ok
test invalid_descriptor_does_not_count_as_duplicate_or_phantom ... ok
test children_are_sorted_by_spawn_step_index_then_id ... ok
test parent_missing_marks_orphan_as_root ... ok
test non_session_entries_are_ignored ... ok
test root_errors_are_typed ... ok
test invalid_descriptor_file_is_a_problem_and_the_descriptor_is_ignored ... ok
test root_session_without_field_5_has_no_parent ... ok
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test skip_mode_never_opens_a_database_even_a_broken_one ... ok
test real_six_sessions_have_no_problems ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test problems_are_sorted_by_path_and_good_sessions_survive ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test skip_mode_still_detects_duplicates_cycles_and_parent_mismatch_sources ... ok
test skip_mode_without_descriptors_has_no_parent_links ... ok
test skip_mode_lists_sessions_from_file_names_and_descriptors_without_opening_databases ... ok
test unknown_state_is_preserved_not_rejected ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
test result: ok. 38 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.57s
```

### MUT-003 — итог: mut-3 as_millis to as_secs for pre-epoch
- HEAD: `2c9c164`
- blob: `0a18481918507838f13312724457cbd536a8cf80`
- Файл: `src-tauri/src/engine/discovery.rs` (sha256: f8aac6a5983e9eb6c10062056c23e0d10b8406b032a53281e3662c32380f12f2 · sha256 до/после: f8aac6a5983e / f8aac6a5983e)
- Мутация: `Err(e) => Some(-(e.duration().as_millis() as i64)),` → `Err(e) => Some(-(e.duration().as_secs() as i64)),`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test` · режим: только код выхода
- Прогоны: baseline RUN-890 (exit 0) · mutant RUN-891 (exit 101) · restored RUN-892 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-004 — mut-4 cycle detector path_index pos 0 instead of len (начат)
### RUN-893 — MUT-004 baseline
- Время: 2026-10-25T20:58:39.053Z · длительность 6.9s
- HEAD: `2c9c164` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-893.log` (sha256 d8956efe93489f3d)

```text
test result: ok. 38 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
--- tail ---
test identity_reads_meta_and_parent_from_real_fixtures ... ok
test file_facts_size_and_modified_time_come_from_the_file_system ... ok
test file_name_mismatch_is_a_problem_and_the_file_is_not_a_session ... ok
test discovery_is_deterministic_regardless_of_root_order ... ok
test foreign_brain_dir_present_in_two_roots_is_not_a_duplicate ... ok
test children_are_sorted_by_spawn_step_index_then_id ... ok
test invalid_descriptor_does_not_count_as_duplicate_or_phantom ... ok
test parent_missing_marks_orphan_as_root ... ok
test non_session_entries_are_ignored ... ok
test root_errors_are_typed ... ok
test root_session_without_field_5_has_no_parent ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test real_six_sessions_have_no_problems ... ok
test invalid_descriptor_file_is_a_problem_and_the_descriptor_is_ignored ... ok
test skip_mode_never_opens_a_database_even_a_broken_one ... ok
test problems_are_sorted_by_path_and_good_sessions_survive ... ok
test skip_mode_without_descriptors_has_no_parent_links ... ok
test skip_mode_still_detects_duplicates_cycles_and_parent_mismatch_sources ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test skip_mode_lists_sessions_from_file_names_and_descriptors_without_opening_databases ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test unknown_state_is_preserved_not_rejected ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
test result: ok. 38 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
```

### RUN-894 — MUT-004 mutant
- Время: 2026-10-25T20:58:46.028Z · длительность 7.1s
- HEAD: `2c9c164` · изменённых отслеживаемых файлов: 6 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-894.log` (sha256 4e119b3c06bea25e)

```text
test cycles_are_detected_with_canonical_rotation ... FAILED
thread 'cycles_are_detected_with_canonical_rotation' (11572) panicked at tests\discovery_test.rs:592:5:
test result: FAILED. 37 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.52s
error: test failed, to rerun pass `--test discovery_test`
--- tail ---
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test real_six_sessions_have_no_problems ... ok
test root_session_without_field_5_has_no_parent ... ok
test invalid_descriptor_file_is_a_problem_and_the_descriptor_is_ignored ... ok
test skip_mode_never_opens_a_database_even_a_broken_one ... ok
test skip_mode_without_descriptors_has_no_parent_links ... ok
test skip_mode_still_detects_duplicates_cycles_and_parent_mismatch_sources ... ok
test problems_are_sorted_by_path_and_good_sessions_survive ... ok
test cycles_are_detected_with_canonical_rotation ... FAILED
test skip_mode_lists_sessions_from_file_names_and_descriptors_without_opening_databases ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test unknown_state_is_preserved_not_rejected ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
failures:
---- cycles_are_detected_with_canonical_rotation stdout ----
thread 'cycles_are_detected_with_canonical_rotation' (11572) panicked at tests\discovery_test.rs:592:5:
assertion `left == right` failed
  left: CycleDetected { cycle: ["a", "c", "b", "d"] }
 right: CycleDetected { cycle: ["b", "d", "c"] }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    cycles_are_detected_with_canonical_rotation
test result: FAILED. 37 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.52s
error: test failed, to rerun pass `--test discovery_test`
```

### RUN-895 — MUT-004 restored
- Время: 2026-10-25T20:58:53.201Z · длительность 6.7s
- HEAD: `2c9c164` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-895.log` (sha256 d59cd82b695a03ba)

```text
test result: ok. 38 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
--- tail ---
test identity_reads_meta_and_parent_from_real_fixtures ... ok
test file_name_mismatch_is_a_problem_and_the_file_is_not_a_session ... ok
test discovery_is_deterministic_regardless_of_root_order ... ok
test file_facts_size_and_modified_time_come_from_the_file_system ... ok
test foreign_brain_dir_present_in_two_roots_is_not_a_duplicate ... ok
test invalid_descriptor_does_not_count_as_duplicate_or_phantom ... ok
test children_are_sorted_by_spawn_step_index_then_id ... ok
test parent_missing_marks_orphan_as_root ... ok
test non_session_entries_are_ignored ... ok
test root_errors_are_typed ... ok
test invalid_descriptor_file_is_a_problem_and_the_descriptor_is_ignored ... ok
test root_session_without_field_5_has_no_parent ... ok
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test skip_mode_never_opens_a_database_even_a_broken_one ... ok
test real_six_sessions_have_no_problems ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test problems_are_sorted_by_path_and_good_sessions_survive ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test skip_mode_still_detects_duplicates_cycles_and_parent_mismatch_sources ... ok
test skip_mode_lists_sessions_from_file_names_and_descriptors_without_opening_databases ... ok
test skip_mode_without_descriptors_has_no_parent_links ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test unknown_state_is_preserved_not_rejected ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
test result: ok. 38 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
```

### MUT-004 — итог: mut-4 cycle detector path_index pos 0 instead of len
- HEAD: `2c9c164`
- blob: `0a18481918507838f13312724457cbd536a8cf80`
- Файл: `src-tauri/src/engine/discovery.rs` (sha256: f8aac6a5983e9eb6c10062056c23e0d10b8406b032a53281e3662c32380f12f2 · sha256 до/после: f8aac6a5983e / f8aac6a5983e)
- Мутация: `path_index.insert(curr.clone(), path_list.len());` → `path_index.insert(curr.clone(), 0);`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test` · режим: только код выхода
- Прогоны: baseline RUN-893 (exit 0) · mutant RUN-894 (exit 101) · restored RUN-895 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### RUN-896 — cargo test post-fmt
- Время: 2026-10-25T21:00:07.903Z · длительность 17.0s
- HEAD: `3104e76` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-896.log` (sha256 7673d6f8a06e8865)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 38 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
test result: ok. 20 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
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
test step_decoder_duplicate_ids_are_errors ... ok
test step_decoder_keeps_unknown_tools_and_ignores_other_step_types ... ok
test step_decoder_detects_mismatch_between_call_and_result ... ok
test step_decoder_orphan_result_is_an_error ... ok
test step_decoder_pairs_by_call_id_not_by_position ... ok
test step_decoder_reports_missing_and_empty_required_fields ... ok
test step_decoder_unpaired_call_has_no_result ... ok
test step_decoder_validates_arguments_json ... ok
test step_decoder_wraps_wire_errors_with_context ... ok
test step_decoder_multi_call_steps_pair_results_by_call_id ... ok
test step_decoder_root_file_calls_have_exact_paths_and_ranges ... ok
test step_decoder_real_session_without_some_result_steps_reports_none ... ok
test step_decoder_matches_golden_for_every_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-897 — clippy all-targets post-fmt
- Время: 2026-10-25T21:00:30.981Z · длительность 2.8s
- HEAD: `3104e76` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-897.log` (sha256 f9feb267451046b5)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 2.67s
```

### RUN-898 — capture UNIT_RESULTS.md
- Время: 2026-10-25T21:00:46.779Z · длительность 2.9s
- HEAD: `3104e76` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-898.log` (sha256 6be184ce1fc3816d)

```text
 Test Files  5 passed (5)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 3ms
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ src/App.test.tsx (10 tests) 339ms
 Test Files  5 passed (5)
      Tests  26 passed (26)
   Start at  22:00:47
   Duration  1.90s (transform 246ms, setup 0ms, collect 577ms, tests 359ms, environment 972ms, prepare 784ms)
```

