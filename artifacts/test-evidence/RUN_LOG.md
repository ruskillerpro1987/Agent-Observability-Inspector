# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-06T06:04:09.484Z, HEAD `fd7dacb`

### RUN-2663 — capture UNIT_RESULTS.md
- Время: 2026-11-06T06:04:16.162Z · длительность 61.3s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2663.log` (sha256 bd6d77d78388ec3b)

```text
 Test Files  63 passed (63)
      Tests  1505 passed (1505)
--- tail ---
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2336ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  1905ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1300ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2108ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  822ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  3705ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2041ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  716ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2102ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  2975ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  900ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  885ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3297ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3290ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3020ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3315ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  774ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  586ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  753ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  342ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  480ms
 Test Files  63 passed (63)
      Tests  1505 passed (1505)
   Start at  07:04:16
   Duration  60.33s (transform 3.20s, setup 0ms, collect 14.19s, tests 87.24s, environment 41.10s, prepare 9.83s)
```

### RUN-2664 — capture RUST_RESULTS.md
- Время: 2026-11-06T06:05:17.592Z · длительность 13.8s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2664.log` (sha256 3cf237a7fcbcfb32)

```text
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.35s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 22 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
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
test step_decoder_multi_call_steps_pair_results_by_call_id ... ok
test step_decoder_root_file_calls_have_exact_paths_and_ranges ... ok
test step_decoder_real_session_without_some_result_steps_reports_none ... ok
test step_decoder_matches_golden_for_every_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-2665 — cargo fmt check
- Время: 2026-11-06T06:05:38.336Z · длительность 0.3s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2665.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-2666 — cargo clippy check
- Время: 2026-11-06T06:05:44.406Z · длительность 2.3s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2666.log` (sha256 2ca5422440166c80)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 2.13s
```

### RUN-2667 — typecheck
- Время: 2026-11-06T06:05:51.727Z · длительность 3.2s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2667.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-2668 — build
- Время: 2026-11-06T06:06:01.370Z · длительность 4.7s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2668.log` (sha256 d52c423f0f9eb2af)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 74 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:   0.28 kB
dist/assets/index-Bpf-UpDt.css    5.14 kB │ gzip:   1.40 kB
dist/assets/index-aBxdUEt7.js   339.87 kB │ gzip: 106.18 kB
✓ built in 1.04s
```

### MUT-001 — step_decoder collision arguments equality check (начат)
### RUN-2669 — MUT-001 baseline
- Время: 2026-11-06T06:06:12.772Z · длительность 0.6s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_collision_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2669.log` (sha256 3e31ce425d15d058)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
warning: linker stdout: Создается библиотека F:\AI\Antigravity\src-tauri\target\debug\deps\antigravity_inspector_lib.dll.lib и объект F:\AI\Antigravity\src-tauri\target\debug\deps\antigravity_inspector_lib.dll.exp
  |
  = note: `#[warn(linker_messages)]` on by default
warning: `antigravity-inspector` (lib) generated 1 warning
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.55s
     Running tests\step_decoder_collision_test.rs (src-tauri\target\debug\deps\step_decoder_collision_test-974fc253069ffbc0.exe)
running 16 tests
test cancelled_result_does_not_break_neighbouring_steps ... ok
test collision_does_not_hide_orphan_results ... ok
test collision_decode_steps_gives_each_result_its_own_tool_semantics ... ok
test collision_inside_one_model_step_is_allowed ... ok
test cancelled_result_without_any_output_text_decodes_with_empty_text ... ok
test cancelled_result_keeps_real_text_when_present ... ok
test collision_mixed_with_unique_ids_keeps_order_and_pairing ... ok
test collision_result_matching_no_call_reports_mismatch_with_the_right_field ... ok
test collision_results_in_reverse_order_still_pair_correctly ... ok
test collision_real_shape_of_session_55a0438d_decodes_and_pairs_by_tool ... ok
test collision_same_tool_different_arguments_pair_by_arguments ... ok
test collision_second_result_for_the_same_call_is_a_duplicate_result ... ok
test collision_three_calls_with_one_id ... ok
test collision_unpaired_call_keeps_none_and_does_not_steal_the_other_result ... ok
test indistinguishable_duplicate_calls_are_still_an_error ... ok
test missing_result_text_is_still_an_error_for_non_cancelled_statuses ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-2670 — MUT-001 mutant
- Время: 2026-11-06T06:06:13.537Z · длительность 6.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_collision_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2670.log` (sha256 a5bd45fe7a76c62a)

```text
test indistinguishable_duplicate_calls_are_still_an_error ... FAILED
thread 'indistinguishable_duplicate_calls_are_still_an_error' (5200) panicked at tests\step_decoder_collision_test.rs:336:5:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test step_decoder_collision_test`
--- tail ---
test collision_inside_one_model_step_is_allowed ... ok
test cancelled_result_does_not_break_neighbouring_steps ... ok
test collision_decode_steps_gives_each_result_its_own_tool_semantics ... ok
test cancelled_result_without_any_output_text_decodes_with_empty_text ... ok
test collision_real_shape_of_session_55a0438d_decodes_and_pairs_by_tool ... ok
test cancelled_result_keeps_real_text_when_present ... ok
test collision_result_matching_no_call_reports_mismatch_with_the_right_field ... ok
test collision_results_in_reverse_order_still_pair_correctly ... ok
test collision_second_result_for_the_same_call_is_a_duplicate_result ... ok
test collision_same_tool_different_arguments_pair_by_arguments ... ok
test collision_three_calls_with_one_id ... ok
test collision_unpaired_call_keeps_none_and_does_not_steal_the_other_result ... ok
test indistinguishable_duplicate_calls_are_still_an_error ... FAILED
test missing_result_text_is_still_an_error_for_non_cancelled_statuses ... ok
failures:
---- indistinguishable_duplicate_calls_are_still_an_error stdout ----
thread 'indistinguishable_duplicate_calls_are_still_an_error' (5200) panicked at tests\step_decoder_collision_test.rs:336:5:
assertion `left == right` failed
  left: Ok([DecodedToolCall { call_step_idx: 3, call_index_in_step: 0, result_step_idx: None, result_status: None, call: ToolCallInfo { call_id: "dup", tool_name: "run_command", arguments: {"CommandLine": String("ls")} } }, DecodedToolCall { call_step_idx: 7, call_index_in_step: 0, result_step_idx: None, result_status: None, call: ToolCallInfo { call_id: "dup", tool_name: "run_command", arguments: {"CommandLine": String("ls")} } }])
 right: Err(DuplicateCallId { call_id: "dup", first_step_idx: 3, second_step_idx: 7 })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    indistinguishable_duplicate_calls_are_still_an_error
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test step_decoder_collision_test`
```

### RUN-2671 — MUT-001 restored
- Время: 2026-11-06T06:06:20.533Z · длительность 7.0s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_collision_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2671.log` (sha256 eea89b7fde4d25b0)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
warning: linker stdout: Создается библиотека F:\AI\Antigravity\src-tauri\target\debug\deps\antigravity_inspector_lib.dll.lib и объект F:\AI\Antigravity\src-tauri\target\debug\deps\antigravity_inspector_lib.dll.exp
  |
  = note: `#[warn(linker_messages)]` on by default
warning: `antigravity-inspector` (lib) generated 1 warning
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.84s
     Running tests\step_decoder_collision_test.rs (src-tauri\target\debug\deps\step_decoder_collision_test-974fc253069ffbc0.exe)
running 16 tests
test cancelled_result_does_not_break_neighbouring_steps ... ok
test cancelled_result_without_any_output_text_decodes_with_empty_text ... ok
test cancelled_result_keeps_real_text_when_present ... ok
test collision_decode_steps_gives_each_result_its_own_tool_semantics ... ok
test collision_inside_one_model_step_is_allowed ... ok
test collision_mixed_with_unique_ids_keeps_order_and_pairing ... ok
test collision_does_not_hide_orphan_results ... ok
test collision_real_shape_of_session_55a0438d_decodes_and_pairs_by_tool ... ok
test collision_result_matching_no_call_reports_mismatch_with_the_right_field ... ok
test collision_results_in_reverse_order_still_pair_correctly ... ok
test collision_same_tool_different_arguments_pair_by_arguments ... ok
test collision_second_result_for_the_same_call_is_a_duplicate_result ... ok
test collision_three_calls_with_one_id ... ok
test collision_unpaired_call_keeps_none_and_does_not_steal_the_other_result ... ok
test indistinguishable_duplicate_calls_are_still_an_error ... ok
test missing_result_text_is_still_an_error_for_non_cancelled_statuses ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-001 — итог: step_decoder collision arguments equality check
- HEAD: `fd7dacb`
- blob: `d11572cc4c4c26f944c4e281a48b38573b0f27d2`
- Файл: `src-tauri/src/engine/step_decoder.rs` (sha256: 17fe918d63bac6184a10200e87fee5441c4004495b7eac8cac398990dbfd1720 · sha256 до/после: 17fe918d63ba / 17fe918d63ba)
- Мутация: `prev.call.arguments == parsed.arguments` → `false`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_collision_test`
- Прогоны: baseline RUN-2669 (exit 0) · mutant RUN-2670 (exit 101) · restored RUN-2671 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-002 — step_decoder any_name_match branch (начат)
### RUN-2672 — MUT-002 baseline
- Время: 2026-11-06T06:06:43.909Z · длительность 0.5s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_collision_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2672.log` (sha256 a6b819530b4fa66a)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
warning: linker stdout: Создается библиотека F:\AI\Antigravity\src-tauri\target\debug\deps\antigravity_inspector_lib.dll.lib и объект F:\AI\Antigravity\src-tauri\target\debug\deps\antigravity_inspector_lib.dll.exp
  |
  = note: `#[warn(linker_messages)]` on by default
warning: `antigravity-inspector` (lib) generated 1 warning
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.44s
     Running tests\step_decoder_collision_test.rs (src-tauri\target\debug\deps\step_decoder_collision_test-974fc253069ffbc0.exe)
running 16 tests
test collision_does_not_hide_orphan_results ... ok
test cancelled_result_does_not_break_neighbouring_steps ... ok
test collision_decode_steps_gives_each_result_its_own_tool_semantics ... ok
test collision_inside_one_model_step_is_allowed ... ok
test cancelled_result_without_any_output_text_decodes_with_empty_text ... ok
test cancelled_result_keeps_real_text_when_present ... ok
test collision_mixed_with_unique_ids_keeps_order_and_pairing ... ok
test collision_result_matching_no_call_reports_mismatch_with_the_right_field ... ok
test collision_results_in_reverse_order_still_pair_correctly ... ok
test collision_real_shape_of_session_55a0438d_decodes_and_pairs_by_tool ... ok
test collision_second_result_for_the_same_call_is_a_duplicate_result ... ok
test collision_same_tool_different_arguments_pair_by_arguments ... ok
test collision_three_calls_with_one_id ... ok
test collision_unpaired_call_keeps_none_and_does_not_steal_the_other_result ... ok
test indistinguishable_duplicate_calls_are_still_an_error ... ok
test missing_result_text_is_still_an_error_for_non_cancelled_statuses ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-2673 — MUT-002 mutant
- Время: 2026-11-06T06:06:44.566Z · длительность 6.8s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_collision_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2673.log` (sha256 c8b9b0bb6f8acd58)

```text
test collision_result_matching_no_call_reports_mismatch_with_the_right_field ... FAILED
thread 'collision_result_matching_no_call_reports_mismatch_with_the_right_field' (20716) panicked at tests\step_decoder_collision_test.rs:412:5:
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test step_decoder_collision_test`
--- tail ---
test cancelled_result_does_not_break_neighbouring_steps ... ok
test cancelled_result_keeps_real_text_when_present ... ok
test collision_decode_steps_gives_each_result_its_own_tool_semantics ... ok
test collision_does_not_hide_orphan_results ... ok
test collision_real_shape_of_session_55a0438d_decodes_and_pairs_by_tool ... ok
test cancelled_result_without_any_output_text_decodes_with_empty_text ... ok
test collision_results_in_reverse_order_still_pair_correctly ... ok
test collision_same_tool_different_arguments_pair_by_arguments ... ok
test collision_second_result_for_the_same_call_is_a_duplicate_result ... ok
test collision_three_calls_with_one_id ... ok
test collision_result_matching_no_call_reports_mismatch_with_the_right_field ... FAILED
test collision_unpaired_call_keeps_none_and_does_not_steal_the_other_result ... ok
test indistinguishable_duplicate_calls_are_still_an_error ... ok
test missing_result_text_is_still_an_error_for_non_cancelled_statuses ... ok
failures:
---- collision_result_matching_no_call_reports_mismatch_with_the_right_field stdout ----
thread 'collision_result_matching_no_call_reports_mismatch_with_the_right_field' (20716) panicked at tests\step_decoder_collision_test.rs:412:5:
assertion `left == right` failed
  left: Err(ResultCallMismatch { call_id: "dup", call_step_idx: 1, result_step_idx: 3, field: "tool_name" })
 right: Err(ResultCallMismatch { call_id: "dup", call_step_idx: 1, result_step_idx: 3, field: "arguments" })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    collision_result_matching_no_call_reports_mismatch_with_the_right_field
test result: FAILED. 15 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test step_decoder_collision_test`
```

### RUN-2674 — MUT-002 restored
- Время: 2026-11-06T06:06:51.495Z · длительность 6.8s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_collision_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2674.log` (sha256 757fadd4ec9d5b95)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
warning: linker stdout: Создается библиотека F:\AI\Antigravity\src-tauri\target\debug\deps\antigravity_inspector_lib.dll.lib и объект F:\AI\Antigravity\src-tauri\target\debug\deps\antigravity_inspector_lib.dll.exp
  |
  = note: `#[warn(linker_messages)]` on by default
warning: `antigravity-inspector` (lib) generated 1 warning
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.70s
     Running tests\step_decoder_collision_test.rs (src-tauri\target\debug\deps\step_decoder_collision_test-974fc253069ffbc0.exe)
