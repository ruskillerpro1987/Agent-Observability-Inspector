# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-12T05:34:36.051Z, HEAD `bbbfa20`

### RUN-3674 — baseline cargo test
- Время: 2026-11-12T05:34:55.101Z · длительность 8.1s
- HEAD: `bbbfa20` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3674.log` (sha256 06c65b07cb44bad2)

```text
test result: ok. 35 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.20s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 1.03s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.19s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.58s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 24 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test decode_steps_wraps_wire_errors_in_model_and_result_fields ... ok
test parse_run_command_exit_cases ... ok
test parse_view_file_range_cases ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test result: ok. 24 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
     Running tests\step_decoder_test.rs (src-tauri\target\debug\deps\step_decoder_test-0ad657f59999f838.exe)
running 14 tests
test step_decoder_detects_mismatch_between_call_and_result ... ok
test step_decoder_keeps_unknown_tools_and_ignores_other_step_types ... ok
test step_decoder_pairs_by_call_id_not_by_position ... ok
test step_decoder_duplicate_ids_are_errors ... ok
test step_decoder_error_display_exact ... ok
test step_decoder_orphan_result_is_an_error ... ok
test step_decoder_reports_missing_and_empty_required_fields ... ok
test step_decoder_validates_arguments_json ... ok
test step_decoder_multi_call_steps_pair_results_by_call_id ... ok
test step_decoder_wraps_wire_errors_with_context ... ok
test step_decoder_unpaired_call_has_no_result ... ok
test step_decoder_real_session_without_some_result_steps_reports_none ... ok
test step_decoder_matches_golden_for_every_real_fixture ... ok
test step_decoder_root_file_calls_have_exact_paths_and_ranges ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-3675 — baseline npm test
- Время: 2026-11-12T05:36:30.252Z · длительность 108.0s
- HEAD: `bbbfa20` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3675.log` (sha256 f02584b2d90de278)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  384ms
 Test Files  90 passed (90)
      Tests  2143 passed (2143)
--- tail ---
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  3194ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2603ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1787ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  3009ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  1244ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  5349ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2748ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  1039ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  3129ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  4667ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1337ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  1414ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  4598ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  4864ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  4464ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  4464ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  1133ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  724ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  896ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  448ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  619ms
 Test Files  90 passed (90)
      Tests  2143 passed (2143)
   Start at  06:36:31
   Duration  106.63s (transform 9.69s, setup 0ms, collect 27.74s, tests 237.59s, environment 65.16s, prepare 19.66s)
```

### RUN-3676 — generate timetravel golden
- Время: 2026-11-12T05:47:17.745Z · длительность 3.7s
- HEAD: `bbbfa20` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 5
- Команда: `cargo run --manifest-path src-tauri/Cargo.toml --example gen_timetravel_golden`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3676.log` (sha256 eb2162dd8c9ef350)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 3.60s
     Running `src-tauri\target\debug\examples\gen_timetravel_golden.exe`
Wrote F:\AI\Antigravity\tests/fixtures/timetravel_snapshot_golden.json (48126 bytes, 2 elements)
```

### RUN-3677 — typecheck on stubs and tests
- Время: 2026-11-12T05:49:50.773Z · длительность 5.1s
- HEAD: `bbbfa20` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 10
- Команда: `npm run typecheck`
- Код выхода: **2**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3677.log` (sha256 9efce3389a6df566)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
tests/timetravel_contract.test.ts(46,42): error TS7006: Parameter 'conflict' implicitly has an 'any' type.
```

### RUN-3678 — typecheck on stubs and tests
- Время: 2026-11-12T05:50:09.239Z · длительность 5.0s
- HEAD: `bbbfa20` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 10
- Команда: `npm run typecheck`
- Код выхода: **2**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3678.log` (sha256 ed0e71a766d53ff1)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
tests/timetravel_contract.test.ts(47,7): error TS2322: Type '({ cascade_id: string; step_count: number; first_idx: number; last_idx: number; snapshot: { step_idx: number; files: { "c:/users/admin/.gemini/antigravity/brain/7363ff4a-5f34-40b5-85c8-0b899c254816/testing_plan.md": { ...; }; ... 11 more ...; "f:/ai/antigravity/scripts/check_roles.mjs"?: undefined; }; gates: { ...; ...' is not assignable to type 'GoldenItem[]'.
  Type '{ cascade_id: string; step_count: number; first_idx: number; last_idx: number; snapshot: { step_idx: number; files: { "c:/users/admin/.gemini/antigravity/brain/7363ff4a-5f34-40b5-85c8-0b899c254816/testing_plan.md": { ...; }; ... 11 more ...; "f:/ai/antigravity/scripts/check_roles.mjs"?: undefined; }; gates: { ...; }...' is not assignable to type 'GoldenItem'.
    Type '{ cascade_id: string; step_count: number; first_idx: number; last_idx: number; snapshot: { step_idx: number; files: { "c:/users/admin/.gemini/antigravity/brain/7363ff4a-5f34-40b5-85c8-0b899c254816/testing_plan.md": { ...; }; ... 11 more ...; "f:/ai/antigravity/scripts/check_roles.mjs"?: undefined; }; gates: { ...; }...' is not assignable to type 'GoldenItem'.
      Type '{ cascade_id: string; step_count: number; first_idx: number; last_idx: number; snapshot: { step_idx: number; files: { "c:/users/admin/.gemini/antigravity/brain/7363ff4a-5f34-40b5-85c8-0b899c254816/testing_plan.md": { ...; }; ... 11 more ...; "f:/ai/antigravity/scripts/check_roles.mjs"?: undefined; }; gates: { ...; }...' is not assignable to type '{ snapshot: Omit<SessionSnapshot, "files"> & { files: Record<string, GoldenFile>; }; }'.
        Types of property 'snapshot' are incompatible.
          Type '{ step_idx: number; files: { "c:/users/admin/.gemini/antigravity/brain/7363ff4a-5f34-40b5-85c8-0b899c254816/testing_plan.md": { path: string; completeness: string; content: string; partial_patches: never[]; conflicts: never[]; deleted: boolean; }; ... 11 more ...; "f:/ai/antigravity/scripts/check_roles.mjs"?: undefi...' is not assignable to type 'Omit<SessionSnapshot, "files"> & { files: Record<string, GoldenFile>; }'.
            Type '{ step_idx: number; files: { "c:/users/admin/.gemini/antigravity/brain/7363ff4a-5f34-40b5-85c8-0b899c254816/testing_plan.md": { path: string; completeness: string; content: string; partial_patches: never[]; conflicts: never[]; deleted: boolean; }; ... 11 more ...; "f:/ai/antigravity/scripts/check_roles.mjs"?: undefi...' is not assignable to type '{ files: Record<string, GoldenFile>; }'.
              Types of property 'files' are incompatible.
                Type '{ "c:/users/admin/.gemini/antigravity/brain/7363ff4a-5f34-40b5-85c8-0b899c254816/testing_plan.md": { path: string; completeness: string; content: string; partial_patches: never[]; conflicts: never[]; deleted: boolean; }; ... 11 more ...; "f:/ai/antigravity/scripts/check_roles.mjs"?: undefined; }' is not assignable to type 'Record<string, GoldenFile>'.
                  Property '"f:/ai/antigravity/scripts/check_roles.mjs"' is incompatible with index signature.
                    Type 'undefined' is not assignable to type 'GoldenFile'.
                      Type 'undefined' is not assignable to type 'Omit<FileSnapshot, "completeness" | "conflicts">'.
```

### RUN-3679 — typecheck on stubs and tests
- Время: 2026-11-12T05:50:24.730Z · длительность 5.5s
- HEAD: `bbbfa20` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 10
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3679.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-3680 — cargo fmt check
- Время: 2026-11-12T05:50:41.632Z · длительность 0.6s
- HEAD: `bbbfa20` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 10
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3680.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-3681 — cargo clippy check
- Время: 2026-11-12T05:50:47.566Z · длительность 5.9s
- HEAD: `bbbfa20` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 10
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3681.log` (sha256 13f639fb010a853c)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 5.61s
```

### RUN-3682 — red timetravel_ipc_tests
- Время: 2026-11-12T05:50:59.719Z · длительность 26.9s
- HEAD: `bbbfa20` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 10
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast interfaces::timetravel_ipc_tests`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3682.log` (sha256 51ab3a2ca0784364)

```text
test interfaces::timetravel_ipc_tests::a2_empty_session_in_cache_returns_empty_session_without_out_of_range_or_panic ... FAILED
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... FAILED
test interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages ... FAILED
test interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic ... FAILED
test interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched ... FAILED
test interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded ... FAILED
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... FAILED
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... FAILED
thread 'interfaces::timetravel_ipc_tests::a2_empty_session_in_cache_returns_empty_session_without_out_of_range_or_panic' (29188) panicked at src\interfaces\timetravel_ipc.rs:36:5:
thread 'interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id' (24052) panicked at src\interfaces\timetravel_ipc.rs:36:5:
thread 'interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages' (25764) panicked at src\interfaces\timetravel_ipc.rs:36:5:
thread '<unnamed>' (29756) panicked at src\interfaces\timetravel_ipc_tests.rs:209:9:
thread 'interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic' (29392) panicked at src\interfaces\timetravel_ipc.rs:36:5:
thread 'interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched' (20908) panicked at src\interfaces\timetravel_ipc.rs:36:5:
thread 'interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded' (28748) panicked at src\interfaces\timetravel_ipc.rs:45:5:
thread 'interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds' (17636) panicked at src\interfaces\timetravel_ipc.rs:36:5:
thread 'interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt' (4840) panicked at src\interfaces\timetravel_ipc.rs:36:5:
test result: FAILED. 0 passed; 8 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.02s
error: test failed, to rerun pass `--lib`
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 17 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 43 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 4 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 16 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 16 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 27 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 16 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 24 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
error: 1 target failed:
--- tail ---
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 4 filtered out; finished in 0.00s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-8acbf97376cbd5c5.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 16 filtered out; finished in 0.00s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-49088b98c32b096a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-3fc83422ad76c740.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 16 filtered out; finished in 0.00s
     Running tests\session_ipc_test.rs (src-tauri\target\debug\deps\session_ipc_test-d58fdcb735b0b20d.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 27 filtered out; finished in 0.00s
     Running tests\step_decoder_collision_test.rs (src-tauri\target\debug\deps\step_decoder_collision_test-974fc253069ffbc0.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 16 filtered out; finished in 0.00s
     Running tests\step_decoder_steps_test.rs (src-tauri\target\debug\deps\step_decoder_steps_test-64ae5dd84c30e30f.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 24 filtered out; finished in 0.00s
     Running tests\step_decoder_test.rs (src-tauri\target\debug\deps\step_decoder_test-0ad657f59999f838.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
error: 1 target failed:
    `--lib`
```

### RUN-3683 — contract timetravel_contract.test.ts
- Время: 2026-11-12T05:52:18.456Z · длительность 2.2s
- HEAD: `bbbfa20` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 10
- Команда: `npm test -- --run tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3683.log` (sha256 8036cc5b8b84b22d)

```text
 Test Files  1 passed (1)
      Tests  5 passed (5)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_contract.test.ts (5 tests) 8ms
 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  06:52:19
   Duration  564ms (transform 58ms, setup 0ms, collect 66ms, tests 8ms, environment 0ms, prepare 160ms)
```

### RUN-3684 — red ipcClient.timetravel.test.ts
- Время: 2026-11-12T05:52:25.877Z · длительность 2.3s
- HEAD: `bbbfa20` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 10
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3684.log` (sha256 d60b113ca45e5acb)

```text
   × getTimeTravelSnapshot: вызов и нормализация ошибок > I1: вызывает get_timetravel_snapshot с ровно двумя ключами cascadeId и stepIdx без изменения id 10ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > I2: принимает оба элемента реального эталона и все варианты ConflictReason 1ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (session_not_loaded) 5ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (empty_session) 1ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (out_of_range) 1ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (invalid_session) 1ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (internal) 1ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (строка) 1ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (Error) 0ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (без code) 1ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (нестроковый code) 1ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (без message) 0ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (число) 0ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P1: отклоняет некорректный корень и поля верхнего уровня с кодом bad_response 1ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P2: отклоняет неизвестный completeness с кодом bad_response и указанием поля 1ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P3: отклоняет неизвестный reason с кодом bad_response и указанием поля 1ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P4: отклоняет дробный и нечисловой step_idx снимка и вложенных записей 1ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P5: отклоняет ключ в files != FileSnapshot.path с кодом bad_response 1ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P6: отклоняет ненулевой (строковый) content при completeness === Partial 1ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P7: отклоняет отсутствие поля gates или его обязательных ключей без подстановки по умолчанию 0ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P8: отклоняет некорректные типы в FileSnapshot, FileConflict и GateRun 1ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M1: getTimeTravelSnapshot отклоняет чужой cascade_id с кодом bad_response 2ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M2: getTimeTravelSnapshot отклоняет чужой snapshot.step_idx с кодом bad_response 1ms
AssertionError: expected Error: not implemented to be an instance of IpcCommandError
AssertionError: expected Error: not implemented to be an instance of IpcCommandError
AssertionError: parseTimeTravelSnapshot must reject completeness: expected Error: not implemented to be an instance of IpcCommandError
AssertionError: parseTimeTravelSnapshot must reject reason: expected Error: not implemented to be an instance of IpcCommandError
AssertionError: parseTimeTravelSnapshot must reject step_idx: expected Error: not implemented to be an instance of IpcCommandError
AssertionError: parseTimeTravelSnapshot must reject path: expected Error: not implemented to be an instance of IpcCommandError
AssertionError: parseTimeTravelSnapshot must reject content: expected Error: not implemented to be an instance of IpcCommandError
AssertionError: parseTimeTravelSnapshot must reject gates: expected Error: not implemented to be an instance of IpcCommandError
AssertionError: parseTimeTravelSnapshot must reject deleted: expected Error: not implemented to be an instance of IpcCommandError
AssertionError: expected Error: not implemented to be an instance of IpcCommandError
AssertionError: expected Error: not implemented to be an instance of IpcCommandError
 Test Files  1 failed (1)
      Tests  23 failed (23)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/23]⎯
 FAIL  src/services/ipcClient.timetravel.test.ts > parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M1: getTimeTravelSnapshot отклоняет чужой cascade_id с кодом bad_response
AssertionError: expected Error: not implemented to be an instance of IpcCommandError
 ❯ src/services/ipcClient.timetravel.test.ts:323:17
    321| 
    322|     const err = await caught(getTimeTravelSnapshot('expected-session',…
    323|     expect(err).toBeInstanceOf(IpcCommandError);
       |                 ^
    324|     expect((err as IpcCommandError).code).toBe('bad_response');
    325|     expect((err as IpcCommandError).message).toContain('cascade_id');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[12/23]⎯
 FAIL  src/services/ipcClient.timetravel.test.ts > parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M2: getTimeTravelSnapshot отклоняет чужой snapshot.step_idx с кодом bad_response
AssertionError: expected Error: not implemented to be an instance of IpcCommandError
 ❯ src/services/ipcClient.timetravel.test.ts:334:17
    332| 
    333|     const err = await caught(getTimeTravelSnapshot('sess-1', 2));
    334|     expect(err).toBeInstanceOf(IpcCommandError);
       |                 ^
    335|     expect((err as IpcCommandError).code).toBe('bad_response');
    336|     expect((err as IpcCommandError).message).toContain('step_idx');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[13/23]⎯
 Test Files  1 failed (1)
      Tests  23 failed (23)
   Start at  06:52:27
   Duration  779ms (transform 122ms, setup 0ms, collect 167ms, tests 32ms, environment 0ms, prepare 179ms)
```

### RUN-3685 — red lineDiff.test.ts
- Время: 2026-11-12T05:52:33.937Z · длительность 2.2s
- HEAD: `bbbfa20` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 10
- Команда: `npm test -- --run src/components/diff/lineDiff.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3685.log` (sha256 b7e390869fd238f0)

```text
   × lineDiff > L1: null и "" дают 0 строк и noEol === false; добавление и удаление с нуля точны 7ms
   × lineDiff > L2: разбиение по \n, завершающий \n не создаёт пустую строку, а \r сохраняется внутри строки 1ms
   × lineDiff > L3: минимальный дифф: в блоке замены все del идут до add, нумерация 1-based без пропусков 1ms
   × lineDiff > L4: различие только в завершающем \n даёт 0 правок и отражается в oldNoEol / newNoEol 0ms
   × lineDiff > L5: ограничение MAX_DIFF_LINES === 20_000 — на границе считается, свыше возвращает { tooLarge: true } 3ms
   × lineDiff > L6: детерминированность — повторные вызовы на неоднозначных входах дают идентичный результат 0ms
   × lineDiff > L7: производительность — 10_000 + 10_000 строк с 10 изменениями укладываются в <= 5000 мс 3ms
   × lineDiff > L8: перебор LCS с фиксированным сидом на 60 случайных парах — same === LCS, восстановление и порядок del<add 1ms
 Test Files  1 failed (1)
      Tests  8 failed (8)
--- tail ---
Error: not implemented
 ❯ lineDiff src/components/diff/lineDiff.ts:22:9
     20|   void oldText;
     21|   void newText;
     22|   throw new Error('not implemented');
       |         ^
     23| }
     24| 
 ❯ src/components/diff/lineDiff.test.ts:261:17
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/8]⎯
 FAIL  src/components/diff/lineDiff.test.ts > lineDiff > L8: перебор LCS с фиксированным сидом на 60 случайных парах — same === LCS, восстановление и порядок del<add
Error: not implemented
 ❯ lineDiff src/components/diff/lineDiff.ts:22:9
     20|   void oldText;
     21|   void newText;
     22|   throw new Error('not implemented');
       |         ^
     23| }
     24| 
 ❯ src/components/diff/lineDiff.test.ts:287:19
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/8]⎯
 Test Files  1 failed (1)
      Tests  8 failed (8)
   Start at  06:52:35
   Duration  596ms (transform 80ms, setup 0ms, collect 91ms, tests 17ms, environment 0ms, prepare 158ms)
```

### RUN-3686 — red timetravel_ipc_setup.test.ts
- Время: 2026-11-12T05:52:43.008Z · длительность 1.8s
- HEAD: `bbbfa20` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 10
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3686.log` (sha256 27c5b871c75c3ef9)

```text
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S1: lib.rs регистрирует .manage(LoadedSessionCache::default()) 8ms
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S2: lib.rs регистрирует get_timetravel_snapshot в generate_handler! и сохраняет прежние 4 команды 4ms
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе 1ms
AssertionError: expected 'pub mod analysis;\npub mod domain;\np…' to match /\.manage\(\s*(?:[A-Za-z_][A-Za-z0-9_:…/
AssertionError: expected [ …(4) ] to include 'interfaces::timetravel_ipc::get_timet…'
AssertionError: load_session_details: нужен параметр tauri::State<..., LoadedSessionCache>: expected 'pub async fn load_session_details(\n …' to match /tauri::State<\s*'_,\s*(?:[A-Za-z_][A-…/
 Test Files  1 failed (1)
      Tests  3 failed | 1 passed (4)
--- tail ---
     57|     for (const existing of [
     58|       'interfaces::ipc_commands::get_system_status',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  tests/timetravel_ipc_setup.test.ts > подключение Time-Travel IPC в lib.rs и session_ipc.rs > S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе
AssertionError: load_session_details: нужен параметр tauri::State<..., LoadedSessionCache>: expected 'pub async fn load_session_details(\n …' to match /tauri::State<\s*'_,\s*(?:[A-Za-z_][A-…/
- Expected: 
/tauri::State<\s*'_,\s*(?:[A-Za-z_][A-Za-z0-9_:]*::)?LoadedSessionCache\s*>/
+ Received: 
"pub async fn load_session_details(
    app: tauri::AppHandle,
    session_id: String,
    roots: Option<Vec<String>>,
) -> Result<SessionDetailsDto, IpcError> "
 ❯ tests/timetravel_ipc_setup.test.ts:81:84
     79|       const body = fnText.slice(sigEnd);
     80| 
     81|       expect(sig, `${name}: нужен параметр tauri::State<..., LoadedSes…
       |                                                                                    ^
     82|         /tauri::State<\s*'_,\s*(?:[A-Za-z_][A-Za-z0-9_:]*::)?LoadedSes…
     83|       );
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 1 passed (4)
   Start at  06:52:44
   Duration  539ms (transform 56ms, setup 0ms, collect 56ms, tests 15ms, environment 0ms, prepare 199ms)
