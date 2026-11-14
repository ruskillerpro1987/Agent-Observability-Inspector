# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-14T00:10:56.870Z, HEAD `02096fe`

### RUN-4325 — step 7.1 red cargo test
- Время: 2026-11-14T00:11:07.872Z · длительность 7.7s
- HEAD: `7cb2fc2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4325.log` (sha256 8ff8d130a29386aa)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.61s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.20s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test list_with_real_summaries_populates_info_for_all_six_sessions ... FAILED
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... FAILED
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... FAILED
test list_across_two_roots_merges_summaries_first_root_wins ... FAILED
thread 'list_with_real_summaries_populates_info_for_all_six_sessions' (15184) panicked at tests\session_ipc_test.rs:835:5:
thread 'list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others' (6916) panicked at tests\session_ipc_test.rs:958:5:
thread 'list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions' (17848) panicked at tests\session_ipc_test.rs:907:5:
thread 'list_across_two_roots_merges_summaries_first_root_wins' (23040) panicked at tests\session_ipc_test.rs:1040:14:
test result: FAILED. 28 passed; 4 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
error: test failed, to rerun pass `--test session_ipc_test`
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test decode_steps_rule_g_new_formats_and_non_run_command ... FAILED
test parse_run_command_exit_cases ... FAILED
test parse_run_command_exit_matches_exit_cases_table ... FAILED
thread 'decode_steps_rule_g_new_formats_and_non_run_command' (15896) panicked at tests\step_decoder_steps_test.rs:1197:5:
thread 'parse_run_command_exit_cases' (15608) panicked at tests\step_decoder_steps_test.rs:1011:5:
thread 'parse_run_command_exit_matches_exit_cases_table' (10180) panicked at tests\step_decoder_steps_test.rs:1163:13:
test result: FAILED. 23 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test step_decoder_steps_test`
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test x1_more_invalid_times ... FAILED
test x3_wal_original_is_not_opened ... FAILED
test x2_row_problems_follow_conversation_id_order_and_real_step_count_is_bad ... FAILED
thread 'x1_more_invalid_times' (3484) panicked at src\engine\summaries.rs:54:5:
thread 'x3_wal_original_is_not_opened' (15032) panicked at src\engine\summaries.rs:64:5:
thread 'x2_row_problems_follow_conversation_id_order_and_real_step_count_is_bad' (22056) panicked at src\engine\summaries.rs:64:5:
test result: FAILED. 0 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test summaries_extra_test`
test parse_summary_time_valid_examples ... FAILED
test parse_workspace_uris_cases ... FAILED
test parse_summary_time_invalid_returns_none ... FAILED
test read_conversation_summaries_missing_file_returns_ok_none ... FAILED
test read_conversation_summaries_db_errors_include_original_path ... FAILED
test read_conversation_summaries_real_fixture_copy_unchanged_and_exact ... FAILED
test read_conversation_summaries_reads_uncheckpointed_wal_row ... FAILED
test read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows ... FAILED
thread 'parse_summary_time_valid_examples' (22304) panicked at src\engine\summaries.rs:54:5:
thread 'parse_workspace_uris_cases' (13536) panicked at src\engine\summaries.rs:58:5:
thread 'parse_summary_time_invalid_returns_none' (3592) panicked at src\engine\summaries.rs:54:5:
thread 'read_conversation_summaries_missing_file_returns_ok_none' (23172) panicked at src\engine\summaries.rs:64:5:
thread 'read_conversation_summaries_db_errors_include_original_path' (9312) panicked at src\engine\summaries.rs:64:5:
thread 'read_conversation_summaries_real_fixture_copy_unchanged_and_exact' (21896) panicked at src\engine\summaries.rs:64:5:
thread 'read_conversation_summaries_reads_uncheckpointed_wal_row' (19428) panicked at src\engine\summaries.rs:64:5:
thread 'read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows' (23392) panicked at src\engine\summaries.rs:64:5:
test result: FAILED. 0 passed; 8 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test summaries_test`
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
test e2_compaction_by_cache_ttl_reason_1_is_listed ... ok
test e4_unknown_fields_of_every_wire_type_are_skipped_on_all_levels ... ok
test e5_json_field_names_match_ts_types ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t3_step_indices_packed_and_unpacked ... ok
test t5_model_identity_label_all_four_cases ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: 4 targets failed:
    `--test session_ipc_test`
    `--test step_decoder_steps_test`
    `--test summaries_extra_test`
    `--test summaries_test`
```

### RUN-4326 — step 7.1 red npm test
- Время: 2026-11-14T00:11:19.193Z · длительность 131.8s
- HEAD: `7cb2fc2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4326.log` (sha256 9068e9e360f12bb5)

```text
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case header_both 9ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case header_created_only 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case header_completed_only 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case header_then_old 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case trunc_preview_header 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case missing_formfeed_line 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case missing_leading_space 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case missing_double_space 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case invalid_new_5_x 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case invalid_new_1__ 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case invalid_new_2147483648_ 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case invalid_new__2147483649_ 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case invalid_new_1_0_ 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_header_12aeb370_78 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_header_12aeb370_94 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_header_12aeb370_100 2ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_header_12aeb370_103 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_trunc_header_12aeb370_133 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_trunc_header_23783704_4 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_trunc_header_60ea7012_6 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_trunc_header_60ea7012_35 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > stripAnsi применяется до разбора правила G 1ms
   × Правило G: buildAuditPacket берёт код выхода из текста с Created At / Completed At > exit_code: null и Created At / Completed At + Command exited with code 1. -> commands[0].exitCode === 1 7ms
   × Правило G: buildAuditPacket берёт код выхода из текста с Created At / Completed At > exit_code: null и обрезка + Created At / Completed At + Command exited with code 4. -> commands[0].exitCode === 4 1ms
   × aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66) 5959ms
AssertionError: expected null to be 1 // Object.is equality
AssertionError: expected null to be 3 // Object.is equality
AssertionError: expected null to be 8 // Object.is equality
AssertionError: expected null to be 9 // Object.is equality
AssertionError: expected null to be 4 // Object.is equality
AssertionError: expected 1 to be null // Object.is equality
AssertionError: expected 5 to be null // Object.is equality
AssertionError: expected 2147483648 to be null // Object.is equality
AssertionError: expected -2147483649 to be null // Object.is equality
AssertionError: expected null to be +0 // Object.is equality
AssertionError: expected null to be 2 // Object.is equality
AssertionError: expected null to be 1 // Object.is equality
AssertionError: expected null to be 4 // Object.is equality
 Test Files  2 failed | 128 passed (130)
      Tests  25 failed | 2509 passed (2534)
--- tail ---
+ Received: 
null
 ❯ tests/exit_codes_rule_g.test.ts:99:41
     97|     );
     98|     expect(packet.commands).toHaveLength(1);
     99|     expect(packet.commands[0].exitCode).toBe(4);
       |                                         ^
    100|   });
    101| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[13/25]⎯
 FAIL  tests/repo_check_real.test.ts > aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)
Error: Test timed out in 5000ms.
If this is a long-running test, pass a timeout value as the last argument or configure it globally with "testTimeout".
 ❯ tests/repo_check_real.test.ts:195:3
    193|   }
    194| 
    195|   it('RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный вр…
       |   ^
    196|     const emptySteps = join(tmp, 'empty.json');
    197|     writeFileSync(emptySteps, '[]', 'utf8');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/25]⎯
 Test Files  2 failed | 128 passed (130)
      Tests  25 failed | 2509 passed (2534)
   Start at  01:11:20
   Duration  130.04s (transform 7.30s, setup 0ms, collect 35.84s, tests 402.58s, environment 124.31s, prepare 29.63s)
```

### RUN-4327 — step 7.1 red npm test (clean)
- Время: 2026-11-14T00:13:38.194Z · длительность 126.0s
- HEAD: `7cb2fc2` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4327.log` (sha256 77dba93c9bf549e3)

```text
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case header_both 9ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case header_created_only 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case header_completed_only 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case header_then_old 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case trunc_preview_header 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case missing_formfeed_line 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case missing_leading_space 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case missing_double_space 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case invalid_new_5_x 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case invalid_new_1__ 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case invalid_new_2147483648_ 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case invalid_new__2147483649_ 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case invalid_new_1_0_ 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_header_12aeb370_78 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_header_12aeb370_94 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_header_12aeb370_100 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_header_12aeb370_103 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_trunc_header_12aeb370_133 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_trunc_header_23783704_4 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_trunc_header_60ea7012_6 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_trunc_header_60ea7012_35 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > stripAnsi применяется до разбора правила G 1ms
   × Правило G: buildAuditPacket берёт код выхода из текста с Created At / Completed At > exit_code: null и Created At / Completed At + Command exited with code 1. -> commands[0].exitCode === 1 6ms
   × Правило G: buildAuditPacket берёт код выхода из текста с Created At / Completed At > exit_code: null и обрезка + Created At / Completed At + Command exited with code 4. -> commands[0].exitCode === 4 2ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  393ms
AssertionError: expected null to be 1 // Object.is equality
AssertionError: expected null to be 3 // Object.is equality
AssertionError: expected null to be 8 // Object.is equality
AssertionError: expected null to be 9 // Object.is equality
AssertionError: expected null to be 4 // Object.is equality
AssertionError: expected 1 to be null // Object.is equality
AssertionError: expected 5 to be null // Object.is equality
AssertionError: expected 2147483648 to be null // Object.is equality
AssertionError: expected -2147483649 to be null // Object.is equality
AssertionError: expected null to be +0 // Object.is equality
AssertionError: expected null to be 2 // Object.is equality
AssertionError: expected null to be 1 // Object.is equality
AssertionError: expected null to be 4 // Object.is equality
 Test Files  1 failed | 129 passed (130)
      Tests  24 failed | 2510 passed (2534)
--- tail ---
     86|     );
     87|     expect(packet.commands).toHaveLength(1);
     88|     expect(packet.commands[0].exitCode).toBe(1);
       |                                         ^
     89|   });
     90| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[12/24]⎯
 FAIL  tests/exit_codes_rule_g.test.ts > Правило G: buildAuditPacket берёт код выхода из текста с Created At / Completed At > exit_code: null и обрезка + Created At / Completed At + Command exited with code 4. -> commands[0].exitCode === 4
AssertionError: expected null to be 4 // Object.is equality
- Expected: 
4
+ Received: 
null
 ❯ tests/exit_codes_rule_g.test.ts:99:41
     97|     );
     98|     expect(packet.commands).toHaveLength(1);
     99|     expect(packet.commands[0].exitCode).toBe(4);
       |                                         ^
    100|   });
    101| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[13/24]⎯
 Test Files  1 failed | 129 passed (130)
      Tests  24 failed | 2510 passed (2534)
   Start at  01:13:39
   Duration  124.70s (transform 7.52s, setup 0ms, collect 44.39s, tests 346.45s, environment 140.34s, prepare 29.17s)
```

### RUN-4328 — step 7.1 pre-commit typecheck
- Время: 2026-11-14T00:17:20.806Z · длительность 4.8s
- HEAD: `7cb2fc2` · изменённых отслеживаемых файлов: 7 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4328.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-4329 — step 7.1 pre-commit build
- Время: 2026-11-14T00:17:25.798Z · длительность 6.7s
- HEAD: `7cb2fc2` · изменённых отслеживаемых файлов: 7 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4329.log` (sha256 bf97384268116c12)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 86 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:   0.28 kB
dist/assets/index-BD-6iuFF.css    5.71 kB │ gzip:   1.51 kB
dist/assets/index-I5U95hyv.js   414.77 kB │ gzip: 130.14 kB
✓ built in 1.50s
```

### RUN-4330 — step 7.1 pre-commit clippy
- Время: 2026-11-14T00:17:32.671Z · длительность 9.8s
- HEAD: `7cb2fc2` · изменённых отслеживаемых файлов: 7 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4330.log` (sha256 356417b50bfdd9bf)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 9.65s
```

### RUN-4331 — step 7.1 pre-commit rust fmt check
- Время: 2026-11-14T00:17:48.614Z · длительность 0.3s
- HEAD: `7cb2fc2` · изменённых отслеживаемых файлов: 7 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4331.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-4332 — step 7.1 pre-commit targeted ts
- Время: 2026-11-14T00:17:49.090Z · длительность 1.7s
- HEAD: `7cb2fc2` · изменённых отслеживаемых файлов: 7 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/exit_codes_rule_g.test.ts tests/sessions_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4332.log` (sha256 42b711d8da4ec7a8)

```text
 Test Files  2 passed (2)
      Tests  94 passed (94)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/exit_codes_rule_g.test.ts tests/sessions_contract.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sessions_contract.test.ts (9 tests) 6ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 12ms
 Test Files  2 passed (2)
      Tests  94 passed (94)
   Start at  01:17:49
   Duration  640ms (transform 215ms, setup 0ms, collect 300ms, tests 18ms, environment 0ms, prepare 280ms)
```

### RUN-4333 — step 7.1 pre-commit cargo test
- Время: 2026-11-14T00:17:50.891Z · длительность 42.2s
- HEAD: `7cb2fc2` · изменённых отслеживаемых файлов: 7 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4333.log` (sha256 884107891e874f6d)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.30s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.63s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.18s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
     Running tests\telemetry_extra_test.rs (src-tauri\target\debug\deps\telemetry_extra_test-baaebf1fa2b6cb75.exe)
running 5 tests
test e2_compaction_by_cache_ttl_reason_1_is_listed ... ok
test e3_cache_write_and_all_usage_fields_are_summed_in_totals_and_models ... ok
test e4_unknown_fields_of_every_wire_type_are_skipped_on_all_levels ... ok
test e1_retries_nonzero_is_read_from_field_14 ... ok
test e5_json_field_names_match_ts_types ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t3_step_indices_packed_and_unpacked ... ok
test t5_model_identity_label_all_four_cases ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-4334 — step 7.1 green typecheck
- Время: 2026-11-14T00:18:55.099Z · длительность 4.7s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4334.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-4335 — step 7.1 green build
- Время: 2026-11-14T00:18:59.932Z · длительность 9.8s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4335.log` (sha256 415244393ad6ebfd)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 86 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:   0.28 kB
dist/assets/index-BD-6iuFF.css    5.71 kB │ gzip:   1.51 kB
dist/assets/index-I5U95hyv.js   414.77 kB │ gzip: 130.14 kB
✓ built in 2.20s
```

### RUN-4336 — step 7.1 green rust fmt
- Время: 2026-11-14T00:19:09.950Z · длительность 0.5s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4336.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-4337 — step 7.1 green rust clippy
- Время: 2026-11-14T00:19:10.607Z · длительность 3.5s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4337.log` (sha256 83aca4c73f15f770)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 3.40s
```

### RUN-4338 — capture UNIT_RESULTS.md
- Время: 2026-11-14T00:19:19.216Z · длительность 149.8s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4338.log` (sha256 1775a10e6d4ecf5d)