running 16 tests
test collision_does_not_hide_orphan_results ... ok
test collision_inside_one_model_step_is_allowed ... ok
test collision_mixed_with_unique_ids_keeps_order_and_pairing ... ok
test cancelled_result_does_not_break_neighbouring_steps ... ok
test collision_decode_steps_gives_each_result_its_own_tool_semantics ... ok
test collision_real_shape_of_session_55a0438d_decodes_and_pairs_by_tool ... ok
test cancelled_result_without_any_output_text_decodes_with_empty_text ... ok
test cancelled_result_keeps_real_text_when_present ... ok
test collision_result_matching_no_call_reports_mismatch_with_the_right_field ... ok
test collision_results_in_reverse_order_still_pair_correctly ... ok
test collision_second_result_for_the_same_call_is_a_duplicate_result ... ok
test collision_same_tool_different_arguments_pair_by_arguments ... ok
test collision_three_calls_with_one_id ... ok
test collision_unpaired_call_keeps_none_and_does_not_steal_the_other_result ... ok
test indistinguishable_duplicate_calls_are_still_an_error ... ok
test missing_result_text_is_still_an_error_for_non_cancelled_statuses ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-002 — итог: step_decoder any_name_match branch
- HEAD: `fd7dacb`
- blob: `d11572cc4c4c26f944c4e281a48b38573b0f27d2`
- Файл: `src-tauri/src/engine/step_decoder.rs` (sha256: 17fe918d63bac6184a10200e87fee5441c4004495b7eac8cac398990dbfd1720 · sha256 до/после: 17fe918d63ba / 17fe918d63ba)
- Мутация: `if any_name_match {` → `if false {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_collision_test`
- Прогоны: baseline RUN-2672 (exit 0) · mutant RUN-2673 (exit 101) · restored RUN-2674 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 16 failed)**

### MUT-003 — step_decoder result pairing arguments match (начат)
### RUN-2675 — MUT-003 baseline
- Время: 2026-11-06T06:08:12.962Z · длительность 0.5s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_collision_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2675.log` (sha256 f85719b78439f4ff)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
warning: linker stdout: Создается библиотека F:\AI\Antigravity\src-tauri\target\debug\deps\antigravity_inspector_lib.dll.lib и объект F:\AI\Antigravity\src-tauri\target\debug\deps\antigravity_inspector_lib.dll.exp
  |
  = note: `#[warn(linker_messages)]` on by default
warning: `antigravity-inspector` (lib) generated 1 warning
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.44s
     Running tests\step_decoder_collision_test.rs (src-tauri\target\debug\deps\step_decoder_collision_test-974fc253069ffbc0.exe)
running 16 tests
test collision_does_not_hide_orphan_results ... ok
test cancelled_result_does_not_break_neighbouring_steps ... ok
test collision_inside_one_model_step_is_allowed ... ok
test collision_decode_steps_gives_each_result_its_own_tool_semantics ... ok
test cancelled_result_without_any_output_text_decodes_with_empty_text ... ok
test cancelled_result_keeps_real_text_when_present ... ok
test collision_mixed_with_unique_ids_keeps_order_and_pairing ... ok
test collision_real_shape_of_session_55a0438d_decodes_and_pairs_by_tool ... ok
test collision_result_matching_no_call_reports_mismatch_with_the_right_field ... ok
test collision_results_in_reverse_order_still_pair_correctly ... ok
test collision_same_tool_different_arguments_pair_by_arguments ... ok
test collision_second_result_for_the_same_call_is_a_duplicate_result ... ok
test collision_three_calls_with_one_id ... ok
test collision_unpaired_call_keeps_none_and_does_not_steal_the_other_result ... ok
test indistinguishable_duplicate_calls_are_still_an_error ... ok
test missing_result_text_is_still_an_error_for_non_cancelled_statuses ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-2676 — MUT-003 mutant
- Время: 2026-11-06T06:08:13.604Z · длительность 7.2s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_collision_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2676.log` (sha256 9d95e15e1f206e9f)

```text
test cancelled_result_without_any_output_text_decodes_with_empty_text ... FAILED
test cancelled_result_keeps_real_text_when_present ... FAILED
test collision_inside_one_model_step_is_allowed ... FAILED
test collision_mixed_with_unique_ids_keeps_order_and_pairing ... FAILED
test cancelled_result_does_not_break_neighbouring_steps ... FAILED
test collision_decode_steps_gives_each_result_its_own_tool_semantics ... FAILED
test collision_real_shape_of_session_55a0438d_decodes_and_pairs_by_tool ... FAILED
test collision_results_in_reverse_order_still_pair_correctly ... FAILED
test collision_same_tool_different_arguments_pair_by_arguments ... FAILED
test collision_second_result_for_the_same_call_is_a_duplicate_result ... FAILED
test collision_three_calls_with_one_id ... FAILED
test collision_unpaired_call_keeps_none_and_does_not_steal_the_other_result ... FAILED
test missing_result_text_is_still_an_error_for_non_cancelled_statuses ... FAILED
thread 'cancelled_result_without_any_output_text_decodes_with_empty_text' (22964) panicked at tests\step_decoder_collision_test.rs:540:10:
thread 'cancelled_result_keeps_real_text_when_present' (35432) panicked at tests\step_decoder_collision_test.rs:577:6:
thread 'collision_inside_one_model_step_is_allowed' (12456) panicked at tests\step_decoder_collision_test.rs:222:41:
thread 'collision_mixed_with_unique_ids_keeps_order_and_pairing' (38880) panicked at tests\step_decoder_collision_test.rs:478:41:
thread 'cancelled_result_does_not_break_neighbouring_steps' (38856) panicked at tests\step_decoder_collision_test.rs:638:36:
thread 'collision_decode_steps_gives_each_result_its_own_tool_semantics' (27420) panicked at tests\step_decoder_collision_test.rs:298:36:
thread 'collision_real_shape_of_session_55a0438d_decodes_and_pairs_by_tool' (19880) panicked at tests\step_decoder_collision_test.rs:140:41:
thread 'collision_results_in_reverse_order_still_pair_correctly' (38412) panicked at tests\step_decoder_collision_test.rs:166:41:
thread 'collision_same_tool_different_arguments_pair_by_arguments' (35092) panicked at tests\step_decoder_collision_test.rs:186:41:
thread 'collision_second_result_for_the_same_call_is_a_duplicate_result' (20360) panicked at tests\step_decoder_collision_test.rs:435:5:
thread 'collision_three_calls_with_one_id' (28360) panicked at tests\step_decoder_collision_test.rs:250:41:
thread 'collision_unpaired_call_keeps_none_and_does_not_steal_the_other_result' (34776) panicked at tests\step_decoder_collision_test.rs:271:41:
thread 'missing_result_text_is_still_an_error_for_non_cancelled_statuses' (27088) panicked at tests\step_decoder_collision_test.rs:608:9:
test result: FAILED. 3 passed; 13 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test step_decoder_collision_test`
--- tail ---
called `Result::unwrap()` on an `Err` value: ResultCallMismatch { call_id: "dup", call_step_idx: 1, result_step_idx: 4, field: "arguments" }
---- collision_unpaired_call_keeps_none_and_does_not_steal_the_other_result stdout ----
thread 'collision_unpaired_call_keeps_none_and_does_not_steal_the_other_result' (34776) panicked at tests\step_decoder_collision_test.rs:271:41:
called `Result::unwrap()` on an `Err` value: ResultCallMismatch { call_id: "dup", call_step_idx: 1, result_step_idx: 3, field: "arguments" }
---- missing_result_text_is_still_an_error_for_non_cancelled_statuses stdout ----
thread 'missing_result_text_is_still_an_error_for_non_cancelled_statuses' (27088) panicked at tests\step_decoder_collision_test.rs:608:9:
assertion `left == right` failed: status 0: есть .140.2 без .1
  left: Err(ResultCallMismatch { call_id: "c1", call_step_idx: 1, result_step_idx: 2, field: "arguments" })
 right: Err(MissingField { step_idx: 2, context: ".140.2", field_number: 1 })
failures:
    cancelled_result_does_not_break_neighbouring_steps
    cancelled_result_keeps_real_text_when_present
    cancelled_result_without_any_output_text_decodes_with_empty_text
    collision_decode_steps_gives_each_result_its_own_tool_semantics
    collision_inside_one_model_step_is_allowed
    collision_mixed_with_unique_ids_keeps_order_and_pairing
    collision_real_shape_of_session_55a0438d_decodes_and_pairs_by_tool
    collision_results_in_reverse_order_still_pair_correctly
    collision_same_tool_different_arguments_pair_by_arguments
    collision_second_result_for_the_same_call_is_a_duplicate_result
    collision_three_calls_with_one_id
    collision_unpaired_call_keeps_none_and_does_not_steal_the_other_result
    missing_result_text_is_still_an_error_for_non_cancelled_statuses
test result: FAILED. 3 passed; 13 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test step_decoder_collision_test`
```

### RUN-2677 — MUT-003 restored
- Время: 2026-11-06T06:08:20.919Z · длительность 7.5s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_collision_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2677.log` (sha256 ed5b6b3f1763c347)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
warning: linker stdout: Создается библиотека F:\AI\Antigravity\src-tauri\target\debug\deps\antigravity_inspector_lib.dll.lib и объект F:\AI\Antigravity\src-tauri\target\debug\deps\antigravity_inspector_lib.dll.exp
  |
  = note: `#[warn(linker_messages)]` on by default
warning: `antigravity-inspector` (lib) generated 1 warning
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.44s
     Running tests\step_decoder_collision_test.rs (src-tauri\target\debug\deps\step_decoder_collision_test-974fc253069ffbc0.exe)
running 16 tests
test collision_does_not_hide_orphan_results ... ok
test collision_inside_one_model_step_is_allowed ... ok
test collision_mixed_with_unique_ids_keeps_order_and_pairing ... ok
test cancelled_result_does_not_break_neighbouring_steps ... ok
test collision_decode_steps_gives_each_result_its_own_tool_semantics ... ok
test collision_real_shape_of_session_55a0438d_decodes_and_pairs_by_tool ... ok
test cancelled_result_without_any_output_text_decodes_with_empty_text ... ok
test cancelled_result_keeps_real_text_when_present ... ok
test collision_result_matching_no_call_reports_mismatch_with_the_right_field ... ok
test collision_results_in_reverse_order_still_pair_correctly ... ok
test collision_same_tool_different_arguments_pair_by_arguments ... ok
test collision_second_result_for_the_same_call_is_a_duplicate_result ... ok
test collision_three_calls_with_one_id ... ok
test collision_unpaired_call_keeps_none_and_does_not_steal_the_other_result ... ok
test indistinguishable_duplicate_calls_are_still_an_error ... ok
test missing_result_text_is_still_an_error_for_non_cancelled_statuses ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-003 — итог: step_decoder result pairing arguments match
- HEAD: `fd7dacb`
- blob: `d11572cc4c4c26f944c4e281a48b38573b0f27d2`
- Файл: `src-tauri/src/engine/step_decoder.rs` (sha256: 17fe918d63bac6184a10200e87fee5441c4004495b7eac8cac398990dbfd1720 · sha256 до/после: 17fe918d63ba / 17fe918d63ba)
- Мутация: `call.tool_name == parsed.tool_name && call.arguments == parsed.arguments` → `call.tool_name == parsed.tool_name && false`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_collision_test`
- Прогоны: baseline RUN-2675 (exit 0) · mutant RUN-2676 (exit 101) · restored RUN-2677 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 13 из 16 failed)**

### MUT-004 — step_decoder pass step status to tool result text decoder (начат)
### RUN-2678 — MUT-004 baseline
- Время: 2026-11-06T06:08:39.389Z · длительность 0.5s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_collision_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2678.log` (sha256 6da216c14f5aeefb)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
warning: linker stdout: Создается библиотека F:\AI\Antigravity\src-tauri\target\debug\deps\antigravity_inspector_lib.dll.lib и объект F:\AI\Antigravity\src-tauri\target\debug\deps\antigravity_inspector_lib.dll.exp
  |
  = note: `#[warn(linker_messages)]` on by default
warning: `antigravity-inspector` (lib) generated 1 warning
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.45s
     Running tests\step_decoder_collision_test.rs (src-tauri\target\debug\deps\step_decoder_collision_test-974fc253069ffbc0.exe)
running 16 tests
test collision_does_not_hide_orphan_results ... ok
test cancelled_result_does_not_break_neighbouring_steps ... ok
test collision_decode_steps_gives_each_result_its_own_tool_semantics ... ok
test collision_inside_one_model_step_is_allowed ... ok
test collision_mixed_with_unique_ids_keeps_order_and_pairing ... ok
test cancelled_result_keeps_real_text_when_present ... ok
test cancelled_result_without_any_output_text_decodes_with_empty_text ... ok
test collision_real_shape_of_session_55a0438d_decodes_and_pairs_by_tool ... ok
test collision_result_matching_no_call_reports_mismatch_with_the_right_field ... ok
test collision_results_in_reverse_order_still_pair_correctly ... ok
test collision_same_tool_different_arguments_pair_by_arguments ... ok
test collision_second_result_for_the_same_call_is_a_duplicate_result ... ok
test collision_three_calls_with_one_id ... ok
test collision_unpaired_call_keeps_none_and_does_not_steal_the_other_result ... ok
test indistinguishable_duplicate_calls_are_still_an_error ... ok
test missing_result_text_is_still_an_error_for_non_cancelled_statuses ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-2679 — MUT-004 mutant
- Время: 2026-11-06T06:08:40.046Z · длительность 6.7s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_collision_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2679.log` (sha256 43ea58e26ac15178)

```text
test cancelled_result_without_any_output_text_decodes_with_empty_text ... FAILED
test cancelled_result_does_not_break_neighbouring_steps ... FAILED
thread 'cancelled_result_without_any_output_text_decodes_with_empty_text' (38572) panicked at tests\step_decoder_collision_test.rs:540:10:
thread 'cancelled_result_does_not_break_neighbouring_steps' (26136) panicked at tests\step_decoder_collision_test.rs:638:36:
test result: FAILED. 14 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test step_decoder_collision_test`
--- tail ---
test cancelled_result_without_any_output_text_decodes_with_empty_text ... FAILED
test cancelled_result_does_not_break_neighbouring_steps ... FAILED
test cancelled_result_keeps_real_text_when_present ... ok
test collision_real_shape_of_session_55a0438d_decodes_and_pairs_by_tool ... ok
test collision_result_matching_no_call_reports_mismatch_with_the_right_field ... ok
test collision_results_in_reverse_order_still_pair_correctly ... ok
test collision_same_tool_different_arguments_pair_by_arguments ... ok
test collision_second_result_for_the_same_call_is_a_duplicate_result ... ok
test collision_three_calls_with_one_id ... ok
test collision_unpaired_call_keeps_none_and_does_not_steal_the_other_result ... ok
test indistinguishable_duplicate_calls_are_still_an_error ... ok
test missing_result_text_is_still_an_error_for_non_cancelled_statuses ... ok
failures:
---- cancelled_result_without_any_output_text_decodes_with_empty_text stdout ----
thread 'cancelled_result_without_any_output_text_decodes_with_empty_text' (38572) panicked at tests\step_decoder_collision_test.rs:540:10:
отменённый вызов без вывода не должен ронять сессию: MissingField { step_idx: 2, context: ".140.2", field_number: 1 }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- cancelled_result_does_not_break_neighbouring_steps stdout ----
thread 'cancelled_result_does_not_break_neighbouring_steps' (26136) panicked at tests\step_decoder_collision_test.rs:638:36:
decode: MissingField { step_idx: 2, context: ".140.2", field_number: 1 }
failures:
    cancelled_result_does_not_break_neighbouring_steps
    cancelled_result_without_any_output_text_decodes_with_empty_text
test result: FAILED. 14 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test step_decoder_collision_test`
```

### RUN-2680 — MUT-004 restored
- Время: 2026-11-06T06:08:46.860Z · длительность 6.8s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_collision_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2680.log` (sha256 c799c3ffa3fb3130)