```

### RUN-3687 — 4.2-A baseline red Rust timetravel_ipc_tests
- Время: 2026-11-12T06:29:57.518Z · длительность 0.9s
- HEAD: `bbbfa20` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 11
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast interfaces::timetravel_ipc_tests`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3687.log` (sha256 da9218ec695282d4)

```text
test interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded ... FAILED
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... FAILED
test interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched ... FAILED
test interfaces::timetravel_ipc_tests::a2_empty_session_in_cache_returns_empty_session_without_out_of_range_or_panic ... FAILED
test interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages ... FAILED
test interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic ... FAILED
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... FAILED
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... FAILED
thread 'interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded' (6128) panicked at src\interfaces\timetravel_ipc.rs:45:5:
thread 'interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id' (4608) panicked at src\interfaces\timetravel_ipc.rs:36:5:
thread 'interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched' (21240) panicked at src\interfaces\timetravel_ipc.rs:36:5:
thread 'interfaces::timetravel_ipc_tests::a2_empty_session_in_cache_returns_empty_session_without_out_of_range_or_panic' (23404) panicked at src\interfaces\timetravel_ipc.rs:36:5:
thread 'interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages' (17512) panicked at src\interfaces\timetravel_ipc.rs:36:5:
thread '<unnamed>' (4380) panicked at src\interfaces\timetravel_ipc_tests.rs:209:9:
thread 'interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic' (20716) panicked at src\interfaces\timetravel_ipc.rs:36:5:
thread 'interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt' (22188) panicked at src\interfaces\timetravel_ipc.rs:36:5:
thread 'interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds' (17832) panicked at src\interfaces\timetravel_ipc.rs:36:5:
test result: FAILED. 0 passed; 8 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.02s
error: test failed, to rerun pass `--lib`
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 3 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 17 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 43 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 4 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 16 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 16 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 27 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 16 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 24 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
error: 1 target failed:
--- tail ---
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 4 filtered out; finished in 0.00s
     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-8acbf97376cbd5c5.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 16 filtered out; finished in 0.00s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-49088b98c32b096a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-3fc83422ad76c740.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 16 filtered out; finished in 0.00s
     Running tests\session_ipc_test.rs (src-tauri\target\debug\deps\session_ipc_test-d58fdcb735b0b20d.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 27 filtered out; finished in 0.00s
     Running tests\step_decoder_collision_test.rs (src-tauri\target\debug\deps\step_decoder_collision_test-974fc253069ffbc0.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 16 filtered out; finished in 0.00s
     Running tests\step_decoder_steps_test.rs (src-tauri\target\debug\deps\step_decoder_steps_test-64ae5dd84c30e30f.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 24 filtered out; finished in 0.00s
     Running tests\step_decoder_test.rs (src-tauri\target\debug\deps\step_decoder_test-0ad657f59999f838.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 14 filtered out; finished in 0.00s
error: 1 target failed:
    `--lib`
```

### RUN-3688 — 4.2-A baseline red TS timetravel_ipc_extra
- Время: 2026-11-12T06:30:09.031Z · длительность 1.7s
- HEAD: `bbbfa20` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 11
- Команда: `npm test -- --run tests/timetravel_ipc_extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3688.log` (sha256 024c58a32afca9ef)

```text
   × verifier extra: типы полей снимка (ТЗ A4 п.3 «все поля и их типы») > V0: валидный образец принимается без изменений (база для V1–V3) 5ms
   × verifier extra: типы полей снимка (ТЗ A4 п.3 «все поля и их типы») > V1: content не строка и не null отклоняется (Full и Conflict) 3ms
   × verifier extra: типы полей снимка (ТЗ A4 п.3 «все поля и их типы») > V2: массивы и строки FileSnapshot / FileConflict проверяются по типу 1ms
   × verifier extra: типы полей снимка (ТЗ A4 п.3 «все поля и их типы») > V3: поля верхнего уровня и GateRun: отсутствие и дробные числа отклоняются 0ms
   × verifier extra: lineDiff без полной матрицы N·M (ТЗ A5 п.8) > V4: 10 000 + 10 000 строк с 10 изменениями — лучший из 3 прогонов не дольше 200 мс 2ms
AssertionError: parse must reject: content: expected Error: not implemented to be an instance of IpcCommandError
AssertionError: parse must reject: partial_patches: expected Error: not implemented to be an instance of IpcCommandError
AssertionError: parse must reject: first_idx: expected Error: not implemented to be an instance of IpcCommandError
 Test Files  1 failed (1)
      Tests  5 failed (5)
--- tail ---
AssertionError: parse must reject: first_idx: expected Error: not implemented to be an instance of IpcCommandError
 ❯ expectBad tests/timetravel_ipc_extra.test.ts:69:45
     67|     err = e;
     68|   }
     69|   expect(err, `parse must reject: ${hint}`).toBeInstanceOf(IpcCommandE…
       |                                             ^
     70|   expect((err as IpcCommandError).code).toBe('bad_response');
     71|   expect((err as IpcCommandError).message).toContain(hint);
 ❯ tests/timetravel_ipc_extra.test.ts:131:11
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯
 FAIL  tests/timetravel_ipc_extra.test.ts > verifier extra: lineDiff без полной матрицы N·M (ТЗ A5 п.8) > V4: 10 000 + 10 000 строк с 10 изменениями — лучший из 3 прогонов не дольше 200 мс
Error: not implemented
 ❯ Module.lineDiff src/components/diff/lineDiff.ts:22:9
     20|   void oldText;
     21|   void newText;
     22|   throw new Error('not implemented');
       |         ^
     23| }
     24| 
 ❯ tests/timetravel_ipc_extra.test.ts:162:19
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯
 Test Files  1 failed (1)
      Tests  5 failed (5)
   Start at  07:30:09
   Duration  533ms (transform 70ms, setup 0ms, collect 97ms, tests 13ms, environment 0ms, prepare 162ms)
```

### RUN-3689 — 4.2-A cargo fmt check
- Время: 2026-11-12T06:34:01.863Z · длительность 0.4s
- HEAD: `bbbfa20` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 11
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3689.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-3690 — 4.2-A cargo clippy
- Время: 2026-11-12T06:34:07.805Z · длительность 3.9s
- HEAD: `bbbfa20` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 11
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3690.log` (sha256 6b2cc6692a66d336)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 3.76s
```

### RUN-3691 — 4.2-A cargo test full
- Время: 2026-11-12T06:34:16.967Z · длительность 34.2s
- HEAD: `bbbfa20` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 11
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3691.log` (sha256 f2081038cb44acd0)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.57s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.41s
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
test step_decoder_detects_mismatch_between_call_and_result ... ok
test step_decoder_orphan_result_is_an_error ... ok
test step_decoder_duplicate_ids_are_errors ... ok
test step_decoder_pairs_by_call_id_not_by_position ... ok
test step_decoder_reports_missing_and_empty_required_fields ... ok
test step_decoder_unpaired_call_has_no_result ... ok
test step_decoder_wraps_wire_errors_with_context ... ok
test step_decoder_validates_arguments_json ... ok
test step_decoder_multi_call_steps_pair_results_by_call_id ... ok
test step_decoder_real_session_without_some_result_steps_reports_none ... ok
test step_decoder_root_file_calls_have_exact_paths_and_ranges ... ok
test step_decoder_matches_golden_for_every_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-3692 — 4.2-A npm run typecheck
- Время: 2026-11-12T06:34:56.111Z · длительность 4.4s
- HEAD: `bbbfa20` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 11
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3692.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-3693 — 4.2-A npm test full
- Время: 2026-11-12T06:35:06.001Z · длительность 95.1s
- HEAD: `bbbfa20` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 11
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3693.log` (sha256 5162a35f25195ceb)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  323ms
 Test Files  95 passed (95)
      Tests  2188 passed (2188)
--- tail ---
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2945ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  3190ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  2337ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  3666ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  1021ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  5878ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  3378ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  1245ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  4411ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  5520ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1712ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  1199ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  4419ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  4826ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3909ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  4199ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  956ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  851ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  851ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  504ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  616ms
 Test Files  95 passed (95)
      Tests  2188 passed (2188)
   Start at  07:35:06
   Duration  93.96s (transform 5.67s, setup 0ms, collect 20.19s, tests 184.47s, environment 51.88s, prepare 17.40s)
```

### RUN-3694 — 4.2-A npm run build
- Время: 2026-11-12T06:36:45.936Z · длительность 8.1s
- HEAD: `bbbfa20` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 11
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3694.log` (sha256 e6d4f0676abd2fad)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 78 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:   0.28 kB
dist/assets/index-Bpf-UpDt.css    5.14 kB │ gzip:   1.40 kB
dist/assets/index-D9YvDTGF.js   382.71 kB │ gzip: 120.09 kB
✓ built in 1.55s
```

### MUT-001 — timetravel_ipc: cascade_id check (начат)
### RUN-3695 — MUT-001 baseline
- Время: 2026-11-12T06:37:32.518Z · длительность 0.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3695.log` (sha256 4852773e19ec5b4f)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.68s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 8 tests
test interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded ... ok
test interfaces::timetravel_ipc_tests::a2_empty_session_in_cache_returns_empty_session_without_out_of_range_or_panic ... ok
test interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched ... ok
test interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages ... ok
test interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic ... ok
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... ok
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... ok
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
```

### RUN-3696 — MUT-001 mutant build
- Время: 2026-11-12T06:37:33.478Z · длительность 3.6s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3696.log` (sha256 ac52f9e4dc450584)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 3.53s
  Executable unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
```

### RUN-3697 — MUT-001 mutant
- Время: 2026-11-12T06:37:37.246Z · длительность 0.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3697.log` (sha256 97660668e06fb04f)

```text
test interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded ... FAILED
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... FAILED
test interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched ... FAILED
thread 'interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded' (7344) panicked at src\interfaces\timetravel_ipc_tests.rs:240:66:
thread 'interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id' (13852) panicked at src\interfaces\timetravel_ipc_tests.rs:134:5:
thread 'interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched' (27428) panicked at src\interfaces\timetravel_ipc_tests.rs:180:14:
test result: FAILED. 5 passed; 3 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
error: test failed, to rerun pass `--lib`
--- tail ---
test interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages ... ok
test interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded ... FAILED
test interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic ... ok
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... FAILED
test interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched ... FAILED
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... ok
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... ok
failures:
---- interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded stdout ----
thread 'interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded' (7344) panicked at src\interfaces\timetravel_ipc_tests.rs:240:66:
mismatch id: TimeTravelSnapshotDto { cascade_id: "requested-beta", step_count: 1, first_idx: 0, last_idx: 0, snapshot: SessionSnapshot { step_idx: 0, files: {}, gates: GateSummary { typecheck: None, build: None, tests: None, cargo_test: None } } }
---- interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id stdout ----
thread 'interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id' (13852) panicked at src\interfaces\timetravel_ipc_tests.rs:134:5:
assertion `left == right` failed
  left: Some("out_of_range")
 right: Some("session_not_loaded")
---- interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched stdout ----
thread 'interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched' (27428) panicked at src\interfaces\timetravel_ipc_tests.rs:180:14:
wrong id: TimeTravelSnapshotDto { cascade_id: "wrong-id", step_count: 2, first_idx: 2, last_idx: 3, snapshot: SessionSnapshot { step_idx: 3, files: {"f:/repo/keep.ts": FileSnapshot { path: "f:/repo/keep.ts", completeness: Full, content: Some("keep\n"), partial_patches: [], conflicts: [], deleted: false }}, gates: GateSummary { typecheck: None, build: None, tests: None, cargo_test: None } } }
failures:
    interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched
    interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id
    interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded
test result: FAILED. 5 passed; 3 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
error: test failed, to rerun pass `--lib`
```

### RUN-3698 — MUT-001 restored
- Время: 2026-11-12T06:37:38.175Z · длительность 3.7s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3698.log` (sha256 486ee509d167c0a3)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 3.52s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 8 tests
test interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded ... ok
test interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages ... ok
test interfaces::timetravel_ipc_tests::a2_empty_session_in_cache_returns_empty_session_without_out_of_range_or_panic ... ok
test interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched ... ok
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... ok
test interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic ... ok
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... ok
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.04s
```

### MUT-001 — итог: timetravel_ipc: cascade_id check
- HEAD: `f41bc2f`
- blob: `28c814dada0b1cbb00b763d3c13e7b6e016e55a7`
- Файл: `src-tauri/src/interfaces/timetravel_ipc.rs` (sha256: 523f0537fd5e2e56bcacc1e6097724f645c2d1d0af4c9ad9a64b1547f74063da · sha256 до/после: 523f0537fd5e / 523f0537fd5e)
- Мутация: `if cached.cascade_id != cascade_id {` → `if false && cached.cascade_id != cascade_id {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests` · сборка: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Прогоны: baseline RUN-3695 (exit 0) · build RUN-3696 (exit 0) · mutant RUN-3697 (exit 101) · restored RUN-3698 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 8 failed)**

### MUT-002 — timetravel_ipc: OutOfRange error code (начат)
### RUN-3699 — MUT-002 baseline
- Время: 2026-11-12T06:37:51.953Z · длительность 0.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3699.log` (sha256 bd950e373ca53c26)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.65s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 8 tests
test interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded ... ok
test interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched ... ok
test interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages ... ok
test interfaces::timetravel_ipc_tests::a2_empty_session_in_cache_returns_empty_session_without_out_of_range_or_panic ... ok
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... ok
test interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic ... ok
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... ok
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
```

### RUN-3700 — MUT-002 mutant build
- Время: 2026-11-12T06:37:52.864Z · длительность 3.6s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3700.log` (sha256 b6997dc3f22451ff)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 3.46s
  Executable unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
```

### RUN-3701 — MUT-002 mutant
- Время: 2026-11-12T06:37:56.555Z · длительность 0.9s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3701.log` (sha256 fdc26af5b26bbda0)

```text
test interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages ... FAILED
test interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched ... FAILED
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... FAILED
thread 'interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages' (23368) panicked at src\interfaces\timetravel_ipc_tests.rs:276:5:
thread 'interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched' (30668) panicked at src\interfaces\timetravel_ipc_tests.rs:185:5:
thread 'interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id' (14456) panicked at src\interfaces\timetravel_ipc_tests.rs:151:5:
test result: FAILED. 5 passed; 3 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
error: test failed, to rerun pass `--lib`
--- tail ---
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... FAILED
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... ok
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... ok
failures:
---- interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages stdout ----
thread 'interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages' (23368) panicked at src\interfaces\timetravel_ipc_tests.rs:276:5:
assertion `left == right` failed
  left: Some("internal")
 right: Some("out_of_range")
---- interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched stdout ----
thread 'interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched' (30668) panicked at src\interfaces\timetravel_ipc_tests.rs:185:5:
assertion `left == right` failed
  left: Some("internal")
 right: Some("out_of_range")
---- interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id stdout ----
thread 'interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id' (14456) panicked at src\interfaces\timetravel_ipc_tests.rs:151:5:
assertion `left == right` failed
  left: Some("internal")
 right: Some("out_of_range")
failures:
    interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched
    interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id
    interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages
test result: FAILED. 5 passed; 3 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
error: test failed, to rerun pass `--lib`
```

### RUN-3702 — MUT-002 restored
- Время: 2026-11-12T06:37:57.543Z · длительность 3.7s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3702.log` (sha256 f46be6a12c173793)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 3.56s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 8 tests
test interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded ... ok
test interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages ... ok
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... ok
test interfaces::timetravel_ipc_tests::a2_empty_session_in_cache_returns_empty_session_without_out_of_range_or_panic ... ok
test interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic ... ok
test interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched ... ok
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... ok
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
```

### MUT-002 — итог: timetravel_ipc: OutOfRange error code
- HEAD: `f41bc2f`
- blob: `28c814dada0b1cbb00b763d3c13e7b6e016e55a7`
- Файл: `src-tauri/src/interfaces/timetravel_ipc.rs` (sha256: 523f0537fd5e2e56bcacc1e6097724f645c2d1d0af4c9ad9a64b1547f74063da · sha256 до/после: 523f0537fd5e / 523f0537fd5e)
- Мутация: `TimeTravelError::OutOfRange { .. } => "out_of_range",` → `TimeTravelError::OutOfRange { .. } => "internal",`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests` · сборка: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Прогоны: baseline RUN-3699 (exit 0) · build RUN-3700 (exit 0) · mutant RUN-3701 (exit 101) · restored RUN-3702 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 8 failed)**

### MUT-003 — timetravel_ipc: first_idx from first step (начат)
### RUN-3703 — MUT-003 baseline
- Время: 2026-11-12T06:38:08.772Z · длительность 0.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3703.log` (sha256 562d7650f61dfc49)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.67s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 8 tests
test interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded ... ok
test interfaces::timetravel_ipc_tests::a2_empty_session_in_cache_returns_empty_session_without_out_of_range_or_panic ... ok
test interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched ... ok
test interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic ... ok
test interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages ... ok
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... ok
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... ok
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
```

### RUN-3704 — MUT-003 mutant build
- Время: 2026-11-12T06:38:09.811Z · длительность 3.5s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3704.log` (sha256 80d9839fc9284688)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
warning: unused variable: `first`
  --> src\interfaces\timetravel_ipc.rs:75:15
   |
75 |     let (Some(first), Some(last)) = (steps.first(), steps.last()) else {
   |               ^^^^^ help: if this is intentional, prefix it with an underscore: `_first`
   |
   = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default
warning: `antigravity-inspector` (lib test) generated 1 warning (run `cargo fix --lib -p antigravity-inspector --tests` to apply 1 suggestion)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 3.41s
  Executable unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
```

### RUN-3705 — MUT-003 mutant
- Время: 2026-11-12T06:38:13.558Z · длительность 1.1s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3705.log` (sha256 d5fa27108ee45688)

```text
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... FAILED
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... FAILED
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... FAILED
thread 'interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id' (25028) panicked at src\interfaces\timetravel_ipc_tests.rs:139:5:
thread 'interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt' (26332) panicked at src\interfaces\timetravel_ipc_tests.rs:392:5:
thread 'interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds' (27192) panicked at src\interfaces\timetravel_ipc_tests.rs:353:5:
test result: FAILED. 5 passed; 3 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.04s
error: test failed, to rerun pass `--lib`
--- tail ---
test interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic ... ok
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... FAILED
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... FAILED
failures:
---- interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id stdout ----
thread 'interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id' (25028) panicked at src\interfaces\timetravel_ipc_tests.rs:139:5:
assertion `left == right` failed
  left: 0
 right: 5
---- interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt stdout ----
thread 'interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt' (26332) panicked at src\interfaces\timetravel_ipc_tests.rs:392:5:
assertion `left == right` failed
  left: Object {"cascade_id": String("55a0438d-795f-4fd9-9c8d-90f46d23ee3e"), "first_idx": Number(0), "last_idx": Number(470), "snapshot": Object {"files": Object {"f:/ai/antigravity/scripts/check_roles.mjs": Object {"completeness": String("Conflict"), "conflicts": Array [Object {"call_id": String("call_46959"), "reason": String("TargetNotFound"), "replacement": String("const stubHits = gitRaw(['grep', '-n', '-F', marker, head, '--', 'src', 'src-tauri/src']).out.split('\\n').filter(Boolean);"), "step_idx": Number(470), "target": String("const stubHits = gitRaw(['grep', '-n', '-F', marker, head, '--', 'src']).out.split('\\n').filter(Boolean);"), "tool": String("edit_file")}], "content": String("#!/usr/bin/env node\n// Проверка разделения ролей по истории git: кто что имел право менять.\n// Usage: node scripts/check_roles.mjs --base <SHA> [--head <SHA>] [--json]\n// Правила — в scripts/roles.config.json. Каждый коммит в BASE..HEAD обязан иметь трейлер \"Role: <роль>\"\n// (git commit -m \"...\" --trailer \"Role: builder\") и менять только разрешённые этой роли файлы.\n// Дополнительно: защищённые ключи JSON (напр. scripts.test в package.json) меняют только их владельцы;\n// на HEAD в src/ не должно остаться маркеров CONTRACT-STUB; удаление проверок в тестах после\n// появления реализации — предупреждение для аудитора.\n// Коды выхода: 0 — нарушений нет · 1 — есть нарушения · 2 — ошибка использования/конфига.\nimport fs from 'node:fs';\nimport path from 'node:path';\nimport { spawnSync } from 'node:child_process';\n\nconst argv = process.argv.slice(2);\nconst opt = (n) => { const i = argv.indexOf(n); return i === -1 ? undefined : argv[i + 1]; };\nconst usage = (m) => { if (m) console.error(`[roles] ${m}`); console.error('usage: node scripts/check_roles.mjs --base <SHA> [--head <SHA>] [--json]'); process.exit(2); };\n\nconst gitRaw = (args) => {\n  const r = spawnSync('git', args, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });\n  return { ok: r.status === 0, out: r.stdout || '', err: r.stderr || '' };\n};\nconst git = (args) => { const r = gitRaw(args); if (!r.ok) usage(`git ${args.join(' ')}: ${r.err.trim()}`); return r.out; };\n\nconst ROOT = fs.existsSync(path.join(process.cwd(), '.git')) ? process.cwd() : (gitRaw(['rev-parse', '--show-toplevel']).out.trim() || process.cwd());\nprocess.chdir(ROOT);\n\nconst base = opt('--base');\nconst head = opt('--head') || 'HEAD';\nif (!base) usage('не задан --base');\n\nconst cfgPath = path.join(ROOT, 'scripts', 'roles.config.json');\nlet cfg;\ntry { cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8').replace(/^\\uFEFF/, '')); }\ncatch (e) { usage(`не удалось прочитать ${cfgPath}: ${e.message}`); }\nif (!cfg.roles || typeof cfg.roles !== 'object') usage('в конфиге нет roles');\nconst trailer = cfg.trailer || 'Role';\nconst marker = cfg.stub_marker || 'CONTRACT-STUB';\n\n// glob → RegExp: ** — любые каталоги, * — внутри одного сегмента, ? — один символ. Шаблон без \"/\" ищется в любом каталоге.\nconst globCache = new Map();\nfunction globRe(glob) {\n  if (globCache.has(glob)) return globCache.get(glob);\n  let g = glob.includes('/') ? glob : `**/${glob}`;\n  let re = '';\n  for (let i = 0; i < g.length; i++) {\n    const c = g[i];\n    if (c === '*' && g[i + 1] === '*') {\n      if (g[i + 2] === '/') { re += '(?:.*/)?'; i += 2; } else { re += '.*'; i += 1; }\n    } else if (c === '*') re += '[^/]*';\n    else if (c === '?') re += '[^/]';\n    else re += c.replace(/[.+^${}()|[\\]\\\\]/g, '\\\\$&');\n  }\n  const r = new RegExp(`^${re}$`);\n  globCache.set(glob, r);\n  return r;\n}\nconst matchAny = (file, globs = []) => globs.some((g) => globRe(g).test(file));\n\nconst getKey = (obj, key) => key.split('.').reduce((o, k) => (o && typeof o === 'object' ? o[k] : undefined), obj);\nconst readJsonAt = (sha, file) => {\n  const r = gitRaw(['show', `${sha}:${file}`]);\n  if (!r.ok) return undefined;\n  try { return JSON.parse(r.out.replace(/^\\uFEFF/, '')); } catch { return null; }\n};\n\nconst logR = gitRaw(['log', '--reverse', '--name-status', `--format=%x1e%H%x1f%s%x1f%P%x1f%(trailers:key=${trailer},valueonly,separator=%x2C)%x1f`, `${base}..${head}`]);\nif (!logR.ok) {\n  for (const ref of [base, head]) if (!gitRaw(['rev-parse', '--verify', `${ref}^{commit}`]).ok) usage(`неизвестный коммит: ${ref}`);\n  usage(`git log: ${logR.err.trim()}`);\n}\nconst logOut = logR.out;\nconst commitBlocks = logOut.split('\\x1e').filter((b) => b.trim());\nconst violations = [];\nconst warnings = [];\nconst perCommit = [];\nlet builderSeen = false;\n\nfor (const block of commitBlocks) {\n  const [shaTrim, subjectTrim, parentsTrim, rawRoles, rawChanges] = block.split('\\x1f');\n  const sha = shaTrim.trim();\n  const short = sha.slice(0, 7);\n  const subject = (subjectTrim || '').trim();\n  const parents = (parentsTrim || '').trim().split(' ').filter(Boolean);\n  const roles = (rawRoles || '').trim().split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);\n  const v = (msg) => violations.push(`${short} «${subject}»: ${msg}`);\n\n  if (parents.length > 1) { v('merge-коммит в проверяемом диапазоне — роли проверяются по линейной истории (rebase/squash)'); continue; }\n  if (roles.length === 0) { v(`нет трейлера «${trailer}: <роль>»`); continue; }\n  if (new Set(roles).size > 1) { v(`несколько ролей в одном коммите: ${roles.join(', ')}`); continue; }\n  const role = roles[0];\n  const rc = cfg.roles[role];\n  if (!rc) { v(`неизвестная роль «${role}»`); continue; }\n\n  const changes = (rawChanges || '').split('\\n').map((l) => l.trim()).filter(Boolean)\n    .map((l) => { const p = l.split('\\t'); return { status: p[0], file: p[p.length - 1], from: p.length > 2 ? p[1] : null }; });\n  perCommit.push({ sha: short, role, subject, files: changes.length });\n\n  for (const { status, file, from } of changes) {\n    for (const f of from ? [from, file] : [file]) {\n      if (matchAny(f, cfg.always_allow)) continue;\n      if (matchAny(f, rc.deny)) v(`роль ${role} не может менять ${f} (запрещено)`);\n      else if (!matchAny(f, rc.allow)) v(`роль ${role} не может менять ${f} (вне разрешённых путей)`);\n    }\n    // Оркестратор кладёт в src только заготовки интерфейса с маркером.\n    if (rc.require_marker_in && matchAny(file, rc.require_marker_in) && status[0] !== 'D') {\n      const content = gitRaw(['show', `${sha}:${file}`]).out;\n      if (!content.includes(marker)) v(`роль ${role}: ${file} без маркера ${marker} — оркестратор пишет только заготовки интерфейса`);\n    }\n  }\n\n  // Защищённые ключи JSON (подмена \"test\": \"exit 0\" и т.п.).\n  for (const [file, rule] of Object.entries(cfg.protected_json_keys || {})) {\n    if (!changes.some((c) => c.file === file)) continue;\n    if ((rule.owners || []).includes(role)) continue;\n    const before = parents[0] ? readJsonAt(parents[0], file) : undefined;\n    const after = readJsonAt(sha, file);\n    for (const key of rule.keys || []) {\n      if (JSON.stringify(getKey(before, key)) !== JSON.stringify(getKey(after, key))) {\n        v(`роль ${role} изменила защищённый ключ ${file} → ${key} (владельцы: ${rule.owners.join(', ')})`);\n      }\n    }\n  }\n\n  // Удаление проверок в тестах после появления реализации — сигнал возможного ослабления.\n  if (role === 'tester' && builderSeen) {\n    const testFiles = changes.filter((c) => matchAny(c.file, cfg.roles.tester.allow) && !/package(-lock)?\\.json$/.test(c.file)).map((c) => c.file);\n    if (testFiles.length) {\n      const diff = git(['show', '--format=', '--unified=0', sha, '--', ...testFiles]);\n      const removed = diff.split('\\n').filter((l) => l.startsWith('-') && !l.startsWith('---') && /\\b(assert\\w*|expect|should|toBe|toEqual|assert_eq!|require\\.)/.test(l)).length;\n      if (removed) warnings.push(`${short} «${subject}»: tester удалил/изменил ${removed} строк с проверками после реализации — аудитор обязан проверить «было → стало → почему»`);\n    }\n  }\n  if (role === 'builder') builderSeen = true;\n}\n\n// На HEAD не должно остаться заготовок оркестратора.\nconst stubHits = gitRaw(['grep', '-n', '-F', marker, head, '--', 'src', 'src-tauri/src']).out.split('\\n').filter(Boolean);\nfor (const h of stubHits) violations.push(`HEAD: осталась заготовка ${marker}: ${h.replace(`${head}:`, '')}`);\n\nconst res = { ok: violations.length === 0, base, head, commits: perCommit, violations, warnings };\nif (argv.includes('--json')) console.log(JSON.stringify(res, null, 2));\nelse {\n  for (const c of perCommit) console.log(`${c.sha} [${c.role.padEnd(12)}] ${c.subject} (${c.files} файлов)`);\n  for (const w of warnings) console.log(`~ ${w}`);\n  for (const x of violations) console.log(`! ${x}`);\n  console.log(res.ok ? `ROLES OK (${commitBlocks.length} коммитов)` : `ROLES VIOLATED (${violations.length})`);\n}\nprocess.exit(res.ok ? 0 : 1);\n"), "deleted": Bool(false), "partial_patches": Array [], "path": String("f:/ai/antigravity/scripts/check_roles.mjs")}}, "gates": Object {"build": Null, "cargo_test": Null, "tests": Null, "typecheck": Null}, "step_idx": Number(470)}, "step_count": Number(44)}
 right: Object {"cascade_id": String("55a0438d-795f-4fd9-9c8d-90f46d23ee3e"), "first_idx": Number(16), "last_idx": Number(470), "snapshot": Object {"files": Object {"f:/ai/antigravity/scripts/check_roles.mjs": Object {"completeness": String("Conflict"), "conflicts": Array [Object {"call_id": String("call_46959"), "reason": String("TargetNotFound"), "replacement": String("const stubHits = gitRaw(['grep', '-n', '-F', marker, head, '--', 'src', 'src-tauri/src']).out.split('\\n').filter(Boolean);"), "step_idx": Number(470), "target": String("const stubHits = gitRaw(['grep', '-n', '-F', marker, head, '--', 'src']).out.split('\\n').filter(Boolean);"), "tool": String("edit_file")}], "content": String("#!/usr/bin/env node\n// Проверка разделения ролей по истории git: кто что имел право менять.\n// Usage: node scripts/check_roles.mjs --base <SHA> [--head <SHA>] [--json]\n// Правила — в scripts/roles.config.json. Каждый коммит в BASE..HEAD обязан иметь трейлер \"Role: <роль>\"\n// (git commit -m \"...\" --trailer \"Role: builder\") и менять только разрешённые этой роли файлы.\n// Дополнительно: защищённые ключи JSON (напр. scripts.test в package.json) меняют только их владельцы;\n// на HEAD в src/ не должно остаться маркеров CONTRACT-STUB; удаление проверок в тестах после\n// появления реализации — предупреждение для аудитора.\n// Коды выхода: 0 — нарушений нет · 1 — есть нарушения · 2 — ошибка использования/конфига.\nimport fs from 'node:fs';\nimport path from 'node:path';\nimport { spawnSync } from 'node:child_process';\n\nconst argv = process.argv.slice(2);\nconst opt = (n) => { const i = argv.indexOf(n); return i === -1 ? undefined : argv[i + 1]; };\nconst usage = (m) => { if (m) console.error(`[roles] ${m}`); console.error('usage: node scripts/check_roles.mjs --base <SHA> [--head <SHA>] [--json]'); process.exit(2); };\n\nconst gitRaw = (args) => {\n  const r = spawnSync('git', args, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });\n  return { ok: r.status === 0, out: r.stdout || '', err: r.stderr || '' };\n};\nconst git = (args) => { const r = gitRaw(args); if (!r.ok) usage(`git ${args.join(' ')}: ${r.err.trim()}`); return r.out; };\n\nconst ROOT = fs.existsSync(path.join(process.cwd(), '.git')) ? process.cwd() : (gitRaw(['rev-parse', '--show-toplevel']).out.trim() || process.cwd());\nprocess.chdir(ROOT);\n\nconst base = opt('--base');\nconst head = opt('--head') || 'HEAD';\nif (!base) usage('не задан --base');\n\nconst cfgPath = path.join(ROOT, 'scripts', 'roles.config.json');\nlet cfg;\ntry { cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8').replace(/^\\uFEFF/, '')); }\ncatch (e) { usage(`не удалось прочитать ${cfgPath}: ${e.message}`); }\nif (!cfg.roles || typeof cfg.roles !== 'object') usage('в конфиге нет roles');\nconst trailer = cfg.trailer || 'Role';\nconst marker = cfg.stub_marker || 'CONTRACT-STUB';\n\n// glob → RegExp: ** — любые каталоги, * — внутри одного сегмента, ? — один символ. Шаблон без \"/\" ищется в любом каталоге.\nconst globCache = new Map();\nfunction globRe(glob) {\n  if (globCache.has(glob)) return globCache.get(glob);\n  let g = glob.includes('/') ? glob : `**/${glob}`;\n  let re = '';\n  for (let i = 0; i < g.length; i++) {\n    const c = g[i];\n    if (c === '*' && g[i + 1] === '*') {\n      if (g[i + 2] === '/') { re += '(?:.*/)?'; i += 2; } else { re += '.*'; i += 1; }\n    } else if (c === '*') re += '[^/]*';\n    else if (c === '?') re += '[^/]';\n    else re += c.replace(/[.+^${}()|[\\]\\\\]/g, '\\\\$&');\n  }\n  const r = new RegExp(`^${re}$`);\n  globCache.set(glob, r);\n  return r;\n}\nconst matchAny = (file, globs = []) => globs.some((g) => globRe(g).test(file));\n\nconst getKey = (obj, key) => key.split('.').reduce((o, k) => (o && typeof o === 'object' ? o[k] : undefined), obj);\nconst readJsonAt = (sha, file) => {\n  const r = gitRaw(['show', `${sha}:${file}`]);\n  if (!r.ok) return undefined;\n  try { return JSON.parse(r.out.replace(/^\\uFEFF/, '')); } catch { return null; }\n};\n\nconst logR = gitRaw(['log', '--reverse', '--name-status', `--format=%x1e%H%x1f%s%x1f%P%x1f%(trailers:key=${trailer},valueonly,separator=%x2C)%x1f`, `${base}..${head}`]);\nif (!logR.ok) {\n  for (const ref of [base, head]) if (!gitRaw(['rev-parse', '--verify', `${ref}^{commit}`]).ok) usage(`неизвестный коммит: ${ref}`);\n  usage(`git log: ${logR.err.trim()}`);\n}\nconst logOut = logR.out;\nconst commitBlocks = logOut.split('\\x1e').filter((b) => b.trim());\nconst violations = [];\nconst warnings = [];\nconst perCommit = [];\nlet builderSeen = false;\n\nfor (const block of commitBlocks) {\n  const [shaTrim, subjectTrim, parentsTrim, rawRoles, rawChanges] = block.split('\\x1f');\n  const sha = shaTrim.trim();\n  const short = sha.slice(0, 7);\n  const subject = (subjectTrim || '').trim();\n  const parents = (parentsTrim || '').trim().split(' ').filter(Boolean);\n  const roles = (rawRoles || '').trim().split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);\n  const v = (msg) => violations.push(`${short} «${subject}»: ${msg}`);\n\n  if (parents.length > 1) { v('merge-коммит в проверяемом диапазоне — роли проверяются по линейной истории (rebase/squash)'); continue; }\n  if (roles.length === 0) { v(`нет трейлера «${trailer}: <роль>»`); continue; }\n  if (new Set(roles).size > 1) { v(`несколько ролей в одном коммите: ${roles.join(', ')}`); continue; }\n  const role = roles[0];\n  const rc = cfg.roles[role];\n  if (!rc) { v(`неизвестная роль «${role}»`); continue; }\n\n  const changes = (rawChanges || '').split('\\n').map((l) => l.trim()).filter(Boolean)\n    .map((l) => { const p = l.split('\\t'); return { status: p[0], file: p[p.length - 1], from: p.length > 2 ? p[1] : null }; });\n  perCommit.push({ sha: short, role, subject, files: changes.length });\n\n  for (const { status, file, from } of changes) {\n    for (const f of from ? [from, file] : [file]) {\n      if (matchAny(f, cfg.always_allow)) continue;\n      if (matchAny(f, rc.deny)) v(`роль ${role} не может менять ${f} (запрещено)`);\n      else if (!matchAny(f, rc.allow)) v(`роль ${role} не может менять ${f} (вне разрешённых путей)`);\n    }\n    // Оркестратор кладёт в src только заготовки интерфейса с маркером.\n    if (rc.require_marker_in && matchAny(file, rc.require_marker_in) && status[0] !== 'D') {\n      const content = gitRaw(['show', `${sha}:${file}`]).out;\n      if (!content.includes(marker)) v(`роль ${role}: ${file} без маркера ${marker} — оркестратор пишет только заготовки интерфейса`);\n    }\n  }\n\n  // Защищённые ключи JSON (подмена \"test\": \"exit 0\" и т.п.).\n  for (const [file, rule] of Object.entries(cfg.protected_json_keys || {})) {\n    if (!changes.some((c) => c.file === file)) continue;\n    if ((rule.owners || []).includes(role)) continue;\n    const before = parents[0] ? readJsonAt(parents[0], file) : undefined;\n    const after = readJsonAt(sha, file);\n    for (const key of rule.keys || []) {\n      if (JSON.stringify(getKey(before, key)) !== JSON.stringify(getKey(after, key))) {\n        v(`роль ${role} изменила защищённый ключ ${file} → ${key} (владельцы: ${rule.owners.join(', ')})`);\n      }\n    }\n  }\n\n  // Удаление проверок в тестах после появления реализации — сигнал возможного ослабления.\n  if (role === 'tester' && builderSeen) {\n    const testFiles = changes.filter((c) => matchAny(c.file, cfg.roles.tester.allow) && !/package(-lock)?\\.json$/.test(c.file)).map((c) => c.file);\n    if (testFiles.length) {\n      const diff = git(['show', '--format=', '--unified=0', sha, '--', ...testFiles]);\n      const removed = diff.split('\\n').filter((l) => l.startsWith('-') && !l.startsWith('---') && /\\b(assert\\w*|expect|should|toBe|toEqual|assert_eq!|require\\.)/.test(l)).length;\n      if (removed) warnings.push(`${short} «${subject}»: tester удалил/изменил ${removed} строк с проверками после реализации — аудитор обязан проверить «было → стало → почему»`);\n    }\n  }\n  if (role === 'builder') builderSeen = true;\n}\n\n// На HEAD не должно остаться заготовок оркестратора.\nconst stubHits = gitRaw(['grep', '-n', '-F', marker, head, '--', 'src', 'src-tauri/src']).out.split('\\n').filter(Boolean);\nfor (const h of stubHits) violations.push(`HEAD: осталась заготовка ${marker}: ${h.replace(`${head}:`, '')}`);\n\nconst res = { ok: violations.length === 0, base, head, commits: perCommit, violations, warnings };\nif (argv.includes('--json')) console.log(JSON.stringify(res, null, 2));\nelse {\n  for (const c of perCommit) console.log(`${c.sha} [${c.role.padEnd(12)}] ${c.subject} (${c.files} файлов)`);\n  for (const w of warnings) console.log(`~ ${w}`);\n  for (const x of violations) console.log(`! ${x}`);\n  console.log(res.ok ? `ROLES OK (${commitBlocks.length} коммитов)` : `ROLES VIOLATED (${violations.length})`);\n}\nprocess.exit(res.ok ? 0 : 1);\n"), "deleted": Bool(false), "partial_patches": Array [], "path": String("f:/ai/antigravity/scripts/check_roles.mjs")}}, "gates": Object {"build": Null, "cargo_test": Null, "tests": Null, "typecheck": Null}, "step_idx": Number(470)}, "step_count": Number(44)}
---- interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds stdout ----
thread 'interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds' (27192) panicked at src\interfaces\timetravel_ipc_tests.rs:353:5:
assertion `left == right` failed
  left: 0
 right: 10
failures:
    interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id
    interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds
    interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt
test result: FAILED. 5 passed; 3 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.04s
error: test failed, to rerun pass `--lib`
```

### RUN-3706 — MUT-003 restored
- Время: 2026-11-12T06:38:14.826Z · длительность 3.7s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3706.log` (sha256 e2dc3354121243b3)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.04s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 3.54s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 8 tests
test interfaces::timetravel_ipc_tests::a2_empty_session_in_cache_returns_empty_session_without_out_of_range_or_panic ... ok
test interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded ... ok
test interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages ... ok
test interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched ... ok
test interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic ... ok
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... ok
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... ok
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.04s
```

### MUT-003 — итог: timetravel_ipc: first_idx from first step
- HEAD: `f41bc2f`
- blob: `28c814dada0b1cbb00b763d3c13e7b6e016e55a7`
- Файл: `src-tauri/src/interfaces/timetravel_ipc.rs` (sha256: 523f0537fd5e2e56bcacc1e6097724f645c2d1d0af4c9ad9a64b1547f74063da · sha256 до/после: 523f0537fd5e / 523f0537fd5e)
- Мутация: `first_idx: first.idx,` → `first_idx: 0,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests` · сборка: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Прогоны: baseline RUN-3703 (exit 0) · build RUN-3704 (exit 0) · mutant RUN-3705 (exit 101) · restored RUN-3706 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 8 failed)**

### MUT-004 — timetravel_ipc: poisoned mutex error code (начат)
### RUN-3707 — MUT-004 baseline
- Время: 2026-11-12T06:38:26.463Z · длительность 0.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3707.log` (sha256 621bc46847f09a5f)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.04s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.67s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 8 tests
test interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages ... ok
test interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded ... ok
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... ok
test interfaces::timetravel_ipc_tests::a2_empty_session_in_cache_returns_empty_session_without_out_of_range_or_panic ... ok
test interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic ... ok
test interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched ... ok
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... ok
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.04s
```

### RUN-3708 — MUT-004 mutant build
- Время: 2026-11-12T06:38:27.426Z · длительность 3.5s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3708.log` (sha256 1029d4321039aea3)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 3.41s
  Executable unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
```

### RUN-3709 — MUT-004 mutant
- Время: 2026-11-12T06:38:31.053Z · длительность 0.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3709.log` (sha256 9af0103c74e0325b)

```text
test interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic ... FAILED
thread '<unnamed>' (21452) panicked at src\interfaces\timetravel_ipc_tests.rs:209:9:
thread 'interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic' (17416) panicked at src\interfaces\timetravel_ipc_tests.rs:220:5:
test result: FAILED. 7 passed; 1 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
error: test failed, to rerun pass `--lib`
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.67s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 8 tests
test interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded ... ok
test interfaces::timetravel_ipc_tests::a2_empty_session_in_cache_returns_empty_session_without_out_of_range_or_panic ... ok
test interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages ... ok
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... ok
test interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched ... ok
test interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic ... FAILED
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... ok
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... ok
failures:
---- interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic stdout ----
thread '<unnamed>' (21452) panicked at src\interfaces\timetravel_ipc_tests.rs:209:9:
intentional poison
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
thread 'interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic' (17416) panicked at src\interfaces\timetravel_ipc_tests.rs:220:5:
assertion `left == right` failed
  left: Some("session_not_loaded")
 right: Some("internal")
failures:
    interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic
test result: FAILED. 7 passed; 1 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
error: test failed, to rerun pass `--lib`
```

### RUN-3710 — MUT-004 restored
- Время: 2026-11-12T06:38:31.987Z · длительность 3.6s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3710.log` (sha256 14924c74dfd0c082)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 3.41s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 8 tests
test interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded ... ok
test interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages ... ok
test interfaces::timetravel_ipc_tests::a2_empty_session_in_cache_returns_empty_session_without_out_of_range_or_panic ... ok
test interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic ... ok
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... ok
test interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched ... ok
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... ok
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
```

### MUT-004 — итог: timetravel_ipc: poisoned mutex error code
- HEAD: `f41bc2f`
- blob: `28c814dada0b1cbb00b763d3c13e7b6e016e55a7`
- Файл: `src-tauri/src/interfaces/timetravel_ipc.rs` (sha256: 523f0537fd5e2e56bcacc1e6097724f645c2d1d0af4c9ad9a64b1547f74063da · sha256 до/после: 523f0537fd5e / 523f0537fd5e)
- Мутация: `IpcError::new("internal", format!("session cache lock poisoned: {e}"))` → `IpcError::new("session_not_loaded", format!("session cache lock poisoned: {e}"))`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests` · сборка: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Прогоны: baseline RUN-3707 (exit 0) · build RUN-3708 (exit 0) · mutant RUN-3709 (exit 101) · restored RUN-3710 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-005 — timetravel_ipc: replace existing session in remember_session (начат)
### RUN-3711 — MUT-005 baseline
- Время: 2026-11-12T06:38:41.438Z · длительность 0.9s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3711.log` (sha256 117d2f6fa413509f)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.78s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 8 tests
test interfaces::timetravel_ipc_tests::a2_empty_session_in_cache_returns_empty_session_without_out_of_range_or_panic ... ok
test interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded ... ok
test interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched ... ok
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... ok
test interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic ... ok
test interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages ... ok
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... ok
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
```

### RUN-3712 — MUT-005 mutant build
- Время: 2026-11-12T06:38:42.525Z · длительность 4.3s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3712.log` (sha256 c22e38b01f37acc6)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 4.17s
  Executable unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
```

### RUN-3713 — MUT-005 mutant
- Время: 2026-11-12T06:38:46.959Z · длительность 0.9s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3713.log` (sha256 c072954029143a0f)

```text
test interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages ... FAILED
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... FAILED
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... FAILED
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... FAILED
thread 'interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages' (9936) panicked at src\interfaces\timetravel_ipc_tests.rs:302:5:
thread 'interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id' (28068) panicked at src\interfaces\timetravel_ipc_tests.rs:133:53:
thread 'interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt' (27256) panicked at src\interfaces\timetravel_ipc_tests.rs:391:64:
thread 'interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds' (27656) panicked at src\interfaces\timetravel_ipc_tests.rs:351:52:
test result: FAILED. 4 passed; 4 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
error: test failed, to rerun pass `--lib`
--- tail ---
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... FAILED
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... FAILED
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... FAILED
failures:
---- interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages stdout ----
thread 'interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages' (9936) panicked at src\interfaces\timetravel_ipc_tests.rs:302:5:
assertion `left == right` failed
  left: Some("session_not_loaded")
 right: Some("invalid_session")
---- interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id stdout ----
thread 'interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id' (28068) panicked at src\interfaces\timetravel_ipc_tests.rs:133:53:
sess-a must be evicted: TimeTravelSnapshotDto { cascade_id: "sess-a", step_count: 2, first_idx: 0, last_idx: 1, snapshot: SessionSnapshot { step_idx: 1, files: {"f:/repo/a.ts": FileSnapshot { path: "f:/repo/a.ts", completeness: Full, content: Some("v1\n"), partial_patches: [], conflicts: [], deleted: false }}, gates: GateSummary { typecheck: None, build: None, tests: None, cargo_test: None } } }
---- interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt stdout ----
thread 'interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt' (27256) panicked at src\interfaces\timetravel_ipc_tests.rs:391:64:
snapshot excerpt step 470: IpcError { message: "cached session is '7363ff4a-5f34-40b5-85c8-0b899c254816', requested '55a0438d-795f-4fd9-9c8d-90f46d23ee3e'", code: Some("session_not_loaded") }
---- interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds stdout ----
thread 'interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds' (27656) panicked at src\interfaces\timetravel_ipc_tests.rs:351:52:
snapshot in idx gap: IpcError { message: "cached session is '7363ff4a-5f34-40b5-85c8-0b899c254816', requested 'gap-sess'", code: Some("session_not_loaded") }
failures:
    interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id
    interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages
    interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds
    interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt
test result: FAILED. 4 passed; 4 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
error: test failed, to rerun pass `--lib`
```

### RUN-3714 — MUT-005 restored
- Время: 2026-11-12T06:38:48.001Z · длительность 4.2s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3714.log` (sha256 99889f4953d27eb2)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 4.02s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 8 tests
test interfaces::timetravel_ipc_tests::a2_empty_session_in_cache_returns_empty_session_without_out_of_range_or_panic ... ok
test interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages ... ok
test interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded ... ok
test interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic ... ok
test interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched ... ok
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... ok
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... ok
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.03s
```

### MUT-005 — итог: timetravel_ipc: replace existing session in remember_session
- HEAD: `f41bc2f`
- blob: `28c814dada0b1cbb00b763d3c13e7b6e016e55a7`
- Файл: `src-tauri/src/interfaces/timetravel_ipc.rs` (sha256: 523f0537fd5e2e56bcacc1e6097724f645c2d1d0af4c9ad9a64b1547f74063da · sha256 до/после: 523f0537fd5e / 523f0537fd5e)
- Мутация: `let mut guard = lock_cache(cache)?;` → `let mut guard = lock_cache(cache)?; if guard.is_some() { return Ok(()); }`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests` · сборка: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Прогоны: baseline RUN-3711 (exit 0) · build RUN-3712 (exit 0) · mutant RUN-3713 (exit 101) · restored RUN-3714 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 8 failed)**

### MUT-006 — session_ipc: drop remember_session in load_session_details (начат)
### RUN-3715 — MUT-006 baseline
- Время: 2026-11-12T06:39:13.079Z · длительность 1.9s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3715.log` (sha256 56a7ca2840092f7f)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 7ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  07:39:14
   Duration  584ms (transform 48ms, setup 0ms, collect 51ms, tests 7ms, environment 0ms, prepare 186ms)
```

### RUN-3716 — MUT-006 mutant build
- Время: 2026-11-12T06:39:15.062Z · длительность 5.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo check --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3716.log` (sha256 1c0aed240c33ae59)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
warning: unused variable: `cache`
   --> src\interfaces\session_ipc.rs:267:5
    |
267 |     cache: tauri::State<'_, LoadedSessionCache>,
    |     ^^^^^ help: if this is intentional, prefix it with an underscore: `_cache`
    |
    = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default
warning: `antigravity-inspector` (lib) generated 1 warning (run `cargo fix --lib -p antigravity-inspector` to apply 1 suggestion)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 5.70s
```

### RUN-3717 — MUT-006 mutant
- Время: 2026-11-12T06:39:20.959Z · длительность 2.0s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3717.log` (sha256 6ad4613c41d0c23e)

```text
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе 7ms
AssertionError: load_session_details: не вызывает remember_session: expected null not to be null
 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ❯ tests/timetravel_ipc_setup.test.ts (4 tests | 1 failed) 16ms
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S1: lib.rs регистрирует .manage(LoadedSessionCache::default()) 3ms
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S2: lib.rs регистрирует get_timetravel_snapshot в generate_handler! и сохраняет прежние 4 команды 2ms
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе 7ms
     → load_session_details: не вызывает remember_session: expected null not to be null
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S4: *_from_roots и *_from_path сохраняют прежние сигнатуры и не вызывают remember_session 1ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/timetravel_ipc_setup.test.ts > подключение Time-Travel IPC в lib.rs и session_ipc.rs > S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе
AssertionError: load_session_details: не вызывает remember_session: expected null not to be null
 ❯ tests/timetravel_ipc_setup.test.ts:88:74
     86|       const rememberMatch = /remember_session\s*\(([^)]*)\)/.exec(body…
     87|       expect(helperPos, `${name}: не вызывает ${helperName}`).toBeGrea…
     88|       expect(rememberMatch, `${name}: не вызывает remember_session`).n…
       |                                                                          ^
     89| 
     90|       const rememberPos = rememberMatch!.index;
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  07:39:22
   Duration  612ms (transform 50ms, setup 0ms, collect 56ms, tests 16ms, environment 0ms, prepare 212ms)
```

### RUN-3718 — MUT-006 restored
- Время: 2026-11-12T06:39:23.056Z · длительность 1.9s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3718.log` (sha256 eb3bff76ee215ba3)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 7ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  07:39:24
   Duration  538ms (transform 50ms, setup 0ms, collect 51ms, tests 7ms, environment 0ms, prepare 183ms)
```

### MUT-006 — итог: session_ipc: drop remember_session in load_session_details
- HEAD: `f41bc2f`
- blob: `a3dad57d34dd69ccbe3d4d6201d8da944552a905`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 97eeae1e7618f9bb6e7f0b50105e0c33154cd5ff83665659333cfeddc1cf8f9a · sha256 до/после: 97eeae1e7618 / 97eeae1e7618)
- Мутация: `    })
    .await
    .map_err(|e| IpcError::new("internal", e.to_string()))??;
    remember_session(&cache, &dto.cascade_id, &dto.steps)?;` → `    })
    .await
    .map_err(|e| IpcError::new("internal", e.to_string()))??;`
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts` · сборка: `cargo check --manifest-path src-tauri/Cargo.toml`
- Прогоны: baseline RUN-3715 (exit 0) · build RUN-3716 (exit 0) · mutant RUN-3717 (exit 1) · restored RUN-3718 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 4 failed)**

