# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-11T17:59:03.469Z, HEAD `58ea92d`

### RUN-3582 — step-4.1 audit-before
- Время: 2026-11-11T17:59:03.610Z · длительность 6.6s
- HEAD: `58ea92d` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 3
- Команда: `node C:\Users\Admin\.gemini\antigravity\brain\d4f9d6bd-7a5e-42af-969f-fffb8574cd13\scratch\audit_compare.mjs before`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3582.log` (sha256 23f4d86e9be6af8d)

```text
BEFORE 33663e63-bf56-49a5-a638-869e66715264.db: exit=1 bytes=12836 sha=03d03a5fc654
BEFORE 4ee638ce-213b-49ac-b6f7-3dc95b09dc13.db: exit=2 bytes=34848 sha=315a400b205c
BEFORE 55a0438d-795f-4fd9-9c8d-90f46d23ee3e.db: exit=2 bytes=63912 sha=29acac4262ae
BEFORE 5f44c98b-b722-4910-91db-7095dba987e9.db: exit=2 bytes=21249 sha=68fc8358593c
BEFORE 6ee84afe-af59-434d-bf90-3d1ba7584443.db: exit=1 bytes=19494 sha=50fca84b0e3e
BEFORE 77e4fd82-929b-4744-89e9-c8230b9edafc.db: exit=2 bytes=29875 sha=5629e0cd7f5d
BEFORE 8b83a8a1-37b4-4511-9b81-fd940b154e0b.db: exit=2 bytes=16230 sha=26c25ddfdf4d
BEFORE 9552c896-2f34-4df1-9821-621b35707806.db: exit=2 bytes=9289 sha=d80b3ac17546
BEFORE 98eba343-a4f7-41b3-911d-a4e70046986e.db: exit=2 bytes=15331 sha=965393b2c1c1
BEFORE 9a28db57-b2b4-46a8-897e-57a977d70d3f.db: exit=2 bytes=14524 sha=6c66185ced1b
BEFORE a79f4b6e-ae38-4821-ad47-d9f16b7da9a3.db: exit=2 bytes=19059 sha=08ef5a3cb46c
BEFORE agent_2_12b.db: exit=0 bytes=12036 sha=e1342a414476
BEFORE b0dad8d2-6436-40b3-bb3f-f2b260913eaf.db: exit=2 bytes=18317 sha=3df2490e982f
BEFORE canary.db: exit=2 bytes=8166 sha=46d2a13a93bd
BEFORE d0ebf1d0-89b6-4df3-a822-b5315dca91a1.db: exit=2 bytes=19874 sha=ca4e2f13c0af
BEFORE d478ea84-742f-47b0-9146-daf737192ff5.db: exit=64 bytes=0 sha=e3b0c44298fc
BEFORE d930580d-7438-4432-a2e7-3b8a8de3f169.db: exit=2 bytes=28217 sha=580e58a4a450
BEFORE e1729c7e-4153-42bf-a57d-1bee73b182b6.db: exit=2 bytes=12483 sha=56cdf81fff96
BEFORE f057f9f3-b4e9-4400-9005-841b862e6ce2.db: exit=2 bytes=14325 sha=d7e96a4e8512
BEFORE fix215.db: exit=1 bytes=20560 sha=45b785b87b67
BEFORE old_7363ff4a.db: exit=2 bytes=15276 sha=bef66d2e554b
BEFORE old_ed3c08f7.db: exit=2 bytes=66194 sha=79a60633c884
BEFORE parser.db: exit=1 bytes=10742 sha=5c1ec809e978
BEFORE s214.db: exit=1 bytes=12718 sha=b86675d69bb5
Total DBs: 26
```

### RUN-3583 — step-4.1 sidecars
- Время: 2026-11-11T18:01:59.493Z · длительность 0.1s
- HEAD: `58ea92d` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 3
- Команда: `node scripts/fixture_sidecars.mjs --clean`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3583.log` (sha256 d3d5ecb2283e77af)

```text
Спутников нет
```

### RUN-3584 — step-4.1 fmt
- Время: 2026-11-11T18:01:59.757Z · длительность 0.4s
- HEAD: `58ea92d` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 3
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3584.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-3585 — step-4.1 clippy
- Время: 2026-11-11T18:02:00.322Z · длительность 3.8s
- HEAD: `58ea92d` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 3
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3585.log` (sha256 f15e774c7aeb8cc4)

```text
error: stripping a prefix manually
error: could not compile `antigravity-inspector` (lib) due to 1 previous error
error: could not compile `antigravity-inspector` (lib test) due to 1 previous error
--- tail ---
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
error: stripping a prefix manually
   --> src\analysis\timetravel.rs:655:27
    |
655 |         ("/".to_string(), &collapsed[1..])
    |                           ^^^^^^^^^^^^^^^
    |
note: the prefix was tested here
   --> src\analysis\timetravel.rs:654:12
    |