```text
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
warning: linker stdout: Создается библиотека F:\AI\Antigravity\src-tauri\target\debug\deps\antigravity_inspector_lib.dll.lib и объект F:\AI\Antigravity\src-tauri\target\debug\deps\antigravity_inspector_lib.dll.exp
  |
  = note: `#[warn(linker_messages)]` on by default
warning: `antigravity-inspector` (lib) generated 1 warning
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.71s
     Running tests\step_decoder_collision_test.rs (src-tauri\target\debug\deps\step_decoder_collision_test-974fc253069ffbc0.exe)
running 16 tests
test collision_does_not_hide_orphan_results ... ok
test collision_inside_one_model_step_is_allowed ... ok
test collision_mixed_with_unique_ids_keeps_order_and_pairing ... ok
test cancelled_result_does_not_break_neighbouring_steps ... ok
test collision_decode_steps_gives_each_result_its_own_tool_semantics ... ok
test cancelled_result_without_any_output_text_decodes_with_empty_text ... ok
test cancelled_result_keeps_real_text_when_present ... ok
test collision_real_shape_of_session_55a0438d_decodes_and_pairs_by_tool ... ok
test collision_result_matching_no_call_reports_mismatch_with_the_right_field ... ok
test collision_results_in_reverse_order_still_pair_correctly ... ok
test collision_same_tool_different_arguments_pair_by_arguments ... ok
test collision_three_calls_with_one_id ... ok
test collision_second_result_for_the_same_call_is_a_duplicate_result ... ok
test collision_unpaired_call_keeps_none_and_does_not_steal_the_other_result ... ok
test indistinguishable_duplicate_calls_are_still_an_error ... ok
test missing_result_text_is_still_an_error_for_non_cancelled_statuses ... ok
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-004 — итог: step_decoder pass step status to tool result text decoder
- HEAD: `fd7dacb`
- blob: `d11572cc4c4c26f944c4e281a48b38573b0f27d2`
- Файл: `src-tauri/src/engine/step_decoder.rs` (sha256: 17fe918d63bac6184a10200e87fee5441c4004495b7eac8cac398990dbfd1720 · sha256 до/после: 17fe918d63ba / 17fe918d63ba)
- Мутация: `decode_tool_result_text(&top, step.idx, step.status, &call_id)` → `decode_tool_result_text(&top, step.idx, 0, &call_id)`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_collision_test`
- Прогоны: baseline RUN-2678 (exit 0) · mutant RUN-2679 (exit 101) · restored RUN-2680 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 16 failed)**

### MUT-005 — callPairing composite key toolName discriminator (начат)
### RUN-2681 — MUT-005 baseline
- Время: 2026-11-06T06:09:07.883Z · длительность 1.8s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2681.log` (sha256 5628f45c3e5ebb49)

```text
 Test Files  1 passed (1)
      Tests  14 passed (14)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 28ms
 Test Files  1 passed (1)
      Tests  14 passed (14)
   Start at  07:09:09
   Duration  494ms (transform 110ms, setup 0ms, collect 136ms, tests 28ms, environment 0ms, prepare 116ms)
```

### RUN-2682 — MUT-005 mutant
- Время: 2026-11-06T06:09:09.804Z · длительность 2.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2682.log` (sha256 0b8b8857d1da8cf6)

```text
   × TD-03: повторяющийся call_id — команды и коды выхода > K1: один id у run_command и у чтения файла — код выхода берётся у своей команды 19ms
   × TD-03: повторяющийся call_id — команды и коды выхода > K2: тот же id, но результат чтения пришёл раньше результата команды — всё равно по инструменту, а не по очереди 1ms
   × TD-03: повторяющийся call_id — команды и коды выхода > K3: одинаковый инструмент и id, разные команды — результаты по порядку появления 3ms
   × TD-03: повторяющийся call_id — «Загружено:» против чтений > K5: чужой удачный результат не подтверждает чтение, которое на самом деле не удалось 4ms
   × TD-03: повторяющийся call_id — «Загружено:» против чтений > K6: два чтения с одним id и одним инструментом — у каждого свой результат (первое не удалось, второе да) 2ms
   × TD-03: повторяющийся call_id — вызовы без результата > K8: у одного из вызовов с общим id результата нет — это замечено и указан именно он 2ms
   × TD-03: повторяющийся call_id — вызовы без результата > K9: результат есть только у второго вызова — без результата первый 1ms
   × TD-03: повторяющийся call_id — вызовы без результата > K10: реальная форма сессии 55a0438d — у всех четырёх вызовов есть результаты; чтение на шаге 810 не получает результат команды с шага 440 1ms
   × TD-03: повторяющийся call_id — вызовы без результата > K11: два вызова с одинаковым инструментом и id, результат один — «без результата» ровно один (второй) 1ms
   × TD-03: общие свойства > K12: порядок шагов во входе не влияет на привязку 1ms
   × TD-03: общие свойства > K13: без повторов привязка не изменилась: обычная сессия даёт прежний результат 1ms
AssertionError: expected null to be 2 // Object.is equality
AssertionError: expected null to be +0 // Object.is equality
AssertionError: expected [ [ 'one', null ], [ 'two', null ] ] to deeply equal [ [ 'one', 1 ], [ 'two', +0 ] ]
AssertionError: expected [ [ 'a.md', 'confirmed' ] ] to deeply equal [ [ 'a.md', 'contradicted' ] ]
AssertionError: expected [ [ 'a.md', 'confirmed' ], …(1) ] to deeply equal [ [ 'a.md', 'contradicted' ], …(1) ]
AssertionError: expected [ { …(7) }, { …(7) } ] to have a length of 1 but got 2
AssertionError: expected [ { …(7) }, { …(7) } ] to have a length of 1 but got 2
AssertionError: expected [ { …(7) }, { …(7) }, { …(7) }, …(1) ] to deeply equal []
AssertionError: expected [ { …(7) }, { …(7) } ] to have a length of 1 but got 2
AssertionError: expected [ [ 'a.md', 'confirmed' ] ] to deeply equal [ [ 'a.md', 'contradicted' ] ]
AssertionError: expected [ [ 'npm test', null, null ] ] to deeply equal [ [ 'npm test', 1, 3 ] ]
 Test Files  1 failed (1)
      Tests  11 failed | 3 passed (14)
--- tail ---
 FAIL  src/analysis/auditCollision.test.ts > TD-03: общие свойства > K13: без повторов привязка не изменилась: обычная сессия даёт прежний результат
