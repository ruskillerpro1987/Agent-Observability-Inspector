# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-14T21:23:07.666Z, HEAD `a8a54aa`

### RUN-4630 — step 9.1 baseline cargo test
- Время: 2026-11-14T21:24:20.222Z · длительность 19.4s
- HEAD: `a8a54aa` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 2
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4630.log` (sha256 f23bce018166fce4)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.74s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.42s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.52s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
     Running tests\telemetry_extra_test.rs (src-tauri\target\debug\deps\telemetry_extra_test-baaebf1fa2b6cb75.exe)
running 5 tests
test e2_compaction_by_cache_ttl_reason_1_is_listed ... ok
test e3_cache_write_and_all_usage_fields_are_summed_in_totals_and_models ... ok
test e4_unknown_fields_of_every_wire_type_are_skipped_on_all_levels ... ok
test e5_json_field_names_match_ts_types ... ok
test e1_retries_nonzero_is_read_from_field_14 ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t3_step_indices_packed_and_unpacked ... ok
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t5_model_identity_label_all_four_cases ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-4631 — step 9.1 baseline npm test
- Время: 2026-11-14T21:25:14.724Z · длительность 110.9s
- HEAD: `a8a54aa` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 2
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4631.log` (sha256 afc3831919acee14)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  312ms
 Test Files  146 passed (146)
      Tests  2661 passed (2661)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  7447ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1153ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  8500ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  7747ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6689ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3514ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3509ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1219ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1040ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  4011ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3950ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4109ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  709ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  770ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  736ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  755ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  761ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  757ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  582ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  694ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  348ms
 Test Files  146 passed (146)
      Tests  2661 passed (2661)
   Start at  22:25:15
   Duration  109.81s (transform 5.83s, setup 0ms, collect 38.06s, tests 318.62s, environment 133.10s, prepare 28.01s)
```

### RUN-4632 — step 9.1 compile cargo test --no-run
- Время: 2026-11-14T21:30:06.279Z · длительность 29.1s
- HEAD: `a8a54aa` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 4
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4632.log` (sha256 531fd64ce90fd273)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 28.98s
  Executable unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-b9862593920da487.exe)
  Executable unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-7bf08d0d5d06b9a0.exe)
  Executable unittests src\bin\aoi_dump.rs (src-tauri\target\debug\deps\aoi_dump-388a1bd15e17257c.exe)
  Executable tests\aoi_dump_test.rs (src-tauri\target\debug\deps\aoi_dump_test-83ce322e3a7d7d79.exe)
  Executable tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-254e44c362b317ad.exe)
  Executable tests\discovery_test.rs (src-tauri\target\debug\deps\discovery_test-8e599ea7c9658a54.exe)
  Executable tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-7e0be563b5e55bc9.exe)
  Executable tests\extras_decoder_test.rs (src-tauri\target\debug\deps\extras_decoder_test-f9ba85351662f44d.exe)
  Executable tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-69e91e185d9bacfa.exe)
  Executable tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-ee490e6c13b61041.exe)
  Executable tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-8acbf97376cbd5c5.exe)
  Executable tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-49088b98c32b096a.exe)
  Executable tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-3fc83422ad76c740.exe)
  Executable tests\session_ipc_test.rs (src-tauri\target\debug\deps\session_ipc_test-d58fdcb735b0b20d.exe)
  Executable tests\step71_extra_test.rs (src-tauri\target\debug\deps\step71_extra_test-444cced59b44e39c.exe)
  Executable tests\step_72a_prompt_test.rs (src-tauri\target\debug\deps\step_72a_prompt_test-8da8565d2f97deca.exe)
  Executable tests\step_decoder_collision_test.rs (src-tauri\target\debug\deps\step_decoder_collision_test-974fc253069ffbc0.exe)
  Executable tests\step_decoder_steps_test.rs (src-tauri\target\debug\deps\step_decoder_steps_test-64ae5dd84c30e30f.exe)
  Executable tests\step_decoder_test.rs (src-tauri\target\debug\deps\step_decoder_test-0ad657f59999f838.exe)
  Executable tests\summaries_extra_test.rs (src-tauri\target\debug\deps\summaries_extra_test-10dcd70ad77cab50.exe)
  Executable tests\summaries_test.rs (src-tauri\target\debug\deps\summaries_test-7e036405316693be.exe)
  Executable tests\telemetry_extra_test.rs (src-tauri\target\debug\deps\telemetry_extra_test-baaebf1fa2b6cb75.exe)
  Executable tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
```

### RUN-4633 — step 9.1 cargo fmt check
- Время: 2026-11-14T21:30:38.495Z · длительность 0.6s
- HEAD: `a8a54aa` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 4
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4633.log` (sha256 7e4cdc85b0c71abc)

```text
             15,
Diff in \\?\F:\AI\Antigravity\src-tauri\tests\extras_decoder_test.rs:1611:
                 enc_var(148, 1),
                 enc_var(93, 1),
                 enc_var(140, 1),
-                enc_len(140, &cat(&[enc_var(1, 1), enc_len(2, b"x"), enc_var(55, 1)])),
+                enc_len(
+                    140,
+                    &cat(&[enc_var(1, 1), enc_len(2, b"x"), enc_var(55, 1)]),
+                ),
             ])),
         ),
     ];
Diff in \\?\F:\AI\Antigravity\src-tauri\tests\extras_decoder_test.rs:1750:
     for id in std::iter::once(PARENT).chain(SUBS.iter().copied()) {
         let filename = format!("{id}.db");
         let copy_path = tmp.path().join(&filename);
-        fs::copy(fixtures_dir().join("antigravity").join(&filename), &copy_path).unwrap();
+        fs::copy(
+            fixtures_dir().join("antigravity").join(&filename),
+            &copy_path,
+        )
+        .unwrap();
         let dto = open_session_db_from_path(copy_path.to_str().unwrap())
             .unwrap_or_else(|e| panic!("open {filename}: {e:?}"));
```

### RUN-4634 — step 9.1 cargo fmt check after rustfmt
- Время: 2026-11-14T21:30:45.928Z · длительность 0.4s
- HEAD: `a8a54aa` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 4
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4634.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-4635 — step 9.1 tester red cargo test
- Время: 2026-11-14T21:30:49.435Z · длительность 10.2s
- HEAD: `a8a54aa` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 4
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4635.log` (sha256 b03dcd13fa0819b5)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.58s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test p3_rule_m_114_4_required_empty_utf8_and_title ... FAILED
test p3_rule_m_null_and_missing_or_broken_114 ... FAILED
test p3_rule_m_task_call_links_and_empty_or_duplicate ... FAILED
test p3_rule_m_114_field_errors_and_duplicates ... FAILED
test p3_rule_m_message_kind_branches ... FAILED
test p3_rule_m_task_outcome_and_exit_code ... FAILED
test p4_rule_c_type_23_checkpoint_and_errors ... FAILED
test p4_rule_n_type_17_notice_and_errors ... FAILED
test p5_rule_u_message_kind_count_first_idx_and_sorting ... FAILED
test p5_rule_u_known_and_unknown_top_and_nested_fields ... FAILED
test p5_rule_u_unknown_step_type_and_non_extra_steps_empty ... FAILED
test p1_each_extras_row_matches_expect_and_has_empty_unknown ... FAILED
test p2_all_14_rows_together_preserve_order_per_list ... FAILED
test p6_open_session_db_from_path_matches_extras_golden ... FAILED
test p6_load_session_details_from_roots_matches_open_by_path_extras ... FAILED
thread 'p3_rule_m_114_4_required_empty_utf8_and_title' (15372) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p3_rule_m_null_and_missing_or_broken_114' (16244) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p3_rule_m_task_call_links_and_empty_or_duplicate' (1144) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p3_rule_m_114_field_errors_and_duplicates' (12128) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p3_rule_m_message_kind_branches' (24544) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p3_rule_m_task_outcome_and_exit_code' (22676) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p4_rule_c_type_23_checkpoint_and_errors' (18912) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p4_rule_n_type_17_notice_and_errors' (18548) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p5_rule_u_message_kind_count_first_idx_and_sorting' (9628) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p5_rule_u_known_and_unknown_top_and_nested_fields' (2836) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p5_rule_u_unknown_step_type_and_non_extra_steps_empty' (22156) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p1_each_extras_row_matches_expect_and_has_empty_unknown' (17844) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p2_all_14_rows_together_preserve_order_per_list' (19204) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p6_open_session_db_from_path_matches_extras_golden' (25476) panicked at tests\extras_decoder_test.rs:1772:9:
thread 'p6_load_session_details_from_roots_matches_open_by_path_extras' (5200) panicked at tests\extras_decoder_test.rs:1821:9:
test result: FAILED. 0 passed; 15 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test extras_decoder_test`
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.21s
test o6_json_shape_has_exact_keys_and_roundtrips ... FAILED
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... FAILED
thread 'o6_json_shape_has_exact_keys_and_roundtrips' (11504) panicked at tests\open_db_test.rs:229:5:
thread 'o2_opened_file_has_no_parent_info_even_for_a_subagent' (11812) panicked at tests\open_db_test.rs:160:9:
test result: FAILED. 12 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test open_db_test`
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.58s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test e1_retries_nonzero_is_read_from_field_14 ... ok
test e3_cache_write_and_all_usage_fields_are_summed_in_totals_and_models ... ok
test e2_compaction_by_cache_ttl_reason_1_is_listed ... ok
test e4_unknown_fields_of_every_wire_type_are_skipped_on_all_levels ... ok
test e5_json_field_names_match_ts_types ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t3_step_indices_packed_and_unpacked ... ok
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t5_model_identity_label_all_four_cases ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: 2 targets failed:
    `--test extras_decoder_test`
    `--test open_db_test`
```

