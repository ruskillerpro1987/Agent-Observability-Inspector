# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-10-22T22:55:19.117Z, HEAD `24ed7e2`

### RUN-274 — step-1.2-cargo-check
- Время: 2026-10-22T22:57:28.945Z · длительность 3.1s
- HEAD: `24ed7e2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo check --tests --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-274.log` (sha256 5ee2cd931ba45e10)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 2.98s
```

### RUN-275 — step-1.2-cargo-test
- Время: 2026-10-22T22:57:38.876Z · длительность 13.5s
- HEAD: `24ed7e2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-275.log` (sha256 e2b2b3403acc1e21)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test fixture_directory_contains_exactly_the_expected_databases ... FAILED
test subagent_image_generator_fixture_is_intact ... FAILED
test subagent_research_git_fixture_is_intact ... FAILED
test subagent_self_fixture_is_intact ... FAILED
test subagent_research_root_dir_fixture_is_intact ... FAILED
test root_session_fixture_is_intact ... FAILED
test subagent_test_reader_fixture_is_intact ... FAILED
thread 'fixture_directory_contains_exactly_the_expected_databases' (26068) panicked at tests\fixture_test.rs:245:5:
thread 'subagent_image_generator_fixture_is_intact' (18008) panicked at tests\fixture_test.rs:191:9:
thread 'subagent_research_git_fixture_is_intact' (27276) panicked at tests\fixture_test.rs:191:9:
thread 'subagent_self_fixture_is_intact' (19392) panicked at tests\fixture_test.rs:191:9:
thread 'subagent_research_root_dir_fixture_is_intact' (29644) panicked at tests\fixture_test.rs:191:9:
thread 'root_session_fixture_is_intact' (24748) panicked at tests\fixture_test.rs:191:9:
thread 'subagent_test_reader_fixture_is_intact' (516) panicked at tests\fixture_test.rs:191:9:
test result: FAILED. 1 passed; 7 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test fixture_test`
--- tail ---
---- subagent_research_git_fixture_is_intact stdout ----
thread 'subagent_research_git_fixture_is_intact' (27276) panicked at tests\fixture_test.rs:191:9:
рядом с tests/fixtures/antigravity/1641be95-b9a3-48c2-8b8f-2b57efce3ab5.db появился файл -wal
---- subagent_self_fixture_is_intact stdout ----
thread 'subagent_self_fixture_is_intact' (19392) panicked at tests\fixture_test.rs:191:9:
рядом с tests/fixtures/antigravity/4e1543fd-4ce5-4034-8430-ae487152a9f7.db появился файл -wal
---- subagent_research_root_dir_fixture_is_intact stdout ----
thread 'subagent_research_root_dir_fixture_is_intact' (29644) panicked at tests\fixture_test.rs:191:9:
рядом с tests/fixtures/antigravity/a82eeb88-6993-4ddc-b480-60184910fb1b.db появился файл -wal
---- root_session_fixture_is_intact stdout ----
thread 'root_session_fixture_is_intact' (24748) panicked at tests\fixture_test.rs:191:9:
рядом с tests/fixtures/antigravity/7363ff4a-5f34-40b5-85c8-0b899c254816.db появился файл -wal
---- subagent_test_reader_fixture_is_intact stdout ----
thread 'subagent_test_reader_fixture_is_intact' (516) panicked at tests\fixture_test.rs:191:9:
рядом с tests/fixtures/antigravity/f9c94f6c-6520-4766-a10f-9340f645b258.db появился файл -wal
failures:
    fixture_directory_contains_exactly_the_expected_databases
    root_session_fixture_is_intact
    subagent_image_generator_fixture_is_intact
    subagent_research_git_fixture_is_intact
    subagent_research_root_dir_fixture_is_intact
    subagent_self_fixture_is_intact
    subagent_test_reader_fixture_is_intact
test result: FAILED. 1 passed; 7 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test fixture_test`
```