AssertionError: expected [ [ 'npm test', null, null ] ] to deeply equal [ [ 'npm test', 1, 3 ] ]
- Expected
+ Received
  [
    [
      "npm test",
-     1,
-     3,
+     null,
+     null,
    ],
  ]
 ❯ src/analysis/auditCollision.test.ts:195:74
    193|     const p = audit(steps);
    194|     expect(loaded(p)).toEqual([['a.md', 'confirmed']]);
    195|     expect(p.commands.map((c) => [c.commandLine, c.exitCode, c.status]…
       |                                                                          ^
    196|     expect(findIssues(steps).filter((f) => f.kind === 'call_without_re…
    197|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/11]⎯
 Test Files  1 failed (1)
      Tests  11 failed | 3 passed (14)
   Start at  07:09:11
   Duration  595ms (transform 106ms, setup 0ms, collect 132ms, tests 37ms, environment 0ms, prepare 92ms)
```

### RUN-2683 — MUT-005 restored
- Время: 2026-11-06T06:09:12.803Z · длительность 2.0s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2683.log` (sha256 6e662227d0affd3e)

```text
 Test Files  1 passed (1)
      Tests  14 passed (14)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 34ms
 Test Files  1 passed (1)
      Tests  14 passed (14)
   Start at  07:09:13
   Duration  633ms (transform 158ms, setup 0ms, collect 194ms, tests 34ms, environment 0ms, prepare 129ms)
```

### MUT-005 — итог: callPairing composite key toolName discriminator
- HEAD: `fd7dacb`
- blob: `fb6ea6831d64a28ec251a9ece58b79c3b5c3d381`
- Файл: `src/analysis/callPairing.ts` (sha256: d36c5468ed93fbd931cdc2dacdfe88daf272602f1432dc5664814b8d2c7228ce · sha256 до/после: d36c5468ed93 / d36c5468ed93)
- Мутация: `'${call.call_id}\u0000${toolName}'` → `'${call.call_id}'`
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Прогоны: baseline RUN-2681 (exit 0) · mutant RUN-2682 (exit 1) · restored RUN-2683 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 11 из 14 failed)**

### MUT-006 — callPairing increment consumed results (начат)
### RUN-2684 — MUT-006 baseline
- Время: 2026-11-06T06:09:20.329Z · длительность 2.0s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2684.log` (sha256 e90db321aba3e1d9)

```text
 Test Files  1 passed (1)
      Tests  14 passed (14)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 27ms
 Test Files  1 passed (1)
      Tests  14 passed (14)
   Start at  07:09:21
   Duration  505ms (transform 114ms, setup 0ms, collect 142ms, tests 27ms, environment 0ms, prepare 122ms)
```

### RUN-2685 — MUT-006 mutant
- Время: 2026-11-06T06:09:22.457Z · длительность 1.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2685.log` (sha256 ba60f8b1933e8dad)

```text
   × TD-03: повторяющийся call_id — команды и коды выхода > K3: одинаковый инструмент и id, разные команды — результаты по порядку появления 8ms
   × TD-03: повторяющийся call_id — «Загружено:» против чтений > K6: два чтения с одним id и одним инструментом — у каждого свой результат (первое не удалось, второе да) 2ms
   × TD-03: повторяющийся call_id — вызовы без результата > K11: два вызова с одинаковым инструментом и id, результат один — «без результата» ровно один (второй) 1ms
AssertionError: expected [ [ 'one', 1 ], [ 'two', 1 ] ] to deeply equal [ [ 'one', 1 ], [ 'two', +0 ] ]
AssertionError: expected [ [ 'a.md', 'contradicted' ], …(1) ] to deeply equal [ [ 'a.md', 'contradicted' ], …(1) ]
AssertionError: expected [] to have a length of 1 but got +0
 Test Files  1 failed (1)
      Tests  3 failed | 11 passed (14)
--- tail ---
    100|       fin(5, 'Загружено: a.md, b.md'),
    101|     ];
    102|     expect(loaded(audit(steps))).toEqual([['a.md', 'contradicted'], ['…
       |                                  ^
    103|   });
    104|   it('K7: статус самого шага-результата (7) учитывается у своего чтени…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/analysis/auditCollision.test.ts > TD-03: повторяющийся call_id — вызовы без результата > K11: два вызова с одинаковым инструментом и id, результат один — «без результата» ровно один (второй)
AssertionError: expected [] to have a length of 1 but got +0
- Expected
+ Received
- 1
+ 0
 ❯ src/analysis/auditCollision.test.ts:163:17
    161|     ];
    162|     const got = withoutResult(steps);
    163|     expect(got).toHaveLength(1);
       |                 ^
    164|     expect(got[0].stepIdx).toBe(2);
    165|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 11 passed (14)
   Start at  07:09:23
   Duration  531ms (transform 114ms, setup 0ms, collect 142ms, tests 37ms, environment 0ms, prepare 107ms)
```

### RUN-2686 — MUT-006 restored
- Время: 2026-11-06T06:09:24.437Z · длительность 1.8s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2686.log` (sha256 cd101ab359c90470)

```text
 Test Files  1 passed (1)
      Tests  14 passed (14)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 28ms
 Test Files  1 passed (1)
      Tests  14 passed (14)
   Start at  07:09:25
   Duration  497ms (transform 107ms, setup 0ms, collect 135ms, tests 28ms, environment 0ms, prepare 105ms)
```

### MUT-006 — итог: callPairing increment consumed results
- HEAD: `fd7dacb`
- blob: `fb6ea6831d64a28ec251a9ece58b79c3b5c3d381`
- Файл: `src/analysis/callPairing.ts` (sha256: d36c5468ed93fbd931cdc2dacdfe88daf272602f1432dc5664814b8d2c7228ce · sha256 до/после: d36c5468ed93 / d36c5468ed93)
- Мутация: `consumed + 1` → `consumed`
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Прогоны: baseline RUN-2684 (exit 0) · mutant RUN-2685 (exit 1) · restored RUN-2686 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 14 failed)**

### MUT-007 — callPairing sort steps ascending (начат)
### RUN-2687 — MUT-007 baseline
- Время: 2026-11-06T06:09:31.993Z · длительность 1.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2687.log` (sha256 c5882ec01917819c)

```text
 Test Files  1 passed (1)
      Tests  14 passed (14)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 28ms
 Test Files  1 passed (1)
      Tests  14 passed (14)
   Start at  07:09:33
   Duration  509ms (transform 118ms, setup 0ms, collect 146ms, tests 28ms, environment 0ms, prepare 118ms)
```

### RUN-2688 — MUT-007 mutant
- Время: 2026-11-06T06:09:33.974Z · длительность 1.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2688.log` (sha256 e6a5c4122be736a2)

```text
   × TD-03: повторяющийся call_id — команды и коды выхода > K3: одинаковый инструмент и id, разные команды — результаты по порядку появления 8ms
   × TD-03: повторяющийся call_id — вызовы без результата > K11: два вызова с одинаковым инструментом и id, результат один — «без результата» ровно один (второй) 1ms
AssertionError: expected [ [ 'two', +0 ], [ 'one', 1 ] ] to deeply equal [ [ 'one', 1 ], [ 'two', +0 ] ]
AssertionError: expected 1 to be 2 // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 12 passed (14)
--- tail ---
     65|     ];
     66|     const cmds = audit(steps).commands;
     67|     expect(cmds.map((c) => [c.commandLine, c.exitCode])).toEqual([['on…
       |                                                          ^
     68|     expect(cmds[0].output).toContain('A');
     69|     expect(cmds[1].output).toContain('B');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/analysis/auditCollision.test.ts > TD-03: повторяющийся call_id — вызовы без результата > K11: два вызова с одинаковым инструментом и id, результат один — «без результата» ровно один (второй)
AssertionError: expected 1 to be 2 // Object.is equality
- Expected
+ Received
- 2
+ 1
 ❯ src/analysis/auditCollision.test.ts:164:28
    162|     const got = withoutResult(steps);
    163|     expect(got).toHaveLength(1);
    164|     expect(got[0].stepIdx).toBe(2);
       |                            ^
    165|   });
    166| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 12 passed (14)
   Start at  07:09:35
   Duration  611ms (transform 156ms, setup 0ms, collect 183ms, tests 37ms, environment 0ms, prepare 156ms)
```

### RUN-2689 — MUT-007 restored
- Время: 2026-11-06T06:09:36.012Z · длительность 1.8s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2689.log` (sha256 330e3a856be5ff69)

```text
 Test Files  1 passed (1)
      Tests  14 passed (14)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 28ms
 Test Files  1 passed (1)
      Tests  14 passed (14)
   Start at  07:09:37
   Duration  509ms (transform 110ms, setup 0ms, collect 137ms, tests 28ms, environment 0ms, prepare 118ms)
```

### MUT-007 — итог: callPairing sort steps ascending
- HEAD: `fd7dacb`
- blob: `fb6ea6831d64a28ec251a9ece58b79c3b5c3d381`
- Файл: `src/analysis/callPairing.ts` (sha256: d36c5468ed93fbd931cdc2dacdfe88daf272602f1432dc5664814b8d2c7228ce · sha256 до/после: d36c5468ed93 / d36c5468ed93)
- Мутация: `a.idx - b.idx` → `b.idx - a.idx`
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Прогоны: baseline RUN-2687 (exit 0) · mutant RUN-2688 (exit 1) · restored RUN-2689 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 14 failed)**

### MUT-008 — callPairing matched result assignment (начат)
### RUN-2690 — MUT-008 baseline
- Время: 2026-11-06T06:09:42.861Z · длительность 1.8s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2690.log` (sha256 457999db7475b99b)

```text
 Test Files  1 passed (1)
      Tests  14 passed (14)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 36ms
 Test Files  1 passed (1)
      Tests  14 passed (14)
   Start at  07:09:44
   Duration  505ms (transform 107ms, setup 0ms, collect 135ms, tests 36ms, environment 0ms, prepare 112ms)
```

### RUN-2691 — MUT-008 mutant
- Время: 2026-11-06T06:09:44.784Z · длительность 1.8s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2691.log` (sha256 f2f582be3d0ab0b8)

```text
   × TD-03: повторяющийся call_id — команды и коды выхода > K1: один id у run_command и у чтения файла — код выхода берётся у своей команды 22ms
   × TD-03: повторяющийся call_id — команды и коды выхода > K2: тот же id, но результат чтения пришёл раньше результата команды — всё равно по инструменту, а не по очереди 2ms
   × TD-03: повторяющийся call_id — команды и коды выхода > K3: одинаковый инструмент и id, разные команды — результаты по порядку появления 3ms
   × TD-03: повторяющийся call_id — «Загружено:» против чтений > K5: чужой удачный результат не подтверждает чтение, которое на самом деле не удалось 4ms
   × TD-03: повторяющийся call_id — «Загружено:» против чтений > K6: два чтения с одним id и одним инструментом — у каждого свой результат (первое не удалось, второе да) 2ms
   × TD-03: повторяющийся call_id — вызовы без результата > K8: у одного из вызовов с общим id результата нет — это замечено и указан именно он 2ms
   × TD-03: повторяющийся call_id — вызовы без результата > K9: результат есть только у второго вызова — без результата первый 0ms
   × TD-03: повторяющийся call_id — вызовы без результата > K10: реальная форма сессии 55a0438d — у всех четырёх вызовов есть результаты; чтение на шаге 810 не получает результат команды с шага 440 2ms
   × TD-03: повторяющийся call_id — вызовы без результата > K11: два вызова с одинаковым инструментом и id, результат один — «без результата» ровно один (второй) 1ms
   × TD-03: общие свойства > K12: порядок шагов во входе не влияет на привязку 1ms
   × TD-03: общие свойства > K13: без повторов привязка не изменилась: обычная сессия даёт прежний результат 1ms
AssertionError: expected null to be 2 // Object.is equality
AssertionError: expected null to be +0 // Object.is equality
AssertionError: expected [ [ 'one', null ], [ 'two', null ] ] to deeply equal [ [ 'one', 1 ], [ 'two', +0 ] ]
AssertionError: expected [ [ 'a.md', 'confirmed' ] ] to deeply equal [ [ 'a.md', 'contradicted' ] ]
AssertionError: expected [ [ 'a.md', 'confirmed' ], …(1) ] to deeply equal [ [ 'a.md', 'contradicted' ], …(1) ]
AssertionError: expected [ { …(7) }, { …(7) } ] to have a length of 1 but got 2
AssertionError: expected [ { …(7) }, { …(7) } ] to have a length of 1 but got 2
AssertionError: expected [ { …(7) }, { …(7) }, { …(7) }, …(1) ] to deeply equal []
AssertionError: expected [ { …(7) }, { …(7) } ] to have a length of 1 but got 2
AssertionError: expected [ [ 'a.md', 'confirmed' ] ] to deeply equal [ [ 'a.md', 'contradicted' ] ]
AssertionError: expected [ [ 'npm test', null, null ] ] to deeply equal [ [ 'npm test', 1, 3 ] ]
 Test Files  1 failed (1)
      Tests  11 failed | 3 passed (14)
--- tail ---
 FAIL  src/analysis/auditCollision.test.ts > TD-03: общие свойства > K13: без повторов привязка не изменилась: обычная сессия даёт прежний результат
AssertionError: expected [ [ 'npm test', null, null ] ] to deeply equal [ [ 'npm test', 1, 3 ] ]
- Expected
+ Received
  [
    [
      "npm test",
-     1,
-     3,
+     null,
+     null,
    ],
  ]
 ❯ src/analysis/auditCollision.test.ts:195:74
    193|     const p = audit(steps);
    194|     expect(loaded(p)).toEqual([['a.md', 'confirmed']]);
    195|     expect(p.commands.map((c) => [c.commandLine, c.exitCode, c.status]…
       |                                                                          ^
    196|     expect(findIssues(steps).filter((f) => f.kind === 'call_without_re…
    197|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/11]⎯
 Test Files  1 failed (1)
      Tests  11 failed | 3 passed (14)
   Start at  07:09:45
   Duration  536ms (transform 112ms, setup 0ms, collect 138ms, tests 41ms, environment 0ms, prepare 120ms)
```

### RUN-2692 — MUT-008 restored
- Время: 2026-11-06T06:09:46.699Z · длительность 1.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2692.log` (sha256 39856d6178c58943)

```text
 Test Files  1 passed (1)
      Tests  14 passed (14)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 26ms
 Test Files  1 passed (1)
      Tests  14 passed (14)
   Start at  07:09:47
   Duration  532ms (transform 122ms, setup 0ms, collect 147ms, tests 26ms, environment 0ms, prepare 137ms)
```

### MUT-008 — итог: callPairing matched result assignment
- HEAD: `fd7dacb`
- blob: `fb6ea6831d64a28ec251a9ece58b79c3b5c3d381`
- Файл: `src/analysis/callPairing.ts` (sha256: d36c5468ed93fbd931cdc2dacdfe88daf272602f1432dc5664814b8d2c7228ce · sha256 до/после: d36c5468ed93 / d36c5468ed93)
- Мутация: `matchedResult = results[consumed].result;` → `matchedResult = null;`
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Прогоны: baseline RUN-2690 (exit 0) · mutant RUN-2691 (exit 1) · restored RUN-2692 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 11 из 14 failed)**

### MUT-009 — audit extractCommands tool filter (начат)
### RUN-2693 — MUT-009 baseline
- Время: 2026-11-06T06:09:53.727Z · длительность 2.0s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2693.log` (sha256 09cfea9bdcb1be6b)

```text
 Test Files  1 passed (1)
      Tests  14 passed (14)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 27ms
 Test Files  1 passed (1)
      Tests  14 passed (14)
   Start at  07:09:54
   Duration  618ms (transform 129ms, setup 0ms, collect 160ms, tests 27ms, environment 0ms, prepare 146ms)
```

### RUN-2694 — MUT-009 mutant
- Время: 2026-11-06T06:09:55.788Z · длительность 2.0s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2694.log` (sha256 ae278b203c146590)

```text
   × TD-03: повторяющийся call_id — команды и коды выхода > K1: один id у run_command и у чтения файла — код выхода берётся у своей команды 23ms
   × TD-03: повторяющийся call_id — вызовы без результата > K10: реальная форма сессии 55a0438d — у всех четырёх вызовов есть результаты; чтение на шаге 810 не получает результат команды с шага 440 4ms
   × TD-03: общие свойства > K12: порядок шагов во входе не влияет на привязку 1ms
   × TD-03: общие свойства > K13: без повторов привязка не изменилась: обычная сессия даёт прежний результат 1ms
AssertionError: expected [ { stepIdx: 1, …(6) }, …(1) ] to have a length of 1 but got 2
AssertionError: expected [ [ 329, null ], [ 379, null ], …(2) ] to deeply equal [ [ 439, +0 ] ]
AssertionError: expected [ null, 5 ] to deeply equal [ 5 ]
AssertionError: expected [ [ '', null, 3 ], …(1) ] to deeply equal [ [ 'npm test', 1, 3 ] ]
 Test Files  1 failed (1)
      Tests  4 failed | 10 passed (14)
--- tail ---
+ Received
  [
    [
+     "",
+     null,
+     3,
+   ],
+   [
      "npm test",
      1,
      3,
    ],
  ]
 ❯ src/analysis/auditCollision.test.ts:195:74
    193|     const p = audit(steps);
    194|     expect(loaded(p)).toEqual([['a.md', 'confirmed']]);
    195|     expect(p.commands.map((c) => [c.commandLine, c.exitCode, c.status]…
       |                                                                          ^
    196|     expect(findIssues(steps).filter((f) => f.kind === 'call_without_re…
    197|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 10 passed (14)
   Start at  07:09:57
   Duration  549ms (transform 112ms, setup 0ms, collect 138ms, tests 39ms, environment 0ms, prepare 123ms)
```

### RUN-2695 — MUT-009 restored
- Время: 2026-11-06T06:09:57.864Z · длительность 2.0s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2695.log` (sha256 75f28cf6017fc42a)

```text
 Test Files  1 passed (1)
      Tests  14 passed (14)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 38ms
 Test Files  1 passed (1)
      Tests  14 passed (14)
   Start at  07:09:59
   Duration  561ms (transform 121ms, setup 0ms, collect 148ms, tests 38ms, environment 0ms, prepare 116ms)
```

### MUT-009 — итог: audit extractCommands tool filter
- HEAD: `fd7dacb`
- blob: `974246a1506748b7f5a08dd8151104760687b4b3`
- Файл: `src/analysis/audit.ts` (sha256: bb01bf68f2139da30dc1f1d452e22903e7c60139d4589ac84608bf6fc3676826 · sha256 до/после: bb01bf68f213 / bb01bf68f213)
- Мутация: `p.call.tool_name !== 'run_command'` → `false`
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Прогоны: baseline RUN-2693 (exit 0) · mutant RUN-2694 (exit 1) · restored RUN-2695 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 14 failed)**

### MUT-010 — audit extractCommands status assignment (начат)
### RUN-2696 — MUT-010 baseline
- Время: 2026-11-06T06:10:08.851Z · длительность 1.8s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2696.log` (sha256 226909eadb37bb77)

```text
 Test Files  1 passed (1)
      Tests  14 passed (14)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 27ms
 Test Files  1 passed (1)
      Tests  14 passed (14)
   Start at  07:10:09
   Duration  546ms (transform 114ms, setup 0ms, collect 138ms, tests 27ms, environment 0ms, prepare 144ms)
```

### RUN-2697 — MUT-010 mutant
- Время: 2026-11-06T06:10:10.797Z · длительность 1.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2697.log` (sha256 6e72dedcdbb2644c)

```text
   × TD-03: повторяющийся call_id — команды и коды выхода > K1: один id у run_command и у чтения файла — код выхода берётся у своей команды 20ms
   × TD-03: повторяющийся call_id — команды и коды выхода > K2: тот же id, но результат чтения пришёл раньше результата команды — всё равно по инструменту, а не по очереди 2ms
   × TD-03: общие свойства > K13: без повторов привязка не изменилась: обычная сессия даёт прежний результат 3ms
AssertionError: expected null to be 3 // Object.is equality
AssertionError: expected null to be 3 // Object.is equality
AssertionError: expected [ [ 'npm test', 1, null ] ] to deeply equal [ [ 'npm test', 1, 3 ] ]
 Test Files  1 failed (1)
      Tests  3 failed | 11 passed (14)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/analysis/auditCollision.test.ts > TD-03: общие свойства > K13: без повторов привязка не изменилась: обычная сессия даёт прежний результат
AssertionError: expected [ [ 'npm test', 1, null ] ] to deeply equal [ [ 'npm test', 1, 3 ] ]
- Expected
+ Received
  [
    [
      "npm test",
      1,
-     3,
+     null,
    ],
  ]
 ❯ src/analysis/auditCollision.test.ts:195:74
    193|     const p = audit(steps);
    194|     expect(loaded(p)).toEqual([['a.md', 'confirmed']]);
    195|     expect(p.commands.map((c) => [c.commandLine, c.exitCode, c.status]…
       |                                                                          ^
    196|     expect(findIssues(steps).filter((f) => f.kind === 'call_without_re…
    197|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 11 passed (14)
   Start at  07:10:11
   Duration  563ms (transform 110ms, setup 0ms, collect 136ms, tests 36ms, environment 0ms, prepare 111ms)
```

### RUN-2698 — MUT-010 restored
- Время: 2026-11-06T06:10:12.789Z · длительность 1.8s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2698.log` (sha256 bb9888ff058affc7)

```text
 Test Files  1 passed (1)
      Tests  14 passed (14)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 28ms
 Test Files  1 passed (1)
      Tests  14 passed (14)
   Start at  07:10:13
   Duration  513ms (transform 114ms, setup 0ms, collect 142ms, tests 28ms, environment 0ms, prepare 118ms)
```

### MUT-010 — итог: audit extractCommands status assignment
- HEAD: `fd7dacb`
- blob: `974246a1506748b7f5a08dd8151104760687b4b3`
- Файл: `src/analysis/audit.ts` (sha256: bb01bf68f2139da30dc1f1d452e22903e7c60139d4589ac84608bf6fc3676826 · sha256 до/после: bb01bf68f213 / bb01bf68f213)
- Мутация: `status = p.result.status;` → `status = null;`
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Прогоны: baseline RUN-2696 (exit 0) · mutant RUN-2697 (exit 1) · restored RUN-2698 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 14 failed)**

### MUT-011 — audit extractCommands pairCalls invocation (начат)
### RUN-2699 — MUT-011 baseline
- Время: 2026-11-06T06:10:20.354Z · длительность 1.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2699.log` (sha256 58bb5da3d28831e3)

```text
 Test Files  1 passed (1)
      Tests  14 passed (14)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 29ms
 Test Files  1 passed (1)
      Tests  14 passed (14)
   Start at  07:10:21
   Duration  545ms (transform 126ms, setup 0ms, collect 155ms, tests 29ms, environment 0ms, prepare 114ms)
```

### RUN-2700 — MUT-011 mutant
- Время: 2026-11-06T06:10:22.341Z · длительность 1.8s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2700.log` (sha256 f646660e93b47b75)

```text
   × TD-03: повторяющийся call_id — команды и коды выхода > K1: один id у run_command и у чтения файла — код выхода берётся у своей команды 21ms
   × TD-03: повторяющийся call_id — команды и коды выхода > K2: тот же id, но результат чтения пришёл раньше результата команды — всё равно по инструменту, а не по очереди 1ms
   × TD-03: повторяющийся call_id — команды и коды выхода > K3: одинаковый инструмент и id, разные команды — результаты по порядку появления 3ms
   × TD-03: повторяющийся call_id — команды и коды выхода > K4: команда без результата рядом с другим вызовом с тем же id не получает чужой результат 0ms
   × TD-03: повторяющийся call_id — вызовы без результата > K10: реальная форма сессии 55a0438d — у всех четырёх вызовов есть результаты; чтение на шаге 810 не получает результат команды с шага 440 2ms
   × TD-03: общие свойства > K12: порядок шагов во входе не влияет на привязку 1ms
   × TD-03: общие свойства > K13: без повторов привязка не изменилась: обычная сессия даёт прежний результат 1ms
   × TD-03: общие свойства > K14: результат, у которого нет вызова с такой парой, никому не достаётся 0ms
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: expected [] to deeply equal [ [ 'one', 1 ], [ 'two', +0 ] ]
AssertionError: expected [] to deeply equal [ [ 439, +0 ] ]
AssertionError: expected [] to deeply equal [ 5 ]
AssertionError: expected [] to deeply equal [ [ 'npm test', 1, 3 ] ]
 Test Files  1 failed (1)
      Tests  8 failed | 6 passed (14)
--- tail ---
-   ],
- ]
+ []
 ❯ src/analysis/auditCollision.test.ts:195:74
    193|     const p = audit(steps);
    194|     expect(loaded(p)).toEqual([['a.md', 'confirmed']]);
    195|     expect(p.commands.map((c) => [c.commandLine, c.exitCode, c.status]…
       |                                                                          ^
    196|     expect(findIssues(steps).filter((f) => f.kind === 'call_without_re…
    197|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/8]⎯
 FAIL  src/analysis/auditCollision.test.ts > TD-03: общие свойства > K14: результат, у которого нет вызова с такой парой, никому не достаётся
TypeError: Cannot read properties of undefined (reading 'exitCode')
 ❯ src/analysis/auditCollision.test.ts:204:26
    202|     ];
    203|     const p = audit(steps);
    204|     expect(p.commands[0].exitCode).toBeNull();
       |                          ^
    205|     expect(p.commands[0].status).toBeNull();
    206|     expect(findIssues(steps).filter((f) => f.kind === 'call_without_re…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/8]⎯
 Test Files  1 failed (1)
      Tests  8 failed | 6 passed (14)
   Start at  07:10:23
   Duration  536ms (transform 114ms, setup 0ms, collect 147ms, tests 36ms, environment 0ms, prepare 142ms)
```

### RUN-2701 — MUT-011 restored
- Время: 2026-11-06T06:10:24.306Z · длительность 1.8s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2701.log` (sha256 8136a8a8c80c1484)

```text
 Test Files  1 passed (1)
      Tests  14 passed (14)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 27ms
 Test Files  1 passed (1)
      Tests  14 passed (14)
   Start at  07:10:25
   Duration  498ms (transform 109ms, setup 0ms, collect 136ms, tests 27ms, environment 0ms, prepare 109ms)
```

### MUT-011 — итог: audit extractCommands pairCalls invocation
- HEAD: `fd7dacb`
- blob: `974246a1506748b7f5a08dd8151104760687b4b3`
- Файл: `src/analysis/audit.ts` (sha256: bb01bf68f2139da30dc1f1d452e22903e7c60139d4589ac84608bf6fc3676826 · sha256 до/после: bb01bf68f213 / bb01bf68f213)
- Мутация: `const paired = pairCalls(steps);` → `const paired = pairCalls([]);`
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Прогоны: baseline RUN-2699 (exit 0) · mutant RUN-2700 (exit 1) · restored RUN-2701 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 8 из 14 failed)**

### MUT-012 — audit extractCommands stepIdx mapping (начат)
### RUN-2702 — MUT-012 baseline
- Время: 2026-11-06T06:10:30.881Z · длительность 1.8s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2702.log` (sha256 243f971c2bfb94d9)

```text
 Test Files  1 passed (1)
      Tests  14 passed (14)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 28ms
 Test Files  1 passed (1)
      Tests  14 passed (14)
   Start at  07:10:32
   Duration  508ms (transform 109ms, setup 0ms, collect 135ms, tests 28ms, environment 0ms, prepare 126ms)
```

### RUN-2703 — MUT-012 mutant
- Время: 2026-11-06T06:10:32.816Z · длительность 1.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2703.log` (sha256 101da13724693209)

```text
   × TD-03: повторяющийся call_id — вызовы без результата > K10: реальная форма сессии 55a0438d — у всех четырёх вызовов есть результаты; чтение на шаге 810 не получает результат команды с шага 440 9ms
AssertionError: expected [ [ +0, +0 ] ] to deeply equal [ [ 439, +0 ] ]
 Test Files  1 failed (1)
      Tests  1 failed | 13 passed (14)
--- tail ---
   ✓ TD-03: общие свойства > K14: результат, у которого нет вызова с такой парой, никому не достаётся 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/auditCollision.test.ts > TD-03: повторяющийся call_id — вызовы без результата > K10: реальная форма сессии 55a0438d — у всех четырёх вызовов есть результаты; чтение на шаге 810 не получает результат команды с шага 440
AssertionError: expected [ [ +0, +0 ] ] to deeply equal [ [ 439, +0 ] ]
- Expected
+ Received
  [
    [
-     439,
+     0,
      0,
    ],
  ]
 ❯ src/analysis/auditCollision.test.ts:154:71
    152|     expect(withoutResult(steps)).toEqual([]);
    153|     expect(loaded(audit(steps))).toEqual([['b.md', 'contradicted']]);
    154|     expect(audit(steps).commands.map((c) => [c.stepIdx, c.exitCode])).…
       |                                                                       ^
    155|   });
    156|   it('K11: два вызова с одинаковым инструментом и id, результат один —…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 13 passed (14)
   Start at  07:10:33
   Duration  523ms (transform 118ms, setup 0ms, collect 144ms, tests 35ms, environment 0ms, prepare 120ms)
```

### RUN-2704 — MUT-012 restored
- Время: 2026-11-06T06:10:34.768Z · длительность 1.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2704.log` (sha256 c025d8b02e096d7f)

```text
 Test Files  1 passed (1)
      Tests  14 passed (14)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 32ms
 Test Files  1 passed (1)
      Tests  14 passed (14)
   Start at  07:10:35
   Duration  585ms (transform 150ms, setup 0ms, collect 185ms, tests 32ms, environment 0ms, prepare 134ms)
```

### MUT-012 — итог: audit extractCommands stepIdx mapping
- HEAD: `fd7dacb`
- blob: `974246a1506748b7f5a08dd8151104760687b4b3`
- Файл: `src/analysis/audit.ts` (sha256: bb01bf68f2139da30dc1f1d452e22903e7c60139d4589ac84608bf6fc3676826 · sha256 до/после: bb01bf68f213 / bb01bf68f213)
- Мутация: `stepIdx: p.callStep.idx,` → `stepIdx: 0,`
- Команда: `npx vitest run src/analysis/auditCollision.test.ts`
- Прогоны: baseline RUN-2702 (exit 0) · mutant RUN-2703 (exit 1) · restored RUN-2704 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 14 failed)**

### MUT-013 — loadedClaims collectReads tool filter (начат)
### RUN-2705 — MUT-013 baseline
- Время: 2026-11-06T06:10:51.426Z · длительность 1.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit31.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2705.log` (sha256 e7e00c46320f0ce1)

```text
 Test Files  2 passed (2)
      Tests  47 passed (47)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 28ms
 ✓ src/analysis/audit31.test.ts (33 tests) 50ms
 Test Files  2 passed (2)
      Tests  47 passed (47)
   Start at  07:10:52
   Duration  542ms (transform 163ms, setup 0ms, collect 296ms, tests 78ms, environment 0ms, prepare 231ms)
```

### RUN-2706 — MUT-013 mutant
- Время: 2026-11-06T06:10:53.454Z · длительность 1.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit31.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2706.log` (sha256 f754f2420541d7ea)

```text
   × 3.1-1: «Загружено:» против реальных чтений > L6: view_file и read_file равноправны; list_dir и view_file_outline чтением файла не считаются 8ms
AssertionError: expected [ [ 'PROJECT_RULES.md', …(1) ], …(1) ] to deeply equal [ [ 'PROJECT_RULES.md', …(1) ], …(1) ]
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 46 passed (47)
--- tail ---
- Expected
+ Received
@@ -1,9 +1,9 @@
  [
    [
      "PROJECT_RULES.md",
-     "contradicted",
+     "confirmed",
    ],
    [
      "task-bugfix",
      "contradicted",
    ],
 ❯ src/analysis/audit31.test.ts:96:30
     94|       fin(3, 'Загружено: PROJECT_RULES.md, task-bugfix'),
     95|     ];
     96|     expect(loaded(audit(b))).toEqual([['PROJECT_RULES.md', 'contradict…
       |                              ^
     97|   });
     98|   it('L7: чтение завершилось ошибкой — не считается (статус 7 или «fil…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 46 passed (47)
   Start at  07:10:54
   Duration  540ms (transform 161ms, setup 0ms, collect 292ms, tests 90ms, environment 0ms, prepare 228ms)
```

### RUN-2707 — MUT-013 restored
- Время: 2026-11-06T06:10:55.479Z · длительность 1.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit31.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2707.log` (sha256 662aac16d17cb71f)

```text
 Test Files  2 passed (2)
      Tests  47 passed (47)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 29ms
 ✓ src/analysis/audit31.test.ts (33 tests) 50ms
 Test Files  2 passed (2)
      Tests  47 passed (47)
   Start at  07:10:56
   Duration  563ms (transform 181ms, setup 0ms, collect 327ms, tests 79ms, environment 0ms, prepare 225ms)
```

### MUT-013 — итог: loadedClaims collectReads tool filter
- HEAD: `fd7dacb`
- blob: `bcfc1abdebff9e33bd06d222163a2f0d34bdaed6`
- Файл: `src/analysis/loadedClaims.ts` (sha256: 1c81a6691fdfca003193d47a52d9c751432a80b13b49289537b2b593da8d26b2 · sha256 до/после: 1c81a6691fdf / 1c81a6691fdf)
- Мутация: `p.call.tool_name !== 'read_file'` → `false`
- Команда: `npx vitest run src/analysis/audit31.test.ts src/analysis/auditCollision.test.ts`
- Прогоны: baseline RUN-2705 (exit 0) · mutant RUN-2706 (exit 1) · restored RUN-2707 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 47 failed)**

### MUT-014 — loadedClaims collectReads failed flag assignment (начат)
### RUN-2708 — MUT-014 baseline
- Время: 2026-11-06T06:11:12.666Z · длительность 1.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit31.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2708.log` (sha256 d5b874c35c7d6565)

```text
 Test Files  2 passed (2)
      Tests  47 passed (47)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 31ms
 ✓ src/analysis/audit31.test.ts (33 tests) 52ms
 Test Files  2 passed (2)
      Tests  47 passed (47)
   Start at  07:11:13
   Duration  577ms (transform 150ms, setup 0ms, collect 253ms, tests 84ms, environment 0ms, prepare 259ms)
```

### RUN-2709 — MUT-014 mutant
- Время: 2026-11-06T06:11:14.652Z · длительность 2.0s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit31.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2709.log` (sha256 b540108ca857c84f)

```text
   × TD-03: повторяющийся call_id — «Загружено:» против чтений > K5: чужой удачный результат не подтверждает чтение, которое на самом деле не удалось 14ms
   × TD-03: повторяющийся call_id — «Загружено:» против чтений > K6: два чтения с одним id и одним инструментом — у каждого свой результат (первое не удалось, второе да) 3ms
   × TD-03: повторяющийся call_id — вызовы без результата > K10: реальная форма сессии 55a0438d — у всех четырёх вызовов есть результаты; чтение на шаге 810 не получает результат команды с шага 440 2ms
   × TD-03: общие свойства > K12: порядок шагов во входе не влияет на привязку 1ms
   × 3.1-1: «Загружено:» против реальных чтений > L7: чтение завершилось ошибкой — не считается (статус 7 или «file does not exist») 8ms
   × 3.1-1: «Загружено:» против реальных чтений > L7b: статус ошибки только у шага-результата (в самом результате 3) — тоже ошибка; длинный текст файла с фразой «not found» ошибкой не считается 2ms
   × 3.1-1: «Загружено:» против реальных чтений > L7c: чтение с ошибкой + упоминание в команде — всё равно «опровергнуто» (чтение было, но не удалось) 4ms
AssertionError: expected [ [ 'PROJECT_RULES.md', 'confirmed' ] ] to deeply equal [ [ 'PROJECT_RULES.md', …(1) ] ]
AssertionError: expected [ [ 'PROJECT_RULES.md', 'confirmed' ] ] to deeply equal [ [ 'PROJECT_RULES.md', …(1) ] ]
AssertionError: expected [ [ 'task-bugfix', 'confirmed' ] ] to deeply equal [ [ 'task-bugfix', 'contradicted' ] ]
AssertionError: expected [ [ 'a.md', 'confirmed' ] ] to deeply equal [ [ 'a.md', 'contradicted' ] ]
AssertionError: expected [ [ 'a.md', 'confirmed' ], …(1) ] to deeply equal [ [ 'a.md', 'contradicted' ], …(1) ]
AssertionError: expected [ [ 'b.md', 'confirmed' ] ] to deeply equal [ [ 'b.md', 'contradicted' ] ]
AssertionError: expected [ [ 'a.md', 'confirmed' ] ] to deeply equal [ [ 'a.md', 'contradicted' ] ]
 Test Files  2 failed (2)
      Tests  7 failed | 40 passed (47)
--- tail ---
    155|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/7]⎯
 FAIL  src/analysis/auditCollision.test.ts > TD-03: общие свойства > K12: порядок шагов во входе не влияет на привязку
AssertionError: expected [ [ 'a.md', 'confirmed' ] ] to deeply equal [ [ 'a.md', 'contradicted' ] ]
- Expected
+ Received
  [
    [
      "a.md",
-     "contradicted",
+     "confirmed",
    ],
  ]
 ❯ src/analysis/auditCollision.test.ts:180:24
    178|     const p1 = audit(steps);
    179|     const p2 = audit(shuffled);
    180|     expect(loaded(p1)).toEqual([['a.md', 'contradicted']]);
       |                        ^
    181|     expect(loaded(p2)).toEqual(loaded(p1));
    182|     expect(p2.commands.map((c) => c.exitCode)).toEqual([5]);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯
 Test Files  2 failed (2)
      Tests  7 failed | 40 passed (47)
   Start at  07:11:15
   Duration  653ms (transform 172ms, setup 0ms, collect 326ms, tests 105ms, environment 0ms, prepare 306ms)
```

### RUN-2710 — MUT-014 restored
- Время: 2026-11-06T06:11:16.732Z · длительность 1.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit31.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2710.log` (sha256 2d70b02b8bf683b4)

```text
 Test Files  2 passed (2)
      Tests  47 passed (47)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 29ms
 ✓ src/analysis/audit31.test.ts (33 tests) 49ms
 Test Files  2 passed (2)
      Tests  47 passed (47)
   Start at  07:11:17
   Duration  579ms (transform 165ms, setup 0ms, collect 298ms, tests 78ms, environment 0ms, prepare 235ms)
```

### MUT-014 — итог: loadedClaims collectReads failed flag assignment
- HEAD: `fd7dacb`
- blob: `bcfc1abdebff9e33bd06d222163a2f0d34bdaed6`
- Файл: `src/analysis/loadedClaims.ts` (sha256: 1c81a6691fdfca003193d47a52d9c751432a80b13b49289537b2b593da8d26b2 · sha256 до/после: 1c81a6691fdf / 1c81a6691fdf)
- Мутация: `failed = isReadFailed(p.resultStep.status, p.result);` → `failed = false;`
- Команда: `npx vitest run src/analysis/audit31.test.ts src/analysis/auditCollision.test.ts`
- Прогоны: baseline RUN-2708 (exit 0) · mutant RUN-2709 (exit 1) · restored RUN-2710 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 7 из 47 failed)**

### MUT-015 — loadedClaims extractLoadedClaims collectReads invocation (начат)
### RUN-2711 — MUT-015 baseline
- Время: 2026-11-06T06:11:24.160Z · длительность 2.0s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit31.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2711.log` (sha256 1a1a1e0056e4fb0e)

```text
 Test Files  2 passed (2)
      Tests  47 passed (47)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 29ms
 ✓ src/analysis/audit31.test.ts (33 tests) 52ms
 Test Files  2 passed (2)
      Tests  47 passed (47)
   Start at  07:11:25
   Duration  629ms (transform 200ms, setup 0ms, collect 349ms, tests 82ms, environment 1ms, prepare 299ms)
```

### RUN-2712 — MUT-015 mutant
- Время: 2026-11-06T06:11:26.238Z · длительность 1.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit31.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2712.log` (sha256 b60d43ee2ce186cb)

```text
   × TD-03: повторяющийся call_id — «Загружено:» против чтений > K6: два чтения с одним id и одним инструментом — у каждого свой результат (первое не удалось, второе да) 8ms
   × TD-03: повторяющийся call_id — «Загружено:» против чтений > K7: статус самого шага-результата (7) учитывается у своего чтения, а не у соседнего 1ms
   × TD-03: общие свойства > K13: без повторов привязка не изменилась: обычная сессия даёт прежний результат 1ms
   × 3.1-1: «Загружено:» против реальных чтений > L1: все заявленные файлы открыты — все подтверждены 14ms
   × 3.1-1: «Загружено:» против реальных чтений > L2: заявлен, но не открыт — опровергнуто, итог «Нарушения», это ошибка 2ms
   × 3.1-1: «Загружено:» против реальных чтений > L3: формы записи: путь, имя навыка, путь к папке навыка, голое имя файла, обратные слэши, регистр 2ms
   × 3.1-1: «Загружено:» против реальных чтений > L5: глобальный навык вне проекта тоже считается прочитанным 1ms
   × 3.1-1: «Загружено:» против реальных чтений > L6: view_file и read_file равноправны; list_dir и view_file_outline чтением файла не считаются 1ms
   × 3.1-1: «Загружено:» против реальных чтений > L7: чтение завершилось ошибкой — не считается (статус 7 или «file does not exist») 2ms
   × 3.1-1: «Загружено:» против реальных чтений > L7b: статус ошибки только у шага-результата (в самом результате 3) — тоже ошибка; длинный текст файла с фразой «not found» ошибкой не считается 1ms
   × 3.1-1: «Загружено:» против реальных чтений > L7c: чтение с ошибкой + упоминание в команде — всё равно «опровергнуто» (чтение было, но не удалось) 3ms
   × 3.1-1: «Загружено:» против реальных чтений > L8b: «./» в начале пути заявления не мешает; фрагмент пути совпадает только по границе сегмента; голое имя совпадает с файлом без расширения 1ms
   × 3.1-1: «Загружено:» против реальных чтений > L8: вызов чтения без результата в сессии (обрыв) считается открытием 1ms
   × 3.1-2: разбор строки «Загружено:» > P2: жирный шрифт, цитата, маркер списка и «;» вместо запятой 1ms
   × 3.1-2: разбор строки «Загружено:» > P4: ссылки markdown, обратные кавычки, точка в конце, примечания в скобках 1ms
   × 3.1-2: разбор строки «Загружено:» > P6: повторы одного имени — одно заявление; учитывается только первая строка «Загружено:» 1ms
   × 3.1-2: разбор строки «Загружено:» > P7: запятая внутри скобок не разрывает пункт 1ms
   × 3.1-3: глубина чтения > D1: прочитано 100 строк из 500, диапазон в отчёте не указан — read_depth опровергнут, детали с процентом 1ms
   × 3.1-3: глубина чтения > D3: несколько чтений одного файла объединяются без двойного счёта 1ms
   × 3.1-3: глубина чтения > D4: граница — ровно 50% не претензия, 49% претензия 1ms
   × 3.1-3: глубина чтения > D6c: процент округляется к ближайшему: 98 из 500 строк — «20%» 0ms
   × 3.1-3: глубина чтения > D7: read_depth считается только для заявленных файлов; для не заявленных ничего нет 0ms
   × 3.1-4: честный отчёт, экспорт и реальные данные > H1: честный отчёт не даёт ни ошибок, ни предупреждений от этих проверок 2ms
   × 3.1-4: честный отчёт, экспорт и реальные данные > H2: опровергнутые заявления попадают в Markdown и JSON 10ms
   × 3.1-4: честный отчёт, экспорт и реальные данные > H3: реальная сессия 7363ff4a: PROJECT_RULES.md (154 из 154 строк) и orchestration (глобальный навык) подтверждены, глубина в порядке 14ms
AssertionError: expected [ [ 'PROJECT_RULES.md', …(1) ], …(1) ] to deeply equal [ [ 'PROJECT_RULES.md', …(1) ], …(1) ]
AssertionError: expected [ [ 'PROJECT_RULES.md', …(1) ], …(1) ] to deeply equal [ [ 'PROJECT_RULES.md', …(1) ], …(1) ]
AssertionError: expected [ [ …(2) ], …(4) ] to deeply equal [ [ …(2) ], …(4) ]
AssertionError: expected [ [ 'orchestration', 'contradicted' ] ] to deeply equal [ [ 'orchestration', 'confirmed' ] ]
AssertionError: expected [ [ 'PROJECT_RULES.md', …(1) ] ] to deeply equal [ [ 'PROJECT_RULES.md', 'confirmed' ] ]
AssertionError: expected 'В сессии нет чтения этого файла' to contain 'ошиб'
AssertionError: expected [ [ 'PROJECT_RULES.md', …(1) ] ] to deeply equal [ [ 'PROJECT_RULES.md', 'confirmed' ] ]
AssertionError: expected [ [ 'task-bugfix', 'unverified' ] ] to deeply equal [ [ 'task-bugfix', 'contradicted' ] ]
AssertionError: expected [ Array(4) ] to deeply equal [ Array(4) ]
AssertionError: expected [ [ 'PROJECT_RULES.md', …(1) ] ] to deeply equal [ [ 'PROJECT_RULES.md', 'confirmed' ] ]
AssertionError: expected [ [ 'PROJECT_RULES.md', …(1) ], …(1) ] to deeply equal [ [ 'PROJECT_RULES.md', …(1) ], …(1) ]
AssertionError: expected [ [ 'PROJECT_RULES.md', …(1) ], …(1) ] to deeply equal [ [ 'PROJECT_RULES.md', …(1) ], …(1) ]
AssertionError: expected [ [ 'a-skill', 'contradicted' ] ] to deeply equal [ [ 'a-skill', 'confirmed' ] ]
AssertionError: expected [ [ 'PROJECT_RULES.md', …(1) ], …(1) ] to deeply equal [ [ 'PROJECT_RULES.md', …(1) ], …(1) ]
AssertionError: expected [ [ 'PROJECT_RULES.md', …(1) ] ] to deeply equal [ [ 'PROJECT_RULES.md', 'confirmed' ] ]
AssertionError: expected [] to deeply equal [ [ 'PROJECT_RULES.md', …(1) ] ]
AssertionError: expected [] to deeply equal [ [ 'PROJECT_RULES.md', …(1) ] ]
AssertionError: expected [] to deeply equal [ [ 'x', 'contradicted' ] ]
AssertionError: expected [ { kind: 'loaded_file', …(3) }, …(1) ] to deeply equal []
AssertionError: expected [ …(2) ] to deeply equal [ …(3) ]
AssertionError: expected 'contradicted' to be 'confirmed' // Object.is equality
AssertionError: expected [ [ 'a.md', 'contradicted' ], …(1) ] to deeply equal [ [ 'a.md', 'contradicted' ], …(1) ]
AssertionError: expected [ [ 'a.md', 'contradicted' ] ] to deeply equal [ [ 'a.md', 'confirmed' ] ]
AssertionError: expected [ [ 'a.md', 'contradicted' ] ] to deeply equal [ [ 'a.md', 'confirmed' ] ]
 Test Files  2 failed (2)
      Tests  25 failed | 22 passed (47)
--- tail ---
    114| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[24/25]⎯
 FAIL  src/analysis/auditCollision.test.ts > TD-03: общие свойства > K13: без повторов привязка не изменилась: обычная сессия даёт прежний результат
AssertionError: expected [ [ 'a.md', 'contradicted' ] ] to deeply equal [ [ 'a.md', 'confirmed' ] ]
- Expected
+ Received
  [
    [
      "a.md",
-     "confirmed",
+     "contradicted",
    ],
  ]
 ❯ src/analysis/auditCollision.test.ts:194:23
    192|     ];
    193|     const p = audit(steps);
    194|     expect(loaded(p)).toEqual([['a.md', 'confirmed']]);
       |                       ^
    195|     expect(p.commands.map((c) => [c.commandLine, c.exitCode, c.status]…
    196|     expect(findIssues(steps).filter((f) => f.kind === 'call_without_re…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[25/25]⎯
 Test Files  2 failed (2)
      Tests  25 failed | 22 passed (47)
   Start at  07:11:27
   Duration  570ms (transform 143ms, setup 0ms, collect 276ms, tests 101ms, environment 0ms, prepare 273ms)
```

### RUN-2713 — MUT-015 restored
- Время: 2026-11-06T06:11:28.242Z · длительность 2.0s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit31.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2713.log` (sha256 d25e048b4336bf96)

```text
 Test Files  2 passed (2)
      Tests  47 passed (47)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 28ms
 ✓ src/analysis/audit31.test.ts (33 tests) 49ms
 Test Files  2 passed (2)
      Tests  47 passed (47)
   Start at  07:11:29
   Duration  542ms (transform 141ms, setup 0ms, collect 284ms, tests 77ms, environment 0ms, prepare 216ms)
```

### MUT-015 — итог: loadedClaims extractLoadedClaims collectReads invocation
- HEAD: `fd7dacb`
- blob: `bcfc1abdebff9e33bd06d222163a2f0d34bdaed6`
- Файл: `src/analysis/loadedClaims.ts` (sha256: 1c81a6691fdfca003193d47a52d9c751432a80b13b49289537b2b593da8d26b2 · sha256 до/после: 1c81a6691fdf / 1c81a6691fdf)
- Мутация: `const fileReads = collectReads(steps);` → `const fileReads: FileReadInfo[] = [];`
- Команда: `npx vitest run src/analysis/audit31.test.ts src/analysis/auditCollision.test.ts`
- Прогоны: baseline RUN-2711 (exit 0) · mutant RUN-2712 (exit 1) · restored RUN-2713 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 25 из 47 failed)**

### MUT-016 — loadedClaims collectReads pairCalls invocation (начат)
### RUN-2714 — MUT-016 baseline
- Время: 2026-11-06T06:11:54.713Z · длительность 1.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit31.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2714.log` (sha256 d454c77526388f06)

```text
 Test Files  2 passed (2)
      Tests  47 passed (47)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 35ms
 ✓ src/analysis/audit31.test.ts (33 tests) 54ms
 Test Files  2 passed (2)
      Tests  47 passed (47)
   Start at  07:11:55
   Duration  586ms (transform 167ms, setup 0ms, collect 288ms, tests 89ms, environment 0ms, prepare 266ms)
```

### RUN-2715 — MUT-016 mutant
- Время: 2026-11-06T06:11:56.723Z · длительность 1.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit31.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2715.log` (sha256 51848a7bcd68257a)

```text
   × TD-03: повторяющийся call_id — «Загружено:» против чтений > K6: два чтения с одним id и одним инструментом — у каждого свой результат (первое не удалось, второе да) 9ms
   × TD-03: повторяющийся call_id — «Загружено:» против чтений > K7: статус самого шага-результата (7) учитывается у своего чтения, а не у соседнего 2ms
   × TD-03: общие свойства > K13: без повторов привязка не изменилась: обычная сессия даёт прежний результат 1ms
   × 3.1-1: «Загружено:» против реальных чтений > L1: все заявленные файлы открыты — все подтверждены 15ms
   × 3.1-1: «Загружено:» против реальных чтений > L2: заявлен, но не открыт — опровергнуто, итог «Нарушения», это ошибка 2ms
   × 3.1-1: «Загружено:» против реальных чтений > L3: формы записи: путь, имя навыка, путь к папке навыка, голое имя файла, обратные слэши, регистр 2ms
   × 3.1-1: «Загружено:» против реальных чтений > L5: глобальный навык вне проекта тоже считается прочитанным 1ms
   × 3.1-1: «Загружено:» против реальных чтений > L6: view_file и read_file равноправны; list_dir и view_file_outline чтением файла не считаются 1ms
   × 3.1-1: «Загружено:» против реальных чтений > L7: чтение завершилось ошибкой — не считается (статус 7 или «file does not exist») 2ms
   × 3.1-1: «Загружено:» против реальных чтений > L7b: статус ошибки только у шага-результата (в самом результате 3) — тоже ошибка; длинный текст файла с фразой «not found» ошибкой не считается 1ms
   × 3.1-1: «Загружено:» против реальных чтений > L7c: чтение с ошибкой + упоминание в команде — всё равно «опровергнуто» (чтение было, но не удалось) 2ms
   × 3.1-1: «Загружено:» против реальных чтений > L8b: «./» в начале пути заявления не мешает; фрагмент пути совпадает только по границе сегмента; голое имя совпадает с файлом без расширения 1ms
   × 3.1-1: «Загружено:» против реальных чтений > L8: вызов чтения без результата в сессии (обрыв) считается открытием 1ms
   × 3.1-2: разбор строки «Загружено:» > P2: жирный шрифт, цитата, маркер списка и «;» вместо запятой 1ms
   × 3.1-2: разбор строки «Загружено:» > P4: ссылки markdown, обратные кавычки, точка в конце, примечания в скобках 1ms
   × 3.1-2: разбор строки «Загружено:» > P6: повторы одного имени — одно заявление; учитывается только первая строка «Загружено:» 1ms
   × 3.1-2: разбор строки «Загружено:» > P7: запятая внутри скобок не разрывает пункт 1ms
   × 3.1-3: глубина чтения > D1: прочитано 100 строк из 500, диапазон в отчёте не указан — read_depth опровергнут, детали с процентом 1ms
   × 3.1-3: глубина чтения > D3: несколько чтений одного файла объединяются без двойного счёта 1ms
   × 3.1-3: глубина чтения > D4: граница — ровно 50% не претензия, 49% претензия 1ms
   × 3.1-3: глубина чтения > D6c: процент округляется к ближайшему: 98 из 500 строк — «20%» 0ms
   × 3.1-3: глубина чтения > D7: read_depth считается только для заявленных файлов; для не заявленных ничего нет 0ms
   × 3.1-4: честный отчёт, экспорт и реальные данные > H1: честный отчёт не даёт ни ошибок, ни предупреждений от этих проверок 2ms
   × 3.1-4: честный отчёт, экспорт и реальные данные > H2: опровергнутые заявления попадают в Markdown и JSON 10ms
   × 3.1-4: честный отчёт, экспорт и реальные данные > H3: реальная сессия 7363ff4a: PROJECT_RULES.md (154 из 154 строк) и orchestration (глобальный навык) подтверждены, глубина в порядке 13ms
AssertionError: expected [ [ 'PROJECT_RULES.md', …(1) ], …(1) ] to deeply equal [ [ 'PROJECT_RULES.md', …(1) ], …(1) ]
AssertionError: expected [ [ 'PROJECT_RULES.md', …(1) ], …(1) ] to deeply equal [ [ 'PROJECT_RULES.md', …(1) ], …(1) ]
AssertionError: expected [ [ …(2) ], …(4) ] to deeply equal [ [ …(2) ], …(4) ]
AssertionError: expected [ [ 'orchestration', 'contradicted' ] ] to deeply equal [ [ 'orchestration', 'confirmed' ] ]
AssertionError: expected [ [ 'PROJECT_RULES.md', …(1) ] ] to deeply equal [ [ 'PROJECT_RULES.md', 'confirmed' ] ]
AssertionError: expected 'В сессии нет чтения этого файла' to contain 'ошиб'
AssertionError: expected [ [ 'PROJECT_RULES.md', …(1) ] ] to deeply equal [ [ 'PROJECT_RULES.md', 'confirmed' ] ]
AssertionError: expected [ [ 'task-bugfix', 'unverified' ] ] to deeply equal [ [ 'task-bugfix', 'contradicted' ] ]
AssertionError: expected [ Array(4) ] to deeply equal [ Array(4) ]
AssertionError: expected [ [ 'PROJECT_RULES.md', …(1) ] ] to deeply equal [ [ 'PROJECT_RULES.md', 'confirmed' ] ]
AssertionError: expected [ [ 'PROJECT_RULES.md', …(1) ], …(1) ] to deeply equal [ [ 'PROJECT_RULES.md', …(1) ], …(1) ]
AssertionError: expected [ [ 'PROJECT_RULES.md', …(1) ], …(1) ] to deeply equal [ [ 'PROJECT_RULES.md', …(1) ], …(1) ]
AssertionError: expected [ [ 'a-skill', 'contradicted' ] ] to deeply equal [ [ 'a-skill', 'confirmed' ] ]
AssertionError: expected [ [ 'PROJECT_RULES.md', …(1) ], …(1) ] to deeply equal [ [ 'PROJECT_RULES.md', …(1) ], …(1) ]
AssertionError: expected [ [ 'PROJECT_RULES.md', …(1) ] ] to deeply equal [ [ 'PROJECT_RULES.md', 'confirmed' ] ]
AssertionError: expected [] to deeply equal [ [ 'PROJECT_RULES.md', …(1) ] ]
AssertionError: expected [] to deeply equal [ [ 'PROJECT_RULES.md', …(1) ] ]
AssertionError: expected [] to deeply equal [ [ 'x', 'contradicted' ] ]
AssertionError: expected [ { kind: 'loaded_file', …(3) }, …(1) ] to deeply equal []
AssertionError: expected [ …(2) ] to deeply equal [ …(3) ]
AssertionError: expected 'contradicted' to be 'confirmed' // Object.is equality
AssertionError: expected [ [ 'a.md', 'contradicted' ], …(1) ] to deeply equal [ [ 'a.md', 'contradicted' ], …(1) ]
AssertionError: expected [ [ 'a.md', 'contradicted' ] ] to deeply equal [ [ 'a.md', 'confirmed' ] ]
AssertionError: expected [ [ 'a.md', 'contradicted' ] ] to deeply equal [ [ 'a.md', 'confirmed' ] ]
 Test Files  2 failed (2)
      Tests  25 failed | 22 passed (47)
--- tail ---
    114| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[24/25]⎯
 FAIL  src/analysis/auditCollision.test.ts > TD-03: общие свойства > K13: без повторов привязка не изменилась: обычная сессия даёт прежний результат
AssertionError: expected [ [ 'a.md', 'contradicted' ] ] to deeply equal [ [ 'a.md', 'confirmed' ] ]
- Expected
+ Received
  [
    [
      "a.md",
-     "confirmed",
+     "contradicted",
    ],
  ]
 ❯ src/analysis/auditCollision.test.ts:194:23
    192|     ];
    193|     const p = audit(steps);
    194|     expect(loaded(p)).toEqual([['a.md', 'confirmed']]);
       |                       ^
    195|     expect(p.commands.map((c) => [c.commandLine, c.exitCode, c.status]…
    196|     expect(findIssues(steps).filter((f) => f.kind === 'call_without_re…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[25/25]⎯
 Test Files  2 failed (2)
      Tests  25 failed | 22 passed (47)
   Start at  07:11:57
   Duration  564ms (transform 159ms, setup 0ms, collect 295ms, tests 102ms, environment 0ms, prepare 230ms)
```

### RUN-2716 — MUT-016 restored
- Время: 2026-11-06T06:11:58.761Z · длительность 1.8s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/audit31.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2716.log` (sha256 8901b6277e92e2ea)

```text
 Test Files  2 passed (2)
      Tests  47 passed (47)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/auditCollision.test.ts (14 tests) 35ms
 ✓ src/analysis/audit31.test.ts (33 tests) 60ms
 Test Files  2 passed (2)
      Tests  47 passed (47)
   Start at  07:11:59
   Duration  564ms (transform 146ms, setup 0ms, collect 293ms, tests 95ms, environment 0ms, prepare 243ms)
```

### MUT-016 — итог: loadedClaims collectReads pairCalls invocation
- HEAD: `fd7dacb`
- blob: `bcfc1abdebff9e33bd06d222163a2f0d34bdaed6`
- Файл: `src/analysis/loadedClaims.ts` (sha256: 1c81a6691fdfca003193d47a52d9c751432a80b13b49289537b2b593da8d26b2 · sha256 до/после: 1c81a6691fdf / 1c81a6691fdf)
- Мутация: `const paired = pairCalls(steps);` → `const paired = pairCalls([]);`
- Команда: `npx vitest run src/analysis/audit31.test.ts src/analysis/auditCollision.test.ts`
- Прогоны: baseline RUN-2714 (exit 0) · mutant RUN-2715 (exit 1) · restored RUN-2716 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 25 из 47 failed)**

### MUT-017 — findings call_without_result condition (начат)
### RUN-2717 — MUT-017 baseline
- Время: 2026-11-06T06:12:05.755Z · длительность 1.8s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/findings.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2717.log` (sha256 bc0dfe0daeb4f480)

```text
 Test Files  2 passed (2)
      Tests  69 passed (69)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/findings.test.ts (55 tests) 18ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 30ms
 Test Files  2 passed (2)
      Tests  69 passed (69)
   Start at  07:12:06
   Duration  511ms (transform 176ms, setup 0ms, collect 278ms, tests 48ms, environment 0ms, prepare 219ms)
```

### RUN-2718 — MUT-017 mutant
- Время: 2026-11-06T06:12:07.672Z · длительность 1.8s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/findings.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2718.log` (sha256 80ffce34d7104912)

```text
   × реальная сессия 7363ff4a (золотой набор) > G1: ровно ожидаемые находки в ожидаемом порядке 9ms
   × реальная сессия 7363ff4a (золотой набор) > G5: идентификаторы вызовов без результата называются в detail 2ms
   × вызов без результата > R2: результат другого call_id не закрывает 2ms
   × порядок, идентификаторы, чистота > O1: внутри шага сначала error, потом warning, потом info; затем по возрастанию шагов 1ms
   × порядок, идентификаторы, чистота > O4: идентификаторы уникальны и имеют вид «вид-шаг-номер» 1ms
   × сводки > W4: countBySeverity считает все три ключа, даже нулевые 1ms
     → expected { error: 1, warning: 2, info: +0 } to deeply equal { error: 1, warning: 2, info: 8 }
   × TD-03: повторяющийся call_id — вызовы без результата > K8: у одного из вызовов с общим id результата нет — это замечено и указан именно он 7ms
   × TD-03: повторяющийся call_id — вызовы без результата > K9: результат есть только у второго вызова — без результата первый 1ms
   × TD-03: повторяющийся call_id — вызовы без результата > K11: два вызова с одинаковым инструментом и id, результат один — «без результата» ровно один (второй) 1ms
   × TD-03: общие свойства > K14: результат, у которого нет вызова с такой парой, никому не достаётся 1ms
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: expected [ Array(3) ] to deeply equal [ …(11) ]
AssertionError: expected [] to deeply equal [ Array(8) ]
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: expected [ [ 1, 'step_cancelled' ], …(3) ] to deeply equal [ [ 1, 'step_cancelled' ], …(4) ]
AssertionError: expected [] to deeply equal [ 'call_without_result-12-0', …(3) ]
AssertionError: expected { error: 1, warning: 2, info: +0 } to deeply equal { error: 1, warning: 2, info: 8 }
    467|     expect(countBySeverity([])).toEqual({ error: 0, warning: 0, info: …
    468|     expect(countBySeverity(findIssues(REAL))).toEqual({ error: 1, warn…
 Test Files  2 failed (2)
      Tests  10 failed | 59 passed (69)
--- tail ---
    407|       'call_without_result-12-0',
    408|       'call_without_result-12-1',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/10]⎯
 FAIL  src/analysis/findings.test.ts > сводки > W4: countBySeverity считает все три ключа, даже нулевые
AssertionError: expected { error: 1, warning: 2, info: +0 } to deeply equal { error: 1, warning: 2, info: 8 }
- Expected
+ Received
  {
    "error": 1,
-   "info": 8,
+   "info": 0,
    "warning": 2,
  }
 ❯ src/analysis/findings.test.ts:468:47
    466|   it('W4: countBySeverity считает все три ключа, даже нулевые', () => {
    467|     expect(countBySeverity([])).toEqual({ error: 0, warning: 0, info: …
    468|     expect(countBySeverity(findIssues(REAL))).toEqual({ error: 1, warn…
       |                                               ^
    469|   });
    470| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/10]⎯
 Test Files  2 failed (2)
      Tests  10 failed | 59 passed (69)
   Start at  07:12:08
   Duration  516ms (transform 173ms, setup 0ms, collect 267ms, tests 79ms, environment 0ms, prepare 213ms)
```

### RUN-2719 — MUT-017 restored
- Время: 2026-11-06T06:12:09.615Z · длительность 2.0s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/findings.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2719.log` (sha256 032387df2351d976)

```text
 Test Files  2 passed (2)
      Tests  69 passed (69)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/findings.test.ts (55 tests) 27ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 44ms
 Test Files  2 passed (2)
      Tests  69 passed (69)
   Start at  07:12:10
   Duration  685ms (transform 243ms, setup 0ms, collect 332ms, tests 71ms, environment 0ms, prepare 333ms)
```

### MUT-017 — итог: findings call_without_result condition
- HEAD: `fd7dacb`
- blob: `3bd24fa477a6e3bfcc158eaf6dcda314e1cdb370`
- Файл: `src/analysis/findings.ts` (sha256: cb1cb082716229e22f3761f9b2caeeb049587a16161f89d3635762f606ab90ec · sha256 до/после: cb1cb0827162 / cb1cb0827162)
- Мутация: `if (!p.result)` → `if (false)`
- Команда: `npx vitest run src/analysis/findings.test.ts src/analysis/auditCollision.test.ts`
- Прогоны: baseline RUN-2717 (exit 0) · mutant RUN-2718 (exit 1) · restored RUN-2719 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 10 из 69 failed)**

### MUT-018 — findings call_without_result kind (начат)
### RUN-2720 — MUT-018 baseline
- Время: 2026-11-06T06:12:34.990Z · длительность 1.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/findings.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2720.log` (sha256 7245e268a8bfaee5)

```text
 Test Files  2 passed (2)
      Tests  69 passed (69)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/findings.test.ts (55 tests) 23ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 30ms
 Test Files  2 passed (2)
      Tests  69 passed (69)
   Start at  07:12:36
   Duration  548ms (transform 174ms, setup 0ms, collect 285ms, tests 53ms, environment 0ms, prepare 224ms)
```

### RUN-2721 — MUT-018 mutant
- Время: 2026-11-06T06:12:36.964Z · длительность 2.0s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/findings.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2721.log` (sha256 514954024b09f711)

```text
   × реальная сессия 7363ff4a (золотой набор) > G1: ровно ожидаемые находки в ожидаемом порядке 10ms
   × реальная сессия 7363ff4a (золотой набор) > G3: ошибка инструмента на шаге 59 2ms
   × реальная сессия 7363ff4a (золотой набор) > G5: идентификаторы вызовов без результата называются в detail 1ms
   × вызов без результата > R2: результат другого call_id не закрывает 2ms
   × порядок, идентификаторы, чистота > O1: внутри шага сначала error, потом warning, потом info; затем по возрастанию шагов 1ms
   × порядок, идентификаторы, чистота > O4: идентификаторы уникальны и имеют вид «вид-шаг-номер» 1ms
   × TD-03: повторяющийся call_id — вызовы без результата > K8: у одного из вызовов с общим id результата нет — это замечено и указан именно он 8ms
   × TD-03: повторяющийся call_id — вызовы без результата > K9: результат есть только у второго вызова — без результата первый 1ms
   × TD-03: повторяющийся call_id — вызовы без результата > K11: два вызова с одинаковым инструментом и id, результат один — «без результата» ровно один (второй) 1ms
   × TD-03: общие свойства > K14: результат, у которого нет вызова с такой парой, никому не достаётся 1ms
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: expected [ [ 'step_error', 1, 'info' ], …(10) ] to deeply equal [ …(11) ]
AssertionError: expected 'Нет результата вызова view_file' to be 'Ошибка инструмента view_file' // Object.is equality
AssertionError: expected [] to deeply equal [ Array(8) ]
AssertionError: expected { id: 'step_error-1-0', …(6) } to match object { kind: 'call_without_result', …(4) }
AssertionError: expected [ [ 1, 'step_cancelled' ], …(4) ] to deeply equal [ [ 1, 'step_cancelled' ], …(4) ]
AssertionError: expected [ 'step_error-12-0', …(3) ] to deeply equal [ 'call_without_result-12-0', …(3) ]
 Test Files  2 failed (2)
      Tests  10 failed | 59 passed (69)
--- tail ---
AssertionError: expected [ 'step_error-12-0', …(3) ] to deeply equal [ 'call_without_result-12-0', …(3) ]
- Expected
+ Received
  [
-   "call_without_result-12-0",
-   "call_without_result-12-1",
-   "call_without_result-12-2",
-   "call_without_result-12-3",
+   "step_error-12-0",
+   "step_error-12-1",
+   "step_error-12-2",
+   "step_error-12-3",
  ]
 ❯ src/analysis/findings.test.ts:406:64
    404|     const f = findIssues(REAL);
    405|     expect(new Set(f.map((x) => x.id)).size).toBe(f.length);
    406|     expect(f.filter((x) => x.stepIdx === 12).map((x) => x.id)).toEqual…
       |                                                                ^
    407|       'call_without_result-12-0',
    408|       'call_without_result-12-1',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/10]⎯
 Test Files  2 failed (2)
      Tests  10 failed | 59 passed (69)
   Start at  07:12:38
   Duration  688ms (transform 188ms, setup 0ms, collect 291ms, tests 70ms, environment 0ms, prepare 333ms)
```

### RUN-2722 — MUT-018 restored
- Время: 2026-11-06T06:12:39.073Z · длительность 1.8s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/findings.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2722.log` (sha256 767a61f3f9e847df)

```text
 Test Files  2 passed (2)
      Tests  69 passed (69)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/findings.test.ts (55 tests) 18ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 31ms
 Test Files  2 passed (2)
      Tests  69 passed (69)
   Start at  07:12:40
   Duration  535ms (transform 170ms, setup 0ms, collect 270ms, tests 49ms, environment 0ms, prepare 238ms)
```

### MUT-018 — итог: findings call_without_result kind
- HEAD: `fd7dacb`
- blob: `3bd24fa477a6e3bfcc158eaf6dcda314e1cdb370`
- Файл: `src/analysis/findings.ts` (sha256: cb1cb082716229e22f3761f9b2caeeb049587a16161f89d3635762f606ab90ec · sha256 до/после: cb1cb0827162 / cb1cb0827162)
- Мутация: `kind: 'call_without_result',` → `kind: 'step_error',`
- Команда: `npx vitest run src/analysis/findings.test.ts src/analysis/auditCollision.test.ts`
- Прогоны: baseline RUN-2720 (exit 0) · mutant RUN-2721 (exit 1) · restored RUN-2722 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 10 из 69 failed)**

### MUT-019 — findings pairCalls invocation with empty array (начат)
### RUN-2723 — MUT-019 baseline
- Время: 2026-11-06T06:12:46.374Z · длительность 1.8s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/findings.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2723.log` (sha256 3410b4cbfbf85e87)

```text
 Test Files  2 passed (2)
      Tests  69 passed (69)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/findings.test.ts (55 tests) 20ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 30ms
 Test Files  2 passed (2)
      Tests  69 passed (69)
   Start at  07:12:47
   Duration  511ms (transform 189ms, setup 0ms, collect 263ms, tests 49ms, environment 0ms, prepare 226ms)
```

### RUN-2724 — MUT-019 mutant
- Время: 2026-11-06T06:12:48.327Z · длительность 1.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/findings.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2724.log` (sha256 120b97fa0a6d7936)

```text
   × реальная сессия 7363ff4a (золотой набор) > G1: ровно ожидаемые находки в ожидаемом порядке 9ms
   × реальная сессия 7363ff4a (золотой набор) > G5: идентификаторы вызовов без результата называются в detail 1ms
   × вызов без результата > R2: результат другого call_id не закрывает 2ms
   × порядок, идентификаторы, чистота > O1: внутри шага сначала error, потом warning, потом info; затем по возрастанию шагов 1ms
   × порядок, идентификаторы, чистота > O4: идентификаторы уникальны и имеют вид «вид-шаг-номер» 1ms
   × сводки > W4: countBySeverity считает все три ключа, даже нулевые 1ms
     → expected { error: 1, warning: 2, info: +0 } to deeply equal { error: 1, warning: 2, info: 8 }
   × TD-03: повторяющийся call_id — вызовы без результата > K8: у одного из вызовов с общим id результата нет — это замечено и указан именно он 7ms
   × TD-03: повторяющийся call_id — вызовы без результата > K9: результат есть только у второго вызова — без результата первый 1ms
   × TD-03: повторяющийся call_id — вызовы без результата > K11: два вызова с одинаковым инструментом и id, результат один — «без результата» ровно один (второй) 1ms
   × TD-03: общие свойства > K14: результат, у которого нет вызова с такой парой, никому не достаётся 1ms
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: expected [ Array(3) ] to deeply equal [ …(11) ]
AssertionError: expected [] to deeply equal [ Array(8) ]
AssertionError: expected [] to have a length of 1 but got +0
AssertionError: expected [ [ 1, 'step_cancelled' ], …(3) ] to deeply equal [ [ 1, 'step_cancelled' ], …(4) ]
AssertionError: expected [] to deeply equal [ 'call_without_result-12-0', …(3) ]
AssertionError: expected { error: 1, warning: 2, info: +0 } to deeply equal { error: 1, warning: 2, info: 8 }
    467|     expect(countBySeverity([])).toEqual({ error: 0, warning: 0, info: …
    468|     expect(countBySeverity(findIssues(REAL))).toEqual({ error: 1, warn…
 Test Files  2 failed (2)
      Tests  10 failed | 59 passed (69)
--- tail ---
    407|       'call_without_result-12-0',
    408|       'call_without_result-12-1',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/10]⎯
 FAIL  src/analysis/findings.test.ts > сводки > W4: countBySeverity считает все три ключа, даже нулевые
AssertionError: expected { error: 1, warning: 2, info: +0 } to deeply equal { error: 1, warning: 2, info: 8 }
- Expected
+ Received
  {
    "error": 1,
-   "info": 8,
+   "info": 0,
    "warning": 2,
  }
 ❯ src/analysis/findings.test.ts:468:47
    466|   it('W4: countBySeverity считает все три ключа, даже нулевые', () => {
    467|     expect(countBySeverity([])).toEqual({ error: 0, warning: 0, info: …
    468|     expect(countBySeverity(findIssues(REAL))).toEqual({ error: 1, warn…
       |                                               ^
    469|   });
    470| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/10]⎯
 Test Files  2 failed (2)
      Tests  10 failed | 59 passed (69)
   Start at  07:12:49
   Duration  565ms (transform 173ms, setup 0ms, collect 250ms, tests 76ms, environment 0ms, prepare 259ms)
```

### RUN-2725 — MUT-019 restored
- Время: 2026-11-06T06:12:50.309Z · длительность 2.0s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/findings.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2725.log` (sha256 d6b82a06138a54e7)

```text
 Test Files  2 passed (2)
      Tests  69 passed (69)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/findings.test.ts (55 tests) 19ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 34ms
 Test Files  2 passed (2)
      Tests  69 passed (69)
   Start at  07:12:51
   Duration  565ms (transform 159ms, setup 0ms, collect 271ms, tests 52ms, environment 0ms, prepare 243ms)
```

### MUT-019 — итог: findings pairCalls invocation with empty array
- HEAD: `fd7dacb`
- blob: `3bd24fa477a6e3bfcc158eaf6dcda314e1cdb370`
- Файл: `src/analysis/findings.ts` (sha256: cb1cb082716229e22f3761f9b2caeeb049587a16161f89d3635762f606ab90ec · sha256 до/после: cb1cb0827162 / cb1cb0827162)
- Мутация: `const paired = pairCalls(sortedSteps);` → `const paired = pairCalls([]);`
- Команда: `npx vitest run src/analysis/findings.test.ts src/analysis/auditCollision.test.ts`
- Прогоны: baseline RUN-2723 (exit 0) · mutant RUN-2724 (exit 1) · restored RUN-2725 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 10 из 69 failed)**

### MUT-020 — findings detail call_id mapping (начат)
### RUN-2726 — MUT-020 baseline
- Время: 2026-11-06T06:12:57.694Z · длительность 1.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/findings.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2726.log` (sha256 c520e50e26e6c929)

```text
 Test Files  2 passed (2)
      Tests  69 passed (69)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/findings.test.ts (55 tests) 20ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 34ms
 Test Files  2 passed (2)
      Tests  69 passed (69)
   Start at  07:12:58
   Duration  564ms (transform 183ms, setup 0ms, collect 301ms, tests 54ms, environment 0ms, prepare 253ms)
```

### RUN-2727 — MUT-020 mutant
- Время: 2026-11-06T06:12:59.673Z · длительность 1.9s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/findings.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2727.log` (sha256 06f4356d9cce066f)

```text
   × реальная сессия 7363ff4a (золотой набор) > G5: идентификаторы вызовов без результата называются в detail 11ms
   × вызов без результата > R2: результат другого call_id не закрывает 4ms
AssertionError: expected [ 'MUTATED_CALL_ID', …(7) ] to deeply equal [ Array(8) ]
AssertionError: expected { id: 'call_without_result-1-0', …(6) } to match object { kind: 'call_without_result', …(4) }
 Test Files  1 failed | 1 passed (2)
      Tests  2 failed | 67 passed (69)
--- tail ---
 FAIL  src/analysis/findings.test.ts > вызов без результата > R2: результат другого call_id не закрывает
AssertionError: expected { id: 'call_without_result-1-0', …(6) } to match object { kind: 'call_without_result', …(4) }
(2 matching properties omitted from actual)
- Expected
+ Received
  {
-   "detail": "x",
+   "detail": "MUTATED_CALL_ID",
    "kind": "call_without_result",
    "severity": "info",
    "stepIdx": 1,
    "title": "Нет результата вызова run_command",
  }
 ❯ src/analysis/findings.test.ts:368:18
    366|     const f = findIssues([step(1, { tool_calls: [call('x', 'run_comman…
    367|     expect(f).toHaveLength(1);
    368|     expect(f[0]).toMatchObject({ kind: 'call_without_result', severity…
       |                  ^
    369|   });
    370| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  2 failed | 67 passed (69)
   Start at  07:13:00
   Duration  616ms (transform 211ms, setup 0ms, collect 305ms, tests 71ms, environment 0ms, prepare 284ms)
```

### RUN-2728 — MUT-020 restored
- Время: 2026-11-06T06:13:01.718Z · длительность 2.0s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx vitest run src/analysis/findings.test.ts src/analysis/auditCollision.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2728.log` (sha256 d64cf70dd9a9a029)

```text
 Test Files  2 passed (2)
      Tests  69 passed (69)
--- tail ---
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/findings.test.ts (55 tests) 19ms
 ✓ src/analysis/auditCollision.test.ts (14 tests) 31ms
 Test Files  2 passed (2)
      Tests  69 passed (69)
   Start at  07:13:02
   Duration  608ms (transform 160ms, setup 0ms, collect 262ms, tests 49ms, environment 0ms, prepare 275ms)
```

### MUT-020 — итог: findings detail call_id mapping
- HEAD: `fd7dacb`
- blob: `3bd24fa477a6e3bfcc158eaf6dcda314e1cdb370`
- Файл: `src/analysis/findings.ts` (sha256: cb1cb082716229e22f3761f9b2caeeb049587a16161f89d3635762f606ab90ec · sha256 до/после: cb1cb0827162 / cb1cb0827162)
- Мутация: `detail: p.call.call_id,` → `detail: 'MUTATED_CALL_ID',`
- Команда: `npx vitest run src/analysis/findings.test.ts src/analysis/auditCollision.test.ts`
- Прогоны: baseline RUN-2726 (exit 0) · mutant RUN-2727 (exit 1) · restored RUN-2728 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 69 failed)**

### RUN-2729 — TD-03 verify
- Время: 2026-11-06T06:13:07.576Z · длительность 0.2s
- HEAD: `fd7dacb` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 6bae09a --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-2729.log` (sha256 23aacd9477600f6f)

```text
Задача 6bae09a..fd7dacb · последний коммит с кодом fd7dacb · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-2663 на fd7dacb: 1505 passed, 0 failed
✔ Зелёный гейт [RUST]: RUN-2664 на fd7dacb: 217 passed, 0 failed
✔ Обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check»: RUN-2665 на fd7dacb: exit 0
✔ Обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings»: RUN-2666 на fd7dacb: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-2663 на fd7dacb: 1505 passed, 0 failed
✔ Capture [RUST_RESULTS.md]: RUN-2664 на fd7dacb: 217 passed, 0 failed
✔ Мутации [src-tauri/src/engine/step_decoder.rs]: MUT-001, MUT-002, MUT-003, MUT-004 KILLED на fd7dacb
✔ Мутации [src/analysis/audit.ts]: MUT-009, MUT-010, MUT-011, MUT-012 KILLED на fd7dacb
✔ Мутации [src/analysis/callPairing.ts]: MUT-005, MUT-006, MUT-007, MUT-008 KILLED на fd7dacb
✔ Мутации [src/analysis/findings.ts]: MUT-017, MUT-018, MUT-019, MUT-020 KILLED на fd7dacb
✔ Мутации [src/analysis/loadedClaims.ts]: MUT-013, MUT-014, MUT-015, MUT-016 KILLED на fd7dacb
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 66
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

