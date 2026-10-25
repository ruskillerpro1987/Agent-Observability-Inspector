# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-10-24T22:27:29.157Z, HEAD `4118e84`

### RUN-815 — step-1.6-discovery-29
- Время: 2026-10-24T22:27:42.495Z · длительность 7.1s
- HEAD: `4118e84` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-815.log` (sha256 a7222e69f03c4f35)

```text
test result: ok. 29 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.43s
--- tail ---
test descriptor_without_database_creates_phantom_session ... ok
test database_without_metadata_blob_table_is_an_error ... ok
test brain_dir_is_none_without_directory_and_foreign_brain_dirs_are_ignored ... ok
test descriptor_parent_is_used_when_database_has_no_parent_field ... ok
test discovery_real_six_sessions_without_descriptors_still_link_by_database ... ok
test discovery_real_six_sessions_match_golden ... ok
test duplicate_database_across_roots_is_an_error ... ok
test identity_reads_meta_and_parent_from_real_fixtures ... ok
test file_name_must_match_cascade_id ... ok
test duplicate_descriptor_in_two_parents_is_an_error ... ok
test foreign_brain_dir_present_in_two_roots_is_not_a_duplicate ... ok
test discovery_is_deterministic_regardless_of_root_order ... ok
test invalid_descriptor_file_in_tree_is_an_error_with_its_path ... ok
test root_errors_are_typed ... ok
test children_are_sorted_by_spawn_step_index_then_id ... ok
test parent_missing_marks_orphan_as_root ... ok
test non_session_entries_are_ignored ... ok
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test root_session_without_field_5_has_no_parent ... ok
test unknown_state_is_preserved_not_rejected ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
test result: ok. 29 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.43s
```

### RUN-816 — step-1.6-full-cargo-test
- Время: 2026-10-24T22:28:03.042Z · длительность 13.5s
- HEAD: `4118e84` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-816.log` (sha256 7a405a1233a9965a)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 29 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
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
test step_decoder_duplicate_ids_are_errors ... ok
test step_decoder_detects_mismatch_between_call_and_result ... ok
test step_decoder_keeps_unknown_tools_and_ignores_other_step_types ... ok
test step_decoder_orphan_result_is_an_error ... ok
test step_decoder_pairs_by_call_id_not_by_position ... ok
test step_decoder_reports_missing_and_empty_required_fields ... ok
test step_decoder_unpaired_call_has_no_result ... ok
test step_decoder_validates_arguments_json ... ok
test step_decoder_wraps_wire_errors_with_context ... ok
test step_decoder_root_file_calls_have_exact_paths_and_ranges ... ok
test step_decoder_multi_call_steps_pair_results_by_call_id ... ok
test step_decoder_real_session_without_some_result_steps_reports_none ... ok
test step_decoder_matches_golden_for_every_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-817 — step-1.6-cargo-check-tests
- Время: 2026-10-24T22:28:20.970Z · длительность 1.5s
- HEAD: `4118e84` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo check --tests --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-817.log` (sha256 f20f6d0fdb5f016f)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 1.37s
```

### RUN-818 — step-1.6-tsc-noEmit
- Время: 2026-10-24T22:28:27.005Z · длительность 1.9s
- HEAD: `4118e84` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-818.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-819 — step-1.6-vitest
- Время: 2026-10-24T22:28:34.908Z · длительность 2.9s
- HEAD: `4118e84` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-819.log` (sha256 592cb356527d291a)

```text
 Test Files  5 passed (5)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 7ms
 ✓ src/App.test.tsx (10 tests) 333ms
 Test Files  5 passed (5)
      Tests  26 passed (26)
   Start at  00:28:35
   Duration  1.88s (transform 250ms, setup 0ms, collect 538ms, tests 350ms, environment 958ms, prepare 695ms)
