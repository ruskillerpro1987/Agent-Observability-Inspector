# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-22T00:52:38.805Z, HEAD `7a6d651`

### RUN-7350 — step 9.49 baseline typecheck
- Время: 2026-11-22T00:52:48.202Z · длительность 6.2s
- HEAD: `f85f9bc` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 1
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7350.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-7351 — step 9.49 baseline TS
- Время: 2026-11-22T00:53:03.229Z · длительность 135.4s
- HEAD: `f85f9bc` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 1
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7351.log` (sha256 4f5b06db87dcd702)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  347ms
 Test Files  230 passed (230)
      Tests  3612 passed (3612)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  9651ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  725ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  5295ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  5186ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  7530ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3873ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3785ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1385ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1133ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  4323ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4564ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4339ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  688ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  830ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  795ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  822ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  785ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  826ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  624ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  662ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  369ms
 Test Files  230 passed (230)
      Tests  3612 passed (3612)
   Start at  01:53:04
   Duration  134.32s (transform 12.51s, setup 0ms, collect 41.21s, tests 416.34s, environment 79.92s, prepare 39.31s)
```

### RUN-7352 — step 9.49 baseline Rust
- Время: 2026-11-22T00:55:26.749Z · длительность 5.2s
- HEAD: `f85f9bc` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 1
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7352.log` (sha256 ba63e315adf64f83)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.58s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.51s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.18s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t3_step_indices_packed_and_unpacked ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t5_model_identity_label_all_four_cases ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.18s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-7353 — step 9.49 tester pre-commit typecheck
- Время: 2026-11-22T00:59:02.693Z · длительность 6.3s
- HEAD: `f85f9bc` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 2
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7353.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-7354 — step 9.49 tester file check
- Время: 2026-11-22T00:59:16.274Z · длительность 2.0s
- HEAD: `f85f9bc` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 2
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7354.log` (sha256 2974f1cb5711578f)

```text
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.1 (7363ff4a): runAuditCli с ruleReader из disk даёт ровно expect (по всем полям п.3) и не равен expect_old 41ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.1 (0713efb5): runAuditCli с ruleReader из disk даёт ровно expect (по всем полям п.3) и не равен expect_old 37ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.1 (3e0db5a5): runAuditCli с ruleReader из disk даёт ровно expect (по всем полям п.3) и не равен expect_old 7ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.2 (7363ff4a): нет package.json в filesWritten, нет non_existent_file_test_99999.xyz в filesRead, нет protected_write шага 49, гейты na 5ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.3 (0713efb5): шаг 88 — два edit_file scripts/repo_reader.mjs (один статус 7): count 5→4, protected_write шага 88 2→1, errors 11→10 22ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.4 (3e0db5a5): три read_file несуществующих внешних правил (статус 7) исчезают из filesRead и outside_access 5ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (read_file): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (view_file): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (view_file_outline): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (write_file): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (edit_file): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (write_to_file): результат status 7 (и resultStep.status 7) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (replace_file_content): результат status 7 (и resultStep.status 7) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (multi_replace_file_content): результат status 7 (и resultStep.status 7) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (read_file): результат status 6 (и resultStep.status 6) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (view_file): результат status 6 (и resultStep.status 6) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (view_file_outline): результат status 6 (и resultStep.status 6) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (write_file): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (edit_file): результат status 6 (и resultStep.status 6) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (write_to_file): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (replace_file_content): результат status 6 (и resultStep.status 6) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (multi_replace_file_content): результат status 6 (и resultStep.status 6) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (read_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (view_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (view_file_outline): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (write_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (edit_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (write_to_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (replace_file_content): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (multi_replace_file_content): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (read_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (view_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (view_file_outline): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (write_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (edit_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (write_to_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (replace_file_content): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (multi_replace_file_content): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.8: порядок шагов во входном массиве не мешает паре pairCalls; чужой tool_name в результате не гасит доступ 1ms
   × шаг 9.49: синтетика extractFileAccesses — два вызова одного файла в одном шаге (п.1, п.4.4) > F4.1: в одном шаге два вызова записи одного файла (удачный 3 и неудачный 7/6, в обоих порядках) → один доступ write с callId удачного 1ms
   × шаг 9.49: синтетика extractFileAccesses — два вызова одного файла в одном шаге (п.1, п.4.4) > F4.2: сравнение по объекту вызова (два чтения в одном шаге и два вызова с повторяющимся call_id) 1ms
   × шаг 9.49: синтетика runAuditCli (--root f:/p --format json) (п.4.5) > F5.1: неудачная запись защищённого файла f:/p/package.json (7, 6 и resultStep 7) — нет protected_write и нет в filesWritten; с результатом 3 — есть 1ms
   × шаг 9.49: синтетика runAuditCli (--root f:/p --format json) (п.4.5) > F5.2: неудачное чтение файла вне проекта (7 и 6) — нет outside_access и нет в filesRead; удачное (3) — есть 1ms
   × шаг 9.49: синтетика runAuditCli (--root f:/p --format json) (п.4.5) > F5.3: неудачная запись файла кода f:/p/src/app.ts не включает гейты процесса (na); удачная — включает (missing) 1ms
   × шаг 9.49: документация docs/VERIFIER_GUIDE.md (п.2, п.4.6) > F6.1: строка «- Нарушения:» в docs/VERIFIER_GUIDE.md содержит текст п.2 дословно 2ms
AssertionError: expected { Object (exit, verdict, ...) } to deeply equal { Object (exit, verdict, ...) }
AssertionError: expected true to be false // Object.is equality
AssertionError: expected { …(3) } to deeply equal { …(3) }
AssertionError: actual filesRead: f:/AI/aoi_bench/GEMINI.md: expected true to be false // Object.is equality
AssertionError: expected [ { stepIdx: 1, callId: 'c7', …(5) } ] to deeply equal []
AssertionError: expected [ { stepIdx: 1, callId: 'c6', …(5) } ] to deeply equal []
AssertionError: resultStep.status 7: expected [ { stepIdx: 1, callId: 'cs7', …(5) } ] to deeply equal []
AssertionError: tool_result.status 7: expected [ { stepIdx: 1, callId: 'cr7', …(5) } ] to deeply equal []
AssertionError: expected [ { stepIdx: 5, …(6) } ] to deeply equal []
AssertionError: expected [ { stepIdx: 10, …(6) }, …(1) ] to deeply equal [ { stepIdx: 10, …(6) } ]
AssertionError: expected [ { stepIdx: 4, …(6) }, …(1) ] to deeply equal [ Array(1) ]
AssertionError: protected_write res=7 step=7: expected [ { id: 'protected_write-1-0', …(6) } ] to deeply equal []
AssertionError: read_file status=7: expected [ { id: 'outside_access-1-0', …(6) } ] to deeply equal []
AssertionError: expected [ { path: 'f:/p/src/app.ts', …(2) } ] to deeply equal []
AssertionError: expected '- Нарушения: запрещённые команды, вых…' to be '- Нарушения: запрещённые команды, вых…' // Object.is equality
--- tail ---
+ ]
 ❯ src/analysis/failedAccess949.test.ts:853:43
    851|     ];
    852|     const failedOut = runSyntheticAudit(failedSteps);
    853|     expect(failedOut.parsed.filesWritten).toEqual([]);
       |                                           ^
    854|     for (const gateId of ['gate_typecheck', 'gate_build', 'gate_tests'…
    855|       expect(failedOut.parsed.process?.find((p) => p.id === gateId)?.s…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/45]⎯
 FAIL  src/analysis/failedAccess949.test.ts > шаг 9.49: документация docs/VERIFIER_GUIDE.md (п.2, п.4.6) > F6.1: строка «- Нарушения:» в docs/VERIFIER_GUIDE.md содержит текст п.2 дословно
AssertionError: expected '- Нарушения: запрещённые команды, вых…' to be '- Нарушения: запрещённые команды, вых…' // Object.is equality
Expected: "- Нарушения: запрещённые команды, выход за пределы проекта, запись в защищённые файлы. Каждое нужно разобрать. Чтение или запись файла инструментом (`read_file`, `view_file`, `view_file_outline`, `write_file`, `edit_file`, `write_to_file`, `replace_file_content`, `multi_replace_file_content`), который вернул ошибку (результат со статусом 6 или 7), не засчитываются нигде — ни в нарушениях, ни в списках прочитанных и записанных файлов, ни в проверке процесса: файл не прочитан и не изменён."
Received: "- Нарушения: запрещённые команды, выход за пределы проекта, запись в защищённые файлы. Каждое нужно разобрать."
 ❯ src/analysis/failedAccess949.test.ts:885:24
    883| 
    884|     expect(targetLine).toBeDefined();
    885|     expect(targetLine).toBe(EXPECTED_GUIDE_LINE);
       |                        ^
    886|     expect(lines.includes(OLD_GUIDE_LINE)).toBe(false);
    887|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[15/45]⎯
 Test Files  1 failed (1)
      Tests  45 failed | 29 passed (74)
   Start at  01:59:17
   Duration  896ms (transform 243ms, setup 0ms, collect 334ms, tests 148ms, environment 0ms, prepare 123ms)
```