### RUN-4636 — step 9.1 step0 red cargo test
- Время: 2026-11-14T21:54:47.466Z · длительность 6.4s
- HEAD: `a8a54aa` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 5
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4636.log` (sha256 d3799c30ee02d8d4)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.58s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test p3_rule_m_task_call_links_and_empty_or_duplicate ... FAILED
test p3_rule_m_message_kind_branches ... FAILED
test p3_rule_m_114_field_errors_and_duplicates ... FAILED
test p3_rule_m_task_outcome_and_exit_code ... FAILED
test p3_rule_m_null_and_missing_or_broken_114 ... FAILED
test p3_rule_m_114_4_required_empty_utf8_and_title ... FAILED
test p4_rule_c_type_23_checkpoint_and_errors ... FAILED
test p4_rule_n_type_17_notice_and_errors ... FAILED
test p5_rule_u_known_and_unknown_top_and_nested_fields ... FAILED
test p5_rule_u_message_kind_count_first_idx_and_sorting ... FAILED
test p5_rule_u_unknown_step_type_and_non_extra_steps_empty ... FAILED
test p1_each_extras_row_matches_expect_and_has_empty_unknown ... FAILED
test p2_all_14_rows_together_preserve_order_per_list ... FAILED
test p6_open_session_db_from_path_matches_extras_golden ... FAILED
test p6_load_session_details_from_roots_matches_open_by_path_extras ... FAILED
thread 'p3_rule_m_task_call_links_and_empty_or_duplicate' (24156) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p3_rule_m_message_kind_branches' (23736) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p3_rule_m_114_field_errors_and_duplicates' (11620) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p3_rule_m_task_outcome_and_exit_code' (20908) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p3_rule_m_null_and_missing_or_broken_114' (15240) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p3_rule_m_114_4_required_empty_utf8_and_title' (19716) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p4_rule_c_type_23_checkpoint_and_errors' (25236) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p4_rule_n_type_17_notice_and_errors' (23248) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p5_rule_u_known_and_unknown_top_and_nested_fields' (10016) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p5_rule_u_message_kind_count_first_idx_and_sorting' (24128) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p5_rule_u_unknown_step_type_and_non_extra_steps_empty' (11504) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p1_each_extras_row_matches_expect_and_has_empty_unknown' (19512) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p2_all_14_rows_together_preserve_order_per_list' (17284) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p6_open_session_db_from_path_matches_extras_golden' (15372) panicked at tests\extras_decoder_test.rs:1773:9:
thread 'p6_load_session_details_from_roots_matches_open_by_path_extras' (17260) panicked at tests\extras_decoder_test.rs:1822:9:
test result: FAILED. 0 passed; 15 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
error: test failed, to rerun pass `--test extras_decoder_test`
test x1_unknown_step_type_fields_are_not_checked ... FAILED
test x2_parent_from_file_and_identity_error_code ... FAILED
test x3_extras_error_is_not_swallowed_in_both_paths ... FAILED
thread 'x1_unknown_step_type_fields_are_not_checked' (19880) panicked at src\engine\extras_decoder.rs:76:5:
thread 'x2_parent_from_file_and_identity_error_code' (7808) panicked at tests\extras_extra_test.rs:123:5:
thread 'x3_extras_error_is_not_swallowed_in_both_paths' (4888) panicked at tests\extras_extra_test.rs:145:50:
test result: FAILED. 0 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test extras_extra_test`
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... FAILED
test o6_json_shape_has_exact_keys_and_roundtrips ... FAILED
thread 'o2_opened_file_has_no_parent_info_even_for_a_subagent' (24472) panicked at tests\open_db_test.rs:160:9:
thread 'o6_json_shape_has_exact_keys_and_roundtrips' (18252) panicked at tests\open_db_test.rs:229:5:
test result: FAILED. 12 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
error: test failed, to rerun pass `--test open_db_test`
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
test e3_cache_write_and_all_usage_fields_are_summed_in_totals_and_models ... ok
test e2_compaction_by_cache_ttl_reason_1_is_listed ... ok
test e4_unknown_fields_of_every_wire_type_are_skipped_on_all_levels ... ok
test e5_json_field_names_match_ts_types ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t5_model_identity_label_all_four_cases ... ok
test t3_step_indices_packed_and_unpacked ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: 3 targets failed:
    `--test extras_decoder_test`
    `--test extras_extra_test`
    `--test open_db_test`
```

### RUN-4637 — step 9.1 red cargo test
- Время: 2026-11-14T21:55:15.143Z · длительность 3.1s
- HEAD: `4db1bde` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4637.log` (sha256 9765ec5f11e9974b)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.57s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test p3_rule_m_114_field_errors_and_duplicates ... FAILED
test p3_rule_m_message_kind_branches ... FAILED
test p3_rule_m_null_and_missing_or_broken_114 ... FAILED
test p3_rule_m_114_4_required_empty_utf8_and_title ... FAILED
test p3_rule_m_task_call_links_and_empty_or_duplicate ... FAILED
test p3_rule_m_task_outcome_and_exit_code ... FAILED
test p4_rule_c_type_23_checkpoint_and_errors ... FAILED
test p4_rule_n_type_17_notice_and_errors ... FAILED
test p5_rule_u_known_and_unknown_top_and_nested_fields ... FAILED
test p5_rule_u_message_kind_count_first_idx_and_sorting ... FAILED
test p5_rule_u_unknown_step_type_and_non_extra_steps_empty ... FAILED
test p1_each_extras_row_matches_expect_and_has_empty_unknown ... FAILED
test p2_all_14_rows_together_preserve_order_per_list ... FAILED
test p6_open_session_db_from_path_matches_extras_golden ... FAILED
test p6_load_session_details_from_roots_matches_open_by_path_extras ... FAILED
thread 'p3_rule_m_114_field_errors_and_duplicates' (6044) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p3_rule_m_message_kind_branches' (23032) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p3_rule_m_null_and_missing_or_broken_114' (3332) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p3_rule_m_114_4_required_empty_utf8_and_title' (13204) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p3_rule_m_task_call_links_and_empty_or_duplicate' (3976) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p3_rule_m_task_outcome_and_exit_code' (16980) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p4_rule_c_type_23_checkpoint_and_errors' (23388) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p4_rule_n_type_17_notice_and_errors' (14480) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p5_rule_u_known_and_unknown_top_and_nested_fields' (18580) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p5_rule_u_message_kind_count_first_idx_and_sorting' (20588) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p5_rule_u_unknown_step_type_and_non_extra_steps_empty' (12700) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p1_each_extras_row_matches_expect_and_has_empty_unknown' (25424) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p2_all_14_rows_together_preserve_order_per_list' (6132) panicked at src\engine\extras_decoder.rs:76:5:
thread 'p6_open_session_db_from_path_matches_extras_golden' (2812) panicked at tests\extras_decoder_test.rs:1773:9:
thread 'p6_load_session_details_from_roots_matches_open_by_path_extras' (17204) panicked at tests\extras_decoder_test.rs:1822:9:
test result: FAILED. 0 passed; 15 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
error: test failed, to rerun pass `--test extras_decoder_test`
test x1_unknown_step_type_fields_are_not_checked ... FAILED
test x2_parent_from_file_and_identity_error_code ... FAILED
test x3_extras_error_is_not_swallowed_in_both_paths ... FAILED
thread 'x1_unknown_step_type_fields_are_not_checked' (20772) panicked at src\engine\extras_decoder.rs:76:5:
thread 'x2_parent_from_file_and_identity_error_code' (19476) panicked at tests\extras_extra_test.rs:123:5:
thread 'x3_extras_error_is_not_swallowed_in_both_paths' (25244) panicked at tests\extras_extra_test.rs:145:50:
test result: FAILED. 0 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test extras_extra_test`
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... FAILED
test o6_json_shape_has_exact_keys_and_roundtrips ... FAILED
thread 'o2_opened_file_has_no_parent_info_even_for_a_subagent' (2980) panicked at tests\open_db_test.rs:160:9:
thread 'o6_json_shape_has_exact_keys_and_roundtrips' (16956) panicked at tests\open_db_test.rs:229:5:
test result: FAILED. 12 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
error: test failed, to rerun pass `--test open_db_test`
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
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
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: 3 targets failed:
    `--test extras_decoder_test`
    `--test extras_extra_test`
    `--test open_db_test`
```