```

### RUN-820 — step-1.6-build
- Время: 2026-10-24T22:28:45.094Z · длительность 2.7s
- HEAD: `4118e84` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-820.log` (sha256 bb5fa243fd819ccc)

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
✓ built in 793ms
```

### MUT-001 — scan brain cascade_id if true (начат)
### RUN-821 — MUT-001 baseline
- Время: 2026-10-24T22:29:24.864Z · длительность 6.4s
- HEAD: `4118e84` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-821.log` (sha256 49c3d5d2f36e280a)

```text
test result: ok. 29 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.42s
--- tail ---
test brain_dir_is_none_without_directory_and_foreign_brain_dirs_are_ignored ... ok
test descriptor_without_database_creates_phantom_session ... ok
test database_without_metadata_blob_table_is_an_error ... ok
test descriptor_parent_is_used_when_database_has_no_parent_field ... ok
test discovery_real_six_sessions_without_descriptors_still_link_by_database ... ok
test discovery_real_six_sessions_match_golden ... ok
test file_name_must_match_cascade_id ... ok
test duplicate_database_across_roots_is_an_error ... ok
test identity_reads_meta_and_parent_from_real_fixtures ... ok
test duplicate_descriptor_in_two_parents_is_an_error ... ok
test foreign_brain_dir_present_in_two_roots_is_not_a_duplicate ... ok
test discovery_is_deterministic_regardless_of_root_order ... ok
test invalid_descriptor_file_in_tree_is_an_error_with_its_path ... ok
test non_session_entries_are_ignored ... ok
test root_errors_are_typed ... ok
test children_are_sorted_by_spawn_step_index_then_id ... ok
test parent_missing_marks_orphan_as_root ... ok
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test root_session_without_field_5_has_no_parent ... ok
test unknown_state_is_preserved_not_rejected ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
test result: ok. 29 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.42s
```

### RUN-822 — MUT-001 mutant
- Время: 2026-10-24T22:29:31.324Z · длительность 6.5s
- HEAD: `4118e84` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-822.log` (sha256 c1f79fa68e023b0c)

```text
test foreign_brain_dir_present_in_two_roots_is_not_a_duplicate ... FAILED
thread 'foreign_brain_dir_present_in_two_roots_is_not_a_duplicate' (21312) panicked at tests\discovery_test.rs:138:49:
test result: FAILED. 28 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.43s
error: test failed, to rerun pass `--test discovery_test`
--- tail ---
test identity_reads_meta_and_parent_from_real_fixtures ... ok
test duplicate_descriptor_in_two_parents_is_an_error ... ok
test foreign_brain_dir_present_in_two_roots_is_not_a_duplicate ... FAILED
test discovery_is_deterministic_regardless_of_root_order ... ok
test invalid_descriptor_file_in_tree_is_an_error_with_its_path ... ok
test root_errors_are_typed ... ok
test non_session_entries_are_ignored ... ok
test parent_missing_marks_orphan_as_root ... ok
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test children_are_sorted_by_spawn_step_index_then_id ... ok
test root_session_without_field_5_has_no_parent ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test unknown_state_is_preserved_not_rejected ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
failures:
---- foreign_brain_dir_present_in_two_roots_is_not_a_duplicate stdout ----
thread 'foreign_brain_dir_present_in_two_roots_is_not_a_duplicate' (21312) panicked at tests\discovery_test.rs:138:49:
discover_sessions: duplicate session tempmediaStorage: C:\Users\Admin\AppData\Local\Temp\agi_disc_test_2312_foreign1_17\brain\tempmediaStorage and C:\Users\Admin\AppData\Local\Temp\agi_disc_test_2312_foreign2_22\brain\tempmediaStorage
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    foreign_brain_dir_present_in_two_roots_is_not_a_duplicate
test result: FAILED. 28 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.43s
error: test failed, to rerun pass `--test discovery_test`
```

### RUN-823 — MUT-001 restored
- Время: 2026-10-24T22:29:37.911Z · длительность 6.6s
- HEAD: `4118e84` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-823.log` (sha256 c770f33bc272b117)