### MUT-007 — session_ipc: drop remember_session in open_session_db (начат)
### RUN-3719 — MUT-007 baseline
- Время: 2026-11-12T06:39:31.984Z · длительность 1.9s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3719.log` (sha256 67b199c36fb6c597)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 7ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  07:39:33
   Duration  584ms (transform 58ms, setup 0ms, collect 58ms, tests 7ms, environment 0ms, prepare 199ms)
```

### RUN-3720 — MUT-007 mutant build
- Время: 2026-11-12T06:39:33.960Z · длительность 1.7s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo check --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3720.log` (sha256 54ac6f074ae835b5)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
warning: unused variable: `cache`
   --> src\interfaces\session_ipc.rs:284:5
    |
284 |     cache: tauri::State<'_, LoadedSessionCache>,
    |     ^^^^^ help: if this is intentional, prefix it with an underscore: `_cache`
    |
    = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default
warning: `antigravity-inspector` (lib) generated 1 warning (run `cargo fix --lib -p antigravity-inspector` to apply 1 suggestion)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 1.64s
```

### RUN-3721 — MUT-007 mutant
- Время: 2026-11-12T06:39:35.836Z · длительность 1.9s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3721.log` (sha256 6df7b39af1c45d95)

```text
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе 8ms
AssertionError: open_session_db: не вызывает remember_session: expected null not to be null
 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ❯ tests/timetravel_ipc_setup.test.ts (4 tests | 1 failed) 14ms
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S1: lib.rs регистрирует .manage(LoadedSessionCache::default()) 2ms
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S2: lib.rs регистрирует get_timetravel_snapshot в generate_handler! и сохраняет прежние 4 команды 2ms
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе 8ms
     → open_session_db: не вызывает remember_session: expected null not to be null
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S4: *_from_roots и *_from_path сохраняют прежние сигнатуры и не вызывают remember_session 1ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/timetravel_ipc_setup.test.ts > подключение Time-Travel IPC в lib.rs и session_ipc.rs > S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе
AssertionError: open_session_db: не вызывает remember_session: expected null not to be null
 ❯ tests/timetravel_ipc_setup.test.ts:88:74
     86|       const rememberMatch = /remember_session\s*\(([^)]*)\)/.exec(body…
     87|       expect(helperPos, `${name}: не вызывает ${helperName}`).toBeGrea…
     88|       expect(rememberMatch, `${name}: не вызывает remember_session`).n…
       |                                                                          ^
     89| 
     90|       const rememberPos = rememberMatch!.index;
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  07:39:36
   Duration  603ms (transform 54ms, setup 0ms, collect 45ms, tests 14ms, environment 0ms, prepare 187ms)
```

### RUN-3722 — MUT-007 restored
- Время: 2026-11-12T06:39:37.809Z · длительность 1.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3722.log` (sha256 3b6b38e209b8c16d)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 7ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  07:39:38
   Duration  560ms (transform 44ms, setup 0ms, collect 49ms, tests 7ms, environment 0ms, prepare 160ms)
```

### MUT-007 — итог: session_ipc: drop remember_session in open_session_db
- HEAD: `f41bc2f`
- blob: `a3dad57d34dd69ccbe3d4d6201d8da944552a905`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 97eeae1e7618f9bb6e7f0b50105e0c33154cd5ff83665659333cfeddc1cf8f9a · sha256 до/после: 97eeae1e7618 / 97eeae1e7618)
- Мутация: `open_session_db_from_path(&path))
        .await
        .map_err(|e| IpcError::new("internal", e.to_string()))??;
    remember_session(&cache, &dto.cascade_id, &dto.steps)?;` → `open_session_db_from_path(&path))
        .await
        .map_err(|e| IpcError::new("internal", e.to_string()))??;`
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts` · сборка: `cargo check --manifest-path src-tauri/Cargo.toml`
- Прогоны: baseline RUN-3719 (exit 0) · build RUN-3720 (exit 0) · mutant RUN-3721 (exit 1) · restored RUN-3722 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 4 failed)**