654 |     } else if collapsed.starts_with('/') {
    |            ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
    = help: for further information visit https://rust-lang.github.io/rust-clippy/rust-1.97.0/index.html#manual_strip
    = note: `-D clippy::manual-strip` implied by `-D warnings`
    = help: to override `-D warnings` add `#[allow(clippy::manual_strip)]`
help: try using the `strip_prefix` method
    |
654 ~     } else if let Some(<stripped>) = collapsed.strip_prefix('/') {
655 ~         ("/".to_string(), <stripped>)
    |
error: could not compile `antigravity-inspector` (lib) due to 1 previous error
warning: build failed, waiting for other jobs to finish...
error: could not compile `antigravity-inspector` (lib test) due to 1 previous error
```

### RUN-3586 — step-4.1 test
- Время: 2026-11-11T18:02:04.323Z · длительность 31.0s
- HEAD: `58ea92d` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 3
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3586.log` (sha256 d3fb7b92a0a1d126)

```text
test result: ok. 25 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.56s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.51s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 24 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 24 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
     Running tests\step_decoder_test.rs (src-tauri\target\debug\deps\step_decoder_test-0ad657f59999f838.exe)
running 14 tests
test step_decoder_error_display_exact ... ok
test step_decoder_orphan_result_is_an_error ... ok
test step_decoder_keeps_unknown_tools_and_ignores_other_step_types ... ok
test step_decoder_duplicate_ids_are_errors ... ok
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

### RUN-3587 — step-4.1 sidecars
- Время: 2026-11-11T18:02:47.632Z · длительность 0.1s
- HEAD: `58ea92d` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 3
- Команда: `node scripts/fixture_sidecars.mjs --clean`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3587.log` (sha256 d3d5ecb2283e77af)

```text
Спутников нет
```

### RUN-3588 — step-4.1 fmt
- Время: 2026-11-11T18:02:47.904Z · длительность 0.4s
- HEAD: `58ea92d` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 3
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3588.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-3589 — step-4.1 clippy
- Время: 2026-11-11T18:02:48.449Z · длительность 4.3s
- HEAD: `58ea92d` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 3
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3589.log` (sha256 db3229a46c2f24b6)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 4.17s
```

### RUN-3590 — step-4.1 test
- Время: 2026-11-11T18:02:52.989Z · длительность 19.8s
- HEAD: `58ea92d` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 3
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3590.log` (sha256 ff4a0a735cb0481b)

```text
test result: ok. 25 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.57s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 24 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 24 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
     Running tests\step_decoder_test.rs (src-tauri\target\debug\deps\step_decoder_test-0ad657f59999f838.exe)
running 14 tests
test step_decoder_error_display_exact ... ok
test step_decoder_keeps_unknown_tools_and_ignores_other_step_types ... ok
test step_decoder_duplicate_ids_are_errors ... ok
test step_decoder_detects_mismatch_between_call_and_result ... ok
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
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-3591 — step-4.1 fmt H1
- Время: 2026-11-11T18:03:46.729Z · длительность 0.3s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3591.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-3592 — step-4.1 clippy H1
- Время: 2026-11-11T18:03:47.254Z · длительность 0.8s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3592.log` (sha256 8ff208724cf0c040)

```text
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.63s
```

### RUN-3593 — step-4.1 test H1
- Время: 2026-11-11T18:03:48.254Z · длительность 2.5s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3593.log` (sha256 e9afab377631174b)

```text
test result: ok. 25 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.59s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.37s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 24 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 24 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
     Running tests\step_decoder_test.rs (src-tauri\target\debug\deps\step_decoder_test-0ad657f59999f838.exe)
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
test step_decoder_real_session_without_some_result_steps_reports_none ... ok
test step_decoder_multi_call_steps_pair_results_by_call_id ... ok
test step_decoder_matches_golden_for_every_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-3594 — step-4.1 audit-after
- Время: 2026-11-11T18:03:51.396Z · длительность 6.0s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node C:\Users\Admin\.gemini\antigravity\brain\d4f9d6bd-7a5e-42af-969f-fffb8574cd13\scratch\audit_compare.mjs after`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3594.log` (sha256 a53849be8f16d256)

```text
SAME 33663e63-bf56-49a5-a638-869e66715264.db: exit=1 bytes=12836 sha=03d03a5fc654
SAME 4ee638ce-213b-49ac-b6f7-3dc95b09dc13.db: exit=2 bytes=34848 sha=315a400b205c
SAME 55a0438d-795f-4fd9-9c8d-90f46d23ee3e.db: exit=2 bytes=63912 sha=29acac4262ae
SAME 5f44c98b-b722-4910-91db-7095dba987e9.db: exit=2 bytes=21249 sha=68fc8358593c
SAME 6ee84afe-af59-434d-bf90-3d1ba7584443.db: exit=1 bytes=19494 sha=50fca84b0e3e
SAME 77e4fd82-929b-4744-89e9-c8230b9edafc.db: exit=2 bytes=29875 sha=5629e0cd7f5d
SAME 8b83a8a1-37b4-4511-9b81-fd940b154e0b.db: exit=2 bytes=16230 sha=26c25ddfdf4d
SAME 9552c896-2f34-4df1-9821-621b35707806.db: exit=2 bytes=9289 sha=d80b3ac17546
SAME 98eba343-a4f7-41b3-911d-a4e70046986e.db: exit=2 bytes=15331 sha=965393b2c1c1
SAME 9a28db57-b2b4-46a8-897e-57a977d70d3f.db: exit=2 bytes=14524 sha=6c66185ced1b
SAME a79f4b6e-ae38-4821-ad47-d9f16b7da9a3.db: exit=2 bytes=19059 sha=08ef5a3cb46c
SAME agent_2_12b.db: exit=0 bytes=12036 sha=e1342a414476
SAME b0dad8d2-6436-40b3-bb3f-f2b260913eaf.db: exit=2 bytes=18317 sha=3df2490e982f
SAME canary.db: exit=2 bytes=8166 sha=46d2a13a93bd
SAME d0ebf1d0-89b6-4df3-a822-b5315dca91a1.db: exit=2 bytes=19874 sha=ca4e2f13c0af
SAME d478ea84-742f-47b0-9146-daf737192ff5.db: exit=64 bytes=0 sha=e3b0c44298fc
SAME d930580d-7438-4432-a2e7-3b8a8de3f169.db: exit=2 bytes=28217 sha=580e58a4a450
SAME e1729c7e-4153-42bf-a57d-1bee73b182b6.db: exit=2 bytes=12483 sha=56cdf81fff96
SAME f057f9f3-b4e9-4400-9005-841b862e6ce2.db: exit=2 bytes=14325 sha=d7e96a4e8512
SAME fix215.db: exit=1 bytes=20560 sha=45b785b87b67
SAME old_7363ff4a.db: exit=2 bytes=15276 sha=bef66d2e554b
SAME old_ed3c08f7.db: exit=2 bytes=66194 sha=79a60633c884
SAME parser.db: exit=1 bytes=10742 sha=5c1ec809e978
SAME s214.db: exit=1 bytes=12718 sha=b86675d69bb5
Total DBs: 26, mismatches: 0
```

### MUT-001 — timetravel: status 6/7 skip (начат)
### RUN-3595 — MUT-001 baseline
- Время: 2026-11-11T18:04:12.941Z · длительность 0.6s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3595.log` (sha256 372c19db671b0904)

```text
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 22 tests
test analysis::timetravel_tests::timetravel_t12b_file_written_again_after_deletion_is_not_deleted ... ok
test analysis::timetravel_tests::timetravel_t13_windows_path_normalization_merges_file_history ... ok
test analysis::timetravel_tests::timetravel_t11_determinism_and_final_state_equality ... ok
test analysis::timetravel_tests::timetravel_t14_steps_without_tool_calls_keep_state_unchanged ... ok
test analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores ... ok
test analysis::timetravel_tests::timetravel_t1b_unsorted_or_duplicate_idx_returns_invalid_session ... ok
test analysis::timetravel_tests::timetravel_t1_bounds_and_empty_session ... ok
test analysis::timetravel_tests::timetravel_t15_allow_multiple_true_replaces_all_occurrences_false_conflicts ... ok
test analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak ... ok
test analysis::timetravel_tests::timetravel_t2_no_future_leak_and_result_step_timing ... ok
test analysis::timetravel_tests::timetravel_t3_create_sets_exact_content_and_full_completeness ... ok
test analysis::timetravel_tests::timetravel_t4_edit_without_prior_read_or_create_is_partial_without_content ... ok
test analysis::timetravel_tests::timetravel_t4b_create_after_partial_resets_patches ... ok
test analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently ... ok
test analysis::timetravel_tests::timetravel_t5_full_view_file_and_read_file_then_edit_restores_full_content ... ok
test analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state ... ok
test analysis::timetravel_tests::timetravel_t9_partial_view_file_and_read_file_yield_partial_on_edit ... ok
test analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state ... ok
test analysis::timetravel_tests::timetravel_t6_conflict_on_missing_or_ambiguous_target_and_recovery ... ok
test analysis::timetravel_tests::timetravel_t9b_view_file_with_wrong_total_bytes_is_not_full_read ... ok
test analysis::timetravel_tests::timetravel_t9c_partial_view_after_full_knowledge_keeps_content ... ok
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... ok
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
```

### RUN-3596 — MUT-001 mutant build
- Время: 2026-11-11T18:04:13.599Z · длительность 2.6s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3596.log` (sha256 9ee8264f4485556b)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 2.53s
  Executable unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
```

### RUN-3597 — MUT-001 mutant
- Время: 2026-11-11T18:04:16.322Z · длительность 0.6s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3597.log` (sha256 363386dfaefe8f7c)

```text
test analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state ... FAILED
test analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently ... FAILED
thread 'analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state' (25256) panicked at src\analysis\timetravel_tests.rs:967:5:
thread 'analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently' (8816) panicked at src\analysis\timetravel_tests.rs:2034:5:
test result: FAILED. 20 passed; 2 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
error: test failed, to rerun pass `--lib`
--- tail ---
test analysis::timetravel_tests::timetravel_t6_conflict_on_missing_or_ambiguous_target_and_recovery ... ok
test analysis::timetravel_tests::timetravel_t9_partial_view_file_and_read_file_yield_partial_on_edit ... ok
test analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state ... ok
test analysis::timetravel_tests::timetravel_t9b_view_file_with_wrong_total_bytes_is_not_full_read ... ok
test analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state ... FAILED
test analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently ... FAILED
test analysis::timetravel_tests::timetravel_t9c_partial_view_after_full_knowledge_keeps_content ... ok
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... ok
failures:
---- analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state stdout ----
thread 'analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state' (25256) panicked at src\analysis\timetravel_tests.rs:967:5:
assertion `left == right` failed
  left: 2
 right: 1
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently stdout ----
thread 'analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently' (8816) panicked at src\analysis\timetravel_tests.rs:2034:5:
assertion `left == right` failed
  left: 2
 right: 1
failures:
    analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state
    analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently
test result: FAILED. 20 passed; 2 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
error: test failed, to rerun pass `--lib`
```

### RUN-3598 — MUT-001 restored
- Время: 2026-11-11T18:04:16.985Z · длительность 2.5s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3598.log` (sha256 6d9fe3e99ee01467)

```text
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 22 tests
test analysis::timetravel_tests::timetravel_t14_steps_without_tool_calls_keep_state_unchanged ... ok
test analysis::timetravel_tests::timetravel_t13_windows_path_normalization_merges_file_history ... ok
test analysis::timetravel_tests::timetravel_t11_determinism_and_final_state_equality ... ok
test analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores ... ok
test analysis::timetravel_tests::timetravel_t12b_file_written_again_after_deletion_is_not_deleted ... ok
test analysis::timetravel_tests::timetravel_t15_allow_multiple_true_replaces_all_occurrences_false_conflicts ... ok
test analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak ... ok
test analysis::timetravel_tests::timetravel_t1b_unsorted_or_duplicate_idx_returns_invalid_session ... ok
test analysis::timetravel_tests::timetravel_t1_bounds_and_empty_session ... ok
test analysis::timetravel_tests::timetravel_t2_no_future_leak_and_result_step_timing ... ok
test analysis::timetravel_tests::timetravel_t3_create_sets_exact_content_and_full_completeness ... ok
test analysis::timetravel_tests::timetravel_t4b_create_after_partial_resets_patches ... ok
test analysis::timetravel_tests::timetravel_t4_edit_without_prior_read_or_create_is_partial_without_content ... ok
test analysis::timetravel_tests::timetravel_t5_full_view_file_and_read_file_then_edit_restores_full_content ... ok
test analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state ... ok
test analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently ... ok
test analysis::timetravel_tests::timetravel_t9_partial_view_file_and_read_file_yield_partial_on_edit ... ok
test analysis::timetravel_tests::timetravel_t6_conflict_on_missing_or_ambiguous_target_and_recovery ... ok
test analysis::timetravel_tests::timetravel_t9b_view_file_with_wrong_total_bytes_is_not_full_read ... ok
test analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state ... ok
test analysis::timetravel_tests::timetravel_t9c_partial_view_after_full_knowledge_keeps_content ... ok
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... ok
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
```

### MUT-001 — итог: timetravel: status 6/7 skip
- HEAD: `4206fb1`
- blob: `0791f3bc5fb5774d08b8c6cae93e358f30c9fac9`
- Файл: `src-tauri/src/analysis/timetravel.rs` (sha256: d703533c6f3a6f38572d3aaba8fdcc6ad7c581e409bf0622a60038121aaa3aa3 · sha256 до/после: d703533c6f3a / d703533c6f3a)
- Мутация: `status == 6 || status == 7` → `status == 7`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel` · сборка: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Прогоны: baseline RUN-3595 (exit 0) · build RUN-3596 (exit 0) · mutant RUN-3597 (exit 101) · restored RUN-3598 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 22 failed)**

### MUT-002 — timetravel: idx <= step_idx boundary (начат)
### RUN-3599 — MUT-002 baseline
- Время: 2026-11-11T18:04:19.752Z · длительность 0.6s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3599.log` (sha256 91560e6b6adf506f)

```text
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 22 tests
test analysis::timetravel_tests::timetravel_t14_steps_without_tool_calls_keep_state_unchanged ... ok
test analysis::timetravel_tests::timetravel_t12b_file_written_again_after_deletion_is_not_deleted ... ok
test analysis::timetravel_tests::timetravel_t13_windows_path_normalization_merges_file_history ... ok
test analysis::timetravel_tests::timetravel_t11_determinism_and_final_state_equality ... ok
test analysis::timetravel_tests::timetravel_t15_allow_multiple_true_replaces_all_occurrences_false_conflicts ... ok
test analysis::timetravel_tests::timetravel_t1_bounds_and_empty_session ... ok
test analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores ... ok
test analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak ... ok
test analysis::timetravel_tests::timetravel_t1b_unsorted_or_duplicate_idx_returns_invalid_session ... ok
test analysis::timetravel_tests::timetravel_t2_no_future_leak_and_result_step_timing ... ok
test analysis::timetravel_tests::timetravel_t3_create_sets_exact_content_and_full_completeness ... ok
test analysis::timetravel_tests::timetravel_t4_edit_without_prior_read_or_create_is_partial_without_content ... ok
test analysis::timetravel_tests::timetravel_t4b_create_after_partial_resets_patches ... ok
test analysis::timetravel_tests::timetravel_t5_full_view_file_and_read_file_then_edit_restores_full_content ... ok
test analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state ... ok
test analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently ... ok
test analysis::timetravel_tests::timetravel_t6_conflict_on_missing_or_ambiguous_target_and_recovery ... ok
test analysis::timetravel_tests::timetravel_t9_partial_view_file_and_read_file_yield_partial_on_edit ... ok
test analysis::timetravel_tests::timetravel_t9c_partial_view_after_full_knowledge_keeps_content ... ok
test analysis::timetravel_tests::timetravel_t9b_view_file_with_wrong_total_bytes_is_not_full_read ... ok
test analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state ... ok
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... ok
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
```

### RUN-3600 — MUT-002 mutant build
- Время: 2026-11-11T18:04:20.431Z · длительность 2.4s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3600.log` (sha256 28db5ffb9014c754)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 2.36s
  Executable unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
```

### RUN-3601 — MUT-002 mutant
- Время: 2026-11-11T18:04:22.987Z · длительность 0.6s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3601.log` (sha256 9bba56dca9dd895d)

```text
test analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak ... FAILED
test analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores ... FAILED
test analysis::timetravel_tests::timetravel_t2_no_future_leak_and_result_step_timing ... FAILED
test analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state ... FAILED
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... FAILED
thread 'analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak' (14184) panicked at src\analysis\timetravel_tests.rs:1252:5:
thread 'analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores' (22880) panicked at src\analysis\timetravel_tests.rs:1476:5:
thread 'analysis::timetravel_tests::timetravel_t2_no_future_leak_and_result_step_timing' (14152) panicked at src\analysis\timetravel_tests.rs:409:5:
thread 'analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state' (25348) panicked at src\analysis\timetravel_tests.rs:1054:5:
thread 'analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy' (27600) panicked at src\analysis\timetravel_tests.rs:1675:5:
test result: FAILED. 17 passed; 5 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
error: test failed, to rerun pass `--lib`
--- tail ---
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores stdout ----
thread 'analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores' (22880) panicked at src\analysis\timetravel_tests.rs:1476:5:
assertion failed: !at_rm.files["f:/repo/b.ts"].deleted
---- analysis::timetravel_tests::timetravel_t2_no_future_leak_and_result_step_timing stdout ----
thread 'analysis::timetravel_tests::timetravel_t2_no_future_leak_and_result_step_timing' (14152) panicked at src\analysis\timetravel_tests.rs:409:5:
assertion failed: s1.files.is_empty()
---- analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state stdout ----
thread 'analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state' (25348) panicked at src\analysis\timetravel_tests.rs:1054:5:
assertion `left == right` failed
  left: Some("a\nFINAL_B\nC2\n")
 right: Some("a\nB2\nC2\n")
---- analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy stdout ----
thread 'analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy' (27600) panicked at src\analysis\timetravel_tests.rs:1675:5:
assertion `left == right` failed
  left: Some(GateRun { step_idx: 40, exit_code: Some(0) })
 right: None
failures:
    analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy
    analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak
    analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores
    analysis::timetravel_tests::timetravel_t2_no_future_leak_and_result_step_timing
    analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state
test result: FAILED. 17 passed; 5 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
error: test failed, to rerun pass `--lib`
```

### RUN-3602 — MUT-002 restored
- Время: 2026-11-11T18:04:23.667Z · длительность 2.5s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3602.log` (sha256 76c1eaa568bc8ca3)

```text
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.03s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 22 tests
test analysis::timetravel_tests::timetravel_t14_steps_without_tool_calls_keep_state_unchanged ... ok
test analysis::timetravel_tests::timetravel_t13_windows_path_normalization_merges_file_history ... ok
test analysis::timetravel_tests::timetravel_t11_determinism_and_final_state_equality ... ok
test analysis::timetravel_tests::timetravel_t15_allow_multiple_true_replaces_all_occurrences_false_conflicts ... ok
test analysis::timetravel_tests::timetravel_t12b_file_written_again_after_deletion_is_not_deleted ... ok
test analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak ... ok
test analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores ... ok
test analysis::timetravel_tests::timetravel_t1b_unsorted_or_duplicate_idx_returns_invalid_session ... ok
test analysis::timetravel_tests::timetravel_t2_no_future_leak_and_result_step_timing ... ok
test analysis::timetravel_tests::timetravel_t4_edit_without_prior_read_or_create_is_partial_without_content ... ok
test analysis::timetravel_tests::timetravel_t1_bounds_and_empty_session ... ok
test analysis::timetravel_tests::timetravel_t3_create_sets_exact_content_and_full_completeness ... ok
test analysis::timetravel_tests::timetravel_t4b_create_after_partial_resets_patches ... ok
test analysis::timetravel_tests::timetravel_t5_full_view_file_and_read_file_then_edit_restores_full_content ... ok
test analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state ... ok
test analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently ... ok
test analysis::timetravel_tests::timetravel_t6_conflict_on_missing_or_ambiguous_target_and_recovery ... ok
test analysis::timetravel_tests::timetravel_t9_partial_view_file_and_read_file_yield_partial_on_edit ... ok
test analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state ... ok
test analysis::timetravel_tests::timetravel_t9b_view_file_with_wrong_total_bytes_is_not_full_read ... ok
test analysis::timetravel_tests::timetravel_t9c_partial_view_after_full_knowledge_keeps_content ... ok
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... ok
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.03s
```

### MUT-002 — итог: timetravel: idx <= step_idx boundary
- HEAD: `4206fb1`
- blob: `0791f3bc5fb5774d08b8c6cae93e358f30c9fac9`
- Файл: `src-tauri/src/analysis/timetravel.rs` (sha256: d703533c6f3a6f38572d3aaba8fdcc6ad7c581e409bf0622a60038121aaa3aa3 · sha256 до/после: d703533c6f3a / d703533c6f3a)
- Мутация: `op.result_step.idx <= step_idx` → `op.result_step.idx <= step_idx + 1`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel` · сборка: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Прогоны: baseline RUN-3599 (exit 0) · build RUN-3600 (exit 0) · mutant RUN-3601 (exit 101) · restored RUN-3602 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 22 failed)**

### MUT-003 — timetravel: AllowMultiple branch (начат)
### RUN-3603 — MUT-003 baseline
- Время: 2026-11-11T18:04:26.489Z · длительность 0.6s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3603.log` (sha256 172836a052ebb491)

```text
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 22 tests
test analysis::timetravel_tests::timetravel_t12b_file_written_again_after_deletion_is_not_deleted ... ok
test analysis::timetravel_tests::timetravel_t14_steps_without_tool_calls_keep_state_unchanged ... ok
test analysis::timetravel_tests::timetravel_t11_determinism_and_final_state_equality ... ok
test analysis::timetravel_tests::timetravel_t13_windows_path_normalization_merges_file_history ... ok
test analysis::timetravel_tests::timetravel_t15_allow_multiple_true_replaces_all_occurrences_false_conflicts ... ok
test analysis::timetravel_tests::timetravel_t1b_unsorted_or_duplicate_idx_returns_invalid_session ... ok
test analysis::timetravel_tests::timetravel_t1_bounds_and_empty_session ... ok
test analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores ... ok
test analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak ... ok
test analysis::timetravel_tests::timetravel_t4b_create_after_partial_resets_patches ... ok
test analysis::timetravel_tests::timetravel_t3_create_sets_exact_content_and_full_completeness ... ok
test analysis::timetravel_tests::timetravel_t4_edit_without_prior_read_or_create_is_partial_without_content ... ok
test analysis::timetravel_tests::timetravel_t2_no_future_leak_and_result_step_timing ... ok
test analysis::timetravel_tests::timetravel_t5_full_view_file_and_read_file_then_edit_restores_full_content ... ok
test analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state ... ok
test analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently ... ok
test analysis::timetravel_tests::timetravel_t6_conflict_on_missing_or_ambiguous_target_and_recovery ... ok
test analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state ... ok
test analysis::timetravel_tests::timetravel_t9c_partial_view_after_full_knowledge_keeps_content ... ok
test analysis::timetravel_tests::timetravel_t9b_view_file_with_wrong_total_bytes_is_not_full_read ... ok
test analysis::timetravel_tests::timetravel_t9_partial_view_file_and_read_file_yield_partial_on_edit ... ok
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... ok
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
```

### RUN-3604 — MUT-003 mutant build
- Время: 2026-11-11T18:04:27.213Z · длительность 2.5s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3604.log` (sha256 8f72f8ff563e652f)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 2.39s
  Executable unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
```

### RUN-3605 — MUT-003 mutant
- Время: 2026-11-11T18:04:29.811Z · длительность 0.5s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3605.log` (sha256 7540c6077d127538)

```text
test analysis::timetravel_tests::timetravel_t15_allow_multiple_true_replaces_all_occurrences_false_conflicts ... FAILED
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... FAILED
thread 'analysis::timetravel_tests::timetravel_t15_allow_multiple_true_replaces_all_occurrences_false_conflicts' (27616) panicked at src\analysis\timetravel_tests.rs:1812:5:
thread 'analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy' (17164) panicked at src\analysis\timetravel_tests.rs:1704:5:
test result: FAILED. 20 passed; 2 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
error: test failed, to rerun pass `--lib`
--- tail ---
test analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state ... ok
test analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently ... ok
test analysis::timetravel_tests::timetravel_t6_conflict_on_missing_or_ambiguous_target_and_recovery ... ok
test analysis::timetravel_tests::timetravel_t9_partial_view_file_and_read_file_yield_partial_on_edit ... ok
test analysis::timetravel_tests::timetravel_t9b_view_file_with_wrong_total_bytes_is_not_full_read ... ok
test analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state ... ok
test analysis::timetravel_tests::timetravel_t9c_partial_view_after_full_knowledge_keeps_content ... ok
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... FAILED
failures:
---- analysis::timetravel_tests::timetravel_t15_allow_multiple_true_replaces_all_occurrences_false_conflicts stdout ----
thread 'analysis::timetravel_tests::timetravel_t15_allow_multiple_true_replaces_all_occurrences_false_conflicts' (27616) panicked at src\analysis\timetravel_tests.rs:1812:5:
assertion `left == right` failed
  left: Conflict
 right: Full
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy stdout ----
thread 'analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy' (17164) panicked at src\analysis\timetravel_tests.rs:1704:5:
assertion `left == right` failed
  left: Conflict
 right: Full
failures:
    analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy
    analysis::timetravel_tests::timetravel_t15_allow_multiple_true_replaces_all_occurrences_false_conflicts
test result: FAILED. 20 passed; 2 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
error: test failed, to rerun pass `--lib`
```

### RUN-3606 — MUT-003 restored
- Время: 2026-11-11T18:04:30.454Z · длительность 2.5s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3606.log` (sha256 956fa9b779a20032)

```text
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 22 tests
test analysis::timetravel_tests::timetravel_t14_steps_without_tool_calls_keep_state_unchanged ... ok
test analysis::timetravel_tests::timetravel_t12b_file_written_again_after_deletion_is_not_deleted ... ok
test analysis::timetravel_tests::timetravel_t13_windows_path_normalization_merges_file_history ... ok
test analysis::timetravel_tests::timetravel_t15_allow_multiple_true_replaces_all_occurrences_false_conflicts ... ok
test analysis::timetravel_tests::timetravel_t11_determinism_and_final_state_equality ... ok
test analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores ... ok
test analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak ... ok
test analysis::timetravel_tests::timetravel_t1b_unsorted_or_duplicate_idx_returns_invalid_session ... ok
test analysis::timetravel_tests::timetravel_t1_bounds_and_empty_session ... ok
test analysis::timetravel_tests::timetravel_t2_no_future_leak_and_result_step_timing ... ok
test analysis::timetravel_tests::timetravel_t3_create_sets_exact_content_and_full_completeness ... ok
test analysis::timetravel_tests::timetravel_t4_edit_without_prior_read_or_create_is_partial_without_content ... ok
test analysis::timetravel_tests::timetravel_t4b_create_after_partial_resets_patches ... ok
test analysis::timetravel_tests::timetravel_t5_full_view_file_and_read_file_then_edit_restores_full_content ... ok
test analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state ... ok
test analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently ... ok
test analysis::timetravel_tests::timetravel_t6_conflict_on_missing_or_ambiguous_target_and_recovery ... ok
test analysis::timetravel_tests::timetravel_t9_partial_view_file_and_read_file_yield_partial_on_edit ... ok
test analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state ... ok
test analysis::timetravel_tests::timetravel_t9b_view_file_with_wrong_total_bytes_is_not_full_read ... ok
test analysis::timetravel_tests::timetravel_t9c_partial_view_after_full_knowledge_keeps_content ... ok
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... ok
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
```

### MUT-003 — итог: timetravel: AllowMultiple branch
- HEAD: `4206fb1`
- blob: `0791f3bc5fb5774d08b8c6cae93e358f30c9fac9`
- Файл: `src-tauri/src/analysis/timetravel.rs` (sha256: d703533c6f3a6f38572d3aaba8fdcc6ad7c581e409bf0622a60038121aaa3aa3 · sha256 до/после: d703533c6f3a / d703533c6f3a)
- Мутация: `if edit.allow_multiple {` → `if false && edit.allow_multiple {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel` · сборка: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Прогоны: baseline RUN-3603 (exit 0) · build RUN-3604 (exit 0) · mutant RUN-3605 (exit 101) · restored RUN-3606 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 22 failed)**