```text
test result: ok. 29 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
--- tail ---
test descriptor_without_database_creates_phantom_session ... ok
test database_without_metadata_blob_table_is_an_error ... ok
test brain_dir_is_none_without_directory_and_foreign_brain_dirs_are_ignored ... ok
test descriptor_parent_is_used_when_database_has_no_parent_field ... ok
test discovery_real_six_sessions_without_descriptors_still_link_by_database ... ok
test discovery_real_six_sessions_match_golden ... ok
test file_name_must_match_cascade_id ... ok
test identity_reads_meta_and_parent_from_real_fixtures ... ok
test duplicate_database_across_roots_is_an_error ... ok
test duplicate_descriptor_in_two_parents_is_an_error ... ok
test foreign_brain_dir_present_in_two_roots_is_not_a_duplicate ... ok
test discovery_is_deterministic_regardless_of_root_order ... ok
test invalid_descriptor_file_in_tree_is_an_error_with_its_path ... ok
test root_errors_are_typed ... ok
test non_session_entries_are_ignored ... ok
test parent_missing_marks_orphan_as_root ... ok
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test children_are_sorted_by_spawn_step_index_then_id ... ok
test root_session_without_field_5_has_no_parent ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test unknown_state_is_preserved_not_rejected ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
test result: ok. 29 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
```

### MUT-001 — итог: scan brain cascade_id if true
- HEAD: `4118e84`
- blob: `4805970d2f0c11f5c75c763ee8a653c33532f7de`
- Файл: `src-tauri/src/engine/discovery.rs` (sha256: 0cafa4702fa7f440d0136059b4e8c6c12161367944ab963f6aaab954197543eb · sha256 до/после: 0cafa4702fa7 / 0cafa4702fa7)
- Мутация: `                if all_session_ids.contains(&id) {` → `                if true {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Прогоны: baseline RUN-821 (exit 0) · mutant RUN-822 (exit 101) · restored RUN-823 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 29 failed)**

### MUT-002 — scan brain cascade_id skip is_dir check (начат)
### RUN-824 — MUT-002 baseline
- Время: 2026-10-24T22:29:51.555Z · длительность 6.4s
- HEAD: `4118e84` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-824.log` (sha256 63811fa34e65b264)

```text
test result: ok. 29 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.45s
--- tail ---
test broken_database_is_an_error_with_db_source ... ok
test brain_dir_is_none_without_directory_and_foreign_brain_dirs_are_ignored ... ok
test database_without_metadata_blob_table_is_an_error ... ok
test descriptor_parent_is_used_when_database_has_no_parent_field ... ok
test discovery_real_six_sessions_without_descriptors_still_link_by_database ... ok
test discovery_real_six_sessions_match_golden ... ok
test file_name_must_match_cascade_id ... ok
test identity_reads_meta_and_parent_from_real_fixtures ... ok
test duplicate_database_across_roots_is_an_error ... ok
test duplicate_descriptor_in_two_parents_is_an_error ... ok
test foreign_brain_dir_present_in_two_roots_is_not_a_duplicate ... ok
test discovery_is_deterministic_regardless_of_root_order ... ok
test children_are_sorted_by_spawn_step_index_then_id ... ok
test root_errors_are_typed ... ok
test parent_missing_marks_orphan_as_root ... ok
test invalid_descriptor_file_in_tree_is_an_error_with_its_path ... ok
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test non_session_entries_are_ignored ... ok
test root_session_without_field_5_has_no_parent ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test unknown_state_is_preserved_not_rejected ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
test result: ok. 29 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.45s
```

