# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-10-25T16:24:07.469Z, HEAD `848ecb1`

### RUN-834 — cargo test
- Время: 2026-10-25T16:27:22.951Z · длительность 22.9s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-834.log` (sha256 a45783ec27b04e54)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 37 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.57s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.36s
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

### RUN-835 — cargo check
- Время: 2026-10-25T16:27:53.366Z · длительность 1.1s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo check --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-835.log` (sha256 f7c0f3538f30456e)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 1.02s
```

### RUN-836 — cargo clippy
- Время: 2026-10-25T16:27:59.246Z · длительность 1.5s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --bins --lib -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-836.log` (sha256 ed1b38f757f1763f)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 1.35s
```

### RUN-837 — rustfmt check
- Время: 2026-10-25T16:28:05.250Z · длительность 0.1s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `rustfmt --check --edition 2021 src-tauri/src/interfaces/session_ipc.rs src-tauri/src/interfaces/ipc_commands.rs`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-837.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-838 — npm test
- Время: 2026-10-25T16:28:15.491Z · длительность 2.9s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-838.log` (sha256 0257399f965f0681)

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
 ✓ src/App.test.tsx (10 tests) 333ms
 Test Files  5 passed (5)
      Tests  26 passed (26)
   Start at  17:28:16
   Duration  1.88s (transform 223ms, setup 0ms, collect 621ms, tests 351ms, environment 979ms, prepare 759ms)
```

### RUN-839 — tsc noEmit
- Время: 2026-10-25T16:28:23.096Z · длительность 1.8s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-839.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-840 — npm run build
- Время: 2026-10-25T16:28:30.075Z · длительность 2.6s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-840.log` (sha256 bb11477353c69d3f)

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
✓ built in 763ms
```

### MUT-001 — mut-1 Skip->Read in list (начат)
### RUN-841 — MUT-001 baseline
- Время: 2026-10-25T16:28:51.853Z · длительность 6.5s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-841.log` (sha256 a14732bb3cd9b177)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
--- tail ---
test details_dto_roundtrips_through_json ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test details_detects_database_identity_mismatch ... ok
test details_of_every_real_session_match_goldens ... ok
test list_missing_root_is_typed_error ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_never_opens_databases ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_real_six_sessions_matches_golden ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
```

### RUN-842 — MUT-001 mutant
- Время: 2026-10-25T16:28:58.400Z · длительность 6.4s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-842.log` (sha256 87a2af966792d219)

```text
test list_never_opens_databases ... FAILED
test list_real_six_sessions_matches_golden ... FAILED
thread 'list_never_opens_databases' (20780) panicked at tests\session_ipc_test.rs:231:5:
thread 'list_real_six_sessions_matches_golden' (4444) panicked at tests\session_ipc_test.rs:184:5:
test result: FAILED. 25 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.45s
error: test failed, to rerun pass `--test session_ipc_test`
--- tail ---
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
failures:
---- list_never_opens_databases stdout ----
thread 'list_never_opens_databases' (20780) panicked at tests\session_ipc_test.rs:231:5:
assertion `left == right` failed
  left: 0
 right: 1
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- list_real_six_sessions_matches_golden stdout ----
thread 'list_real_six_sessions_matches_golden' (4444) panicked at tests\session_ipc_test.rs:184:5:
assertion `left == right` failed
  left: Object {"problems": Array [], "root_ids": Array [String("7363ff4a-5f34-40b5-85c8-0b899c254816")], "sessions": Array [Object {"cascade_id": String("1641be95-b9a3-48c2-8b8f-2b57efce3ab5"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(622592), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Git Status Auditor"), "spawn_step_index": Number(24), "state": String("alive"), "state_raw": Null, "type_name": String("research"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": String("072776f0-0eae-46f3-bb3a-8d4e7a635a17")}, Object {"cascade_id": String("4e1543fd-4ce5-4034-8430-ae487152a9f7"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(753664), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Self Mirror Subagent"), "spawn_step_index": Number(78), "state": String("alive"), "state_raw": Null, "type_name": String("self"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": String("e8f4cd62-4e35-441d-8732-a81bc63ede29")}, Object {"cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "child_ids": Array [String("1641be95-b9a3-48c2-8b8f-2b57efce3ab5"), String("a82eeb88-6993-4ddc-b480-60184910fb1b"), String("4e1543fd-4ce5-4034-8430-ae487152a9f7"), String("809fe23d-dde9-4f82-b1d0-bb1fd5a48bff"), String("f9c94f6c-6520-4766-a10f-9340f645b258")], "db_modified_unix_ms": Null, "db_size_bytes": Number(2097152), "has_brain_dir": Bool(true), "has_database": Bool(true), "parent_cascade_id": Null, "parent_missing": Bool(false), "subagent": Null, "trajectory_id": String("11679288-bb7a-4662-bebd-296b56fb2b0c")}, Object {"cascade_id": String("809fe23d-dde9-4f82-b1d0-bb1fd5a48bff"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(753664), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Icon Generator Subagent"), "spawn_step_index": Number(78), "state": String("killed"), "state_raw": Null, "type_name": String("image-generator"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": String("674c81ef-f598-45f8-aa5d-38a981eb927a")}, Object {"cascade_id": String("a82eeb88-6993-4ddc-b480-60184910fb1b"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(786432), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Root Directory Auditor"), "spawn_step_index": Number(24), "state": String("alive"), "state_raw": Null, "type_name": String("research"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": String("5859c3f0-06d8-4afb-bca6-c5e9738166c5")}, Object {"cascade_id": String("f9c94f6c-6520-4766-a10f-9340f645b258"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(622592), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("File Reader Subagent"), "spawn_step_index": Number(78), "state": String("alive"), "state_raw": Null, "type_name": String("test-reader"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": String("45314be9-c05c-49fd-935b-a8f149c738e9")}]}
 right: Object {"problems": Array [], "root_ids": Array [String("7363ff4a-5f34-40b5-85c8-0b899c254816")], "sessions": Array [Object {"cascade_id": String("1641be95-b9a3-48c2-8b8f-2b57efce3ab5"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(622592), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Git Status Auditor"), "spawn_step_index": Number(24), "state": String("alive"), "state_raw": Null, "type_name": String("research"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("4e1543fd-4ce5-4034-8430-ae487152a9f7"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(753664), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Self Mirror Subagent"), "spawn_step_index": Number(78), "state": String("alive"), "state_raw": Null, "type_name": String("self"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "child_ids": Array [String("1641be95-b9a3-48c2-8b8f-2b57efce3ab5"), String("a82eeb88-6993-4ddc-b480-60184910fb1b"), String("4e1543fd-4ce5-4034-8430-ae487152a9f7"), String("809fe23d-dde9-4f82-b1d0-bb1fd5a48bff"), String("f9c94f6c-6520-4766-a10f-9340f645b258")], "db_modified_unix_ms": Null, "db_size_bytes": Number(2097152), "has_brain_dir": Bool(true), "has_database": Bool(true), "parent_cascade_id": Null, "parent_missing": Bool(false), "subagent": Null, "trajectory_id": Null}, Object {"cascade_id": String("809fe23d-dde9-4f82-b1d0-bb1fd5a48bff"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(753664), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Icon Generator Subagent"), "spawn_step_index": Number(78), "state": String("killed"), "state_raw": Null, "type_name": String("image-generator"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("a82eeb88-6993-4ddc-b480-60184910fb1b"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(786432), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Root Directory Auditor"), "spawn_step_index": Number(24), "state": String("alive"), "state_raw": Null, "type_name": String("research"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("f9c94f6c-6520-4766-a10f-9340f645b258"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(622592), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("File Reader Subagent"), "spawn_step_index": Number(78), "state": String("alive"), "state_raw": Null, "type_name": String("test-reader"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}]}
failures:
    list_never_opens_databases
    list_real_six_sessions_matches_golden
test result: FAILED. 25 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.45s
error: test failed, to rerun pass `--test session_ipc_test`
```