### RUN-4638 — step 9.1 pre-commit fmt check
- Время: 2026-11-14T21:56:31.380Z · длительность 0.6s
- HEAD: `4db1bde` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4638.log` (sha256 b8883978bbaf35c9)

```text
+                        })?),
+                        None => None,
+                    },
+                    17 | 23 => {
+                        let buf = step.step_payload.as_deref().ok_or(
+                            StepDecoderError::MissingStepPayload {
+                                step_idx: step.idx,
+                                step_type: step.step_type,
+                            },
+                        )?;
+                        Some(
+                            WireMessage::parse(buf).map_err(|source| StepDecoderError::Wire {
+                                step_idx: step.idx,
+                                context: CTX_STEP_PAYLOAD,
+                                source,
+                            })?,
+                        )
+                    }
+                    _ => step
+                        .step_payload
+                        .as_deref()
+                        .and_then(|buf| WireMessage::parse(buf).ok()),
+                };
             match step.step_type {
                 101 => {
```

### RUN-4639 — step 9.1 pre-commit fmt check
- Время: 2026-11-14T21:56:42.458Z · длительность 0.4s
- HEAD: `4db1bde` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4639.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-4640 — step 9.1 pre-commit clippy
- Время: 2026-11-14T21:56:43.075Z · длительность 10.6s
- HEAD: `4db1bde` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4640.log` (sha256 5d67d5890c70c315)

```text
error: unnecessary use of `clone` to create a slice from a reference
error: could not compile `antigravity-inspector` (test "extras_extra_test") due to 1 previous error
--- tail ---
    Blocking waiting for file lock on package cache
    Blocking waiting for file lock on package cache
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
error: unnecessary use of `clone` to create a slice from a reference
   --> tests\extras_extra_test.rs:148:47
    |
148 |     let err = load_session_details_from_roots(&[dir.0.clone()], id).expect_err("roots must fail");
    |                                               ^^^^^^^^^^^^^^^^ help: try: `std::slice::from_ref(&dir.0)`
    |
    = help: for further information visit https://rust-lang.github.io/rust-clippy/rust-1.97.0/index.html#cloned_ref_to_slice_refs
    = note: `-D clippy::cloned-ref-to-slice-refs` implied by `-D warnings`
    = help: to override `-D warnings` add `#[allow(clippy::cloned_ref_to_slice_refs)]`
error: could not compile `antigravity-inspector` (test "extras_extra_test") due to 1 previous error
warning: build failed, waiting for other jobs to finish...
```

### RUN-4641 — step 9.1 pre-commit cargo test
- Время: 2026-11-14T21:56:53.891Z · длительность 42.3s
- HEAD: `4db1bde` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4641.log` (sha256 ec5feed79897d856)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.59s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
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
test e1_retries_nonzero_is_read_from_field_14 ... ok
test e4_unknown_fields_of_every_wire_type_are_skipped_on_all_levels ... ok
test e5_json_field_names_match_ts_types ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t3_step_indices_packed_and_unpacked ... ok
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t5_model_identity_label_all_four_cases ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-4642 — step 9.1 clippy lib and bins
- Время: 2026-11-14T21:57:46.749Z · длительность 0.8s
- HEAD: `4db1bde` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --lib --bins -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4642.log` (sha256 92436651580b7669)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.63s
```

### RUN-4643 — step 9.1 F fmt check
- Время: 2026-11-14T22:00:45.881Z · длительность 0.5s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4643.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-4644 — step 9.1 F clippy
- Время: 2026-11-14T22:00:46.526Z · длительность 2.2s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4644.log` (sha256 d23da475227802f1)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 2.07s
```

### RUN-4645 — step 9.1 F typecheck
- Время: 2026-11-14T22:00:48.865Z · длительность 5.6s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4645.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-4646 — step 9.1 F build
- Время: 2026-11-14T22:00:54.637Z · длительность 8.4s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4646.log` (sha256 f3ed82a589f56236)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 88 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:   0.28 kB
dist/assets/index-fSyO3CGb.css    6.08 kB │ gzip:   1.59 kB
dist/assets/index-DTq-oUtR.js   425.88 kB │ gzip: 133.39 kB
✓ built in 1.83s
```

### RUN-4647 — step 9.1 F cargo test
- Время: 2026-11-14T22:01:03.188Z · длительность 5.3s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4647.log` (sha256 7595820d0ff8d238)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.62s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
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
test t5_model_identity_label_all_four_cases ... ok
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t3_step_indices_packed_and_unpacked ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-4648 — capture UNIT_RESULTS.md
- Время: 2026-11-14T22:01:13.749Z · длительность 117.7s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4648.log` (sha256 54f0a16a6530a805)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  337ms
 Test Files  146 passed (146)
      Tests  2661 passed (2661)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  7502ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1328ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  9733ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  8757ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  7618ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  4114ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3676ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1382ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1043ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3982ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4009ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4112ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  667ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  734ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  743ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  745ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  805ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  734ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  580ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  642ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  367ms
 Test Files  146 passed (146)
      Tests  2661 passed (2661)
   Start at  23:01:15
   Duration  116.22s (transform 6.14s, setup 0ms, collect 40.94s, tests 336.11s, environment 150.00s, prepare 29.65s)
```

### RUN-4649 — capture RUST_RESULTS.md
- Время: 2026-11-14T22:03:11.541Z · длительность 3.5s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4649.log` (sha256 a20e8fd48e0061b5)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.58s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
     Running tests\telemetry_extra_test.rs (src-tauri\target\debug\deps\telemetry_extra_test-baaebf1fa2b6cb75.exe)
running 5 tests
test e1_retries_nonzero_is_read_from_field_14 ... ok
test e3_cache_write_and_all_usage_fields_are_summed_in_totals_and_models ... ok
test e4_unknown_fields_of_every_wire_type_are_skipped_on_all_levels ... ok
test e2_compaction_by_cache_ttl_reason_1_is_listed ... ok
test e5_json_field_names_match_ts_types ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t3_step_indices_packed_and_unpacked ... ok
test t5_model_identity_label_all_four_cases ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-001 — extras_decoder: empty string guard (начат)
### RUN-4650 — MUT-001 baseline
- Время: 2026-11-14T22:03:34.617Z · длительность 0.6s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test extras_decoder_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4650.log` (sha256 6ca2c4fbf24e7eb4)

```text
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.43s
     Running tests\extras_decoder_test.rs (src-tauri\target\debug\deps\extras_decoder_test-f9ba85351662f44d.exe)
running 15 tests
test p3_rule_m_114_field_errors_and_duplicates ... ok
test p3_rule_m_null_and_missing_or_broken_114 ... ok
test p3_rule_m_message_kind_branches ... ok
test p3_rule_m_114_4_required_empty_utf8_and_title ... ok
test p4_rule_c_type_23_checkpoint_and_errors ... ok
test p4_rule_n_type_17_notice_and_errors ... ok
test p3_rule_m_task_call_links_and_empty_or_duplicate ... ok
test p5_rule_u_unknown_step_type_and_non_extra_steps_empty ... ok
test p5_rule_u_message_kind_count_first_idx_and_sorting ... ok
test p5_rule_u_known_and_unknown_top_and_nested_fields ... ok
test p3_rule_m_task_outcome_and_exit_code ... ok
test p2_all_14_rows_together_preserve_order_per_list ... ok
test p1_each_extras_row_matches_expect_and_has_empty_unknown ... ok
test p6_open_session_db_from_path_matches_extras_golden ... ok
test p6_load_session_details_from_roots_matches_open_by_path_extras ... ok
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
```

### RUN-4651 — MUT-001 mutant
- Время: 2026-11-14T22:03:35.307Z · длительность 8.4s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test extras_decoder_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4651.log` (sha256 ecbd6c4119c06bd0)

```text
test p4_rule_n_type_17_notice_and_errors ... FAILED
test p4_rule_c_type_23_checkpoint_and_errors ... FAILED
test p3_rule_m_114_4_required_empty_utf8_and_title ... FAILED
thread 'p4_rule_n_type_17_notice_and_errors' (24820) panicked at tests\extras_decoder_test.rs:1289:5:
thread 'p4_rule_c_type_23_checkpoint_and_errors' (6176) panicked at tests\extras_decoder_test.rs:1404:5:
thread 'p3_rule_m_114_4_required_empty_utf8_and_title' (2332) panicked at tests\extras_decoder_test.rs:550:5:
test result: FAILED. 12 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
error: test failed, to rerun pass `--test extras_decoder_test`
--- tail ---
test p6_open_session_db_from_path_matches_extras_golden ... ok
test p6_load_session_details_from_roots_matches_open_by_path_extras ... ok
failures:
---- p4_rule_n_type_17_notice_and_errors stdout ----
thread 'p4_rule_n_type_17_notice_and_errors' (24820) panicked at tests\extras_decoder_test.rs:1289:5:
assertion `left == right` failed
  left: Ok(SessionExtras { messages: [], notices: [SystemNoticeInfo { step_idx: 108, text: "" }], checkpoints: [], decode_report: DecodeReport { unknown: [] } })
 right: Err(EmptyStringField { step_idx: 108, context: ".24.3", field_number: 2 })
---- p4_rule_c_type_23_checkpoint_and_errors stdout ----
thread 'p4_rule_c_type_23_checkpoint_and_errors' (6176) panicked at tests\extras_decoder_test.rs:1404:5:
assertion `left == right` failed
  left: Ok(SessionExtras { messages: [], notices: [], checkpoints: [CheckpointInfo { step_idx: 206, summary: "" }], decode_report: DecodeReport { unknown: [] } })
 right: Err(EmptyStringField { step_idx: 206, context: ".30", field_number: 5 })
---- p3_rule_m_114_4_required_empty_utf8_and_title stdout ----
thread 'p3_rule_m_114_4_required_empty_utf8_and_title' (2332) panicked at tests\extras_decoder_test.rs:550:5:
assertion `left == right` failed
  left: Ok(SessionExtras { messages: [IncomingMessageInfo { step_idx: 33, kind: Other(""), sender: Some("s"), recipient: Some(""), title: None, content: "c", task: None }], notices: [], checkpoints: [], decode_report: DecodeReport { unknown: [UnknownItem { what: "message kind \"\"", count: 1, first_step_idx: 33 }] } })
 right: Err(EmptyStringField { step_idx: 33, context: ".114.4", field_number: 2 })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    p3_rule_m_114_4_required_empty_utf8_and_title
    p4_rule_c_type_23_checkpoint_and_errors
    p4_rule_n_type_17_notice_and_errors
test result: FAILED. 12 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
error: test failed, to rerun pass `--test extras_decoder_test`
```

### RUN-4652 — MUT-001 restored
- Время: 2026-11-14T22:03:43.768Z · длительность 8.6s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test extras_decoder_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4652.log` (sha256 abc5a61c33a5ba97)

```text
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 8.19s
     Running tests\extras_decoder_test.rs (src-tauri\target\debug\deps\extras_decoder_test-f9ba85351662f44d.exe)
running 15 tests
test p3_rule_m_114_field_errors_and_duplicates ... ok
test p3_rule_m_null_and_missing_or_broken_114 ... ok
test p3_rule_m_114_4_required_empty_utf8_and_title ... ok
test p4_rule_c_type_23_checkpoint_and_errors ... ok
test p3_rule_m_task_call_links_and_empty_or_duplicate ... ok
test p3_rule_m_message_kind_branches ... ok
test p4_rule_n_type_17_notice_and_errors ... ok
test p5_rule_u_unknown_step_type_and_non_extra_steps_empty ... ok
test p5_rule_u_known_and_unknown_top_and_nested_fields ... ok
test p5_rule_u_message_kind_count_first_idx_and_sorting ... ok
test p3_rule_m_task_outcome_and_exit_code ... ok
test p2_all_14_rows_together_preserve_order_per_list ... ok
test p1_each_extras_row_matches_expect_and_has_empty_unknown ... ok
test p6_open_session_db_from_path_matches_extras_golden ... ok
test p6_load_session_details_from_roots_matches_open_by_path_extras ... ok
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
```

### MUT-001 — итог: extras_decoder: empty string guard
- HEAD: `455f585`
- blob: `19502f18b71b30653e152ee89113788cb4607900`
- Файл: `src-tauri/src/engine/extras_decoder.rs` (sha256: 2974e9969966613a202e56d7b7647865bc7294b7021e400df338c3d59b432492 · sha256 до/после: 2974e9969966 / 2974e9969966)
- Мутация: `if text.is_empty()` → `if false`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test extras_decoder_test`
- Прогоны: baseline RUN-4650 (exit 0) · mutant RUN-4651 (exit 101) · restored RUN-4652 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 15 failed)**

### MUT-002 — extras_decoder: canceled task exit_code (начат)
### RUN-4653 — MUT-002 baseline
- Время: 2026-11-14T22:03:52.632Z · длительность 0.7s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test extras_decoder_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4653.log` (sha256 7330b84b0fcdb505)

```text
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.46s
     Running tests\extras_decoder_test.rs (src-tauri\target\debug\deps\extras_decoder_test-f9ba85351662f44d.exe)
running 15 tests
test p3_rule_m_114_field_errors_and_duplicates ... ok
test p3_rule_m_114_4_required_empty_utf8_and_title ... ok
test p3_rule_m_null_and_missing_or_broken_114 ... ok
test p3_rule_m_task_call_links_and_empty_or_duplicate ... ok
test p3_rule_m_message_kind_branches ... ok
test p4_rule_c_type_23_checkpoint_and_errors ... ok
test p5_rule_u_unknown_step_type_and_non_extra_steps_empty ... ok
test p4_rule_n_type_17_notice_and_errors ... ok
test p5_rule_u_known_and_unknown_top_and_nested_fields ... ok
test p5_rule_u_message_kind_count_first_idx_and_sorting ... ok
test p3_rule_m_task_outcome_and_exit_code ... ok
test p2_all_14_rows_together_preserve_order_per_list ... ok
test p1_each_extras_row_matches_expect_and_has_empty_unknown ... ok
test p6_open_session_db_from_path_matches_extras_golden ... ok
test p6_load_session_details_from_roots_matches_open_by_path_extras ... ok
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
```

### RUN-4654 — MUT-002 mutant
- Время: 2026-11-14T22:03:53.425Z · длительность 8.7s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test extras_decoder_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4654.log` (sha256 5c4891afdfc3eb65)

```text
test p3_rule_m_task_outcome_and_exit_code ... FAILED
thread 'p3_rule_m_task_outcome_and_exit_code' (18892) panicked at tests\extras_decoder_test.rs:1027:5:
test result: FAILED. 14 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
error: test failed, to rerun pass `--test extras_decoder_test`
--- tail ---
test p3_rule_m_null_and_missing_or_broken_114 ... ok
test p3_rule_m_114_4_required_empty_utf8_and_title ... ok
test p3_rule_m_message_kind_branches ... ok
test p4_rule_c_type_23_checkpoint_and_errors ... ok
test p3_rule_m_task_outcome_and_exit_code ... FAILED
test p3_rule_m_task_call_links_and_empty_or_duplicate ... ok
test p4_rule_n_type_17_notice_and_errors ... ok
test p5_rule_u_unknown_step_type_and_non_extra_steps_empty ... ok
test p5_rule_u_message_kind_count_first_idx_and_sorting ... ok
test p5_rule_u_known_and_unknown_top_and_nested_fields ... ok
test p2_all_14_rows_together_preserve_order_per_list ... ok
test p1_each_extras_row_matches_expect_and_has_empty_unknown ... ok
test p6_open_session_db_from_path_matches_extras_golden ... ok
test p6_load_session_details_from_roots_matches_open_by_path_extras ... ok
failures:
---- p3_rule_m_task_outcome_and_exit_code stdout ----
thread 'p3_rule_m_task_outcome_and_exit_code' (18892) panicked at tests\extras_decoder_test.rs:1027:5:
assertion `left == right` failed
  left: Some(TaskInfo { task_id: Some("t-can"), outcome: Canceled, call_id: Some("call-rc"), tool_name: Some("run_command"), exit_code: None })
 right: Some(TaskInfo { task_id: Some("t-can"), outcome: Canceled, call_id: Some("call-rc"), tool_name: Some("run_command"), exit_code: Some(2) })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    p3_rule_m_task_outcome_and_exit_code
test result: FAILED. 14 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
error: test failed, to rerun pass `--test extras_decoder_test`
```

### RUN-4655 — MUT-002 restored
- Время: 2026-11-14T22:04:02.158Z · длительность 8.4s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test extras_decoder_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4655.log` (sha256 448e03535d0ca075)

```text
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.94s
     Running tests\extras_decoder_test.rs (src-tauri\target\debug\deps\extras_decoder_test-f9ba85351662f44d.exe)
running 15 tests
test p3_rule_m_114_field_errors_and_duplicates ... ok
test p3_rule_m_null_and_missing_or_broken_114 ... ok
test p3_rule_m_message_kind_branches ... ok
test p3_rule_m_114_4_required_empty_utf8_and_title ... ok
test p4_rule_c_type_23_checkpoint_and_errors ... ok
test p3_rule_m_task_call_links_and_empty_or_duplicate ... ok
test p4_rule_n_type_17_notice_and_errors ... ok
test p5_rule_u_unknown_step_type_and_non_extra_steps_empty ... ok
test p5_rule_u_message_kind_count_first_idx_and_sorting ... ok
test p5_rule_u_known_and_unknown_top_and_nested_fields ... ok
test p3_rule_m_task_outcome_and_exit_code ... ok
test p1_each_extras_row_matches_expect_and_has_empty_unknown ... ok
test p2_all_14_rows_together_preserve_order_per_list ... ok
test p6_open_session_db_from_path_matches_extras_golden ... ok
test p6_load_session_details_from_roots_matches_open_by_path_extras ... ok
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
```

### MUT-002 — итог: extras_decoder: canceled task exit_code
- HEAD: `455f585`
- blob: `19502f18b71b30653e152ee89113788cb4607900`
- Файл: `src-tauri/src/engine/extras_decoder.rs` (sha256: 2974e9969966613a202e56d7b7647865bc7294b7021e400df338c3d59b432492 · sha256 до/после: 2974e9969966 / 2974e9969966)
- Мутация: `&& outcome != TaskOutcome::Unrecognized` → `&& outcome == TaskOutcome::Finished`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test extras_decoder_test`
- Прогоны: baseline RUN-4653 (exit 0) · mutant RUN-4654 (exit 101) · restored RUN-4655 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 15 failed)**