### RUN-825 — MUT-002 mutant
- Время: 2026-10-24T22:29:58.006Z · длительность 6.6s
- HEAD: `4118e84` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-825.log` (sha256 6af29bb22ff67027)

```text
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... FAILED
thread 'regular_files_in_brain_are_ignored_and_never_become_brain_dir' (25324) panicked at tests\discovery_test.rs:354:5:
test result: FAILED. 28 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
error: test failed, to rerun pass `--test discovery_test`
--- tail ---
test foreign_brain_dir_present_in_two_roots_is_not_a_duplicate ... ok
test discovery_is_deterministic_regardless_of_root_order ... ok
test invalid_descriptor_file_in_tree_is_an_error_with_its_path ... ok
test non_session_entries_are_ignored ... ok
test root_errors_are_typed ... ok
test parent_missing_marks_orphan_as_root ... ok
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... FAILED
test children_are_sorted_by_spawn_step_index_then_id ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test root_session_without_field_5_has_no_parent ... ok
test unknown_state_is_preserved_not_rejected ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
failures:
---- regular_files_in_brain_are_ignored_and_never_become_brain_dir stdout ----
thread 'regular_files_in_brain_are_ignored_and_never_become_brain_dir' (25324) panicked at tests\discovery_test.rs:354:5:
assertion `left == right` failed
  left: Some("C:\\Users\\Admin\\AppData\\Local\\Temp\\agi_disc_test_2820_brfile_25\\brain\\a")
 right: None
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    regular_files_in_brain_are_ignored_and_never_become_brain_dir
test result: FAILED. 28 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
error: test failed, to rerun pass `--test discovery_test`
```

### RUN-826 — MUT-002 restored
- Время: 2026-10-24T22:30:04.645Z · длительность 6.4s
- HEAD: `4118e84` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-826.log` (sha256 83a1c9c3c90eb179)

```text
test result: ok. 29 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
--- tail ---
test broken_database_is_an_error_with_db_source ... ok
test database_without_metadata_blob_table_is_an_error ... ok
test descriptor_without_database_creates_phantom_session ... ok
test descriptor_parent_is_used_when_database_has_no_parent_field ... ok
test discovery_real_six_sessions_without_descriptors_still_link_by_database ... ok
test discovery_real_six_sessions_match_golden ... ok
test identity_reads_meta_and_parent_from_real_fixtures ... ok
test file_name_must_match_cascade_id ... ok
test duplicate_database_across_roots_is_an_error ... ok
test duplicate_descriptor_in_two_parents_is_an_error ... ok
test foreign_brain_dir_present_in_two_roots_is_not_a_duplicate ... ok
test discovery_is_deterministic_regardless_of_root_order ... ok
test invalid_descriptor_file_in_tree_is_an_error_with_its_path ... ok
test root_errors_are_typed ... ok
test non_session_entries_are_ignored ... ok
test parent_missing_marks_orphan_as_root ... ok
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test children_are_sorted_by_spawn_step_index_then_id ... ok
test root_session_without_field_5_has_no_parent ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test unknown_state_is_preserved_not_rejected ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
test result: ok. 29 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
```

### MUT-002 — итог: scan brain cascade_id skip is_dir check
- HEAD: `4118e84`
- blob: `4805970d2f0c11f5c75c763ee8a653c33532f7de`
- Файл: `src-tauri/src/engine/discovery.rs` (sha256: 0cafa4702fa7f440d0136059b4e8c6c12161367944ab963f6aaab954197543eb · sha256 до/после: 0cafa4702fa7 / 0cafa4702fa7)
- Мутация: `                if !file_type.is_dir() {
                    continue;
                }
                let id = entry.file_name().to_string_lossy().to_string();` → `                let _ = file_type;
                let id = entry.file_name().to_string_lossy().to_string();`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Прогоны: baseline RUN-824 (exit 0) · mutant RUN-825 (exit 101) · restored RUN-826 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 29 failed)**