```text
   × aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66) 5020ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  451ms
 Test Files  1 failed | 129 passed (130)
      Tests  1 failed | 2533 passed (2534)
--- tail ---
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  728ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  797ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  846ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  901ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  852ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  765ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  728ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  659ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  354ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/repo_check_real.test.ts > aoi_audit.mjs --repo (сквозной запуск CLI) > RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный временный репо, коды 64 и 66)
Error: Test timed out in 5000ms.
If this is a long-running test, pass a timeout value as the last argument or configure it globally with "testTimeout".
 ❯ tests/repo_check_real.test.ts:195:3
    193|   }
    194| 
    195|   it('RL3: --repo в CLI (реальная сессия 404239c0, чистый/ошибочный вр…
       |   ^
    196|     const emptySteps = join(tmp, 'empty.json');
    197|     writeFileSync(emptySteps, '[]', 'utf8');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 129 passed (130)
      Tests  1 failed | 2533 passed (2534)
   Start at  01:19:20
   Duration  148.34s (transform 8.47s, setup 0ms, collect 50.66s, tests 438.33s, environment 177.79s, prepare 39.26s)
```

### RUN-4339 — capture RUST_RESULTS.md
- Время: 2026-11-14T00:21:49.107Z · длительность 3.0s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4339.log` (sha256 215231fd3b3e5c7b)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.59s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
     Running tests\telemetry_extra_test.rs (src-tauri\target\debug\deps\telemetry_extra_test-baaebf1fa2b6cb75.exe)
running 5 tests
test e1_retries_nonzero_is_read_from_field_14 ... ok
test e3_cache_write_and_all_usage_fields_are_summed_in_totals_and_models ... ok
test e2_compaction_by_cache_ttl_reason_1_is_listed ... ok
test e4_unknown_fields_of_every_wire_type_are_skipped_on_all_levels ... ok
test e5_json_field_names_match_ts_types ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t3_step_indices_packed_and_unpacked ... ok
test t5_model_identity_label_all_four_cases ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-4340 — capture UNIT_RESULTS.md
- Время: 2026-11-14T00:21:59.599Z · длительность 137.4s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4340.log` (sha256 8ab8e9f57cf17c35)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  388ms
 Test Files  130 passed (130)
      Tests  2534 passed (2534)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  9958ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1434ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  10353ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  8281ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  7411ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3997ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3884ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1397ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1135ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  4410ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4432ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  5210ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  752ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  865ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  884ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  950ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  908ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  813ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  654ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  948ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  405ms
 Test Files  130 passed (130)
      Tests  2534 passed (2534)
   Start at  01:22:00
   Duration  136.16s (transform 7.86s, setup 0ms, collect 51.64s, tests 379.96s, environment 182.07s, prepare 33.60s)
```

### RUN-4341 — capture RUST_RESULTS.md
- Время: 2026-11-14T00:24:17.054Z · длительность 3.3s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4341.log` (sha256 cd8d05bfbea84461)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.68s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
     Running tests\telemetry_extra_test.rs (src-tauri\target\debug\deps\telemetry_extra_test-baaebf1fa2b6cb75.exe)
running 5 tests
test e1_retries_nonzero_is_read_from_field_14 ... ok
test e3_cache_write_and_all_usage_fields_are_summed_in_totals_and_models ... ok
test e2_compaction_by_cache_ttl_reason_1_is_listed ... ok
test e4_unknown_fields_of_every_wire_type_are_skipped_on_all_levels ... ok
test e5_json_field_names_match_ts_types ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t3_step_indices_packed_and_unpacked ... ok
test t5_model_identity_label_all_four_cases ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-001 — audit: skip Created At (начат)
### RUN-4342 — MUT-001 baseline
- Время: 2026-11-14T00:24:31.376Z · длительность 1.9s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/exit_codes_rule_g.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4342.log` (sha256 95e2de541cecc427)

```text
 Test Files  1 passed (1)
      Tests  85 passed (85)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/exit_codes_rule_g.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 13ms
 Test Files  1 passed (1)
      Tests  85 passed (85)
   Start at  01:24:32
   Duration  751ms (transform 201ms, setup 0ms, collect 257ms, tests 13ms, environment 0ms, prepare 132ms)
```

### RUN-4343 — MUT-001 mutant
- Время: 2026-11-14T00:24:33.318Z · длительность 2.2s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/exit_codes_rule_g.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4343.log` (sha256 6706ed0c9ef3511d)

```text
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case header_both 6ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case header_created_only 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case header_then_old 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case trunc_preview_header 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_header_12aeb370_78 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_header_12aeb370_94 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_header_12aeb370_100 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_header_12aeb370_103 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_trunc_header_12aeb370_133 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_trunc_header_23783704_4 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_trunc_header_60ea7012_6 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_trunc_header_60ea7012_35 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > stripAnsi применяется до разбора правила G 1ms
   × Правило G: buildAuditPacket берёт код выхода из текста с Created At / Completed At > exit_code: null и Created At / Completed At + Command exited with code 1. -> commands[0].exitCode === 1 4ms
   × Правило G: buildAuditPacket берёт код выхода из текста с Created At / Completed At > exit_code: null и обрезка + Created At / Completed At + Command exited with code 4. -> commands[0].exitCode === 4 1ms
AssertionError: expected null to be 1 // Object.is equality
AssertionError: expected null to be 3 // Object.is equality
AssertionError: expected null to be 9 // Object.is equality
AssertionError: expected null to be 4 // Object.is equality
AssertionError: expected null to be +0 // Object.is equality
AssertionError: expected null to be 2 // Object.is equality
AssertionError: expected null to be 1 // Object.is equality
AssertionError: expected null to be 4 // Object.is equality
 Test Files  1 failed (1)
      Tests  15 failed | 70 passed (85)
--- tail ---
     86|     );
     87|     expect(packet.commands).toHaveLength(1);
     88|     expect(packet.commands[0].exitCode).toBe(1);
       |                                         ^
     89|   });
     90| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/15]⎯
 FAIL  tests/exit_codes_rule_g.test.ts > Правило G: buildAuditPacket берёт код выхода из текста с Created At / Completed At > exit_code: null и обрезка + Created At / Completed At + Command exited with code 4. -> commands[0].exitCode === 4
AssertionError: expected null to be 4 // Object.is equality
- Expected: 
4
+ Received: 
null
 ❯ tests/exit_codes_rule_g.test.ts:99:41
     97|     );
     98|     expect(packet.commands).toHaveLength(1);
     99|     expect(packet.commands[0].exitCode).toBe(4);
       |                                         ^
    100|   });
    101| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/15]⎯
 Test Files  1 failed (1)
      Tests  15 failed | 70 passed (85)
   Start at  01:24:34
   Duration  849ms (transform 208ms, setup 0ms, collect 261ms, tests 25ms, environment 0ms, prepare 178ms)
```

### RUN-4344 — MUT-001 restored
- Время: 2026-11-14T00:24:35.571Z · длительность 2.0s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/exit_codes_rule_g.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4344.log` (sha256 71e7ef279426ff1c)

```text
 Test Files  1 passed (1)
      Tests  85 passed (85)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/exit_codes_rule_g.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 21ms
 Test Files  1 passed (1)
      Tests  85 passed (85)
   Start at  01:24:36
   Duration  804ms (transform 231ms, setup 0ms, collect 303ms, tests 21ms, environment 0ms, prepare 106ms)
```

### MUT-001 — итог: audit: skip Created At
- HEAD: `62d9dad`
- blob: `2b975e7466832689f8a614cd7cd0da99a37a3515`
- Файл: `src/analysis/audit.ts` (sha256: b4967ed6ae7b98fc9af5b37054509dea93b3d1a41b9babb577933ee5b6c17002 · sha256 до/после: b4967ed6ae7b / b4967ed6ae7b)
- Мутация: `if (line.startsWith(CREATED_AT_PREFIX) || line.startsWith(COMPLETED_AT_PREFIX)) {` → `if (line.startsWith(COMPLETED_AT_PREFIX)) {`
- Команда: `npm test -- --run tests/exit_codes_rule_g.test.ts`
- Прогоны: baseline RUN-4342 (exit 0) · mutant RUN-4343 (exit 1) · restored RUN-4344 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 15 из 85 failed)**

### MUT-002 — audit: break Completed At (начат)
### RUN-4345 — MUT-002 baseline
- Время: 2026-11-14T00:24:37.927Z · длительность 1.9s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/exit_codes_rule_g.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4345.log` (sha256 c5f679bd0d708ada)

```text
 Test Files  1 passed (1)
      Tests  85 passed (85)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/exit_codes_rule_g.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 13ms
 Test Files  1 passed (1)
      Tests  85 passed (85)
   Start at  01:24:38
   Duration  674ms (transform 195ms, setup 0ms, collect 254ms, tests 13ms, environment 0ms, prepare 125ms)
```

### RUN-4346 — MUT-002 mutant
- Время: 2026-11-14T00:24:39.901Z · длительность 2.1s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/exit_codes_rule_g.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4346.log` (sha256 58731d5e38fb766e)

```text
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case header_both 7ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case header_completed_only 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case header_then_old 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case trunc_preview_header 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_header_12aeb370_78 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_header_12aeb370_94 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_header_12aeb370_100 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_header_12aeb370_103 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_trunc_header_12aeb370_133 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_trunc_header_23783704_4 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_trunc_header_60ea7012_6 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_trunc_header_60ea7012_35 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > stripAnsi применяется до разбора правила G 1ms
   × Правило G: buildAuditPacket берёт код выхода из текста с Created At / Completed At > exit_code: null и Created At / Completed At + Command exited with code 1. -> commands[0].exitCode === 1 5ms
   × Правило G: buildAuditPacket берёт код выхода из текста с Created At / Completed At > exit_code: null и обрезка + Created At / Completed At + Command exited with code 4. -> commands[0].exitCode === 4 1ms
AssertionError: expected null to be 1 // Object.is equality
AssertionError: expected null to be 8 // Object.is equality
AssertionError: expected null to be 9 // Object.is equality
AssertionError: expected null to be 4 // Object.is equality
AssertionError: expected null to be +0 // Object.is equality
AssertionError: expected null to be 2 // Object.is equality
AssertionError: expected null to be 1 // Object.is equality
AssertionError: expected null to be 4 // Object.is equality
 Test Files  1 failed (1)
      Tests  15 failed | 70 passed (85)
--- tail ---
     86|     );
     87|     expect(packet.commands).toHaveLength(1);
     88|     expect(packet.commands[0].exitCode).toBe(1);
       |                                         ^
     89|   });
     90| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/15]⎯
 FAIL  tests/exit_codes_rule_g.test.ts > Правило G: buildAuditPacket берёт код выхода из текста с Created At / Completed At > exit_code: null и обрезка + Created At / Completed At + Command exited with code 4. -> commands[0].exitCode === 4
AssertionError: expected null to be 4 // Object.is equality
- Expected: 
4
+ Received: 
null
 ❯ tests/exit_codes_rule_g.test.ts:99:41
     97|     );
     98|     expect(packet.commands).toHaveLength(1);
     99|     expect(packet.commands[0].exitCode).toBe(4);
       |                                         ^
    100|   });
    101| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/15]⎯
 Test Files  1 failed (1)
      Tests  15 failed | 70 passed (85)
   Start at  01:24:41
   Duration  704ms (transform 190ms, setup 0ms, collect 247ms, tests 25ms, environment 0ms, prepare 129ms)
```

### RUN-4347 — MUT-002 restored
- Время: 2026-11-14T00:24:42.164Z · длительность 2.4s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/exit_codes_rule_g.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4347.log` (sha256 a52d40da2eaf56e1)

```text
 Test Files  1 passed (1)
      Tests  85 passed (85)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/exit_codes_rule_g.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 16ms
 Test Files  1 passed (1)
      Tests  85 passed (85)
   Start at  01:24:43
   Duration  933ms (transform 274ms, setup 0ms, collect 353ms, tests 16ms, environment 0ms, prepare 160ms)
```

### MUT-002 — итог: audit: break Completed At
- HEAD: `62d9dad`
- blob: `2b975e7466832689f8a614cd7cd0da99a37a3515`
- Файл: `src/analysis/audit.ts` (sha256: b4967ed6ae7b98fc9af5b37054509dea93b3d1a41b9babb577933ee5b6c17002 · sha256 до/после: b4967ed6ae7b / b4967ed6ae7b)
- Мутация: `const COMPLETED_AT_PREFIX = 'Completed At: ';` → `const COMPLETED_AT_PREFIX = 'CompletedAt: ';`
- Команда: `npm test -- --run tests/exit_codes_rule_g.test.ts`
- Прогоны: baseline RUN-4345 (exit 0) · mutant RUN-4346 (exit 1) · restored RUN-4347 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 15 из 85 failed)**

### MUT-003 — audit: trim instead of space/tab (начат)
### RUN-4348 — MUT-003 baseline
- Время: 2026-11-14T00:24:44.848Z · длительность 2.4s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/exit_codes_rule_g.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4348.log` (sha256 38d74452394d5cd8)

```text
 Test Files  1 passed (1)
      Tests  85 passed (85)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/exit_codes_rule_g.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 14ms
 Test Files  1 passed (1)
      Tests  85 passed (85)
   Start at  01:24:46
   Duration  1.05s (transform 224ms, setup 0ms, collect 290ms, tests 14ms, environment 0ms, prepare 128ms)
```

### RUN-4349 — MUT-003 mutant
- Время: 2026-11-14T00:24:47.395Z · длительность 2.5s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/exit_codes_rule_g.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4349.log` (sha256 a74057bd637a9f8c)

```text
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case missing_formfeed_line 9ms
AssertionError: expected 1 to be null // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 84 passed (85)
--- tail ---
   ✓ Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_old_7363ff4a_22 0ms
   ✓ Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_other_7363ff4a_51 0ms
   ✓ Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_other_7363ff4a_55 0ms
   ✓ Правило G: parseExitCodeFromText на всей таблице exit_cases.json > stripAnsi применяется до разбора правила G 1ms
   ✓ Правило G: buildAuditPacket берёт код выхода из текста с Created At / Completed At > exit_code: null и Created At / Completed At + Command exited with code 1. -> commands[0].exitCode === 1 5ms
   ✓ Правило G: buildAuditPacket берёт код выхода из текста с Created At / Completed At > exit_code: null и обрезка + Created At / Completed At + Command exited with code 4. -> commands[0].exitCode === 4 1ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/exit_codes_rule_g.test.ts > Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case missing_formfeed_line
AssertionError: expected 1 to be null // Object.is equality
- Expected: 
null
+ Received: 
1
 ❯ tests/exit_codes_rule_g.test.ts:66:49
     64|     (_name, entry) => {
     65|       const expected = typeof entry.expect === 'number' ? entry.expect…
     66|       expect(parseExitCodeFromText(entry.text)).toBe(expected);
       |                                                 ^
     67|     },
     68|   );
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 84 passed (85)
   Start at  01:24:48
   Duration  954ms (transform 270ms, setup 0ms, collect 350ms, tests 25ms, environment 0ms, prepare 131ms)
```