### MUT-003 — extras_decoder: unknown report tie-break sort (начат)
### RUN-4656 — MUT-003 baseline
- Время: 2026-11-14T22:04:10.783Z · длительность 0.6s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test extras_decoder_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4656.log` (sha256 70a3d9c526d483b3)

```text
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.42s
     Running tests\extras_decoder_test.rs (src-tauri\target\debug\deps\extras_decoder_test-f9ba85351662f44d.exe)
running 15 tests
test p3_rule_m_114_field_errors_and_duplicates ... ok
test p3_rule_m_null_and_missing_or_broken_114 ... ok
test p3_rule_m_message_kind_branches ... ok
test p3_rule_m_114_4_required_empty_utf8_and_title ... ok
test p4_rule_c_type_23_checkpoint_and_errors ... ok
test p3_rule_m_task_call_links_and_empty_or_duplicate ... ok
test p4_rule_n_type_17_notice_and_errors ... ok
test p5_rule_u_unknown_step_type_and_non_extra_steps_empty ... ok
test p5_rule_u_message_kind_count_first_idx_and_sorting ... ok
test p5_rule_u_known_and_unknown_top_and_nested_fields ... ok
test p3_rule_m_task_outcome_and_exit_code ... ok
test p2_all_14_rows_together_preserve_order_per_list ... ok
test p1_each_extras_row_matches_expect_and_has_empty_unknown ... ok
test p6_open_session_db_from_path_matches_extras_golden ... ok
test p6_load_session_details_from_roots_matches_open_by_path_extras ... ok
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
```

### RUN-4657 — MUT-003 mutant
- Время: 2026-11-14T22:04:11.475Z · длительность 8.2s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test extras_decoder_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4657.log` (sha256 df9e1dce38d9ab32)