### MUT-003 — scan brain parent_id skip is_dir check (начат)
### RUN-827 — MUT-003 baseline
- Время: 2026-10-24T22:30:22.562Z · длительность 6.4s
- HEAD: `4118e84` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-827.log` (sha256 b0f9ef70eb0edab3)

```text
test result: ok. 29 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
--- tail ---
test brain_dir_is_none_without_directory_and_foreign_brain_dirs_are_ignored ... ok
test descriptor_without_database_creates_phantom_session ... ok
test database_without_metadata_blob_table_is_an_error ... ok
test descriptor_parent_is_used_when_database_has_no_parent_field ... ok
test discovery_real_six_sessions_without_descriptors_still_link_by_database ... ok
test discovery_real_six_sessions_match_golden ... ok
test file_name_must_match_cascade_id ... ok
test duplicate_database_across_roots_is_an_error ... ok
test identity_reads_meta_and_parent_from_real_fixtures ... ok
test duplicate_descriptor_in_two_parents_is_an_error ... ok
test foreign_brain_dir_present_in_two_roots_is_not_a_duplicate ... ok
test discovery_is_deterministic_regardless_of_root_order ... ok
test non_session_entries_are_ignored ... ok
test invalid_descriptor_file_in_tree_is_an_error_with_its_path ... ok
test root_errors_are_typed ... ok
test parent_missing_marks_orphan_as_root ... ok
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test children_are_sorted_by_spawn_step_index_then_id ... ok
test root_session_without_field_5_has_no_parent ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test unknown_state_is_preserved_not_rejected ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
test result: ok. 29 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
```

### RUN-828 — MUT-003 mutant
- Время: 2026-10-24T22:30:29.079Z · длительность 6.6s
- HEAD: `4118e84` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-828.log` (sha256 ee8afacedc16691c)

```text
test result: ok. 29 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
--- tail ---
test brain_dir_is_none_without_directory_and_foreign_brain_dirs_are_ignored ... ok
test descriptor_without_database_creates_phantom_session ... ok
test database_without_metadata_blob_table_is_an_error ... ok
test descriptor_parent_is_used_when_database_has_no_parent_field ... ok
test discovery_real_six_sessions_without_descriptors_still_link_by_database ... ok
test discovery_real_six_sessions_match_golden ... ok
test file_name_must_match_cascade_id ... ok
test duplicate_database_across_roots_is_an_error ... ok
test identity_reads_meta_and_parent_from_real_fixtures ... ok
test duplicate_descriptor_in_two_parents_is_an_error ... ok
test foreign_brain_dir_present_in_two_roots_is_not_a_duplicate ... ok
test discovery_is_deterministic_regardless_of_root_order ... ok
test invalid_descriptor_file_in_tree_is_an_error_with_its_path ... ok
test non_session_entries_are_ignored ... ok
test root_errors_are_typed ... ok
test parent_missing_marks_orphan_as_root ... ok
test children_are_sorted_by_spawn_step_index_then_id ... ok
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test root_session_without_field_5_has_no_parent ... ok
test unknown_state_is_preserved_not_rejected ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
test result: ok. 29 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
```