### MUT-008 — session_ipc: remember_session before load_session_details result (начат)
### RUN-3723 — MUT-008 baseline
- Время: 2026-11-12T06:39:48.539Z · длительность 2.4s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3723.log` (sha256 c51eff2b4be153a4)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 11ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  07:39:50
   Duration  615ms (transform 63ms, setup 0ms, collect 71ms, tests 11ms, environment 0ms, prepare 199ms)
```

### RUN-3724 — MUT-008 mutant build
- Время: 2026-11-12T06:39:51.015Z · длительность 1.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo check --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3724.log` (sha256 75f30724304ae948)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 1.67s
```

### RUN-3725 — MUT-008 mutant
- Время: 2026-11-12T06:39:52.922Z · длительность 2.6s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3725.log` (sha256 568d7b8570adeda0)

```text
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе 7ms
AssertionError: load_session_details: load_session_details_from_roots обязан выполняться до remember_session: expected 205 to be less than 105
 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ❯ tests/timetravel_ipc_setup.test.ts (4 tests | 1 failed) 15ms
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S1: lib.rs регистрирует .manage(LoadedSessionCache::default()) 2ms
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S2: lib.rs регистрирует get_timetravel_snapshot в generate_handler! и сохраняет прежние 4 команды 2ms
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе 7ms
     → load_session_details: load_session_details_from_roots обязан выполняться до remember_session: expected 205 to be less than 105
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S4: *_from_roots и *_from_path сохраняют прежние сигнатуры и не вызывают remember_session 2ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/timetravel_ipc_setup.test.ts > подключение Time-Travel IPC в lib.rs и session_ipc.rs > S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе
AssertionError: load_session_details: load_session_details_from_roots обязан выполняться до remember_session: expected 205 to be less than 105
 ❯ tests/timetravel_ipc_setup.test.ts:94:9
     92|         helperPos,
     93|         `${name}: ${helperName} обязан выполняться до remember_session…
     94|       ).toBeLessThan(rememberPos);
       |         ^
     95| 
     96|       const between = body.slice(helperPos, rememberPos);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  07:39:54
   Duration  743ms (transform 53ms, setup 0ms, collect 59ms, tests 15ms, environment 0ms, prepare 228ms)
```

### RUN-3726 — MUT-008 restored
- Время: 2026-11-12T06:39:55.611Z · длительность 1.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3726.log` (sha256 68ca61d48e9aa7d4)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 7ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  07:39:56
   Duration  493ms (transform 40ms, setup 0ms, collect 43ms, tests 7ms, environment 0ms, prepare 141ms)
```

### MUT-008 — итог: session_ipc: remember_session before load_session_details result
- HEAD: `f41bc2f`
- blob: `a3dad57d34dd69ccbe3d4d6201d8da944552a905`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 97eeae1e7618f9bb6e7f0b50105e0c33154cd5ff83665659333cfeddc1cf8f9a · sha256 до/после: 97eeae1e7618 / 97eeae1e7618)
- Мутация: `let dto = tauri::async_runtime::spawn_blocking(move || {` → `let _ = remember_session(&cache, "", &[]); let dto = tauri::async_runtime::spawn_blocking(move || {`
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts` · сборка: `cargo check --manifest-path src-tauri/Cargo.toml`
- Прогоны: baseline RUN-3723 (exit 0) · build RUN-3724 (exit 0) · mutant RUN-3725 (exit 1) · restored RUN-3726 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 4 failed)**

### MUT-009 — session_ipc: remember_session before open_session_db result (начат)
### RUN-3727 — MUT-009 baseline
- Время: 2026-11-12T06:40:03.837Z · длительность 2.2s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3727.log` (sha256 3cb7587477a73357)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 7ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  07:40:05
   Duration  761ms (transform 51ms, setup 0ms, collect 57ms, tests 7ms, environment 0ms, prepare 233ms)
```

### RUN-3728 — MUT-009 mutant build
- Время: 2026-11-12T06:40:06.171Z · длительность 1.6s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo check --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3728.log` (sha256 e309ca15bd3481aa)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 1.52s
```

### RUN-3729 — MUT-009 mutant
- Время: 2026-11-12T06:40:07.924Z · длительность 2.0s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3729.log` (sha256 a0b841673751244f)

```text
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе 8ms
AssertionError: open_session_db: open_session_db_from_path обязан выполняться до remember_session: expected 104 to be less than 14
 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ❯ tests/timetravel_ipc_setup.test.ts (4 tests | 1 failed) 15ms
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S1: lib.rs регистрирует .manage(LoadedSessionCache::default()) 3ms
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S2: lib.rs регистрирует get_timetravel_snapshot в generate_handler! и сохраняет прежние 4 команды 2ms
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе 8ms
     → open_session_db: open_session_db_from_path обязан выполняться до remember_session: expected 104 to be less than 14
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S4: *_from_roots и *_from_path сохраняют прежние сигнатуры и не вызывают remember_session 2ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/timetravel_ipc_setup.test.ts > подключение Time-Travel IPC в lib.rs и session_ipc.rs > S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе
AssertionError: open_session_db: open_session_db_from_path обязан выполняться до remember_session: expected 104 to be less than 14
 ❯ tests/timetravel_ipc_setup.test.ts:94:9
     92|         helperPos,
     93|         `${name}: ${helperName} обязан выполняться до remember_session…
     94|       ).toBeLessThan(rememberPos);
       |         ^
     95| 
     96|       const between = body.slice(helperPos, rememberPos);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  07:40:09
   Duration  689ms (transform 73ms, setup 0ms, collect 80ms, tests 15ms, environment 0ms, prepare 192ms)
```

### RUN-3730 — MUT-009 restored
- Время: 2026-11-12T06:40:10.047Z · длительность 2.1s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3730.log` (sha256 5065ab1b54a9e431)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 9ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  07:40:11
   Duration  698ms (transform 52ms, setup 0ms, collect 55ms, tests 9ms, environment 0ms, prepare 187ms)
```

### MUT-009 — итог: session_ipc: remember_session before open_session_db result
- HEAD: `f41bc2f`
- blob: `a3dad57d34dd69ccbe3d4d6201d8da944552a905`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 97eeae1e7618f9bb6e7f0b50105e0c33154cd5ff83665659333cfeddc1cf8f9a · sha256 до/после: 97eeae1e7618 / 97eeae1e7618)
- Мутация: `let dto = tauri::async_runtime::spawn_blocking(move || open_session_db_from_path(&path))` → `let _ = remember_session(&cache, "", &[]); let dto = tauri::async_runtime::spawn_blocking(move || open_session_db_from_path(&path))`
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts` · сборка: `cargo check --manifest-path src-tauri/Cargo.toml`
- Прогоны: baseline RUN-3727 (exit 0) · build RUN-3728 (exit 0) · mutant RUN-3729 (exit 1) · restored RUN-3730 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 4 failed)**

### MUT-010 — lib.rs: drop manage LoadedSessionCache (начат)
### RUN-3731 — MUT-010 baseline
- Время: 2026-11-12T06:40:18.122Z · длительность 2.3s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3731.log` (sha256 b47964efccd7c8ee)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 10ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  07:40:19
   Duration  766ms (transform 56ms, setup 0ms, collect 61ms, tests 10ms, environment 0ms, prepare 265ms)
```

### RUN-3732 — MUT-010 mutant build
- Время: 2026-11-12T06:40:20.582Z · длительность 2.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo check --manifest-path src-tauri/Cargo.toml`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3732.log` (sha256 452b71cc5a491064)

```text
error[E0425]: cannot find value `label` in this scope
error[E0308]: mismatched types
error[E0308]: mismatched types
error[E0308]: mismatched types
error[E0308]: mismatched types
error[E0308]: mismatched types
error[E0308]: `match` arms have incompatible types
error: could not compile `antigravity-inspector` (lib) due to 7 previous errors
--- tail ---
    |
 10 |   --label        .invoke_handler(tauri::generate_handler![
    |  ________________________________^
 11 | |             interfaces::ipc_commands::get_system_status,
 12 | |             interfaces::session_ipc::list_antigravity_sessions,
 13 | |             interfaces::session_ipc::load_session_details,
 14 | |             interfaces::session_ipc::open_session_db,
 15 | |             interfaces::timetravel_ipc::get_timetravel_snapshot
 16 | |         ])
    | |         ^
    | |         |
    | |_________expected `bool`, found `!`
    |           `match` arms have incompatible types
    |
   ::: src\interfaces\timetravel_ipc.rs:115:1
    |
115 |   #[tauri::command]
    |   ----------------- this and all prior arms are found to be of type `bool`
    |
    = note: expected type `bool`
               found type `!`
    = note: this error originates in the macro `tauri::generate_handler` (in Nightly builds, run with -Z macro-backtrace for more info)
Some errors have detailed explanations: E0308, E0425.
For more information about an error, try `rustc --explain E0308`.
error: could not compile `antigravity-inspector` (lib) due to 7 previous errors
```

### RUN-3733 — MUT-010 restored
- Время: 2026-11-12T06:40:23.556Z · длительность 1.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3733.log` (sha256 edcaeb655f6bfa77)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 6ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  07:40:24
   Duration  576ms (transform 43ms, setup 0ms, collect 47ms, tests 6ms, environment 0ms, prepare 187ms)
```

### MUT-010 — итог: lib.rs: drop manage LoadedSessionCache
- HEAD: `f41bc2f`
- blob: `962b9470f6c468784b71895e91f053a31c95f61a`
- Файл: `src-tauri/src/lib.rs` (sha256: 5d227f221db1aa5014e435675bfb87bd33f61b013b74f5486efc30058ee9e9f6 · sha256 до/после: 5d227f221db1 / 5d227f221db1)
- Мутация: `        .manage(interfaces::timetravel_ipc::LoadedSessionCache::default())
` → `--label`
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts` · сборка: `cargo check --manifest-path src-tauri/Cargo.toml`
- Прогоны: baseline RUN-3731 (exit 0) · build RUN-3732 (exit 101) · restored RUN-3733 (exit 0)
- **Вердикт: INVALID (мутант не собирается — мутация должна менять поведение, а не ломать синтаксис/типы)**

### MUT-011 — lib.rs: drop manage LoadedSessionCache (начат)
### RUN-3734 — MUT-011 baseline
- Время: 2026-11-12T06:40:39.037Z · длительность 1.5s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3734.log` (sha256 6647652a48ebcf99)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 6ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  07:40:39
   Duration  433ms (transform 37ms, setup 0ms, collect 40ms, tests 6ms, environment 0ms, prepare 133ms)
```

### RUN-3735 — MUT-011 mutant build
- Время: 2026-11-12T06:40:40.644Z · длительность 2.0s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo check --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3735.log` (sha256 5b555c0f922c95af)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 1.89s
```

### RUN-3736 — MUT-011 mutant
- Время: 2026-11-12T06:40:42.714Z · длительность 1.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3736.log` (sha256 4a5bc3d8deadc1ca)

```text
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S1: lib.rs регистрирует .manage(LoadedSessionCache::default()) 8ms
AssertionError: expected 'pub mod analysis;\npub mod domain;\np…' to match /\.manage\(\s*(?:[A-Za-z_][A-Za-z0-9_:…/
 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
--- tail ---
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![
            interfaces::ipc_commands::get_system_status,
            interfaces::session_ipc::list_antigravity_sessions,
            interfaces::session_ipc::load_session_details,
            interfaces::session_ipc::open_session_db,
            interfaces::timetravel_ipc::get_timetravel_snapshot
        ])
        .setup(|_app| Ok(()))
        .run(tauri::generate_context!())
        .expect(\"error while running tauri application\");
}
"
 ❯ tests/timetravel_ipc_setup.test.ts:41:17
     39|   it('S1: lib.rs регистрирует .manage(LoadedSessionCache::default())',…
     40|     const lib = stripRustComments(read('src-tauri/src/lib.rs'));
     41|     expect(lib).toMatch(
       |                 ^
     42|       /\.manage\(\s*(?:[A-Za-z_][A-Za-z0-9_:]*::)?LoadedSessionCache::…
     43|     );
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  07:40:43
   Duration  534ms (transform 49ms, setup 0ms, collect 52ms, tests 15ms, environment 0ms, prepare 191ms)
```

### RUN-3737 — MUT-011 restored
- Время: 2026-11-12T06:40:44.592Z · длительность 1.5s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3737.log` (sha256 3be45bde25df74c7)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 5ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  07:40:45
   Duration  464ms (transform 34ms, setup 0ms, collect 37ms, tests 5ms, environment 0ms, prepare 140ms)
```

### MUT-011 — итог: lib.rs: drop manage LoadedSessionCache
- HEAD: `f41bc2f`
- blob: `962b9470f6c468784b71895e91f053a31c95f61a`
- Файл: `src-tauri/src/lib.rs` (sha256: 5d227f221db1aa5014e435675bfb87bd33f61b013b74f5486efc30058ee9e9f6 · sha256 до/после: 5d227f221db1 / 5d227f221db1)
- Мутация: `.manage(interfaces::timetravel_ipc::LoadedSessionCache::default())` → `/* removed manage */`
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts` · сборка: `cargo check --manifest-path src-tauri/Cargo.toml`
- Прогоны: baseline RUN-3734 (exit 0) · build RUN-3735 (exit 0) · mutant RUN-3736 (exit 1) · restored RUN-3737 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 4 failed)**

### MUT-012 — lib.rs: drop get_timetravel_snapshot from generate_handler (начат)
### RUN-3738 — MUT-012 baseline
- Время: 2026-11-12T06:40:52.179Z · длительность 1.7s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3738.log` (sha256 23dc20d5b98e09e1)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 6ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  07:40:53
   Duration  461ms (transform 49ms, setup 0ms, collect 50ms, tests 6ms, environment 0ms, prepare 169ms)
```

### RUN-3739 — MUT-012 mutant build
- Время: 2026-11-12T06:40:53.985Z · длительность 2.1s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo check --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3739.log` (sha256 ff6b6d2f9466c80b)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 2.03s
```

### RUN-3740 — MUT-012 mutant
- Время: 2026-11-12T06:40:56.206Z · длительность 1.6s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3740.log` (sha256 3b8da5595fdf4898)

```text
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S2: lib.rs регистрирует get_timetravel_snapshot в generate_handler! и сохраняет прежние 4 команды 7ms
AssertionError: expected [ …(4) ] to include 'interfaces::timetravel_ipc::get_timet…'
 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ❯ tests/timetravel_ipc_setup.test.ts (4 tests | 1 failed) 12ms
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S1: lib.rs регистрирует .manage(LoadedSessionCache::default()) 2ms
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S2: lib.rs регистрирует get_timetravel_snapshot в generate_handler! и сохраняет прежние 4 команды 7ms
     → expected [ …(4) ] to include 'interfaces::timetravel_ipc::get_timet…'
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе 1ms
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S4: *_from_roots и *_from_path сохраняют прежние сигнатуры и не вызывают remember_session 1ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/timetravel_ipc_setup.test.ts > подключение Time-Travel IPC в lib.rs и session_ipc.rs > S2: lib.rs регистрирует get_timetravel_snapshot в generate_handler! и сохраняет прежние 4 команды
AssertionError: expected [ …(4) ] to include 'interfaces::timetravel_ipc::get_timet…'
 ❯ tests/timetravel_ipc_setup.test.ts:56:19
     54|       .filter(Boolean);
     55| 
     56|     expect(names).toContain('interfaces::timetravel_ipc::get_timetrave…
       |                   ^
     57|     for (const existing of [
     58|       'interfaces::ipc_commands::get_system_status',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  07:40:57
   Duration  449ms (transform 44ms, setup 0ms, collect 40ms, tests 12ms, environment 0ms, prepare 153ms)
```

### RUN-3741 — MUT-012 restored
- Время: 2026-11-12T06:40:57.860Z · длительность 1.5s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3741.log` (sha256 d527f934a8e964dd)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 7ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  07:40:58
   Duration  440ms (transform 37ms, setup 0ms, collect 40ms, tests 7ms, environment 0ms, prepare 124ms)
```

### MUT-012 — итог: lib.rs: drop get_timetravel_snapshot from generate_handler
- HEAD: `f41bc2f`
- blob: `962b9470f6c468784b71895e91f053a31c95f61a`
- Файл: `src-tauri/src/lib.rs` (sha256: 5d227f221db1aa5014e435675bfb87bd33f61b013b74f5486efc30058ee9e9f6 · sha256 до/после: 5d227f221db1 / 5d227f221db1)
- Мутация: `interfaces::timetravel_ipc::get_timetravel_snapshot` → `/* removed get_timetravel_snapshot */`
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts` · сборка: `cargo check --manifest-path src-tauri/Cargo.toml`
- Прогоны: baseline RUN-3738 (exit 0) · build RUN-3739 (exit 0) · mutant RUN-3740 (exit 1) · restored RUN-3741 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 4 failed)**

### MUT-013 — lib.rs: drop load_session_details from generate_handler (начат)
### RUN-3742 — MUT-013 baseline
- Время: 2026-11-12T06:41:03.859Z · длительность 1.5s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3742.log` (sha256 8324537780dc8c03)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 6ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  07:41:04
   Duration  449ms (transform 37ms, setup 0ms, collect 37ms, tests 6ms, environment 0ms, prepare 145ms)
```

### RUN-3743 — MUT-013 mutant build
- Время: 2026-11-12T06:41:05.514Z · длительность 2.2s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo check --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3743.log` (sha256 041a517df476f5e1)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 2.15s
```

### RUN-3744 — MUT-013 mutant
- Время: 2026-11-12T06:41:07.879Z · длительность 3.0s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3744.log` (sha256 e5260a3b587faf70)

```text
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S2: lib.rs регистрирует get_timetravel_snapshot в generate_handler! и сохраняет прежние 4 команды 12ms
AssertionError: пропала прежняя команда interfaces::session_ipc::load_session_details: expected [ …(4) ] to include 'interfaces::session_ipc::load_session…'
 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ❯ tests/timetravel_ipc_setup.test.ts (4 tests | 1 failed) 22ms
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S1: lib.rs регистрирует .manage(LoadedSessionCache::default()) 3ms
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S2: lib.rs регистрирует get_timetravel_snapshot в generate_handler! и сохраняет прежние 4 команды 12ms
     → пропала прежняя команда interfaces::session_ipc::load_session_details: expected [ …(4) ] to include 'interfaces::session_ipc::load_session…'
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе 2ms
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S4: *_from_roots и *_from_path сохраняют прежние сигнатуры и не вызывают remember_session 3ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/timetravel_ipc_setup.test.ts > подключение Time-Travel IPC в lib.rs и session_ipc.rs > S2: lib.rs регистрирует get_timetravel_snapshot в generate_handler! и сохраняет прежние 4 команды
AssertionError: пропала прежняя команда interfaces::session_ipc::load_session_details: expected [ …(4) ] to include 'interfaces::session_ipc::load_session…'
 ❯ tests/timetravel_ipc_setup.test.ts:63:60
     61|       'interfaces::session_ipc::open_session_db',
     62|     ]) {
     63|       expect(names, `пропала прежняя команда ${existing}`).toContain(e…
       |                                                            ^
     64|     }
     65|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  07:41:09
   Duration  1.24s (transform 217ms, setup 0ms, collect 226ms, tests 22ms, environment 1ms, prepare 500ms)
```

### RUN-3745 — MUT-013 restored
- Время: 2026-11-12T06:41:10.981Z · длительность 2.0s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3745.log` (sha256 dccac42af2d1bddf)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 10ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  07:41:12
   Duration  656ms (transform 39ms, setup 0ms, collect 47ms, tests 10ms, environment 0ms, prepare 148ms)
```

### MUT-013 — итог: lib.rs: drop load_session_details from generate_handler
- HEAD: `f41bc2f`
- blob: `962b9470f6c468784b71895e91f053a31c95f61a`
- Файл: `src-tauri/src/lib.rs` (sha256: 5d227f221db1aa5014e435675bfb87bd33f61b013b74f5486efc30058ee9e9f6 · sha256 до/после: 5d227f221db1 / 5d227f221db1)
- Мутация: `interfaces::session_ipc::load_session_details,` → `/* removed load_session_details */`
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts` · сборка: `cargo check --manifest-path src-tauri/Cargo.toml`
- Прогоны: baseline RUN-3742 (exit 0) · build RUN-3743 (exit 0) · mutant RUN-3744 (exit 1) · restored RUN-3745 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 4 failed)**

### MUT-014 — lib.rs: drop open_session_db from generate_handler (начат)
### RUN-3746 — MUT-014 baseline
- Время: 2026-11-12T06:41:20.202Z · длительность 1.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3746.log` (sha256 f916179800d679e6)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 7ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  07:41:21
   Duration  551ms (transform 44ms, setup 0ms, collect 48ms, tests 7ms, environment 0ms, prepare 170ms)
```

### RUN-3747 — MUT-014 mutant build
- Время: 2026-11-12T06:41:22.096Z · длительность 1.7s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo check --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3747.log` (sha256 67a58f5cf2733d0c)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 1.60s
```

### RUN-3748 — MUT-014 mutant
- Время: 2026-11-12T06:41:23.929Z · длительность 1.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3748.log` (sha256 933de30055a4c6cd)

```text
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S2: lib.rs регистрирует get_timetravel_snapshot в generate_handler! и сохраняет прежние 4 команды 8ms
AssertionError: пропала прежняя команда interfaces::session_ipc::open_session_db: expected [ …(4) ] to include 'interfaces::session_ipc::open_session…'
 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ❯ tests/timetravel_ipc_setup.test.ts (4 tests | 1 failed) 14ms
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S1: lib.rs регистрирует .manage(LoadedSessionCache::default()) 2ms
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S2: lib.rs регистрирует get_timetravel_snapshot в generate_handler! и сохраняет прежние 4 команды 8ms
     → пропала прежняя команда interfaces::session_ipc::open_session_db: expected [ …(4) ] to include 'interfaces::session_ipc::open_session…'
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе 2ms
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S4: *_from_roots и *_from_path сохраняют прежние сигнатуры и не вызывают remember_session 2ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/timetravel_ipc_setup.test.ts > подключение Time-Travel IPC в lib.rs и session_ipc.rs > S2: lib.rs регистрирует get_timetravel_snapshot в generate_handler! и сохраняет прежние 4 команды
AssertionError: пропала прежняя команда interfaces::session_ipc::open_session_db: expected [ …(4) ] to include 'interfaces::session_ipc::open_session…'
 ❯ tests/timetravel_ipc_setup.test.ts:63:60
     61|       'interfaces::session_ipc::open_session_db',
     62|     ]) {
     63|       expect(names, `пропала прежняя команда ${existing}`).toContain(e…
       |                                                            ^
     64|     }
     65|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  07:41:24
   Duration  540ms (transform 43ms, setup 0ms, collect 47ms, tests 14ms, environment 0ms, prepare 164ms)
```