### RUN-4350 — MUT-003 restored
- Время: 2026-11-14T00:24:49.974Z · длительность 2.0s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/exit_codes_rule_g.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4350.log` (sha256 602c88abac66b98f)

```text
 Test Files  1 passed (1)
      Tests  85 passed (85)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/exit_codes_rule_g.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 19ms
 Test Files  1 passed (1)
      Tests  85 passed (85)
   Start at  01:24:51
   Duration  734ms (transform 191ms, setup 0ms, collect 245ms, tests 19ms, environment 0ms, prepare 123ms)
```

### MUT-003 — итог: audit: trim instead of space/tab
- HEAD: `62d9dad`
- blob: `2b975e7466832689f8a614cd7cd0da99a37a3515`
- Файл: `src/analysis/audit.ts` (sha256: b4967ed6ae7b98fc9af5b37054509dea93b3d1a41b9babb577933ee5b6c17002 · sha256 до/после: b4967ed6ae7b / b4967ed6ae7b)
- Мутация: `if (/^[ \t]*$/.test(line)) {` → `if (line.trim() === '') {`
- Команда: `npm test -- --run tests/exit_codes_rule_g.test.ts`
- Прогоны: baseline RUN-4348 (exit 0) · mutant RUN-4349 (exit 1) · restored RUN-4350 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 85 failed)**

### MUT-004 — audit: drop i32 bounds (начат)
### RUN-4351 — MUT-004 baseline
- Время: 2026-11-14T00:24:52.429Z · длительность 2.3s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/exit_codes_rule_g.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4351.log` (sha256 ce40e1053cc54dfc)

```text
 Test Files  1 passed (1)
      Tests  85 passed (85)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/exit_codes_rule_g.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 16ms
 Test Files  1 passed (1)
      Tests  85 passed (85)
   Start at  01:24:53
   Duration  879ms (transform 271ms, setup 0ms, collect 345ms, tests 16ms, environment 0ms, prepare 170ms)
```

### RUN-4352 — MUT-004 mutant
- Время: 2026-11-14T00:24:54.794Z · длительность 2.0s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/exit_codes_rule_g.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4352.log` (sha256 716ba2341ea994e2)

```text
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case invalid_new_2147483648_ 6ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case invalid_new__2147483649_ 1ms
AssertionError: expected 2147483648 to be null // Object.is equality
AssertionError: expected -2147483649 to be null // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 83 passed (85)
--- tail ---
     64|     (_name, entry) => {
     65|       const expected = typeof entry.expect === 'number' ? entry.expect…
     66|       expect(parseExitCodeFromText(entry.text)).toBe(expected);
       |                                                 ^
     67|     },
     68|   );
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  tests/exit_codes_rule_g.test.ts > Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case invalid_new__2147483649_
AssertionError: expected -2147483649 to be null // Object.is equality
- Expected: 
null
+ Received: 
-2147483649
 ❯ tests/exit_codes_rule_g.test.ts:66:49
     64|     (_name, entry) => {
     65|       const expected = typeof entry.expect === 'number' ? entry.expect…
     66|       expect(parseExitCodeFromText(entry.text)).toBe(expected);
       |                                                 ^
     67|     },
     68|   );
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 83 passed (85)
   Start at  01:24:55
   Duration  670ms (transform 199ms, setup 0ms, collect 258ms, tests 18ms, environment 0ms, prepare 112ms)
```

### RUN-4353 — MUT-004 restored
- Время: 2026-11-14T00:24:56.858Z · длительность 2.1s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/exit_codes_rule_g.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4353.log` (sha256 8f81a60b42c4072c)

```text
 Test Files  1 passed (1)
      Tests  85 passed (85)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/exit_codes_rule_g.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 12ms
 Test Files  1 passed (1)
      Tests  85 passed (85)
   Start at  01:24:57
   Duration  938ms (transform 188ms, setup 0ms, collect 239ms, tests 12ms, environment 0ms, prepare 140ms)
```

### MUT-004 — итог: audit: drop i32 bounds
- HEAD: `62d9dad`
- blob: `2b975e7466832689f8a614cd7cd0da99a37a3515`
- Файл: `src/analysis/audit.ts` (sha256: b4967ed6ae7b98fc9af5b37054509dea93b3d1a41b9babb577933ee5b6c17002 · sha256 до/после: b4967ed6ae7b / b4967ed6ae7b)
- Мутация: `if (!Number.isSafeInteger(code) || code < I32_MIN || code > I32_MAX) {` → `if (!Number.isSafeInteger(code)) {`
- Команда: `npm test -- --run tests/exit_codes_rule_g.test.ts`
- Прогоны: baseline RUN-4351 (exit 0) · mutant RUN-4352 (exit 1) · restored RUN-4353 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 85 failed)**

### MUT-005 — step_decoder: skip Completed At (начат)
### RUN-4354 — MUT-005 baseline
- Время: 2026-11-14T00:25:07.004Z · длительность 0.6s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_steps_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4354.log` (sha256 a26cb475edf98644)

```text
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
--- tail ---
test decode_steps_failed_read_does_not_break_neighbouring_steps ... ok
test decode_steps_exit_code_only_for_run_command ... ok
test decode_steps_propagates_linking_errors_and_missing_payloads ... ok
test decode_steps_reads_thoughts_final_response_and_calls ... ok
test decode_steps_file_range_only_for_view_file ... ok
test decode_steps_real_read_of_missing_file_gives_error_text ... ok
test decode_steps_rejects_duplicate_and_empty_model_fields ... ok
test decode_steps_rejects_duplicate_result_fields ... ok
test decode_steps_result_carries_call_identity_and_status ... ok
test decode_steps_returns_one_entry_per_step_in_order ... ok
test decode_steps_rule_g_new_formats_and_non_run_command ... ok
test decode_steps_summary_fallback_keeps_strict_structure_errors ... ok
test decode_steps_tool_result_text_sources ... ok
test decode_steps_tool_without_output_text_uses_summary ... ok
test decode_steps_wraps_wire_errors_in_model_and_result_fields ... ok
test parse_run_command_exit_cases ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test parse_view_file_range_cases ... ok
test parse_run_command_exit_matches_exit_cases_table ... ok
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
```

### RUN-4355 — MUT-005 mutant
- Время: 2026-11-14T00:25:07.757Z · длительность 11.2s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_steps_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4355.log` (sha256 f958303dc050c4f0)

```text
test decode_steps_rule_g_new_formats_and_non_run_command ... FAILED
test parse_run_command_exit_matches_exit_cases_table ... FAILED
thread 'decode_steps_rule_g_new_formats_and_non_run_command' (19332) panicked at tests\step_decoder_steps_test.rs:1207:5:
thread 'parse_run_command_exit_matches_exit_cases_table' (22140) panicked at tests\step_decoder_steps_test.rs:1163:13:
test result: FAILED. 24 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test step_decoder_steps_test`
--- tail ---
test parse_run_command_exit_cases ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_tool_without_output_text_uses_summary ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test parse_run_command_exit_matches_exit_cases_table ... FAILED
test parse_view_file_range_cases ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
failures:
---- decode_steps_rule_g_new_formats_and_non_run_command stdout ----
thread 'decode_steps_rule_g_new_formats_and_non_run_command' (19332) panicked at tests\step_decoder_steps_test.rs:1207:5:
assertion `left == right` failed
  left: None
 right: Some(1)
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- parse_run_command_exit_matches_exit_cases_table stdout ----
thread 'parse_run_command_exit_matches_exit_cases_table' (22140) panicked at tests\step_decoder_steps_test.rs:1163:13:
assertion `left == right` failed: case header_both
  left: Ok(MissingExitCode)
 right: Ok(ExitCode(1))
failures:
    decode_steps_rule_g_new_formats_and_non_run_command
    parse_run_command_exit_matches_exit_cases_table
test result: FAILED. 24 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test step_decoder_steps_test`
```

### RUN-4356 — MUT-005 restored
- Время: 2026-11-14T00:25:19.057Z · длительность 10.4s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_steps_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4356.log` (sha256 040b401392d54f2b)

```text
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
test decode_steps_propagates_linking_errors_and_missing_payloads ... ok
test decode_steps_failed_read_does_not_break_neighbouring_steps ... ok
test decode_steps_reads_thoughts_final_response_and_calls ... ok
test decode_steps_exit_code_only_for_run_command ... ok
test decode_steps_file_range_only_for_view_file ... ok
test decode_steps_rejects_duplicate_and_empty_model_fields ... ok
test decode_steps_real_read_of_missing_file_gives_error_text ... ok
test decode_steps_result_carries_call_identity_and_status ... ok
test decode_steps_returns_one_entry_per_step_in_order ... ok
test decode_steps_rejects_duplicate_result_fields ... ok
test decode_steps_rule_g_new_formats_and_non_run_command ... ok
test decode_steps_summary_fallback_keeps_strict_structure_errors ... ok
test decode_steps_tool_result_text_sources ... ok
test parse_run_command_exit_cases ... ok
test decode_steps_wraps_wire_errors_in_model_and_result_fields ... ok
test decode_steps_tool_without_output_text_uses_summary ... ok
test parse_view_file_range_cases ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test parse_run_command_exit_matches_exit_cases_table ... ok
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-005 — итог: step_decoder: skip Completed At
- HEAD: `62d9dad`
- blob: `14a02ae5ee4a89953af6fca542e03dab8934835d`
- Файл: `src-tauri/src/engine/step_decoder.rs` (sha256: bd37e9c1fb5d2f4c87d5389ad4fbd85ddc70ed1551317ed35283aa0e2fc09de0 · sha256 до/после: bd37e9c1fb5d / bd37e9c1fb5d)
- Мутация: `if line.starts_with(CREATED_AT_PREFIX) || line.starts_with(COMPLETED_AT_PREFIX) {` → `if line.starts_with(CREATED_AT_PREFIX) {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_steps_test`
- Прогоны: baseline RUN-4354 (exit 0) · mutant RUN-4355 (exit 101) · restored RUN-4356 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 26 failed)**

### MUT-006 — step_decoder: trunc marker at EOF (начат)
### RUN-4357 — MUT-006 baseline
- Время: 2026-11-14T00:25:29.696Z · длительность 0.9s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_steps_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4357.log` (sha256 c62e7f5d71464b95)

```text
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
--- tail ---
test decode_steps_propagates_linking_errors_and_missing_payloads ... ok
test decode_steps_final_response_copy_must_match ... ok
test decode_steps_file_range_only_for_view_file ... ok
test decode_steps_reads_thoughts_final_response_and_calls ... ok
test decode_steps_rejects_duplicate_and_empty_model_fields ... ok
test decode_steps_exit_code_only_for_run_command ... ok
test decode_steps_real_read_of_missing_file_gives_error_text ... ok
test decode_steps_rejects_duplicate_result_fields ... ok
test decode_steps_returns_one_entry_per_step_in_order ... ok
test decode_steps_result_carries_call_identity_and_status ... ok
test decode_steps_rule_g_new_formats_and_non_run_command ... ok
test decode_steps_tool_result_text_sources ... ok
test decode_steps_summary_fallback_keeps_strict_structure_errors ... ok
test parse_run_command_exit_cases ... ok
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test decode_steps_tool_without_output_text_uses_summary ... ok
test decode_steps_wraps_wire_errors_in_model_and_result_fields ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test parse_view_file_range_cases ... ok
test parse_run_command_exit_matches_exit_cases_table ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
```

### RUN-4358 — MUT-006 mutant
- Время: 2026-11-14T00:25:30.724Z · длительность 11.1s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_steps_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4358.log` (sha256 da83241a5f9aab42)

```text
test parse_run_command_exit_matches_exit_cases_table ... FAILED
thread 'parse_run_command_exit_matches_exit_cases_table' (1608) panicked at tests\step_decoder_steps_test.rs:1165:13:
test result: FAILED. 25 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test step_decoder_steps_test`
--- tail ---
test decode_steps_summary_fallback_keeps_strict_structure_errors ... ok
test decode_steps_tool_result_text_sources ... ok
test decode_steps_rule_g_new_formats_and_non_run_command ... ok
test parse_run_command_exit_cases ... ok
test parse_run_command_exit_matches_exit_cases_table ... FAILED
test decode_steps_wraps_wire_errors_in_model_and_result_fields ... ok
test parse_view_file_range_cases ... ok
test decode_steps_tool_without_output_text_uses_summary ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
failures:
---- parse_run_command_exit_matches_exit_cases_table stdout ----
thread 'parse_run_command_exit_matches_exit_cases_table' (1608) panicked at tests\step_decoder_steps_test.rs:1165:13:
assertion `left == right` failed: case missing_trunc_marker_at_eof
  left: Ok(ExitCode(1))
 right: Ok(MissingExitCode)
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    parse_run_command_exit_matches_exit_cases_table
test result: FAILED. 25 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test step_decoder_steps_test`
```

### RUN-4359 — MUT-006 restored
- Время: 2026-11-14T00:25:41.857Z · длительность 10.7s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_steps_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4359.log` (sha256 6d428b8a61be5510)

```text
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
test decode_steps_propagates_linking_errors_and_missing_payloads ... ok
test decode_steps_exit_code_only_for_run_command ... ok
test decode_steps_file_range_only_for_view_file ... ok
test decode_steps_final_response_copy_must_match ... ok
test decode_steps_reads_thoughts_final_response_and_calls ... ok
test decode_steps_real_read_of_missing_file_gives_error_text ... ok
test decode_steps_rejects_duplicate_and_empty_model_fields ... ok
test decode_steps_result_carries_call_identity_and_status ... ok
test decode_steps_rejects_duplicate_result_fields ... ok
test decode_steps_returns_one_entry_per_step_in_order ... ok
test decode_steps_summary_fallback_keeps_strict_structure_errors ... ok
test decode_steps_rule_g_new_formats_and_non_run_command ... ok
test decode_steps_tool_without_output_text_uses_summary ... ok
test decode_steps_wraps_wire_errors_in_model_and_result_fields ... ok
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test decode_steps_tool_result_text_sources ... ok
test parse_run_command_exit_cases ... ok
test parse_run_command_exit_matches_exit_cases_table ... ok
test parse_view_file_range_cases ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### MUT-006 — итог: step_decoder: trunc marker at EOF
- HEAD: `62d9dad`
- blob: `14a02ae5ee4a89953af6fca542e03dab8934835d`
- Файл: `src-tauri/src/engine/step_decoder.rs` (sha256: bd37e9c1fb5d2f4c87d5389ad4fbd85ddc70ed1551317ed35283aa0e2fc09de0 · sha256 до/после: bd37e9c1fb5d / bd37e9c1fb5d)
- Мутация: `if tail.is_empty() {` → `if false && tail.is_empty() {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_steps_test`
- Прогоны: baseline RUN-4357 (exit 0) · mutant RUN-4358 (exit 101) · restored RUN-4359 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 26 failed)**