### RUN-829 — MUT-003 restored
- Время: 2026-10-24T22:30:35.739Z · длительность 6.5s
- HEAD: `4118e84` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-829.log` (sha256 74ea65ddf4b33848)

```text
test result: ok. 29 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
--- tail ---
test descriptor_without_database_creates_phantom_session ... ok
test database_without_metadata_blob_table_is_an_error ... ok
test brain_dir_is_none_without_directory_and_foreign_brain_dirs_are_ignored ... ok
test descriptor_parent_is_used_when_database_has_no_parent_field ... ok
test discovery_real_six_sessions_without_descriptors_still_link_by_database ... ok
test discovery_real_six_sessions_match_golden ... ok
test file_name_must_match_cascade_id ... ok
test identity_reads_meta_and_parent_from_real_fixtures ... ok
test duplicate_database_across_roots_is_an_error ... ok
test duplicate_descriptor_in_two_parents_is_an_error ... ok
test discovery_is_deterministic_regardless_of_root_order ... ok
test foreign_brain_dir_present_in_two_roots_is_not_a_duplicate ... ok
test invalid_descriptor_file_in_tree_is_an_error_with_its_path ... ok
test root_errors_are_typed ... ok
test non_session_entries_are_ignored ... ok
test parent_missing_marks_orphan_as_root ... ok
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test children_are_sorted_by_spawn_step_index_then_id ... ok
test root_session_without_field_5_has_no_parent ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test unknown_state_is_preserved_not_rejected ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok
test result: ok. 29 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
```

### MUT-003 — итог: scan brain parent_id skip is_dir check
- HEAD: `4118e84`
- blob: `4805970d2f0c11f5c75c763ee8a653c33532f7de`
- Файл: `src-tauri/src/engine/discovery.rs` (sha256: 0cafa4702fa7f440d0136059b4e8c6c12161367944ab963f6aaab954197543eb · sha256 до/после: 0cafa4702fa7 / 0cafa4702fa7)
- Мутация: `                if !file_type.is_dir() {
                    continue;
                }
                let parent_id = parent_entry.file_name().to_string_lossy().to_string();` → `                let _ = file_type;
                let parent_id = parent_entry.file_name().to_string_lossy().to_string();`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test discovery_test`
- Прогоны: baseline RUN-827 (exit 0) · mutant RUN-828 (exit 0) · restored RUN-829 (exit 0)
- **Вердикт: SURVIVED (тест НЕ поймал мутацию)**

### RUN-830 — capture UNIT_RESULTS.md
- Время: 2026-10-24T22:31:11.613Z · длительность 3.0s
- HEAD: `4118e84` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-830.log` (sha256 029117ba0f1ccbb5)

```text
 Test Files  5 passed (5)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/App.test.tsx (10 tests) 351ms
 Test Files  5 passed (5)
      Tests  26 passed (26)
   Start at  00:31:12
   Duration  1.92s (transform 161ms, setup 0ms, collect 552ms, tests 369ms, environment 989ms, prepare 698ms)
```

### RUN-831 — step 1.6b npm test
- Время: 2026-10-25T11:06:42.612Z · длительность 3.5s
- HEAD: `02e88bc` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-831.log` (sha256 706f87d0b68b420f)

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
 ✓ tests/smoke.test.ts (8 tests) 9ms
 ✓ src/App.test.tsx (10 tests) 337ms
 Test Files  5 passed (5)
      Tests  26 passed (26)
   Start at  12:06:43
   Duration  2.35s (transform 321ms, setup 0ms, collect 698ms, tests 357ms, environment 1.33s, prepare 851ms)
```

### RUN-832 — capture UNIT_RESULTS.md
- Время: 2026-10-25T11:12:33.299Z · длительность 3.5s
- HEAD: `13b006b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-832.log` (sha256 0e199ddd4454fb47)

```text
 Test Files  5 passed (5)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 4ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 6ms
 ✓ tests/smoke.test.ts (8 tests) 11ms
 ✓ src/App.test.tsx (10 tests) 341ms
 Test Files  5 passed (5)
      Tests  26 passed (26)
   Start at  12:12:34
   Duration  2.34s (transform 347ms, setup 0ms, collect 740ms, tests 365ms, environment 1.32s, prepare 899ms)
```

### RUN-833 — capture UNIT_RESULTS.md
- Время: 2026-10-25T15:42:36.068Z · длительность 3.0s
- HEAD: `38af7ad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-833.log` (sha256 1ac4ca730e1d9b99)

```text
 Test Files  5 passed (5)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 7ms
 ✓ src/App.test.tsx (10 tests) 331ms
 Test Files  5 passed (5)
      Tests  26 passed (26)
   Start at  16:42:36
   Duration  1.92s (transform 209ms, setup 0ms, collect 560ms, tests 350ms, environment 970ms, prepare 774ms)
```