### RUN-3749 — MUT-014 restored
- Время: 2026-11-12T06:41:25.874Z · длительность 1.7s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3749.log` (sha256 a397792dd267d2a9)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 7ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  07:41:26
   Duration  556ms (transform 44ms, setup 0ms, collect 45ms, tests 7ms, environment 0ms, prepare 170ms)
```

### MUT-014 — итог: lib.rs: drop open_session_db from generate_handler
- HEAD: `f41bc2f`
- blob: `962b9470f6c468784b71895e91f053a31c95f61a`
- Файл: `src-tauri/src/lib.rs` (sha256: 5d227f221db1aa5014e435675bfb87bd33f61b013b74f5486efc30058ee9e9f6 · sha256 до/после: 5d227f221db1 / 5d227f221db1)
- Мутация: `interfaces::session_ipc::open_session_db,` → `/* removed open_session_db */`
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts` · сборка: `cargo check --manifest-path src-tauri/Cargo.toml`
- Прогоны: baseline RUN-3746 (exit 0) · build RUN-3747 (exit 0) · mutant RUN-3748 (exit 1) · restored RUN-3749 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 4 failed)**

### MUT-015 — timetravel.ts: skip Partial content null check (начат)
### RUN-3750 — MUT-015 baseline
- Время: 2026-11-12T06:41:34.681Z · длительность 1.9s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3750.log` (sha256 8679751fb5801adc)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 20ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 11ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 41ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:41:35
   Duration  733ms (transform 274ms, setup 0ms, collect 435ms, tests 72ms, environment 1ms, prepare 629ms)
```

### RUN-3751 — MUT-015 mutant build
- Время: 2026-11-12T06:41:36.735Z · длительность 4.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3751.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-3752 — MUT-015 mutant
- Время: 2026-11-12T06:41:41.618Z · длительность 1.9s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3752.log` (sha256 830115dfd1b651c1)

```text
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P6: отклоняет ненулевой (строковый) content при completeness === Partial 8ms
AssertionError: parseTimeTravelSnapshot must reject content: expected undefined to be an instance of IpcCommandError
 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 32 passed (33)
--- tail ---
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P4: отклоняет дробный и нечисловой step_idx снимка и вложенных записей 1ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P5: отклоняет ключ в files != FileSnapshot.path с кодом bad_response 0ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P6: отклоняет ненулевой (строковый) content при completeness === Partial 8ms
     → parseTimeTravelSnapshot must reject content: expected undefined to be an instance of IpcCommandError
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P7: отклоняет отсутствие поля gates или его обязательных ключей без подстановки по умолчанию 1ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P8: отклоняет некорректные типы в FileSnapshot, FileConflict и GateRun 1ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M1: getTimeTravelSnapshot отклоняет чужой cascade_id с кодом bad_response 0ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M2: getTimeTravelSnapshot отклоняет чужой snapshot.step_idx с кодом bad_response 0ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 39ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/services/ipcClient.timetravel.test.ts > parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P6: отклоняет ненулевой (строковый) content при completeness === Partial
AssertionError: parseTimeTravelSnapshot must reject content: expected undefined to be an instance of IpcCommandError
 ❯ expectBadResponse src/services/ipcClient.timetravel.test.ts:165:73
    163|       syncErr = e;
    164|     }
    165|     expect(syncErr, `parseTimeTravelSnapshot must reject ${fieldHint}`…
       |                                                                         ^
    166|       IpcCommandError,
    167|     );
 ❯ src/services/ipcClient.timetravel.test.ts:270:11
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 32 passed (33)
   Start at  07:41:42
   Duration  673ms (transform 166ms, setup 0ms, collect 365ms, tests 74ms, environment 1ms, prepare 499ms)
```

### RUN-3753 — MUT-015 restored
- Время: 2026-11-12T06:41:43.671Z · длительность 1.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3753.log` (sha256 b2c1acdcd02f22d3)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_contract.test.ts (5 tests) 9ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 17ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 43ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:41:44
   Duration  637ms (transform 147ms, setup 0ms, collect 321ms, tests 68ms, environment 1ms, prepare 475ms)
```

### MUT-015 — итог: timetravel.ts: skip Partial content null check
- HEAD: `f41bc2f`
- blob: `2174467bfb96149ab709ebe88265058d05aa4d27`
- Файл: `src/types/timetravel.ts` (sha256: c0fd300031afca60c7c45615a1870c9142fef28bc6698ee050ec5b7780df6e19 · sha256 до/после: c0fd300031af / c0fd300031af)
- Мутация: `if (completeness === 'Partial' && content !== null) {` → `if (false && completeness === 'Partial' && content !== null) {`
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts` · сборка: `npm run typecheck`
- Прогоны: baseline RUN-3750 (exit 0) · build RUN-3751 (exit 0) · mutant RUN-3752 (exit 1) · restored RUN-3753 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 33 failed)**

### MUT-016 — timetravel.ts: skip key == path check (начат)
### RUN-3754 — MUT-016 baseline
- Время: 2026-11-12T06:41:51.822Z · длительность 2.6s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3754.log` (sha256 a0ba0fdaea5e3f39)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_contract.test.ts (5 tests) 7ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 18ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 33ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:41:52
   Duration  789ms (transform 253ms, setup 0ms, collect 399ms, tests 59ms, environment 1ms, prepare 520ms)
```

### RUN-3755 — MUT-016 mutant build
- Время: 2026-11-12T06:41:54.629Z · длительность 6.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3755.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-3756 — MUT-016 mutant
- Время: 2026-11-12T06:42:01.515Z · длительность 2.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3756.log` (sha256 e734957da360e1b8)

```text
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P5: отклоняет ключ в files != FileSnapshot.path с кодом bad_response 19ms
AssertionError: parseTimeTravelSnapshot must reject path: expected undefined to be an instance of IpcCommandError
 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 32 passed (33)
--- tail ---
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P4: отклоняет дробный и нечисловой step_idx снимка и вложенных записей 1ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P5: отклоняет ключ в files != FileSnapshot.path с кодом bad_response 19ms
     → parseTimeTravelSnapshot must reject path: expected undefined to be an instance of IpcCommandError
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P6: отклоняет ненулевой (строковый) content при completeness === Partial 1ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P7: отклоняет отсутствие поля gates или его обязательных ключей без подстановки по умолчанию 3ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P8: отклоняет некорректные типы в FileSnapshot, FileConflict и GateRun 1ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M1: getTimeTravelSnapshot отклоняет чужой cascade_id с кодом bad_response 0ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M2: getTimeTravelSnapshot отклоняет чужой snapshot.step_idx с кодом bad_response 0ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 56ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/services/ipcClient.timetravel.test.ts > parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P5: отклоняет ключ в files != FileSnapshot.path с кодом bad_response
AssertionError: parseTimeTravelSnapshot must reject path: expected undefined to be an instance of IpcCommandError
 ❯ expectBadResponse src/services/ipcClient.timetravel.test.ts:165:73
    163|       syncErr = e;
    164|     }
    165|     expect(syncErr, `parseTimeTravelSnapshot must reject ${fieldHint}`…
       |                                                                         ^
    166|       IpcCommandError,
    167|     );
 ❯ src/services/ipcClient.timetravel.test.ts:259:11
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 32 passed (33)
   Start at  07:42:03
   Duration  954ms (transform 233ms, setup 0ms, collect 435ms, tests 108ms, environment 1ms, prepare 616ms)
```

### RUN-3757 — MUT-016 restored
- Время: 2026-11-12T06:42:04.469Z · длительность 4.1s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3757.log` (sha256 87047d7340ee0e0a)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 51ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 13ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 19ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:42:07
   Duration  1.03s (transform 223ms, setup 0ms, collect 392ms, tests 83ms, environment 1ms, prepare 901ms)
```

### MUT-016 — итог: timetravel.ts: skip key == path check
- HEAD: `f41bc2f`
- blob: `2174467bfb96149ab709ebe88265058d05aa4d27`
- Файл: `src/types/timetravel.ts` (sha256: c0fd300031afca60c7c45615a1870c9142fef28bc6698ee050ec5b7780df6e19 · sha256 до/после: c0fd300031af / c0fd300031af)
- Мутация: `if (filePath !== key) {` → `if (false && filePath !== key) {`
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts` · сборка: `npm run typecheck`
- Прогоны: baseline RUN-3754 (exit 0) · build RUN-3755 (exit 0) · mutant RUN-3756 (exit 1) · restored RUN-3757 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 33 failed)**

### MUT-017 — timetravel.ts: skip Number.isInteger check (начат)
### RUN-3758 — MUT-017 baseline
- Время: 2026-11-12T06:42:09.787Z · длительность 2.6s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3758.log` (sha256 aad178cc26ca2b49)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 24ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 12ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 45ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:42:11
   Duration  949ms (transform 334ms, setup 0ms, collect 505ms, tests 80ms, environment 1ms, prepare 580ms)
```

### RUN-3759 — MUT-017 mutant build
- Время: 2026-11-12T06:42:12.589Z · длительность 9.4s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3759.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-3760 — MUT-017 mutant
- Время: 2026-11-12T06:42:22.234Z · длительность 3.6s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3760.log` (sha256 e3b576c202e222e5)

```text
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P1: отклоняет некорректный корень и поля верхнего уровня с кодом bad_response 14ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P4: отклоняет дробный и нечисловой step_idx снимка и вложенных записей 1ms
   × verifier extra: типы полей снимка (ТЗ A4 п.3 «все поля и их типы») > V3: поля верхнего уровня и GateRun: отсутствие и дробные числа отклоняются 10ms
AssertionError: parse must reject: step_idx: expected undefined to be an instance of IpcCommandError
AssertionError: parseTimeTravelSnapshot must reject step_count: expected undefined to be an instance of IpcCommandError
AssertionError: parseTimeTravelSnapshot must reject step_idx: expected undefined to be an instance of IpcCommandError
 Test Files  2 failed | 1 passed (3)
      Tests  3 failed | 30 passed (33)
--- tail ---
AssertionError: parseTimeTravelSnapshot must reject step_count: expected undefined to be an instance of IpcCommandError
 ❯ expectBadResponse src/services/ipcClient.timetravel.test.ts:165:73
    163|       syncErr = e;
    164|     }
    165|     expect(syncErr, `parseTimeTravelSnapshot must reject ${fieldHint}`…
       |                                                                         ^
    166|       IpcCommandError,
    167|     );
 ❯ src/services/ipcClient.timetravel.test.ts:194:11
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/services/ipcClient.timetravel.test.ts > parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P4: отклоняет дробный и нечисловой step_idx снимка и вложенных записей
AssertionError: parseTimeTravelSnapshot must reject step_idx: expected undefined to be an instance of IpcCommandError
 ❯ expectBadResponse src/services/ipcClient.timetravel.test.ts:165:73
    163|       syncErr = e;
    164|     }
    165|     expect(syncErr, `parseTimeTravelSnapshot must reject ${fieldHint}`…
       |                                                                         ^
    166|       IpcCommandError,
    167|     );
 ❯ src/services/ipcClient.timetravel.test.ts:233:11
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  2 failed | 1 passed (3)
      Tests  3 failed | 30 passed (33)
   Start at  07:42:24
   Duration  1.02s (transform 413ms, setup 0ms, collect 642ms, tests 100ms, environment 1ms, prepare 768ms)
```

### RUN-3761 — MUT-017 restored
- Время: 2026-11-12T06:42:26.150Z · длительность 2.7s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3761.log` (sha256 4ef5be79e19b62c3)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 23ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 44ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 12ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:42:27
   Duration  998ms (transform 321ms, setup 0ms, collect 549ms, tests 80ms, environment 1ms, prepare 799ms)
```

### MUT-017 — итог: timetravel.ts: skip Number.isInteger check
- HEAD: `f41bc2f`
- blob: `2174467bfb96149ab709ebe88265058d05aa4d27`
- Файл: `src/types/timetravel.ts` (sha256: c0fd300031afca60c7c45615a1870c9142fef28bc6698ee050ec5b7780df6e19 · sha256 до/после: c0fd300031af / c0fd300031af)
- Мутация: `if (typeof value !== 'number' || !Number.isInteger(value)) {` → `if (typeof value !== 'number') {`
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts` · сборка: `npm run typecheck`
- Прогоны: baseline RUN-3758 (exit 0) · build RUN-3759 (exit 0) · mutant RUN-3760 (exit 1) · restored RUN-3761 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 33 failed)**

### MUT-018 — timetravel.ts: skip CONFLICT_REASON_VARIANTS check (начат)
### RUN-3762 — MUT-018 baseline
- Время: 2026-11-12T06:42:41.884Z · длительность 2.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3762.log` (sha256 5c953b9c45dc69b6)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 18ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 11ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 39ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:42:43
   Duration  1.09s (transform 187ms, setup 0ms, collect 382ms, tests 68ms, environment 1ms, prepare 797ms)
```

### RUN-3763 — MUT-018 mutant build
- Время: 2026-11-12T06:42:44.851Z · длительность 6.5s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3763.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-3764 — MUT-018 mutant
- Время: 2026-11-12T06:42:51.455Z · длительность 2.2s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3764.log` (sha256 df72bb6599acc508)

```text
   × getTimeTravelSnapshot: вызов и нормализация ошибок > I2: принимает оба элемента реального эталона и все варианты ConflictReason 21ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P3: отклоняет неизвестный reason с кодом bad_response и указанием поля 3ms
AssertionError: expected { cascade_id: 'sess-1', …(4) } to deeply equal { cascade_id: 'sess-1', …(4) }
AssertionError: parseTimeTravelSnapshot must reject reason: expected undefined to be an instance of IpcCommandError
 Test Files  1 failed | 2 passed (3)
      Tests  2 failed | 31 passed (33)
--- tail ---
              "tool": "edit_file",
            },
 ❯ src/services/ipcClient.timetravel.test.ts:107:53
    105|         },
    106|       };
    107|       expect(parseTimeTravelSnapshot(withConflict)).toEqual(withConfli…
       |                                                     ^
    108|     }
    109| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/services/ipcClient.timetravel.test.ts > parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P3: отклоняет неизвестный reason с кодом bad_response и указанием поля
AssertionError: parseTimeTravelSnapshot must reject reason: expected undefined to be an instance of IpcCommandError
 ❯ expectBadResponse src/services/ipcClient.timetravel.test.ts:165:73
    163|       syncErr = e;
    164|     }
    165|     expect(syncErr, `parseTimeTravelSnapshot must reject ${fieldHint}`…
       |                                                                         ^
    166|       IpcCommandError,
    167|     );
 ❯ src/services/ipcClient.timetravel.test.ts:227:11
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed | 2 passed (3)
      Tests  2 failed | 31 passed (33)
   Start at  07:42:52
   Duration  857ms (transform 317ms, setup 0ms, collect 517ms, tests 118ms, environment 3ms, prepare 667ms)
```

### RUN-3765 — MUT-018 restored
- Время: 2026-11-12T06:42:53.780Z · длительность 2.2s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3765.log` (sha256 d1056cd6df9c07b8)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 19ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 37ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:42:54
   Duration  865ms (transform 199ms, setup 0ms, collect 340ms, tests 66ms, environment 1ms, prepare 665ms)
```

### MUT-018 — итог: timetravel.ts: skip CONFLICT_REASON_VARIANTS check
- HEAD: `f41bc2f`
- blob: `2174467bfb96149ab709ebe88265058d05aa4d27`
- Файл: `src/types/timetravel.ts` (sha256: c0fd300031afca60c7c45615a1870c9142fef28bc6698ee050ec5b7780df6e19 · sha256 до/после: c0fd300031af / c0fd300031af)
- Мутация: `for (const variant of CONFLICT_REASON_VARIANTS) {` → `if (obj) return 'TargetNotFound'; for (const variant of CONFLICT_REASON_VARIANTS) {`
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts` · сборка: `npm run typecheck`
- Прогоны: baseline RUN-3762 (exit 0) · build RUN-3763 (exit 0) · mutant RUN-3764 (exit 1) · restored RUN-3765 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 33 failed)**

### MUT-019 — timetravel.ts: skip content string|null type check (начат)
### RUN-3766 — MUT-019 baseline
- Время: 2026-11-12T06:43:01.946Z · длительность 2.1s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3766.log` (sha256 a6b0ea8c123ffbc9)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 21ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 12ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 49ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:43:03
   Duration  739ms (transform 192ms, setup 0ms, collect 377ms, tests 83ms, environment 1ms, prepare 622ms)
```

### RUN-3767 — MUT-019 mutant build
- Время: 2026-11-12T06:43:04.181Z · длительность 6.2s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **2**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3767.log` (sha256 6f984ab3511e43ba)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
src/types/timetravel.ts(125,3): error TS2322: Type 'unknown' is not assignable to type 'string | null'.
```

### RUN-3768 — MUT-019 restored
- Время: 2026-11-12T06:43:10.494Z · длительность 2.3s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3768.log` (sha256 6c05a8d3adbf4fa9)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 22ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 41ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:43:11
   Duration  920ms (transform 185ms, setup 0ms, collect 344ms, tests 73ms, environment 1ms, prepare 782ms)
```

### MUT-019 — итог: timetravel.ts: skip content string|null type check
- HEAD: `f41bc2f`
- blob: `2174467bfb96149ab709ebe88265058d05aa4d27`
- Файл: `src/types/timetravel.ts` (sha256: c0fd300031afca60c7c45615a1870c9142fef28bc6698ee050ec5b7780df6e19 · sha256 до/после: c0fd300031af / c0fd300031af)
- Мутация: `if (value !== null && typeof value !== 'string') {` → `if (false && value !== null && typeof value !== 'string') {`
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts` · сборка: `npm run typecheck`
- Прогоны: baseline RUN-3766 (exit 0) · build RUN-3767 (exit 2) · restored RUN-3768 (exit 0)
- **Вердикт: INVALID (мутант не собирается — мутация должна менять поведение, а не ломать синтаксис/типы)**

### MUT-020 — ipcClient.ts: skip cascade_id mismatch check (начат)
### RUN-3769 — MUT-020 baseline
- Время: 2026-11-12T06:43:24.200Z · длительность 2.6s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3769.log` (sha256 238fdf7ed72e413c)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 32ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 53ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 11ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:43:25
   Duration  1.09s (transform 323ms, setup 0ms, collect 578ms, tests 96ms, environment 1ms, prepare 1.01s)
```

### RUN-3770 — MUT-020 mutant build
- Время: 2026-11-12T06:43:26.918Z · длительность 5.4s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3770.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-3771 — MUT-020 mutant
- Время: 2026-11-12T06:43:32.451Z · длительность 2.1s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3771.log` (sha256 ad13821069edd56e)

```text
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M1: getTimeTravelSnapshot отклоняет чужой cascade_id с кодом bad_response 5ms
 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 32 passed (33)
--- tail ---
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P4: отклоняет дробный и нечисловой step_idx снимка и вложенных записей 1ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P5: отклоняет ключ в files != FileSnapshot.path с кодом bad_response 2ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P6: отклоняет ненулевой (строковый) content при completeness === Partial 1ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P7: отклоняет отсутствие поля gates или его обязательных ключей без подстановки по умолчанию 1ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P8: отклоняет некорректные типы в FileSnapshot, FileConflict и GateRun 1ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M1: getTimeTravelSnapshot отклоняет чужой cascade_id с кодом bad_response 5ms
     → promise did not reject
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M2: getTimeTravelSnapshot отклоняет чужой snapshot.step_idx с кодом bad_response 0ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 41ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/services/ipcClient.timetravel.test.ts > parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M1: getTimeTravelSnapshot отклоняет чужой cascade_id с кодом bad_response
Error: promise did not reject
 ❯ caught src/services/ipcClient.timetravel.test.ts:24:9
     22|     return e;
     23|   }
     24|   throw new Error('promise did not reject');
       |         ^
     25| }
     26| 
 ❯ src/services/ipcClient.timetravel.test.ts:322:17
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 32 passed (33)
   Start at  07:43:33
   Duration  756ms (transform 175ms, setup 0ms, collect 362ms, tests 76ms, environment 1ms, prepare 602ms)
```

### RUN-3772 — MUT-020 restored
- Время: 2026-11-12T06:43:34.643Z · длительность 2.2s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3772.log` (sha256 65c31e4b340610c6)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_contract.test.ts (5 tests) 16ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 23ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 50ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:43:35
   Duration  831ms (transform 219ms, setup 0ms, collect 420ms, tests 88ms, environment 3ms, prepare 684ms)
```

### MUT-020 — итог: ipcClient.ts: skip cascade_id mismatch check
- HEAD: `f41bc2f`
- blob: `3defc742b1782d85aa58acc771951e06fae08f39`
- Файл: `src/services/ipcClient.ts` (sha256: a9b3fb79eb333657babbcdcc4efbc8d9a67c63e488ce7ee9b9509403839682d6 · sha256 до/после: a9b3fb79eb33 / a9b3fb79eb33)
- Мутация: `if (parsed.cascade_id !== cascadeId) {` → `if (false && parsed.cascade_id !== cascadeId) {`
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts` · сборка: `npm run typecheck`
- Прогоны: baseline RUN-3769 (exit 0) · build RUN-3770 (exit 0) · mutant RUN-3771 (exit 1) · restored RUN-3772 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 33 failed)**

### MUT-021 — ipcClient.ts: skip step_idx mismatch check (начат)
### RUN-3773 — MUT-021 baseline
- Время: 2026-11-12T06:43:44.440Z · длительность 2.1s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3773.log` (sha256 85c633098f9c4171)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 17ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 38ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:43:45
   Duration  825ms (transform 190ms, setup 0ms, collect 376ms, tests 65ms, environment 1ms, prepare 694ms)
```

### RUN-3774 — MUT-021 mutant build
- Время: 2026-11-12T06:43:46.665Z · длительность 5.3s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3774.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-3775 — MUT-021 mutant
- Время: 2026-11-12T06:43:52.123Z · длительность 2.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3775.log` (sha256 20526177da14efa5)

```text
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M2: getTimeTravelSnapshot отклоняет чужой snapshot.step_idx с кодом bad_response 8ms
 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 32 passed (33)
--- tail ---
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P5: отклоняет ключ в files != FileSnapshot.path с кодом bad_response 0ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P6: отклоняет ненулевой (строковый) content при completeness === Partial 1ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P7: отклоняет отсутствие поля gates или его обязательных ключей без подстановки по умолчанию 1ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P8: отклоняет некорректные типы в FileSnapshot, FileConflict и GateRun 1ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M1: getTimeTravelSnapshot отклоняет чужой cascade_id с кодом bad_response 0ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M2: getTimeTravelSnapshot отклоняет чужой snapshot.step_idx с кодом bad_response 8ms
     → promise did not reject
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 42ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 12ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/services/ipcClient.timetravel.test.ts > parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M2: getTimeTravelSnapshot отклоняет чужой snapshot.step_idx с кодом bad_response
Error: promise did not reject
 ❯ caught src/services/ipcClient.timetravel.test.ts:24:9
     22|     return e;
     23|   }
     24|   throw new Error('promise did not reject');
       |         ^
     25| }
     26| 
 ❯ src/services/ipcClient.timetravel.test.ts:333:17
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 32 passed (33)
   Start at  07:43:53
   Duration  1.20s (transform 283ms, setup 0ms, collect 474ms, tests 83ms, environment 1ms, prepare 1.10s)
```

### RUN-3776 — MUT-021 restored
- Время: 2026-11-12T06:43:55.078Z · длительность 2.6s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3776.log` (sha256 ff1e2b4fba4dd03f)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 19ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 18ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 54ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:43:56
   Duration  935ms (transform 306ms, setup 0ms, collect 501ms, tests 91ms, environment 1ms, prepare 811ms)