### MUT-007 — step_decoder: skip digit check (начат)
### RUN-4360 — MUT-007 baseline
- Время: 2026-11-14T00:25:52.928Z · длительность 0.8s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_steps_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4360.log` (sha256 7cbb6c0cbc7a0e4c)

```text
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
test decode_steps_error_display_exact ... ok
test decode_steps_final_response_copy_must_match ... ok
test decode_steps_file_range_only_for_view_file ... ok
test decode_steps_reads_thoughts_final_response_and_calls ... ok
test decode_steps_exit_code_only_for_run_command ... ok
test decode_steps_rejects_duplicate_and_empty_model_fields ... ok
test decode_steps_result_carries_call_identity_and_status ... ok
test decode_steps_returns_one_entry_per_step_in_order ... ok
test decode_steps_rejects_duplicate_result_fields ... ok
test decode_steps_real_read_of_missing_file_gives_error_text ... ok
test decode_steps_rule_g_new_formats_and_non_run_command ... ok
test decode_steps_summary_fallback_keeps_strict_structure_errors ... ok
test decode_steps_tool_result_text_sources ... ok
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test decode_steps_tool_without_output_text_uses_summary ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_wraps_wire_errors_in_model_and_result_fields ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test parse_view_file_range_cases ... ok
test parse_run_command_exit_cases ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test parse_run_command_exit_matches_exit_cases_table ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-4361 — MUT-007 mutant
- Время: 2026-11-14T00:25:53.882Z · длительность 13.7s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_steps_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4361.log` (sha256 e047ff138048ef15)

```text
test parse_run_command_exit_cases ... FAILED
test parse_run_command_exit_matches_exit_cases_table ... FAILED
thread 'parse_run_command_exit_cases' (1476) panicked at tests\step_decoder_steps_test.rs:1025:9:
thread 'parse_run_command_exit_matches_exit_cases_table' (13664) panicked at tests\step_decoder_steps_test.rs:1171:13:
test result: FAILED. 24 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test step_decoder_steps_test`
--- tail ---
test parse_run_command_exit_cases ... FAILED
test parse_view_file_range_rejects_broken_headers ... ok
test parse_run_command_exit_matches_exit_cases_table ... FAILED
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
failures:
---- parse_run_command_exit_cases stdout ----
thread 'parse_run_command_exit_cases' (1476) panicked at tests\step_decoder_steps_test.rs:1025:9:
assertion `left == right` failed: "\nThe command exited with code +5.\n"
  left: Ok(ExitCode(5))
 right: Err(InvalidExitCode { step_idx: 9, call_id: "cid", raw_line: "The command exited with code +5." })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- parse_run_command_exit_matches_exit_cases_table stdout ----
thread 'parse_run_command_exit_matches_exit_cases_table' (13664) panicked at tests\step_decoder_steps_test.rs:1171:13:
assertion `left == right` failed: case invalid_new__5_
  left: Ok(ExitCode(5))
 right: Err(InvalidExitCode { step_idx: 9, call_id: "cid", raw_line: "Command exited with code +5." })
failures:
    parse_run_command_exit_cases
    parse_run_command_exit_matches_exit_cases_table
test result: FAILED. 24 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test step_decoder_steps_test`
```

### RUN-4362 — MUT-007 restored
- Время: 2026-11-14T00:26:07.692Z · длительность 13.4s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_steps_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4362.log` (sha256 81431807ffff22a9)

```text
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
--- tail ---
test decode_steps_reads_thoughts_final_response_and_calls ... ok
test decode_steps_propagates_linking_errors_and_missing_payloads ... ok
test decode_steps_failed_read_does_not_break_neighbouring_steps ... ok
test decode_steps_exit_code_only_for_run_command ... ok
test decode_steps_file_range_only_for_view_file ... ok
test decode_steps_rejects_duplicate_and_empty_model_fields ... ok
test decode_steps_real_read_of_missing_file_gives_error_text ... ok
test decode_steps_result_carries_call_identity_and_status ... ok
test decode_steps_returns_one_entry_per_step_in_order ... ok
test decode_steps_rejects_duplicate_result_fields ... ok
test decode_steps_rule_g_new_formats_and_non_run_command ... ok
test decode_steps_summary_fallback_keeps_strict_structure_errors ... ok
test decode_steps_tool_result_text_sources ... ok
test decode_steps_wraps_wire_errors_in_model_and_result_fields ... ok
test decode_steps_tool_without_output_text_uses_summary ... ok
test parse_run_command_exit_cases ... ok
test parse_run_command_exit_matches_exit_cases_table ... ok
test parse_view_file_range_cases ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
```

### MUT-007 — итог: step_decoder: skip digit check
- HEAD: `62d9dad`
- blob: `14a02ae5ee4a89953af6fca542e03dab8934835d`
- Файл: `src-tauri/src/engine/step_decoder.rs` (sha256: bd37e9c1fb5d2f4c87d5389ad4fbd85ddc70ed1551317ed35283aa0e2fc09de0 · sha256 до/после: bd37e9c1fb5d / bd37e9c1fb5d)
- Мутация: `if unsigned.is_empty() || !unsigned.bytes().all(|b| b.is_ascii_digit()) {` → `if unsigned.is_empty() {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_steps_test`
- Прогоны: baseline RUN-4360 (exit 0) · mutant RUN-4361 (exit 101) · restored RUN-4362 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 26 failed)**

### MUT-008 — step_decoder: drop old prefix (начат)
### RUN-4363 — MUT-008 baseline
- Время: 2026-11-14T00:26:21.386Z · длительность 0.6s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_steps_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4363.log` (sha256 cb44f5e892c13ccd)

```text
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
test decode_steps_failed_read_does_not_break_neighbouring_steps ... ok
test decode_steps_propagates_linking_errors_and_missing_payloads ... ok
test decode_steps_reads_thoughts_final_response_and_calls ... ok
test decode_steps_exit_code_only_for_run_command ... ok
test decode_steps_file_range_only_for_view_file ... ok
test decode_steps_rejects_duplicate_and_empty_model_fields ... ok
test decode_steps_real_read_of_missing_file_gives_error_text ... ok
test decode_steps_returns_one_entry_per_step_in_order ... ok
test decode_steps_result_carries_call_identity_and_status ... ok
test decode_steps_rejects_duplicate_result_fields ... ok
test decode_steps_rule_g_new_formats_and_non_run_command ... ok
test decode_steps_summary_fallback_keeps_strict_structure_errors ... ok
test decode_steps_tool_result_text_sources ... ok
test decode_steps_wraps_wire_errors_in_model_and_result_fields ... ok
test decode_steps_tool_without_output_text_uses_summary ... ok
test parse_run_command_exit_cases ... ok
test parse_view_file_range_cases ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test parse_run_command_exit_matches_exit_cases_table ... ok
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### RUN-4364 — MUT-008 mutant
- Время: 2026-11-14T00:26:22.041Z · длительность 11.3s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_steps_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4364.log` (sha256 4e1cc2a25dbe0f45)

```text
test decode_steps_exit_code_only_for_run_command ... FAILED
test parse_run_command_exit_cases ... FAILED
test parse_run_command_exit_matches_exit_cases_table ... FAILED
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... FAILED
test decode_steps_matches_golden_for_every_real_fixture ... FAILED
test decode_steps_real_counters_across_all_fixtures ... FAILED
thread 'decode_steps_exit_code_only_for_run_command' (14644) panicked at tests\step_decoder_steps_test.rs:1097:5:
thread 'parse_run_command_exit_cases' (20752) panicked at tests\step_decoder_steps_test.rs:973:5:
thread 'parse_run_command_exit_matches_exit_cases_table' (18884) panicked at tests\step_decoder_steps_test.rs:1163:13:
thread 'decode_steps_root_tool_results_have_exact_exit_codes_and_ranges' (23300) panicked at tests\step_decoder_steps_test.rs:290:5:
thread 'decode_steps_matches_golden_for_every_real_fixture' (15828) panicked at tests\step_decoder_steps_test.rs:171:13:
thread 'decode_steps_real_counters_across_all_fixtures' (12272) panicked at tests\step_decoder_steps_test.rs:218:5:
test result: FAILED. 20 passed; 6 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test step_decoder_steps_test`
--- tail ---
 right: Ok(ExitCode(0))
---- decode_steps_root_tool_results_have_exact_exit_codes_and_ranges stdout ----
thread 'decode_steps_root_tool_results_have_exact_exit_codes_and_ranges' (23300) panicked at tests\step_decoder_steps_test.rs:290:5:
assertion `left == right` failed
  left: None
 right: Some(0)
---- decode_steps_matches_golden_for_every_real_fixture stdout ----
thread 'decode_steps_matches_golden_for_every_real_fixture' (15828) panicked at tests\step_decoder_steps_test.rs:171:13:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5.db step 2
  left: Object {"final_response": Null, "idx": Number(2), "status": Number(3), "step_type": String("ToolResult"), "thoughts": Null, "tool_calls": Array [], "tool_result": Object {"call_id": String("call_3975761"), "exit_code": Number(0), "file_range": Null, "status": Number(3), "text": String("\nThe command exited with code 0.\nOutput:\nOn branch main\nYour branch is up to date with 'origin/main'.\n\nUntracked files:\n  (use \"git add <file>...\" to include in what will be committed)\n\ttest_sandbox_capability.txt\n\nnothing added to commit but untracked files present (use \"git add\" to track)\n\n"), "tool_name": String("run_command")}, "user_prompt": Null}
 right: Object {"final_response": Null, "idx": Number(2), "status": Number(3), "step_type": String("ToolResult"), "thoughts": Null, "tool_calls": Array [], "tool_result": Object {"call_id": String("call_3975761"), "exit_code": Null, "file_range": Null, "status": Number(3), "text": String("\nThe command exited with code 0.\nOutput:\nOn branch main\nYour branch is up to date with 'origin/main'.\n\nUntracked files:\n  (use \"git add <file>...\" to include in what will be committed)\n\ttest_sandbox_capability.txt\n\nnothing added to commit but untracked files present (use \"git add\" to track)\n\n"), "tool_name": String("run_command")}, "user_prompt": Null}
---- decode_steps_real_counters_across_all_fixtures stdout ----
thread 'decode_steps_real_counters_across_all_fixtures' (12272) panicked at tests\step_decoder_steps_test.rs:218:5:
assertion `left == right` failed
  left: (25, 8, 82, 82, 0, 13, 12)
 right: (25, 8, 82, 82, 16, 13, 12)
failures:
    decode_steps_exit_code_only_for_run_command
    decode_steps_matches_golden_for_every_real_fixture
    decode_steps_real_counters_across_all_fixtures
    decode_steps_root_tool_results_have_exact_exit_codes_and_ranges
    parse_run_command_exit_cases
    parse_run_command_exit_matches_exit_cases_table
test result: FAILED. 20 passed; 6 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test step_decoder_steps_test`
```

### RUN-4365 — MUT-008 restored
- Время: 2026-11-14T00:26:33.456Z · длительность 12.3s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_steps_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4365.log` (sha256 6979cbdafeb54b3b)

```text
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
test decode_steps_failed_read_does_not_break_neighbouring_steps ... ok
test decode_steps_propagates_linking_errors_and_missing_payloads ... ok
test decode_steps_reads_thoughts_final_response_and_calls ... ok
test decode_steps_exit_code_only_for_run_command ... ok
test decode_steps_file_range_only_for_view_file ... ok
test decode_steps_rejects_duplicate_and_empty_model_fields ... ok
test decode_steps_real_read_of_missing_file_gives_error_text ... ok
test decode_steps_result_carries_call_identity_and_status ... ok
test decode_steps_rejects_duplicate_result_fields ... ok
test decode_steps_returns_one_entry_per_step_in_order ... ok
test decode_steps_rule_g_new_formats_and_non_run_command ... ok
test decode_steps_summary_fallback_keeps_strict_structure_errors ... ok
test decode_steps_tool_result_text_sources ... ok
test parse_run_command_exit_cases ... ok
test decode_steps_wraps_wire_errors_in_model_and_result_fields ... ok
test decode_steps_tool_without_output_text_uses_summary ... ok
test parse_view_file_range_cases ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test parse_run_command_exit_matches_exit_cases_table ... ok
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### MUT-008 — итог: step_decoder: drop old prefix
- HEAD: `62d9dad`
- blob: `14a02ae5ee4a89953af6fca542e03dab8934835d`
- Файл: `src-tauri/src/engine/step_decoder.rs` (sha256: bd37e9c1fb5d2f4c87d5389ad4fbd85ddc70ed1551317ed35283aa0e2fc09de0 · sha256 до/после: bd37e9c1fb5d / bd37e9c1fb5d)
- Мутация: `.or_else(|| line.strip_prefix(EXIT_PREFIX_OLD));` → `;`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_steps_test`
- Прогоны: baseline RUN-4363 (exit 0) · mutant RUN-4364 (exit 101) · restored RUN-4365 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 6 из 26 failed)**

### MUT-009 — summaries: leap year rule (начат)
### RUN-4366 — MUT-009 baseline
- Время: 2026-11-14T00:26:56.606Z · длительность 4.0s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test summaries_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4366.log` (sha256 5fc5f315770e15f9)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.23s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 3.43s
     Running tests\summaries_test.rs (src-tauri\target\debug\deps\summaries_test-7e036405316693be.exe)
running 8 tests
test parse_summary_time_valid_examples ... ok
test parse_summary_time_invalid_returns_none ... ok
test parse_workspace_uris_cases ... ok
test read_conversation_summaries_missing_file_returns_ok_none ... ok
test read_conversation_summaries_real_fixture_copy_unchanged_and_exact ... ok
test read_conversation_summaries_db_errors_include_original_path ... ok
test read_conversation_summaries_reads_uncheckpointed_wal_row ... ok
test read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.23s
```