```text
test p5_rule_u_message_kind_count_first_idx_and_sorting ... FAILED
test p5_rule_u_known_and_unknown_top_and_nested_fields ... FAILED
thread 'p5_rule_u_message_kind_count_first_idx_and_sorting' (19552) panicked at tests\extras_decoder_test.rs:1719:5:
thread 'p5_rule_u_known_and_unknown_top_and_nested_fields' (5828) panicked at tests\extras_decoder_test.rs:1625:5:
test result: FAILED. 13 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
error: test failed, to rerun pass `--test extras_decoder_test`
--- tail ---
test p5_rule_u_unknown_step_type_and_non_extra_steps_empty ... ok
test p3_rule_m_task_outcome_and_exit_code ... ok
test p5_rule_u_message_kind_count_first_idx_and_sorting ... FAILED
test p5_rule_u_known_and_unknown_top_and_nested_fields ... FAILED
test p2_all_14_rows_together_preserve_order_per_list ... ok
test p1_each_extras_row_matches_expect_and_has_empty_unknown ... ok
test p6_open_session_db_from_path_matches_extras_golden ... ok
test p6_load_session_details_from_roots_matches_open_by_path_extras ... ok
failures:
---- p5_rule_u_message_kind_count_first_idx_and_sorting stdout ----
thread 'p5_rule_u_message_kind_count_first_idx_and_sorting' (19552) panicked at tests\extras_decoder_test.rs:1719:5:
assertion `left == right` failed
  left: [UnknownItem { what: "step_type 101 field .99", count: 2, first_step_idx: 5 }, UnknownItem { what: "step_type 101 field .10", count: 1, first_step_idx: 5 }, UnknownItem { what: "message kind \"zeta\"", count: 1, first_step_idx: 5 }, UnknownItem { what: "message kind \"\"", count: 1, first_step_idx: 8 }]
 right: [UnknownItem { what: "message kind \"zeta\"", count: 1, first_step_idx: 5 }, UnknownItem { what: "step_type 101 field .10", count: 1, first_step_idx: 5 }, UnknownItem { what: "step_type 101 field .99", count: 2, first_step_idx: 5 }, UnknownItem { what: "message kind \"\"", count: 1, first_step_idx: 8 }]
---- p5_rule_u_known_and_unknown_top_and_nested_fields stdout ----
thread 'p5_rule_u_known_and_unknown_top_and_nested_fields' (5828) panicked at tests\extras_decoder_test.rs:1625:5:
assertion `left == right` failed
  left: [UnknownItem { what: "step_type 14 field .88", count: 1, first_step_idx: 10 }, UnknownItem { what: "step_type 15 field .89", count: 1, first_step_idx: 11 }, UnknownItem { what: "step_type 15 field .20.99", count: 1, first_step_idx: 11 }, UnknownItem { what: "step_type 17 field .90", count: 1, first_step_idx: 12 }, UnknownItem { what: "step_type 23 field .91", count: 1, first_step_idx: 13 }, UnknownItem { what: "step_type 101 field .92", count: 1, first_step_idx: 14 }, UnknownItem { what: "step_type 101 field .114.77", count: 1, first_step_idx: 14 }, UnknownItem { what: "step_type 101 field .114.4.88", count: 1, first_step_idx: 14 }, UnknownItem { what: "step_type 132 field .93", count: 1, first_step_idx: 15 }, UnknownItem { what: "step_type 132 field .140.55", count: 1, first_step_idx: 15 }]
 right: [UnknownItem { what: "step_type 14 field .88", count: 1, first_step_idx: 10 }, UnknownItem { what: "step_type 15 field .20.99", count: 1, first_step_idx: 11 }, UnknownItem { what: "step_type 15 field .89", count: 1, first_step_idx: 11 }, UnknownItem { what: "step_type 17 field .90", count: 1, first_step_idx: 12 }, UnknownItem { what: "step_type 23 field .91", count: 1, first_step_idx: 13 }, UnknownItem { what: "step_type 101 field .114.4.88", count: 1, first_step_idx: 14 }, UnknownItem { what: "step_type 101 field .114.77", count: 1, first_step_idx: 14 }, UnknownItem { what: "step_type 101 field .92", count: 1, first_step_idx: 14 }, UnknownItem { what: "step_type 132 field .140.55", count: 1, first_step_idx: 15 }, UnknownItem { what: "step_type 132 field .93", count: 1, first_step_idx: 15 }]
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    p5_rule_u_known_and_unknown_top_and_nested_fields
    p5_rule_u_message_kind_count_first_idx_and_sorting
test result: FAILED. 13 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
error: test failed, to rerun pass `--test extras_decoder_test`
```