```

### MUT-021 — итог: ipcClient.ts: skip step_idx mismatch check
- HEAD: `f41bc2f`
- blob: `3defc742b1782d85aa58acc771951e06fae08f39`
- Файл: `src/services/ipcClient.ts` (sha256: a9b3fb79eb333657babbcdcc4efbc8d9a67c63e488ce7ee9b9509403839682d6 · sha256 до/после: a9b3fb79eb33 / a9b3fb79eb33)
- Мутация: `if (parsed.snapshot.step_idx !== stepIdx) {` → `if (false && parsed.snapshot.step_idx !== stepIdx) {`
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts` · сборка: `npm run typecheck`
- Прогоны: baseline RUN-3773 (exit 0) · build RUN-3774 (exit 0) · mutant RUN-3775 (exit 1) · restored RUN-3776 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 33 failed)**

### MUT-022 — ipcClient.ts: invoke keys cascadeId vs cascade_id (начат)
### RUN-3777 — MUT-022 baseline
- Время: 2026-11-12T06:44:03.698Z · длительность 2.1s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3777.log` (sha256 fb82fe6aa16323f0)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_contract.test.ts (5 tests) 9ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 18ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 37ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:44:04
   Duration  780ms (transform 274ms, setup 0ms, collect 420ms, tests 65ms, environment 1ms, prepare 525ms)
```

### RUN-3778 — MUT-022 mutant build
- Время: 2026-11-12T06:44:05.952Z · длительность 5.5s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3778.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-3779 — MUT-022 mutant
- Время: 2026-11-12T06:44:11.634Z · длительность 2.2s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3779.log` (sha256 81503a56b249bceb)

```text
   × getTimeTravelSnapshot: вызов и нормализация ошибок > I1: вызывает get_timetravel_snapshot с ровно двумя ключами cascadeId и stepIdx без изменения id 17ms
AssertionError: expected [ 'get_timetravel_snapshot', { …(2) } ] to deeply equal [ 'get_timetravel_snapshot', { …(2) } ]
 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 32 passed (33)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/services/ipcClient.timetravel.test.ts > getTimeTravelSnapshot: вызов и нормализация ошибок > I1: вызывает get_timetravel_snapshot с ровно двумя ключами cascadeId и stepIdx без изменения id
AssertionError: expected [ 'get_timetravel_snapshot', { …(2) } ] to deeply equal [ 'get_timetravel_snapshot', { …(2) } ]
- Expected
+ Received
  [
    "get_timetravel_snapshot",
    {
-     "cascadeId": " ../Sess ID 42 ",
+     "cascade_id": " ../Sess ID 42 ",
      "stepIdx": 2,
    },
  ]
 ❯ src/services/ipcClient.timetravel.test.ts:64:38
     62|     const res = await getTimeTravelSnapshot(rawId, 2);
     63|     expect(invokeMock).toHaveBeenCalledTimes(1);
     64|     expect(invokeMock.mock.calls[0]).toEqual([
       |                                      ^
     65|       'get_timetravel_snapshot',
     66|       { cascadeId: rawId, stepIdx: 2 },
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 32 passed (33)
   Start at  07:44:12
   Duration  835ms (transform 368ms, setup 0ms, collect 613ms, tests 91ms, environment 1ms, prepare 632ms)
```

### RUN-3780 — MUT-022 restored
- Время: 2026-11-12T06:44:13.968Z · длительность 2.3s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3780.log` (sha256 775224d3e3b40683)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 20ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 13ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 45ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:44:15
   Duration  947ms (transform 300ms, setup 0ms, collect 468ms, tests 78ms, environment 1ms, prepare 914ms)
```

### MUT-022 — итог: ipcClient.ts: invoke keys cascadeId vs cascade_id
- HEAD: `f41bc2f`
- blob: `3defc742b1782d85aa58acc771951e06fae08f39`
- Файл: `src/services/ipcClient.ts` (sha256: a9b3fb79eb333657babbcdcc4efbc8d9a67c63e488ce7ee9b9509403839682d6 · sha256 до/после: a9b3fb79eb33 / a9b3fb79eb33)
- Мутация: `raw = await invoke<unknown>('get_timetravel_snapshot', { cascadeId, stepIdx });` → `raw = await invoke<unknown>('get_timetravel_snapshot', { cascade_id: cascadeId, stepIdx });`
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts` · сборка: `npm run typecheck`
- Прогоны: baseline RUN-3777 (exit 0) · build RUN-3778 (exit 0) · mutant RUN-3779 (exit 1) · restored RUN-3780 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 33 failed)**

### MUT-023 — ipcClient.ts: skip parseTimeTravelSnapshot (начат)
### RUN-3781 — MUT-023 baseline
- Время: 2026-11-12T06:44:21.018Z · длительность 2.2s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3781.log` (sha256 2c2e1481d5128c93)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 19ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 45ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:44:22
   Duration  868ms (transform 241ms, setup 0ms, collect 419ms, tests 75ms, environment 1ms, prepare 679ms)
```

### RUN-3782 — MUT-023 mutant build
- Время: 2026-11-12T06:44:23.412Z · длительность 5.7s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **2**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3782.log` (sha256 e6b6494ff2f2d3ff)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
src/services/ipcClient.ts(4,10): error TS6133: 'parseTimeTravelSnapshot' is declared but its value is never read.
```

### RUN-3783 — MUT-023 restored
- Время: 2026-11-12T06:44:29.275Z · длительность 2.1s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3783.log` (sha256 0943dd05f80842ff)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_contract.test.ts (5 tests) 11ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 25ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 44ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:44:30
   Duration  761ms (transform 171ms, setup 0ms, collect 407ms, tests 80ms, environment 1ms, prepare 619ms)
```

### MUT-023 — итог: ipcClient.ts: skip parseTimeTravelSnapshot
- HEAD: `f41bc2f`
- blob: `3defc742b1782d85aa58acc771951e06fae08f39`
- Файл: `src/services/ipcClient.ts` (sha256: a9b3fb79eb333657babbcdcc4efbc8d9a67c63e488ce7ee9b9509403839682d6 · sha256 до/после: a9b3fb79eb33 / a9b3fb79eb33)
- Мутация: `const parsed = parseTimeTravelSnapshot(raw);` → `const parsed = raw as TimeTravelSnapshot;`
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts` · сборка: `npm run typecheck`
- Прогоны: baseline RUN-3781 (exit 0) · build RUN-3782 (exit 2) · restored RUN-3783 (exit 0)
- **Вердикт: INVALID (мутант не собирается — мутация должна менять поведение, а не ломать синтаксис/типы)**

### MUT-024 — ipcClient.ts: skip parseTimeTravelSnapshot call (начат)
### RUN-3784 — MUT-024 baseline
- Время: 2026-11-12T06:44:41.280Z · длительность 2.2s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3784.log` (sha256 e75ba255157208b6)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_contract.test.ts (5 tests) 13ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 25ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 42ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:44:42
   Duration  860ms (transform 219ms, setup 0ms, collect 492ms, tests 80ms, environment 1ms, prepare 764ms)
```

### RUN-3785 — MUT-024 mutant build
- Время: 2026-11-12T06:44:43.596Z · длительность 5.9s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3785.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-3786 — MUT-024 mutant
- Время: 2026-11-12T06:44:49.669Z · длительность 2.2s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3786.log` (sha256 1975d7dd7f6e1eb7)

```text
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P1: отклоняет некорректный корень и поля верхнего уровня с кодом bad_response 7ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P2: отклоняет неизвестный completeness с кодом bad_response и указанием поля 1ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P3: отклоняет неизвестный reason с кодом bad_response и указанием поля 1ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P4: отклоняет дробный и нечисловой step_idx снимка и вложенных записей 1ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P5: отклоняет ключ в files != FileSnapshot.path с кодом bad_response 1ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P6: отклоняет ненулевой (строковый) content при completeness === Partial 1ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P7: отклоняет отсутствие поля gates или его обязательных ключей без подстановки по умолчанию 0ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P8: отклоняет некорректные типы в FileSnapshot, FileConflict и GateRun 0ms
   × verifier extra: типы полей снимка (ТЗ A4 п.3 «все поля и их типы») > V1: content не строка и не null отклоняется (Full и Conflict) 8ms
   × verifier extra: типы полей снимка (ТЗ A4 п.3 «все поля и их типы») > V2: массивы и строки FileSnapshot / FileConflict проверяются по типу 1ms
   × verifier extra: типы полей снимка (ТЗ A4 п.3 «все поля и их типы») > V3: поля верхнего уровня и GateRun: отсутствие и дробные числа отклоняются 0ms
AssertionError: client must reject: content: expected undefined to be an instance of IpcCommandError
AssertionError: client must reject: partial_patches: expected undefined to be an instance of IpcCommandError
AssertionError: client must reject: first_idx: expected undefined to be an instance of IpcCommandError
 Test Files  2 failed | 1 passed (3)
      Tests  11 failed | 22 passed (33)
--- tail ---
     22|     return e;
     23|   }
     24|   throw new Error('promise did not reject');
       |         ^
     25| }
     26| 
 ❯ expectBadResponse src/services/ipcClient.timetravel.test.ts:172:22
 ❯ src/services/ipcClient.timetravel.test.ts:285:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/11]⎯
 FAIL  src/services/ipcClient.timetravel.test.ts > parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P8: отклоняет некорректные типы в FileSnapshot, FileConflict и GateRun
Error: promise did not reject
 ❯ caught src/services/ipcClient.timetravel.test.ts:24:9
     22|     return e;
     23|   }
     24|   throw new Error('promise did not reject');
       |         ^
     25| }
     26| 
 ❯ expectBadResponse src/services/ipcClient.timetravel.test.ts:172:22
 ❯ src/services/ipcClient.timetravel.test.ts:303:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/11]⎯
 Test Files  2 failed | 1 passed (3)
      Tests  11 failed | 22 passed (33)
   Start at  07:44:50
   Duration  791ms (transform 168ms, setup 0ms, collect 404ms, tests 82ms, environment 1ms, prepare 618ms)
```

### RUN-3787 — MUT-024 restored
- Время: 2026-11-12T06:44:52.017Z · длительность 2.5s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3787.log` (sha256 88f42cedae8110c4)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 22ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 52ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:44:53
   Duration  1.02s (transform 313ms, setup 0ms, collect 546ms, tests 84ms, environment 1ms, prepare 651ms)
```

### MUT-024 — итог: ipcClient.ts: skip parseTimeTravelSnapshot call
- HEAD: `f41bc2f`
- blob: `3defc742b1782d85aa58acc771951e06fae08f39`
- Файл: `src/services/ipcClient.ts` (sha256: a9b3fb79eb333657babbcdcc4efbc8d9a67c63e488ce7ee9b9509403839682d6 · sha256 до/после: a9b3fb79eb33 / a9b3fb79eb33)
- Мутация: `const parsed = parseTimeTravelSnapshot(raw);` → `const parsed = (void parseTimeTravelSnapshot, raw as TimeTravelSnapshot);`
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts` · сборка: `npm run typecheck`
- Прогоны: baseline RUN-3784 (exit 0) · build RUN-3785 (exit 0) · mutant RUN-3786 (exit 1) · restored RUN-3787 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 11 из 33 failed)**

### MUT-025 — ipcClient.ts: skip normalizeIpcError in getTimeTravelSnapshot (начат)
### RUN-3788 — MUT-025 baseline
- Время: 2026-11-12T06:45:00.262Z · длительность 2.3s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3788.log` (sha256 3864e44b7703dd18)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 19ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 44ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:45:01
   Duration  813ms (transform 197ms, setup 0ms, collect 375ms, tests 73ms, environment 1ms, prepare 711ms)
```

### RUN-3789 — MUT-025 mutant build
- Время: 2026-11-12T06:45:02.731Z · длительность 5.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3789.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-3790 — MUT-025 mutant
- Время: 2026-11-12T06:45:08.653Z · длительность 2.0s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3790.log` (sha256 8304a359a60914b3)

```text
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (session_not_loaded) 9ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (empty_session) 1ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (out_of_range) 1ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (invalid_session) 0ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (internal) 0ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (строка) 0ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (Error) 0ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (без code) 0ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (нестроковый code) 0ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (без message) 0ms
   × getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (число) 0ms
AssertionError: expected { code: 'session_not_loaded', …(1) } to be an instance of IpcCommandError
AssertionError: expected { code: 'empty_session', …(1) } to be an instance of IpcCommandError
AssertionError: expected { Object (code, message) } to be an instance of IpcCommandError
AssertionError: expected { code: 'invalid_session', …(1) } to be an instance of IpcCommandError
AssertionError: expected { code: 'internal', …(1) } to be an instance of IpcCommandError
AssertionError: expected 'plain error' to be an instance of IpcCommandError
AssertionError: expected Error: boom to be an instance of IpcCommandError
AssertionError: expected { message: 'only msg' } to be an instance of IpcCommandError
AssertionError: expected { message: 'm', code: 7 } to be an instance of IpcCommandError
AssertionError: expected { foo: 1 } to be an instance of IpcCommandError
AssertionError: expected 42 to be an instance of IpcCommandError
 Test Files  1 failed | 2 passed (3)
      Tests  11 failed | 22 passed (33)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/11]⎯
 FAIL  src/services/ipcClient.timetravel.test.ts > getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (без message)
AssertionError: expected { foo: 1 } to be an instance of IpcCommandError
 ❯ src/services/ipcClient.timetravel.test.ts:150:19
    148|       invokeMock.mockRejectedValueOnce(input);
    149|       const err = await caught(getTimeTravelSnapshot('sess-1', 0));
    150|       expect(err).toBeInstanceOf(IpcCommandError);
       |                   ^
    151|       expect((err as IpcCommandError).message).toBe(expectedMessage);
    152|       expect((err as IpcCommandError).code).toBe(expectedCode);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/11]⎯
 FAIL  src/services/ipcClient.timetravel.test.ts > getTimeTravelSnapshot: вызов и нормализация ошибок > E: нормализация ошибки (число)
AssertionError: expected 42 to be an instance of IpcCommandError
 ❯ src/services/ipcClient.timetravel.test.ts:150:19
    148|       invokeMock.mockRejectedValueOnce(input);
    149|       const err = await caught(getTimeTravelSnapshot('sess-1', 0));
    150|       expect(err).toBeInstanceOf(IpcCommandError);
       |                   ^
    151|       expect((err as IpcCommandError).message).toBe(expectedMessage);
    152|       expect((err as IpcCommandError).code).toBe(expectedCode);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/11]⎯
 Test Files  1 failed | 2 passed (3)
      Tests  11 failed | 22 passed (33)
   Start at  07:45:09
   Duration  720ms (transform 201ms, setup 0ms, collect 377ms, tests 68ms, environment 1ms, prepare 469ms)
```

### RUN-3791 — MUT-025 restored
- Время: 2026-11-12T06:45:10.773Z · длительность 2.0s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3791.log` (sha256 d77a4eb36c94486c)

```text
 Test Files  3 passed (3)
      Tests  33 passed (33)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 18ms
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 42ms
 Test Files  3 passed (3)
      Tests  33 passed (33)
   Start at  07:45:11
   Duration  673ms (transform 197ms, setup 0ms, collect 396ms, tests 69ms, environment 1ms, prepare 546ms)
```

### MUT-025 — итог: ipcClient.ts: skip normalizeIpcError in getTimeTravelSnapshot
- HEAD: `f41bc2f`
- blob: `3defc742b1782d85aa58acc771951e06fae08f39`
- Файл: `src/services/ipcClient.ts` (sha256: a9b3fb79eb333657babbcdcc4efbc8d9a67c63e488ce7ee9b9509403839682d6 · sha256 до/после: a9b3fb79eb33 / a9b3fb79eb33)
- Мутация: `raw = await invoke<unknown>('get_timetravel_snapshot', { cascadeId, stepIdx });
  } catch (err: unknown) {
    throw normalizeIpcError(err);` → `raw = await invoke<unknown>('get_timetravel_snapshot', { cascadeId, stepIdx });
  } catch (err: unknown) {
    throw err;`
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts` · сборка: `npm run typecheck`
- Прогоны: baseline RUN-3788 (exit 0) · build RUN-3789 (exit 0) · mutant RUN-3790 (exit 1) · restored RUN-3791 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 11 из 33 failed)**

### MUT-026 — lineDiff.ts: MAX_DIFF_LINES boundary > vs >= (начат)
### RUN-3792 — MUT-026 baseline
- Время: 2026-11-12T06:45:21.327Z · длительность 2.0s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3792.log` (sha256 b82a145ba319dea8)

```text
 Test Files  2 passed (2)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 88ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 38ms
 Test Files  2 passed (2)
      Tests  13 passed (13)
   Start at  07:45:22
   Duration  795ms (transform 128ms, setup 0ms, collect 191ms, tests 126ms, environment 1ms, prepare 484ms)
```

### RUN-3793 — MUT-026 mutant build
- Время: 2026-11-12T06:45:23.452Z · длительность 4.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3793.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-3794 — MUT-026 mutant
- Время: 2026-11-12T06:45:28.353Z · длительность 1.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3794.log` (sha256 3f1d0bf5fc47cf37)

```text
   × verifier extra: lineDiff без полной матрицы N·M (ТЗ A5 п.8) > V4: 10 000 + 10 000 строк с 10 изменениями — лучший из 3 прогонов не дольше 200 мс 13ms
   × lineDiff > L5: ограничение MAX_DIFF_LINES === 20_000 — на границе считается, свыше возвращает { tooLarge: true } 12ms
   × lineDiff > L7: производительность — 10_000 + 10_000 строк с 10 изменениями укладываются в <= 5000 мс 4ms
AssertionError: expected true to be false // Object.is equality
AssertionError: expected false to be true // Object.is equality
AssertionError: expected false to be true // Object.is equality
 Test Files  2 failed (2)
      Tests  3 failed | 10 passed (13)
--- tail ---
    217|     const lines10k = Array.from({ length: 10_000 }, (_, i) => `line_${…
    218|     const atLimit = lineDiff(lines10k, lines10k);
    219|     expect(isLineDiff(atLimit)).toBe(true);
       |                                 ^
    220|     if (isLineDiff(atLimit)) {
    221|       expect(atLimit.lines).toHaveLength(10_000);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/components/diff/lineDiff.test.ts > lineDiff > L7: производительность — 10_000 + 10_000 строк с 10 изменениями укладываются в <= 5000 мс
AssertionError: expected false to be true // Object.is equality
- Expected
+ Received
- true
+ false
 ❯ src/components/diff/lineDiff.test.ts:265:29
    263| 
    264|     expect(elapsedMs).toBeLessThanOrEqual(5000);
    265|     expect(isLineDiff(res)).toBe(true);
       |                             ^
    266|     if (isLineDiff(res)) {
    267|       expect(res.added).toBe(10);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  2 failed (2)
      Tests  3 failed | 10 passed (13)
   Start at  07:45:29
   Duration  572ms (transform 147ms, setup 0ms, collect 211ms, tests 82ms, environment 0ms, prepare 305ms)
```

### RUN-3795 — MUT-026 restored
- Время: 2026-11-12T06:45:30.301Z · длительность 1.9s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3795.log` (sha256 73216743e01020ce)

```text
 Test Files  2 passed (2)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 39ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 78ms
 Test Files  2 passed (2)
      Tests  13 passed (13)
   Start at  07:45:31
   Duration  614ms (transform 88ms, setup 0ms, collect 181ms, tests 117ms, environment 0ms, prepare 309ms)
```

### MUT-026 — итог: lineDiff.ts: MAX_DIFF_LINES boundary > vs >=
- HEAD: `f41bc2f`
- blob: `d2142845d47998688dbc78bb8b8e7620c84723e2`
- Файл: `src/components/diff/lineDiff.ts` (sha256: 63e5347c26c76215f615c5bdd5d227347c546c55990df65ffda55d9a56dea705 · sha256 до/после: 63e5347c26c7 / 63e5347c26c7)
- Мутация: `if (oldLines.length + newLines.length > MAX_DIFF_LINES) {` → `if (oldLines.length + newLines.length >= MAX_DIFF_LINES) {`
- Команда: `npm test -- --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts` · сборка: `npm run typecheck`
- Прогоны: baseline RUN-3792 (exit 0) · build RUN-3793 (exit 0) · mutant RUN-3794 (exit 1) · restored RUN-3795 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 13 failed)**

### MUT-027 — lineDiff.ts: keep trailing newline (начат)
### RUN-3796 — MUT-027 baseline
- Время: 2026-11-12T06:45:38.801Z · длительность 1.9s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3796.log` (sha256 061dc390441aa861)

```text
 Test Files  2 passed (2)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 35ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 65ms
 Test Files  2 passed (2)
      Tests  13 passed (13)
   Start at  07:45:39
   Duration  709ms (transform 138ms, setup 0ms, collect 193ms, tests 100ms, environment 0ms, prepare 322ms)
```

### RUN-3797 — MUT-027 mutant build
- Время: 2026-11-12T06:45:40.873Z · длительность 4.7s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3797.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-3798 — MUT-027 mutant
- Время: 2026-11-12T06:45:45.717Z · длительность 1.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3798.log` (sha256 acf3235733842c82)

```text
   × lineDiff > L1: null и "" дают 0 строк и noEol === false; добавление и удаление с нуля точны 13ms
   × lineDiff > L2: разбиение по \n, завершающий \n не создаёт пустую строку, а \r сохраняется внутри строки 1ms
   × lineDiff > L3: минимальный дифф: в блоке замены все del идут до add, нумерация 1-based без пропусков 2ms
   × lineDiff > L4: различие только в завершающем \n даёт 0 правок и отражается в oldNoEol / newNoEol 2ms
   × lineDiff > L5: ограничение MAX_DIFF_LINES === 20_000 — на границе считается, свыше возвращает { tooLarge: true } 4ms
   × lineDiff > L7: производительность — 10_000 + 10_000 строк с 10 изменениями укладываются в <= 5000 мс 4ms
   × lineDiff > L8: перебор LCS с фиксированным сидом на 60 случайных парах — same === LCS, восстановление и порядок del<add 1ms
   × verifier extra: lineDiff без полной матрицы N·M (ТЗ A5 п.8) > V4: 10 000 + 10 000 строк с 10 изменениями — лучший из 3 прогонов не дольше 200 мс 11ms
AssertionError: expected true to be false // Object.is equality
AssertionError: expected { lines: [ …(3) ], added: 3, …(3) } to deeply equal { lines: [ …(2) ], added: 2, …(3) }
AssertionError: expected [ …(3) ] to deeply equal [ …(2) ]
AssertionError: expected [ { kind: 'same', …(3) }, …(7) ] to deeply equal [ { kind: 'same', …(3) }, …(6) ]
AssertionError: expected { lines: [ { …(4) }, …(2) ], …(4) } to deeply equal { lines: [ { …(4) }, { …(4) } ], …(4) }
AssertionError: expected false to be true // Object.is equality
AssertionError: expected false to be true // Object.is equality
AssertionError: case 0: expected 2 to be 1 // Object.is equality
 Test Files  2 failed (2)
      Tests  8 failed | 5 passed (13)
--- tail ---
    263| 
    264|     expect(elapsedMs).toBeLessThanOrEqual(5000);
    265|     expect(isLineDiff(res)).toBe(true);
       |                             ^
    266|     if (isLineDiff(res)) {
    267|       expect(res.added).toBe(10);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/8]⎯
 FAIL  src/components/diff/lineDiff.test.ts > lineDiff > L8: перебор LCS с фиксированным сидом на 60 случайных парах — same === LCS, восстановление и порядок del<add
AssertionError: case 0: expected 2 to be 1 // Object.is equality
- Expected
+ Received
- 1
+ 2
 ❯ src/components/diff/lineDiff.test.ts:292:41
    290|         const expectedLcs = lcsLength(splitSpecLines(oldText), splitSp…
    291|         const actualSame = res.lines.filter((l) => l.kind === 'same').…
    292|         expect(actualSame, `case ${i}`).toBe(expectedLcs);
       |                                         ^
    293|         assertLineInvariants(oldText, newText, res);
    294|       }
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/8]⎯
 Test Files  2 failed (2)
      Tests  8 failed | 5 passed (13)
   Start at  07:45:46
   Duration  590ms (transform 115ms, setup 0ms, collect 200ms, tests 50ms, environment 0ms, prepare 328ms)
```

### RUN-3799 — MUT-027 restored
- Время: 2026-11-12T06:45:47.621Z · длительность 1.7s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3799.log` (sha256 6105766a23c308fd)

```text
 Test Files  2 passed (2)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 45ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 79ms
 Test Files  2 passed (2)
      Tests  13 passed (13)
   Start at  07:45:48
   Duration  595ms (transform 162ms, setup 0ms, collect 231ms, tests 124ms, environment 0ms, prepare 289ms)
```

### MUT-027 — итог: lineDiff.ts: keep trailing newline
- HEAD: `f41bc2f`
- blob: `d2142845d47998688dbc78bb8b8e7620c84723e2`
- Файл: `src/components/diff/lineDiff.ts` (sha256: 63e5347c26c76215f615c5bdd5d227347c546c55990df65ffda55d9a56dea705 · sha256 до/после: 63e5347c26c7 / 63e5347c26c7)
- Мутация: `const trimmed = noEol ? text : text.slice(0, -1);` → `const trimmed = text;`
- Команда: `npm test -- --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts` · сборка: `npm run typecheck`
- Прогоны: baseline RUN-3796 (exit 0) · build RUN-3797 (exit 0) · mutant RUN-3798 (exit 1) · restored RUN-3799 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 8 из 13 failed)**

### MUT-028 — lineDiff.ts: swap add before del in hunk (начат)
### RUN-3800 — MUT-028 baseline
- Время: 2026-11-12T06:45:56.355Z · длительность 1.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3800.log` (sha256 8eefa67317d1b5bf)

```text
 Test Files  2 passed (2)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 31ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 63ms
 Test Files  2 passed (2)
      Tests  13 passed (13)
   Start at  07:45:57
   Duration  611ms (transform 130ms, setup 0ms, collect 199ms, tests 94ms, environment 0ms, prepare 297ms)
```

### RUN-3801 — MUT-028 mutant build
- Время: 2026-11-12T06:45:58.272Z · длительность 5.6s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3801.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-3802 — MUT-028 mutant
- Время: 2026-11-12T06:46:03.992Z · длительность 1.9s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3802.log` (sha256 df9389150b55eeaf)

```text
   × lineDiff > L2: разбиение по \n, завершающий \n не создаёт пустую строку, а \r сохраняется внутри строки 12ms
   × lineDiff > L3: минимальный дифф: в блоке замены все del идут до add, нумерация 1-based без пропусков 3ms
   × lineDiff > L8: перебор LCS с фиксированным сидом на 60 случайных парах — same === LCS, восстановление и порядок del<add 3ms
AssertionError: expected [ …(2) ] to deeply equal [ …(2) ]
AssertionError: expected [ { kind: 'same', …(3) }, …(6) ] to deeply equal [ { kind: 'same', …(3) }, …(6) ]
AssertionError: внутри блока замены все del обязаны идти до add: expected true to be false // Object.is equality
 Test Files  1 failed | 1 passed (2)
      Tests  3 failed | 10 passed (13)
--- tail ---
    172|       ];
    173|       expect(r.lines).toEqual(expected);
       |                       ^
    174|       expect(r.removed).toBe(2);
    175|       expect(r.added).toBe(3);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/components/diff/lineDiff.test.ts > lineDiff > L8: перебор LCS с фиксированным сидом на 60 случайных парах — same === LCS, восстановление и порядок del<add
AssertionError: внутри блока замены все del обязаны идти до add: expected true to be false // Object.is equality
- Expected
+ Received
- false
+ true
 ❯ assertLineInvariants src/components/diff/lineDiff.test.ts:50:79
     48|       sawAddInHunk = false;
     49|     } else if (line.kind === 'del') {
     50|       expect(sawAddInHunk, 'внутри блока замены все del обязаны идти д…
       |                                                                               ^
     51|       expect(line.oldNo).toBe(expectedOldNo++);
     52|       rebuiltOld.push(line.text);
 ❯ src/components/diff/lineDiff.test.ts:293:9
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  3 failed | 10 passed (13)
   Start at  07:46:05
   Duration  602ms (transform 126ms, setup 0ms, collect 205ms, tests 85ms, environment 0ms, prepare 271ms)
```

### RUN-3803 — MUT-028 restored
- Время: 2026-11-12T06:46:06.078Z · длительность 1.8s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3803.log` (sha256 5234b111e9745377)

```text
 Test Files  2 passed (2)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 37ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 73ms
 Test Files  2 passed (2)
      Tests  13 passed (13)
   Start at  07:46:07
   Duration  659ms (transform 176ms, setup 0ms, collect 246ms, tests 110ms, environment 0ms, prepare 313ms)
```

### MUT-028 — итог: lineDiff.ts: swap add before del in hunk
- HEAD: `f41bc2f`
- blob: `d2142845d47998688dbc78bb8b8e7620c84723e2`
- Файл: `src/components/diff/lineDiff.ts` (sha256: 63e5347c26c76215f615c5bdd5d227347c546c55990df65ffda55d9a56dea705 · sha256 до/после: 63e5347c26c7 / 63e5347c26c7)
- Мутация: `    for (const idx of pendingDels) {
      lines.push({ kind: 'del', text: oldLines[idx], oldNo: oldNo++ });
      removed++;
    }
    for (const idx of pendingAdds) {
      lines.push({ kind: 'add', text: newLines[idx], newNo: newNo++ });
      added++;
    }` → `    for (const idx of pendingAdds) {
      lines.push({ kind: 'add', text: newLines[idx], newNo: newNo++ });
      added++;
    }
    for (const idx of pendingDels) {
      lines.push({ kind: 'del', text: oldLines[idx], oldNo: oldNo++ });
      removed++;
    }`
- Команда: `npm test -- --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts` · сборка: `npm run typecheck`
- Прогоны: baseline RUN-3800 (exit 0) · build RUN-3801 (exit 0) · mutant RUN-3802 (exit 1) · restored RUN-3803 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 13 failed)**

### MUT-029 — lineDiff.ts: old line numbering starts at 1 (начат)
### RUN-3804 — MUT-029 baseline
- Время: 2026-11-12T06:51:47.060Z · длительность 2.0s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3804.log` (sha256 00ccba0bbd1b4f18)

```text
 Test Files  2 passed (2)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 42ms
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 82ms
 Test Files  2 passed (2)
      Tests  13 passed (13)
   Start at  07:51:48
   Duration  724ms (transform 147ms, setup 0ms, collect 227ms, tests 124ms, environment 0ms, prepare 406ms)
```

### RUN-3805 — MUT-029 mutant build
- Время: 2026-11-12T06:51:49.123Z · длительность 5.0s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3805.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-3806 — MUT-029 mutant
- Время: 2026-11-12T06:51:54.291Z · длительность 2.0s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3806.log` (sha256 663f7c8e5fa7b75c)

```text
   × lineDiff > L1: null и "" дают 0 строк и noEol === false; добавление и удаление с нуля точны 17ms
   × lineDiff > L2: разбиение по \n, завершающий \n не создаёт пустую строку, а \r сохраняется внутри строки 3ms
   × lineDiff > L3: минимальный дифф: в блоке замены все del идут до add, нумерация 1-based без пропусков 3ms
   × lineDiff > L4: различие только в завершающем \n даёт 0 правок и отражается в oldNoEol / newNoEol 2ms
   × lineDiff > L8: перебор LCS с фиксированным сидом на 60 случайных парах — same === LCS, восстановление и порядок del<add 4ms
AssertionError: expected { lines: [ …(2) ], added: +0, …(3) } to deeply equal { lines: [ …(2) ], added: +0, …(3) }
AssertionError: expected [ …(2) ] to deeply equal [ …(2) ]
AssertionError: expected [ { kind: 'same', …(3) }, …(6) ] to deeply equal [ { kind: 'same', …(3) }, …(6) ]
AssertionError: expected { lines: [ { …(4) }, { …(4) } ], …(4) } to deeply equal { lines: [ { …(4) }, { …(4) } ], …(4) }
AssertionError: expected +0 to be 1 // Object.is equality
 Test Files  1 failed | 1 passed (2)
      Tests  5 failed | 8 passed (13)
--- tail ---
    183|     if (isLineDiff(r1)) {
    184|       expect(r1).toEqual({
       |                  ^
    185|         lines: [
    186|           { kind: 'same', text: 'a', oldNo: 1, newNo: 1 },
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯
 FAIL  src/components/diff/lineDiff.test.ts > lineDiff > L8: перебор LCS с фиксированным сидом на 60 случайных парах — same === LCS, восстановление и порядок del<add
AssertionError: expected +0 to be 1 // Object.is equality
- Expected
+ Received
- 1
+ 0
 ❯ assertLineInvariants src/components/diff/lineDiff.test.ts:43:26
     41|   for (const line of diff.lines) {
     42|     if (line.kind === 'same') {
     43|       expect(line.oldNo).toBe(expectedOldNo++);
       |                          ^
     44|       expect(line.newNo).toBe(expectedNewNo++);
     45|       rebuiltOld.push(line.text);
 ❯ src/components/diff/lineDiff.test.ts:293:9
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  5 failed | 8 passed (13)
   Start at  07:51:55
   Duration  691ms (transform 184ms, setup 0ms, collect 250ms, tests 106ms, environment 0ms, prepare 365ms)
```

### RUN-3807 — MUT-029 restored
- Время: 2026-11-12T06:51:56.399Z · длительность 2.2s
- HEAD: `f41bc2f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3807.log` (sha256 e918217ec171af6c)

```text
 Test Files  2 passed (2)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 112ms
 ✓ tests/timetravel_ipc_extra.test.ts (5 tests) 46ms
 Test Files  2 passed (2)
      Tests  13 passed (13)
   Start at  07:51:57
   Duration  741ms (transform 135ms, setup 0ms, collect 202ms, tests 158ms, environment 0ms, prepare 372ms)
```

### MUT-029 — итог: lineDiff.ts: old line numbering starts at 1
- HEAD: `f41bc2f`
- blob: `d2142845d47998688dbc78bb8b8e7620c84723e2`
- Файл: `src/components/diff/lineDiff.ts` (sha256: 63e5347c26c76215f615c5bdd5d227347c546c55990df65ffda55d9a56dea705 · sha256 до/после: 63e5347c26c7 / 63e5347c26c7)
- Мутация: `let oldNo = 1;` → `let oldNo = 0;`
- Команда: `npm test -- --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts` · сборка: `npm run typecheck`
- Прогоны: baseline RUN-3804 (exit 0) · build RUN-3805 (exit 0) · mutant RUN-3806 (exit 1) · restored RUN-3807 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 13 failed)**

### RUN-3808 — fixture sidecars clean
- Время: 2026-11-12T06:52:39.462Z · длительность 0.1s
- HEAD: `da1c6d9` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/fixture_sidecars.mjs --clean`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3808.log` (sha256 d3d5ecb2283e77af)

```text
Спутников нет
```

### RUN-3809 — capture UNIT_RESULTS.md
- Время: 2026-11-12T06:52:46.451Z · длительность 110.8s
- HEAD: `da1c6d9` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3809.log` (sha256 933f2c1c762f767f)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  331ms
   ✓ StepStream: фиксированная высота карточек > F5: позиции не зависят от прокрутки глубоко: на отметке 100000 первая карточка стоит на своём i × 64  309ms
 Test Files  95 passed (95)
      Tests  2188 passed (2188)
--- tail ---
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  3248ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2416ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1570ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2941ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  930ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  4258ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2705ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  921ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2467ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3723ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  1138ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  1259ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  5305ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  4322ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  4137ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  5922ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  1505ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  1451ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  1295ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  537ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  550ms
 Test Files  95 passed (95)
      Tests  2188 passed (2188)
   Start at  07:52:47
   Duration  109.46s (transform 9.36s, setup 0ms, collect 27.91s, tests 255.88s, environment 70.19s, prepare 24.67s)
```

### RUN-3810 — capture RUST_RESULTS.md
- Время: 2026-11-12T06:54:37.353Z · длительность 36.2s
- HEAD: `da1c6d9` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3810.log` (sha256 77fb9ed7c4d84694)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.74s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 27 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.43s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 24 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 24 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
     Running tests\step_decoder_test.rs (src-tauri\target\debug\deps\step_decoder_test-0ad657f59999f838.exe)
running 14 tests
test step_decoder_keeps_unknown_tools_and_ignores_other_step_types ... ok
test step_decoder_detects_mismatch_between_call_and_result ... ok
test step_decoder_duplicate_ids_are_errors ... ok
test step_decoder_error_display_exact ... ok
test step_decoder_pairs_by_call_id_not_by_position ... ok
test step_decoder_orphan_result_is_an_error ... ok
test step_decoder_reports_missing_and_empty_required_fields ... ok
test step_decoder_unpaired_call_has_no_result ... ok
test step_decoder_wraps_wire_errors_with_context ... ok
test step_decoder_validates_arguments_json ... ok
test step_decoder_multi_call_steps_pair_results_by_call_id ... ok
test step_decoder_root_file_calls_have_exact_paths_and_ranges ... ok
test step_decoder_real_session_without_some_result_steps_reports_none ... ok
test step_decoder_matches_golden_for_every_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-3811 — 4.2-A verify_task
- Время: 2026-11-12T06:56:05.787Z · длительность 0.3s
- HEAD: `f906d4a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base bbbfa20 --solo`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3811.log` (sha256 e7eb00dc1e337fe7)

```text
Задача bbbfa20..f906d4a · последний коммит с кодом f41bc2f · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-3809 на f41bc2f: 2188 passed, 0 failed
✔ Зелёный гейт [RUST]: RUN-3810 на f41bc2f: 259 passed, 0 failed
✘ Обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check»: нет успешного прогона на f41bc2f
✘ Обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings»: нет успешного прогона на f41bc2f
✔ Capture [UNIT_RESULTS.md]: RUN-3809 на f41bc2f: 2188 passed, 0 failed
✔ Capture [RUST_RESULTS.md]: RUN-3810 на f41bc2f: 259 passed, 0 failed
✔ Мутации [src-tauri/src/interfaces/session_ipc.rs]: MUT-006, MUT-007, MUT-008, MUT-009 KILLED на f41bc2f
✔ Мутации [src-tauri/src/interfaces/timetravel_ipc.rs]: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005 KILLED на f41bc2f
✔ Мутации [src-tauri/src/lib.rs]: MUT-011, MUT-012, MUT-013, MUT-014 KILLED на f41bc2f
✔ Мутации [src/components/diff/lineDiff.ts]: MUT-026, MUT-027, MUT-028, MUT-029 KILLED на f41bc2f
✔ Мутации [src/services/ipcClient.ts]: MUT-020, MUT-021, MUT-022, MUT-024, MUT-025 KILLED на f41bc2f
✔ Мутации [src/types/timetravel.ts]: MUT-015, MUT-016, MUT-017, MUT-018 KILLED на f41bc2f
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 137
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
~ мутации для src-tauri/src/interfaces/mod.rs не требуются по трейлеру Mutation-Exempt: только объявления модулей и реэкспорт, логики нет — аудитор проверяет обоснование
TASK NOT DONE (2)
```

### RUN-3812 — 4.2-A cargo fmt on f41bc2f
- Время: 2026-11-12T06:59:02.465Z · длительность 0.5s
- HEAD: `f906d4a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3812.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-3813 — 4.2-A clippy on f41bc2f
- Время: 2026-11-12T06:59:07.322Z · длительность 3.1s
- HEAD: `f906d4a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3813.log` (sha256 e0c70e28eceda09f)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 2.92s
```

### RUN-3814 — 4.2-A verify_task
- Время: 2026-11-12T06:59:15.840Z · длительность 0.3s
- HEAD: `f906d4a` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base bbbfa20 --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3814.log` (sha256 c986671f54f1c962)

```text
Задача bbbfa20..f906d4a · последний коммит с кодом f41bc2f · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-3809 на f41bc2f: 2188 passed, 0 failed
✔ Зелёный гейт [RUST]: RUN-3810 на f41bc2f: 259 passed, 0 failed
✔ Обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check»: RUN-3812 на f41bc2f: exit 0
✔ Обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings»: RUN-3813 на f41bc2f: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-3809 на f41bc2f: 2188 passed, 0 failed
✔ Capture [RUST_RESULTS.md]: RUN-3810 на f41bc2f: 259 passed, 0 failed
✔ Мутации [src-tauri/src/interfaces/session_ipc.rs]: MUT-006, MUT-007, MUT-008, MUT-009 KILLED на f41bc2f
✔ Мутации [src-tauri/src/interfaces/timetravel_ipc.rs]: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005 KILLED на f41bc2f
✔ Мутации [src-tauri/src/lib.rs]: MUT-011, MUT-012, MUT-013, MUT-014 KILLED на f41bc2f
✔ Мутации [src/components/diff/lineDiff.ts]: MUT-026, MUT-027, MUT-028, MUT-029 KILLED на f41bc2f
✔ Мутации [src/services/ipcClient.ts]: MUT-020, MUT-021, MUT-022, MUT-024, MUT-025 KILLED на f41bc2f
✔ Мутации [src/types/timetravel.ts]: MUT-015, MUT-016, MUT-017, MUT-018 KILLED на f41bc2f
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 140
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
~ мутации для src-tauri/src/interfaces/mod.rs не требуются по трейлеру Mutation-Exempt: только объявления модулей и реэкспорт, логики нет — аудитор проверяет обоснование
TASK DONE
```

### RUN-3815 — 4.2-A verifier extra V5-V8
- Время: 2026-11-12T19:40:10.793Z · длительность 2.0s
- HEAD: `df82d5c` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3815.log` (sha256 ae1531a33535ea4d)

```text
 Test Files  1 passed (1)
      Tests  9 passed (9)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 135ms
 Test Files  1 passed (1)
      Tests  9 passed (9)
   Start at  20:40:11
   Duration  756ms (transform 102ms, setup 0ms, collect 121ms, tests 135ms, environment 0ms, prepare 235ms)
```

### RUN-3816 — capture UNIT_RESULTS.md
- Время: 2026-11-12T19:42:02.569Z · длительность 80.7s
- HEAD: `336a35c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3816.log` (sha256 9cf3896d94c6e064)

```text
 Test Files  95 passed (95)
      Tests  2192 passed (2192)
--- tail ---
   ✓ verify_task: Rust-задача (только src-tauri) > R6: нет прогона cargo fmt --check → не готово, названа эта команда  2857ms
   ✓ verify_task: Rust-задача (только src-tauri) > R7: изменён только файл тестов src-tauri/tests → мутации не требуются, нужны cargo test и fmt/clippy  2067ms
   ✓ verify_task: Rust-задача (только src-tauri) > R8: изменён только Cargo.toml → нужен cargo test, но fmt/clippy (применимы к *.rs) не требуются  1532ms
   ✓ verify_task: TS-задача не требует Rust > T1: изменён только src/ → нужны UNIT, мутации TS; RUST, fmt и clippy не требуются  2349ms
   ✓ verify_task: TS-задача не требует Rust > T2: изменён только src/, UNIT не прогнан → не готово (набор UNIT по-прежнему обязателен)  908ms
   ✓ verify_task: смешанная задача и откат > M1: изменены и src, и src-tauri → готово только когда есть доказательства по обоим наборам  4234ms
   ✓ verify_task: смешанная задача и откат > M2: смешанная задача без прогона UNIT → не готово по UNIT, RUST засчитан  2255ms
   ✓ verify_task: смешанная задача и откат > M3: изменён только scripts/*.mjs (не подходит ни под один набор) → требуются все наборы  857ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A1: набор без applies_to обязателен всегда, даже если его файлы не менялись  2365ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A2: обязательная команда без applies_to (строка) и build_command требуются всегда; без прогона → не готово, с прогоном → готово  3301ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала Rust, потом TS) → требуются оба набора  970ms
   ✓ verify_task: правила применимости (applies_to) и обязательные команды > A3: изменения в разных коммитах (сначала TS, потом Rust) → требуются оба набора  1009ms
   ✓ verify_task: роли и красный гейт для Rust > P1: заготовка → тесты → реализация (роли orchestrator/tester/builder), красный и зелёный cargo test → TASK DONE без npm test  3605ms
   ✓ verify_task: роли и красный гейт для Rust > P2: builder правит src-tauri/tests → нарушение ролей  3624ms
   ✓ verify_task: роли и красный гейт для Rust > P3: красный прогон не снят (cargo test на коммите tester не запускался) → красный гейт не пройден  3268ms
   ✓ verify_task: роли и красный гейт для Rust > P4: «красный» прогон — это ошибка компиляции без итога тестов → красный гейт не пройден  3592ms
   ✓ verify_task: роли и красный гейт для Rust > P5: заготовка CONTRACT-STUB осталась в src-tauri/src на HEAD → нарушение ролей  881ms
   ✓ evidence.config.json проекта: настроен для Rust > C2: набор UNIT сохранён (npm test) и привязан к src, tests, package.json — но не к src-tauri  658ms
   ✓ evidence.config.json проекта: настроен для Rust > C4: мутации обязательны для src-tauri/src/**/*.rs (в т.ч. файл прямо в src), не для src-tauri/tests; TS-правила не потеряны  774ms
   ✓ evidence.config.json проекта: настроен для Rust > C5: fmt --check и clippy --all-targets -D warnings обязательны при изменении .rs, но не при правке только TS  440ms
   ✓ evidence.config.json проекта: настроен для Rust > C6: роли знают Rust: tester пишет src-tauri/tests, builder — src-tauri/src, builder не трогает тесты  520ms
 Test Files  95 passed (95)
      Tests  2192 passed (2192)
   Start at  20:42:03
   Duration  79.55s (transform 5.66s, setup 0ms, collect 21.17s, tests 174.84s, environment 52.03s, prepare 16.90s)
```

### RUN-3817 — capture RUST_RESULTS.md
- Время: 2026-11-12T19:43:23.423Z · длительность 3.2s
- HEAD: `336a35c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3817.log` (sha256 b94b3fac48fd4469)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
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

### RUN-3818 — 4.2-A verify_task
- Время: 2026-11-12T19:44:33.673Z · длительность 0.3s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base bbbfa20 --solo`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3818.log` (sha256 19c0725ab4d6ee66)

```text
Задача bbbfa20..1c73d58 · последний коммит с кодом 336a35c · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-3816 на 336a35c: 2192 passed, 0 failed
✔ Зелёный гейт [RUST]: RUN-3817 на 336a35c: 259 passed, 0 failed
✘ Обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check»: нет успешного прогона на 336a35c
✘ Обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings»: нет успешного прогона на 336a35c
✔ Capture [UNIT_RESULTS.md]: RUN-3816 на 336a35c: 2192 passed, 0 failed
✔ Capture [RUST_RESULTS.md]: RUN-3817 на 336a35c: 259 passed, 0 failed
✘ Мутации [src-tauri/src/interfaces/session_ipc.rs]: нет KILLED на 336a35c (есть мутации на других коммитах — код менялся после них)
✘ Мутации [src-tauri/src/interfaces/timetravel_ipc.rs]: нет KILLED на 336a35c (есть мутации на других коммитах — код менялся после них)
✘ Мутации [src-tauri/src/lib.rs]: нет KILLED на 336a35c (есть мутации на других коммитах — код менялся после них)
✘ Мутации [src/components/diff/lineDiff.ts]: нет KILLED на 336a35c (есть мутации на других коммитах — код менялся после них)
✘ Мутации [src/services/ipcClient.ts]: нет KILLED на 336a35c (есть мутации на других коммитах — код менялся после них)
✘ Мутации [src/types/timetravel.ts]: нет KILLED на 336a35c (есть мутации на других коммитах — код менялся после них)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 144
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
~ мутации для src-tauri/src/interfaces/mod.rs не требуются по трейлеру Mutation-Exempt: только объявления модулей и реэкспорт, логики нет — аудитор проверяет обоснование
TASK NOT DONE (8)
```

### RUN-3819 — 4.2-A cargo fmt on 336a35c
- Время: 2026-11-12T20:01:09.334Z · длительность 0.6s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3819.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-3820 — 4.2-A clippy on 336a35c
- Время: 2026-11-12T20:01:15.091Z · длительность 1.1s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3820.log` (sha256 f44cef9000df6c90)

```text
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.90s
```

### MUT-030 — timetravel_ipc: cascade_id check (rerun on 336a35c) (начат)
### RUN-3821 — MUT-030 baseline
- Время: 2026-11-12T20:01:38.650Z · длительность 0.7s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3821.log` (sha256 c5abbafc4699ae80)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.02s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.60s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 8 tests
test interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded ... ok
test interfaces::timetravel_ipc_tests::a2_empty_session_in_cache_returns_empty_session_without_out_of_range_or_panic ... ok
test interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages ... ok
test interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic ... ok
test interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched ... ok
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... ok
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... ok
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.02s
```

### RUN-3822 — MUT-030 mutant build
- Время: 2026-11-12T20:01:39.516Z · длительность 4.9s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3822.log` (sha256 405a50d2570287c6)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 4.77s
  Executable unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
```

### RUN-3823 — MUT-030 mutant
- Время: 2026-11-12T20:01:44.563Z · длительность 0.8s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3823.log` (sha256 0ae6a3037c63b1fa)

```text
test interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded ... FAILED
test interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched ... FAILED
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... FAILED
thread 'interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded' (12672) panicked at src\interfaces\timetravel_ipc_tests.rs:240:66:
thread 'interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched' (26212) panicked at src\interfaces\timetravel_ipc_tests.rs:180:14:
thread 'interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id' (27660) panicked at src\interfaces\timetravel_ipc_tests.rs:134:5:
test result: FAILED. 5 passed; 3 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.02s
error: test failed, to rerun pass `--lib`
--- tail ---
test interfaces::timetravel_ipc_tests::a2_empty_session_in_cache_returns_empty_session_without_out_of_range_or_panic ... ok
test interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched ... FAILED
test interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic ... ok
test interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages ... ok
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... FAILED
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... ok
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... ok
failures:
---- interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded stdout ----
thread 'interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded' (12672) panicked at src\interfaces\timetravel_ipc_tests.rs:240:66:
mismatch id: TimeTravelSnapshotDto { cascade_id: "requested-beta", step_count: 1, first_idx: 0, last_idx: 0, snapshot: SessionSnapshot { step_idx: 0, files: {}, gates: GateSummary { typecheck: None, build: None, tests: None, cargo_test: None } } }
---- interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched stdout ----
thread 'interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched' (26212) panicked at src\interfaces\timetravel_ipc_tests.rs:180:14:
wrong id: TimeTravelSnapshotDto { cascade_id: "wrong-id", step_count: 2, first_idx: 2, last_idx: 3, snapshot: SessionSnapshot { step_idx: 3, files: {"f:/repo/keep.ts": FileSnapshot { path: "f:/repo/keep.ts", completeness: Full, content: Some("keep\n"), partial_patches: [], conflicts: [], deleted: false }}, gates: GateSummary { typecheck: None, build: None, tests: None, cargo_test: None } } }
---- interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id stdout ----
thread 'interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id' (27660) panicked at src\interfaces\timetravel_ipc_tests.rs:134:5:
assertion `left == right` failed
  left: Some("out_of_range")
 right: Some("session_not_loaded")
failures:
    interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched
    interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id
    interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded
test result: FAILED. 5 passed; 3 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.02s
error: test failed, to rerun pass `--lib`
```

### RUN-3824 — MUT-030 restored
- Время: 2026-11-12T20:01:45.548Z · длительность 3.5s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3824.log` (sha256 7e4bdfe260ebb0f7)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.02s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 3.32s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
running 8 tests
test interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded ... ok
test interfaces::timetravel_ipc_tests::a2_empty_session_in_cache_returns_empty_session_without_out_of_range_or_panic ... ok
test interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched ... ok
test interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages ... ok
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... ok
test interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic ... ok
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... ok
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 35 filtered out; finished in 0.02s
```

### MUT-030 — итог: timetravel_ipc: cascade_id check (rerun on 336a35c)
- HEAD: `1c73d58`
- blob: `28c814dada0b1cbb00b763d3c13e7b6e016e55a7`
- Файл: `src-tauri/src/interfaces/timetravel_ipc.rs` (sha256: 523f0537fd5e2e56bcacc1e6097724f645c2d1d0af4c9ad9a64b1547f74063da · sha256 до/после: 523f0537fd5e / 523f0537fd5e)
- Мутация: `if cached.cascade_id != cascade_id {` → `if false && cached.cascade_id != cascade_id {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --lib interfaces::timetravel_ipc_tests` · сборка: `cargo test --manifest-path src-tauri/Cargo.toml --lib --no-run`
- Прогоны: baseline RUN-3821 (exit 0) · build RUN-3822 (exit 0) · mutant RUN-3823 (exit 101) · restored RUN-3824 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 8 failed)**