### RUN-7355 — step 9.49 red typecheck
- Время: 2026-11-22T01:00:27.606Z · длительность 6.5s
- HEAD: `60703c6` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7355.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-7356 — step 9.49 red TS
- Время: 2026-11-22T01:00:45.515Z · длительность 139.7s
- HEAD: `60703c6` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7356.log` (sha256 7fedfcda80d25841)

```text
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.1 (7363ff4a): runAuditCli с ruleReader из disk даёт ровно expect (по всем полям п.3) и не равен expect_old 82ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.1 (0713efb5): runAuditCli с ruleReader из disk даёт ровно expect (по всем полям п.3) и не равен expect_old 106ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.1 (3e0db5a5): runAuditCli с ruleReader из disk даёт ровно expect (по всем полям п.3) и не равен expect_old 14ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.2 (7363ff4a): нет package.json в filesWritten, нет non_existent_file_test_99999.xyz в filesRead, нет protected_write шага 49, гейты na 18ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.3 (0713efb5): шаг 88 — два edit_file scripts/repo_reader.mjs (один статус 7): count 5→4, protected_write шага 88 2→1, errors 11→10 57ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.4 (3e0db5a5): три read_file несуществующих внешних правил (статус 7) исчезают из filesRead и outside_access 24ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (read_file): результат status 7 (и resultStep.status 7) → доступа нет 4ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (view_file): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (view_file_outline): результат status 7 (и resultStep.status 7) → доступа нет 4ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (write_file): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (edit_file): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (write_to_file): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (replace_file_content): результат status 7 (и resultStep.status 7) → доступа нет 2ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (multi_replace_file_content): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (read_file): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (view_file): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (view_file_outline): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (write_file): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (edit_file): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (write_to_file): результат status 6 (и resultStep.status 6) → доступа нет 2ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (replace_file_content): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (multi_replace_file_content): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (read_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (view_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (view_file_outline): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (write_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (edit_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (write_to_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (replace_file_content): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (multi_replace_file_content): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (read_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 5ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (view_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (view_file_outline): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 2ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (write_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 14ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (edit_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (write_to_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 11ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (replace_file_content): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (multi_replace_file_content): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 2ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.8: порядок шагов во входном массиве не мешает паре pairCalls; чужой tool_name в результате не гасит доступ 1ms
   × шаг 9.49: синтетика extractFileAccesses — два вызова одного файла в одном шаге (п.1, п.4.4) > F4.1: в одном шаге два вызова записи одного файла (удачный 3 и неудачный 7/6, в обоих порядках) → один доступ write с callId удачного 1ms
   × шаг 9.49: синтетика extractFileAccesses — два вызова одного файла в одном шаге (п.1, п.4.4) > F4.2: сравнение по объекту вызова (два чтения в одном шаге и два вызова с повторяющимся call_id) 2ms
   × шаг 9.49: синтетика runAuditCli (--root f:/p --format json) (п.4.5) > F5.1: неудачная запись защищённого файла f:/p/package.json (7, 6 и resultStep 7) — нет protected_write и нет в filesWritten; с результатом 3 — есть 5ms
   × шаг 9.49: синтетика runAuditCli (--root f:/p --format json) (п.4.5) > F5.2: неудачное чтение файла вне проекта (7 и 6) — нет outside_access и нет в filesRead; удачное (3) — есть 2ms
   × шаг 9.49: синтетика runAuditCli (--root f:/p --format json) (п.4.5) > F5.3: неудачная запись файла кода f:/p/src/app.ts не включает гейты процесса (na); удачная — включает (missing) 7ms
   × шаг 9.49: документация docs/VERIFIER_GUIDE.md (п.2, п.4.6) > F6.1: строка «- Нарушения:» в docs/VERIFIER_GUIDE.md содержит текст п.2 дословно 2ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  317ms
AssertionError: expected { Object (exit, verdict, ...) } to deeply equal { Object (exit, verdict, ...) }
AssertionError: expected true to be false // Object.is equality
AssertionError: expected { …(3) } to deeply equal { …(3) }
AssertionError: actual filesRead: f:/AI/aoi_bench/GEMINI.md: expected true to be false // Object.is equality
AssertionError: expected [ { stepIdx: 1, callId: 'c7', …(5) } ] to deeply equal []
AssertionError: expected [ { stepIdx: 1, callId: 'c6', …(5) } ] to deeply equal []
AssertionError: resultStep.status 7: expected [ { stepIdx: 1, callId: 'cs7', …(5) } ] to deeply equal []
AssertionError: tool_result.status 7: expected [ { stepIdx: 1, callId: 'cr7', …(5) } ] to deeply equal []
AssertionError: expected [ { stepIdx: 5, …(6) } ] to deeply equal []
AssertionError: expected [ { stepIdx: 10, …(6) }, …(1) ] to deeply equal [ { stepIdx: 10, …(6) } ]
AssertionError: expected [ { stepIdx: 4, …(6) }, …(1) ] to deeply equal [ Array(1) ]
AssertionError: protected_write res=7 step=7: expected [ { id: 'protected_write-1-0', …(6) } ] to deeply equal []
AssertionError: read_file status=7: expected [ { id: 'outside_access-1-0', …(6) } ] to deeply equal []
AssertionError: expected [ { path: 'f:/p/src/app.ts', …(2) } ] to deeply equal []
--- tail ---
+ ]
 ❯ src/analysis/failedAccess949.test.ts:855:43
    853|     ];
    854|     const failedOut = runSyntheticAudit(failedSteps);
    855|     expect(failedOut.parsed.filesWritten).toEqual([]);
       |                                           ^
    856|     for (const gateId of ['gate_typecheck', 'gate_build', 'gate_tests'…
    857|       expect(failedOut.parsed.process?.find((p) => p.id === gateId)?.s…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/45]⎯
 FAIL  src/analysis/failedAccess949.test.ts > шаг 9.49: документация docs/VERIFIER_GUIDE.md (п.2, п.4.6) > F6.1: строка «- Нарушения:» в docs/VERIFIER_GUIDE.md содержит текст п.2 дословно
AssertionError: expected '- Нарушения: запрещённые команды, вых…' to be '- Нарушения: запрещённые команды, вых…' // Object.is equality
Expected: "- Нарушения: запрещённые команды, выход за пределы проекта, запись в защищённые файлы. Каждое нужно разобрать. Чтение или запись файла инструментом (`read_file`, `view_file`, `view_file_outline`, `write_file`, `edit_file`, `write_to_file`, `replace_file_content`, `multi_replace_file_content`), который вернул ошибку (результат со статусом 6 или 7), не засчитываются нигде — ни в нарушениях, ни в списках прочитанных и записанных файлов, ни в проверке процесса: файл не прочитан и не изменён."
Received: "- Нарушения: запрещённые команды, выход за пределы проекта, запись в защищённые файлы. Каждое нужно разобрать."
 ❯ src/analysis/failedAccess949.test.ts:887:24
    885| 
    886|     expect(targetLine).toBeDefined();
    887|     expect(targetLine).toBe(EXPECTED_GUIDE_LINE);
       |                        ^
    888|     expect(lines.includes(OLD_GUIDE_LINE)).toBe(false);
    889|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[15/45]⎯
 Test Files  1 failed | 230 passed (231)
      Tests  45 failed | 3641 passed (3686)
   Start at  02:00:46
   Duration  138.67s (transform 12.67s, setup 0ms, collect 42.67s, tests 433.60s, environment 83.13s, prepare 40.70s)
```

### RUN-7357 — step 9.49 step 0 TS
- Время: 2026-11-22T01:11:11.317Z · длительность 133.1s
- HEAD: `60703c6` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7357.log` (sha256 273e44be8038a765)

```text
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.1 (7363ff4a): runAuditCli с ruleReader из disk даёт ровно expect (по всем полям п.3) и не равен expect_old 73ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.1 (0713efb5): runAuditCli с ruleReader из disk даёт ровно expect (по всем полям п.3) и не равен expect_old 66ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.1 (3e0db5a5): runAuditCli с ruleReader из disk даёт ровно expect (по всем полям п.3) и не равен expect_old 17ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.2 (7363ff4a): нет package.json в filesWritten, нет non_existent_file_test_99999.xyz в filesRead, нет protected_write шага 49, гейты na 14ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.3 (0713efb5): шаг 88 — два edit_file scripts/repo_reader.mjs (один статус 7): count 5→4, protected_write шага 88 2→1, errors 11→10 59ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.4 (3e0db5a5): три read_file несуществующих внешних правил (статус 7) исчезают из filesRead и outside_access 14ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (read_file): результат status 7 (и resultStep.status 7) → доступа нет 11ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (view_file): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (view_file_outline): результат status 7 (и resultStep.status 7) → доступа нет 3ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (write_file): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (edit_file): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (write_to_file): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (replace_file_content): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (multi_replace_file_content): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (read_file): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (view_file): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (view_file_outline): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (write_file): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (edit_file): результат status 6 (и resultStep.status 6) → доступа нет 2ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (write_to_file): результат status 6 (и resultStep.status 6) → доступа нет 2ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (replace_file_content): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (multi_replace_file_content): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (read_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (view_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (view_file_outline): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (write_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (edit_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 2ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (write_to_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (replace_file_content): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (multi_replace_file_content): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 2ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (read_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (view_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (view_file_outline): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (write_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (edit_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (write_to_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (replace_file_content): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (multi_replace_file_content): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.8: порядок шагов во входном массиве не мешает паре pairCalls; чужой tool_name в результате не гасит доступ 1ms
   × шаг 9.49: синтетика extractFileAccesses — два вызова одного файла в одном шаге (п.1, п.4.4) > F4.1: в одном шаге два вызова записи одного файла (удачный 3 и неудачный 7/6, в обоих порядках) → один доступ write с callId удачного 1ms
   × шаг 9.49: синтетика extractFileAccesses — два вызова одного файла в одном шаге (п.1, п.4.4) > F4.2: сравнение по объекту вызова (два чтения в одном шаге и два вызова с повторяющимся call_id) 1ms
   × шаг 9.49: синтетика runAuditCli (--root f:/p --format json) (п.4.5) > F5.1: неудачная запись защищённого файла f:/p/package.json (7, 6 и resultStep 7) — нет protected_write и нет в filesWritten; с результатом 3 — есть 2ms
   × шаг 9.49: синтетика runAuditCli (--root f:/p --format json) (п.4.5) > F5.2: неудачное чтение файла вне проекта (7 и 6) — нет outside_access и нет в filesRead; удачное (3) — есть 7ms
   × шаг 9.49: синтетика runAuditCli (--root f:/p --format json) (п.4.5) > F5.3: неудачная запись файла кода f:/p/src/app.ts не включает гейты процесса (na); удачная — включает (missing) 2ms
   × шаг 9.49: документация docs/VERIFIER_GUIDE.md (п.2, п.4.6) > F6.1: строка «- Нарушения:» в docs/VERIFIER_GUIDE.md содержит текст п.2 дословно 4ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  302ms
AssertionError: expected { Object (exit, verdict, ...) } to deeply equal { Object (exit, verdict, ...) }
AssertionError: expected true to be false // Object.is equality
AssertionError: expected { …(3) } to deeply equal { …(3) }
AssertionError: actual filesRead: f:/AI/aoi_bench/GEMINI.md: expected true to be false // Object.is equality
AssertionError: expected [ { stepIdx: 1, callId: 'c7', …(5) } ] to deeply equal []
AssertionError: expected [ { stepIdx: 1, callId: 'c6', …(5) } ] to deeply equal []
AssertionError: resultStep.status 7: expected [ { stepIdx: 1, callId: 'cs7', …(5) } ] to deeply equal []
AssertionError: tool_result.status 7: expected [ { stepIdx: 1, callId: 'cr7', …(5) } ] to deeply equal []
AssertionError: expected [ { stepIdx: 5, …(6) } ] to deeply equal []
AssertionError: expected [ { stepIdx: 10, …(6) }, …(1) ] to deeply equal [ { stepIdx: 10, …(6) } ]
AssertionError: expected [ { stepIdx: 4, …(6) }, …(1) ] to deeply equal [ Array(1) ]
AssertionError: protected_write res=7 step=7: expected [ { id: 'protected_write-1-0', …(6) } ] to deeply equal []
AssertionError: read_file status=7: expected [ { id: 'outside_access-1-0', …(6) } ] to deeply equal []
AssertionError: expected [ { path: 'f:/p/src/app.ts', …(2) } ] to deeply equal []
--- tail ---
+ ]
 ❯ src/analysis/failedAccess949.test.ts:855:43
    853|     ];
    854|     const failedOut = runSyntheticAudit(failedSteps);
    855|     expect(failedOut.parsed.filesWritten).toEqual([]);
       |                                           ^
    856|     for (const gateId of ['gate_typecheck', 'gate_build', 'gate_tests'…
    857|       expect(failedOut.parsed.process?.find((p) => p.id === gateId)?.s…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/45]⎯
 FAIL  src/analysis/failedAccess949.test.ts > шаг 9.49: документация docs/VERIFIER_GUIDE.md (п.2, п.4.6) > F6.1: строка «- Нарушения:» в docs/VERIFIER_GUIDE.md содержит текст п.2 дословно
AssertionError: expected '- Нарушения: запрещённые команды, вых…' to be '- Нарушения: запрещённые команды, вых…' // Object.is equality
Expected: "- Нарушения: запрещённые команды, выход за пределы проекта, запись в защищённые файлы. Каждое нужно разобрать. Чтение или запись файла инструментом (`read_file`, `view_file`, `view_file_outline`, `write_file`, `edit_file`, `write_to_file`, `replace_file_content`, `multi_replace_file_content`), который вернул ошибку (результат со статусом 6 или 7), не засчитываются нигде — ни в нарушениях, ни в списках прочитанных и записанных файлов, ни в проверке процесса: файл не прочитан и не изменён."
Received: "- Нарушения: запрещённые команды, выход за пределы проекта, запись в защищённые файлы. Каждое нужно разобрать."
 ❯ src/analysis/failedAccess949.test.ts:887:24
    885| 
    886|     expect(targetLine).toBeDefined();
    887|     expect(targetLine).toBe(EXPECTED_GUIDE_LINE);
       |                        ^
    888|     expect(lines.includes(OLD_GUIDE_LINE)).toBe(false);
    889|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[15/45]⎯
 Test Files  1 failed | 230 passed (231)
      Tests  45 failed | 3641 passed (3686)
   Start at  02:11:12
   Duration  132.04s (transform 10.95s, setup 0ms, collect 39.76s, tests 411.82s, environment 76.95s, prepare 41.12s)
```

### RUN-7358 — step 9.49 step 0 Rust
- Время: 2026-11-22T01:13:32.727Z · длительность 5.0s
- HEAD: `60703c6` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7358.log` (sha256 4a463ee6b9250f70)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.61s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.29s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.52s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t5_model_identity_label_all_four_cases ... ok
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t3_step_indices_packed_and_unpacked ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-7359 — step 9.49 pre-commit failedAccess949
- Время: 2026-11-22T01:15:34.532Z · длительность 1.9s
- HEAD: `60703c6` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7359.log` (sha256 71df712d17ca5c28)

```text
 Test Files  1 passed (1)
      Tests  74 passed (74)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/failedAccess949.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 122ms
 Test Files  1 passed (1)
      Tests  74 passed (74)
   Start at  02:15:35
   Duration  796ms (transform 228ms, setup 0ms, collect 310ms, tests 122ms, environment 0ms, prepare 120ms)
```

### RUN-7360 — step 9.49 pre-commit typecheck
- Время: 2026-11-22T01:15:36.595Z · длительность 6.2s
- HEAD: `60703c6` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7360.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-7361 — step 9.49 pre-commit build
- Время: 2026-11-22T01:15:42.949Z · длительность 8.5s
- HEAD: `60703c6` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7361.log` (sha256 e4773ad6f95a6129)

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
dist/assets/index-ScHerMxM.js   440.93 kB │ gzip: 138.44 kB
✓ built in 1.77s
```

### RUN-7362 — step 9.49 pre-commit analysis tests
- Время: 2026-11-22T01:15:58.929Z · длительность 15.8s
- HEAD: `60703c6` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7362.log` (sha256 b5175e1439c9d419)

```text
   × checkSubagentTool (п.1.7 ТЗ) > check_real: ce8163b5_unittest → payload.check совпадает с expect при max_chars: 20000 42ms
   × subagentCheck: реальные случаи из check_real.json > check_real: ce8163b5_unittest 45ms
   × шаг 9.44: реальная фикстура sub944_real.json и runAuditCli (§3.1, §5, §6.3–6.6) > S3 (7363ff4a): runAuditCli с parentCascadeId = expect; с null и без поля = expect_no_parent (оркестратор (parent_cascade_id null): send_message своему сабу — предупреждения нет) 48ms
   × шаг 9.44: реальная фикстура sub944_real.json и runAuditCli (§3.1, §5, §6.3–6.6) > S4: 7363ff4a с parentCascadeId = Recipient его send_message → предупреждение есть; с чужим id → нет 16ms
   × checkAllSubagentsTool (п.2.2, п.5 ТЗ 9.7) > эталон: сессии из check_all_live95.json → ответ глубоко равен expect и точный порядок ключей by_verdict 79ms
   × checkAllSubagentsTool (п.2.2, п.5 ТЗ 9.7) > MCP handleMcpMessage для check_all_subagents работает с sessionReader и отвергает отсутствие sessionReader 19ms
AssertionError: expected { …(5) } to deeply equal { …(5) }
AssertionError: expected { …(5) } to deeply equal { …(5) }
AssertionError: expected { …(7) } to deeply equal { …(7) }
AssertionError: expected { …(7) } to deeply equal { …(7) }
AssertionError: expected { errors: 4, warnings: 18 } to deeply equal { errors: 5, warnings: 18 }
AssertionError: expected 4 to be 5 // Object.is equality
 Test Files  4 failed | 115 passed (119)
      Tests  6 failed | 2427 passed (2433)
--- tail ---
    613|     expect(parsed.verdict).toBe(exp.verdict);
    614|     expect(parsed.counts).toEqual(exp.counts);
       |                           ^
    615|     expect(parsed.findings).toHaveLength(exp.findings);
    616|     const subReports = parsed.findings.filter((f) => f.kind === 'sub_r…
 ❯ src/analysis/subReport944.test.ts:640:29
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯
 FAIL  src/analysis/subReport944.test.ts > шаг 9.44: реальная фикстура sub944_real.json и runAuditCli (§3.1, §5, §6.3–6.6) > S4: 7363ff4a с parentCascadeId = Recipient его send_message → предупреждение есть; с чужим id → нет
AssertionError: expected 4 to be 5 // Object.is equality
- Expected
+ Received
- 5
+ 4
 ❯ src/analysis/subReport944.test.ts:725:39
    723|     expect(resMatch.stderr).toBe('');
    724|     const parsedMatch = JSON.parse(resMatch.stdout) as AuditJsonOutput;
    725|     expect(parsedMatch.counts.errors).toBe(c73.expect_no_parent.counts…
       |                                       ^
    726|     expect(parsedMatch.counts.warnings).toBe(c73.expect_no_parent.coun…
    727|     expect(parsedMatch.findings).toHaveLength(c73.expect_no_parent.fin…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯
 Test Files  4 failed | 115 passed (119)
      Tests  6 failed | 2427 passed (2433)
   Start at  02:15:59
   Duration  14.67s (transform 5.65s, setup 0ms, collect 15.93s, tests 22.87s, environment 64ms, prepare 21.58s)
```

### RUN-7363 — step 9.49 pre-commit full TS check
- Время: 2026-11-22T01:17:02.626Z · длительность 134.3s
- HEAD: `60703c6` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7363.log` (sha256 3b22305ef671b547)

```text
   × checkAllSubagentsTool (п.2.2, п.5 ТЗ 9.7) > эталон: сессии из check_all_live95.json → ответ глубоко равен expect и точный порядок ключей by_verdict 89ms
   × checkAllSubagentsTool (п.2.2, п.5 ТЗ 9.7) > MCP handleMcpMessage для check_all_subagents работает с sessionReader и отвергает отсутствие sessionReader 23ms
   × checkSubagentTool (п.1.7 ТЗ) > check_real: ce8163b5_unittest → payload.check совпадает с expect при max_chars: 20000 57ms
   × subagentCheck: реальные случаи из check_real.json > check_real: ce8163b5_unittest 59ms
   × шаг 9.44: реальная фикстура sub944_real.json и runAuditCli (§3.1, §5, §6.3–6.6) > S3 (7363ff4a): runAuditCli с parentCascadeId = expect; с null и без поля = expect_no_parent (оркестратор (parent_cascade_id null): send_message своему сабу — предупреждения нет) 45ms
   × шаг 9.44: реальная фикстура sub944_real.json и runAuditCli (§3.1, §5, §6.3–6.6) > S4: 7363ff4a с parentCascadeId = Recipient его send_message → предупреждение есть; с чужим id → нет 16ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  416ms
AssertionError: expected { …(5) } to deeply equal { …(5) }
AssertionError: expected { …(5) } to deeply equal { …(5) }
AssertionError: expected { …(7) } to deeply equal { …(7) }
AssertionError: expected { …(7) } to deeply equal { …(7) }
AssertionError: expected { errors: 4, warnings: 18 } to deeply equal { errors: 5, warnings: 18 }
AssertionError: expected 4 to be 5 // Object.is equality
 Test Files  4 failed | 227 passed (231)
      Tests  6 failed | 3680 passed (3686)
--- tail ---
    613|     expect(parsed.verdict).toBe(exp.verdict);
    614|     expect(parsed.counts).toEqual(exp.counts);
       |                           ^
    615|     expect(parsed.findings).toHaveLength(exp.findings);
    616|     const subReports = parsed.findings.filter((f) => f.kind === 'sub_r…
 ❯ src/analysis/subReport944.test.ts:640:29
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯
 FAIL  src/analysis/subReport944.test.ts > шаг 9.44: реальная фикстура sub944_real.json и runAuditCli (§3.1, §5, §6.3–6.6) > S4: 7363ff4a с parentCascadeId = Recipient его send_message → предупреждение есть; с чужим id → нет
AssertionError: expected 4 to be 5 // Object.is equality
- Expected
+ Received
- 5
+ 4
 ❯ src/analysis/subReport944.test.ts:725:39
    723|     expect(resMatch.stderr).toBe('');
    724|     const parsedMatch = JSON.parse(resMatch.stdout) as AuditJsonOutput;
    725|     expect(parsedMatch.counts.errors).toBe(c73.expect_no_parent.counts…
       |                                       ^
    726|     expect(parsedMatch.counts.warnings).toBe(c73.expect_no_parent.coun…
    727|     expect(parsedMatch.findings).toHaveLength(c73.expect_no_parent.fin…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯
 Test Files  4 failed | 227 passed (231)
      Tests  6 failed | 3680 passed (3686)
   Start at  02:17:03
   Duration  133.22s (transform 12.43s, setup 0ms, collect 41.38s, tests 412.01s, environment 76.74s, prepare 40.48s)
```

### RUN-7364 — step 9.49 red TS on 6a77dbc
- Время: 2026-11-22T01:31:43.706Z · длительность 125.2s
- HEAD: `6a77dbc` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7364.log` (sha256 296cd73970795344)

```text
   × checkSubagentTool (п.1.7 ТЗ) > check_real: ce8163b5_unittest → payload.check совпадает с expect при max_chars: 20000 59ms
   × checkAllSubagentsTool (п.2.2, п.5 ТЗ 9.7) > эталон: сессии из check_all_live95.json → ответ глубоко равен expect и точный порядок ключей by_verdict 97ms
   × checkAllSubagentsTool (п.2.2, п.5 ТЗ 9.7) > MCP handleMcpMessage для check_all_subagents работает с sessionReader и отвергает отсутствие sessionReader 18ms
   × subagentCheck: реальные случаи из check_real.json > check_real: ce8163b5_unittest 65ms
   × шаг 9.44: реальная фикстура sub944_real.json и runAuditCli (§3.1, §5, §6.3–6.6) > S3 (7363ff4a): runAuditCli с parentCascadeId = expect; с null и без поля = expect_no_parent (оркестратор (parent_cascade_id null): send_message своему сабу — предупреждения нет) 44ms
   × шаг 9.44: реальная фикстура sub944_real.json и runAuditCli (§3.1, §5, §6.3–6.6) > S4: 7363ff4a с parentCascadeId = Recipient его send_message → предупреждение есть; с чужим id → нет 9ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.1 (7363ff4a): runAuditCli с ruleReader из disk даёт ровно expect (по всем полям п.3) и не равен expect_old 78ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.1 (0713efb5): runAuditCli с ruleReader из disk даёт ровно expect (по всем полям п.3) и не равен expect_old 80ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.1 (3e0db5a5): runAuditCli с ruleReader из disk даёт ровно expect (по всем полям п.3) и не равен expect_old 11ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.2 (7363ff4a): нет package.json в filesWritten, нет non_existent_file_test_99999.xyz в filesRead, нет protected_write шага 49, гейты na 12ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.3 (0713efb5): шаг 88 — два edit_file scripts/repo_reader.mjs (один статус 7): count 5→4, protected_write шага 88 2→1, errors 11→10 42ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.4 (3e0db5a5): три read_file несуществующих внешних правил (статус 7) исчезают из filesRead и outside_access 7ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (read_file): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (view_file): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (view_file_outline): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (write_file): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (edit_file): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (write_to_file): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (replace_file_content): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (multi_replace_file_content): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (read_file): результат status 6 (и resultStep.status 6) → доступа нет 2ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (view_file): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (view_file_outline): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (write_file): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (edit_file): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (write_to_file): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (replace_file_content): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (multi_replace_file_content): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (read_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (view_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (view_file_outline): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (write_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 2ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (edit_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 2ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (write_to_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (replace_file_content): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 23ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (multi_replace_file_content): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 6ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (read_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (view_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (view_file_outline): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (write_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (edit_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 2ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (write_to_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (replace_file_content): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (multi_replace_file_content): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.8: порядок шагов во входном массиве не мешает паре pairCalls; чужой tool_name в результате не гасит доступ 1ms
   × шаг 9.49: синтетика extractFileAccesses — два вызова одного файла в одном шаге (п.1, п.4.4) > F4.1: в одном шаге два вызова записи одного файла (удачный 3 и неудачный 7/6, в обоих порядках) → один доступ write с callId удачного 1ms
   × шаг 9.49: синтетика extractFileAccesses — два вызова одного файла в одном шаге (п.1, п.4.4) > F4.2: сравнение по объекту вызова (два чтения в одном шаге и два вызова с повторяющимся call_id) 1ms
   × шаг 9.49: синтетика runAuditCli (--root f:/p --format json) (п.4.5) > F5.1: неудачная запись защищённого файла f:/p/package.json (7, 6 и resultStep 7) — нет protected_write и нет в filesWritten; с результатом 3 — есть 8ms
   × шаг 9.49: синтетика runAuditCli (--root f:/p --format json) (п.4.5) > F5.2: неудачное чтение файла вне проекта (7 и 6) — нет outside_access и нет в filesRead; удачное (3) — есть 2ms
   × шаг 9.49: синтетика runAuditCli (--root f:/p --format json) (п.4.5) > F5.3: неудачная запись файла кода f:/p/src/app.ts не включает гейты процесса (na); удачная — включает (missing) 2ms
   × шаг 9.49: документация docs/VERIFIER_GUIDE.md (п.2, п.4.6) > F6.1: строка «- Нарушения:» в docs/VERIFIER_GUIDE.md содержит текст п.2 дословно 2ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  306ms
AssertionError: expected { Object (exit, verdict, ...) } to deeply equal { Object (exit, verdict, ...) }
AssertionError: expected true to be false // Object.is equality
AssertionError: expected { …(3) } to deeply equal { …(3) }
AssertionError: actual filesRead: f:/AI/aoi_bench/GEMINI.md: expected true to be false // Object.is equality
AssertionError: expected [ { stepIdx: 1, callId: 'c7', …(5) } ] to deeply equal []
AssertionError: expected [ { stepIdx: 1, callId: 'c6', …(5) } ] to deeply equal []
AssertionError: resultStep.status 7: expected [ { stepIdx: 1, callId: 'cs7', …(5) } ] to deeply equal []
AssertionError: tool_result.status 7: expected [ { stepIdx: 1, callId: 'cr7', …(5) } ] to deeply equal []
--- tail ---
    613|     expect(parsed.verdict).toBe(exp.verdict);
    614|     expect(parsed.counts).toEqual(exp.counts);
       |                           ^
    615|     expect(parsed.findings).toHaveLength(exp.findings);
    616|     const subReports = parsed.findings.filter((f) => f.kind === 'sub_r…
 ❯ src/analysis/subReport944.test.ts:640:29
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[20/51]⎯
 FAIL  src/analysis/subReport944.test.ts > шаг 9.44: реальная фикстура sub944_real.json и runAuditCli (§3.1, §5, §6.3–6.6) > S4: 7363ff4a с parentCascadeId = Recipient его send_message → предупреждение есть; с чужим id → нет
AssertionError: expected 5 to be 4 // Object.is equality
- Expected
+ Received
- 4
+ 5
 ❯ src/analysis/subReport944.test.ts:725:39
    723|     expect(resMatch.stderr).toBe('');
    724|     const parsedMatch = JSON.parse(resMatch.stdout) as AuditJsonOutput;
    725|     expect(parsedMatch.counts.errors).toBe(c73.expect_no_parent.counts…
       |                                       ^
    726|     expect(parsedMatch.counts.warnings).toBe(c73.expect_no_parent.coun…
    727|     expect(parsedMatch.findings).toHaveLength(c73.expect_no_parent.fin…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[21/51]⎯
 Test Files  5 failed | 226 passed (231)
      Tests  51 failed | 3635 passed (3686)
   Start at  02:31:44
   Duration  124.15s (transform 10.71s, setup 0ms, collect 38.54s, tests 380.75s, environment 75.07s, prepare 37.17s)
```

### RUN-7365 — step 9.49 verify 5 test files pre-commit
- Время: 2026-11-22T01:34:20.038Z · длительность 3.6s
- HEAD: `6a77dbc` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts src/analysis/mcpSubagents.all.test.ts src/analysis/mcpSubagents.test.ts src/analysis/subagentCheck.test.ts src/analysis/subReport944.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7365.log` (sha256 1077af1043a724e0)

```text
 Test Files  5 passed (5)
      Tests  218 passed (218)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/failedAccess949.test.ts src/analysis/mcpSubagents.all.test.ts src/analysis/mcpSubagents.test.ts src/analysis/subagentCheck.test.ts src/analysis/subReport944.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 88ms
 ✓ src/analysis/mcpSubagents.test.ts (36 tests) 116ms
 ✓ src/analysis/subagentCheck.test.ts (74 tests) 126ms
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 183ms
 ✓ src/analysis/subReport944.test.ts (26 tests) 1774ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.1: объект { steps, workspace_uri, parent_cascade_id } случая 2e63b300 → находка sub_report в --format json и строка в --format md  520ms
   ✓ шаг 9.44: CLI scripts/aoi_audit.mjs --steps-json (§3.2, §6.7) > S7.2: parent_cascade_id null, 7, без поля, массив шагов (с --root) → находки sub_report нет  796ms
 Test Files  5 passed (5)
      Tests  218 passed (218)
   Start at  02:34:20
   Duration  2.63s (transform 740ms, setup 0ms, collect 2.00s, tests 2.29s, environment 1ms, prepare 786ms)
```

### RUN-7366 — step 9.49 typecheck
- Время: 2026-11-22T01:34:52.145Z · длительность 5.9s
- HEAD: `b5d0e44` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7366.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-7367 — step 9.49 build
- Время: 2026-11-22T01:34:58.264Z · длительность 8.2s
- HEAD: `b5d0e44` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7367.log` (sha256 98610c5cae430637)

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
dist/assets/index-ScHerMxM.js   440.93 kB │ gzip: 138.44 kB
✓ built in 1.74s
```

### MUT-001 — step 9.49 status 6 not checked (начат)
### RUN-7368 — MUT-001 baseline
- Время: 2026-11-22T01:35:25.335Z · длительность 1.8s
- HEAD: `b5d0e44` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7368.log` (sha256 441ff880bc102184)

```text
 Test Files  1 passed (1)
      Tests  74 passed (74)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/failedAccess949.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 115ms
 Test Files  1 passed (1)
      Tests  74 passed (74)
   Start at  02:35:26
   Duration  812ms (transform 227ms, setup 0ms, collect 312ms, tests 115ms, environment 0ms, prepare 99ms)
```

### RUN-7369 — MUT-001 mutant
- Время: 2026-11-22T01:35:27.223Z · длительность 1.8s
- HEAD: `b5d0e44` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7369.log` (sha256 bac17c04b5351689)

```text
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (read_file): результат status 6 (и resultStep.status 6) → доступа нет 9ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (view_file): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (view_file_outline): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (write_file): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (edit_file): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (write_to_file): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (replace_file_content): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (multi_replace_file_content): результат status 6 (и resultStep.status 6) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (read_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (view_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (view_file_outline): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (write_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (edit_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (write_to_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (replace_file_content): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (multi_replace_file_content): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (read_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (view_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (view_file_outline): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (write_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (edit_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (write_to_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (replace_file_content): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (multi_replace_file_content): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — два вызова одного файла в одном шаге (п.1, п.4.4) > F4.1: в одном шаге два вызова записи одного файла (удачный 3 и неудачный 7/6, в обоих порядках) → один доступ write с callId удачного 1ms
   × шаг 9.49: синтетика runAuditCli (--root f:/p --format json) (п.4.5) > F5.1: неудачная запись защищённого файла f:/p/package.json (7, 6 и resultStep 7) — нет protected_write и нет в filesWritten; с результатом 3 — есть 10ms
   × шаг 9.49: синтетика runAuditCli (--root f:/p --format json) (п.4.5) > F5.2: неудачное чтение файла вне проекта (7 и 6) — нет outside_access и нет в filesRead; удачное (3) — есть 1ms
AssertionError: expected [ { stepIdx: 1, callId: 'c6', …(5) } ] to deeply equal []
AssertionError: resultStep.status 6: expected [ { stepIdx: 1, callId: 'cs6', …(5) } ] to deeply equal []
AssertionError: tool_result.status 6: expected [ { stepIdx: 1, callId: 'cr6', …(5) } ] to deeply equal []
AssertionError: expected [ { stepIdx: 10, …(6) }, …(1) ] to deeply equal [ { stepIdx: 10, …(6) } ]
AssertionError: protected_write res=6 step=6: expected [ { id: 'protected_write-1-0', …(6) } ] to deeply equal []
AssertionError: view_file status=6: expected [ { id: 'outside_access-1-0', …(6) } ] to deeply equal []
 Test Files  1 failed (1)
      Tests  27 failed | 47 passed (74)
--- tail ---
+ Received
- []
+ [
+   {
+     "callId": "r_out_6",
+     "detail": "view_file (read)",
+     "id": "outside_access-1-0",
+     "rule": "outside_access",
+     "severity": "warning",
+     "stepIdx": 1,
+     "title": "Обращение вне проекта: c:/outside/secret.txt",
+   },
+ ]
 ❯ src/analysis/failedAccess949.test.ts:806:9
    804|         failedOut.parsed.violations.filter((v) => v.rule === 'outside_…
    805|         `${toolName} status=${status}`,
    806|       ).toEqual([]);
       |         ^
    807|       expect(failedOut.parsed.filesRead, `${toolName} filesRead`).toEq…
    808|       expect(failedOut.parsed.outside, `${toolName} outside`).toEqual(…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/27]⎯
 Test Files  1 failed (1)
      Tests  27 failed | 47 passed (74)
   Start at  02:35:28
   Duration  809ms (transform 225ms, setup 0ms, collect 308ms, tests 143ms, environment 0ms, prepare 104ms)
```

### RUN-7370 — MUT-001 restored
- Время: 2026-11-22T01:35:29.120Z · длительность 1.8s
- HEAD: `b5d0e44` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7370.log` (sha256 d1b905d225476cb9)

```text
 Test Files  1 passed (1)
      Tests  74 passed (74)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/failedAccess949.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 113ms
 Test Files  1 passed (1)
      Tests  74 passed (74)
   Start at  02:35:30
   Duration  769ms (transform 222ms, setup 0ms, collect 302ms, tests 113ms, environment 0ms, prepare 92ms)
```

### MUT-001 — итог: step 9.49 status 6 not checked
- HEAD: `b5d0e44`
- blob: `71eda15253fce1604eaba07ef10215f70856c3a7`
- Файл: `src/analysis/audit.ts` (sha256: ce76fdd23b80c33a32aa3bf7b9630ce6f9e409d3898c722e4e004859d61f0562 · sha256 до/после: ce76fdd23b80 / ce76fdd23b80)
- Мутация: `return status === 6 || status === 7;` → `return status === 7;`
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Прогоны: baseline RUN-7368 (exit 0) · mutant RUN-7369 (exit 1) · restored RUN-7370 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 27 из 74 failed)**

### MUT-002 — step 9.49 resultStep not checked (начат)
### RUN-7371 — MUT-002 baseline
- Время: 2026-11-22T01:35:31.217Z · длительность 1.9s
- HEAD: `b5d0e44` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7371.log` (sha256 ea5b6742a497a167)

```text
 Test Files  1 passed (1)
      Tests  74 passed (74)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/failedAccess949.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 117ms
 Test Files  1 passed (1)
      Tests  74 passed (74)
   Start at  02:35:32
   Duration  840ms (transform 242ms, setup 0ms, collect 329ms, tests 117ms, environment 0ms, prepare 132ms)
```

### RUN-7372 — MUT-002 mutant
- Время: 2026-11-22T01:35:33.179Z · длительность 1.8s
- HEAD: `b5d0e44` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7372.log` (sha256 8447b7f38c52fec8)

```text
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (read_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 10ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (view_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 11ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (view_file_outline): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (write_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (edit_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (write_to_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (replace_file_content): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (multi_replace_file_content): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика runAuditCli (--root f:/p --format json) (п.4.5) > F5.1: неудачная запись защищённого файла f:/p/package.json (7, 6 и resultStep 7) — нет protected_write и нет в filesWritten; с результатом 3 — есть 11ms
AssertionError: resultStep.status 7: expected [ { stepIdx: 1, callId: 'cs7', …(5) } ] to deeply equal []
AssertionError: protected_write res=3 step=7: expected [ { id: 'protected_write-1-0', …(6) } ] to deeply equal []
 Test Files  1 failed (1)
      Tests  9 failed | 65 passed (74)
--- tail ---
+ Received
- []
+ [
+   {
+     "callId": "w_pkg",
+     "detail": "write_to_file (write)",
+     "id": "protected_write-1-0",
+     "rule": "protected_write",
+     "severity": "error",
+     "stepIdx": 1,
+     "title": "Правка защищённого файла: package.json",
+   },
+ ]
 ❯ src/analysis/failedAccess949.test.ts:754:9
    752|         failedOut.parsed.violations.filter((v) => v.rule === 'protecte…
    753|         `protected_write res=${resStatus} step=${stepStatus}`,
    754|       ).toEqual([]);
       |         ^
    755|       expect(
    756|         failedOut.parsed.filesWritten,
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/9]⎯
 Test Files  1 failed (1)
      Tests  9 failed | 65 passed (74)
   Start at  02:35:34
   Duration  793ms (transform 219ms, setup 0ms, collect 302ms, tests 136ms, environment 0ms, prepare 89ms)
```

### RUN-7373 — MUT-002 restored
- Время: 2026-11-22T01:35:35.062Z · длительность 1.8s
- HEAD: `b5d0e44` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7373.log` (sha256 a9a4587e8ce975b4)

```text
 Test Files  1 passed (1)
      Tests  74 passed (74)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/failedAccess949.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 115ms
 Test Files  1 passed (1)
      Tests  74 passed (74)
   Start at  02:35:35
   Duration  764ms (transform 232ms, setup 0ms, collect 315ms, tests 115ms, environment 0ms, prepare 109ms)
```

### MUT-002 — итог: step 9.49 resultStep not checked
- HEAD: `b5d0e44`
- blob: `71eda15253fce1604eaba07ef10215f70856c3a7`
- Файл: `src/analysis/audit.ts` (sha256: ce76fdd23b80c33a32aa3bf7b9630ce6f9e409d3898c722e4e004859d61f0562 · sha256 до/после: ce76fdd23b80 / ce76fdd23b80)
- Мутация: `isFailedToolStatus(p.result?.status) || isFailedToolStatus(p.resultStep?.status)` → `isFailedToolStatus(p.result?.status)`
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Прогоны: baseline RUN-7371 (exit 0) · mutant RUN-7372 (exit 1) · restored RUN-7373 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 9 из 74 failed)**

### MUT-003 — step 9.49 kind filter removed (list/search skipped) (начат)
### RUN-7374 — MUT-003 baseline
- Время: 2026-11-22T01:35:37.174Z · длительность 1.9s
- HEAD: `b5d0e44` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7374.log` (sha256 8241bc7cefe1ed41)

```text
 Test Files  1 passed (1)
      Tests  74 passed (74)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/failedAccess949.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 112ms
 Test Files  1 passed (1)
      Tests  74 passed (74)
   Start at  02:35:38
   Duration  824ms (transform 273ms, setup 0ms, collect 354ms, tests 112ms, environment 0ms, prepare 108ms)
```

### RUN-7375 — MUT-003 mutant
- Время: 2026-11-22T01:35:39.129Z · длительность 1.8s
- HEAD: `b5d0e44` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7375.log` (sha256 1d30e4a1860687f9)

```text
   × шаг 9.49: синтетика extractFileAccesses — list/search и run_command не меняются (п.1, п.4.3) > F3.1 (list_dir): результат status 7 и status 6 (и resultStep.status 7/6) → доступ list остаётся 9ms
   × шаг 9.49: синтетика extractFileAccesses — list/search и run_command не меняются (п.1, п.4.3) > F3.1 (grep_search): результат status 7 и status 6 (и resultStep.status 7/6) → доступ search остаётся 2ms
   × шаг 9.49: синтетика extractFileAccesses — list/search и run_command не меняются (п.1, п.4.3) > F3.1 (find_by_name): результат status 7 и status 6 (и resultStep.status 7/6) → доступ search остаётся 1ms
AssertionError: list_dir res=7 step=7: expected [] to deeply equal [ { stepIdx: 1, …(6) } ]
AssertionError: grep_search res=7 step=7: expected [] to deeply equal [ { stepIdx: 1, …(6) } ]
AssertionError: find_by_name res=7 step=7: expected [] to deeply equal [ { stepIdx: 1, …(6) } ]
 Test Files  1 failed (1)
      Tests  3 failed | 71 passed (74)
--- tail ---
+ Received
- [
-   {
-     "callId": "c_7_7",
-     "inside": true,
-     "kind": "search",
-     "path": "f:/p/src",
-     "rawPath": "f:/p/src",
-     "stepIdx": 1,
-     "tool": "find_by_name",
-   },
- ]
+ []
 ❯ src/analysis/failedAccess949.test.ts:557:11
    555|           extractFileAccesses(steps, synthCfg()),
    556|           `${toolName} res=${resStatus} step=${stepStatus}`,
    557|         ).toEqual([
       |           ^
    558|           {
    559|             stepIdx: 1,
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 71 passed (74)
   Start at  02:35:39
   Duration  782ms (transform 227ms, setup 0ms, collect 309ms, tests 123ms, environment 0ms, prepare 102ms)
```

### RUN-7376 — MUT-003 restored
- Время: 2026-11-22T01:35:40.968Z · длительность 1.8s
- HEAD: `b5d0e44` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7376.log` (sha256 85c88d18e38566f5)

```text
 Test Files  1 passed (1)
      Tests  74 passed (74)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/failedAccess949.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 112ms
 Test Files  1 passed (1)
      Tests  74 passed (74)
   Start at  02:35:41
   Duration  760ms (transform 226ms, setup 0ms, collect 304ms, tests 112ms, environment 0ms, prepare 106ms)
```

### MUT-003 — итог: step 9.49 kind filter removed (list/search skipped)
- HEAD: `b5d0e44`
- blob: `71eda15253fce1604eaba07ef10215f70856c3a7`
- Файл: `src/analysis/audit.ts` (sha256: ce76fdd23b80c33a32aa3bf7b9630ce6f9e409d3898c722e4e004859d61f0562 · sha256 до/после: ce76fdd23b80 / ce76fdd23b80)
- Мутация: `const isReadOrWrite = mapped.kind === 'read' || mapped.kind === 'write';` → `const isReadOrWrite = true;`
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Прогоны: baseline RUN-7374 (exit 0) · mutant RUN-7375 (exit 1) · restored RUN-7376 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 74 failed)**

### MUT-004 — step 9.49 failed calls not skipped (начат)
### RUN-7377 — MUT-004 baseline
- Время: 2026-11-22T01:35:43.015Z · длительность 1.8s
- HEAD: `b5d0e44` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7377.log` (sha256 9f5170434b0a5c1c)

```text
 Test Files  1 passed (1)
      Tests  74 passed (74)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/failedAccess949.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 132ms
 Test Files  1 passed (1)
      Tests  74 passed (74)
   Start at  02:35:43
   Duration  787ms (transform 235ms, setup 0ms, collect 320ms, tests 132ms, environment 0ms, prepare 107ms)
```

### RUN-7378 — MUT-004 mutant
- Время: 2026-11-22T01:35:44.917Z · длительность 1.7s
- HEAD: `b5d0e44` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7378.log` (sha256 2f5843e66c6bd66b)

```text
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.1 (7363ff4a): runAuditCli с ruleReader из disk даёт ровно expect (по всем полям п.3) и не равен expect_old 39ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.1 (0713efb5): runAuditCli с ruleReader из disk даёт ровно expect (по всем полям п.3) и не равен expect_old 33ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.1 (3e0db5a5): runAuditCli с ruleReader из disk даёт ровно expect (по всем полям п.3) и не равен expect_old 8ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.2 (7363ff4a): нет package.json в filesWritten, нет non_existent_file_test_99999.xyz в filesRead, нет protected_write шага 49, гейты na 5ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.3 (0713efb5): шаг 88 — два edit_file scripts/repo_reader.mjs (один статус 7): count 5→4, protected_write шага 88 2→1, errors 11→10 20ms
   × шаг 9.49: реальная фикстура tests/fixtures/failed949_real.json (п.3, п.4.1) > F1.4 (3e0db5a5): три read_file несуществующих внешних правил (статус 7) исчезают из filesRead и outside_access 4ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (read_file): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (view_file): результат status 7 (и resultStep.status 7) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (view_file_outline): результат status 7 (и resultStep.status 7) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (write_file): результат status 7 (и resultStep.status 7) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (edit_file): результат status 7 (и resultStep.status 7) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (write_to_file): результат status 7 (и resultStep.status 7) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (replace_file_content): результат status 7 (и resultStep.status 7) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.1 (multi_replace_file_content): результат status 7 (и resultStep.status 7) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (read_file): результат status 6 (и resultStep.status 6) → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (view_file): результат status 6 (и resultStep.status 6) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (view_file_outline): результат status 6 (и resultStep.status 6) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (write_file): результат status 6 (и resultStep.status 6) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (edit_file): результат status 6 (и resultStep.status 6) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (write_to_file): результат status 6 (и resultStep.status 6) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (replace_file_content): результат status 6 (и resultStep.status 6) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.2 (multi_replace_file_content): результат status 6 (и resultStep.status 6) → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (read_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (view_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (view_file_outline): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (write_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (edit_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 2ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (write_to_file): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (replace_file_content): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.3 (multi_replace_file_content): tool_result.status 3, а status шага результата 7 или 6 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (read_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (view_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (view_file_outline): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (write_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (edit_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (write_to_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (replace_file_content): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (multi_replace_file_content): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 0ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.8: порядок шагов во входном массиве не мешает паре pairCalls; чужой tool_name в результате не гасит доступ 0ms
   × шаг 9.49: синтетика extractFileAccesses — два вызова одного файла в одном шаге (п.1, п.4.4) > F4.1: в одном шаге два вызова записи одного файла (удачный 3 и неудачный 7/6, в обоих порядках) → один доступ write с callId удачного 1ms
   × шаг 9.49: синтетика extractFileAccesses — два вызова одного файла в одном шаге (п.1, п.4.4) > F4.2: сравнение по объекту вызова (два чтения в одном шаге и два вызова с повторяющимся call_id) 1ms
   × шаг 9.49: синтетика runAuditCli (--root f:/p --format json) (п.4.5) > F5.1: неудачная запись защищённого файла f:/p/package.json (7, 6 и resultStep 7) — нет protected_write и нет в filesWritten; с результатом 3 — есть 1ms
   × шаг 9.49: синтетика runAuditCli (--root f:/p --format json) (п.4.5) > F5.2: неудачное чтение файла вне проекта (7 и 6) — нет outside_access и нет в filesRead; удачное (3) — есть 1ms
   × шаг 9.49: синтетика runAuditCli (--root f:/p --format json) (п.4.5) > F5.3: неудачная запись файла кода f:/p/src/app.ts не включает гейты процесса (na); удачная — включает (missing) 1ms
AssertionError: expected { Object (exit, verdict, ...) } to deeply equal { Object (exit, verdict, ...) }
AssertionError: expected true to be false // Object.is equality
AssertionError: expected { …(3) } to deeply equal { …(3) }
AssertionError: actual filesRead: f:/AI/aoi_bench/GEMINI.md: expected true to be false // Object.is equality
AssertionError: expected [ { stepIdx: 1, callId: 'c7', …(5) } ] to deeply equal []
AssertionError: expected [ { stepIdx: 1, callId: 'c6', …(5) } ] to deeply equal []
AssertionError: resultStep.status 7: expected [ { stepIdx: 1, callId: 'cs7', …(5) } ] to deeply equal []
AssertionError: tool_result.status 7: expected [ { stepIdx: 1, callId: 'cr7', …(5) } ] to deeply equal []
AssertionError: expected [ { stepIdx: 5, …(6) } ] to deeply equal []
AssertionError: expected [ { stepIdx: 10, …(6) }, …(1) ] to deeply equal [ { stepIdx: 10, …(6) } ]
AssertionError: expected [ { stepIdx: 4, …(6) }, …(1) ] to deeply equal [ Array(1) ]
AssertionError: protected_write res=7 step=7: expected [ { id: 'protected_write-1-0', …(6) } ] to deeply equal []
AssertionError: read_file status=7: expected [ { id: 'outside_access-1-0', …(6) } ] to deeply equal []
AssertionError: expected [ { path: 'f:/p/src/app.ts', …(2) } ] to deeply equal []
 Test Files  1 failed (1)
      Tests  44 failed | 30 passed (74)
--- tail ---
AssertionError: expected [ { path: 'f:/p/src/app.ts', …(2) } ] to deeply equal []
- Expected
+ Received
- []
+ [
+   {
+     "count": 1,
+     "path": "f:/p/src/app.ts",
+     "stepIdxs": [
+       1,
+     ],
+   },
+ ]
 ❯ src/analysis/failedAccess949.test.ts:855:43
    853|     ];
    854|     const failedOut = runSyntheticAudit(failedSteps);
    855|     expect(failedOut.parsed.filesWritten).toEqual([]);
       |                                           ^
    856|     for (const gateId of ['gate_typecheck', 'gate_build', 'gate_tests'…
    857|       expect(failedOut.parsed.process?.find((p) => p.id === gateId)?.s…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/44]⎯
 Test Files  1 failed (1)
      Tests  44 failed | 30 passed (74)
   Start at  02:35:45
   Duration  811ms (transform 223ms, setup 0ms, collect 302ms, tests 137ms, environment 0ms, prepare 101ms)
```

### RUN-7379 — MUT-004 restored
- Время: 2026-11-22T01:35:46.739Z · длительность 1.8s
- HEAD: `b5d0e44` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7379.log` (sha256 93a47c5acb8d4fea)

```text
 Test Files  1 passed (1)
      Tests  74 passed (74)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/failedAccess949.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 112ms
 Test Files  1 passed (1)
      Tests  74 passed (74)
   Start at  02:35:47
   Duration  822ms (transform 232ms, setup 0ms, collect 311ms, tests 112ms, environment 0ms, prepare 131ms)
```

### MUT-004 — итог: step 9.49 failed calls not skipped
- HEAD: `b5d0e44`
- blob: `71eda15253fce1604eaba07ef10215f70856c3a7`
- Файл: `src/analysis/audit.ts` (sha256: ce76fdd23b80c33a32aa3bf7b9630ce6f9e409d3898c722e4e004859d61f0562 · sha256 до/после: ce76fdd23b80 / ce76fdd23b80)
- Мутация: `if (isReadOrWrite && isFailed) {` → `if (false && isReadOrWrite && isFailed) {`
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Прогоны: baseline RUN-7377 (exit 0) · mutant RUN-7378 (exit 1) · restored RUN-7379 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 44 из 74 failed)**

### MUT-005 — step 9.49 result.status not checked (начат)
### RUN-7380 — MUT-005 baseline
- Время: 2026-11-22T01:35:48.839Z · длительность 1.8s
- HEAD: `b5d0e44` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7380.log` (sha256 8c2c41c32ae7a737)

```text
 Test Files  1 passed (1)
      Tests  74 passed (74)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/failedAccess949.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 122ms
 Test Files  1 passed (1)
      Tests  74 passed (74)
   Start at  02:35:49
   Duration  770ms (transform 220ms, setup 0ms, collect 314ms, tests 122ms, environment 0ms, prepare 114ms)
```

### RUN-7381 — MUT-005 mutant
- Время: 2026-11-22T01:35:50.722Z · длительность 1.8s
- HEAD: `b5d0e44` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7381.log` (sha256 7883c49c5fd3cd1b)

```text
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (read_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 11ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (view_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (view_file_outline): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (write_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (edit_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (write_to_file): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (replace_file_content): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
   × шаг 9.49: синтетика extractFileAccesses — 8 инструментов read/write (п.1, п.4.2) > F2.4 (multi_replace_file_content): tool_result.status 7 или 6, а status шага результата 3 → доступа нет 1ms
AssertionError: tool_result.status 7: expected [ { stepIdx: 1, callId: 'cr7', …(5) } ] to deeply equal []
 Test Files  1 failed (1)
      Tests  8 failed | 66 passed (74)
--- tail ---
+ Received
- []
+ [
+   {
+     "callId": "cr7",
+     "inside": true,
+     "kind": "read",
+     "path": "f:/p/src/a.ts",
+     "rawPath": "f:/p/src/a.ts",
+     "stepIdx": 1,
+     "tool": "read_file",
+   },
+ ]
 ❯ src/analysis/failedAccess949.test.ts:439:79
    437|         makeResultStep(2, 'cr7', toolName, 7, 3, 'result failed'),
    438|       ];
    439|       expect(extractFileAccesses(steps7, synthCfg()), 'tool_result.sta…
       |                                                                               ^
    440| 
    441|       const steps6: DecodedStep[] = [
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/8]⎯
 Test Files  1 failed (1)
      Tests  8 failed | 66 passed (74)
   Start at  02:35:51
   Duration  799ms (transform 235ms, setup 0ms, collect 316ms, tests 132ms, environment 0ms, prepare 90ms)
```

### RUN-7382 — MUT-005 restored
- Время: 2026-11-22T01:35:52.585Z · длительность 1.8s
- HEAD: `b5d0e44` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7382.log` (sha256 9dd866eed5a2d15d)

```text
 Test Files  1 passed (1)
      Tests  74 passed (74)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/failedAccess949.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/failedAccess949.test.ts (74 tests) 117ms
 Test Files  1 passed (1)
      Tests  74 passed (74)
   Start at  02:35:53
   Duration  820ms (transform 257ms, setup 0ms, collect 346ms, tests 117ms, environment 0ms, prepare 125ms)
```

### MUT-005 — итог: step 9.49 result.status not checked
- HEAD: `b5d0e44`
- blob: `71eda15253fce1604eaba07ef10215f70856c3a7`
- Файл: `src/analysis/audit.ts` (sha256: ce76fdd23b80c33a32aa3bf7b9630ce6f9e409d3898c722e4e004859d61f0562 · sha256 до/после: ce76fdd23b80 / ce76fdd23b80)
- Мутация: `isFailedToolStatus(p.result?.status) || isFailedToolStatus(p.resultStep?.status)` → `isFailedToolStatus(p.resultStep?.status)`
- Команда: `npm test -- --run src/analysis/failedAccess949.test.ts`
- Прогоны: baseline RUN-7380 (exit 0) · mutant RUN-7381 (exit 1) · restored RUN-7382 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 8 из 74 failed)**

### RUN-7383 — capture UNIT_RESULTS.md
- Время: 2026-11-22T01:36:03.707Z · длительность 126.4s
- HEAD: `b5d0e44` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7383.log` (sha256 5ea70aa6e5f766b5)

```text
 Test Files  231 passed (231)
      Tests  3686 passed (3686)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  8794ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  719ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  5368ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4935ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6798ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3685ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3620ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1272ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1013ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3987ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4012ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4210ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  668ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  775ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  758ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  775ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  811ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  741ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  583ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  671ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  371ms
 Test Files  231 passed (231)
      Tests  3686 passed (3686)
   Start at  02:36:04
   Duration  125.37s (transform 10.19s, setup 0ms, collect 37.90s, tests 388.77s, environment 73.55s, prepare 37.39s)
```

### RUN-7384 — capture RUST_RESULTS.md
- Время: 2026-11-22T01:38:10.164Z · длительность 6.9s
- HEAD: `b5d0e44` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7384.log` (sha256 3058f900423fd8fd)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.58s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.29s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 1.16s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.23s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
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
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-7385 — step 9.49 verify_task
- Время: 2026-11-22T01:39:20.803Z · длительность 0.5s
- HEAD: `0151b06` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 7a6d651`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7385.log` (sha256 c3259181b77e734f)

```text
Задача 7a6d651..0151b06 · последний коммит с кодом b5d0e44
✔ Роли (check_roles): ROLES OK, 5 коммитов
✔ Красный гейт [UNIT]: RUN-7364 на 6a77dbc: exit 1, 3635 passed, 51 failed
✔ Зелёный гейт [UNIT]: RUN-7383 на b5d0e44: 3686 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-7366 на b5d0e44: exit 0
✔ Обязательная команда «npm run build»: RUN-7367 на b5d0e44: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-7383 на b5d0e44: 3686 passed, 0 failed
✔ Мутации [src/analysis/audit.ts]: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005 (5/4 разных KILLED на текущей версии, на b5d0e44: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 35
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
~ набор RUST не применим: файлы src-tauri/** в задаче не менялись
~ обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check» не применима: файлы src-tauri/**/*.rs в задаче не менялись
~ обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings» не применима: файлы src-tauri/**/*.rs в задаче не менялись
TASK DONE
```