### MUT-004 — timetravel: delete exit_code == Some(0) (начат)
### RUN-3607 — MUT-004 baseline
- Время: 2026-11-11T18:04:33.285Z · длительность 0.5s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3607.log` (sha256 e908e0489e249816)

```text
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 22 tests
test analysis::timetravel_tests::timetravel_t12b_file_written_again_after_deletion_is_not_deleted ... ok
test analysis::timetravel_tests::timetravel_t14_steps_without_tool_calls_keep_state_unchanged ... ok
test analysis::timetravel_tests::timetravel_t13_windows_path_normalization_merges_file_history ... ok
test analysis::timetravel_tests::timetravel_t11_determinism_and_final_state_equality ... ok
test analysis::timetravel_tests::timetravel_t15_allow_multiple_true_replaces_all_occurrences_false_conflicts ... ok
test analysis::timetravel_tests::timetravel_t1_bounds_and_empty_session ... ok
test analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores ... ok
test analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak ... ok
test analysis::timetravel_tests::timetravel_t1b_unsorted_or_duplicate_idx_returns_invalid_session ... ok
test analysis::timetravel_tests::timetravel_t2_no_future_leak_and_result_step_timing ... ok
test analysis::timetravel_tests::timetravel_t3_create_sets_exact_content_and_full_completeness ... ok
test analysis::timetravel_tests::timetravel_t4_edit_without_prior_read_or_create_is_partial_without_content ... ok
test analysis::timetravel_tests::timetravel_t4b_create_after_partial_resets_patches ... ok
test analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state ... ok
test analysis::timetravel_tests::timetravel_t5_full_view_file_and_read_file_then_edit_restores_full_content ... ok
test analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently ... ok
test analysis::timetravel_tests::timetravel_t6_conflict_on_missing_or_ambiguous_target_and_recovery ... ok
test analysis::timetravel_tests::timetravel_t9_partial_view_file_and_read_file_yield_partial_on_edit ... ok
test analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state ... ok
test analysis::timetravel_tests::timetravel_t9b_view_file_with_wrong_total_bytes_is_not_full_read ... ok
test analysis::timetravel_tests::timetravel_t9c_partial_view_after_full_knowledge_keeps_content ... ok
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... ok
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
```

### RUN-3608 — MUT-004 mutant build
- Время: 2026-11-11T18:04:33.949Z · длительность 2.7s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3608.log` (sha256 6e3b2101a63e0c1a)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 2.60s
  Executable unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