### RUN-843 — MUT-001 restored
- Время: 2026-10-25T16:29:04.949Z · длительность 6.6s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-843.log` (sha256 b5da1bf45c809b04)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
--- tail ---
test details_dto_roundtrips_through_json ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_detects_database_identity_mismatch ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test list_missing_root_is_typed_error ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test list_never_opens_databases ... ok
test details_marks_orphan_with_parent_missing ... ok
test details_of_every_real_session_match_goldens ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_real_six_sessions_matches_golden ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
```

### MUT-001 — итог: mut-1 Skip->Read in list
- HEAD: `848ecb1`
- blob: `HEAD:src-tauri/src/interfaces/session_ipc.rs`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: c34d42ecfa89fff503d3cc93e6b6b6e3548e72edb7ef16ffab7eb8ee12a42acf · sha256 до/после: c34d42ecfa89 / c34d42ecfa89)
- Мутация: `pub fn list_sessions_from_roots(roots: &[PathBuf]) -> Result<SessionListDto, IpcError> {
    let graph = discover_sessions_with(
        roots,
        &DiscoveryOptions {
            identity: IdentityMode::Skip,
        },
    )` → `pub fn list_sessions_from_roots(roots: &[PathBuf]) -> Result<SessionListDto, IpcError> {
    let graph = discover_sessions_with(
        roots,
        &DiscoveryOptions {
            identity: IdentityMode::Read,
        },
    )`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test` · режим: только код выхода
- Прогоны: baseline RUN-841 (exit 0) · mutant RUN-842 (exit 101) · restored RUN-843 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-002 — mut-2 has_database always true (начат)
### RUN-844 — MUT-002 baseline
- Время: 2026-10-25T16:30:05.505Z · длительность 6.4s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-844.log` (sha256 a5f66a3b5237ef2a)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s
--- tail ---
test details_dto_roundtrips_through_json ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_detects_database_identity_mismatch ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test list_missing_root_is_typed_error ... ok
test list_never_opens_databases ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test details_marks_orphan_with_parent_missing ... ok
test details_of_every_real_session_match_goldens ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_descriptor_only_session_has_no_database ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_real_six_sessions_matches_golden ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s
```

### RUN-845 — MUT-002 mutant
- Время: 2026-10-25T16:30:12.007Z · длительность 6.8s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-845.log` (sha256 5e96f47d0e1ae3b8)

```text
test list_descriptor_only_session_has_no_database ... FAILED
thread 'list_descriptor_only_session_has_no_database' (5216) panicked at tests\session_ipc_test.rs:248:5:
test result: FAILED. 26 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
error: test failed, to rerun pass `--test session_ipc_test`
--- tail ---
test details_marks_orphan_with_parent_missing ... ok
test list_never_opens_databases ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test details_of_every_real_session_match_goldens ... ok
test list_descriptor_only_session_has_no_database ... FAILED
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_real_six_sessions_matches_golden ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
failures:
---- list_descriptor_only_session_has_no_database stdout ----
thread 'list_descriptor_only_session_has_no_database' (5216) panicked at tests\session_ipc_test.rs:248:5:
assertion failed: !g.has_database
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    list_descriptor_only_session_has_no_database
test result: FAILED. 26 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
error: test failed, to rerun pass `--test session_ipc_test`
```

### RUN-846 — MUT-002 restored
- Время: 2026-10-25T16:30:18.929Z · длительность 6.8s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-846.log` (sha256 9691c1914cf34987)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
--- tail ---
test details_dto_roundtrips_through_json ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_detects_database_identity_mismatch ... ok
test details_marks_orphan_with_parent_missing ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test list_missing_root_is_typed_error ... ok
test list_never_opens_databases ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test details_of_every_real_session_match_goldens ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_real_six_sessions_matches_golden ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
```

### MUT-002 — итог: mut-2 has_database always true
- HEAD: `848ecb1`
- blob: `HEAD:src-tauri/src/interfaces/session_ipc.rs`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: c34d42ecfa89fff503d3cc93e6b6b6e3548e72edb7ef16ffab7eb8ee12a42acf · sha256 до/после: c34d42ecfa89 / c34d42ecfa89)
- Мутация: `has_database: session.db_path.is_some(),` → `has_database: true,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test` · режим: только код выхода
- Прогоны: baseline RUN-844 (exit 0) · mutant RUN-845 (exit 101) · restored RUN-846 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-003 — mut-3 Killed->alive (начат)
### RUN-847 — MUT-003 baseline
- Время: 2026-10-25T16:31:12.335Z · длительность 6.6s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-847.log` (sha256 57b32aaea333aa15)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
--- tail ---
test details_dto_roundtrips_through_json ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_detects_database_identity_mismatch ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test list_missing_root_is_typed_error ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_never_opens_databases ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test details_of_every_real_session_match_goldens ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_real_six_sessions_matches_golden ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
```