### RUN-4367 — MUT-009 mutant
- Время: 2026-11-14T00:27:00.702Z · длительность 11.0s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test summaries_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4367.log` (sha256 43219edfcdabaaad)

```text
test parse_summary_time_invalid_returns_none ... FAILED
thread 'parse_summary_time_invalid_returns_none' (11048) panicked at tests\summaries_test.rs:200:9:
test result: FAILED. 7 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
error: test failed, to rerun pass `--test summaries_test`
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 10.50s
     Running tests\summaries_test.rs (src-tauri\target\debug\deps\summaries_test-7e036405316693be.exe)
running 8 tests
test parse_summary_time_valid_examples ... ok
test parse_workspace_uris_cases ... ok
test parse_summary_time_invalid_returns_none ... FAILED
test read_conversation_summaries_missing_file_returns_ok_none ... ok
test read_conversation_summaries_real_fixture_copy_unchanged_and_exact ... ok
test read_conversation_summaries_db_errors_include_original_path ... ok
test read_conversation_summaries_reads_uncheckpointed_wal_row ... ok
test read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows ... ok
failures:
---- parse_summary_time_invalid_returns_none stdout ----
thread 'parse_summary_time_invalid_returns_none' (11048) panicked at tests\summaries_test.rs:200:9:
assertion `left == right` failed: input: "1900-02-29 00:00:00+00:00"
  left: Some(-2203891200000)
 right: None
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    parse_summary_time_invalid_returns_none
test result: FAILED. 7 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
error: test failed, to rerun pass `--test summaries_test`
```

### RUN-4368 — MUT-009 restored
- Время: 2026-11-14T00:27:11.777Z · длительность 8.9s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test summaries_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4368.log` (sha256 9be086b4d26f2e84)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 8.55s
     Running tests\summaries_test.rs (src-tauri\target\debug\deps\summaries_test-7e036405316693be.exe)
running 8 tests
test parse_summary_time_invalid_returns_none ... ok
test parse_summary_time_valid_examples ... ok
test parse_workspace_uris_cases ... ok
test read_conversation_summaries_missing_file_returns_ok_none ... ok
test read_conversation_summaries_real_fixture_copy_unchanged_and_exact ... ok
test read_conversation_summaries_db_errors_include_original_path ... ok
test read_conversation_summaries_reads_uncheckpointed_wal_row ... ok
test read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-009 — итог: summaries: leap year rule
- HEAD: `62d9dad`
- blob: `b3f2cdc6afd345b7321e6e254fb6c5d5a84e6335`
- Файл: `src-tauri/src/engine/summaries.rs` (sha256: 21421602d2e26159de8293daa5be5fe740cea8ebaa39e86adb4d9264aadf6899 · sha256 до/после: 21421602d2e2 / 21421602d2e2)
- Мутация: `(year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)` → `year % 4 == 0`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test summaries_test`
- Прогоны: baseline RUN-4366 (exit 0) · mutant RUN-4367 (exit 101) · restored RUN-4368 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-010 — summaries: offset sign (начат)
### RUN-4369 — MUT-010 baseline
- Время: 2026-11-14T00:27:20.966Z · длительность 0.7s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test summaries_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4369.log` (sha256 3c493264e0f14596)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.58s
     Running tests\summaries_test.rs (src-tauri\target\debug\deps\summaries_test-7e036405316693be.exe)
running 8 tests
test parse_summary_time_valid_examples ... ok
test parse_summary_time_invalid_returns_none ... ok
test parse_workspace_uris_cases ... ok
test read_conversation_summaries_missing_file_returns_ok_none ... ok
test read_conversation_summaries_real_fixture_copy_unchanged_and_exact ... ok
test read_conversation_summaries_db_errors_include_original_path ... ok
test read_conversation_summaries_reads_uncheckpointed_wal_row ... ok
test read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-4370 — MUT-010 mutant
- Время: 2026-11-14T00:27:21.795Z · длительность 8.5s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test summaries_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4370.log` (sha256 bf862965cbe4db22)

```text
test parse_summary_time_valid_examples ... FAILED
test read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows ... FAILED
thread 'parse_summary_time_valid_examples' (18204) panicked at tests\summaries_test.rs:170:9:
thread 'read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows' (19704) panicked at tests\summaries_test.rs:466:5:
test result: FAILED. 6 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test summaries_test`
--- tail ---
test parse_summary_time_invalid_returns_none ... ok
test parse_summary_time_valid_examples ... FAILED
test parse_workspace_uris_cases ... ok
test read_conversation_summaries_missing_file_returns_ok_none ... ok
test read_conversation_summaries_real_fixture_copy_unchanged_and_exact ... ok
test read_conversation_summaries_db_errors_include_original_path ... ok
test read_conversation_summaries_reads_uncheckpointed_wal_row ... ok
test read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows ... FAILED
failures:
---- parse_summary_time_valid_examples stdout ----
thread 'parse_summary_time_valid_examples' (18204) panicked at tests\summaries_test.rs:170:9:
assertion `left == right` failed: input: 2026-11-13 22:14:45+01:00
  left: Some(1794611685000)
 right: Some(1794604485000)
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows stdout ----
thread 'read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows' (19704) panicked at tests\summaries_test.rs:466:5:
assertion `left == right` failed
  left: ConversationSummaries { by_id: {"01_good": ConversationInfo { title: "Good Title", preview: "Good Preview", step_count: 42, last_modified_unix_ms: 1792278798170, workspace_uris: ["file:///a", "file:///b"], agent_name: "builder", parent_conversation_id: Some("parent_1") }, "06_empty_uris": ConversationInfo { title: "Empty URIs", preview: "", step_count: 0, last_modified_unix_ms: 1794611685000, workspace_uris: [], agent_name: "", parent_conversation_id: None }}, row_problems: [SummaryRowProblem { conversation_id: "", detail: "empty conversation_id" }, SummaryRowProblem { conversation_id: "02_bad_time", detail: "bad last_modified_time: not-a-timestamp" }, SummaryRowProblem { conversation_id: "03_bad_uris", detail: "bad workspace_uris: {not-an-array}" }, SummaryRowProblem { conversation_id: "04_blob_title", detail: "bad column title" }, SummaryRowProblem { conversation_id: "05_text_steps", detail: "bad column step_count" }] }
 right: ConversationSummaries { by_id: {"01_good": ConversationInfo { title: "Good Title", preview: "Good Preview", step_count: 42, last_modified_unix_ms: 1792278798170, workspace_uris: ["file:///a", "file:///b"], agent_name: "builder", parent_conversation_id: Some("parent_1") }, "06_empty_uris": ConversationInfo { title: "Empty URIs", preview: "", step_count: 0, last_modified_unix_ms: 1794604485000, workspace_uris: [], agent_name: "", parent_conversation_id: None }}, row_problems: [SummaryRowProblem { conversation_id: "", detail: "empty conversation_id" }, SummaryRowProblem { conversation_id: "02_bad_time", detail: "bad last_modified_time: not-a-timestamp" }, SummaryRowProblem { conversation_id: "03_bad_uris", detail: "bad workspace_uris: {not-an-array}" }, SummaryRowProblem { conversation_id: "04_blob_title", detail: "bad column title" }, SummaryRowProblem { conversation_id: "05_text_steps", detail: "bad column step_count" }] }
failures:
    parse_summary_time_valid_examples
    read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows
test result: FAILED. 6 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test summaries_test`
```

### RUN-4371 — MUT-010 restored
- Время: 2026-11-14T00:27:30.344Z · длительность 7.8s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test summaries_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4371.log` (sha256 b256bc51c1bd39f1)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.45s
     Running tests\summaries_test.rs (src-tauri\target\debug\deps\summaries_test-7e036405316693be.exe)
running 8 tests
test parse_summary_time_invalid_returns_none ... ok
test parse_summary_time_valid_examples ... ok
test parse_workspace_uris_cases ... ok
test read_conversation_summaries_missing_file_returns_ok_none ... ok
test read_conversation_summaries_real_fixture_copy_unchanged_and_exact ... ok
test read_conversation_summaries_db_errors_include_original_path ... ok
test read_conversation_summaries_reads_uncheckpointed_wal_row ... ok
test read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
```

### MUT-010 — итог: summaries: offset sign
- HEAD: `62d9dad`
- blob: `b3f2cdc6afd345b7321e6e254fb6c5d5a84e6335`
- Файл: `src-tauri/src/engine/summaries.rs` (sha256: 21421602d2e26159de8293daa5be5fe740cea8ebaa39e86adb4d9264aadf6899 · sha256 до/после: 21421602d2e2 / 21421602d2e2)
- Мутация: `let utc_secs = days * 86_400 + hour * 3_600 + minute * 60 + second - offset_sec;` → `let utc_secs = days * 86_400 + hour * 3_600 + minute * 60 + second + offset_sec;`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test summaries_test`
- Прогоны: baseline RUN-4369 (exit 0) · mutant RUN-4370 (exit 101) · restored RUN-4371 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 8 failed)**

### MUT-011 — summaries: frac_len upper bound (начат)
### RUN-4372 — MUT-011 baseline
- Время: 2026-11-14T00:27:38.388Z · длительность 0.6s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test summaries_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4372.log` (sha256 3bbfbe2311b497b1)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.48s
     Running tests\summaries_test.rs (src-tauri\target\debug\deps\summaries_test-7e036405316693be.exe)
running 8 tests
test parse_summary_time_invalid_returns_none ... ok
test parse_summary_time_valid_examples ... ok
test parse_workspace_uris_cases ... ok
test read_conversation_summaries_missing_file_returns_ok_none ... ok
test read_conversation_summaries_real_fixture_copy_unchanged_and_exact ... ok
test read_conversation_summaries_db_errors_include_original_path ... ok
test read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows ... ok
test read_conversation_summaries_reads_uncheckpointed_wal_row ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-4373 — MUT-011 mutant
- Время: 2026-11-14T00:27:39.092Z · длительность 8.1s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test summaries_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4373.log` (sha256 fff15645a9f896e2)

```text
test parse_summary_time_invalid_returns_none ... FAILED
thread 'parse_summary_time_invalid_returns_none' (10536) panicked at tests\summaries_test.rs:200:9:
test result: FAILED. 7 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test summaries_test`
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.79s
     Running tests\summaries_test.rs (src-tauri\target\debug\deps\summaries_test-7e036405316693be.exe)
running 8 tests
test parse_summary_time_valid_examples ... ok
test parse_workspace_uris_cases ... ok
test parse_summary_time_invalid_returns_none ... FAILED
test read_conversation_summaries_missing_file_returns_ok_none ... ok
test read_conversation_summaries_real_fixture_copy_unchanged_and_exact ... ok
test read_conversation_summaries_db_errors_include_original_path ... ok
test read_conversation_summaries_reads_uncheckpointed_wal_row ... ok
test read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows ... ok
failures:
---- parse_summary_time_invalid_returns_none stdout ----
thread 'parse_summary_time_invalid_returns_none' (10536) panicked at tests\summaries_test.rs:200:9:
assertion `left == right` failed: input: "2026-10-17 23:01:40.1234567890+00:00"
  left: Some(1792278100123)
 right: None
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    parse_summary_time_invalid_returns_none
test result: FAILED. 7 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test summaries_test`
```