```

### RUN-3609 — MUT-004 mutant
- Время: 2026-11-11T18:04:36.762Z · длительность 0.7s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3609.log` (sha256 19ac2f5fada5d852)

```text
test analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores ... FAILED
thread 'analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores' (20200) panicked at src\analysis\timetravel_tests.rs:1487:5:
test result: FAILED. 21 passed; 1 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.03s
error: test failed, to rerun pass `--lib`
--- tail ---
test analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak ... ok
test analysis::timetravel_tests::timetravel_t1b_unsorted_or_duplicate_idx_returns_invalid_session ... ok
test analysis::timetravel_tests::timetravel_t1_bounds_and_empty_session ... ok
test analysis::timetravel_tests::timetravel_t2_no_future_leak_and_result_step_timing ... ok
test analysis::timetravel_tests::timetravel_t3_create_sets_exact_content_and_full_completeness ... ok
test analysis::timetravel_tests::timetravel_t4_edit_without_prior_read_or_create_is_partial_without_content ... ok
test analysis::timetravel_tests::timetravel_t5_full_view_file_and_read_file_then_edit_restores_full_content ... ok
test analysis::timetravel_tests::timetravel_t4b_create_after_partial_resets_patches ... ok
test analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state ... ok
test analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently ... ok
test analysis::timetravel_tests::timetravel_t9_partial_view_file_and_read_file_yield_partial_on_edit ... ok
test analysis::timetravel_tests::timetravel_t6_conflict_on_missing_or_ambiguous_target_and_recovery ... ok
test analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state ... ok
test analysis::timetravel_tests::timetravel_t9b_view_file_with_wrong_total_bytes_is_not_full_read ... ok
test analysis::timetravel_tests::timetravel_t9c_partial_view_after_full_knowledge_keeps_content ... ok
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... ok
failures:
---- analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores stdout ----
thread 'analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores' (20200) panicked at src\analysis\timetravel_tests.rs:1487:5:
assertion failed: !fin.files["f:/repo/keep1.ts"].deleted
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores
test result: FAILED. 21 passed; 1 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.03s
error: test failed, to rerun pass `--lib`
```