### RUN-848 — MUT-003 mutant
- Время: 2026-10-25T16:31:18.994Z · длительность 6.7s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-848.log` (sha256 c7fc32ba397a9243)

```text
test list_real_six_sessions_matches_golden ... FAILED
test list_unknown_subagent_state_keeps_raw_text ... FAILED
thread 'list_real_six_sessions_matches_golden' (23328) panicked at tests\session_ipc_test.rs:184:5:
thread 'list_unknown_subagent_state_keeps_raw_text' (23244) panicked at tests\session_ipc_test.rs:268:5:
test result: FAILED. 25 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
error: test failed, to rerun pass `--test session_ipc_test`
--- tail ---
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_unknown_subagent_state_keeps_raw_text ... FAILED
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
failures:
---- list_real_six_sessions_matches_golden stdout ----
thread 'list_real_six_sessions_matches_golden' (23328) panicked at tests\session_ipc_test.rs:184:5:
assertion `left == right` failed
  left: Object {"problems": Array [], "root_ids": Array [String("7363ff4a-5f34-40b5-85c8-0b899c254816")], "sessions": Array [Object {"cascade_id": String("1641be95-b9a3-48c2-8b8f-2b57efce3ab5"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(622592), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Git Status Auditor"), "spawn_step_index": Number(24), "state": String("alive"), "state_raw": Null, "type_name": String("research"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("4e1543fd-4ce5-4034-8430-ae487152a9f7"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(753664), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Self Mirror Subagent"), "spawn_step_index": Number(78), "state": String("alive"), "state_raw": Null, "type_name": String("self"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "child_ids": Array [String("1641be95-b9a3-48c2-8b8f-2b57efce3ab5"), String("a82eeb88-6993-4ddc-b480-60184910fb1b"), String("4e1543fd-4ce5-4034-8430-ae487152a9f7"), String("809fe23d-dde9-4f82-b1d0-bb1fd5a48bff"), String("f9c94f6c-6520-4766-a10f-9340f645b258")], "db_modified_unix_ms": Null, "db_size_bytes": Number(2097152), "has_brain_dir": Bool(true), "has_database": Bool(true), "parent_cascade_id": Null, "parent_missing": Bool(false), "subagent": Null, "trajectory_id": Null}, Object {"cascade_id": String("809fe23d-dde9-4f82-b1d0-bb1fd5a48bff"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(753664), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Icon Generator Subagent"), "spawn_step_index": Number(78), "state": String("alive"), "state_raw": Null, "type_name": String("image-generator"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("a82eeb88-6993-4ddc-b480-60184910fb1b"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(786432), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Root Directory Auditor"), "spawn_step_index": Number(24), "state": String("alive"), "state_raw": Null, "type_name": String("research"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("f9c94f6c-6520-4766-a10f-9340f645b258"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(622592), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("File Reader Subagent"), "spawn_step_index": Number(78), "state": String("alive"), "state_raw": Null, "type_name": String("test-reader"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}]}
 right: Object {"problems": Array [], "root_ids": Array [String("7363ff4a-5f34-40b5-85c8-0b899c254816")], "sessions": Array [Object {"cascade_id": String("1641be95-b9a3-48c2-8b8f-2b57efce3ab5"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(622592), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Git Status Auditor"), "spawn_step_index": Number(24), "state": String("alive"), "state_raw": Null, "type_name": String("research"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("4e1543fd-4ce5-4034-8430-ae487152a9f7"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(753664), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Self Mirror Subagent"), "spawn_step_index": Number(78), "state": String("alive"), "state_raw": Null, "type_name": String("self"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "child_ids": Array [String("1641be95-b9a3-48c2-8b8f-2b57efce3ab5"), String("a82eeb88-6993-4ddc-b480-60184910fb1b"), String("4e1543fd-4ce5-4034-8430-ae487152a9f7"), String("809fe23d-dde9-4f82-b1d0-bb1fd5a48bff"), String("f9c94f6c-6520-4766-a10f-9340f645b258")], "db_modified_unix_ms": Null, "db_size_bytes": Number(2097152), "has_brain_dir": Bool(true), "has_database": Bool(true), "parent_cascade_id": Null, "parent_missing": Bool(false), "subagent": Null, "trajectory_id": Null}, Object {"cascade_id": String("809fe23d-dde9-4f82-b1d0-bb1fd5a48bff"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(753664), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Icon Generator Subagent"), "spawn_step_index": Number(78), "state": String("killed"), "state_raw": Null, "type_name": String("image-generator"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("a82eeb88-6993-4ddc-b480-60184910fb1b"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(786432), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Root Directory Auditor"), "spawn_step_index": Number(24), "state": String("alive"), "state_raw": Null, "type_name": String("research"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("f9c94f6c-6520-4766-a10f-9340f645b258"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(622592), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("File Reader Subagent"), "spawn_step_index": Number(78), "state": String("alive"), "state_raw": Null, "type_name": String("test-reader"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}]}
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- list_unknown_subagent_state_keeps_raw_text stdout ----
thread 'list_unknown_subagent_state_keeps_raw_text' (23244) panicked at tests\session_ipc_test.rs:268:5:
assertion `left == right` failed
  left: ("alive", None)
 right: ("killed", None)
failures:
    list_real_six_sessions_matches_golden
    list_unknown_subagent_state_keeps_raw_text
test result: FAILED. 25 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
error: test failed, to rerun pass `--test session_ipc_test`
```

### RUN-849 — MUT-003 restored
- Время: 2026-10-25T16:31:25.745Z · длительность 6.5s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-849.log` (sha256 e8af80e058ca3802)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s
--- tail ---
test details_dto_roundtrips_through_json ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test details_detects_database_identity_mismatch ... ok
test list_missing_root_is_typed_error ... ok
test list_never_opens_databases ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test details_marks_orphan_with_parent_missing ... ok
test details_of_every_real_session_match_goldens ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_descriptor_only_session_has_no_database ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test list_real_six_sessions_matches_golden ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s
```

### MUT-003 — итог: mut-3 Killed->alive
- HEAD: `848ecb1`
- blob: `HEAD:src-tauri/src/interfaces/session_ipc.rs`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: c34d42ecfa89fff503d3cc93e6b6b6e3548e72edb7ef16ffab7eb8ee12a42acf · sha256 до/после: c34d42ecfa89 / c34d42ecfa89)
- Мутация: `                SubagentState::Killed => ("killed".to_string(), None),` → `                SubagentState::Killed => ("alive".to_string(), None),`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test` · режим: только код выхода
- Прогоны: baseline RUN-847 (exit 0) · mutant RUN-848 (exit 101) · restored RUN-849 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-004 — mut-4 state_raw lost for unknown (начат)
### RUN-850 — MUT-004 baseline
- Время: 2026-10-25T16:31:52.023Z · длительность 6.5s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-850.log` (sha256 796faef261428169)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
--- tail ---
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test details_dto_roundtrips_through_json ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test details_detects_database_identity_mismatch ... ok
test list_missing_root_is_typed_error ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_never_opens_databases ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test details_of_every_real_session_match_goldens ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_real_six_sessions_matches_golden ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
```

### RUN-851 — MUT-004 mutant
- Время: 2026-10-25T16:31:58.609Z · длительность 6.7s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-851.log` (sha256 c2d324a8b400895a)

```text
test list_unknown_subagent_state_keeps_raw_text ... FAILED
thread 'list_unknown_subagent_state_keeps_raw_text' (24032) panicked at tests\session_ipc_test.rs:266:5:
test result: FAILED. 26 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
error: test failed, to rerun pass `--test session_ipc_test`
--- tail ---
test list_never_opens_databases ... ok
test details_of_every_real_session_match_goldens ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_real_six_sessions_matches_golden ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... FAILED
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
failures:
---- list_unknown_subagent_state_keeps_raw_text stdout ----
thread 'list_unknown_subagent_state_keeps_raw_text' (24032) panicked at tests\session_ipc_test.rs:266:5:
assertion `left == right` failed
  left: ("unknown", None)
 right: ("unknown", Some("SUBAGENT_STATE_PAUSED"))
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    list_unknown_subagent_state_keeps_raw_text
test result: FAILED. 26 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
error: test failed, to rerun pass `--test session_ipc_test`
```

### RUN-852 — MUT-004 restored
- Время: 2026-10-25T16:32:05.437Z · длительность 6.8s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-852.log` (sha256 e1dfc28e1f11827e)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
--- tail ---
test details_dto_roundtrips_through_json ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_detects_database_identity_mismatch ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test list_missing_root_is_typed_error ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_never_opens_databases ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test details_of_every_real_session_match_goldens ... ok
test list_real_six_sessions_matches_golden ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
```

### MUT-004 — итог: mut-4 state_raw lost for unknown
- HEAD: `848ecb1`
- blob: `HEAD:src-tauri/src/interfaces/session_ipc.rs`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: c34d42ecfa89fff503d3cc93e6b6b6e3548e72edb7ef16ffab7eb8ee12a42acf · sha256 до/после: c34d42ecfa89 / c34d42ecfa89)
- Мутация: `                SubagentState::Unknown(raw) => ("unknown".to_string(), Some(raw)),` → `                SubagentState::Unknown(_raw) => ("unknown".to_string(), None),`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test` · режим: только код выхода
- Прогоны: baseline RUN-850 (exit 0) · mutant RUN-851 (exit 101) · restored RUN-852 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-005 — mut-5 remove identity_mismatch check (начат)
### RUN-853 — MUT-005 baseline
- Время: 2026-10-25T16:32:46.051Z · длительность 6.6s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-853.log` (sha256 2c5be89a0b836244)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
--- tail ---
test details_json_shape_has_exact_keys ... ok
test details_dto_roundtrips_through_json ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_detects_database_identity_mismatch ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test list_missing_root_is_typed_error ... ok
test list_never_opens_databases ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test details_of_every_real_session_match_goldens ... ok
test list_real_six_sessions_matches_golden ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
```

### RUN-854 — MUT-005 mutant
- Время: 2026-10-25T16:32:52.752Z · длительность 8.3s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-854.log` (sha256 0a2e7d4349a8480b)

```text
test details_detects_database_identity_mismatch ... FAILED
thread 'details_detects_database_identity_mismatch' (21052) panicked at tests\session_ipc_test.rs:159:48:
test result: FAILED. 26 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
error: test failed, to rerun pass `--test session_ipc_test`
--- tail ---
test list_missing_root_is_typed_error ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_never_opens_databases ... ok
test details_of_every_real_session_match_goldens ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_real_six_sessions_matches_golden ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
failures:
---- details_detects_database_identity_mismatch stdout ----
thread 'details_detects_database_identity_mismatch' (21052) panicked at tests\session_ipc_test.rs:159:48:
ожидалась ошибка: SessionDetailsDto { cascade_id: "a", trajectory: TrajectoryMeta { trajectory_id: "traj-other-id", cascade_id: "other-id", trajectory_type: 4, source: 1 }, parent_cascade_id: None, parent_missing: false, step_count: 0, steps: [] }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    details_detects_database_identity_mismatch
test result: FAILED. 26 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
error: test failed, to rerun pass `--test session_ipc_test`
```

### RUN-855 — MUT-005 restored
- Время: 2026-10-25T16:33:01.099Z · длительность 8.0s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-855.log` (sha256 c20238011171d145)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
--- tail ---
test details_json_shape_has_exact_keys ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_detects_database_identity_mismatch ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test list_missing_root_is_typed_error ... ok
test list_never_opens_databases ... ok
test details_marks_orphan_with_parent_missing ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test details_of_every_real_session_match_goldens ... ok
test list_real_six_sessions_matches_golden ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
```

### MUT-005 — итог: mut-5 remove identity_mismatch check
- HEAD: `848ecb1`
- blob: `HEAD:src-tauri/src/interfaces/session_ipc.rs`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: c34d42ecfa89fff503d3cc93e6b6b6e3548e72edb7ef16ffab7eb8ee12a42acf · sha256 до/после: c34d42ecfa89 / c34d42ecfa89)
- Мутация: `    if raw.trajectory_meta.cascade_id != session_id {
        return Err(IpcError::new(
            "identity_mismatch",
            format!(
                "database of session {session_id} reports cascade_id {}",
                raw.trajectory_meta.cascade_id
            ),
        ));
    }` → `    // removed identity check`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test` · режим: только код выхода
- Прогоны: baseline RUN-853 (exit 0) · mutant RUN-854 (exit 101) · restored RUN-855 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-006 — mut-6 Io code to db (начат)
### RUN-856 — MUT-006 baseline
- Время: 2026-10-25T16:33:46.545Z · длительность 6.5s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-856.log` (sha256 685f7e7987cf4b4b)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
--- tail ---
test details_json_shape_has_exact_keys ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test details_dto_roundtrips_through_json ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_detects_database_identity_mismatch ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test list_missing_root_is_typed_error ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_never_opens_databases ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test details_of_every_real_session_match_goldens ... ok
test list_descriptor_only_session_has_no_database ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_real_six_sessions_matches_golden ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
```

### RUN-857 — MUT-006 mutant
- Время: 2026-10-25T16:33:53.104Z · длительность 6.5s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-857.log` (sha256 89d9c893068b43f8)

```text
test discovery_error_codes_are_stable_for_every_variant ... FAILED
thread 'discovery_error_codes_are_stable_for_every_variant' (19336) panicked at tests\session_ipc_test.rs:372:9:
test result: FAILED. 26 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.38s
error: test failed, to rerun pass `--test session_ipc_test`
--- tail ---
test details_marks_orphan_with_parent_missing ... ok
test details_of_every_real_session_match_goldens ... ok
test list_real_six_sessions_matches_golden ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
failures:
---- discovery_error_codes_are_stable_for_every_variant stdout ----
thread 'discovery_error_codes_are_stable_for_every_variant' (19336) panicked at tests\session_ipc_test.rs:372:9:
assertion `left == right` failed: I/O error during discovery at p: d
  left: "db"
 right: "io"
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    discovery_error_codes_are_stable_for_every_variant
test result: FAILED. 26 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.38s
error: test failed, to rerun pass `--test session_ipc_test`
```

### RUN-858 — MUT-006 restored
- Время: 2026-10-25T16:33:59.716Z · длительность 6.4s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-858.log` (sha256 ef000af5ab63475c)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
--- tail ---
test details_dto_roundtrips_through_json ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test details_detects_database_identity_mismatch ... ok
test list_missing_root_is_typed_error ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test list_never_opens_databases ... ok
test details_of_every_real_session_match_goldens ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_descriptor_only_session_has_no_database ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_real_six_sessions_matches_golden ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
```

### MUT-006 — итог: mut-6 Io code to db
- HEAD: `848ecb1`
- blob: `HEAD:src-tauri/src/interfaces/session_ipc.rs`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: c34d42ecfa89fff503d3cc93e6b6b6e3548e72edb7ef16ffab7eb8ee12a42acf · sha256 до/после: c34d42ecfa89 / c34d42ecfa89)
- Мутация: `        DiscoveryError::Io { .. } => "io",` → `        DiscoveryError::Io { .. } => "db",`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test` · режим: только код выхода
- Прогоны: baseline RUN-856 (exit 0) · mutant RUN-857 (exit 101) · restored RUN-858 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-007 — mut-7 default_roots uses other dir (начат)
### RUN-859 — MUT-007 baseline
- Время: 2026-10-25T16:34:30.766Z · длительность 6.4s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-859.log` (sha256 e1357ebc555cc207)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
--- tail ---
test details_dto_roundtrips_through_json ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test details_detects_database_identity_mismatch ... ok
test list_missing_root_is_typed_error ... ok
test list_never_opens_databases ... ok
test details_marks_orphan_with_parent_missing ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test details_of_every_real_session_match_goldens ... ok
test list_real_six_sessions_matches_golden ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
```

### RUN-860 — MUT-007 mutant
- Время: 2026-10-25T16:34:37.263Z · длительность 6.7s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-860.log` (sha256 8653651a6df1e113)

```text
test resolve_roots_defaults_to_gemini_antigravity_under_home ... FAILED
thread 'resolve_roots_defaults_to_gemini_antigravity_under_home' (3748) panicked at tests\session_ipc_test.rs:525:5:
test result: FAILED. 26 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s
error: test failed, to rerun pass `--test session_ipc_test`
--- tail ---
test details_reports_step_decoder_errors_with_exact_text ... ok
test details_of_every_real_session_match_goldens ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_descriptor_only_session_has_no_database ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... FAILED
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_real_six_sessions_matches_golden ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
failures:
---- resolve_roots_defaults_to_gemini_antigravity_under_home stdout ----
thread 'resolve_roots_defaults_to_gemini_antigravity_under_home' (3748) panicked at tests\session_ipc_test.rs:525:5:
assertion `left == right` failed
  left: ["some\\home\\.gemini\\other"]
 right: ["some\\home\\.gemini\\antigravity"]
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    resolve_roots_defaults_to_gemini_antigravity_under_home
test result: FAILED. 26 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s
error: test failed, to rerun pass `--test session_ipc_test`
```

### RUN-861 — MUT-007 restored
- Время: 2026-10-25T16:34:44.031Z · длительность 6.5s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-861.log` (sha256 b2c2e477c4bbdb1d)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
--- tail ---
test details_dto_roundtrips_through_json ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_missing_root_is_typed_error ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test details_detects_database_identity_mismatch ... ok
test list_never_opens_databases ... ok
test details_of_every_real_session_match_goldens ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_descriptor_only_session_has_no_database ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_real_six_sessions_matches_golden ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
```

### MUT-007 — итог: mut-7 default_roots uses other dir
- HEAD: `848ecb1`
- blob: `HEAD:src-tauri/src/interfaces/session_ipc.rs`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: c34d42ecfa89fff503d3cc93e6b6b6e3548e72edb7ef16ffab7eb8ee12a42acf · sha256 до/после: c34d42ecfa89 / c34d42ecfa89)
- Мутация: `    vec![home.join(".gemini").join("antigravity")]` → `    vec![home.join(".gemini").join("other")]`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test` · режим: только код выхода
- Прогоны: baseline RUN-859 (exit 0) · mutant RUN-860 (exit 101) · restored RUN-861 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-008 — mut-8 step_count plus 1 (начат)
### RUN-862 — MUT-008 baseline
- Время: 2026-10-25T16:35:13.972Z · длительность 6.2s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-862.log` (sha256 8b905cd8fc60f743)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.30s
--- tail ---
test details_dto_roundtrips_through_json ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_detects_database_identity_mismatch ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test list_missing_root_is_typed_error ... ok
test list_never_opens_databases ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test details_of_every_real_session_match_goldens ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_descriptor_only_session_has_no_database ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_real_six_sessions_matches_golden ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.30s
```

### RUN-863 — MUT-008 mutant
- Время: 2026-10-25T16:35:20.283Z · длительность 6.6s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-863.log` (sha256 5ec3a80c2bcd73c2)

```text
test details_of_every_real_session_match_goldens ... FAILED
test details_marks_orphan_with_parent_missing ... FAILED
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... FAILED
thread 'details_of_every_real_session_match_goldens' (25948) panicked at tests\session_ipc_test.rs:394:9:
thread 'details_marks_orphan_with_parent_missing' (27588) panicked at tests\session_ipc_test.rs:499:5:
thread 'details_works_across_multiple_roots_and_keeps_unknown_step_types' (11996) panicked at tests\session_ipc_test.rs:483:5:
test result: FAILED. 24 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
error: test failed, to rerun pass `--test session_ipc_test`
--- tail ---
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
failures:
---- details_of_every_real_session_match_goldens stdout ----
thread 'details_of_every_real_session_match_goldens' (25948) panicked at tests\session_ipc_test.rs:394:9:
assertion `left == right` failed: 7363ff4a-5f34-40b5-85c8-0b899c254816 step_count
  left: 104
 right: 103
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- details_marks_orphan_with_parent_missing stdout ----
thread 'details_marks_orphan_with_parent_missing' (27588) panicked at tests\session_ipc_test.rs:499:5:
assertion `left == right` failed
  left: 1
 right: 0
---- details_works_across_multiple_roots_and_keeps_unknown_step_types stdout ----
thread 'details_works_across_multiple_roots_and_keeps_unknown_step_types' (11996) panicked at tests\session_ipc_test.rs:483:5:
assertion `left == right` failed
  left: 3
 right: 2
failures:
    details_marks_orphan_with_parent_missing
    details_of_every_real_session_match_goldens
    details_works_across_multiple_roots_and_keeps_unknown_step_types
test result: FAILED. 24 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
error: test failed, to rerun pass `--test session_ipc_test`
```

### RUN-864 — MUT-008 restored
- Время: 2026-10-25T16:35:27.028Z · длительность 6.5s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-864.log` (sha256 601054cd5e30137b)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.35s
--- tail ---
test details_dto_roundtrips_through_json ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_marks_orphan_with_parent_missing ... ok
test details_detects_database_identity_mismatch ... ok
test list_missing_root_is_typed_error ... ok
test details_of_every_real_session_match_goldens ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test list_never_opens_databases ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test list_real_six_sessions_matches_golden ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.35s
```

### MUT-008 — итог: mut-8 step_count plus 1
- HEAD: `848ecb1`
- blob: `HEAD:src-tauri/src/interfaces/session_ipc.rs`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: c34d42ecfa89fff503d3cc93e6b6b6e3548e72edb7ef16ffab7eb8ee12a42acf · sha256 до/после: c34d42ecfa89 / c34d42ecfa89)
- Мутация: `        step_count: steps.len() as u64,` → `        step_count: steps.len() as u64 + 1,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test` · режим: только код выхода
- Прогоны: baseline RUN-862 (exit 0) · mutant RUN-863 (exit 101) · restored RUN-864 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-009 — mut-9 reverse session order (начат)
### RUN-865 — MUT-009 baseline
- Время: 2026-10-25T16:36:11.571Z · длительность 6.5s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-865.log` (sha256 1a16a3ab08b7b73c)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
--- tail ---
test details_dto_roundtrips_through_json ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_detects_database_identity_mismatch ... ok
test details_of_every_real_session_match_goldens ... ok
test list_missing_root_is_typed_error ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test list_never_opens_databases ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_real_six_sessions_matches_golden ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
```

### RUN-866 — MUT-009 mutant
- Время: 2026-10-25T16:36:18.182Z · длительность 9.1s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-866.log` (sha256 d8f5a856567ed9a7)

```text
test list_real_six_sessions_matches_golden ... FAILED
test list_is_sorted_by_cascade_id ... FAILED
thread 'list_real_six_sessions_matches_golden' (12232) panicked at tests\session_ipc_test.rs:184:5:
thread 'list_is_sorted_by_cascade_id' (20836) panicked at tests\session_ipc_test.rs:222:5:
test result: FAILED. 25 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.40s
error: test failed, to rerun pass `--test session_ipc_test`
--- tail ---
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... FAILED
test list_structural_errors_keep_code_and_discovery_text ... ok
failures:
---- list_real_six_sessions_matches_golden stdout ----
thread 'list_real_six_sessions_matches_golden' (12232) panicked at tests\session_ipc_test.rs:184:5:
assertion `left == right` failed
  left: Object {"problems": Array [], "root_ids": Array [String("7363ff4a-5f34-40b5-85c8-0b899c254816")], "sessions": Array [Object {"cascade_id": String("f9c94f6c-6520-4766-a10f-9340f645b258"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(622592), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("File Reader Subagent"), "spawn_step_index": Number(78), "state": String("alive"), "state_raw": Null, "type_name": String("test-reader"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("a82eeb88-6993-4ddc-b480-60184910fb1b"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(786432), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Root Directory Auditor"), "spawn_step_index": Number(24), "state": String("alive"), "state_raw": Null, "type_name": String("research"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("809fe23d-dde9-4f82-b1d0-bb1fd5a48bff"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(753664), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Icon Generator Subagent"), "spawn_step_index": Number(78), "state": String("killed"), "state_raw": Null, "type_name": String("image-generator"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "child_ids": Array [String("1641be95-b9a3-48c2-8b8f-2b57efce3ab5"), String("a82eeb88-6993-4ddc-b480-60184910fb1b"), String("4e1543fd-4ce5-4034-8430-ae487152a9f7"), String("809fe23d-dde9-4f82-b1d0-bb1fd5a48bff"), String("f9c94f6c-6520-4766-a10f-9340f645b258")], "db_modified_unix_ms": Null, "db_size_bytes": Number(2097152), "has_brain_dir": Bool(true), "has_database": Bool(true), "parent_cascade_id": Null, "parent_missing": Bool(false), "subagent": Null, "trajectory_id": Null}, Object {"cascade_id": String("4e1543fd-4ce5-4034-8430-ae487152a9f7"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(753664), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Self Mirror Subagent"), "spawn_step_index": Number(78), "state": String("alive"), "state_raw": Null, "type_name": String("self"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("1641be95-b9a3-48c2-8b8f-2b57efce3ab5"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(622592), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Git Status Auditor"), "spawn_step_index": Number(24), "state": String("alive"), "state_raw": Null, "type_name": String("research"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}]}
 right: Object {"problems": Array [], "root_ids": Array [String("7363ff4a-5f34-40b5-85c8-0b899c254816")], "sessions": Array [Object {"cascade_id": String("1641be95-b9a3-48c2-8b8f-2b57efce3ab5"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(622592), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Git Status Auditor"), "spawn_step_index": Number(24), "state": String("alive"), "state_raw": Null, "type_name": String("research"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("4e1543fd-4ce5-4034-8430-ae487152a9f7"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(753664), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Self Mirror Subagent"), "spawn_step_index": Number(78), "state": String("alive"), "state_raw": Null, "type_name": String("self"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "child_ids": Array [String("1641be95-b9a3-48c2-8b8f-2b57efce3ab5"), String("a82eeb88-6993-4ddc-b480-60184910fb1b"), String("4e1543fd-4ce5-4034-8430-ae487152a9f7"), String("809fe23d-dde9-4f82-b1d0-bb1fd5a48bff"), String("f9c94f6c-6520-4766-a10f-9340f645b258")], "db_modified_unix_ms": Null, "db_size_bytes": Number(2097152), "has_brain_dir": Bool(true), "has_database": Bool(true), "parent_cascade_id": Null, "parent_missing": Bool(false), "subagent": Null, "trajectory_id": Null}, Object {"cascade_id": String("809fe23d-dde9-4f82-b1d0-bb1fd5a48bff"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(753664), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Icon Generator Subagent"), "spawn_step_index": Number(78), "state": String("killed"), "state_raw": Null, "type_name": String("image-generator"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("a82eeb88-6993-4ddc-b480-60184910fb1b"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(786432), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Root Directory Auditor"), "spawn_step_index": Number(24), "state": String("alive"), "state_raw": Null, "type_name": String("research"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("f9c94f6c-6520-4766-a10f-9340f645b258"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(622592), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("File Reader Subagent"), "spawn_step_index": Number(78), "state": String("alive"), "state_raw": Null, "type_name": String("test-reader"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}]}
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- list_is_sorted_by_cascade_id stdout ----
thread 'list_is_sorted_by_cascade_id' (20836) panicked at tests\session_ipc_test.rs:222:5:
assertion `left == right` failed
  left: ["z", "m", "b", "a"]
 right: ["a", "b", "m", "z"]
failures:
    list_is_sorted_by_cascade_id
    list_real_six_sessions_matches_golden
test result: FAILED. 25 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.40s
error: test failed, to rerun pass `--test session_ipc_test`
```

### RUN-867 — MUT-009 restored
- Время: 2026-10-25T16:36:27.363Z · длительность 8.8s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-867.log` (sha256 bd179173844598aa)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s
--- tail ---
test details_dto_roundtrips_through_json ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test details_of_every_real_session_match_goldens ... ok
test list_missing_root_is_typed_error ... ok
test details_detects_database_identity_mismatch ... ok
test list_never_opens_databases ... ok
test details_marks_orphan_with_parent_missing ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_real_six_sessions_matches_golden ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s
```

### MUT-009 — итог: mut-9 reverse session order
- HEAD: `848ecb1`
- blob: `HEAD:src-tauri/src/interfaces/session_ipc.rs`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: c34d42ecfa89fff503d3cc93e6b6b6e3548e72edb7ef16ffab7eb8ee12a42acf · sha256 до/после: c34d42ecfa89 / c34d42ecfa89)
- Мутация: `    Ok(SessionListDto {
        sessions,
        root_ids: graph.root_ids,
        problems,
    })` → `    let mut reversed = sessions;
    reversed.reverse();
    Ok(SessionListDto {
        sessions: reversed,
        root_ids: graph.root_ids,
        problems,
    })`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test` · режим: только код выхода
- Прогоны: baseline RUN-865 (exit 0) · mutant RUN-866 (exit 101) · restored RUN-867 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-010 — mut-10 child_ids empty (начат)
### RUN-868 — MUT-010 baseline
- Время: 2026-10-25T16:37:00.467Z · длительность 6.3s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-868.log` (sha256 4a9f6ef4f66e9a9b)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
--- tail ---
test details_dto_roundtrips_through_json ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_detects_database_identity_mismatch ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test list_missing_root_is_typed_error ... ok
test details_of_every_real_session_match_goldens ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_never_opens_databases ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_real_six_sessions_matches_golden ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
```

### RUN-869 — MUT-010 mutant
- Время: 2026-10-25T16:37:06.851Z · длительность 7.0s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-869.log` (sha256 4d6a44613c8fd32e)

```text
test list_real_six_sessions_matches_golden ... FAILED
test list_descriptor_only_session_has_no_database ... FAILED
thread 'list_real_six_sessions_matches_golden' (23876) panicked at tests\session_ipc_test.rs:184:5:
thread 'list_descriptor_only_session_has_no_database' (26848) panicked at tests\session_ipc_test.rs:253:5:
test result: FAILED. 25 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
error: test failed, to rerun pass `--test session_ipc_test`
--- tail ---
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... FAILED
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
failures:
---- list_real_six_sessions_matches_golden stdout ----
thread 'list_real_six_sessions_matches_golden' (23876) panicked at tests\session_ipc_test.rs:184:5:
assertion `left == right` failed
  left: Object {"problems": Array [], "root_ids": Array [String("7363ff4a-5f34-40b5-85c8-0b899c254816")], "sessions": Array [Object {"cascade_id": String("1641be95-b9a3-48c2-8b8f-2b57efce3ab5"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(622592), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Git Status Auditor"), "spawn_step_index": Number(24), "state": String("alive"), "state_raw": Null, "type_name": String("research"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("4e1543fd-4ce5-4034-8430-ae487152a9f7"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(753664), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Self Mirror Subagent"), "spawn_step_index": Number(78), "state": String("alive"), "state_raw": Null, "type_name": String("self"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(2097152), "has_brain_dir": Bool(true), "has_database": Bool(true), "parent_cascade_id": Null, "parent_missing": Bool(false), "subagent": Null, "trajectory_id": Null}, Object {"cascade_id": String("809fe23d-dde9-4f82-b1d0-bb1fd5a48bff"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(753664), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Icon Generator Subagent"), "spawn_step_index": Number(78), "state": String("killed"), "state_raw": Null, "type_name": String("image-generator"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("a82eeb88-6993-4ddc-b480-60184910fb1b"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(786432), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Root Directory Auditor"), "spawn_step_index": Number(24), "state": String("alive"), "state_raw": Null, "type_name": String("research"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("f9c94f6c-6520-4766-a10f-9340f645b258"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(622592), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("File Reader Subagent"), "spawn_step_index": Number(78), "state": String("alive"), "state_raw": Null, "type_name": String("test-reader"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}]}
 right: Object {"problems": Array [], "root_ids": Array [String("7363ff4a-5f34-40b5-85c8-0b899c254816")], "sessions": Array [Object {"cascade_id": String("1641be95-b9a3-48c2-8b8f-2b57efce3ab5"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(622592), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Git Status Auditor"), "spawn_step_index": Number(24), "state": String("alive"), "state_raw": Null, "type_name": String("research"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("4e1543fd-4ce5-4034-8430-ae487152a9f7"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(753664), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Self Mirror Subagent"), "spawn_step_index": Number(78), "state": String("alive"), "state_raw": Null, "type_name": String("self"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "child_ids": Array [String("1641be95-b9a3-48c2-8b8f-2b57efce3ab5"), String("a82eeb88-6993-4ddc-b480-60184910fb1b"), String("4e1543fd-4ce5-4034-8430-ae487152a9f7"), String("809fe23d-dde9-4f82-b1d0-bb1fd5a48bff"), String("f9c94f6c-6520-4766-a10f-9340f645b258")], "db_modified_unix_ms": Null, "db_size_bytes": Number(2097152), "has_brain_dir": Bool(true), "has_database": Bool(true), "parent_cascade_id": Null, "parent_missing": Bool(false), "subagent": Null, "trajectory_id": Null}, Object {"cascade_id": String("809fe23d-dde9-4f82-b1d0-bb1fd5a48bff"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(753664), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Icon Generator Subagent"), "spawn_step_index": Number(78), "state": String("killed"), "state_raw": Null, "type_name": String("image-generator"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("a82eeb88-6993-4ddc-b480-60184910fb1b"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(786432), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("Root Directory Auditor"), "spawn_step_index": Number(24), "state": String("alive"), "state_raw": Null, "type_name": String("research"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}, Object {"cascade_id": String("f9c94f6c-6520-4766-a10f-9340f645b258"), "child_ids": Array [], "db_modified_unix_ms": Null, "db_size_bytes": Number(622592), "has_brain_dir": Bool(false), "has_database": Bool(true), "parent_cascade_id": String("7363ff4a-5f34-40b5-85c8-0b899c254816"), "parent_missing": Bool(false), "subagent": Object {"role": String("File Reader Subagent"), "spawn_step_index": Number(78), "state": String("alive"), "state_raw": Null, "type_name": String("test-reader"), "workspace_uris": Array [String("file:///f%3A/AI/Antigravity")]}, "trajectory_id": Null}]}
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- list_descriptor_only_session_has_no_database stdout ----
thread 'list_descriptor_only_session_has_no_database' (26848) panicked at tests\session_ipc_test.rs:253:5:
assertion `left == right` failed
  left: []
 right: ["ghost"]
failures:
    list_descriptor_only_session_has_no_database
    list_real_six_sessions_matches_golden
test result: FAILED. 25 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
error: test failed, to rerun pass `--test session_ipc_test`
```

### RUN-870 — MUT-010 restored
- Время: 2026-10-25T16:37:13.909Z · длительность 7.0s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-870.log` (sha256 7d1b89d64b7fd066)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
--- tail ---
test details_dto_roundtrips_through_json ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_detects_database_identity_mismatch ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_missing_root_is_typed_error ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test list_never_opens_databases ... ok
test details_of_every_real_session_match_goldens ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_real_six_sessions_matches_golden ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
```

### MUT-010 — итог: mut-10 child_ids empty
- HEAD: `848ecb1`
- blob: `HEAD:src-tauri/src/interfaces/session_ipc.rs`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: c34d42ecfa89fff503d3cc93e6b6b6e3548e72edb7ef16ffab7eb8ee12a42acf · sha256 до/после: c34d42ecfa89 / c34d42ecfa89)
- Мутация: `        let child_ids = graph.children.get(&cascade_id).cloned().unwrap_or_default();` → `        let child_ids = Vec::new();`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test` · режим: только код выхода
- Прогоны: baseline RUN-868 (exit 0) · mutant RUN-869 (exit 101) · restored RUN-870 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-011 — mut-11 resolve_roots without trim (начат)
### RUN-871 — MUT-011 baseline
- Время: 2026-10-25T16:37:43.795Z · длительность 6.3s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-871.log` (sha256 6c73d60cc4ec86fb)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.30s
--- tail ---
test details_json_shape_has_exact_keys ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test details_dto_roundtrips_through_json ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_detects_database_identity_mismatch ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test list_missing_root_is_typed_error ... ok
test details_marks_orphan_with_parent_missing ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test list_never_opens_databases ... ok
test details_of_every_real_session_match_goldens ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_descriptor_only_session_has_no_database ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_real_six_sessions_matches_golden ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.30s
```

### RUN-872 — MUT-011 mutant
- Время: 2026-10-25T16:37:50.174Z · длительность 6.3s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-872.log` (sha256 f2b5c56ec22b1b41)

```text
test resolve_roots_errors_are_typed ... FAILED
thread 'resolve_roots_errors_are_typed' (26744) panicked at tests\session_ipc_test.rs:534:68:
test result: FAILED. 26 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
error: test failed, to rerun pass `--test session_ipc_test`
--- tail ---
test list_never_opens_databases ... ok
test details_marks_orphan_with_parent_missing ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test details_of_every_real_session_match_goldens ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_descriptor_only_session_has_no_database ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... FAILED
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_real_six_sessions_matches_golden ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
failures:
---- resolve_roots_errors_are_typed stdout ----
thread 'resolve_roots_errors_are_typed' (26744) panicked at tests\session_ipc_test.rs:534:68:
called `Result::unwrap_err()` on an `Ok` value: ["ok", "  "]
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    resolve_roots_errors_are_typed
test result: FAILED. 26 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
error: test failed, to rerun pass `--test session_ipc_test`
```

### RUN-873 — MUT-011 restored
- Время: 2026-10-25T16:37:56.590Z · длительность 6.5s
- HEAD: `848ecb1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-873.log` (sha256 a386cf2e589d3d8e)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
--- tail ---
test details_dto_roundtrips_through_json ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_detects_database_identity_mismatch ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test list_missing_root_is_typed_error ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_never_opens_databases ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test details_of_every_real_session_match_goldens ... ok
test list_real_six_sessions_matches_golden ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
```

### MUT-011 — итог: mut-11 resolve_roots without trim
- HEAD: `848ecb1`
- blob: `HEAD:src-tauri/src/interfaces/session_ipc.rs`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: c34d42ecfa89fff503d3cc93e6b6b6e3548e72edb7ef16ffab7eb8ee12a42acf · sha256 до/после: c34d42ecfa89 / c34d42ecfa89)
- Мутация: `                if item.trim().is_empty() {` → `                if item.is_empty() {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test` · режим: только код выхода
- Прогоны: baseline RUN-871 (exit 0) · mutant RUN-872 (exit 101) · restored RUN-873 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-012 — mut-12 remove skip_serializing_if on IpcError.code (начат)
### RUN-874 — MUT-012 baseline
- Время: 2026-10-25T16:39:13.835Z · длительность 6.4s
- HEAD: `cbbdb2b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-874.log` (sha256 65d46e5a54d54880)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.30s
--- tail ---
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test details_dto_roundtrips_through_json ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test details_detects_database_identity_mismatch ... ok
test list_missing_root_is_typed_error ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_never_opens_databases ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test details_of_every_real_session_match_goldens ... ok
test list_real_six_sessions_matches_golden ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.30s
```

### RUN-875 — MUT-012 mutant
- Время: 2026-10-25T16:39:20.394Z · длительность 6.5s
- HEAD: `cbbdb2b` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-875.log` (sha256 356beb0c7e3bb83b)

```text
test ipc_error_code_is_optional_and_backward_compatible ... FAILED
thread 'ipc_error_code_is_optional_and_backward_compatible' (17656) panicked at tests\session_ipc_test.rs:545:5:
test result: FAILED. 26 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.35s
error: test failed, to rerun pass `--test session_ipc_test`
--- tail ---
test details_reports_step_decoder_errors_with_exact_text ... ok
test details_of_every_real_session_match_goldens ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_real_six_sessions_matches_golden ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
failures:
---- ipc_error_code_is_optional_and_backward_compatible stdout ----
thread 'ipc_error_code_is_optional_and_backward_compatible' (17656) panicked at tests\session_ipc_test.rs:545:5:
assertion `left == right` failed
  left: Object {"code": Null, "message": String("boom")}
 right: Object {"message": String("boom")}
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    ipc_error_code_is_optional_and_backward_compatible
test result: FAILED. 26 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.35s
error: test failed, to rerun pass `--test session_ipc_test`
```

### RUN-876 — MUT-012 restored
- Время: 2026-10-25T16:39:27.049Z · длительность 6.4s
- HEAD: `cbbdb2b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-876.log` (sha256 ed1b044d3e3edc65)

```text
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.30s
--- tail ---
test details_dto_roundtrips_through_json ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test details_detects_database_identity_mismatch ... ok
test list_missing_root_is_typed_error ... ok
test list_never_opens_databases ... ok
test details_marks_orphan_with_parent_missing ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test details_of_every_real_session_match_goldens ... ok
test list_real_six_sessions_matches_golden ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.30s
```

### MUT-012 — итог: mut-12 remove skip_serializing_if on IpcError.code
- HEAD: `cbbdb2b`
- blob: `605a4dee24106e6f2145b1d736531d5030504974`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: c645e0663e073b1a9954002758952990e222b2f31c3b8a7e7a960fbb1ce239ed · sha256 до/после: c645e0663e07 / c645e0663e07)
- Мутация: `    #[serde(default, skip_serializing_if = "Option::is_none")]` → `    #[serde(default)]`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test` · режим: только код выхода
- Прогоны: baseline RUN-874 (exit 0) · mutant RUN-875 (exit 101) · restored RUN-876 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### RUN-877 — capture UNIT_RESULTS.md
- Время: 2026-10-25T16:39:57.239Z · длительность 2.9s
- HEAD: `cbbdb2b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-877.log` (sha256 f2b7633ca0ebc5ae)

```text
 Test Files  5 passed (5)
      Tests  26 passed (26)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 4ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 ✓ src/App.test.tsx (10 tests) 327ms
 Test Files  5 passed (5)
      Tests  26 passed (26)
   Start at  17:39:58
   Duration  1.85s (transform 194ms, setup 0ms, collect 516ms, tests 346ms, environment 965ms, prepare 716ms)
```

### RUN-878 — verify_task
- Время: 2026-10-25T16:40:27.653Z · длительность 0.5s
- HEAD: `cbbdb2b` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 848ecb1 --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-878.log` (sha256 c1f22763fb48a3f8)

```text
Задача 848ecb1..cbbdb2b · последний коммит с кодом cbbdb2b · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-877 на cbbdb2b: 26 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-877 на cbbdb2b: 26 passed, 0 failed
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 44
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
~ изменённых файлов кода для мутаций нет
TASK DONE
```