### RUN-4374 — MUT-011 restored
- Время: 2026-11-14T00:27:47.266Z · длительность 8.4s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test summaries_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4374.log` (sha256 6efa3c4019090949)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 8.05s
     Running tests\summaries_test.rs (src-tauri\target\debug\deps\summaries_test-7e036405316693be.exe)
running 8 tests
test parse_summary_time_valid_examples ... ok
test parse_summary_time_invalid_returns_none ... ok
test parse_workspace_uris_cases ... ok
test read_conversation_summaries_missing_file_returns_ok_none ... ok
test read_conversation_summaries_real_fixture_copy_unchanged_and_exact ... ok
test read_conversation_summaries_db_errors_include_original_path ... ok
test read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows ... ok
test read_conversation_summaries_reads_uncheckpointed_wal_row ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-011 — итог: summaries: frac_len upper bound
- HEAD: `62d9dad`
- blob: `b3f2cdc6afd345b7321e6e254fb6c5d5a84e6335`
- Файл: `src-tauri/src/engine/summaries.rs` (sha256: 21421602d2e26159de8293daa5be5fe740cea8ebaa39e86adb4d9264aadf6899 · sha256 до/после: 21421602d2e2 / 21421602d2e2)
- Мутация: `if !(1..=9).contains(&frac_len) {` → `if !(1..=10).contains(&frac_len) {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test summaries_test`
- Прогоны: baseline RUN-4372 (exit 0) · mutant RUN-4373 (exit 101) · restored RUN-4374 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-012 — summaries: empty parent_id (начат)
### RUN-4375 — MUT-012 baseline
- Время: 2026-11-14T00:27:55.978Z · длительность 1.0s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test summaries_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4375.log` (sha256 7ff70fb8465e8619)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.85s
     Running tests\summaries_test.rs (src-tauri\target\debug\deps\summaries_test-7e036405316693be.exe)
running 8 tests
test parse_summary_time_invalid_returns_none ... ok
test parse_summary_time_valid_examples ... ok
test parse_workspace_uris_cases ... ok
test read_conversation_summaries_missing_file_returns_ok_none ... ok
test read_conversation_summaries_real_fixture_copy_unchanged_and_exact ... ok
test read_conversation_summaries_db_errors_include_original_path ... ok
test read_conversation_summaries_reads_uncheckpointed_wal_row ... ok
test read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
```

### RUN-4376 — MUT-012 mutant
- Время: 2026-11-14T00:27:57.094Z · длительность 8.8s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test summaries_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4376.log` (sha256 63c1098ee65fe476)

```text
test read_conversation_summaries_real_fixture_copy_unchanged_and_exact ... FAILED
test read_conversation_summaries_reads_uncheckpointed_wal_row ... FAILED
test read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows ... FAILED
thread 'read_conversation_summaries_real_fixture_copy_unchanged_and_exact' (15768) panicked at tests\summaries_test.rs:261:5:
thread 'read_conversation_summaries_reads_uncheckpointed_wal_row' (23272) panicked at tests\summaries_test.rs:504:5:
thread 'read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows' (22156) panicked at tests\summaries_test.rs:466:5:
test result: FAILED. 5 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test summaries_test`
--- tail ---
test read_conversation_summaries_reads_uncheckpointed_wal_row ... FAILED
test read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows ... FAILED
failures:
---- read_conversation_summaries_real_fixture_copy_unchanged_and_exact stdout ----
thread 'read_conversation_summaries_real_fixture_copy_unchanged_and_exact' (15768) panicked at tests\summaries_test.rs:261:5:
assertion `left == right` failed
  left: Some(ConversationInfo { title: "Comprehensive System Capabilities Test", preview: "Comprehensive System Capabilities Test", step_count: 103, last_modified_unix_ms: 1792278798170, workspace_uris: ["file:///f%3A/AI/Antigravity"], agent_name: "", parent_conversation_id: Some("") })
 right: Some(ConversationInfo { title: "Comprehensive System Capabilities Test", preview: "Comprehensive System Capabilities Test", step_count: 103, last_modified_unix_ms: 1792278798170, workspace_uris: ["file:///f%3A/AI/Antigravity"], agent_name: "", parent_conversation_id: None })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- read_conversation_summaries_reads_uncheckpointed_wal_row stdout ----
thread 'read_conversation_summaries_reads_uncheckpointed_wal_row' (23272) panicked at tests\summaries_test.rs:504:5:
assertion `left == right` failed
  left: Some(ConversationInfo { title: "WAL Title", preview: "WAL Preview", step_count: 9, last_modified_unix_ms: 1792278798170, workspace_uris: [], agent_name: "research", parent_conversation_id: Some("") })
 right: Some(ConversationInfo { title: "WAL Title", preview: "WAL Preview", step_count: 9, last_modified_unix_ms: 1792278798170, workspace_uris: [], agent_name: "research", parent_conversation_id: None })
---- read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows stdout ----
thread 'read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows' (22156) panicked at tests\summaries_test.rs:466:5:
assertion `left == right` failed
  left: ConversationSummaries { by_id: {"01_good": ConversationInfo { title: "Good Title", preview: "Good Preview", step_count: 42, last_modified_unix_ms: 1792278798170, workspace_uris: ["file:///a", "file:///b"], agent_name: "builder", parent_conversation_id: Some("parent_1") }, "06_empty_uris": ConversationInfo { title: "Empty URIs", preview: "", step_count: 0, last_modified_unix_ms: 1794604485000, workspace_uris: [], agent_name: "", parent_conversation_id: Some("") }}, row_problems: [SummaryRowProblem { conversation_id: "", detail: "empty conversation_id" }, SummaryRowProblem { conversation_id: "02_bad_time", detail: "bad last_modified_time: not-a-timestamp" }, SummaryRowProblem { conversation_id: "03_bad_uris", detail: "bad workspace_uris: {not-an-array}" }, SummaryRowProblem { conversation_id: "04_blob_title", detail: "bad column title" }, SummaryRowProblem { conversation_id: "05_text_steps", detail: "bad column step_count" }] }
 right: ConversationSummaries { by_id: {"01_good": ConversationInfo { title: "Good Title", preview: "Good Preview", step_count: 42, last_modified_unix_ms: 1792278798170, workspace_uris: ["file:///a", "file:///b"], agent_name: "builder", parent_conversation_id: Some("parent_1") }, "06_empty_uris": ConversationInfo { title: "Empty URIs", preview: "", step_count: 0, last_modified_unix_ms: 1794604485000, workspace_uris: [], agent_name: "", parent_conversation_id: None }}, row_problems: [SummaryRowProblem { conversation_id: "", detail: "empty conversation_id" }, SummaryRowProblem { conversation_id: "02_bad_time", detail: "bad last_modified_time: not-a-timestamp" }, SummaryRowProblem { conversation_id: "03_bad_uris", detail: "bad workspace_uris: {not-an-array}" }, SummaryRowProblem { conversation_id: "04_blob_title", detail: "bad column title" }, SummaryRowProblem { conversation_id: "05_text_steps", detail: "bad column step_count" }] }
failures:
    read_conversation_summaries_reads_uncheckpointed_wal_row
    read_conversation_summaries_real_fixture_copy_unchanged_and_exact
    read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows
test result: FAILED. 5 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test summaries_test`
```

### RUN-4377 — MUT-012 restored
- Время: 2026-11-14T00:28:05.944Z · длительность 8.8s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test summaries_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4377.log` (sha256 8435df47be02d6f9)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 8.46s
     Running tests\summaries_test.rs (src-tauri\target\debug\deps\summaries_test-7e036405316693be.exe)
running 8 tests
test parse_summary_time_invalid_returns_none ... ok
test parse_summary_time_valid_examples ... ok
test parse_workspace_uris_cases ... ok
test read_conversation_summaries_missing_file_returns_ok_none ... ok
test read_conversation_summaries_real_fixture_copy_unchanged_and_exact ... ok
test read_conversation_summaries_db_errors_include_original_path ... ok
test read_conversation_summaries_reads_uncheckpointed_wal_row ... ok
test read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-012 — итог: summaries: empty parent_id
- HEAD: `62d9dad`
- blob: `b3f2cdc6afd345b7321e6e254fb6c5d5a84e6335`
- Файл: `src-tauri/src/engine/summaries.rs` (sha256: 21421602d2e26159de8293daa5be5fe740cea8ebaa39e86adb4d9264aadf6899 · sha256 до/после: 21421602d2e2 / 21421602d2e2)
- Мутация: `let parent_conversation_id = if raw_parent.is_empty() {` → `let parent_conversation_id = if false && raw_parent.is_empty() {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test summaries_test`
- Прогоны: baseline RUN-4375 (exit 0) · mutant RUN-4376 (exit 101) · restored RUN-4377 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 8 failed)**

### MUT-013 — session_ipc: first root wins (начат)
### RUN-4378 — MUT-013 baseline
- Время: 2026-11-14T00:28:24.796Z · длительность 3.8s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4378.log` (sha256 4f9a3892194df79a)

```text
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
--- tail ---
test list_empty_roots_is_empty_not_error ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test details_detects_database_identity_mismatch ... ok
test list_missing_root_is_typed_error ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_never_opens_databases ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test details_of_every_real_session_match_goldens ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_real_six_sessions_matches_golden ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_with_real_summaries_populates_info_for_all_six_sessions ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... ok
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... ok
test list_across_two_roots_merges_summaries_first_root_wins ... ok
test list_is_sorted_by_cascade_id ... ok
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
```

### RUN-4379 — MUT-013 mutant
- Время: 2026-11-14T00:28:28.650Z · длительность 10.2s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4379.log` (sha256 6b6b279ade85d709)

```text
test list_across_two_roots_merges_summaries_first_root_wins ... FAILED
thread 'list_across_two_roots_merges_summaries_first_root_wins' (8628) panicked at tests\session_ipc_test.rs:1045:5:
test result: FAILED. 31 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.55s
error: test failed, to rerun pass `--test session_ipc_test`
--- tail ---
test list_orphan_is_root_with_parent_missing ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test list_with_real_summaries_populates_info_for_all_six_sessions ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test resolve_roots_errors_are_typed ... ok
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... ok
test list_across_two_roots_merges_summaries_first_root_wins ... FAILED
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... ok
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
failures:
---- list_across_two_roots_merges_summaries_first_root_wins stdout ----
thread 'list_across_two_roots_merges_summaries_first_root_wins' (8628) panicked at tests\session_ipc_test.rs:1045:5:
assertion `left == right` failed
  left: "Shared from r2"
 right: "Shared from r1"
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    list_across_two_roots_merges_summaries_first_root_wins
test result: FAILED. 31 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.55s
error: test failed, to rerun pass `--test session_ipc_test`
```

### RUN-4380 — MUT-013 restored
- Время: 2026-11-14T00:28:38.887Z · длительность 11.4s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4380.log` (sha256 d7129124bd157c52)

```text
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
--- tail ---
test list_empty_roots_is_empty_not_error ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test details_detects_database_identity_mismatch ... ok
test list_missing_root_is_typed_error ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_never_opens_databases ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test details_of_every_real_session_match_goldens ... ok
test list_real_six_sessions_matches_golden ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_is_sorted_by_cascade_id ... ok
test list_with_real_summaries_populates_info_for_all_six_sessions ... ok
test list_across_two_roots_merges_summaries_first_root_wins ... ok
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... ok
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... ok
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
```

### MUT-013 — итог: session_ipc: first root wins
- HEAD: `62d9dad`
- blob: `7e37c3f173cac7af69a7fd4f1cfb40696e5dd95e`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 6de0a160bd7a81f7e2f148106c819dd80d46974d62baf94639f146349ff62fc1 · sha256 до/после: 6de0a160bd7a / 6de0a160bd7a)
- Мутация: `summaries_by_id.entry(id).or_insert(info);` → `summaries_by_id.insert(id, info);`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Прогоны: baseline RUN-4378 (exit 0) · mutant RUN-4379 (exit 101) · restored RUN-4380 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 32 failed)**

### MUT-014 — session_ipc: attach summary info (начат)
### RUN-4381 — MUT-014 baseline
- Время: 2026-11-14T00:28:50.562Z · длительность 1.6s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4381.log` (sha256 3ecec374bbf5df20)

```text
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.53s
--- tail ---
test list_empty_roots_is_empty_not_error ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test list_missing_root_is_typed_error ... ok
test list_never_opens_databases ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_real_six_sessions_matches_golden ... ok
test list_orphan_is_root_with_parent_missing ... ok
test details_of_every_real_session_match_goldens ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_with_real_summaries_populates_info_for_all_six_sessions ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... ok
test list_is_sorted_by_cascade_id ... ok
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
test list_across_two_roots_merges_summaries_first_root_wins ... ok
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.53s
```

### RUN-4382 — MUT-014 mutant
- Время: 2026-11-14T00:28:52.273Z · длительность 16.8s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4382.log` (sha256 9d6f1ab35ff0980c)

```text
test list_with_real_summaries_populates_info_for_all_six_sessions ... FAILED
test list_across_two_roots_merges_summaries_first_root_wins ... FAILED
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... FAILED
thread 'list_with_real_summaries_populates_info_for_all_six_sessions' (4396) panicked at tests\session_ipc_test.rs:835:5:
thread 'list_across_two_roots_merges_summaries_first_root_wins' (13624) panicked at tests\session_ipc_test.rs:1040:14:
thread 'list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others' (19256) panicked at tests\session_ipc_test.rs:958:5:
test result: FAILED. 29 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.65s
error: test failed, to rerun pass `--test session_ipc_test`
--- tail ---
test list_is_sorted_by_cascade_id ... ok
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... ok
test list_across_two_roots_merges_summaries_first_root_wins ... FAILED
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... FAILED
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
failures:
---- list_with_real_summaries_populates_info_for_all_six_sessions stdout ----
thread 'list_with_real_summaries_populates_info_for_all_six_sessions' (4396) panicked at tests\session_ipc_test.rs:835:5:
assertion `left == right` failed
  left: None
 right: Some(ConversationInfo { title: "Comprehensive System Capabilities Test", preview: "Comprehensive System Capabilities Test", step_count: 103, last_modified_unix_ms: 1792278798170, workspace_uris: ["file:///f%3A/AI/Antigravity"], agent_name: "", parent_conversation_id: None })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- list_across_two_roots_merges_summaries_first_root_wins stdout ----
thread 'list_across_two_roots_merges_summaries_first_root_wins' (13624) panicked at tests\session_ipc_test.rs:1040:14:
called `Option::unwrap()` on a `None` value
---- list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others stdout ----
thread 'list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others' (19256) panicked at tests\session_ipc_test.rs:958:5:
assertion failed: s1.info.is_some()
failures:
    list_across_two_roots_merges_summaries_first_root_wins
    list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others
    list_with_real_summaries_populates_info_for_all_six_sessions
test result: FAILED. 29 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.65s
error: test failed, to rerun pass `--test session_ipc_test`
```

### RUN-4383 — MUT-014 restored
- Время: 2026-11-14T00:29:09.297Z · длительность 16.5s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4383.log` (sha256 ef63af04432f0848)

```text
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.49s
--- tail ---
test list_empty_roots_is_empty_not_error ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test list_missing_root_is_typed_error ... ok
test list_never_opens_databases ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test details_of_every_real_session_match_goldens ... ok
test list_real_six_sessions_matches_golden ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_with_real_summaries_populates_info_for_all_six_sessions ... ok
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... ok
test list_across_two_roots_merges_summaries_first_root_wins ... ok
test list_is_sorted_by_cascade_id ... ok
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... ok
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.49s
```

### MUT-014 — итог: session_ipc: attach summary info
- HEAD: `62d9dad`
- blob: `7e37c3f173cac7af69a7fd4f1cfb40696e5dd95e`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 6de0a160bd7a81f7e2f148106c819dd80d46974d62baf94639f146349ff62fc1 · sha256 до/после: 6de0a160bd7a / 6de0a160bd7a)
- Мутация: `let info = summaries_by_id.remove(&session.cascade_id);` → `let info = None;`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Прогоны: baseline RUN-4381 (exit 0) · mutant RUN-4382 (exit 101) · restored RUN-4383 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 32 failed)**

### MUT-015 — session_ipc: summary_row detail (начат)
### RUN-4384 — MUT-015 baseline
- Время: 2026-11-14T00:29:26.157Z · длительность 1.3s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4384.log` (sha256 17b5852b655f0800)

```text
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.51s
--- tail ---
test list_empty_roots_is_empty_not_error ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test list_missing_root_is_typed_error ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_never_opens_databases ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_real_six_sessions_matches_golden ... ok
test list_descriptor_only_session_has_no_database ... ok
test details_of_every_real_session_match_goldens ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_with_real_summaries_populates_info_for_all_six_sessions ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test list_across_two_roots_merges_summaries_first_root_wins ... ok
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... ok
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
test list_is_sorted_by_cascade_id ... ok
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.51s
```

### RUN-4385 — MUT-015 mutant
- Время: 2026-11-14T00:29:27.583Z · длительность 13.6s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4385.log` (sha256 6a2e07554fcba199)

```text
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... FAILED
thread 'list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others' (16660) panicked at tests\session_ipc_test.rs:965:5:
test result: FAILED. 31 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.66s
error: test failed, to rerun pass `--test session_ipc_test`
--- tail ---
test list_orphan_is_root_with_parent_missing ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_with_real_summaries_populates_info_for_all_six_sessions ... ok
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... FAILED
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... ok
test list_is_sorted_by_cascade_id ... ok
test list_across_two_roots_merges_summaries_first_root_wins ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
failures:
---- list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others stdout ----
thread 'list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others' (16660) panicked at tests\session_ipc_test.rs:965:5:
assertion `left == right` failed
  left: ""
 right: "bad last_modified_time: not-a-time"
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others
test result: FAILED. 31 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.66s
error: test failed, to rerun pass `--test session_ipc_test`
```

### RUN-4386 — MUT-015 restored
- Время: 2026-11-14T00:29:41.417Z · длительность 14.8s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4386.log` (sha256 91302838224a29a3)

```text
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.52s
--- tail ---
test details_of_descriptor_only_session_is_typed_error ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test list_missing_root_is_typed_error ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_never_opens_databases ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test details_of_every_real_session_match_goldens ... ok
test list_real_six_sessions_matches_golden ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_with_real_summaries_populates_info_for_all_six_sessions ... ok
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... ok
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... ok
test list_is_sorted_by_cascade_id ... ok
test list_across_two_roots_merges_summaries_first_root_wins ... ok
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.52s
```

### MUT-015 — итог: session_ipc: summary_row detail
- HEAD: `62d9dad`
- blob: `7e37c3f173cac7af69a7fd4f1cfb40696e5dd95e`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 6de0a160bd7a81f7e2f148106c819dd80d46974d62baf94639f146349ff62fc1 · sha256 до/после: 6de0a160bd7a / 6de0a160bd7a)
- Мутация: `message: problem.detail,` → `message: String::new(),`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Прогоны: baseline RUN-4384 (exit 0) · mutant RUN-4385 (exit 101) · restored RUN-4386 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 32 failed)**