### RUN-3610 — MUT-004 restored
- Время: 2026-11-11T18:04:37.573Z · длительность 3.3s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3610.log` (sha256 1711252ce67e98ff)

```text
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.03s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 22 tests
test analysis::timetravel_tests::timetravel_t14_steps_without_tool_calls_keep_state_unchanged ... ok
test analysis::timetravel_tests::timetravel_t12b_file_written_again_after_deletion_is_not_deleted ... ok
test analysis::timetravel_tests::timetravel_t13_windows_path_normalization_merges_file_history ... ok
test analysis::timetravel_tests::timetravel_t15_allow_multiple_true_replaces_all_occurrences_false_conflicts ... ok
test analysis::timetravel_tests::timetravel_t11_determinism_and_final_state_equality ... ok
test analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores ... ok
test analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak ... ok
test analysis::timetravel_tests::timetravel_t1b_unsorted_or_duplicate_idx_returns_invalid_session ... ok
test analysis::timetravel_tests::timetravel_t1_bounds_and_empty_session ... ok
test analysis::timetravel_tests::timetravel_t2_no_future_leak_and_result_step_timing ... ok
test analysis::timetravel_tests::timetravel_t4_edit_without_prior_read_or_create_is_partial_without_content ... ok
test analysis::timetravel_tests::timetravel_t3_create_sets_exact_content_and_full_completeness ... ok
test analysis::timetravel_tests::timetravel_t4b_create_after_partial_resets_patches ... ok
test analysis::timetravel_tests::timetravel_t5_full_view_file_and_read_file_then_edit_restores_full_content ... ok
test analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state ... ok
test analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently ... ok
test analysis::timetravel_tests::timetravel_t9_partial_view_file_and_read_file_yield_partial_on_edit ... ok
test analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state ... ok
test analysis::timetravel_tests::timetravel_t6_conflict_on_missing_or_ambiguous_target_and_recovery ... ok
test analysis::timetravel_tests::timetravel_t9b_view_file_with_wrong_total_bytes_is_not_full_read ... ok
test analysis::timetravel_tests::timetravel_t9c_partial_view_after_full_knowledge_keeps_content ... ok
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... ok
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.03s
```

### MUT-004 — итог: timetravel: delete exit_code == Some(0)
- HEAD: `4206fb1`
- blob: `0791f3bc5fb5774d08b8c6cae93e358f30c9fac9`
- Файл: `src-tauri/src/analysis/timetravel.rs` (sha256: d703533c6f3a6f38572d3aaba8fdcc6ad7c581e409bf0622a60038121aaa3aa3 · sha256 до/после: d703533c6f3a / d703533c6f3a)
- Мутация: `if exit_code == Some(0) {` → `if exit_code.is_some() {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel` · сборка: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Прогоны: baseline RUN-3607 (exit 0) · build RUN-3608 (exit 0) · mutant RUN-3609 (exit 101) · restored RUN-3610 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 22 failed)**

### MUT-005 — timetravel: path case normalization (начат)
### RUN-3611 — MUT-005 baseline
- Время: 2026-11-11T18:04:41.169Z · длительность 0.6s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3611.log` (sha256 ffb4b05539796bfb)

```text
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 22 tests
test analysis::timetravel_tests::timetravel_t12b_file_written_again_after_deletion_is_not_deleted ... ok
test analysis::timetravel_tests::timetravel_t14_steps_without_tool_calls_keep_state_unchanged ... ok
test analysis::timetravel_tests::timetravel_t13_windows_path_normalization_merges_file_history ... ok
test analysis::timetravel_tests::timetravel_t11_determinism_and_final_state_equality ... ok
test analysis::timetravel_tests::timetravel_t15_allow_multiple_true_replaces_all_occurrences_false_conflicts ... ok
test analysis::timetravel_tests::timetravel_t1_bounds_and_empty_session ... ok
test analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores ... ok
test analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak ... ok
test analysis::timetravel_tests::timetravel_t1b_unsorted_or_duplicate_idx_returns_invalid_session ... ok
test analysis::timetravel_tests::timetravel_t2_no_future_leak_and_result_step_timing ... ok
test analysis::timetravel_tests::timetravel_t3_create_sets_exact_content_and_full_completeness ... ok
test analysis::timetravel_tests::timetravel_t4b_create_after_partial_resets_patches ... ok
test analysis::timetravel_tests::timetravel_t4_edit_without_prior_read_or_create_is_partial_without_content ... ok
test analysis::timetravel_tests::timetravel_t5_full_view_file_and_read_file_then_edit_restores_full_content ... ok
test analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state ... ok
test analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently ... ok
test analysis::timetravel_tests::timetravel_t6_conflict_on_missing_or_ambiguous_target_and_recovery ... ok
test analysis::timetravel_tests::timetravel_t9_partial_view_file_and_read_file_yield_partial_on_edit ... ok
test analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state ... ok
test analysis::timetravel_tests::timetravel_t9b_view_file_with_wrong_total_bytes_is_not_full_read ... ok
test analysis::timetravel_tests::timetravel_t9c_partial_view_after_full_knowledge_keeps_content ... ok
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... ok
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
```

### RUN-3612 — MUT-005 mutant build
- Время: 2026-11-11T18:04:41.906Z · длительность 3.2s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3612.log` (sha256 917756fcf41a03b9)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 3.12s
  Executable unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
```

### RUN-3613 — MUT-005 mutant
- Время: 2026-11-11T18:04:45.194Z · длительность 0.6s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3613.log` (sha256 b982dc8598e155ab)

```text
test analysis::timetravel_tests::timetravel_t13_windows_path_normalization_merges_file_history ... FAILED
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... FAILED
thread 'analysis::timetravel_tests::timetravel_t13_windows_path_normalization_merges_file_history' (10176) panicked at src\analysis\timetravel_tests.rs:1559:5:
thread 'analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy' (1396) panicked at src\analysis\timetravel_tests.rs:1636:25:
test result: FAILED. 20 passed; 2 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.01s
error: test failed, to rerun pass `--lib`
--- tail ---
test analysis::timetravel_tests::timetravel_t4_edit_without_prior_read_or_create_is_partial_without_content ... ok
test analysis::timetravel_tests::timetravel_t5_full_view_file_and_read_file_then_edit_restores_full_content ... ok
test analysis::timetravel_tests::timetravel_t6_conflict_on_missing_or_ambiguous_target_and_recovery ... ok
test analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently ... ok
test analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state ... ok
test analysis::timetravel_tests::timetravel_t9_partial_view_file_and_read_file_yield_partial_on_edit ... ok
test analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state ... ok
test analysis::timetravel_tests::timetravel_t9b_view_file_with_wrong_total_bytes_is_not_full_read ... ok
test analysis::timetravel_tests::timetravel_t9c_partial_view_after_full_knowledge_keeps_content ... ok
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... FAILED
failures:
---- analysis::timetravel_tests::timetravel_t13_windows_path_normalization_merges_file_history stdout ----
thread 'analysis::timetravel_tests::timetravel_t13_windows_path_normalization_merges_file_history' (10176) panicked at src\analysis\timetravel_tests.rs:1559:5:
assertion `left == right` failed
  left: 2
 right: 1
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy stdout ----
thread 'analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy' (1396) panicked at src\analysis\timetravel_tests.rs:1636:25:
no entry found for key
failures:
    analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy
    analysis::timetravel_tests::timetravel_t13_windows_path_normalization_merges_file_history
test result: FAILED. 20 passed; 2 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.01s
error: test failed, to rerun pass `--lib`
```

### RUN-3614 — MUT-005 restored
- Время: 2026-11-11T18:04:45.878Z · длительность 2.6s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3614.log` (sha256 26b36e768ace694f)

```text
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.03s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 22 tests
test analysis::timetravel_tests::timetravel_t14_steps_without_tool_calls_keep_state_unchanged ... ok
test analysis::timetravel_tests::timetravel_t12b_file_written_again_after_deletion_is_not_deleted ... ok
test analysis::timetravel_tests::timetravel_t13_windows_path_normalization_merges_file_history ... ok
test analysis::timetravel_tests::timetravel_t15_allow_multiple_true_replaces_all_occurrences_false_conflicts ... ok
test analysis::timetravel_tests::timetravel_t11_determinism_and_final_state_equality ... ok
test analysis::timetravel_tests::timetravel_t1b_unsorted_or_duplicate_idx_returns_invalid_session ... ok
test analysis::timetravel_tests::timetravel_t1_bounds_and_empty_session ... ok
test analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores ... ok
test analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak ... ok
test analysis::timetravel_tests::timetravel_t2_no_future_leak_and_result_step_timing ... ok
test analysis::timetravel_tests::timetravel_t3_create_sets_exact_content_and_full_completeness ... ok
test analysis::timetravel_tests::timetravel_t4_edit_without_prior_read_or_create_is_partial_without_content ... ok
test analysis::timetravel_tests::timetravel_t4b_create_after_partial_resets_patches ... ok
test analysis::timetravel_tests::timetravel_t5_full_view_file_and_read_file_then_edit_restores_full_content ... ok
test analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently ... ok
test analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state ... ok
test analysis::timetravel_tests::timetravel_t6_conflict_on_missing_or_ambiguous_target_and_recovery ... ok
test analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state ... ok
test analysis::timetravel_tests::timetravel_t9_partial_view_file_and_read_file_yield_partial_on_edit ... ok
test analysis::timetravel_tests::timetravel_t9b_view_file_with_wrong_total_bytes_is_not_full_read ... ok
test analysis::timetravel_tests::timetravel_t9c_partial_view_after_full_knowledge_keeps_content ... ok
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... ok
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.03s
```

### MUT-005 — итог: timetravel: path case normalization
- HEAD: `4206fb1`
- blob: `0791f3bc5fb5774d08b8c6cae93e358f30c9fac9`
- Файл: `src-tauri/src/analysis/timetravel.rs` (sha256: d703533c6f3a6f38572d3aaba8fdcc6ad7c581e409bf0622a60038121aaa3aa3 · sha256 до/после: d703533c6f3a / d703533c6f3a)
- Мутация: `normalize_path(input).to_lowercase()` → `normalize_path(input)`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel` · сборка: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Прогоны: baseline RUN-3611 (exit 0) · build RUN-3612 (exit 0) · mutant RUN-3613 (exit 101) · restored RUN-3614 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 22 failed)**

### MUT-006 — timetravel: gate only inside evidence.mjs (начат)
### RUN-3615 — MUT-006 baseline
- Время: 2026-11-11T18:04:48.801Z · длительность 0.6s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3615.log` (sha256 0278b738e9c633e4)

```text
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.03s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 22 tests
test analysis::timetravel_tests::timetravel_t12b_file_written_again_after_deletion_is_not_deleted ... ok
test analysis::timetravel_tests::timetravel_t11_determinism_and_final_state_equality ... ok
test analysis::timetravel_tests::timetravel_t14_steps_without_tool_calls_keep_state_unchanged ... ok
test analysis::timetravel_tests::timetravel_t13_windows_path_normalization_merges_file_history ... ok
test analysis::timetravel_tests::timetravel_t15_allow_multiple_true_replaces_all_occurrences_false_conflicts ... ok
test analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores ... ok
test analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak ... ok
test analysis::timetravel_tests::timetravel_t1b_unsorted_or_duplicate_idx_returns_invalid_session ... ok
test analysis::timetravel_tests::timetravel_t1_bounds_and_empty_session ... ok
test analysis::timetravel_tests::timetravel_t3_create_sets_exact_content_and_full_completeness ... ok
test analysis::timetravel_tests::timetravel_t2_no_future_leak_and_result_step_timing ... ok
test analysis::timetravel_tests::timetravel_t4_edit_without_prior_read_or_create_is_partial_without_content ... ok
test analysis::timetravel_tests::timetravel_t4b_create_after_partial_resets_patches ... ok
test analysis::timetravel_tests::timetravel_t5_full_view_file_and_read_file_then_edit_restores_full_content ... ok
test analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state ... ok
test analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently ... ok
test analysis::timetravel_tests::timetravel_t6_conflict_on_missing_or_ambiguous_target_and_recovery ... ok
test analysis::timetravel_tests::timetravel_t9_partial_view_file_and_read_file_yield_partial_on_edit ... ok
test analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state ... ok
test analysis::timetravel_tests::timetravel_t9b_view_file_with_wrong_total_bytes_is_not_full_read ... ok
test analysis::timetravel_tests::timetravel_t9c_partial_view_after_full_knowledge_keeps_content ... ok
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... ok
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.03s
```

### RUN-3616 — MUT-006 mutant build
- Время: 2026-11-11T18:04:49.508Z · длительность 2.7s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3616.log` (sha256 3ea2cf311053976e)

```text
warning: function `find_unquoted_dash_dash` is never used
   --> src\analysis\timetravel.rs:797:4
    |
797 | fn find_unquoted_dash_dash(segment: &str) -> Option<usize> {
    |    ^^^^^^^^^^^^^^^^^^^^^^^
    |
    = note: `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default
warning: function `extract_inner_command` is never used
   --> src\analysis\timetravel.rs:834:4
    |
834 | fn extract_inner_command(text: &str) -> String {
    |    ^^^^^^^^^^^^^^^^^^^^^
warning: function `is_node_evidence_part` is never used
   --> src\analysis\timetravel.rs:861:4
    |
861 | fn is_node_evidence_part(part: &str) -> bool {
    |    ^^^^^^^^^^^^^^^^^^^^^
warning: function `evidence_inners` is never used
   --> src\analysis\timetravel.rs:914:4
    |
914 | fn evidence_inners(command_line: &str) -> Vec<String> {
    |    ^^^^^^^^^^^^^^^
warning: `antigravity-inspector` (lib test) generated 4 warnings
    Finished `test` profile [unoptimized + debuginfo] target(s) in 2.58s
  Executable unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
```

### RUN-3617 — MUT-006 mutant
- Время: 2026-11-11T18:04:52.272Z · длительность 0.5s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3617.log` (sha256 cea1663c1a1a960e)

```text
test analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak ... FAILED
test analysis::timetravel_tests::timetravel_t11_determinism_and_final_state_equality ... FAILED
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... FAILED
thread 'analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak' (16852) panicked at src\analysis\timetravel_tests.rs:1252:5:
thread 'analysis::timetravel_tests::timetravel_t11_determinism_and_final_state_equality' (2596) panicked at src\analysis\timetravel_tests.rs:1353:5:
thread 'analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy' (25252) panicked at src\analysis\timetravel_tests.rs:1677:5:
test result: FAILED. 19 passed; 3 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
error: test failed, to rerun pass `--lib`
--- tail ---
test analysis::timetravel_tests::timetravel_t9c_partial_view_after_full_knowledge_keeps_content ... ok
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... FAILED
failures:
---- analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak stdout ----
thread 'analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak' (16852) panicked at src\analysis\timetravel_tests.rs:1252:5:
assertion `left == right` failed
  left: GateSummary { typecheck: None, build: None, tests: None, cargo_test: Some(GateRun { step_idx: 1, exit_code: Some(0) }) }
 right: GateSummary { typecheck: None, build: None, tests: None, cargo_test: None }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- analysis::timetravel_tests::timetravel_t11_determinism_and_final_state_equality stdout ----
thread 'analysis::timetravel_tests::timetravel_t11_determinism_and_final_state_equality' (2596) panicked at src\analysis\timetravel_tests.rs:1353:5:
assertion `left == right` failed
  left: None
 right: Some(GateRun { step_idx: 14, exit_code: Some(0) })
---- analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy stdout ----
thread 'analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy' (25252) panicked at src\analysis\timetravel_tests.rs:1677:5:
assertion `left == right` failed
  left: None
 right: Some(GateRun { step_idx: 40, exit_code: Some(0) })
failures:
    analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy
    analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak
    analysis::timetravel_tests::timetravel_t11_determinism_and_final_state_equality
test result: FAILED. 19 passed; 3 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
error: test failed, to rerun pass `--lib`
```

### RUN-3618 — MUT-006 restored
- Время: 2026-11-11T18:04:52.888Z · длительность 2.7s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3618.log` (sha256 0a81506f0fe4cd57)

```text
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 22 tests
test analysis::timetravel_tests::timetravel_t14_steps_without_tool_calls_keep_state_unchanged ... ok
test analysis::timetravel_tests::timetravel_t12b_file_written_again_after_deletion_is_not_deleted ... ok
test analysis::timetravel_tests::timetravel_t13_windows_path_normalization_merges_file_history ... ok
test analysis::timetravel_tests::timetravel_t11_determinism_and_final_state_equality ... ok
test analysis::timetravel_tests::timetravel_t15_allow_multiple_true_replaces_all_occurrences_false_conflicts ... ok
test analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores ... ok
test analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak ... ok
test analysis::timetravel_tests::timetravel_t1b_unsorted_or_duplicate_idx_returns_invalid_session ... ok
test analysis::timetravel_tests::timetravel_t1_bounds_and_empty_session ... ok
test analysis::timetravel_tests::timetravel_t4_edit_without_prior_read_or_create_is_partial_without_content ... ok
test analysis::timetravel_tests::timetravel_t4b_create_after_partial_resets_patches ... ok
test analysis::timetravel_tests::timetravel_t3_create_sets_exact_content_and_full_completeness ... ok
test analysis::timetravel_tests::timetravel_t2_no_future_leak_and_result_step_timing ... ok
test analysis::timetravel_tests::timetravel_t5_full_view_file_and_read_file_then_edit_restores_full_content ... ok
test analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state ... ok
test analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently ... ok
test analysis::timetravel_tests::timetravel_t6_conflict_on_missing_or_ambiguous_target_and_recovery ... ok
test analysis::timetravel_tests::timetravel_t9_partial_view_file_and_read_file_yield_partial_on_edit ... ok
test analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state ... ok
test analysis::timetravel_tests::timetravel_t9c_partial_view_after_full_knowledge_keeps_content ... ok
test analysis::timetravel_tests::timetravel_t9b_view_file_with_wrong_total_bytes_is_not_full_read ... ok
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... ok
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.02s
```

### MUT-006 — итог: timetravel: gate only inside evidence.mjs
- HEAD: `4206fb1`
- blob: `0791f3bc5fb5774d08b8c6cae93e358f30c9fac9`
- Файл: `src-tauri/src/analysis/timetravel.rs` (sha256: d703533c6f3a6f38572d3aaba8fdcc6ad7c581e409bf0622a60038121aaa3aa3 · sha256 до/после: d703533c6f3a / d703533c6f3a)
- Мутация: `for inner in evidence_inners(cmd_line) {` → `for inner in split_commands(cmd_line, true) {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib analysis::timetravel` · сборка: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Прогоны: baseline RUN-3615 (exit 0) · build RUN-3616 (exit 0) · mutant RUN-3617 (exit 101) · restored RUN-3618 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 22 failed)**

### RUN-3619 — capture UNIT_RESULTS.md
- Время: 2026-11-11T18:05:08.607Z · длительность 63.5s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3619.log` (sha256 f9685a3621654f87)

```text
 Test Files  88 passed (88)
      Tests  2136 passed (2136)
--- tail ---
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2293ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  1911ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1374ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2063ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  780ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  3491ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2041ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  739ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2212ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  2922ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  923ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  880ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3312ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3399ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  2964ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3225ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  790ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  613ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  733ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  378ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  475ms
 Test Files  88 passed (88)
      Tests  2136 passed (2136)
   Start at  19:05:09
   Duration  62.33s (transform 4.16s, setup 0ms, collect 18.27s, tests 95.43s, environment 43.44s, prepare 14.12s)
```

### RUN-3620 — capture RUST_RESULTS.md
- Время: 2026-11-11T18:06:12.182Z · длительность 19.9s
- HEAD: `4206fb1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3620.log` (sha256 a0e177331f17372a)

```text
test result: ok. 25 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.66s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 24 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 24 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
     Running tests\step_decoder_test.rs (src-tauri\target\debug\deps\step_decoder_test-0ad657f59999f838.exe)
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
test step_decoder_root_file_calls_have_exact_paths_and_ranges ... ok
test step_decoder_multi_call_steps_pair_results_by_call_id ... ok
test step_decoder_real_session_without_some_result_steps_reports_none ... ok
test step_decoder_matches_golden_for_every_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-3621 — 4.1 verify_task
- Время: 2026-11-11T18:07:38.434Z · длительность 0.3s
- HEAD: `13bb665` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 58ea92d --solo`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3621.log` (sha256 d4e8410474fc44e9)

```text
Задача 58ea92d..13bb665 · последний коммит с кодом 4206fb1 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [RUST]: RUN-3593 на 4206fb1: 241 passed, 0 failed
✔ Обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check»: RUN-3591 на 4206fb1: exit 0
✔ Обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings»: RUN-3592 на 4206fb1: exit 0
✔ Capture [RUST_RESULTS.md]: RUN-3620 на 4206fb1: 241 passed, 0 failed
✘ Мутации [src-tauri/src/analysis/mod.rs]: нет KILLED на 4206fb1
✔ Мутации [src-tauri/src/analysis/timetravel.rs]: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005, MUT-006 KILLED на 4206fb1
✘ Мутации [src-tauri/src/analysis/timetravel_tests.rs]: нет KILLED на 4206fb1
✘ Мутации [src-tauri/src/lib.rs]: нет KILLED на 4206fb1
✘ Покрытие выживших мутаций: непокрытые мутации со статусом SURVIVED: src-tauri/src/lib.rs — причина «освобождение файла не от Auditor (946f024)»
✔ Целостность runs/*.log: проверено записей: 39
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ набор UNIT не применим: файлы src/**, tests/**, package.json, package-lock.json, tsconfig.json, vite.config.ts, vitest.config.ts в задаче не менялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK NOT DONE (4)
```