### RUN-276 — step-1.2-proto-wire-test
- Время: 2026-10-22T22:58:43.535Z · длительность 6.2s
- HEAD: `24ed7e2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-276.log` (sha256 d86b9098058d1b8b)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.06s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### RUN-277 — step-1.2-cargo-test-all
- Время: 2026-10-22T22:59:20.920Z · длительность 8.3s
- HEAD: `24ed7e2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-277.log` (sha256 f21cdd09e3779d09)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-001 — varint 10-byte limit (начат)
### RUN-278 — MUT-001 baseline
- Время: 2026-10-22T23:00:00.239Z · длительность 5.8s
- HEAD: `24ed7e2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-278.log` (sha256 adaaa77c96826083)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.68s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### RUN-279 — MUT-001 mutant
- Время: 2026-10-22T23:00:06.140Z · длительность 5.9s
- HEAD: `24ed7e2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-279.log` (sha256 b6b958209b404649)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.76s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
```

### RUN-280 — MUT-001 restored
- Время: 2026-10-22T23:00:12.106Z · длительность 5.5s
- HEAD: `24ed7e2` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-280.log` (sha256 14246e0abdf79a97)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.44s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_error_display_exact ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
```

### MUT-001 — итог: varint 10-byte limit
- HEAD: `24ed7e2`
- blob: `HEAD:src-tauri/src/engine/proto_wire.rs`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: 64cb7bf76fc891255a29d26e0e788caa32bbe28c9adc0cdf9d247cae4050e10f · sha256 до/после: 64cb7bf76fc8 / 64cb7bf76fc8)
- Мутация: `for _ in 0..10 {` → `for _ in 0..11 {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-278 (exit 0) · mutant RUN-279 (exit 0) · restored RUN-280 (exit 0)
- **Вердикт: SURVIVED (тест НЕ поймал мутацию)**

### RUN-281 — step-1.2-cargo-check
- Время: 2026-10-22T23:02:21.868Z · длительность 1.3s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo check --tests --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-281.log` (sha256 32fc31e54d105901)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 1.18s
```

### RUN-282 — step-1.2-cargo-test
- Время: 2026-10-22T23:02:23.306Z · длительность 8.6s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-282.log` (sha256 04291761f7dba9fb)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test ipc_system_status_golden_roundtrip ... ok
test ipc_error_preserves_domain_error_display ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-002 — varint 10-byte limit (начат)
### RUN-283 — MUT-002 baseline
- Время: 2026-10-22T23:02:50.189Z · длительность 5.6s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-283.log` (sha256 bcb0d0af769dd888)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.52s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_error_display_exact ... ok
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### RUN-284 — MUT-002 mutant
- Время: 2026-10-22T23:02:55.937Z · длительность 5.5s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-284.log` (sha256 2522ddd411c406bd)

```text
test proto_wire_rejects_varint_overflow_with_offset ... FAILED
thread 'proto_wire_rejects_varint_overflow_with_offset' (240) panicked at tests\proto_wire_test.rs:106:9:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
test proto_wire_error_display_exact ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_rejects_varint_overflow_with_offset ... FAILED
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
failures:
---- proto_wire_rejects_varint_overflow_with_offset stdout ----
thread 'proto_wire_rejects_varint_overflow_with_offset' (240) panicked at tests\proto_wire_test.rs:106:9:
assertion `left == right` failed: [80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 01]
  left: Ok(WireMessage { fields: [WireField { number: 1, wire_type: Varint, value: Varint(64) }] })
 right: Err(VarintOverflow { offset: 1 })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    proto_wire_rejects_varint_overflow_with_offset
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-285 — MUT-002 restored
- Время: 2026-10-22T23:03:01.563Z · длительность 5.6s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-285.log` (sha256 dd1a96a4ea2b9874)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.45s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
```

### MUT-002 — итог: varint 10-byte limit
- HEAD: `99cb847`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `for _ in 0..10 {` → `for _ in 0..11 {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-283 (exit 0) · mutant RUN-284 (exit 101) · restored RUN-285 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-003 — varint 10th byte check (начат)
### RUN-286 — MUT-003 baseline
- Время: 2026-10-22T23:03:07.454Z · длительность 5.5s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-286.log` (sha256 be74124f6540e01a)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.41s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
```

### RUN-287 — MUT-003 mutant
- Время: 2026-10-22T23:03:13.090Z · длительность 5.5s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-287.log` (sha256 66100ed44652435e)

```text
test proto_wire_rejects_varint_overflow_with_offset ... FAILED
thread 'proto_wire_rejects_varint_overflow_with_offset' (4200) panicked at tests\proto_wire_test.rs:106:9:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
test proto_wire_error_display_exact ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_rejects_varint_overflow_with_offset ... FAILED
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
failures:
---- proto_wire_rejects_varint_overflow_with_offset stdout ----
thread 'proto_wire_rejects_varint_overflow_with_offset' (4200) panicked at tests\proto_wire_test.rs:106:9:
assertion `left == right` failed: [FF, FF, FF, FF, FF, FF, FF, FF, FF, 02]
  left: Ok(WireMessage { fields: [WireField { number: 1, wire_type: Varint, value: Varint(9223372036854775807) }] })
 right: Err(VarintOverflow { offset: 1 })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    proto_wire_rejects_varint_overflow_with_offset
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-288 — MUT-003 restored
- Время: 2026-10-22T23:03:18.706Z · длительность 5.5s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-288.log` (sha256 298901daede1183e)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.38s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### MUT-003 — итог: varint 10th byte check
- HEAD: `99cb847`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `if shift == 63 && low > 1 {` → `if shift == 63 && low > 2 {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-286 (exit 0) · mutant RUN-287 (exit 101) · restored RUN-288 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-004 — varint shift 7 (начат)
### RUN-289 — MUT-004 baseline
- Время: 2026-10-22T23:03:24.528Z · длительность 5.4s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-289.log` (sha256 c8f50bb8cbd2c122)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.31s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### RUN-290 — MUT-004 mutant
- Время: 2026-10-22T23:03:30.048Z · длительность 5.6s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-290.log` (sha256 aea241ca7d5ea774)

```text
test proto_wire_decodes_varint_values ... FAILED
test proto_wire_parses_all_four_wire_types ... FAILED
test proto_wire_rejects_bad_tags_with_offsets ... FAILED
test proto_wire_rejects_varint_overflow_with_offset ... FAILED
test proto_wire_reports_truncation_with_exact_errors ... FAILED
test proto_wire_parses_every_real_payload_and_matches_step_columns ... FAILED
test proto_wire_real_nested_navigation_on_tool_result_step ... FAILED
test proto_wire_real_top_level_shape_of_known_steps ... FAILED
thread 'proto_wire_decodes_varint_values' (13676) panicked at tests\proto_wire_test.rs:92:9:
thread 'proto_wire_parses_all_four_wire_types' (29668) panicked at tests\proto_wire_test.rs:41:5:
thread 'proto_wire_rejects_bad_tags_with_offsets' (6668) panicked at tests\proto_wire_test.rs:133:5:
thread 'proto_wire_rejects_varint_overflow_with_offset' (19060) panicked at tests\proto_wire_test.rs:106:9:
thread 'proto_wire_reports_truncation_with_exact_errors' (29336) panicked at tests\proto_wire_test.rs:159:5:
thread 'proto_wire_parses_every_real_payload_and_matches_step_columns' (27536) panicked at tests\proto_wire_test.rs:396:37:
thread 'proto_wire_real_nested_navigation_on_tool_result_step' (25864) panicked at tests\proto_wire_test.rs:482:43:
thread 'proto_wire_real_top_level_shape_of_known_steps' (21024) panicked at tests\proto_wire_test.rs:461:47:
test result: FAILED. 8 passed; 8 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
---- proto_wire_reports_truncation_with_exact_errors stdout ----
thread 'proto_wire_reports_truncation_with_exact_errors' (29336) panicked at tests\proto_wire_test.rs:159:5:
assertion `left == right` failed
  left: Err(LengthExceedsBuffer { offset: 11, length: 36028797018963967, available: 0 })
 right: Err(LengthExceedsBuffer { offset: 11, length: 18446744073709551615, available: 0 })
---- proto_wire_parses_every_real_payload_and_matches_step_columns stdout ----
thread 'proto_wire_parses_every_real_payload_and_matches_step_columns' (27536) panicked at tests\proto_wire_test.rs:396:37:
1641be95-b9a3-48c2-8b8f-2b57efce3ab5.db idx 0: invalid field number 0 at offset 160
---- proto_wire_real_nested_navigation_on_tool_result_step stdout ----
thread 'proto_wire_real_nested_navigation_on_tool_result_step' (25864) panicked at tests\proto_wire_test.rs:482:43:
called `Result::unwrap()` on an `Err` value: InvalidWireType { offset: 318, wire_type: 3 }
---- proto_wire_real_top_level_shape_of_known_steps stdout ----
thread 'proto_wire_real_top_level_shape_of_known_steps' (21024) panicked at tests\proto_wire_test.rs:461:47:
called `Result::unwrap()` on an `Err` value: InvalidWireType { offset: 95, wire_type: 6 }
failures:
    proto_wire_decodes_varint_values
    proto_wire_parses_all_four_wire_types
    proto_wire_parses_every_real_payload_and_matches_step_columns
    proto_wire_real_nested_navigation_on_tool_result_step
    proto_wire_real_top_level_shape_of_known_steps
    proto_wire_rejects_bad_tags_with_offsets
    proto_wire_rejects_varint_overflow_with_offset
    proto_wire_reports_truncation_with_exact_errors
test result: FAILED. 8 passed; 8 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-291 — MUT-004 restored
- Время: 2026-10-22T23:03:35.741Z · длительность 5.5s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-291.log` (sha256 5a89dcf6c21f3d8a)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.44s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
```

### MUT-004 — итог: varint shift 7
- HEAD: `99cb847`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `shift += 7;` → `shift += 6;`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-289 (exit 0) · mutant RUN-290 (exit 101) · restored RUN-291 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 8 из 16 failed)**

### MUT-005 — varint mask 0x7F (начат)
### RUN-292 — MUT-005 baseline
- Время: 2026-10-22T23:03:41.582Z · длительность 5.4s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-292.log` (sha256 3fea7bbd68f582a5)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.32s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
```

### RUN-293 — MUT-005 mutant
- Время: 2026-10-22T23:03:47.097Z · длительность 5.4s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-293.log` (sha256 b6b62d5fba68c3e2)

```text
test proto_wire_inspect_delimited_classifies_honestly ... FAILED
test proto_wire_decodes_varint_values ... FAILED
test proto_wire_rejects_bad_tags_with_offsets ... FAILED
test proto_wire_reports_truncation_with_exact_errors ... FAILED
test proto_wire_parses_every_real_payload_and_matches_step_columns ... FAILED
test proto_wire_real_nested_navigation_on_tool_result_step ... FAILED
test proto_wire_real_top_level_shape_of_known_steps ... FAILED
thread 'proto_wire_inspect_delimited_classifies_honestly' (17632) panicked at tests\proto_wire_test.rs:324:5:
thread 'proto_wire_decodes_varint_values' (9332) panicked at tests\proto_wire_test.rs:92:9:
thread 'proto_wire_rejects_bad_tags_with_offsets' (1780) panicked at tests\proto_wire_test.rs:133:5:
thread 'proto_wire_reports_truncation_with_exact_errors' (19668) panicked at tests\proto_wire_test.rs:159:5:
thread 'proto_wire_parses_every_real_payload_and_matches_step_columns' (144) panicked at tests\proto_wire_test.rs:396:37:
thread 'proto_wire_real_nested_navigation_on_tool_result_step' (24628) panicked at tests\proto_wire_test.rs:482:43:
thread 'proto_wire_real_top_level_shape_of_known_steps' (8972) panicked at tests\proto_wire_test.rs:461:47:
test result: FAILED. 9 passed; 7 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
 right: [WireField { number: 536870911, wire_type: Varint, value: Varint(1) }]
---- proto_wire_reports_truncation_with_exact_errors stdout ----
thread 'proto_wire_reports_truncation_with_exact_errors' (19668) panicked at tests\proto_wire_test.rs:159:5:
assertion `left == right` failed
  left: Err(LengthExceedsBuffer { offset: 11, length: 13798745566948089791, available: 0 })
 right: Err(LengthExceedsBuffer { offset: 11, length: 18446744073709551615, available: 0 })
---- proto_wire_parses_every_real_payload_and_matches_step_columns stdout ----
thread 'proto_wire_parses_every_real_payload_and_matches_step_columns' (144) panicked at tests\proto_wire_test.rs:396:37:
1641be95-b9a3-48c2-8b8f-2b57efce3ab5.db idx 0: unsupported wire type 6 at offset 1638
---- proto_wire_real_nested_navigation_on_tool_result_step stdout ----
thread 'proto_wire_real_nested_navigation_on_tool_result_step' (24628) panicked at tests\proto_wire_test.rs:482:43:
called `Result::unwrap()` on an `Err` value: InvalidWireType { offset: 589, wire_type: 7 }
---- proto_wire_real_top_level_shape_of_known_steps stdout ----
thread 'proto_wire_real_top_level_shape_of_known_steps' (8972) panicked at tests\proto_wire_test.rs:461:47:
called `Result::unwrap()` on an `Err` value: InvalidWireType { offset: 4535, wire_type: 4 }
failures:
    proto_wire_decodes_varint_values
    proto_wire_inspect_delimited_classifies_honestly
    proto_wire_parses_every_real_payload_and_matches_step_columns
    proto_wire_real_nested_navigation_on_tool_result_step
    proto_wire_real_top_level_shape_of_known_steps
    proto_wire_rejects_bad_tags_with_offsets
    proto_wire_reports_truncation_with_exact_errors
test result: FAILED. 9 passed; 7 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-294 — MUT-005 restored
- Время: 2026-10-22T23:03:52.615Z · длительность 5.5s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-294.log` (sha256 3dde1e65d0bd6c72)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.42s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_error_display_exact ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### MUT-005 — итог: varint mask 0x7F
- HEAD: `99cb847`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `let low = byte & 0x7F;` → `let low = byte & 0x3F;`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-292 (exit 0) · mutant RUN-293 (exit 101) · restored RUN-294 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 7 из 16 failed)**

### MUT-006 — varint continuation bit (начат)
### RUN-295 — MUT-006 baseline
- Время: 2026-10-22T23:03:58.443Z · длительность 6.0s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-295.log` (sha256 7c719becce68117c)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.88s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
```

### RUN-296 — MUT-006 mutant
- Время: 2026-10-22T23:04:04.540Z · длительность 6.1s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-296.log` (sha256 b436b4764e116ac2)

```text
test proto_wire_as_str_and_as_nested ... FAILED
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... FAILED
test proto_wire_decodes_varint_values ... FAILED
test proto_wire_length_delimited_is_zero_copy ... FAILED
test proto_wire_inspect_delimited_classifies_honestly ... FAILED
test proto_wire_parses_all_four_wire_types ... FAILED
test proto_wire_rejects_bad_tags_with_offsets ... FAILED
test proto_wire_rejects_varint_overflow_with_offset ... FAILED
test proto_wire_reports_truncation_with_exact_errors ... FAILED
test proto_wire_parses_every_real_payload_and_matches_step_columns ... FAILED
test proto_wire_real_top_level_shape_of_known_steps ... FAILED
test proto_wire_real_nested_navigation_on_tool_result_step ... FAILED
thread 'proto_wire_as_str_and_as_nested' (16360) panicked at tests\proto_wire_test.rs:260:30:
thread 'proto_wire_every_prefix_is_ok_only_at_field_boundaries' (2356) panicked at tests\proto_wire_test.rs:178:26:
thread 'proto_wire_decodes_varint_values' (18280) panicked at tests\proto_wire_test.rs:91:50:
thread 'proto_wire_length_delimited_is_zero_copy' (1500) panicked at tests\proto_wire_test.rs:208:30:
thread 'proto_wire_inspect_delimited_classifies_honestly' (27780) panicked at tests\proto_wire_test.rs:317:5:
thread 'proto_wire_parses_all_four_wire_types' (28712) panicked at tests\proto_wire_test.rs:39:30:
thread 'proto_wire_rejects_bad_tags_with_offsets' (4420) panicked at tests\proto_wire_test.rs:136:5:
thread 'proto_wire_rejects_varint_overflow_with_offset' (11948) panicked at tests\proto_wire_test.rs:106:9:
thread 'proto_wire_reports_truncation_with_exact_errors' (28436) panicked at tests\proto_wire_test.rs:142:5:
thread 'proto_wire_parses_every_real_payload_and_matches_step_columns' (24728) panicked at tests\proto_wire_test.rs:396:37:
thread 'proto_wire_real_top_level_shape_of_known_steps' (20920) panicked at tests\proto_wire_test.rs:461:47:
thread 'proto_wire_real_nested_navigation_on_tool_result_step' (27080) panicked at tests\proto_wire_test.rs:482:43:
test result: FAILED. 4 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
 right: Err(UnexpectedEof { offset: 0 })
---- proto_wire_parses_every_real_payload_and_matches_step_columns stdout ----
thread 'proto_wire_parses_every_real_payload_and_matches_step_columns' (24728) panicked at tests\proto_wire_test.rs:396:37:
1641be95-b9a3-48c2-8b8f-2b57efce3ab5.db idx 0: invalid field number 0 at offset 3
---- proto_wire_real_top_level_shape_of_known_steps stdout ----
thread 'proto_wire_real_top_level_shape_of_known_steps' (20920) panicked at tests\proto_wire_test.rs:461:47:
called `Result::unwrap()` on an `Err` value: InvalidWireType { offset: 30, wire_type: 6 }
---- proto_wire_real_nested_navigation_on_tool_result_step stdout ----
thread 'proto_wire_real_nested_navigation_on_tool_result_step' (27080) panicked at tests\proto_wire_test.rs:482:43:
called `Result::unwrap()` on an `Err` value: ZeroFieldNumber { offset: 2 }
failures:
    proto_wire_as_str_and_as_nested
    proto_wire_decodes_varint_values
    proto_wire_every_prefix_is_ok_only_at_field_boundaries
    proto_wire_inspect_delimited_classifies_honestly
    proto_wire_length_delimited_is_zero_copy
    proto_wire_parses_all_four_wire_types
    proto_wire_parses_every_real_payload_and_matches_step_columns
    proto_wire_real_nested_navigation_on_tool_result_step
    proto_wire_real_top_level_shape_of_known_steps
    proto_wire_rejects_bad_tags_with_offsets
    proto_wire_rejects_varint_overflow_with_offset
    proto_wire_reports_truncation_with_exact_errors
test result: FAILED. 4 passed; 12 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-297 — MUT-006 restored
- Время: 2026-10-22T23:04:10.788Z · длительность 6.5s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-297.log` (sha256 9d61c93e262fb234)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.39s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
```

### MUT-006 — итог: varint continuation bit
- HEAD: `99cb847`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `if (byte & 0x80) == 0 {` → `if (byte & 0x40) == 0 {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-295 (exit 0) · mutant RUN-296 (exit 101) · restored RUN-297 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 12 из 16 failed)**

### MUT-007 — zero field number check (начат)
### RUN-298 — MUT-007 baseline
- Время: 2026-10-22T23:04:31.395Z · длительность 6.2s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-298.log` (sha256 adc3cde5948e8363)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.06s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### RUN-299 — MUT-007 mutant
- Время: 2026-10-22T23:04:37.692Z · длительность 6.2s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-299.log` (sha256 c46ec23ec686007d)

```text
test proto_wire_rejects_bad_tags_with_offsets ... FAILED
thread 'proto_wire_rejects_bad_tags_with_offsets' (860) panicked at tests\proto_wire_test.rs:115:5:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
test proto_wire_decodes_varint_values ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... FAILED
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
failures:
---- proto_wire_rejects_bad_tags_with_offsets stdout ----
thread 'proto_wire_rejects_bad_tags_with_offsets' (860) panicked at tests\proto_wire_test.rs:115:5:
assertion `left == right` failed
  left: Err(UnexpectedEof { offset: 1 })
 right: Err(ZeroFieldNumber { offset: 0 })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    proto_wire_rejects_bad_tags_with_offsets
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-300 — MUT-007 restored
- Время: 2026-10-22T23:04:44.014Z · длительность 6.2s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-300.log` (sha256 8262c902aa0eb5f9)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.08s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_decodes_varint_values ... ok
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### MUT-007 — итог: zero field number check
- HEAD: `99cb847`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `if raw_field_number == 0 {` → `if false {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-298 (exit 0) · mutant RUN-299 (exit 101) · restored RUN-300 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-008 — max field number check (начат)
### RUN-301 — MUT-008 baseline
- Время: 2026-10-22T23:04:50.544Z · длительность 5.9s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-301.log` (sha256 e10f724d7a530543)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.76s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### RUN-302 — MUT-008 mutant
- Время: 2026-10-22T23:04:56.551Z · длительность 6.0s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-302.log` (sha256 0a4c791449032e35)

```text
test proto_wire_rejects_bad_tags_with_offsets ... FAILED
thread 'proto_wire_rejects_bad_tags_with_offsets' (3404) panicked at tests\proto_wire_test.rs:132:30:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_rejects_bad_tags_with_offsets ... FAILED
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
failures:
---- proto_wire_rejects_bad_tags_with_offsets stdout ----
thread 'proto_wire_rejects_bad_tags_with_offsets' (3404) panicked at tests\proto_wire_test.rs:132:30:
max field number must be accepted: FieldNumberTooLarge { offset: 0 }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    proto_wire_rejects_bad_tags_with_offsets
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-303 — MUT-008 restored
- Время: 2026-10-22T23:05:02.697Z · длительность 6.2s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-303.log` (sha256 a186add282c281b7)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.05s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### MUT-008 — итог: max field number check
- HEAD: `99cb847`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `if raw_field_number > u64::from(MAX_FIELD_NUMBER) {` → `if raw_field_number >= u64::from(MAX_FIELD_NUMBER) {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-301 (exit 0) · mutant RUN-302 (exit 101) · restored RUN-303 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-009 — wire type mask 0x07 (начат)
### RUN-304 — MUT-009 baseline
- Время: 2026-10-22T23:05:09.265Z · длительность 7.0s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-304.log` (sha256 5c76f59bd23f2b8c)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.82s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_decodes_varint_values ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### RUN-305 — MUT-009 mutant
- Время: 2026-10-22T23:05:16.333Z · длительность 6.1s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-305.log` (sha256 47cca520306c8305)

```text
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... FAILED
test proto_wire_as_str_and_as_nested ... FAILED
test proto_wire_length_delimited_is_zero_copy ... FAILED
test proto_wire_parses_all_four_wire_types ... FAILED
test proto_wire_rejects_bad_tags_with_offsets ... FAILED
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... FAILED
thread 'proto_wire_every_prefix_is_ok_only_at_field_boundaries' (27700) panicked at tests\proto_wire_test.rs:173:53:
thread 'proto_wire_as_str_and_as_nested' (26996) panicked at tests\proto_wire_test.rs:260:30:
thread 'proto_wire_length_delimited_is_zero_copy' (23052) panicked at tests\proto_wire_test.rs:208:30:
thread 'proto_wire_parses_all_four_wire_types' (20664) panicked at tests\proto_wire_test.rs:39:30:
thread 'proto_wire_rejects_bad_tags_with_offsets' (21588) panicked at tests\proto_wire_test.rs:123:9:
thread 'proto_wire_rejects_string_and_nested_access_to_non_delimited_fields' (10436) panicked at tests\proto_wire_test.rs:290:25:
test result: FAILED. 10 passed; 6 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
called `Result::unwrap()` on an `Err` value: UnexpectedEof { offset: 22 }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- proto_wire_length_delimited_is_zero_copy stdout ----
thread 'proto_wire_length_delimited_is_zero_copy' (23052) panicked at tests\proto_wire_test.rs:208:30:
called `Result::unwrap()` on an `Err` value: UnexpectedEof { offset: 22 }
---- proto_wire_parses_all_four_wire_types stdout ----
thread 'proto_wire_parses_all_four_wire_types' (20664) panicked at tests\proto_wire_test.rs:39:30:
sample must parse: UnexpectedEof { offset: 22 }
---- proto_wire_rejects_bad_tags_with_offsets stdout ----
thread 'proto_wire_rejects_bad_tags_with_offsets' (21588) panicked at tests\proto_wire_test.rs:123:9:
assertion `left == right` failed
  left: Err(UnexpectedEof { offset: 1 })
 right: Err(InvalidWireType { offset: 0, wire_type: 4 })
---- proto_wire_rejects_string_and_nested_access_to_non_delimited_fields stdout ----
thread 'proto_wire_rejects_string_and_nested_access_to_non_delimited_fields' (10436) panicked at tests\proto_wire_test.rs:290:25:
called `Result::unwrap()` on an `Err` value: UnexpectedEof { offset: 12 }
failures:
    proto_wire_as_str_and_as_nested
    proto_wire_every_prefix_is_ok_only_at_field_boundaries
    proto_wire_length_delimited_is_zero_copy
    proto_wire_parses_all_four_wire_types
    proto_wire_rejects_bad_tags_with_offsets
    proto_wire_rejects_string_and_nested_access_to_non_delimited_fields
test result: FAILED. 10 passed; 6 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-306 — MUT-009 restored
- Время: 2026-10-22T23:05:22.571Z · длительность 5.6s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-306.log` (sha256 928b1bdb30f9e2ec)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.48s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### MUT-009 — итог: wire type mask 0x07
- HEAD: `99cb847`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `let wire_type_raw = (tag & 0x07) as u8;` → `let wire_type_raw = (tag & 0x03) as u8;`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-304 (exit 0) · mutant RUN-305 (exit 101) · restored RUN-306 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 6 из 16 failed)**

### MUT-010 — tag field number shift 3 (начат)
### RUN-307 — MUT-010 baseline
- Время: 2026-10-22T23:05:28.448Z · длительность 5.8s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-307.log` (sha256 3c7c8d4f7dba09dd)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.63s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### RUN-308 — MUT-010 mutant
- Время: 2026-10-22T23:05:34.309Z · длительность 5.4s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-308.log` (sha256 b224f188d2f444e8)

```text
test proto_wire_decodes_varint_values ... FAILED
test proto_wire_handles_empty_zero_length_and_repeated_fields ... FAILED
test proto_wire_inspect_delimited_classifies_honestly ... FAILED
test proto_wire_parses_all_four_wire_types ... FAILED
test proto_wire_rejects_bad_tags_with_offsets ... FAILED
test proto_wire_parses_every_real_payload_and_matches_step_columns ... FAILED
test proto_wire_real_nested_navigation_on_tool_result_step ... FAILED
test proto_wire_real_top_level_shape_of_known_steps ... FAILED
thread 'proto_wire_decodes_varint_values' (26356) panicked at tests\proto_wire_test.rs:92:9:
thread 'proto_wire_handles_empty_zero_length_and_repeated_fields' (12760) panicked at tests\proto_wire_test.rs:197:5:
thread 'proto_wire_inspect_delimited_classifies_honestly' (28212) panicked at tests\proto_wire_test.rs:324:5:
thread 'proto_wire_parses_all_four_wire_types' (25108) panicked at tests\proto_wire_test.rs:41:5:
thread 'proto_wire_rejects_bad_tags_with_offsets' (28644) panicked at tests\proto_wire_test.rs:132:30:
thread 'proto_wire_parses_every_real_payload_and_matches_step_columns' (748) panicked at tests\proto_wire_test.rs:398:13:
thread 'proto_wire_real_nested_navigation_on_tool_result_step' (18108) panicked at tests\proto_wire_test.rs:485:29:
thread 'proto_wire_real_top_level_shape_of_known_steps' (23300) panicked at tests\proto_wire_test.rs:463:9:
test result: FAILED. 8 passed; 8 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
max field number must be accepted: FieldNumberTooLarge { offset: 0 }
---- proto_wire_parses_every_real_payload_and_matches_step_columns stdout ----
thread 'proto_wire_parses_every_real_payload_and_matches_step_columns' (748) panicked at tests\proto_wire_test.rs:398:13:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5.db idx 0: field 1 must equal step_type
  left: None
 right: Some(Varint(101))
---- proto_wire_real_nested_navigation_on_tool_result_step stdout ----
thread 'proto_wire_real_nested_navigation_on_tool_result_step' (18108) panicked at tests\proto_wire_test.rs:485:29:
called `Option::unwrap()` on a `None` value
---- proto_wire_real_top_level_shape_of_known_steps stdout ----
thread 'proto_wire_real_top_level_shape_of_known_steps' (23300) panicked at tests\proto_wire_test.rs:463:9:
assertion `left == right` failed: idx 0
  left: [(2, 'V', 14), (8, 'V', 3), (10, 'L', 152), (38, 'L', 4431)]
 right: [(1, 'V', 14), (4, 'V', 3), (5, 'L', 152), (19, 'L', 4431)]
failures:
    proto_wire_decodes_varint_values
    proto_wire_handles_empty_zero_length_and_repeated_fields
    proto_wire_inspect_delimited_classifies_honestly
    proto_wire_parses_all_four_wire_types
    proto_wire_parses_every_real_payload_and_matches_step_columns
    proto_wire_real_nested_navigation_on_tool_result_step
    proto_wire_real_top_level_shape_of_known_steps
    proto_wire_rejects_bad_tags_with_offsets
test result: FAILED. 8 passed; 8 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-309 — MUT-010 restored
- Время: 2026-10-22T23:05:39.873Z · длительность 5.5s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-309.log` (sha256 b6ea52846194e314)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.41s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### MUT-010 — итог: tag field number shift 3
- HEAD: `99cb847`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `let raw_field_number = tag >> 3;` → `let raw_field_number = tag >> 2;`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-307 (exit 0) · mutant RUN-308 (exit 101) · restored RUN-309 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 8 из 16 failed)**

### MUT-011 — fixed64 size 8 (начат)
### RUN-310 — MUT-011 baseline
- Время: 2026-10-22T23:05:45.746Z · длительность 5.4s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-310.log` (sha256 7c4524beff3b9e61)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.25s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
```

### RUN-311 — MUT-011 mutant
- Время: 2026-10-22T23:05:51.205Z · длительность 5.4s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-311.log` (sha256 1203fa9000797ce5)

```text
test proto_wire_as_str_and_as_nested ... FAILED
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... FAILED
test proto_wire_length_delimited_is_zero_copy ... FAILED
test proto_wire_parses_all_four_wire_types ... FAILED
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... FAILED
thread 'proto_wire_as_str_and_as_nested' (28516) panicked at tests\proto_wire_test.rs:260:30:
thread 'proto_wire_every_prefix_is_ok_only_at_field_boundaries' (10732) panicked at tests\proto_wire_test.rs:173:53:
thread 'proto_wire_length_delimited_is_zero_copy' (27020) panicked at tests\proto_wire_test.rs:208:30:
thread 'proto_wire_parses_all_four_wire_types' (19368) panicked at tests\proto_wire_test.rs:39:30:
thread 'proto_wire_rejects_string_and_nested_access_to_non_delimited_fields' (10436) panicked at tests\proto_wire_test.rs:290:25:
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
failures:
---- proto_wire_as_str_and_as_nested stdout ----
thread 'proto_wire_as_str_and_as_nested' (28516) panicked at tests\proto_wire_test.rs:260:30:
called `Result::unwrap()` on an `Err` value: ZeroFieldNumber { offset: 17 }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- proto_wire_every_prefix_is_ok_only_at_field_boundaries stdout ----
thread 'proto_wire_every_prefix_is_ok_only_at_field_boundaries' (10732) panicked at tests\proto_wire_test.rs:173:53:
prefix 21 must parse: invalid field number 0 at offset 17
---- proto_wire_length_delimited_is_zero_copy stdout ----
thread 'proto_wire_length_delimited_is_zero_copy' (27020) panicked at tests\proto_wire_test.rs:208:30:
called `Result::unwrap()` on an `Err` value: ZeroFieldNumber { offset: 17 }
---- proto_wire_parses_all_four_wire_types stdout ----
thread 'proto_wire_parses_all_four_wire_types' (19368) panicked at tests\proto_wire_test.rs:39:30:
sample must parse: ZeroFieldNumber { offset: 17 }
---- proto_wire_rejects_string_and_nested_access_to_non_delimited_fields stdout ----
thread 'proto_wire_rejects_string_and_nested_access_to_non_delimited_fields' (10436) panicked at tests\proto_wire_test.rs:290:25:
called `Result::unwrap()` on an `Err` value: ZeroFieldNumber { offset: 7 }
failures:
    proto_wire_as_str_and_as_nested
    proto_wire_every_prefix_is_ok_only_at_field_boundaries
    proto_wire_length_delimited_is_zero_copy
    proto_wire_parses_all_four_wire_types
    proto_wire_rejects_string_and_nested_access_to_non_delimited_fields
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-312 — MUT-011 restored
- Время: 2026-10-22T23:05:56.747Z · длительность 5.6s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-312.log` (sha256 922c11df7330842e)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.51s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
```

### MUT-011 — итог: fixed64 size 8
- HEAD: `99cb847`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `offset += 8;` → `offset += 4;`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-310 (exit 0) · mutant RUN-311 (exit 101) · restored RUN-312 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 16 failed)**

### MUT-012 — fixed64 little-endian order (начат)
### RUN-313 — MUT-012 baseline
- Время: 2026-10-22T23:06:22.197Z · длительность 5.7s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-313.log` (sha256 b516795cd96fb328)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.55s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
```

### RUN-314 — MUT-012 mutant
- Время: 2026-10-22T23:06:27.956Z · длительность 5.8s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-314.log` (sha256 61bf47f6042d0ef1)

```text
test proto_wire_parses_all_four_wire_types ... FAILED
thread 'proto_wire_parses_all_four_wire_types' (29080) panicked at tests\proto_wire_test.rs:50:5:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... FAILED
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
failures:
---- proto_wire_parses_all_four_wire_types stdout ----
thread 'proto_wire_parses_all_four_wire_types' (29080) panicked at tests\proto_wire_test.rs:50:5:
assertion `left == right` failed
  left: WireField { number: 3, wire_type: Fixed64, value: Fixed64(72623859790382856) }
 right: WireField { number: 3, wire_type: Fixed64, value: Fixed64(578437695752307201) }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    proto_wire_parses_all_four_wire_types
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-315 — MUT-012 restored
- Время: 2026-10-22T23:06:33.843Z · длительность 6.2s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-315.log` (sha256 0429c67ff9613b5f)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.06s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_decodes_varint_values ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### MUT-012 — итог: fixed64 little-endian order
- HEAD: `99cb847`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `WireValue::Fixed64(u64::from_le_bytes(arr))` → `WireValue::Fixed64(u64::from_be_bytes(arr))`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-313 (exit 0) · mutant RUN-314 (exit 101) · restored RUN-315 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-013 — fixed32 size 4 (начат)
### RUN-316 — MUT-013 baseline
- Время: 2026-10-22T23:06:40.416Z · длительность 6.2s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-316.log` (sha256 25a6ab72ffca47a0)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.02s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_error_display_exact ... ok
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### RUN-317 — MUT-013 mutant
- Время: 2026-10-22T23:06:46.677Z · длительность 6.0s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-317.log` (sha256 79f4f1ab1c05f990)

```text
test proto_wire_as_str_and_as_nested ... FAILED
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... FAILED
test proto_wire_length_delimited_is_zero_copy ... FAILED
test proto_wire_parses_all_four_wire_types ... FAILED
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... FAILED
thread 'proto_wire_as_str_and_as_nested' (6756) panicked at tests\proto_wire_test.rs:260:30:
thread 'proto_wire_every_prefix_is_ok_only_at_field_boundaries' (22060) panicked at tests\proto_wire_test.rs:173:53:
thread 'proto_wire_length_delimited_is_zero_copy' (1616) panicked at tests\proto_wire_test.rs:208:30:
thread 'proto_wire_parses_all_four_wire_types' (25584) panicked at tests\proto_wire_test.rs:39:30:
thread 'proto_wire_rejects_string_and_nested_access_to_non_delimited_fields' (7612) panicked at tests\proto_wire_test.rs:290:25:
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
failures:
---- proto_wire_as_str_and_as_nested stdout ----
thread 'proto_wire_as_str_and_as_nested' (6756) panicked at tests\proto_wire_test.rs:260:30:
called `Result::unwrap()` on an `Err` value: InvalidWireType { offset: 24, wire_type: 4 }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- proto_wire_every_prefix_is_ok_only_at_field_boundaries stdout ----
thread 'proto_wire_every_prefix_is_ok_only_at_field_boundaries' (22060) panicked at tests\proto_wire_test.rs:173:53:
prefix 26 must parse: unsupported wire type 4 at offset 24
---- proto_wire_length_delimited_is_zero_copy stdout ----
thread 'proto_wire_length_delimited_is_zero_copy' (1616) panicked at tests\proto_wire_test.rs:208:30:
called `Result::unwrap()` on an `Err` value: InvalidWireType { offset: 24, wire_type: 4 }
---- proto_wire_parses_all_four_wire_types stdout ----
thread 'proto_wire_parses_all_four_wire_types' (25584) panicked at tests\proto_wire_test.rs:39:30:
sample must parse: InvalidWireType { offset: 24, wire_type: 4 }
---- proto_wire_rejects_string_and_nested_access_to_non_delimited_fields stdout ----
thread 'proto_wire_rejects_string_and_nested_access_to_non_delimited_fields' (7612) panicked at tests\proto_wire_test.rs:290:25:
called `Result::unwrap()` on an `Err` value: ZeroFieldNumber { offset: 14 }
failures:
    proto_wire_as_str_and_as_nested
    proto_wire_every_prefix_is_ok_only_at_field_boundaries
    proto_wire_length_delimited_is_zero_copy
    proto_wire_parses_all_four_wire_types
    proto_wire_rejects_string_and_nested_access_to_non_delimited_fields
test result: FAILED. 11 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-318 — MUT-013 restored
- Время: 2026-10-22T23:06:52.780Z · длительность 6.2s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-318.log` (sha256 38792fb7b503b4de)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.04s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### MUT-013 — итог: fixed32 size 4
- HEAD: `99cb847`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `offset += 4;` → `offset += 2;`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-316 (exit 0) · mutant RUN-317 (exit 101) · restored RUN-318 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 16 failed)**

### MUT-014 — length exceeds buffer check (начат)
### RUN-319 — MUT-014 baseline
- Время: 2026-10-22T23:06:59.285Z · длительность 6.2s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-319.log` (sha256 8606870365b7d6ec)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.12s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### RUN-320 — MUT-014 mutant
- Время: 2026-10-22T23:07:05.645Z · длительность 6.4s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-320.log` (sha256 334c6df07a19d5df)

```text
test proto_wire_inspect_delimited_classifies_honestly ... FAILED
test proto_wire_as_str_and_as_nested ... FAILED
test proto_wire_handles_empty_zero_length_and_repeated_fields ... FAILED
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... FAILED
test proto_wire_parses_every_real_payload_and_matches_step_columns ... FAILED
test proto_wire_real_top_level_shape_of_known_steps ... FAILED
test proto_wire_real_nested_navigation_on_tool_result_step ... FAILED
thread 'proto_wire_inspect_delimited_classifies_honestly' (23916) panicked at tests\proto_wire_test.rs:305:40:
thread 'proto_wire_as_str_and_as_nested' (23504) panicked at tests\proto_wire_test.rs:264:25:
thread 'proto_wire_handles_empty_zero_length_and_repeated_fields' (26064) panicked at tests\proto_wire_test.rs:189:36:
thread 'proto_wire_every_prefix_is_ok_only_at_field_boundaries' (27432) panicked at tests\proto_wire_test.rs:173:53:
thread 'proto_wire_parses_every_real_payload_and_matches_step_columns' (28700) panicked at tests\proto_wire_test.rs:396:37:
thread 'proto_wire_real_top_level_shape_of_known_steps' (13140) panicked at tests\proto_wire_test.rs:461:47:
thread 'proto_wire_real_nested_navigation_on_tool_result_step' (1928) panicked at tests\proto_wire_test.rs:482:43:
test result: FAILED. 9 passed; 7 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
---- proto_wire_handles_empty_zero_length_and_repeated_fields stdout ----
thread 'proto_wire_handles_empty_zero_length_and_repeated_fields' (26064) panicked at tests\proto_wire_test.rs:189:36:
zero-length LEN is valid: LengthExceedsBuffer { offset: 2, length: 0, available: 0 }
---- proto_wire_every_prefix_is_ok_only_at_field_boundaries stdout ----
thread 'proto_wire_every_prefix_is_ok_only_at_field_boundaries' (27432) panicked at tests\proto_wire_test.rs:173:53:
prefix 12 must parse: length-delimited payload of 7 bytes exceeds remaining 7 bytes at offset 5
---- proto_wire_parses_every_real_payload_and_matches_step_columns stdout ----
thread 'proto_wire_parses_every_real_payload_and_matches_step_columns' (28700) panicked at tests\proto_wire_test.rs:396:37:
1641be95-b9a3-48c2-8b8f-2b57efce3ab5.db idx 0: length-delimited payload of 1508 bytes exceeds remaining 1508 bytes at offset 194
---- proto_wire_real_top_level_shape_of_known_steps stdout ----
thread 'proto_wire_real_top_level_shape_of_known_steps' (13140) panicked at tests\proto_wire_test.rs:461:47:
called `Result::unwrap()` on an `Err` value: LengthExceedsBuffer { offset: 163, length: 4431, available: 4431 }
---- proto_wire_real_nested_navigation_on_tool_result_step stdout ----
thread 'proto_wire_real_nested_navigation_on_tool_result_step' (1928) panicked at tests\proto_wire_test.rs:482:43:
called `Result::unwrap()` on an `Err` value: LengthExceedsBuffer { offset: 794, length: 1465, available: 1465 }
failures:
    proto_wire_as_str_and_as_nested
    proto_wire_every_prefix_is_ok_only_at_field_boundaries
    proto_wire_handles_empty_zero_length_and_repeated_fields
    proto_wire_inspect_delimited_classifies_honestly
    proto_wire_parses_every_real_payload_and_matches_step_columns
    proto_wire_real_nested_navigation_on_tool_result_step
    proto_wire_real_top_level_shape_of_known_steps
test result: FAILED. 9 passed; 7 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-321 — MUT-014 restored
- Время: 2026-10-22T23:07:12.146Z · длительность 6.2s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-321.log` (sha256 6af3340cd71561cb)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.11s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### MUT-014 — итог: length exceeds buffer check
- HEAD: `99cb847`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `if len_u64 > available as u64 {` → `if len_u64 >= available as u64 {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-319 (exit 0) · mutant RUN-320 (exit 101) · restored RUN-321 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 7 из 16 failed)**

### MUT-015 — reject wire type 3 (начат)
### RUN-322 — MUT-015 baseline
- Время: 2026-10-22T23:07:18.705Z · длительность 6.2s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-322.log` (sha256 7adf2e28c106ab69)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.07s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_decodes_varint_values ... ok
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### RUN-323 — MUT-015 mutant
- Время: 2026-10-22T23:07:25.020Z · длительность 6.2s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-323.log` (sha256 0659b6d4ad2b2b24)

```text
test proto_wire_rejects_bad_tags_with_offsets ... FAILED
thread 'proto_wire_rejects_bad_tags_with_offsets' (27900) panicked at tests\proto_wire_test.rs:123:9:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
test proto_wire_decodes_varint_values ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_bad_tags_with_offsets ... FAILED
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
failures:
---- proto_wire_rejects_bad_tags_with_offsets stdout ----
thread 'proto_wire_rejects_bad_tags_with_offsets' (27900) panicked at tests\proto_wire_test.rs:123:9:
assertion `left == right` failed
  left: Err(UnexpectedEof { offset: 1 })
 right: Err(InvalidWireType { offset: 0, wire_type: 3 })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    proto_wire_rejects_bad_tags_with_offsets
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-324 — MUT-015 restored
- Время: 2026-10-22T23:07:31.336Z · длительность 6.2s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-324.log` (sha256 33a1be3b898a5a2d)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.05s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### MUT-015 — итог: reject wire type 3
- HEAD: `99cb847`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `2 => WireType::LengthDelimited,` → `2 | 3 => WireType::LengthDelimited,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-322 (exit 0) · mutant RUN-323 (exit 101) · restored RUN-324 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-016 — field first vs last (начат)
### RUN-325 — MUT-016 baseline
- Время: 2026-10-22T23:07:37.899Z · длительность 6.2s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-325.log` (sha256 2b2bb0323b4b6771)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.06s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### RUN-326 — MUT-016 mutant
- Время: 2026-10-22T23:07:44.204Z · длительность 7.0s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-326.log` (sha256 537eab258af752e8)

```text
test proto_wire_handles_empty_zero_length_and_repeated_fields ... FAILED
thread 'proto_wire_handles_empty_zero_length_and_repeated_fields' (21856) panicked at tests\proto_wire_test.rs:198:5:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
test proto_wire_error_display_exact ... ok
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... FAILED
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
failures:
---- proto_wire_handles_empty_zero_length_and_repeated_fields stdout ----
thread 'proto_wire_handles_empty_zero_length_and_repeated_fields' (21856) panicked at tests\proto_wire_test.rs:198:5:
assertion `left == right` failed
  left: Some(WireField { number: 1, wire_type: Varint, value: Varint(2) })
 right: Some(WireField { number: 1, wire_type: Varint, value: Varint(1) })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    proto_wire_handles_empty_zero_length_and_repeated_fields
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-327 — MUT-016 restored
- Время: 2026-10-22T23:07:51.276Z · длительность 7.0s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-327.log` (sha256 8cf64430c76898cb)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.83s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_error_display_exact ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### MUT-016 — итог: field first vs last
- HEAD: `99cb847`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `self.fields.iter().find(|f| f.number == number)` → `self.fields.iter().rfind(|f| f.number == number)`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-325 (exit 0) · mutant RUN-326 (exit 101) · restored RUN-327 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-017 — LengthExceedsBuffer offset (начат)
### RUN-328 — MUT-017 baseline
- Время: 2026-10-22T23:08:14.080Z · длительность 6.4s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-328.log` (sha256 05abe57016ff2395)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.30s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### RUN-329 — MUT-017 mutant
- Время: 2026-10-22T23:08:20.622Z · длительность 6.5s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-329.log` (sha256 17a70bd0323e18e9)

```text
test proto_wire_reports_truncation_with_exact_errors ... FAILED
thread 'proto_wire_reports_truncation_with_exact_errors' (19320) panicked at tests\proto_wire_test.rs:152:5:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... FAILED
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
failures:
---- proto_wire_reports_truncation_with_exact_errors stdout ----
thread 'proto_wire_reports_truncation_with_exact_errors' (19320) panicked at tests\proto_wire_test.rs:152:5:
assertion `left == right` failed
  left: Err(LengthExceedsBuffer { offset: 0, length: 5, available: 2 })
 right: Err(LengthExceedsBuffer { offset: 2, length: 5, available: 2 })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    proto_wire_reports_truncation_with_exact_errors
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-330 — MUT-017 restored
- Время: 2026-10-22T23:08:27.221Z · длительность 6.3s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-330.log` (sha256 1123269b284dc4a0)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.15s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_error_display_exact ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-017 — итог: LengthExceedsBuffer offset
- HEAD: `99cb847`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `return Err(WireError::LengthExceedsBuffer {
                            offset,` → `return Err(WireError::LengthExceedsBuffer {
                            offset: tag_offset,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-328 (exit 0) · mutant RUN-329 (exit 101) · restored RUN-330 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-018 — UnexpectedEof varint offset (начат)
### RUN-331 — MUT-018 baseline
- Время: 2026-10-22T23:08:33.884Z · длительность 6.1s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-331.log` (sha256 d7a52f0475f8862b)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.94s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### RUN-332 — MUT-018 mutant
- Время: 2026-10-22T23:08:40.045Z · длительность 6.6s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-332.log` (sha256 a51a6f3bc77c6bd3)

```text
test proto_wire_reports_truncation_with_exact_errors ... FAILED
thread 'proto_wire_reports_truncation_with_exact_errors' (26184) panicked at tests\proto_wire_test.rs:142:5:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
test proto_wire_error_display_exact ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... FAILED
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
failures:
---- proto_wire_reports_truncation_with_exact_errors stdout ----
thread 'proto_wire_reports_truncation_with_exact_errors' (26184) panicked at tests\proto_wire_test.rs:142:5:
assertion `left == right` failed
  left: Err(UnexpectedEof { offset: 1 })
 right: Err(UnexpectedEof { offset: 0 })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    proto_wire_reports_truncation_with_exact_errors
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-333 — MUT-018 restored
- Время: 2026-10-22T23:08:46.747Z · длительность 6.5s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-333.log` (sha256 889ce2d53132c813)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.36s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### MUT-018 — итог: UnexpectedEof varint offset
- HEAD: `99cb847`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `return Err(WireError::UnexpectedEof {
                offset: start_offset,` → `return Err(WireError::UnexpectedEof {
                offset: pos,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-331 (exit 0) · mutant RUN-332 (exit 101) · restored RUN-333 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-019 — fields_with_number filter (начат)
### RUN-334 — MUT-019 baseline
- Время: 2026-10-22T23:08:53.570Z · длительность 6.1s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-334.log` (sha256 c76198bc24a8431d)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.96s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### RUN-335 — MUT-019 mutant
- Время: 2026-10-22T23:08:59.796Z · длительность 6.7s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-335.log` (sha256 250fa3ef16bf7719)

```text
test proto_wire_handles_empty_zero_length_and_repeated_fields ... FAILED
test proto_wire_real_nested_navigation_on_tool_result_step ... FAILED
thread 'proto_wire_handles_empty_zero_length_and_repeated_fields' (15800) panicked at tests\proto_wire_test.rs:197:5:
thread 'proto_wire_real_nested_navigation_on_tool_result_step' (25256) panicked at tests\proto_wire_test.rs:510:5:
test result: FAILED. 14 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... FAILED
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
failures:
---- proto_wire_handles_empty_zero_length_and_repeated_fields stdout ----
thread 'proto_wire_handles_empty_zero_length_and_repeated_fields' (15800) panicked at tests\proto_wire_test.rs:197:5:
assertion `left == right` failed
  left: [WireField { number: 2, wire_type: LengthDelimited, value: LengthDelimited([97]) }]
 right: [WireField { number: 1, wire_type: Varint, value: Varint(1) }, WireField { number: 1, wire_type: Varint, value: Varint(2) }]
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- proto_wire_real_nested_navigation_on_tool_result_step stdout ----
thread 'proto_wire_real_nested_navigation_on_tool_result_step' (25256) panicked at tests\proto_wire_test.rs:510:5:
assertion `left == right` failed
  left: [1231]
 right: [22, 30, 51, 33, 85]
failures:
    proto_wire_handles_empty_zero_length_and_repeated_fields
    proto_wire_real_nested_navigation_on_tool_result_step
test result: FAILED. 14 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-336 — MUT-019 restored
- Время: 2026-10-22T23:09:06.598Z · длительность 6.6s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-336.log` (sha256 4e7d0de207525002)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.46s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### MUT-019 — итог: fields_with_number filter
- HEAD: `99cb847`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `self.fields.iter().filter(move |f| f.number == number)` → `self.fields.iter().filter(move |f| f.number != number)`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-334 (exit 0) · mutant RUN-335 (exit 101) · restored RUN-336 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 16 failed)**

### MUT-020 — inspect_delimited Ambiguous branch (начат)
### RUN-337 — MUT-020 baseline
- Время: 2026-10-22T23:09:13.551Z · длительность 6.7s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-337.log` (sha256 c4bf923b17566771)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.56s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### RUN-338 — MUT-020 mutant
- Время: 2026-10-22T23:09:20.398Z · длительность 6.8s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-338.log` (sha256 03d454ff24d758df)

```text
test proto_wire_inspect_delimited_classifies_honestly ... FAILED
thread 'proto_wire_inspect_delimited_classifies_honestly' (1664) panicked at tests\proto_wire_test.rs:324:5:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
test proto_wire_decodes_varint_values ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_inspect_delimited_classifies_honestly ... FAILED
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
failures:
---- proto_wire_inspect_delimited_classifies_honestly stdout ----
thread 'proto_wire_inspect_delimited_classifies_honestly' (1664) panicked at tests\proto_wire_test.rs:324:5:
assertion `left == right` failed
  left: CleanText(" A")
 right: Ambiguous { text: " A", nested: WireMessage { fields: [WireField { number: 4, wire_type: Varint, value: Varint(65) }] } }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    proto_wire_inspect_delimited_classifies_honestly
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-339 — MUT-020 restored
- Время: 2026-10-22T23:09:27.259Z · длительность 6.3s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-339.log` (sha256 613c9cb6b68901e6)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.18s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### MUT-020 — итог: inspect_delimited Ambiguous branch
- HEAD: `99cb847`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `(Some(text), Some(nested)) => Ok(DelimitedView::Ambiguous { text, nested }),` → `(Some(text), Some(_nested)) => Ok(DelimitedView::CleanText(text)),`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-337 (exit 0) · mutant RUN-338 (exit 101) · restored RUN-339 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-021 — NotLengthDelimited wire_type (начат)
### RUN-340 — MUT-021 baseline
- Время: 2026-10-22T23:09:33.931Z · длительность 6.3s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-340.log` (sha256 91fbc514e3de191f)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.14s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### RUN-341 — MUT-021 mutant
- Время: 2026-10-22T23:09:40.319Z · длительность 6.5s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-341.log` (sha256 d4decf09a5ae32ad)

```text
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... FAILED
thread 'proto_wire_rejects_string_and_nested_access_to_non_delimited_fields' (8524) panicked at tests\proto_wire_test.rs:296:9:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... FAILED
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
failures:
---- proto_wire_rejects_string_and_nested_access_to_non_delimited_fields stdout ----
thread 'proto_wire_rejects_string_and_nested_access_to_non_delimited_fields' (8524) panicked at tests\proto_wire_test.rs:296:9:
assertion `left == right` failed
  left: Err(NotLengthDelimited { wire_type: 2 })
 right: Err(NotLengthDelimited { wire_type: 0 })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    proto_wire_rejects_string_and_nested_access_to_non_delimited_fields
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-342 — MUT-021 restored
- Время: 2026-10-22T23:09:46.986Z · длительность 6.8s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-342.log` (sha256 cc51bd28bcd02466)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.65s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### MUT-021 — итог: NotLengthDelimited wire_type
- HEAD: `99cb847`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `return Err(WireError::NotLengthDelimited {
                    wire_type: self.wire_type as u8,` → `return Err(WireError::NotLengthDelimited {
                    wire_type: 2,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-340 (exit 0) · mutant RUN-341 (exit 101) · restored RUN-342 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-022 — InvalidUtf8 valid_up_to (начат)
### RUN-343 — MUT-022 baseline
- Время: 2026-10-22T23:09:54.174Z · длительность 6.7s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-343.log` (sha256 767b356e18740d3f)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.59s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
```

### RUN-344 — MUT-022 mutant
- Время: 2026-10-22T23:10:00.997Z · длительность 6.8s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-344.log` (sha256 4c14a8035ede2daa)

```text
test proto_wire_as_str_and_as_nested ... FAILED
thread 'proto_wire_as_str_and_as_nested' (13920) panicked at tests\proto_wire_test.rs:265:5:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_as_str_and_as_nested ... FAILED
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
failures:
---- proto_wire_as_str_and_as_nested stdout ----
thread 'proto_wire_as_str_and_as_nested' (13920) panicked at tests\proto_wire_test.rs:265:5:
assertion `left == right` failed
  left: Err(InvalidUtf8 { valid_up_to: 3 })
 right: Err(InvalidUtf8 { valid_up_to: 2 })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    proto_wire_as_str_and_as_nested
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-345 — MUT-022 restored
- Время: 2026-10-22T23:10:07.957Z · длительность 7.1s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-345.log` (sha256 c5f46d77b3a2c05c)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.95s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### MUT-022 — итог: InvalidUtf8 valid_up_to
- HEAD: `99cb847`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `valid_up_to: e.valid_up_to(),` → `valid_up_to: e.valid_up_to() + 1,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-343 (exit 0) · mutant RUN-344 (exit 101) · restored RUN-345 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### RUN-346 — capture UNIT_RESULTS.md
- Время: 2026-10-22T23:10:35.305Z · длительность 3.5s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-346.log` (sha256 a085540892041ba4)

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
 ✓ tests/smoke.test.ts (8 tests) 10ms
 ✓ src/App.test.tsx (10 tests) 328ms
 Test Files  5 passed (5)
      Tests  26 passed (26)
   Start at  01:10:36
   Duration  2.27s (transform 226ms, setup 0ms, collect 630ms, tests 348ms, environment 1.29s, prepare 797ms)
```

### RUN-347 — step-1.2-verify
- Время: 2026-10-22T23:11:01.232Z · длительность 0.5s
- HEAD: `99cb847` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 24ed7e2 --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-347.log` (sha256 0d4dbd3a610ea846)

```text
Задача 24ed7e2..99cb847 · последний коммит с кодом 99cb847 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-346 на 99cb847: 26 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-346 на 99cb847: 26 passed, 0 failed
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 73
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
~ изменённых файлов кода для мутаций нет
TASK DONE
```

### RUN-348 — step-1.2-strengthened-cargo-test
- Время: 2026-10-22T23:20:58.717Z · длительность 8.5s
- HEAD: `00a00f1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-348.log` (sha256 523ca30a78cce62d)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test ipc_error_preserves_domain_error_display ... ok
test ipc_system_status_golden_roundtrip ... ok
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-023 — FieldNumberTooLarge offset (начат)
### RUN-349 — MUT-023 baseline
- Время: 2026-10-22T23:21:15.398Z · длительность 5.7s
- HEAD: `00a00f1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-349.log` (sha256 d318d5cf335adb7f)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.56s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### RUN-350 — MUT-023 mutant
- Время: 2026-10-22T23:21:21.188Z · длительность 5.6s
- HEAD: `00a00f1` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-350.log` (sha256 ce5e322bcd00749d)

```text
test proto_wire_rejects_bad_tags_with_offsets ... FAILED
thread 'proto_wire_rejects_bad_tags_with_offsets' (19240) panicked at tests\proto_wire_test.rs:140:5:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test proto_wire_test`
--- tail ---
test proto_wire_decodes_varint_values ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_bad_tags_with_offsets ... FAILED
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
failures:
---- proto_wire_rejects_bad_tags_with_offsets stdout ----
thread 'proto_wire_rejects_bad_tags_with_offsets' (19240) panicked at tests\proto_wire_test.rs:140:5:
assertion `left == right` failed
  left: Err(FieldNumberTooLarge { offset: 0 })
 right: Err(FieldNumberTooLarge { offset: 2 })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    proto_wire_rejects_bad_tags_with_offsets
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test proto_wire_test`
```

### RUN-351 — MUT-023 restored
- Время: 2026-10-22T23:21:26.929Z · длительность 5.6s
- HEAD: `00a00f1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-351.log` (sha256 9e7c56560cf6830b)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.52s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-c18dd305f9f28281.exe)
running 16 tests
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_decodes_varint_values ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
```

### MUT-023 — итог: FieldNumberTooLarge offset
- HEAD: `00a00f1`
- blob: `74f9639f6a62539973776396732c1d5d29bedb43`
- Файл: `src-tauri/src/engine/proto_wire.rs` (sha256: d6830cd0f019647fa90d60b632ac2405c3104aa6e9f258b4026cf57ea548f3f8 · sha256 до/после: d6830cd0f019 / d6830cd0f019)
- Мутация: `return Err(WireError::FieldNumberTooLarge { offset: tag_offset });` → `return Err(WireError::FieldNumberTooLarge { offset: 0 });`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test proto_wire_test`
- Прогоны: baseline RUN-349 (exit 0) · mutant RUN-350 (exit 101) · restored RUN-351 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### RUN-352 — capture UNIT_RESULTS.md
- Время: 2026-10-22T23:22:26.379Z · длительность 2.8s
- HEAD: `00a00f1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-352.log` (sha256 454ea1da29433665)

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
 ✓ src/App.test.tsx (10 tests) 338ms
 Test Files  5 passed (5)
      Tests  26 passed (26)
   Start at  01:22:27
   Duration  1.85s (transform 167ms, setup 0ms, collect 534ms, tests 358ms, environment 944ms, prepare 737ms)
```

### RUN-353 — step-1.2-phase3-verify
- Время: 2026-10-22T23:22:34.930Z · длительность 0.4s
- HEAD: `00a00f1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 581a994 --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-353.log` (sha256 7b10dab40e662b09)

```text
Задача 581a994..00a00f1 · последний коммит с кодом 00a00f1 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-352 на 00a00f1: 26 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-352 на 00a00f1: 26 passed, 0 failed
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 79
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
~ изменённых файлов кода для мутаций нет
TASK DONE
```