### MUT-016 — session_ipc: summaries err message (начат)
### RUN-4387 — MUT-016 baseline
- Время: 2026-11-14T00:29:56.495Z · длительность 1.4s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4387.log` (sha256 6ff94743e8efad3a)

```text
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.53s
--- tail ---
test list_empty_roots_is_empty_not_error ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test list_missing_root_is_typed_error ... ok
test details_of_every_real_session_match_goldens ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_never_opens_databases ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_real_six_sessions_matches_golden ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_with_real_summaries_populates_info_for_all_six_sessions ... ok
test list_is_sorted_by_cascade_id ... ok
test list_across_two_roots_merges_summaries_first_root_wins ... ok
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... ok
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.53s
```

### RUN-4388 — MUT-016 mutant
- Время: 2026-11-14T00:29:58.020Z · длительность 13.2s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4388.log` (sha256 3b824a217110cf34)

```text
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... FAILED
thread 'list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions' (16656) panicked at tests\session_ipc_test.rs:910:5:
test result: FAILED. 31 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
error: test failed, to rerun pass `--test session_ipc_test`
--- tail ---
test details_of_every_real_session_match_goldens ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_with_real_summaries_populates_info_for_all_six_sessions ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... FAILED
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... ok
test list_across_two_roots_merges_summaries_first_root_wins ... ok
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
failures:
---- list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions stdout ----
thread 'list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions' (16656) panicked at tests\session_ipc_test.rs:910:5:
assertion failed: !dto.problems[0].message.is_empty()
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions
test result: FAILED. 31 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
error: test failed, to rerun pass `--test session_ipc_test`
```

### RUN-4389 — MUT-016 restored
- Время: 2026-11-14T00:30:11.287Z · длительность 15.1s
- HEAD: `62d9dad` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4389.log` (sha256 95272808ffd517fa)

```text
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.70s
--- tail ---
test list_empty_roots_is_empty_not_error ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test details_detects_database_identity_mismatch ... ok
test list_missing_root_is_typed_error ... ok
test list_never_opens_databases ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test details_of_every_real_session_match_goldens ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_real_six_sessions_matches_golden ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_with_real_summaries_populates_info_for_all_six_sessions ... ok
test list_across_two_roots_merges_summaries_first_root_wins ... ok
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... ok
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... ok
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.70s
```

### MUT-016 — итог: session_ipc: summaries err message
- HEAD: `62d9dad`
- blob: `7e37c3f173cac7af69a7fd4f1cfb40696e5dd95e`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 6de0a160bd7a81f7e2f148106c819dd80d46974d62baf94639f146349ff62fc1 · sha256 до/после: 6de0a160bd7a / 6de0a160bd7a)
- Мутация: `message: err.to_string(),` → `message: String::new(),`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Прогоны: baseline RUN-4387 (exit 0) · mutant RUN-4388 (exit 101) · restored RUN-4389 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 32 failed)**

### RUN-4390 — step 7.1 verify
- Время: 2026-11-14T00:31:49.720Z · длительность 0.9s
- HEAD: `1a37235` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 02096fe`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4390.log` (sha256 c6f34ab742e6777d)

```text
Задача 02096fe..1a37235 · последний коммит с кодом 62d9dad
✔ Роли (check_roles): ROLES OK, 5 коммитов
✔ Красный гейт [UNIT]: RUN-4326 на 7cb2fc2: exit 1, 2509 passed, 25 failed
✔ Красный гейт [RUST]: RUN-4325 на 7cb2fc2: exit 101, 274 passed, 18 failed
✔ Зелёный гейт [UNIT]: RUN-4340 на 62d9dad: 2534 passed, 0 failed
✔ Зелёный гейт [RUST]: RUN-4339 на 62d9dad: 292 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-4334 на 62d9dad: exit 0
✔ Обязательная команда «npm run build»: RUN-4335 на 62d9dad: exit 0
✔ Обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check»: RUN-4336 на 62d9dad: exit 0
✔ Обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings»: RUN-4337 на 62d9dad: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-4340 на 62d9dad: 2534 passed, 0 failed
✔ Capture [RUST_RESULTS.md]: RUN-4341 на 62d9dad: 292 passed, 0 failed
✔ Мутации [src-tauri/src/engine/step_decoder.rs]: MUT-005, MUT-006, MUT-007, MUT-008 (4/4 разных KILLED на текущей версии, на 62d9dad: MUT-005, MUT-006, MUT-007, MUT-008)
✔ Мутации [src-tauri/src/engine/summaries.rs]: MUT-009, MUT-010, MUT-011, MUT-012 (4/4 разных KILLED на текущей версии, на 62d9dad: MUT-009, MUT-010, MUT-011, MUT-012)
✔ Мутации [src-tauri/src/interfaces/session_ipc.rs]: MUT-013, MUT-014, MUT-015, MUT-016 (4/4 разных KILLED на текущей версии, на 62d9dad: MUT-013, MUT-014, MUT-015, MUT-016)
✔ Мутации [src/analysis/audit.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4 разных KILLED на текущей версии, на 62d9dad: MUT-001, MUT-002, MUT-003, MUT-004)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 65
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
~ мутации для src-tauri/src/engine/db_reader.rs не требуются по трейлеру Mutation-Exempt: изменена только видимость pub(crate) — аудитор проверяет обоснование
~ мутации для src-tauri/src/engine/mod.rs не требуются по трейлеру Mutation-Exempt: только объявление модуля summaries — аудитор проверяет обоснование
~ мутации для src/types/sessions.ts не требуются по трейлеру Mutation-Exempt: только удаление заглушки CONTRACT-STUB и типы ConversationInfo/info — аудитор проверяет обоснование
TASK DONE
```

### RUN-4391 — step 7.1 extra typecheck
- Время: 2026-11-14T08:11:31.487Z · длительность 4.5s
- HEAD: `d0ee630` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4391.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-4392 — step 7.1 extra build
- Время: 2026-11-14T08:11:36.082Z · длительность 6.3s
- HEAD: `d0ee630` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4392.log` (sha256 ce7451d1e987dbb7)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 86 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:   0.28 kB
dist/assets/index-BD-6iuFF.css    5.71 kB │ gzip:   1.51 kB
dist/assets/index-I5U95hyv.js   414.77 kB │ gzip: 130.14 kB
✓ built in 1.52s
```

### RUN-4393 — step 7.1 extra rust fmt
- Время: 2026-11-14T08:11:42.517Z · длительность 0.3s
- HEAD: `d0ee630` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4393.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-4394 — step 7.1 extra rust clippy
- Время: 2026-11-14T08:11:43.038Z · длительность 3.0s
- HEAD: `d0ee630` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4394.log` (sha256 08de6ac54272e017)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 2.83s
```

### RUN-4395 — capture UNIT_RESULTS.md
- Время: 2026-11-14T08:11:51.517Z · длительность 119.3s
- HEAD: `d0ee630` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4395.log` (sha256 f5bcccba5efa1d48)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  361ms
 Test Files  131 passed (131)
      Tests  2536 passed (2536)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  9085ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1292ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  9419ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  6033ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  7387ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3932ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  4193ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1325ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1049ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  4744ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  5150ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4999ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  941ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  1030ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  998ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  1038ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  935ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  972ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  829ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  878ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  473ms
 Test Files  131 passed (131)
      Tests  2536 passed (2536)
   Start at  09:11:52
   Duration  118.32s (transform 5.28s, setup 0ms, collect 37.44s, tests 317.85s, environment 132.16s, prepare 25.15s)
```

### RUN-4396 — capture RUST_RESULTS.md
- Время: 2026-11-14T08:13:50.904Z · длительность 28.7s
- HEAD: `d0ee630` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4396.log` (sha256 da6808c0e994e384)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.40s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.53s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
     Running tests\telemetry_extra_test.rs (src-tauri\target\debug\deps\telemetry_extra_test-baaebf1fa2b6cb75.exe)
running 5 tests
test e1_retries_nonzero_is_read_from_field_14 ... ok
test e4_unknown_fields_of_every_wire_type_are_skipped_on_all_levels ... ok
test e3_cache_write_and_all_usage_fields_are_summed_in_totals_and_models ... ok
test e2_compaction_by_cache_ttl_reason_1_is_listed ... ok
test e5_json_field_names_match_ts_types ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t3_step_indices_packed_and_unpacked ... ok
test t5_model_identity_label_all_four_cases ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-017 — audit: skip Created At (d0ee630) (начат)
### RUN-4397 — MUT-017 baseline
- Время: 2026-11-14T08:14:37.382Z · длительность 1.9s
- HEAD: `d0ee630` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/exit_codes_rule_g.test.ts tests/exit_codes_extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4397.log` (sha256 26219302c6259891)

```text
 Test Files  2 passed (2)
      Tests  87 passed (87)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/exit_codes_rule_g.test.ts tests/exit_codes_extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/exit_codes_extra.test.ts (2 tests) 4ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 19ms
 Test Files  2 passed (2)
      Tests  87 passed (87)
   Start at  09:14:38
   Duration  789ms (transform 266ms, setup 0ms, collect 598ms, tests 23ms, environment 0ms, prepare 292ms)
```

### RUN-4398 — MUT-017 mutant
- Время: 2026-11-14T08:14:39.393Z · длительность 1.9s
- HEAD: `d0ee630` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/exit_codes_rule_g.test.ts tests/exit_codes_extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4398.log` (sha256 032b7b24d7be42bd)

```text
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case header_both 7ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case header_created_only 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case header_then_old 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case trunc_preview_header 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_header_12aeb370_78 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_header_12aeb370_94 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_header_12aeb370_100 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_header_12aeb370_103 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_trunc_header_12aeb370_133 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_trunc_header_23783704_4 1ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_trunc_header_60ea7012_6 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > case real_trunc_header_60ea7012_35 0ms
   × Правило G: parseExitCodeFromText на всей таблице exit_cases.json > stripAnsi применяется до разбора правила G 1ms
   × Правило G: buildAuditPacket берёт код выхода из текста с Created At / Completed At > exit_code: null и Created At / Completed At + Command exited with code 1. -> commands[0].exitCode === 1 5ms
   × Правило G: buildAuditPacket берёт код выхода из текста с Created At / Completed At > exit_code: null и обрезка + Created At / Completed At + Command exited with code 4. -> commands[0].exitCode === 4 1ms
AssertionError: expected null to be 1 // Object.is equality
AssertionError: expected null to be 3 // Object.is equality
AssertionError: expected null to be 9 // Object.is equality
AssertionError: expected null to be 4 // Object.is equality
AssertionError: expected null to be +0 // Object.is equality
AssertionError: expected null to be 2 // Object.is equality
AssertionError: expected null to be 1 // Object.is equality
AssertionError: expected null to be 4 // Object.is equality
 Test Files  1 failed | 1 passed (2)
      Tests  15 failed | 72 passed (87)
--- tail ---
     86|     );
     87|     expect(packet.commands).toHaveLength(1);
     88|     expect(packet.commands[0].exitCode).toBe(1);
       |                                         ^
     89|   });
     90| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/15]⎯
 FAIL  tests/exit_codes_rule_g.test.ts > Правило G: buildAuditPacket берёт код выхода из текста с Created At / Completed At > exit_code: null и обрезка + Created At / Completed At + Command exited with code 4. -> commands[0].exitCode === 4
AssertionError: expected null to be 4 // Object.is equality
- Expected: 
4
+ Received: 
null
 ❯ tests/exit_codes_rule_g.test.ts:99:41
     97|     );
     98|     expect(packet.commands).toHaveLength(1);
     99|     expect(packet.commands[0].exitCode).toBe(4);
       |                                         ^
    100|   });
    101| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/15]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  15 failed | 72 passed (87)
   Start at  09:14:40
   Duration  645ms (transform 204ms, setup 0ms, collect 474ms, tests 31ms, environment 0ms, prepare 240ms)
```

### RUN-4399 — MUT-017 restored
- Время: 2026-11-14T08:14:41.318Z · длительность 1.9s
- HEAD: `d0ee630` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run tests/exit_codes_rule_g.test.ts tests/exit_codes_extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4399.log` (sha256 748a929c7e0629a3)

```text
 Test Files  2 passed (2)
      Tests  87 passed (87)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run tests/exit_codes_rule_g.test.ts tests/exit_codes_extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/exit_codes_extra.test.ts (2 tests) 4ms
 ✓ tests/exit_codes_rule_g.test.ts (85 tests) 18ms
 Test Files  2 passed (2)
      Tests  87 passed (87)
   Start at  09:14:42
   Duration  733ms (transform 219ms, setup 0ms, collect 522ms, tests 21ms, environment 0ms, prepare 262ms)