### MUT-031 — src-tauri/src/interfaces/session_ipc.rs (начат)
### RUN-3825 — MUT-031 baseline
- Время: 2026-11-12T20:01:59.212Z · длительность 0.0s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `--run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3825.log` (sha256 14dd15058dbf47f3)

```text
'--run' is not recognized as an internal or external command,
operable program or batch file.
```

### MUT-031 — итог
- HEAD: `1c73d58`
- blob: `a3dad57d34dd69ccbe3d4d6201d8da944552a905`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 97eeae1e7618f9bb6e7f0b50105e0c33154cd5ff83665659333cfeddc1cf8f9a · sha256 до/после: 97eeae1e7618 / 97eeae1e7618)
- Мутация: `let dto = tauri::async_runtime::spawn_blocking(move || open_session_db_from_path(&path))` → `let _ = remember_session(&cache, " \,`
- Команда: `--run tests/timetravel_ipc_setup.test.ts`
- Прогоны: baseline RUN-3825 (exit 1)
- **Вердикт: INVALID (baseline красный — мутация не проводилась)**

### MUT-032 — session_ipc: remember_session before open_session_db result (rerun on 336a35c) (начат)
### RUN-3826 — MUT-032 baseline
- Время: 2026-11-12T20:11:52.567Z · длительность 1.7s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3826.log` (sha256 46fde5a97d68e1b9)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 7ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  21:11:53
   Duration  507ms (transform 98ms, setup 0ms, collect 109ms, tests 7ms, environment 0ms, prepare 149ms)
```