### RUN-4658 — MUT-003 restored
- Время: 2026-11-14T22:04:19.803Z · длительность 8.4s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test extras_decoder_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4658.log` (sha256 9724efd41bc6f548)

```text
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.96s
     Running tests\extras_decoder_test.rs (src-tauri\target\debug\deps\extras_decoder_test-f9ba85351662f44d.exe)
running 15 tests
test p3_rule_m_null_and_missing_or_broken_114 ... ok
test p3_rule_m_message_kind_branches ... ok
test p3_rule_m_114_4_required_empty_utf8_and_title ... ok
test p3_rule_m_task_call_links_and_empty_or_duplicate ... ok
test p3_rule_m_114_field_errors_and_duplicates ... ok
test p4_rule_n_type_17_notice_and_errors ... ok
test p4_rule_c_type_23_checkpoint_and_errors ... ok
test p5_rule_u_unknown_step_type_and_non_extra_steps_empty ... ok
test p5_rule_u_known_and_unknown_top_and_nested_fields ... ok
test p5_rule_u_message_kind_count_first_idx_and_sorting ... ok
test p3_rule_m_task_outcome_and_exit_code ... ok
test p2_all_14_rows_together_preserve_order_per_list ... ok
test p1_each_extras_row_matches_expect_and_has_empty_unknown ... ok
test p6_open_session_db_from_path_matches_extras_golden ... ok
test p6_load_session_details_from_roots_matches_open_by_path_extras ... ok
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
```

### MUT-003 — итог: extras_decoder: unknown report tie-break sort
- HEAD: `455f585`
- blob: `19502f18b71b30653e152ee89113788cb4607900`
- Файл: `src-tauri/src/engine/extras_decoder.rs` (sha256: 2974e9969966613a202e56d7b7647865bc7294b7021e400df338c3d59b432492 · sha256 до/после: 2974e9969966 / 2974e9969966)
- Мутация: `.then_with(|| a.what.cmp(&b.what))` → `.then_with(|| b.what.cmp(&a.what))`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test extras_decoder_test`
- Прогоны: baseline RUN-4656 (exit 0) · mutant RUN-4657 (exit 101) · restored RUN-4658 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 15 failed)**

### MUT-004 — extras_decoder: unknown step_type check (начат)
### RUN-4659 — MUT-004 baseline
- Время: 2026-11-14T22:04:35.861Z · длительность 0.7s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test extras_decoder_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4659.log` (sha256 3dbd38157e169c78)

```text
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.47s
     Running tests\extras_decoder_test.rs (src-tauri\target\debug\deps\extras_decoder_test-f9ba85351662f44d.exe)
running 15 tests
test p3_rule_m_null_and_missing_or_broken_114 ... ok
test p3_rule_m_114_field_errors_and_duplicates ... ok
test p3_rule_m_114_4_required_empty_utf8_and_title ... ok
test p3_rule_m_task_call_links_and_empty_or_duplicate ... ok
test p3_rule_m_message_kind_branches ... ok
test p4_rule_c_type_23_checkpoint_and_errors ... ok
test p4_rule_n_type_17_notice_and_errors ... ok
test p5_rule_u_message_kind_count_first_idx_and_sorting ... ok
test p5_rule_u_unknown_step_type_and_non_extra_steps_empty ... ok
test p5_rule_u_known_and_unknown_top_and_nested_fields ... ok
test p3_rule_m_task_outcome_and_exit_code ... ok
test p1_each_extras_row_matches_expect_and_has_empty_unknown ... ok
test p2_all_14_rows_together_preserve_order_per_list ... ok
test p6_open_session_db_from_path_matches_extras_golden ... ok
test p6_load_session_details_from_roots_matches_open_by_path_extras ... ok
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
```

### RUN-4660 — MUT-004 mutant
- Время: 2026-11-14T22:04:36.622Z · длительность 11.1s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test extras_decoder_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4660.log` (sha256 39cccf24005bd343)

```text
test p5_rule_u_unknown_step_type_and_non_extra_steps_empty ... FAILED
thread 'p5_rule_u_unknown_step_type_and_non_extra_steps_empty' (23616) panicked at tests\extras_decoder_test.rs:1473:5:
test result: FAILED. 14 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
error: test failed, to rerun pass `--test extras_decoder_test`
--- tail ---
test p3_rule_m_114_field_errors_and_duplicates ... ok
test p3_rule_m_114_4_required_empty_utf8_and_title ... ok
test p3_rule_m_message_kind_branches ... ok
test p3_rule_m_task_call_links_and_empty_or_duplicate ... ok
test p4_rule_n_type_17_notice_and_errors ... ok
test p4_rule_c_type_23_checkpoint_and_errors ... ok
test p5_rule_u_message_kind_count_first_idx_and_sorting ... ok
test p5_rule_u_known_and_unknown_top_and_nested_fields ... ok
test p5_rule_u_unknown_step_type_and_non_extra_steps_empty ... FAILED
test p3_rule_m_task_outcome_and_exit_code ... ok
test p1_each_extras_row_matches_expect_and_has_empty_unknown ... ok
test p2_all_14_rows_together_preserve_order_per_list ... ok
test p6_open_session_db_from_path_matches_extras_golden ... ok
test p6_load_session_details_from_roots_matches_open_by_path_extras ... ok
failures:
---- p5_rule_u_unknown_step_type_and_non_extra_steps_empty stdout ----
thread 'p5_rule_u_unknown_step_type_and_non_extra_steps_empty' (23616) panicked at tests\extras_decoder_test.rs:1473:5:
assertion `left == right` failed
  left: DecodeReport { unknown: [] }
 right: DecodeReport { unknown: [UnknownItem { what: "step_type 777", count: 1, first_step_idx: 1 }] }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    p5_rule_u_unknown_step_type_and_non_extra_steps_empty
test result: FAILED. 14 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
error: test failed, to rerun pass `--test extras_decoder_test`
```

### RUN-4661 — MUT-004 restored
- Время: 2026-11-14T22:04:47.801Z · длительность 10.7s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test extras_decoder_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4661.log` (sha256 12cf98090991f890)

```text
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 10.26s
     Running tests\extras_decoder_test.rs (src-tauri\target\debug\deps\extras_decoder_test-f9ba85351662f44d.exe)