```

### MUT-017 — итог: audit: skip Created At (d0ee630)
- HEAD: `d0ee630`
- blob: `2b975e7466832689f8a614cd7cd0da99a37a3515`
- Файл: `src/analysis/audit.ts` (sha256: b4967ed6ae7b98fc9af5b37054509dea93b3d1a41b9babb577933ee5b6c17002 · sha256 до/после: b4967ed6ae7b / b4967ed6ae7b)
- Мутация: `if (line.startsWith(CREATED_AT_PREFIX) || line.startsWith(COMPLETED_AT_PREFIX)) {` → `if (line.startsWith(COMPLETED_AT_PREFIX)) {`
- Команда: `npm test -- --run tests/exit_codes_rule_g.test.ts tests/exit_codes_extra.test.ts`
- Прогоны: baseline RUN-4397 (exit 0) · mutant RUN-4398 (exit 1) · restored RUN-4399 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 15 из 87 failed)**

### MUT-018 — step_decoder: skip Completed At (d0ee630) (начат)
### RUN-4400 — MUT-018 baseline
- Время: 2026-11-14T08:14:43.500Z · длительность 0.6s
- HEAD: `d0ee630` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_steps_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4400.log` (sha256 df6d836307083f68)

```text
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
test decode_steps_reads_thoughts_final_response_and_calls ... ok
test decode_steps_failed_read_does_not_break_neighbouring_steps ... ok
test decode_steps_final_response_copy_must_match ... ok
test decode_steps_exit_code_only_for_run_command ... ok
test decode_steps_file_range_only_for_view_file ... ok
test decode_steps_rejects_duplicate_and_empty_model_fields ... ok
test decode_steps_real_read_of_missing_file_gives_error_text ... ok
test decode_steps_rejects_duplicate_result_fields ... ok
test decode_steps_result_carries_call_identity_and_status ... ok
test decode_steps_returns_one_entry_per_step_in_order ... ok
test decode_steps_rule_g_new_formats_and_non_run_command ... ok
test decode_steps_summary_fallback_keeps_strict_structure_errors ... ok
test decode_steps_tool_result_text_sources ... ok
test parse_run_command_exit_cases ... ok
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test parse_run_command_exit_matches_exit_cases_table ... ok
test decode_steps_wraps_wire_errors_in_model_and_result_fields ... ok
test parse_view_file_range_cases ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test decode_steps_tool_without_output_text_uses_summary ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-4401 — MUT-018 mutant
- Время: 2026-11-14T08:14:44.180Z · длительность 10.2s
- HEAD: `d0ee630` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_steps_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4401.log` (sha256 b47ad8cf1bac1a31)

```text
test decode_steps_rule_g_new_formats_and_non_run_command ... FAILED
test parse_run_command_exit_matches_exit_cases_table ... FAILED
thread 'decode_steps_rule_g_new_formats_and_non_run_command' (22744) panicked at tests\step_decoder_steps_test.rs:1207:5:
thread 'parse_run_command_exit_matches_exit_cases_table' (19008) panicked at tests\step_decoder_steps_test.rs:1163:13:
test result: FAILED. 24 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test step_decoder_steps_test`
--- tail ---
test parse_view_file_range_cases ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test parse_run_command_exit_matches_exit_cases_table ... FAILED
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
failures:
---- decode_steps_rule_g_new_formats_and_non_run_command stdout ----
thread 'decode_steps_rule_g_new_formats_and_non_run_command' (22744) panicked at tests\step_decoder_steps_test.rs:1207:5:
assertion `left == right` failed
  left: None
 right: Some(1)
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- parse_run_command_exit_matches_exit_cases_table stdout ----
thread 'parse_run_command_exit_matches_exit_cases_table' (19008) panicked at tests\step_decoder_steps_test.rs:1163:13:
assertion `left == right` failed: case header_both
  left: Ok(MissingExitCode)
 right: Ok(ExitCode(1))
failures:
    decode_steps_rule_g_new_formats_and_non_run_command
    parse_run_command_exit_matches_exit_cases_table
test result: FAILED. 24 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test step_decoder_steps_test`
```

### RUN-4402 — MUT-018 restored
- Время: 2026-11-14T08:14:54.493Z · длительность 9.6s
- HEAD: `d0ee630` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_steps_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4402.log` (sha256 ec417fc15faaa612)

```text
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
--- tail ---
test decode_steps_propagates_linking_errors_and_missing_payloads ... ok
test decode_steps_failed_read_does_not_break_neighbouring_steps ... ok
test decode_steps_exit_code_only_for_run_command ... ok
test decode_steps_final_response_copy_must_match ... ok
test decode_steps_real_read_of_missing_file_gives_error_text ... ok
test decode_steps_file_range_only_for_view_file ... ok
test decode_steps_rejects_duplicate_and_empty_model_fields ... ok
test decode_steps_returns_one_entry_per_step_in_order ... ok
test decode_steps_rejects_duplicate_result_fields ... ok
test decode_steps_result_carries_call_identity_and_status ... ok
test decode_steps_rule_g_new_formats_and_non_run_command ... ok
test decode_steps_summary_fallback_keeps_strict_structure_errors ... ok
test decode_steps_tool_result_text_sources ... ok
test decode_steps_tool_without_output_text_uses_summary ... ok
test decode_steps_wraps_wire_errors_in_model_and_result_fields ... ok
test parse_run_command_exit_cases ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test parse_run_command_exit_matches_exit_cases_table ... ok
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test parse_view_file_range_cases ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
```

### MUT-018 — итог: step_decoder: skip Completed At (d0ee630)
- HEAD: `d0ee630`
- blob: `14a02ae5ee4a89953af6fca542e03dab8934835d`
- Файл: `src-tauri/src/engine/step_decoder.rs` (sha256: bd37e9c1fb5d2f4c87d5389ad4fbd85ddc70ed1551317ed35283aa0e2fc09de0 · sha256 до/после: bd37e9c1fb5d / bd37e9c1fb5d)
- Мутация: `if line.starts_with(CREATED_AT_PREFIX) || line.starts_with(COMPLETED_AT_PREFIX) {` → `if line.starts_with(CREATED_AT_PREFIX) {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test step_decoder_steps_test`
- Прогоны: baseline RUN-4400 (exit 0) · mutant RUN-4401 (exit 101) · restored RUN-4402 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 26 failed)**

### MUT-019 — summaries: leap year rule (d0ee630) (начат)
### RUN-4403 — MUT-019 baseline
- Время: 2026-11-14T08:15:04.368Z · длительность 2.9s
- HEAD: `d0ee630` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test summaries_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4403.log` (sha256 2af9b2ae01dfc34d)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 2.53s
     Running tests\summaries_test.rs (src-tauri\target\debug\deps\summaries_test-7e036405316693be.exe)
running 8 tests
test parse_summary_time_valid_examples ... ok
test parse_summary_time_invalid_returns_none ... ok
test parse_workspace_uris_cases ... ok
test read_conversation_summaries_missing_file_returns_ok_none ... ok
test read_conversation_summaries_real_fixture_copy_unchanged_and_exact ... ok
test read_conversation_summaries_db_errors_include_original_path ... ok
test read_conversation_summaries_reads_uncheckpointed_wal_row ... ok
test read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-4404 — MUT-019 mutant
- Время: 2026-11-14T08:15:07.334Z · длительность 8.4s
- HEAD: `d0ee630` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test summaries_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4404.log` (sha256 2f03dfe2f2d8f290)

```text
test parse_summary_time_invalid_returns_none ... FAILED
thread 'parse_summary_time_invalid_returns_none' (9244) panicked at tests\summaries_test.rs:200:9:
test result: FAILED. 7 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test summaries_test`
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 8.07s
     Running tests\summaries_test.rs (src-tauri\target\debug\deps\summaries_test-7e036405316693be.exe)
running 8 tests
test parse_summary_time_valid_examples ... ok
test parse_workspace_uris_cases ... ok
test parse_summary_time_invalid_returns_none ... FAILED
test read_conversation_summaries_missing_file_returns_ok_none ... ok
test read_conversation_summaries_real_fixture_copy_unchanged_and_exact ... ok
test read_conversation_summaries_db_errors_include_original_path ... ok
test read_conversation_summaries_reads_uncheckpointed_wal_row ... ok
test read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows ... ok
failures:
---- parse_summary_time_invalid_returns_none stdout ----
thread 'parse_summary_time_invalid_returns_none' (9244) panicked at tests\summaries_test.rs:200:9:
assertion `left == right` failed: input: "1900-02-29 00:00:00+00:00"
  left: Some(-2203891200000)
 right: None
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    parse_summary_time_invalid_returns_none
test result: FAILED. 7 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test summaries_test`
```

### RUN-4405 — MUT-019 restored
- Время: 2026-11-14T08:15:15.791Z · длительность 8.6s
- HEAD: `d0ee630` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test summaries_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4405.log` (sha256 0a062e46b28bfb4f)

```text
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 8.24s
     Running tests\summaries_test.rs (src-tauri\target\debug\deps\summaries_test-7e036405316693be.exe)
running 8 tests
test parse_summary_time_valid_examples ... ok
test parse_summary_time_invalid_returns_none ... ok
test parse_workspace_uris_cases ... ok
test read_conversation_summaries_missing_file_returns_ok_none ... ok
test read_conversation_summaries_real_fixture_copy_unchanged_and_exact ... ok
test read_conversation_summaries_db_errors_include_original_path ... ok
test read_conversation_summaries_reads_uncheckpointed_wal_row ... ok
test read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### MUT-019 — итог: summaries: leap year rule (d0ee630)
- HEAD: `d0ee630`
- blob: `b3f2cdc6afd345b7321e6e254fb6c5d5a84e6335`
- Файл: `src-tauri/src/engine/summaries.rs` (sha256: 21421602d2e26159de8293daa5be5fe740cea8ebaa39e86adb4d9264aadf6899 · sha256 до/после: 21421602d2e2 / 21421602d2e2)
- Мутация: `(year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)` → `year % 4 == 0`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test summaries_test`
- Прогоны: baseline RUN-4403 (exit 0) · mutant RUN-4404 (exit 101) · restored RUN-4405 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 8 failed)**

### MUT-020 — session_ipc: first root wins (d0ee630) (начат)
### RUN-4406 — MUT-020 baseline
- Время: 2026-11-14T08:15:24.724Z · длительность 3.5s
- HEAD: `d0ee630` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4406.log` (sha256 63a68ddcd5bfe9ee)

```text
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
--- tail ---
test list_empty_roots_is_empty_not_error ... ok
test details_detects_database_identity_mismatch ... ok
test details_marks_orphan_with_parent_missing ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test list_missing_root_is_typed_error ... ok
test list_never_opens_databases ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test details_of_every_real_session_match_goldens ... ok
test list_real_six_sessions_matches_golden ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test list_with_real_summaries_populates_info_for_all_six_sessions ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... ok
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... ok
test list_across_two_roots_merges_summaries_first_root_wins ... ok
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
```

### RUN-4407 — MUT-020 mutant
- Время: 2026-11-14T08:15:28.320Z · длительность 9.5s
- HEAD: `d0ee630` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4407.log` (sha256 2ebb6b25977d4c46)

```text
test list_across_two_roots_merges_summaries_first_root_wins ... FAILED
thread 'list_across_two_roots_merges_summaries_first_root_wins' (23032) panicked at tests\session_ipc_test.rs:1045:5:
test result: FAILED. 31 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.62s
error: test failed, to rerun pass `--test session_ipc_test`
--- tail ---
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_with_real_summaries_populates_info_for_all_six_sessions ... ok
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... ok
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... ok
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
test list_across_two_roots_merges_summaries_first_root_wins ... FAILED
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
failures:
---- list_across_two_roots_merges_summaries_first_root_wins stdout ----
thread 'list_across_two_roots_merges_summaries_first_root_wins' (23032) panicked at tests\session_ipc_test.rs:1045:5:
assertion `left == right` failed
  left: "Shared from r2"
 right: "Shared from r1"
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    list_across_two_roots_merges_summaries_first_root_wins
test result: FAILED. 31 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.62s
error: test failed, to rerun pass `--test session_ipc_test`
```

### RUN-4408 — MUT-020 restored
- Время: 2026-11-14T08:15:37.887Z · длительность 9.3s
- HEAD: `d0ee630` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4408.log` (sha256 63a74a838c55e2dd)

```text
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
--- tail ---
test details_detects_database_identity_mismatch ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_missing_root_is_typed_error ... ok
test list_never_opens_databases ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test details_of_every_real_session_match_goldens ... ok
test list_real_six_sessions_matches_golden ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test list_with_real_summaries_populates_info_for_all_six_sessions ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... ok
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... ok
test list_across_two_roots_merges_summaries_first_root_wins ... ok
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
```

### MUT-020 — итог: session_ipc: first root wins (d0ee630)
- HEAD: `d0ee630`
- blob: `7e37c3f173cac7af69a7fd4f1cfb40696e5dd95e`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 6de0a160bd7a81f7e2f148106c819dd80d46974d62baf94639f146349ff62fc1 · sha256 до/после: 6de0a160bd7a / 6de0a160bd7a)
- Мутация: `summaries_by_id.entry(id).or_insert(info);` → `summaries_by_id.insert(id, info);`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Прогоны: baseline RUN-4406 (exit 0) · mutant RUN-4407 (exit 101) · restored RUN-4408 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 32 failed)**

### RUN-4409 — step 7.1 verify extra
- Время: 2026-11-14T08:16:28.756Z · длительность 0.8s
- HEAD: `5b5ecce` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 02096fe`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4409.log` (sha256 2164646bc37f9105)

```text
Задача 02096fe..5b5ecce · последний коммит с кодом d0ee630
✔ Роли (check_roles): ROLES OK, 8 коммитов
✔ Красный гейт [UNIT]: RUN-4326 на 7cb2fc2: exit 1, 2509 passed, 25 failed
✔ Красный гейт [RUST]: RUN-4325 на 7cb2fc2: exit 101, 274 passed, 18 failed
✔ Зелёный гейт [UNIT]: RUN-4395 на d0ee630: 2536 passed, 0 failed
✔ Зелёный гейт [RUST]: RUN-4396 на d0ee630: 295 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-4391 на d0ee630: exit 0
✔ Обязательная команда «npm run build»: RUN-4392 на d0ee630: exit 0
✔ Обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check»: RUN-4393 на d0ee630: exit 0
✔ Обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings»: RUN-4394 на d0ee630: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-4395 на d0ee630: 2536 passed, 0 failed
✔ Capture [RUST_RESULTS.md]: RUN-4396 на d0ee630: 295 passed, 0 failed
✔ Мутации [src-tauri/src/engine/step_decoder.rs]: MUT-005, MUT-006, MUT-007, MUT-008 (4/4 разных KILLED на текущей версии, на d0ee630: MUT-018)
✔ Мутации [src-tauri/src/engine/summaries.rs]: MUT-009, MUT-010, MUT-011, MUT-012 (4/4 разных KILLED на текущей версии, на d0ee630: MUT-019)
✔ Мутации [src-tauri/src/interfaces/session_ipc.rs]: MUT-013, MUT-014, MUT-015, MUT-016 (4/4 разных KILLED на текущей версии, на d0ee630: MUT-020)
✔ Мутации [src/analysis/audit.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4 разных KILLED на текущей версии, на d0ee630: MUT-017)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 84
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
~ мутации для src-tauri/src/engine/db_reader.rs не требуются по трейлеру Mutation-Exempt: изменена только видимость pub(crate) — аудитор проверяет обоснование
~ мутации для src-tauri/src/engine/mod.rs не требуются по трейлеру Mutation-Exempt: только объявление модуля summaries — аудитор проверяет обоснование
~ мутации для src/types/sessions.ts не требуются по трейлеру Mutation-Exempt: только удаление заглушки CONTRACT-STUB и типы ConversationInfo/info — аудитор проверяет обоснование
TASK DONE
```