### RUN-3827 — MUT-032 mutant build
- Время: 2026-11-12T20:11:54.395Z · длительность 2.5s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo check --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3827.log` (sha256 1d5fbd29c1f8583f)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 2.41s
```

### RUN-3828 — MUT-032 mutant
- Время: 2026-11-12T20:11:57.038Z · длительность 1.8s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3828.log` (sha256 ecceaab01a26ba4e)

```text
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе 7ms
AssertionError: open_session_db: open_session_db_from_path обязан выполняться до remember_session: expected 116 to be less than 14
 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ❯ tests/timetravel_ipc_setup.test.ts (4 tests | 1 failed) 13ms
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S1: lib.rs регистрирует .manage(LoadedSessionCache::default()) 2ms
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S2: lib.rs регистрирует get_timetravel_snapshot в generate_handler! и сохраняет прежние 4 команды 2ms
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе 7ms
     → open_session_db: open_session_db_from_path обязан выполняться до remember_session: expected 116 to be less than 14
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S4: *_from_roots и *_from_path сохраняют прежние сигнатуры и не вызывают remember_session 1ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/timetravel_ipc_setup.test.ts > подключение Time-Travel IPC в lib.rs и session_ipc.rs > S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе
AssertionError: open_session_db: open_session_db_from_path обязан выполняться до remember_session: expected 116 to be less than 14
 ❯ tests/timetravel_ipc_setup.test.ts:94:9
     92|         helperPos,
     93|         `${name}: ${helperName} обязан выполняться до remember_session…
     94|       ).toBeLessThan(rememberPos);
       |         ^
     95| 
     96|       const between = body.slice(helperPos, rememberPos);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  21:11:58
   Duration  611ms (transform 52ms, setup 0ms, collect 58ms, tests 13ms, environment 0ms, prepare 147ms)
```

### RUN-3829 — MUT-032 restored
- Время: 2026-11-12T20:11:58.931Z · длительность 1.6s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3829.log` (sha256 bb67fb54a7db4e67)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 6ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  21:11:59
   Duration  520ms (transform 40ms, setup 0ms, collect 43ms, tests 6ms, environment 0ms, prepare 152ms)
```

### MUT-032 — итог: session_ipc: remember_session before open_session_db result (rerun on 336a35c)
- HEAD: `1c73d58`
- blob: `a3dad57d34dd69ccbe3d4d6201d8da944552a905`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 97eeae1e7618f9bb6e7f0b50105e0c33154cd5ff83665659333cfeddc1cf8f9a · sha256 до/после: 97eeae1e7618 / 97eeae1e7618)
- Мутация: `let dto = tauri::async_runtime::spawn_blocking(move || open_session_db_from_path(&path))` → `let _ = remember_session(&cache, &String::new(), &[]); let dto = tauri::async_runtime::spawn_blocking(move || open_session_db_from_path(&path))`
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts` · сборка: `cargo check --manifest-path src-tauri/Cargo.toml`
- Прогоны: baseline RUN-3826 (exit 0) · build RUN-3827 (exit 0) · mutant RUN-3828 (exit 1) · restored RUN-3829 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 4 failed)**

### MUT-033 — lib.rs: unregister get_timetravel_snapshot (rerun on 336a35c) (начат)
### RUN-3830 — MUT-033 baseline
- Время: 2026-11-12T20:12:16.086Z · длительность 1.8s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3830.log` (sha256 2692c2a00185b286)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 7ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  21:12:17
   Duration  590ms (transform 44ms, setup 0ms, collect 49ms, tests 7ms, environment 0ms, prepare 151ms)
```

### RUN-3831 — MUT-033 mutant build
- Время: 2026-11-12T20:12:17.985Z · длительность 2.3s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo check --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3831.log` (sha256 f4aa35152b99e415)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 2.18s
```

### RUN-3832 — MUT-033 mutant
- Время: 2026-11-12T20:12:20.401Z · длительность 1.8s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3832.log` (sha256 2d08ed63cdc0d2ae)

```text
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S2: lib.rs регистрирует get_timetravel_snapshot в generate_handler! и сохраняет прежние 4 команды 7ms
AssertionError: expected [ …(4) ] to include 'interfaces::timetravel_ipc::get_timet…'
 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ❯ tests/timetravel_ipc_setup.test.ts (4 tests | 1 failed) 12ms
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S1: lib.rs регистрирует .manage(LoadedSessionCache::default()) 2ms
   × подключение Time-Travel IPC в lib.rs и session_ipc.rs > S2: lib.rs регистрирует get_timetravel_snapshot в generate_handler! и сохраняет прежние 4 команды 7ms
     → expected [ …(4) ] to include 'interfaces::timetravel_ipc::get_timet…'
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S3: load_session_details и open_session_db принимают LoadedSessionCache и вызывают remember_session только при успехе 1ms
   ✓ подключение Time-Travel IPC в lib.rs и session_ipc.rs > S4: *_from_roots и *_from_path сохраняют прежние сигнатуры и не вызывают remember_session 1ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/timetravel_ipc_setup.test.ts > подключение Time-Travel IPC в lib.rs и session_ipc.rs > S2: lib.rs регистрирует get_timetravel_snapshot в generate_handler! и сохраняет прежние 4 команды
AssertionError: expected [ …(4) ] to include 'interfaces::timetravel_ipc::get_timet…'
 ❯ tests/timetravel_ipc_setup.test.ts:56:19
     54|       .filter(Boolean);
     55| 
     56|     expect(names).toContain('interfaces::timetravel_ipc::get_timetrave…
       |                   ^
     57|     for (const existing of [
     58|       'interfaces::ipc_commands::get_system_status',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  21:12:21
   Duration  534ms (transform 45ms, setup 0ms, collect 45ms, tests 12ms, environment 0ms, prepare 184ms)
```

### RUN-3833 — MUT-033 restored
- Время: 2026-11-12T20:12:22.241Z · длительность 1.7s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3833.log` (sha256 6c93e3ece23719ee)

```text
 Test Files  1 passed (1)
      Tests  4 passed (4)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/timetravel_ipc_setup.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_ipc_setup.test.ts (4 tests) 7ms
 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  21:12:23
   Duration  546ms (transform 43ms, setup 0ms, collect 47ms, tests 7ms, environment 0ms, prepare 155ms)
```

### MUT-033 — итог: lib.rs: unregister get_timetravel_snapshot (rerun on 336a35c)
- HEAD: `1c73d58`
- blob: `962b9470f6c468784b71895e91f053a31c95f61a`
- Файл: `src-tauri/src/lib.rs` (sha256: 5d227f221db1aa5014e435675bfb87bd33f61b013b74f5486efc30058ee9e9f6 · sha256 до/после: 5d227f221db1 / 5d227f221db1)
- Мутация: `interfaces::timetravel_ipc::get_timetravel_snapshot` → `/* removed get_timetravel_snapshot */`
- Команда: `npm test -- --run tests/timetravel_ipc_setup.test.ts` · сборка: `cargo check --manifest-path src-tauri/Cargo.toml`
- Прогоны: baseline RUN-3830 (exit 0) · build RUN-3831 (exit 0) · mutant RUN-3832 (exit 1) · restored RUN-3833 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 4 failed)**

### MUT-034 — timetravel.ts: filePath key check (rerun on 336a35c) (начат)
### RUN-3834 — MUT-034 baseline
- Время: 2026-11-12T20:12:36.861Z · длительность 2.2s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3834.log` (sha256 2fd8daeb914f34f1)

```text
 Test Files  3 passed (3)
      Tests  37 passed (37)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_contract.test.ts (5 tests) 10ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 19ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 229ms
 Test Files  3 passed (3)
      Tests  37 passed (37)
   Start at  21:12:37
   Duration  1.01s (transform 200ms, setup 0ms, collect 357ms, tests 258ms, environment 1ms, prepare 780ms)
```

### RUN-3835 — MUT-034 mutant build
- Время: 2026-11-12T20:12:39.161Z · длительность 5.1s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3835.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-3836 — MUT-034 mutant
- Время: 2026-11-12T20:12:44.378Z · длительность 2.1s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3836.log` (sha256 eea3cba6cbf17ca0)

```text
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P5: отклоняет ключ в files != FileSnapshot.path с кодом bad_response 10ms
AssertionError: parseTimeTravelSnapshot must reject path: expected undefined to be an instance of IpcCommandError
 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 36 passed (37)
--- tail ---
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P4: отклоняет дробный и нечисловой step_idx снимка и вложенных записей 1ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P5: отклоняет ключ в files != FileSnapshot.path с кодом bad_response 10ms
     → parseTimeTravelSnapshot must reject path: expected undefined to be an instance of IpcCommandError
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P6: отклоняет ненулевой (строковый) content при completeness === Partial 1ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P7: отклоняет отсутствие поля gates или его обязательных ключей без подстановки по умолчанию 0ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P8: отклоняет некорректные типы в FileSnapshot, FileConflict и GateRun 0ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M1: getTimeTravelSnapshot отклоняет чужой cascade_id с кодом bad_response 0ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M2: getTimeTravelSnapshot отклоняет чужой snapshot.step_idx с кодом bad_response 0ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 201ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/services/ipcClient.timetravel.test.ts > parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P5: отклоняет ключ в files != FileSnapshot.path с кодом bad_response
AssertionError: parseTimeTravelSnapshot must reject path: expected undefined to be an instance of IpcCommandError
 ❯ expectBadResponse src/services/ipcClient.timetravel.test.ts:165:73
    163|       syncErr = e;
    164|     }
    165|     expect(syncErr, `parseTimeTravelSnapshot must reject ${fieldHint}`…
       |                                                                         ^
    166|       IpcCommandError,
    167|     );
 ❯ src/services/ipcClient.timetravel.test.ts:259:11
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 36 passed (37)
   Start at  21:12:45
   Duration  907ms (transform 164ms, setup 0ms, collect 364ms, tests 235ms, environment 1ms, prepare 497ms)
```

### RUN-3837 — MUT-034 restored
- Время: 2026-11-12T20:12:46.603Z · длительность 2.1s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3837.log` (sha256 0831681bfab40229)

```text
 Test Files  3 passed (3)
      Tests  37 passed (37)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_contract.test.ts (5 tests) 9ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 16ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 177ms
 Test Files  3 passed (3)
      Tests  37 passed (37)
   Start at  21:12:47
   Duration  979ms (transform 301ms, setup 0ms, collect 452ms, tests 202ms, environment 1ms, prepare 577ms)
```

### MUT-034 — итог: timetravel.ts: filePath key check (rerun on 336a35c)
- HEAD: `1c73d58`
- blob: `2174467bfb96149ab709ebe88265058d05aa4d27`
- Файл: `src/types/timetravel.ts` (sha256: c0fd300031afca60c7c45615a1870c9142fef28bc6698ee050ec5b7780df6e19 · sha256 до/после: c0fd300031af / c0fd300031af)
- Мутация: `if (filePath !== key) {` → `if (false && filePath !== key) {`
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts` · сборка: `npm run typecheck`
- Прогоны: baseline RUN-3834 (exit 0) · build RUN-3835 (exit 0) · mutant RUN-3836 (exit 1) · restored RUN-3837 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 37 failed)**

### MUT-035 — ipcClient.ts: cascade_id check (rerun on 336a35c) (начат)
### RUN-3838 — MUT-035 baseline
- Время: 2026-11-12T20:13:03.153Z · длительность 1.9s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3838.log` (sha256 1aa70ebea80cd40e)

```text
 Test Files  3 passed (3)
      Tests  37 passed (37)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_contract.test.ts (5 tests) 9ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 18ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 200ms
 Test Files  3 passed (3)
      Tests  37 passed (37)
   Start at  21:13:04
   Duration  810ms (transform 184ms, setup 0ms, collect 349ms, tests 227ms, environment 1ms, prepare 500ms)
```

### RUN-3839 — MUT-035 mutant build
- Время: 2026-11-12T20:13:05.209Z · длительность 4.6s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3839.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-3840 — MUT-035 mutant
- Время: 2026-11-12T20:13:09.941Z · длительность 2.0s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3840.log` (sha256 b2b978a61e29997f)

```text
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M1: getTimeTravelSnapshot отклоняет чужой cascade_id с кодом bad_response 5ms
 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 36 passed (37)
--- tail ---
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P4: отклоняет дробный и нечисловой step_idx снимка и вложенных записей 1ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P5: отклоняет ключ в files != FileSnapshot.path с кодом bad_response 0ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P6: отклоняет ненулевой (строковый) content при completeness === Partial 0ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P7: отклоняет отсутствие поля gates или его обязательных ключей без подстановки по умолчанию 0ms
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > P8: отклоняет некорректные типы в FileSnapshot, FileConflict и GateRun 1ms
   × parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M1: getTimeTravelSnapshot отклоняет чужой cascade_id с кодом bad_response 5ms
     → promise did not reject
   ✓ parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M2: getTimeTravelSnapshot отклоняет чужой snapshot.step_idx с кодом bad_response 0ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 167ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/services/ipcClient.timetravel.test.ts > parseTimeTravelSnapshot и сверка ответа клиентом (bad_response) > M1: getTimeTravelSnapshot отклоняет чужой cascade_id с кодом bad_response
Error: promise did not reject
 ❯ caught src/services/ipcClient.timetravel.test.ts:24:9
     22|     return e;
     23|   }
     24|   throw new Error('promise did not reject');
       |         ^
     25| }
     26| 
 ❯ src/services/ipcClient.timetravel.test.ts:322:17
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 36 passed (37)
   Start at  21:13:10
   Duration  788ms (transform 152ms, setup 0ms, collect 304ms, tests 197ms, environment 1ms, prepare 555ms)
```

### RUN-3841 — MUT-035 restored
- Время: 2026-11-12T20:13:12.073Z · длительность 1.9s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3841.log` (sha256 ecdab25737b0022c)

```text
 Test Files  3 passed (3)
      Tests  37 passed (37)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/timetravel_contract.test.ts (5 tests) 9ms
 ✓ src/services/ipcClient.timetravel.test.ts (23 tests) 18ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 182ms
 Test Files  3 passed (3)
      Tests  37 passed (37)
   Start at  21:13:13
   Duration  753ms (transform 253ms, setup 0ms, collect 399ms, tests 209ms, environment 1ms, prepare 443ms)
```

### MUT-035 — итог: ipcClient.ts: cascade_id check (rerun on 336a35c)
- HEAD: `1c73d58`
- blob: `3defc742b1782d85aa58acc771951e06fae08f39`
- Файл: `src/services/ipcClient.ts` (sha256: a9b3fb79eb333657babbcdcc4efbc8d9a67c63e488ce7ee9b9509403839682d6 · sha256 до/после: a9b3fb79eb33 / a9b3fb79eb33)
- Мутация: `if (parsed.cascade_id !== cascadeId) {` → `if (false && parsed.cascade_id !== cascadeId) {`
- Команда: `npm test -- --run src/services/ipcClient.timetravel.test.ts tests/timetravel_ipc_extra.test.ts tests/timetravel_contract.test.ts` · сборка: `npm run typecheck`
- Прогоны: baseline RUN-3838 (exit 0) · build RUN-3839 (exit 0) · mutant RUN-3840 (exit 1) · restored RUN-3841 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 37 failed)**

### MUT-036 — lineDiff.ts: oldNo start (rerun on 336a35c) (начат)
### RUN-3842 — MUT-036 baseline
- Время: 2026-11-12T20:13:28.607Z · длительность 2.0s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3842.log` (sha256 6682705af018c48d)

```text
 Test Files  2 passed (2)
      Tests  17 passed (17)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 72ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 145ms
 Test Files  2 passed (2)
      Tests  17 passed (17)
   Start at  21:13:29
   Duration  824ms (transform 136ms, setup 0ms, collect 204ms, tests 217ms, environment 0ms, prepare 392ms)
```

### RUN-3843 — MUT-036 mutant build
- Время: 2026-11-12T20:13:30.683Z · длительность 4.9s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3843.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-3844 — MUT-036 mutant
- Время: 2026-11-12T20:13:35.649Z · длительность 1.9s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3844.log` (sha256 d9dde64505baf177)

```text
   × lineDiff > L1: null и "" дают 0 строк и noEol === false; добавление и удаление с нуля точны 13ms
   × lineDiff > L2: разбиение по \n, завершающий \n не создаёт пустую строку, а \r сохраняется внутри строки 2ms
   × lineDiff > L3: минимальный дифф: в блоке замены все del идут до add, нумерация 1-based без пропусков 3ms
   × lineDiff > L4: различие только в завершающем \n даёт 0 правок и отражается в oldNoEol / newNoEol 2ms
   × lineDiff > L8: перебор LCS с фиксированным сидом на 60 случайных парах — same === LCS, восстановление и порядок del<add 3ms
   × verifier extra: lineDiff (ТЗ A5 п.1–2) > V7: "\n" — одна пустая строка, а не ноль строк 16ms
AssertionError: expected [ Array(1) ] to deeply equal [ { kind: 'del', text: '', oldNo: 1 } ]
AssertionError: expected { lines: [ …(2) ], added: +0, …(3) } to deeply equal { lines: [ …(2) ], added: +0, …(3) }
AssertionError: expected [ …(2) ] to deeply equal [ …(2) ]
AssertionError: expected [ { kind: 'same', …(3) }, …(6) ] to deeply equal [ { kind: 'same', …(3) }, …(6) ]
AssertionError: expected { lines: [ { …(4) }, { …(4) } ], …(4) } to deeply equal { lines: [ { …(4) }, { …(4) } ], …(4) }
AssertionError: expected +0 to be 1 // Object.is equality
 Test Files  2 failed (2)
      Tests  6 failed | 11 passed (17)
--- tail ---
    183|     if (isLineDiff(r1)) {
    184|       expect(r1).toEqual({
       |                  ^
    185|         lines: [
    186|           { kind: 'same', text: 'a', oldNo: 1, newNo: 1 },
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯
 FAIL  src/components/diff/lineDiff.test.ts > lineDiff > L8: перебор LCS с фиксированным сидом на 60 случайных парах — same === LCS, восстановление и порядок del<add
AssertionError: expected +0 to be 1 // Object.is equality
- Expected
+ Received
- 1
+ 0
 ❯ assertLineInvariants src/components/diff/lineDiff.test.ts:43:26
     41|   for (const line of diff.lines) {
     42|     if (line.kind === 'same') {
     43|       expect(line.oldNo).toBe(expectedOldNo++);
       |                          ^
     44|       expect(line.newNo).toBe(expectedNewNo++);
     45|       rebuiltOld.push(line.text);
 ❯ src/components/diff/lineDiff.test.ts:293:9
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯
 Test Files  2 failed (2)
      Tests  6 failed | 11 passed (17)
   Start at  21:13:36
   Duration  738ms (transform 115ms, setup 0ms, collect 170ms, tests 247ms, environment 0ms, prepare 301ms)
```

### RUN-3845 — MUT-036 restored
- Время: 2026-11-12T20:13:37.652Z · длительность 2.0s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3845.log` (sha256 4d2e5f7eb9b5c5f0)

```text
 Test Files  2 passed (2)
      Tests  17 passed (17)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/diff/lineDiff.test.ts (8 tests) 99ms
 ✓ tests/timetravel_ipc_extra.test.ts (9 tests) 172ms
 Test Files  2 passed (2)
      Tests  17 passed (17)
   Start at  21:13:38
   Duration  790ms (transform 159ms, setup 0ms, collect 229ms, tests 270ms, environment 0ms, prepare 312ms)
```

### MUT-036 — итог: lineDiff.ts: oldNo start (rerun on 336a35c)
- HEAD: `1c73d58`
- blob: `d2142845d47998688dbc78bb8b8e7620c84723e2`
- Файл: `src/components/diff/lineDiff.ts` (sha256: 63e5347c26c76215f615c5bdd5d227347c546c55990df65ffda55d9a56dea705 · sha256 до/после: 63e5347c26c7 / 63e5347c26c7)
- Мутация: `let oldNo = 1;` → `let oldNo = 0;`
- Команда: `npm test -- --run src/components/diff/lineDiff.test.ts tests/timetravel_ipc_extra.test.ts` · сборка: `npm run typecheck`
- Прогоны: baseline RUN-3842 (exit 0) · build RUN-3843 (exit 0) · mutant RUN-3844 (exit 1) · restored RUN-3845 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 6 из 17 failed)**

### RUN-3846 — 4.2-A verify_task
- Время: 2026-11-12T20:13:52.986Z · длительность 0.3s
- HEAD: `1c73d58` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base bbbfa20 --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-3846.log` (sha256 c26feb57c15cf993)

```text
Задача bbbfa20..1c73d58 · последний коммит с кодом 336a35c · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-3816 на 336a35c: 2192 passed, 0 failed
✔ Зелёный гейт [RUST]: RUN-3817 на 336a35c: 259 passed, 0 failed
✔ Обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check»: RUN-3819 на 336a35c: exit 0
✔ Обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings»: RUN-3820 на 336a35c: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-3816 на 336a35c: 2192 passed, 0 failed
✔ Capture [RUST_RESULTS.md]: RUN-3817 на 336a35c: 259 passed, 0 failed
✔ Мутации [src-tauri/src/interfaces/session_ipc.rs]: MUT-032 KILLED на 336a35c
✔ Мутации [src-tauri/src/interfaces/timetravel_ipc.rs]: MUT-030 KILLED на 336a35c
✔ Мутации [src-tauri/src/lib.rs]: MUT-033 KILLED на 336a35c
✔ Мутации [src/components/diff/lineDiff.ts]: MUT-036 KILLED на 336a35c
✔ Мутации [src/services/ipcClient.ts]: MUT-035 KILLED на 336a35c
✔ Мутации [src/types/timetravel.ts]: MUT-034 KILLED на 336a35c
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 172
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
~ мутации для src-tauri/src/interfaces/mod.rs не требуются по трейлеру Mutation-Exempt: только объявления модулей и реэкспорт, логики нет — аудитор проверяет обоснование
TASK DONE
```