running 15 tests
test p3_rule_m_null_and_missing_or_broken_114 ... ok
test p3_rule_m_114_field_errors_and_duplicates ... ok
test p3_rule_m_message_kind_branches ... ok
test p4_rule_n_type_17_notice_and_errors ... ok
test p3_rule_m_114_4_required_empty_utf8_and_title ... ok
test p4_rule_c_type_23_checkpoint_and_errors ... ok
test p3_rule_m_task_call_links_and_empty_or_duplicate ... ok
test p5_rule_u_message_kind_count_first_idx_and_sorting ... ok
test p5_rule_u_unknown_step_type_and_non_extra_steps_empty ... ok
test p5_rule_u_known_and_unknown_top_and_nested_fields ... ok
test p3_rule_m_task_outcome_and_exit_code ... ok
test p2_all_14_rows_together_preserve_order_per_list ... ok
test p1_each_extras_row_matches_expect_and_has_empty_unknown ... ok
test p6_open_session_db_from_path_matches_extras_golden ... ok
test p6_load_session_details_from_roots_matches_open_by_path_extras ... ok
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
```

### MUT-004 — итог: extras_decoder: unknown step_type check
- HEAD: `455f585`
- blob: `19502f18b71b30653e152ee89113788cb4607900`
- Файл: `src-tauri/src/engine/extras_decoder.rs` (sha256: 2974e9969966613a202e56d7b7647865bc7294b7021e400df338c3d59b432492 · sha256 до/после: 2974e9969966 / 2974e9969966)
- Мутация: `if !KNOWN_STEP_TYPES.contains(&step.step_type)` → `if false`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test extras_decoder_test`
- Прогоны: baseline RUN-4659 (exit 0) · mutant RUN-4660 (exit 101) · restored RUN-4661 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 15 failed)**

### MUT-005 — session_ipc: open_session_db_from_path parent_cascade_id (начат)
### RUN-4662 — MUT-005 baseline
- Время: 2026-11-14T22:04:58.782Z · длительность 2.9s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4662.log` (sha256 96a4236359af08de)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 2.49s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-49088b98c32b096a.exe)
running 14 tests
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o10_non_sqlite_file_is_db_error ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
```

### RUN-4663 — MUT-005 mutant
- Время: 2026-11-14T22:05:01.786Z · длительность 8.5s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4663.log` (sha256 185d529b2ee4ca66)

```text
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... FAILED
test o6_json_shape_has_exact_keys_and_roundtrips ... FAILED
thread 'o2_opened_file_has_no_parent_info_even_for_a_subagent' (21668) panicked at tests\open_db_test.rs:160:9:
thread 'o6_json_shape_has_exact_keys_and_roundtrips' (24384) panicked at tests\open_db_test.rs:229:5:
test result: FAILED. 12 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
error: test failed, to rerun pass `--test open_db_test`
--- tail ---
test o9_directory_is_not_a_file ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... FAILED
test o6_json_shape_has_exact_keys_and_roundtrips ... FAILED
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
failures:
---- o2_opened_file_has_no_parent_info_even_for_a_subagent stdout ----
thread 'o2_opened_file_has_no_parent_info_even_for_a_subagent' (21668) panicked at tests\open_db_test.rs:160:9:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5
  left: None
 right: Some("7363ff4a-5f34-40b5-85c8-0b899c254816")
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- o6_json_shape_has_exact_keys_and_roundtrips stdout ----
thread 'o6_json_shape_has_exact_keys_and_roundtrips' (24384) panicked at tests\open_db_test.rs:229:5:
assertion `left == right` failed
  left: Null
 right: String("7363ff4a-5f34-40b5-85c8-0b899c254816")
failures:
    o2_opened_file_has_no_parent_info_even_for_a_subagent
    o6_json_shape_has_exact_keys_and_roundtrips
test result: FAILED. 12 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
error: test failed, to rerun pass `--test open_db_test`
```

### RUN-4664 — MUT-005 restored
- Время: 2026-11-14T22:05:10.355Z · длительность 8.8s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4664.log` (sha256 7644ab9e81e5c49b)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 8.36s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-49088b98c32b096a.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
```

### MUT-005 — итог: session_ipc: open_session_db_from_path parent_cascade_id
- HEAD: `455f585`
- blob: `8bde5a2dfdcbaf53eb622591314ea2333bdca336`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 050b9242a1d2853d3ec0c4b945929c6d6ece3bd3dcea538d3bf6f739d7327051 · sha256 до/после: 050b9242a1d2 / 050b9242a1d2)
- Мутация: `parent_cascade_id: identity.parent_cascade_id,` → `parent_cascade_id: None,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Прогоны: baseline RUN-4662 (exit 0) · mutant RUN-4663 (exit 101) · restored RUN-4664 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 14 failed)**

### MUT-006 — session_ipc: open_session_db_from_path parent_missing (начат)
### RUN-4665 — MUT-006 baseline
- Время: 2026-11-14T22:05:19.421Z · длительность 0.6s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4665.log` (sha256 83edc3a1d33d6a56)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.42s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-49088b98c32b096a.exe)
running 14 tests
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o10_non_sqlite_file_is_db_error ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
```

### RUN-4666 — MUT-006 mutant
- Время: 2026-11-14T22:05:20.112Z · длительность 8.5s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4666.log` (sha256 158ad558522f3fbc)

```text
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... FAILED
test o6_json_shape_has_exact_keys_and_roundtrips ... FAILED
thread 'o2_opened_file_has_no_parent_info_even_for_a_subagent' (24812) panicked at tests\open_db_test.rs:157:5:
thread 'o6_json_shape_has_exact_keys_and_roundtrips' (10084) panicked at tests\open_db_test.rs:230:5:
test result: FAILED. 12 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
error: test failed, to rerun pass `--test open_db_test`
--- tail ---
test o7_empty_or_blank_path_is_invalid_path ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... FAILED
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o9_directory_is_not_a_file ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... FAILED
test o12_step_decoder_errors_keep_exact_text ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
failures:
---- o2_opened_file_has_no_parent_info_even_for_a_subagent stdout ----
thread 'o2_opened_file_has_no_parent_info_even_for_a_subagent' (24812) panicked at tests\open_db_test.rs:157:5:
7363ff4a-5f34-40b5-85c8-0b899c254816
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- o6_json_shape_has_exact_keys_and_roundtrips stdout ----
thread 'o6_json_shape_has_exact_keys_and_roundtrips' (10084) panicked at tests\open_db_test.rs:230:5:
assertion `left == right` failed
  left: Bool(true)
 right: Bool(false)
failures:
    o2_opened_file_has_no_parent_info_even_for_a_subagent
    o6_json_shape_has_exact_keys_and_roundtrips
test result: FAILED. 12 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
error: test failed, to rerun pass `--test open_db_test`
```

### RUN-4667 — MUT-006 restored
- Время: 2026-11-14T22:05:28.730Z · длительность 8.6s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4667.log` (sha256 e275c7d96d42455c)

```text
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 8.12s
     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-49088b98c32b096a.exe)
running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o9_directory_is_not_a_file ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
```

### MUT-006 — итог: session_ipc: open_session_db_from_path parent_missing
- HEAD: `455f585`
- blob: `8bde5a2dfdcbaf53eb622591314ea2333bdca336`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 050b9242a1d2853d3ec0c4b945929c6d6ece3bd3dcea538d3bf6f739d7327051 · sha256 до/после: 050b9242a1d2 / 050b9242a1d2)
- Мутация: `parent_missing: false,` → `parent_missing: true,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test open_db_test`
- Прогоны: baseline RUN-4665 (exit 0) · mutant RUN-4666 (exit 101) · restored RUN-4667 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 14 failed)**

### MUT-007 — session_ipc: load_session_details_from_roots parent_cascade_id (начат)
### RUN-4668 — MUT-007 baseline
- Время: 2026-11-14T22:05:37.659Z · длительность 3.6s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4668.log` (sha256 5d5c0758d2ab8d15)

```text
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
--- tail ---
test list_empty_roots_is_empty_not_error ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_missing_root_is_typed_error ... ok
test list_never_opens_databases ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_real_six_sessions_matches_golden ... ok
test details_of_every_real_session_match_goldens ... ok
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
test list_across_two_roots_merges_summaries_first_root_wins ... ok
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... ok
test list_is_sorted_by_cascade_id ... ok
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
```

### RUN-4669 — MUT-007 mutant
- Время: 2026-11-14T22:05:41.339Z · длительность 9.1s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4669.log` (sha256 646d0c58978ac43d)

```text
test details_of_every_real_session_match_goldens ... FAILED
test details_marks_orphan_with_parent_missing ... FAILED
thread 'details_of_every_real_session_match_goldens' (20568) panicked at tests\session_ipc_test.rs:524:9:
thread 'details_marks_orphan_with_parent_missing' (18088) panicked at tests\session_ipc_test.rs:688:5:
test result: FAILED. 30 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
error: test failed, to rerun pass `--test session_ipc_test`
--- tail ---
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_with_real_summaries_populates_info_for_all_six_sessions ... ok
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... ok
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... ok
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
test list_is_sorted_by_cascade_id ... ok
test list_across_two_roots_merges_summaries_first_root_wins ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
failures:
---- details_of_every_real_session_match_goldens stdout ----
thread 'details_of_every_real_session_match_goldens' (20568) panicked at tests\session_ipc_test.rs:524:9:
assertion `left == right` failed: 1641be95-b9a3-48c2-8b8f-2b57efce3ab5 parent
  left: None
 right: Some("7363ff4a-5f34-40b5-85c8-0b899c254816")
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- details_marks_orphan_with_parent_missing stdout ----
thread 'details_marks_orphan_with_parent_missing' (18088) panicked at tests\session_ipc_test.rs:688:5:
assertion `left == right` failed
  left: None
 right: Some("lost")
failures:
    details_marks_orphan_with_parent_missing
    details_of_every_real_session_match_goldens
test result: FAILED. 30 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
error: test failed, to rerun pass `--test session_ipc_test`
```

### RUN-4670 — MUT-007 restored
- Время: 2026-11-14T22:05:50.480Z · длительность 8.7s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4670.log` (sha256 e2cb7a9501b38851)

```text
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
--- tail ---
test list_empty_roots_is_empty_not_error ... ok
test details_marks_orphan_with_parent_missing ... ok
test details_detects_database_identity_mismatch ... ok
test list_missing_root_is_typed_error ... ok
test list_never_opens_databases ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_real_six_sessions_matches_golden ... ok
test list_descriptor_only_session_has_no_database ... ok
test details_of_every_real_session_match_goldens ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_with_real_summaries_populates_info_for_all_six_sessions ... ok
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... ok
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... ok
test list_across_two_roots_merges_summaries_first_root_wins ... ok
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
```

### MUT-007 — итог: session_ipc: load_session_details_from_roots parent_cascade_id
- HEAD: `455f585`
- blob: `8bde5a2dfdcbaf53eb622591314ea2333bdca336`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 050b9242a1d2853d3ec0c4b945929c6d6ece3bd3dcea538d3bf6f739d7327051 · sha256 до/после: 050b9242a1d2 / 050b9242a1d2)
- Мутация: `parent_cascade_id: discovered.parent_id.clone(),` → `parent_cascade_id: None,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Прогоны: baseline RUN-4668 (exit 0) · mutant RUN-4669 (exit 101) · restored RUN-4670 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 32 failed)**

### MUT-008 — session_ipc: load_session_details_from_roots parent_missing (начат)
### RUN-4671 — MUT-008 baseline
- Время: 2026-11-14T22:05:59.418Z · длительность 1.1s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4671.log` (sha256 8c1fa14d91f89bde)

```text
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.59s
--- tail ---
test list_empty_roots_is_empty_not_error ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_missing_root_is_typed_error ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test list_never_opens_databases ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_real_six_sessions_matches_golden ... ok
test details_of_every_real_session_match_goldens ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_with_real_summaries_populates_info_for_all_six_sessions ... ok
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... ok
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... ok
test list_across_two_roots_merges_summaries_first_root_wins ... ok
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.59s
```

### RUN-4672 — MUT-008 mutant
- Время: 2026-11-14T22:06:00.615Z · длительность 8.6s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4672.log` (sha256 023a6b9958af4390)

```text
test details_marks_orphan_with_parent_missing ... FAILED
thread 'details_marks_orphan_with_parent_missing' (3316) panicked at tests\session_ipc_test.rs:689:5:
test result: FAILED. 31 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
error: test failed, to rerun pass `--test session_ipc_test`
--- tail ---
test list_descriptor_only_session_has_no_database ... ok
test list_real_six_sessions_matches_golden ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_with_real_summaries_populates_info_for_all_six_sessions ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... ok
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... ok
test list_across_two_roots_merges_summaries_first_root_wins ... ok
test list_is_sorted_by_cascade_id ... ok
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
failures:
---- details_marks_orphan_with_parent_missing stdout ----
thread 'details_marks_orphan_with_parent_missing' (3316) panicked at tests\session_ipc_test.rs:689:5:
assertion failed: dto.parent_missing
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    details_marks_orphan_with_parent_missing
test result: FAILED. 31 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
error: test failed, to rerun pass `--test session_ipc_test`
```

### RUN-4673 — MUT-008 restored
- Время: 2026-11-14T22:06:09.296Z · длительность 8.8s
- HEAD: `455f585` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4673.log` (sha256 0896d3fb771e926e)

```text
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.51s
--- tail ---
test list_empty_roots_is_empty_not_error ... ok
test details_detects_database_identity_mismatch ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test list_missing_root_is_typed_error ... ok
test list_never_opens_databases ... ok
test details_marks_orphan_with_parent_missing ... ok
test details_of_every_real_session_match_goldens ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_real_six_sessions_matches_golden ... ok
test list_orphan_is_root_with_parent_missing ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test list_with_real_summaries_populates_info_for_all_six_sessions ... ok
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... ok
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... ok
test list_across_two_roots_merges_summaries_first_root_wins ... ok
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
test list_is_sorted_by_cascade_id ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.51s
```

### MUT-008 — итог: session_ipc: load_session_details_from_roots parent_missing
- HEAD: `455f585`
- blob: `8bde5a2dfdcbaf53eb622591314ea2333bdca336`
- Файл: `src-tauri/src/interfaces/session_ipc.rs` (sha256: 050b9242a1d2853d3ec0c4b945929c6d6ece3bd3dcea538d3bf6f739d7327051 · sha256 до/после: 050b9242a1d2 / 050b9242a1d2)
- Мутация: `parent_missing: discovered.parent_missing,` → `parent_missing: false,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test session_ipc_test`
- Прогоны: baseline RUN-4671 (exit 0) · mutant RUN-4672 (exit 101) · restored RUN-4673 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 32 failed)**

### RUN-4674 — step 9.1 verify
- Время: 2026-11-14T22:07:53.212Z · длительность 0.8s
- HEAD: `dc35787` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base a8a54aa`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-4674.log` (sha256 e14425f24b26fb9b)

```text
Задача a8a54aa..dc35787 · последний коммит с кодом 455f585
✔ Роли (check_roles): ROLES OK, 6 коммитов
✘ Красный гейт [UNIT]: нет прогона «npm test» через evidence.mjs на коммите tester 4db1bde с чистым деревом
✔ Красный гейт [RUST]: RUN-4637 на 4db1bde: exit 101, 305 passed, 20 failed
✔ Зелёный гейт [UNIT]: RUN-4648 на 455f585: 2661 passed, 0 failed
✔ Зелёный гейт [RUST]: RUN-4647 на 455f585: 325 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-4645 на 455f585: exit 0
✔ Обязательная команда «npm run build»: RUN-4646 на 455f585: exit 0
✔ Обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check»: RUN-4643 на 455f585: exit 0
✔ Обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings»: RUN-4644 на 455f585: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-4648 на 455f585: 2661 passed, 0 failed
✔ Capture [RUST_RESULTS.md]: RUN-4649 на 455f585: 325 passed, 0 failed
✔ Мутации [src-tauri/src/engine/extras_decoder.rs]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4 разных KILLED на текущей версии, на 455f585: MUT-001, MUT-002, MUT-003, MUT-004)
✔ Мутации [src-tauri/src/interfaces/session_ipc.rs]: MUT-005, MUT-006, MUT-007, MUT-008 (4/4 разных KILLED на текущей версии, на 455f585: MUT-005, MUT-006, MUT-007, MUT-008)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 44
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
~ 455f585 «verifier fix: clippy cloned_ref_to_slice_refs»: tester удалил/изменил 1 строк с проверками после реализации — аудитор обязан проверить «было → стало → почему»
~ мутации для src-tauri/src/engine/mod.rs не требуются по трейлеру Mutation-Exempt: только объявление модуля — аудитор проверяет обоснование
TASK NOT DONE (1)
```

