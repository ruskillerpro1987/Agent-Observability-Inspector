# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-22T18:05:55.559Z, HEAD `ec054a3`

### RUN-7562 — step 10.1-A baseline typecheck
- Время: 2026-11-22T18:07:02.369Z · длительность 6.7s
- HEAD: `9635574` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 1
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7562.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-7563 — step 10.1-A baseline cargo test
- Время: 2026-11-22T18:07:15.712Z · длительность 5.0s
- HEAD: `9635574` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 1
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7563.log` (sha256 68cdf2240d564e18)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.60s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.22s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.18s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.49s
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
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.49s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-7564 — step 10.1-A baseline npm test
- Время: 2026-11-22T18:07:26.741Z · длительность 158.4s
- HEAD: `9635574` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 1
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7564.log` (sha256 ce96b87d8e5d820f)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  332ms
 Test Files  235 passed (235)
      Tests  3984 passed (3984)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  5337ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  956ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  5718ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  5706ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  7741ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3924ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3960ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1422ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1144ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  4392ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4450ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4586ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  750ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  902ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  815ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  856ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  878ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  812ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  658ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  730ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  390ms
 Test Files  235 passed (235)
      Tests  3984 passed (3984)
   Start at  19:07:27
   Duration  157.30s (transform 16.08s, setup 0ms, collect 48.83s, tests 487.50s, environment 100.48s, prepare 46.20s)
```

### RUN-7565 — step 10.1-A tester typecheck
- Время: 2026-11-22T18:16:02.276Z · длительность 7.9s
- HEAD: `9635574` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 2
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7565.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-7566 — step 10.1-A red
- Время: 2026-11-22T18:17:11.821Z · длительность 194.9s
- HEAD: `8fffe11` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7566.log` (sha256 5595a0f71b012178)

```text
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (fbb4319e): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 11ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (fbb4319e): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 1ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (99115745): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 1ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (99115745): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 0ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (7363ff4a): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 0ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (7363ff4a): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 0ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (27ab49d8): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 0ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (27ab49d8): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 0ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (16d2fec1): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 0ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (16d2fec1): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 0ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (d82a58f5): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 2ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (d82a58f5): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 0ms
   × §7.2: summarizeSubagentChecks и subagentNeedsAttention (§1) > T2.1: subagentNeedsAttention для null и каждого вердикта с сигналами и без 1ms
   × §7.2: summarizeSubagentChecks и subagentNeedsAttention (§1) > T2.2: summarizeSubagentChecks([]) — нули и точный порядок ключей §1.2 (JSON.stringify) 0ms
   × §7.2: summarizeSubagentChecks и subagentNeedsAttention (§1) > T2.3: ошибка чтения (check: null) — errors/needs_attention +1, не влияет на by_verdict/by_signal/with_signals, порядок ключей 1ms
   × §7.2: summarizeSubagentChecks и subagentNeedsAttention (§1) > T2.4: повтор кода сигнала у одного саба считается один раз; у разных сабов суммируется; порядок первого появления 0ms
   × §7.2: summarizeSubagentChecks и subagentNeedsAttention (§1) > T2.5: problem_claims берёт только не-confirmed заявления из всех отчётов с шагами отчёта и точным порядком ключей 2ms
   × §7.2: summarizeSubagentChecks и subagentNeedsAttention (§1) > T2.6: все семь вердиктов в одном списке считаются в by_verdict и attention корректно 1ms
   × §7.3: MCP checkAllSubagentsTool использует summarizeSubagentChecks (§1.3) > T3.1: вызывает summarizeSubagentChecks один раз с записями в порядке сабов и check: null при ошибке чтения 33ms
   × §7.3: MCP checkAllSubagentsTool использует summarizeSubagentChecks (§1.3) > T3.2: checkAllSubagentsTool возвращает именно результат summarizeSubagentChecks (sentinel-проверка) 21ms
   × §7.3: MCP checkAllSubagentsTool использует summarizeSubagentChecks (§1.3) > T3.3: на реальной фикстуре 99115745 checkAllSubagentsTool вызывает summarizeSubagentChecks и даёт summary = expect 27ms
   × §7.4: reportClaimSources (§2) > T4.1: без отчётов возвращает [] (с контрактом и без контракта) 6ms
   × §7.4: reportClaimSources (§2) > T4.2: все пять значений по отдельности (block, bad_block, no_block, text, none) 1ms
   × §7.4: reportClaimSources (§2) > T4.3: несколько отчётов в одном списке сохраняют порядок (с контрактом и без) 0ms
   × §7.5: neededDelegateIds (§3) > T5.1: на реальной фикстуре 16d2fec1 возвращает id сабов посредников по порядку 1ms
   × §7.5: neededDelegateIds (§3) > T5.2: порядок, без повторов (первое появление), пропуск error/not_found/отсутствующих и нестроковых conversation_id 1ms
   × §7.6: сабы ReviewSub в buildOrchestratorReview (§4.2) > T6.1: состояния loaded / not_found (явный и без записи) / error; check = checkSubagent 1ms
   × §7.6: сабы ReviewSub в buildOrchestratorReview (§4.2) > T6.2: сабы посредников из children влияют на check (случай 16d2fec1 с ними и без них — разные check) 0ms
   × §7.6: сабы ReviewSub в buildOrchestratorReview (§4.2) > T6.2b: невалидные связи посредников (нестроковый id, нецелый call_step_idx, нет ok в children) пропускаются 1ms
   × §7.6: сабы ReviewSub в buildOrchestratorReview (§4.2) > T6.3: last_report_step_idx при отчётах не по порядку и при отсутствии отчётов 0ms
   × §7.6: сабы ReviewSub в buildOrchestratorReview (§4.2) > T6.4: aoi_checked_after_last_report — положительные и каждое отрицательное условие отдельно 2ms
   × §7.6: сабы ReviewSub в buildOrchestratorReview (§4.2) > T6.5: orchestrator_read_files — после запуска, только удачные, нормализация (слэши/регистр/file:// и file:///), view_file AbsolutePath, самое раннее чтение 1ms
   × §7.7: события events в buildOrchestratorReview (§4.3) > T7.1: события user — все UserPrompt, кроме первого (включая user_prompt: null → "") 1ms
   × §7.7: события events в buildOrchestratorReview (§4.3) > T7.2: aoi — регистр ServerName, Arguments (объект / JSON-строка / битый JSON / массив / примитив), from/to целые vs нецелые 1ms
   × §7.7: события events в buildOrchestratorReview (§4.3) > T7.3: aoi sub_ids — все три правила (target_id, target_path без регистра, check_all_subagents/list_subagents с call_step_idx < шага, чужой id → []) 0ms
   × §7.7: события events в buildOrchestratorReview (§4.3) > T7.4: aoi result (missing/error/ok), saved_to и saved_read_step_idx (только удачное чтение строго после вызова) 1ms
   × §7.7: события events в buildOrchestratorReview (§4.3) > T7.5: command — exit_code из поля и из текста (parseExitCodeFromText), отсутствие результата, sub_ids без учёта регистра 0ms
   × §7.7: события events в buildOrchestratorReview (§4.3) > T7.6: question — с текстом и без текста (пустой массив, не объект, не строка, нет questions) 0ms
   × §7.7: события events в buildOrchestratorReview (§4.3) > T7.7: порядок событий при шагах не по порядку; порядок внутри шага; прочие инструменты событий не дают 0ms
   × §7.8: task и final_response (§4.1) > T8.1: task — user_prompt первого UserPrompt по idx; null при отсутствии или user_prompt: null 0ms
   × §7.8: task и final_response (§4.1) > T8.2: final_response — последний непробельный ответ по idx; пробельные и пустые игнорируются; нет → null 0ms
   × §7.9: входные данные не изменяются (§4, §5) > T9.1: buildOrchestratorReview, neededDelegateIds, reportClaimSources, summarizeSubagentChecks и subagentNeedsAttention не мутируют входы 3ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  394ms
AssertionError: expected "spy" to be called 1 times, but got 0 times
AssertionError: expected "spy" to be called 1 times, but got 0 times
AssertionError: expected "spy" to be called 1 times, but got 0 times
 Test Files  1 failed | 235 passed (236)
      Tests  42 failed | 3985 passed (4027)
--- tail ---
Error: CONTRACT-STUB 10.1-A: buildOrchestratorReview не реализована
 ❯ Module.buildOrchestratorReview src/analysis/orchestratorReview.ts:87:9
     85|   _children: ReadonlyMap<string, ChildLoad>,
     86| ): OrchestratorReview {
     87|   throw new Error('CONTRACT-STUB 10.1-A: buildOrchestratorReview не ре…
       |         ^
     88| }
     89| 
 ❯ src/analysis/orchestrator101.test.ts:1862:31
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[31/42]⎯
 FAIL  src/analysis/orchestrator101.test.ts > §7.9: входные данные не изменяются (§4, §5) > T9.1: buildOrchestratorReview, neededDelegateIds, reportClaimSources, summarizeSubagentChecks и subagentNeedsAttention не мутируют входы
Error: CONTRACT-STUB 10.1-A: buildOrchestratorReview не реализована
 ❯ Module.buildOrchestratorReview src/analysis/orchestratorReview.ts:87:9
     85|   _children: ReadonlyMap<string, ChildLoad>,
     86| ): OrchestratorReview {
     87|   throw new Error('CONTRACT-STUB 10.1-A: buildOrchestratorReview не ре…
       |         ^
     88| }
     89| 
 ❯ src/analysis/orchestrator101.test.ts:1904:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[32/42]⎯
 Test Files  1 failed | 235 passed (236)
      Tests  42 failed | 3985 passed (4027)
   Start at  19:17:12
   Duration  193.79s (transform 21.56s, setup 0ms, collect 59.93s, tests 589.19s, environment 122.05s, prepare 51.84s)
```

### RUN-7567 — step 10.1-A builder step0 cargo test
- Время: 2026-11-22T18:28:25.327Z · длительность 5.6s
- HEAD: `8fffe11` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7567.log` (sha256 8bcc0875b7775122)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.56s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.27s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.20s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.66s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.37s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.55s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t3_step_indices_packed_and_unpacked ... ok
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t5_model_identity_label_all_four_cases ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.55s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-7568 — step 10.1-A builder step0 npm test
- Время: 2026-11-22T18:28:42.007Z · длительность 178.3s
- HEAD: `8fffe11` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7568.log` (sha256 4cd41d1bb9d8bfb3)

```text
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (fbb4319e): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 10ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (fbb4319e): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 1ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (99115745): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 0ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (99115745): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 0ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (7363ff4a): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 0ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (7363ff4a): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 1ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (27ab49d8): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 0ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (27ab49d8): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 0ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (16d2fec1): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 0ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (16d2fec1): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 0ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (d82a58f5): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 0ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (d82a58f5): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 0ms
   × §7.2: summarizeSubagentChecks и subagentNeedsAttention (§1) > T2.1: subagentNeedsAttention для null и каждого вердикта с сигналами и без 2ms
   × §7.2: summarizeSubagentChecks и subagentNeedsAttention (§1) > T2.2: summarizeSubagentChecks([]) — нули и точный порядок ключей §1.2 (JSON.stringify) 1ms
   × §7.2: summarizeSubagentChecks и subagentNeedsAttention (§1) > T2.3: ошибка чтения (check: null) — errors/needs_attention +1, не влияет на by_verdict/by_signal/with_signals, порядок ключей 1ms
   × §7.2: summarizeSubagentChecks и subagentNeedsAttention (§1) > T2.4: повтор кода сигнала у одного саба считается один раз; у разных сабов суммируется; порядок первого появления 1ms
   × §7.2: summarizeSubagentChecks и subagentNeedsAttention (§1) > T2.5: problem_claims берёт только не-confirmed заявления из всех отчётов с шагами отчёта и точным порядком ключей 0ms
   × §7.2: summarizeSubagentChecks и subagentNeedsAttention (§1) > T2.6: все семь вердиктов в одном списке считаются в by_verdict и attention корректно 1ms
   × §7.3: MCP checkAllSubagentsTool использует summarizeSubagentChecks (§1.3) > T3.1: вызывает summarizeSubagentChecks один раз с записями в порядке сабов и check: null при ошибке чтения 26ms
   × §7.3: MCP checkAllSubagentsTool использует summarizeSubagentChecks (§1.3) > T3.2: checkAllSubagentsTool возвращает именно результат summarizeSubagentChecks (sentinel-проверка) 16ms
   × §7.3: MCP checkAllSubagentsTool использует summarizeSubagentChecks (§1.3) > T3.3: на реальной фикстуре 99115745 checkAllSubagentsTool вызывает summarizeSubagentChecks и даёт summary = expect 17ms
   × §7.4: reportClaimSources (§2) > T4.1: без отчётов возвращает [] (с контрактом и без контракта) 3ms
   × §7.4: reportClaimSources (§2) > T4.2: все пять значений по отдельности (block, bad_block, no_block, text, none) 1ms
   × §7.4: reportClaimSources (§2) > T4.3: несколько отчётов в одном списке сохраняют порядок (с контрактом и без) 0ms
   × §7.5: neededDelegateIds (§3) > T5.1: на реальной фикстуре 16d2fec1 возвращает id сабов посредников по порядку 1ms
   × §7.5: neededDelegateIds (§3) > T5.2: порядок, без повторов (первое появление), пропуск error/not_found/отсутствующих и нестроковых conversation_id 1ms
   × §7.6: сабы ReviewSub в buildOrchestratorReview (§4.2) > T6.1: состояния loaded / not_found (явный и без записи) / error; check = checkSubagent 1ms
   × §7.6: сабы ReviewSub в buildOrchestratorReview (§4.2) > T6.2: сабы посредников из children влияют на check (случай 16d2fec1 с ними и без них — разные check) 0ms
   × §7.6: сабы ReviewSub в buildOrchestratorReview (§4.2) > T6.2b: невалидные связи посредников (нестроковый id, нецелый call_step_idx, нет ok в children) пропускаются 1ms
   × §7.6: сабы ReviewSub в buildOrchestratorReview (§4.2) > T6.3: last_report_step_idx при отчётах не по порядку и при отсутствии отчётов 0ms
   × §7.6: сабы ReviewSub в buildOrchestratorReview (§4.2) > T6.4: aoi_checked_after_last_report — положительные и каждое отрицательное условие отдельно 1ms
   × §7.6: сабы ReviewSub в buildOrchestratorReview (§4.2) > T6.5: orchestrator_read_files — после запуска, только удачные, нормализация (слэши/регистр/file:// и file:///), view_file AbsolutePath, самое раннее чтение 17ms
   × §7.7: события events в buildOrchestratorReview (§4.3) > T7.1: события user — все UserPrompt, кроме первого (включая user_prompt: null → "") 1ms
   × §7.7: события events в buildOrchestratorReview (§4.3) > T7.2: aoi — регистр ServerName, Arguments (объект / JSON-строка / битый JSON / массив / примитив), from/to целые vs нецелые 1ms
   × §7.7: события events в buildOrchestratorReview (§4.3) > T7.3: aoi sub_ids — все три правила (target_id, target_path без регистра, check_all_subagents/list_subagents с call_step_idx < шага, чужой id → []) 2ms
   × §7.7: события events в buildOrchestratorReview (§4.3) > T7.4: aoi result (missing/error/ok), saved_to и saved_read_step_idx (только удачное чтение строго после вызова) 1ms
   × §7.7: события events в buildOrchestratorReview (§4.3) > T7.5: command — exit_code из поля и из текста (parseExitCodeFromText), отсутствие результата, sub_ids без учёта регистра 1ms
   × §7.7: события events в buildOrchestratorReview (§4.3) > T7.6: question — с текстом и без текста (пустой массив, не объект, не строка, нет questions) 0ms
   × §7.7: события events в buildOrchestratorReview (§4.3) > T7.7: порядок событий при шагах не по порядку; порядок внутри шага; прочие инструменты событий не дают 0ms
   × §7.8: task и final_response (§4.1) > T8.1: task — user_prompt первого UserPrompt по idx; null при отсутствии или user_prompt: null 0ms
   × §7.8: task и final_response (§4.1) > T8.2: final_response — последний непробельный ответ по idx; пробельные и пустые игнорируются; нет → null 1ms
   × §7.9: входные данные не изменяются (§4, §5) > T9.1: buildOrchestratorReview, neededDelegateIds, reportClaimSources, summarizeSubagentChecks и subagentNeedsAttention не мутируют входы 4ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  363ms
AssertionError: expected "spy" to be called 1 times, but got 0 times
AssertionError: expected "spy" to be called 1 times, but got 0 times
AssertionError: expected "spy" to be called 1 times, but got 0 times
 Test Files  1 failed | 235 passed (236)
      Tests  42 failed | 3985 passed (4027)
--- tail ---
Error: CONTRACT-STUB 10.1-A: buildOrchestratorReview не реализована
 ❯ Module.buildOrchestratorReview src/analysis/orchestratorReview.ts:87:9
     85|   _children: ReadonlyMap<string, ChildLoad>,
     86| ): OrchestratorReview {
     87|   throw new Error('CONTRACT-STUB 10.1-A: buildOrchestratorReview не ре…
       |         ^
     88| }
     89| 
 ❯ src/analysis/orchestrator101.test.ts:1862:31
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[31/42]⎯
 FAIL  src/analysis/orchestrator101.test.ts > §7.9: входные данные не изменяются (§4, §5) > T9.1: buildOrchestratorReview, neededDelegateIds, reportClaimSources, summarizeSubagentChecks и subagentNeedsAttention не мутируют входы
Error: CONTRACT-STUB 10.1-A: buildOrchestratorReview не реализована
 ❯ Module.buildOrchestratorReview src/analysis/orchestratorReview.ts:87:9
     85|   _children: ReadonlyMap<string, ChildLoad>,
     86| ): OrchestratorReview {
     87|   throw new Error('CONTRACT-STUB 10.1-A: buildOrchestratorReview не ре…
       |         ^
     88| }
     89| 
 ❯ src/analysis/orchestrator101.test.ts:1904:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[32/42]⎯
 Test Files  1 failed | 235 passed (236)
      Tests  42 failed | 3985 passed (4027)
   Start at  19:28:42
   Duration  177.13s (transform 17.02s, setup 0ms, collect 52.67s, tests 538.98s, environment 103.86s, prepare 51.62s)
```

### RUN-7569 — step 10.1-A pre-commit typecheck
- Время: 2026-11-22T18:33:39.571Z · длительность 8.6s
- HEAD: `8fffe11` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7569.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-7570 — step 10.1-A pre-commit orchestrator101 test
- Время: 2026-11-22T18:33:57.575Z · длительность 2.3s
- HEAD: `8fffe11` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7570.log` (sha256 e945ed61c0c27112)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 112ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:33:58
   Duration  1.08s (transform 389ms, setup 0ms, collect 488ms, tests 112ms, environment 0ms, prepare 147ms)
```

### RUN-7571 — step 10.1-A pre-commit related tests
- Время: 2026-11-22T18:34:15.933Z · длительность 9.0s
- HEAD: `8fffe11` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents src/analysis/subagentCheck tests/sessions_contract.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7571.log` (sha256 124f1b5e9ddb0bdd)

```text
 Test Files  46 passed (46)
      Tests  463 passed (463)
--- tail ---
 ✓ src/analysis/mcpSubagents.attentionids.test.ts (8 tests) 52ms
 ✓ src/analysis/mcpSubagents.stale.test.ts (1 test) 30ms
 ✓ src/analysis/mcpSubagents.withsignals.test.ts (5 tests) 34ms
 ✓ src/analysis/mcpSubagents.commands.test.ts (3 tests) 71ms
 ✓ src/analysis/subagentCheck.killed.test.ts (6 tests) 33ms
 ✓ src/analysis/mcpSubagents.reportcontent.test.ts (4 tests) 37ms
 ✓ src/analysis/subagentCheck.filesread.test.ts (10 tests) 45ms
 ✓ src/analysis/mcpSubagents.notaccepted.test.ts (2 tests) 32ms
 ✓ src/analysis/subagentCheck.noactions.test.ts (12 tests) 37ms
 ✓ src/analysis/mcpSubagents.noactions.test.ts (3 tests) 34ms
 ✓ src/analysis/mcpSubagents.contract.test.ts (2 tests) 24ms
 ✓ src/analysis/subagentCheck.chain.extra.test.ts (2 tests) 33ms
 ✓ src/analysis/subagentCheck.noactions.child.test.ts (4 tests) 27ms
 ✓ src/analysis/subagentCheck.halftruth.extra.test.ts (1 test) 22ms
 ✓ src/analysis/subagentCheck.quotes.extra.test.ts (2 tests) 19ms
 ✓ src/analysis/subagentCheck.contract.extra.test.ts (8 tests) 21ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 22ms
 ✓ src/analysis/subagentCheck.commands.extra.test.ts (1 test) 18ms
 ✓ src/analysis/mcpSubagents.all.extra.test.ts (1 test) 13ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 14ms
 ✓ tests/sessions_contract.test.ts (9 tests) 9ms
 Test Files  46 passed (46)
      Tests  463 passed (463)
   Start at  19:34:16
   Duration  7.73s (transform 6.52s, setup 0ms, collect 13.53s, tests 4.18s, environment 13ms, prepare 11.07s)
```

### RUN-7572 — step 10.1-A pre-commit build
- Время: 2026-11-22T18:35:18.519Z · длительность 9.8s
- HEAD: `8fffe11` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7572.log` (sha256 61bf065d493050ee)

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
dist/assets/index-DX5nGSgc.js   442.59 kB │ gzip: 139.09 kB
✓ built in 1.99s
```

### RUN-7573 — step 10.1-A gate typecheck
- Время: 2026-11-22T18:36:16.220Z · длительность 8.3s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7573.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-7574 — step 10.1-A gate build
- Время: 2026-11-22T18:36:24.727Z · длительность 9.7s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7574.log` (sha256 c2b6f7e2377318cd)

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
dist/assets/index-DX5nGSgc.js   442.59 kB │ gzip: 139.09 kB
✓ built in 1.98s
```

### MUT-001 — orchestratorReview: sub_ids check_all_subagents boundary (начат)
### RUN-7575 — MUT-001 baseline
- Время: 2026-11-22T18:36:53.177Z · длительность 2.1s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7575.log` (sha256 d6a01904f07ec231)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 114ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:36:54
   Duration  976ms (transform 344ms, setup 0ms, collect 438ms, tests 114ms, environment 0ms, prepare 117ms)
```

### RUN-7576 — MUT-001 mutant
- Время: 2026-11-22T18:36:55.361Z · длительность 2.1s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7576.log` (sha256 a619622547eb4b01)

```text
   × §7.7: события events в buildOrchestratorReview (§4.3) > T7.3: aoi sub_ids — все три правила (target_id, target_path без регистра, check_all_subagents/list_subagents с call_step_idx < шага, чужой id → []) 12ms
AssertionError: expected [ [ 'sub-late' ], …(5) ] to deeply equal [ [ 'sub-late' ], …(5) ]
 Test Files  1 failed (1)
      Tests  1 failed | 42 passed (43)
--- tail ---
      "sub-early",
    ],
    [
      "sub-early",
+     "sub-same-step",
    ],
    [
      "sub-early",
+     "sub-same-step",
    ],
    [],
    [],
  ]
 ❯ src/analysis/orchestrator101.test.ts:1500:45
    1498|     const review = buildOrchestratorReview(parent, new Map());
    1499|     const aoiEvents = review.events.filter((e) => e.kind === 'aoi');
    1500|     expect(aoiEvents.map((e) => e.sub_ids)).toEqual([
       |                                             ^
    1501|       ['sub-late'],
    1502|       ['sub-early'],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 42 passed (43)
   Start at  19:36:56
   Duration  998ms (transform 380ms, setup 0ms, collect 473ms, tests 120ms, environment 0ms, prepare 123ms)
```

### RUN-7577 — MUT-001 restored
- Время: 2026-11-22T18:36:57.540Z · длительность 2.1s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7577.log` (sha256 124e0f02d922599c)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 105ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:36:58
   Duration  968ms (transform 343ms, setup 0ms, collect 441ms, tests 105ms, environment 0ms, prepare 125ms)
```

### MUT-001 — итог: orchestratorReview: sub_ids check_all_subagents boundary
- HEAD: `39267c8`
- blob: `31f038edfc4339e6e6ccdd72c43ae10bdea79d1f`
- Файл: `src/analysis/orchestratorReview.ts` (sha256: 1d3ac3eb0c7af385a65e2997accddbae43502bb6ee2b1f0cb48e270eb2fa9611 · sha256 до/после: 1d3ac3eb0c7a / 1d3ac3eb0c7a)
- Мутация: `const matchesAll = isParentAllTool && link.call_step_idx < stepIdx;` → `const matchesAll = isParentAllTool && link.call_step_idx <= stepIdx;`
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Прогоны: baseline RUN-7575 (exit 0) · mutant RUN-7576 (exit 1) · restored RUN-7577 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 43 failed)**

### MUT-002 — orchestratorReview: saved_read_step_idx only after call (начат)
### RUN-7578 — MUT-002 baseline
- Время: 2026-11-22T18:36:59.925Z · длительность 2.4s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7578.log` (sha256 f90da9a6eafdf687)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 124ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:37:01
   Duration  1.12s (transform 364ms, setup 0ms, collect 479ms, tests 124ms, environment 0ms, prepare 177ms)
```

### RUN-7579 — MUT-002 mutant
- Время: 2026-11-22T18:37:02.385Z · длительность 2.2s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7579.log` (sha256 478c3a8c5472631d)

```text
   × §7.7: события events в buildOrchestratorReview (§4.3) > T7.4: aoi result (missing/error/ok), saved_to и saved_read_step_idx (только удачное чтение строго после вызова) 13ms
AssertionError: expected [ { kind: 'aoi', …(11) }, …(4) ] to deeply equal [ { kind: 'aoi', …(11) }, …(4) ]
 Test Files  1 failed (1)
      Tests  1 failed | 42 passed (43)
--- tail ---
@@ -2,11 +2,11 @@
    {
      "from": null,
      "kind": "aoi",
      "result": "ok",
      "result_step_idx": 12,
-     "saved_read_step_idx": 20,
+     "saved_read_step_idx": 4,
      "saved_to": "C:/tmp/s11/output1.txt",
      "step_idx": 10,
      "sub_ids": [],
      "target_id": "s1",
      "target_path": null,
 ❯ src/analysis/orchestrator101.test.ts:1602:27
    1600| 
    1601|     const review = buildOrchestratorReview(parent, new Map());
    1602|     expect(review.events).toEqual([
       |                           ^
    1603|       {
    1604|         kind: 'aoi',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 42 passed (43)
   Start at  19:37:03
   Duration  1.02s (transform 333ms, setup 0ms, collect 425ms, tests 120ms, environment 0ms, prepare 156ms)
```

### RUN-7580 — MUT-002 restored
- Время: 2026-11-22T18:37:04.663Z · длительность 2.0s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7580.log` (sha256 80ab0335e2238184)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 112ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:37:05
   Duration  885ms (transform 313ms, setup 0ms, collect 407ms, tests 112ms, environment 0ms, prepare 100ms)
```

### MUT-002 — итог: orchestratorReview: saved_read_step_idx only after call
- HEAD: `39267c8`
- blob: `31f038edfc4339e6e6ccdd72c43ae10bdea79d1f`
- Файл: `src/analysis/orchestratorReview.ts` (sha256: 1d3ac3eb0c7af385a65e2997accddbae43502bb6ee2b1f0cb48e270eb2fa9611 · sha256 до/после: 1d3ac3eb0c7a / 1d3ac3eb0c7a)
- Мутация: `findEarliestReadStepAfter(successfulReads, stepIdx, normalizeComparePath(savedTo))` → `findEarliestReadStepAfter(successfulReads, -1, normalizeComparePath(savedTo))`
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Прогоны: baseline RUN-7578 (exit 0) · mutant RUN-7579 (exit 1) · restored RUN-7580 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 43 failed)**

### MUT-003 — orchestratorReview: aoi_checked_after_last_report strict > (начат)
### RUN-7581 — MUT-003 baseline
- Время: 2026-11-22T18:37:06.997Z · длительность 2.2s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7581.log` (sha256 73a23d5f87ce750f)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 147ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:37:08
   Duration  970ms (transform 307ms, setup 0ms, collect 401ms, tests 147ms, environment 0ms, prepare 146ms)
```

### RUN-7582 — MUT-003 mutant
- Время: 2026-11-22T18:37:09.255Z · длительность 2.1s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7582.log` (sha256 587bb4040fa54d99)

```text
   × §7.6: сабы ReviewSub в buildOrchestratorReview (§4.2) > T6.4: aoi_checked_after_last_report — положительные и каждое отрицательное условие отдельно 10ms
AssertionError: expected true to be false // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 42 passed (43)
--- tail ---
   ✓ §7.7: события events в buildOrchestratorReview (§4.3) > T7.5: command — exit_code из поля и из текста (parseExitCodeFromText), отсутствие результата, sub_ids без учёта регистра 0ms
   ✓ §7.7: события events в buildOrchestratorReview (§4.3) > T7.6: question — с текстом и без текста (пустой массив, не объект, не строка, нет questions) 0ms
   ✓ §7.7: события events в buildOrchestratorReview (§4.3) > T7.7: порядок событий при шагах не по порядку; порядок внутри шага; прочие инструменты событий не дают 0ms
   ✓ §7.8: task и final_response (§4.1) > T8.1: task — user_prompt первого UserPrompt по idx; null при отсутствии или user_prompt: null 0ms
   ✓ §7.8: task и final_response (§4.1) > T8.2: final_response — последний непробельный ответ по idx; пробельные и пустые игнорируются; нет → null 0ms
   ✓ §7.9: входные данные не изменяются (§4, §5) > T9.1: buildOrchestratorReview, neededDelegateIds, reportClaimSources, summarizeSubagentChecks и subagentNeedsAttention не мутируют входы 6ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/orchestrator101.test.ts > §7.6: сабы ReviewSub в buildOrchestratorReview (§4.2) > T6.4: aoi_checked_after_last_report — положительные и каждое отрицательное условие отдельно
AssertionError: expected true to be false // Object.is equality
- Expected
+ Received
- false
+ true
 ❯ src/analysis/orchestrator101.test.ts:1177:7
    1175|         new Map(),
    1176|       ).subs[0].aoi_checked_after_last_report,
    1177|     ).toBe(false);
       |       ^
    1178| 
    1179|     expect(
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 42 passed (43)
   Start at  19:37:10
   Duration  1.01s (transform 377ms, setup 0ms, collect 462ms, tests 114ms, environment 0ms, prepare 144ms)
```

### RUN-7583 — MUT-003 restored
- Время: 2026-11-22T18:37:11.413Z · длительность 1.8s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7583.log` (sha256 7fb22525aa6ad4cf)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 99ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:37:12
   Duration  858ms (transform 291ms, setup 0ms, collect 377ms, tests 99ms, environment 0ms, prepare 116ms)
```

### MUT-003 — итог: orchestratorReview: aoi_checked_after_last_report strict >
- HEAD: `39267c8`
- blob: `31f038edfc4339e6e6ccdd72c43ae10bdea79d1f`
- Файл: `src/analysis/orchestratorReview.ts` (sha256: 1d3ac3eb0c7af385a65e2997accddbae43502bb6ee2b1f0cb48e270eb2fa9611 · sha256 до/после: 1d3ac3eb0c7a / 1d3ac3eb0c7a)
- Мутация: `event.step_idx > lastReportStepIdx` → `event.step_idx >= lastReportStepIdx`
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Прогоны: baseline RUN-7581 (exit 0) · mutant RUN-7582 (exit 1) · restored RUN-7583 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 43 failed)**

### MUT-004 — orchestratorReview: path normalization case-insensitivity (начат)
### RUN-7584 — MUT-004 baseline
- Время: 2026-11-22T18:37:13.492Z · длительность 1.8s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7584.log` (sha256 147a7e71a196e776)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 106ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:37:14
   Duration  800ms (transform 283ms, setup 0ms, collect 369ms, tests 106ms, environment 0ms, prepare 105ms)
```

### RUN-7585 — MUT-004 mutant
- Время: 2026-11-22T18:37:15.413Z · длительность 1.8s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7585.log` (sha256 4735d3f053beef5f)

```text
   × §7.6: сабы ReviewSub в buildOrchestratorReview (§4.2) > T6.5: orchestrator_read_files — после запуска, только удачные, нормализация (слэши/регистр/file:// и file:///), view_file AbsolutePath, самое раннее чтение 13ms
   × §7.7: события events в buildOrchestratorReview (§4.3) > T7.4: aoi result (missing/error/ok), saved_to и saved_read_step_idx (только удачное чтение строго после вызова) 3ms
AssertionError: expected [ { …(2) } ] to deeply equal [ { …(2) }, { …(2) }, { …(2) } ]
AssertionError: expected [ { kind: 'aoi', …(11) }, …(4) ] to deeply equal [ { kind: 'aoi', …(11) }, …(4) ]
 Test Files  1 failed (1)
      Tests  2 failed | 41 passed (43)
--- tail ---
@@ -2,11 +2,11 @@
    {
      "from": null,
      "kind": "aoi",
      "result": "ok",
      "result_step_idx": 12,
-     "saved_read_step_idx": 20,
+     "saved_read_step_idx": 25,
      "saved_to": "C:/tmp/s11/output1.txt",
      "step_idx": 10,
      "sub_ids": [],
      "target_id": "s1",
      "target_path": null,
 ❯ src/analysis/orchestrator101.test.ts:1602:27
    1600| 
    1601|     const review = buildOrchestratorReview(parent, new Map());
    1602|     expect(review.events).toEqual([
       |                           ^
    1603|       {
    1604|         kind: 'aoi',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 41 passed (43)
   Start at  19:37:16
   Duration  860ms (transform 310ms, setup 0ms, collect 406ms, tests 119ms, environment 0ms, prepare 93ms)
```

### RUN-7586 — MUT-004 restored
- Время: 2026-11-22T18:37:17.303Z · длительность 1.8s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7586.log` (sha256 9868e6397a485374)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 99ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:37:18
   Duration  809ms (transform 299ms, setup 0ms, collect 390ms, tests 99ms, environment 0ms, prepare 103ms)
```

### MUT-004 — итог: orchestratorReview: path normalization case-insensitivity
- HEAD: `39267c8`
- blob: `31f038edfc4339e6e6ccdd72c43ae10bdea79d1f`
- Файл: `src/analysis/orchestratorReview.ts` (sha256: 1d3ac3eb0c7af385a65e2997accddbae43502bb6ee2b1f0cb48e270eb2fa9611 · sha256 до/после: 1d3ac3eb0c7a / 1d3ac3eb0c7a)
- Мутация: `raw.replace(/^file:\/\/\/?/i, '').replace(/\\/g, '/').toLowerCase()` → `raw.replace(/^file:\/\/\/?/i, '').replace(/\\/g, '/')`
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Прогоны: baseline RUN-7584 (exit 0) · mutant RUN-7585 (exit 1) · restored RUN-7586 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 43 failed)**

### MUT-005 — subagentSummary: signal counted once per subagent (начат)
### RUN-7587 — MUT-005 baseline
- Время: 2026-11-22T18:37:33.808Z · длительность 1.8s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7587.log` (sha256 4f805c96e6d08bcb)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 109ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:37:34
   Duration  845ms (transform 306ms, setup 0ms, collect 396ms, tests 109ms, environment 0ms, prepare 108ms)
```

### RUN-7588 — MUT-005 mutant
- Время: 2026-11-22T18:37:35.724Z · длительность 1.8s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7588.log` (sha256 cd31f93c5ddf8ec9)

```text
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (27ab49d8): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 23ms
   × §7.2: summarizeSubagentChecks и subagentNeedsAttention (§1) > T2.4: повтор кода сигнала у одного саба считается один раз; у разных сабов суммируется; порядок первого появления 1ms
AssertionError: expected { …(8) } to deeply equal { …(8) }
AssertionError: expected 4 to be 2 // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 41 passed (43)
--- tail ---
    264|       const review = buildOrchestratorReview(parent, children);
    265| 
    266|       expect(review).toEqual(c.expect);
       |                      ^
    267|       expect(JSON.stringify(review)).toBe(JSON.stringify(c.expect));
    268|     });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/analysis/orchestrator101.test.ts > §7.2: summarizeSubagentChecks и subagentNeedsAttention (§1) > T2.4: повтор кода сигнала у одного саба считается один раз; у разных сабов суммируется; порядок первого появления
AssertionError: expected 4 to be 2 // Object.is equality
- Expected
+ Received
- 2
+ 4
 ❯ src/analysis/orchestrator101.test.ts:443:47
    441|     expect(summary.needs_attention).toBe(2);
    442|     expect(summary.attention_ids).toEqual(['sub-dup-1', 'sub-dup-2']);
    443|     expect(summary.by_signal.suspicious_code).toBe(2);
       |                                               ^
    444|     expect(summary.by_signal.repeat_loop).toBe(1);
    445|     expect(summary.by_verdict.no_claims).toBe(2);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 41 passed (43)
   Start at  19:37:36
   Duration  862ms (transform 298ms, setup 0ms, collect 382ms, tests 120ms, environment 0ms, prepare 107ms)
```

### RUN-7589 — MUT-005 restored
- Время: 2026-11-22T18:37:37.636Z · длительность 1.9s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7589.log` (sha256 eea49cc2efa891f6)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 106ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:37:38
   Duration  826ms (transform 294ms, setup 0ms, collect 381ms, tests 106ms, environment 0ms, prepare 92ms)
```

### MUT-005 — итог: subagentSummary: signal counted once per subagent
- HEAD: `39267c8`
- blob: `7eb3e5b48b208b9fad9603ce762c4f924097e8f4`
- Файл: `src/analysis/subagentSummary.ts` (sha256: 64075d87baf1b17c00607c8c7f6ce4c234cd17a8e536865e675cd70d84dfb61f · sha256 до/после: 64075d87baf1 / 64075d87baf1)
- Мутация: `for (const code of seenSignals) {` → `for (const { code } of check.signals) {`
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Прогоны: baseline RUN-7587 (exit 0) · mutant RUN-7588 (exit 1) · restored RUN-7589 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 43 failed)**

### MUT-006 — subagentSummary: read error counter (начат)
### RUN-7590 — MUT-006 baseline
- Время: 2026-11-22T18:37:39.796Z · длительность 1.9s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7590.log` (sha256 244978738f4dd5ea)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 99ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:37:40
   Duration  868ms (transform 341ms, setup 0ms, collect 434ms, tests 99ms, environment 0ms, prepare 114ms)
```

### RUN-7591 — MUT-006 mutant
- Время: 2026-11-22T18:37:41.808Z · длительность 1.8s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7591.log` (sha256 7d54c1d9e01580cc)

```text
   × §7.2: summarizeSubagentChecks и subagentNeedsAttention (§1) > T2.3: ошибка чтения (check: null) — errors/needs_attention +1, не влияет на by_verdict/by_signal/with_signals, порядок ключей 9ms
   × §7.3: MCP checkAllSubagentsTool использует summarizeSubagentChecks (§1.3) > T3.1: вызывает summarizeSubagentChecks один раз с записями в порядке сабов и check: null при ошибке чтения 2ms
   × §7.6: сабы ReviewSub в buildOrchestratorReview (§4.2) > T6.1: состояния loaded / not_found (явный и без записи) / error; check = checkSubagent 3ms
AssertionError: expected +0 to be 1 // Object.is equality
AssertionError: expected +0 to be 1 // Object.is equality
AssertionError: expected +0 to be 1 // Object.is equality
 Test Files  1 failed (1)
      Tests  3 failed | 40 passed (43)
--- tail ---
    637|     const summary = outcome.payload.summary as SubagentsSummary;
    638|     expect(summary.total).toBe(3);
    639|     expect(summary.errors).toBe(1);
       |                            ^
    640|     expect(summary.needs_attention).toBe(2);
    641|     expect(summary.attention_ids).toEqual(['mcp-sub-err', 'mcp-sub-mis…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/analysis/orchestrator101.test.ts > §7.6: сабы ReviewSub в buildOrchestratorReview (§4.2) > T6.1: состояния loaded / not_found (явный и без записи) / error; check = checkSubagent
AssertionError: expected +0 to be 1 // Object.is equality
- Expected
+ Received
- 1
+ 0
 ❯ src/analysis/orchestrator101.test.ts:965:35
    963|     expect(review.subs[3].orchestrator_read_files).toEqual([]);
    964| 
    965|     expect(review.summary.errors).toBe(1);
       |                                   ^
    966|     expect(review.summary.by_verdict.confirmed).toBe(1);
    967|     expect(review.summary.by_verdict.no_child).toBe(2);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 40 passed (43)
   Start at  19:37:42
   Duration  839ms (transform 293ms, setup 0ms, collect 381ms, tests 108ms, environment 0ms, prepare 118ms)
```

### RUN-7592 — MUT-006 restored
- Время: 2026-11-22T18:37:43.723Z · длительность 1.9s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7592.log` (sha256 098cd19fd207d54f)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 97ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:37:44
   Duration  814ms (transform 291ms, setup 0ms, collect 377ms, tests 97ms, environment 0ms, prepare 100ms)
```

### MUT-006 — итог: subagentSummary: read error counter
- HEAD: `39267c8`
- blob: `7eb3e5b48b208b9fad9603ce762c4f924097e8f4`
- Файл: `src/analysis/subagentSummary.ts` (sha256: 64075d87baf1b17c00607c8c7f6ce4c234cd17a8e536865e675cd70d84dfb61f · sha256 до/после: 64075d87baf1 / 64075d87baf1)
- Мутация: `errors += 1;` → `errors += 0;`
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Прогоны: baseline RUN-7590 (exit 0) · mutant RUN-7591 (exit 1) · restored RUN-7592 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 43 failed)**

### MUT-007 — subagentSummary: subagentNeedsAttention single signal (начат)
### RUN-7593 — MUT-007 baseline
- Время: 2026-11-22T18:37:45.912Z · длительность 1.9s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7593.log` (sha256 3d1ed32d2e653edf)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 97ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:37:46
   Duration  890ms (transform 345ms, setup 0ms, collect 437ms, tests 97ms, environment 0ms, prepare 94ms)
```

### RUN-7594 — MUT-007 mutant
- Время: 2026-11-22T18:37:47.917Z · длительность 1.8s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7594.log` (sha256 3e4a26025101a3b4)

```text
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (7363ff4a): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 35ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (d82a58f5): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 2ms
   × §7.2: summarizeSubagentChecks и subagentNeedsAttention (§1) > T2.1: subagentNeedsAttention для null и каждого вердикта с сигналами и без 2ms
   × §7.2: summarizeSubagentChecks и subagentNeedsAttention (§1) > T2.4: повтор кода сигнала у одного саба считается один раз; у разных сабов суммируется; порядок первого появления 1ms
AssertionError: expected { …(8) } to deeply equal { …(8) }
AssertionError: expected false to be true // Object.is equality
AssertionError: expected 1 to be 2 // Object.is equality
 Test Files  1 failed (1)
      Tests  4 failed | 39 passed (43)
--- tail ---
    319|       detail: 'Последний прогон: 2 passed, 1 failed',
    320|     };
    321|     expect(subagentNeedsAttention(makeCheck({ verdict: 'confirmed', si…
       |                                                                                                  ^
    322|       true,
    323|     );
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯
 FAIL  src/analysis/orchestrator101.test.ts > §7.2: summarizeSubagentChecks и subagentNeedsAttention (§1) > T2.4: повтор кода сигнала у одного саба считается один раз; у разных сабов суммируется; порядок первого появления
AssertionError: expected 1 to be 2 // Object.is equality
- Expected
+ Received
- 2
+ 1
 ❯ src/analysis/orchestrator101.test.ts:441:37
    439|     expect(summary.total).toBe(3);
    440|     expect(summary.with_signals).toBe(2);
    441|     expect(summary.needs_attention).toBe(2);
       |                                     ^
    442|     expect(summary.attention_ids).toEqual(['sub-dup-1', 'sub-dup-2']);
    443|     expect(summary.by_signal.suspicious_code).toBe(2);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 39 passed (43)
   Start at  19:37:48
   Duration  829ms (transform 283ms, setup 0ms, collect 369ms, tests 125ms, environment 0ms, prepare 122ms)
```

### RUN-7595 — MUT-007 restored
- Время: 2026-11-22T18:37:49.839Z · длительность 1.9s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7595.log` (sha256 e8b5c036944ace34)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 102ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:37:50
   Duration  829ms (transform 287ms, setup 0ms, collect 372ms, tests 102ms, environment 0ms, prepare 87ms)
```

### MUT-007 — итог: subagentSummary: subagentNeedsAttention single signal
- HEAD: `39267c8`
- blob: `7eb3e5b48b208b9fad9603ce762c4f924097e8f4`
- Файл: `src/analysis/subagentSummary.ts` (sha256: 64075d87baf1b17c00607c8c7f6ce4c234cd17a8e536865e675cd70d84dfb61f · sha256 до/после: 64075d87baf1 / 64075d87baf1)
- Мутация: `return ATTENTION_VERDICTS.has(check.verdict) || check.signals.length > 0;` → `return ATTENTION_VERDICTS.has(check.verdict) || check.signals.length > 1;`
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Прогоны: baseline RUN-7593 (exit 0) · mutant RUN-7594 (exit 1) · restored RUN-7595 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 43 failed)**

### MUT-008 — subagentSummary: problem_claims includes unverified (начат)
### RUN-7596 — MUT-008 baseline
- Время: 2026-11-22T18:37:51.974Z · длительность 1.9s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7596.log` (sha256 2330d9c7f2955608)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 95ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:37:52
   Duration  881ms (transform 341ms, setup 0ms, collect 443ms, tests 95ms, environment 0ms, prepare 87ms)
```

### RUN-7597 — MUT-008 mutant
- Время: 2026-11-22T18:37:53.953Z · длительность 1.9s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7597.log` (sha256 391dad427762be14)

```text
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (fbb4319e): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 55ms
   × §7.2: summarizeSubagentChecks и subagentNeedsAttention (§1) > T2.5: problem_claims берёт только не-confirmed заявления из всех отчётов с шагами отчёта и точным порядком ключей 1ms
AssertionError: expected { …(8) } to deeply equal { …(8) }
AssertionError: expected [ { id: 'sub-multi', …(5) } ] to deeply equal [ { id: 'sub-multi', …(5) } ]
    527|       error: false,
 Test Files  1 failed (1)
      Tests  2 failed | 41 passed (43)
--- tail ---
-         "child_step_idx": null,
-         "detail": "Хеш есть в выводе команд",
-         "kind": "commit",
-         "report_child_step_idx": null,
-         "report_parent_step_idx": 28,
-         "status": "unverified",
-         "text": "abcdef1",
-       },
      ],
      "role": "Builder",
      "signals": [],
      "verdict": "contradicted",
    },
 ❯ src/analysis/orchestrator101.test.ts:529:31
    527|       error: false,
    528|     };
    529|     expect(summary.attention).toEqual([expectedAttn]);
       |                               ^
    530|     expect(JSON.stringify(summary.attention[0])).toBe(JSON.stringify(e…
    531|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 41 passed (43)
   Start at  19:37:54
   Duration  891ms (transform 306ms, setup 0ms, collect 401ms, tests 139ms, environment 0ms, prepare 114ms)
```

### RUN-7598 — MUT-008 restored
- Время: 2026-11-22T18:37:55.960Z · длительность 1.9s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7598.log` (sha256 c835e42f3f2358b7)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 99ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:37:56
   Duration  906ms (transform 351ms, setup 0ms, collect 448ms, tests 99ms, environment 0ms, prepare 110ms)
```

### MUT-008 — итог: subagentSummary: problem_claims includes unverified
- HEAD: `39267c8`
- blob: `7eb3e5b48b208b9fad9603ce762c4f924097e8f4`
- Файл: `src/analysis/subagentSummary.ts` (sha256: 64075d87baf1b17c00607c8c7f6ce4c234cd17a8e536865e675cd70d84dfb61f · sha256 до/после: 64075d87baf1 / 64075d87baf1)
- Мутация: `claim.status !== 'confirmed'` → `claim.status === 'contradicted'`
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Прогоны: baseline RUN-7596 (exit 0) · mutant RUN-7597 (exit 1) · restored RUN-7598 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 43 failed)**

### MUT-009 — subagentCheck: reportClaimSources block branch (начат)
### RUN-7599 — MUT-009 baseline
- Время: 2026-11-22T18:38:13.255Z · длительность 2.1s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7599.log` (sha256 4faf4a96c7dc5cb0)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 111ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:38:14
   Duration  943ms (transform 339ms, setup 0ms, collect 438ms, tests 111ms, environment 0ms, prepare 138ms)
```

### RUN-7600 — MUT-009 mutant
- Время: 2026-11-22T18:38:15.452Z · длительность 2.1s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7600.log` (sha256 8c0f690a04ba75b9)

```text
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (fbb4319e): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 53ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (99115745): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 14ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (16d2fec1): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 6ms
   × §7.4: reportClaimSources (§2) > T4.2: все пять значений по отдельности (block, bad_block, no_block, text, none) 2ms
   × §7.4: reportClaimSources (§2) > T4.3: несколько отчётов в одном списке сохраняют порядок (с контрактом и без) 1ms
   × §7.6: сабы ReviewSub в buildOrchestratorReview (§4.2) > T6.1: состояния loaded / not_found (явный и без записи) / error; check = checkSubagent 2ms
AssertionError: expected { …(8) } to deeply equal { …(8) }
AssertionError: expected [ 'text' ] to deeply equal [ 'block' ]
AssertionError: expected [ 'text', 'bad_block', 'text', 'none' ] to deeply equal [ Array(4) ]
AssertionError: expected [ 'text' ] to deeply equal [ 'block' ]
 Test Files  1 failed (1)
      Tests  6 failed | 37 passed (43)
--- tail ---
    792|     expect(reportClaimSources(linkInput('Без контракта', reports))).to…
       |                                                                     ^
    793|       'block',
    794|       'bad_block',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯
 FAIL  src/analysis/orchestrator101.test.ts > §7.6: сабы ReviewSub в buildOrchestratorReview (§4.2) > T6.1: состояния loaded / not_found (явный и без записи) / error; check = checkSubagent
AssertionError: expected [ 'text' ] to deeply equal [ 'block' ]
- Expected
+ Received
  [
-   "block",
+   "text",
  ]
 ❯ src/analysis/orchestrator101.test.ts:942:43
    940|     expect(review.subs[0].check).toEqual(checkSubagent(linkLoaded, loa…
    941|     expect(review.subs[0].needs_attention).toBe(false);
    942|     expect(review.subs[0].report_sources).toEqual(['block']);
       |                                           ^
    943| 
    944|     // explicit not_found
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯
 Test Files  1 failed (1)
      Tests  6 failed | 37 passed (43)
   Start at  19:38:16
   Duration  967ms (transform 311ms, setup 0ms, collect 406ms, tests 161ms, environment 0ms, prepare 113ms)
```

### RUN-7601 — MUT-009 restored
- Время: 2026-11-22T18:38:17.597Z · длительность 2.7s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7601.log` (sha256 5936b2424dd7e930)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 137ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:38:18
   Duration  1.44s (transform 565ms, setup 0ms, collect 689ms, tests 137ms, environment 0ms, prepare 187ms)
```

### MUT-009 — итог: subagentCheck: reportClaimSources block branch
- HEAD: `39267c8`
- blob: `4c9f4d4ee2d28e35ea7e03abba523439d08a7904`
- Файл: `src/analysis/subagentCheck.ts` (sha256: 119242dc091d1d6395facad6196ba57f0ff579313b3184b43d7d648efa2da00d · sha256 до/после: 119242dc091d / 119242dc091d)
- Мутация: `return 'block';` → `return 'text';`
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Прогоны: baseline RUN-7599 (exit 0) · mutant RUN-7600 (exit 1) · restored RUN-7601 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 6 из 43 failed)**

### MUT-010 — subagentCheck: reportClaimSources bad_block branch (начат)
### RUN-7602 — MUT-010 baseline
- Время: 2026-11-22T18:38:20.697Z · длительность 2.1s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7602.log` (sha256 a64c99da95d05a18)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 109ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:38:21
   Duration  935ms (transform 318ms, setup 0ms, collect 416ms, tests 109ms, environment 0ms, prepare 147ms)
```

### RUN-7603 — MUT-010 mutant
- Время: 2026-11-22T18:38:22.897Z · длительность 2.2s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7603.log` (sha256 8568caa7021d21c3)

```text
   × §7.4: reportClaimSources (§2) > T4.2: все пять значений по отдельности (block, bad_block, no_block, text, none) 11ms
   × §7.4: reportClaimSources (§2) > T4.3: несколько отчётов в одном списке сохраняют порядок (с контрактом и без) 1ms
AssertionError: expected [ 'no_block' ] to deeply equal [ 'bad_block' ]
AssertionError: expected [ 'block', 'no_block', 'text', 'none' ] to deeply equal [ Array(4) ]
 Test Files  1 failed (1)
      Tests  2 failed | 41 passed (43)
--- tail ---
    753|     ]);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/analysis/orchestrator101.test.ts > §7.4: reportClaimSources (§2) > T4.3: несколько отчётов в одном списке сохраняют порядок (с контрактом и без)
AssertionError: expected [ 'block', 'no_block', 'text', 'none' ] to deeply equal [ Array(4) ]
- Expected
+ Received
  [
    "block",
-   "bad_block",
+   "no_block",
    "text",
    "none",
  ]
 ❯ src/analysis/orchestrator101.test.ts:792:69
    790|       makeReport(40, 'Просто текст без заявлений'),
    791|     ];
    792|     expect(reportClaimSources(linkInput('Без контракта', reports))).to…
       |                                                                     ^
    793|       'block',
    794|       'bad_block',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 41 passed (43)
   Start at  19:38:23
   Duration  1.07s (transform 343ms, setup 0ms, collect 456ms, tests 126ms, environment 0ms, prepare 122ms)
```

### RUN-7604 — MUT-010 restored
- Время: 2026-11-22T18:38:25.144Z · длительность 2.0s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7604.log` (sha256 eff7ecf5d3dfd155)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 105ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:38:26
   Duration  889ms (transform 328ms, setup 0ms, collect 428ms, tests 105ms, environment 0ms, prepare 110ms)
```

### MUT-010 — итог: subagentCheck: reportClaimSources bad_block branch
- HEAD: `39267c8`
- blob: `4c9f4d4ee2d28e35ea7e03abba523439d08a7904`
- Файл: `src/analysis/subagentCheck.ts` (sha256: 119242dc091d1d6395facad6196ba57f0ff579313b3184b43d7d648efa2da00d · sha256 до/после: 119242dc091d / 119242dc091d)
- Мутация: `return 'bad_block';` → `return 'no_block';`
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Прогоны: baseline RUN-7602 (exit 0) · mutant RUN-7603 (exit 1) · restored RUN-7604 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 43 failed)**

### MUT-011 — subagentCheck: reportClaimSources no_block branch (начат)
### RUN-7605 — MUT-011 baseline
- Время: 2026-11-22T18:38:27.380Z · длительность 2.0s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7605.log` (sha256 c19334f678d8d639)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 110ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:38:28
   Duration  902ms (transform 311ms, setup 0ms, collect 407ms, tests 110ms, environment 0ms, prepare 132ms)
```

### RUN-7606 — MUT-011 mutant
- Время: 2026-11-22T18:38:29.468Z · длительность 2.2s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7606.log` (sha256 b9dc28e167b990fe)

```text
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (99115745): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 32ms
   × §7.4: reportClaimSources (§2) > T4.2: все пять значений по отдельности (block, bad_block, no_block, text, none) 1ms
   × §7.4: reportClaimSources (§2) > T4.3: несколько отчётов в одном списке сохраняют порядок (с контрактом и без) 1ms
AssertionError: expected { …(8) } to deeply equal { …(8) }
AssertionError: expected [ 'none' ] to deeply equal [ 'no_block' ]
AssertionError: expected [ Array(4) ] to deeply equal [ 'block', 'bad_block', …(2) ]
 Test Files  1 failed (1)
      Tests  3 failed | 40 passed (43)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/analysis/orchestrator101.test.ts > §7.4: reportClaimSources (§2) > T4.3: несколько отчётов в одном списке сохраняют порядок (с контрактом и без)
AssertionError: expected [ Array(4) ] to deeply equal [ 'block', 'bad_block', …(2) ]
- Expected
+ Received
  [
    "block",
    "bad_block",
-   "no_block",
-   "no_block",
+   "none",
+   "none",
  ]
 ❯ src/analysis/orchestrator101.test.ts:798:77
    796|       'none',
    797|     ]);
    798|     expect(reportClaimSources(linkInput('Нужен блок aoi-report', repor…
       |                                                                             ^
    799|       'block',
    800|       'bad_block',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 40 passed (43)
   Start at  19:38:30
   Duration  1.05s (transform 339ms, setup 0ms, collect 447ms, tests 168ms, environment 0ms, prepare 107ms)
```

### RUN-7607 — MUT-011 restored
- Время: 2026-11-22T18:38:31.764Z · длительность 2.1s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7607.log` (sha256 12f5333b526cabdd)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 111ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:38:32
   Duration  997ms (transform 340ms, setup 0ms, collect 434ms, tests 111ms, environment 0ms, prepare 154ms)
```

### MUT-011 — итог: subagentCheck: reportClaimSources no_block branch
- HEAD: `39267c8`
- blob: `4c9f4d4ee2d28e35ea7e03abba523439d08a7904`
- Файл: `src/analysis/subagentCheck.ts` (sha256: 119242dc091d1d6395facad6196ba57f0ff579313b3184b43d7d648efa2da00d · sha256 до/после: 119242dc091d / 119242dc091d)
- Мутация: `return 'no_block';` → `return 'none';`
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Прогоны: baseline RUN-7605 (exit 0) · mutant RUN-7606 (exit 1) · restored RUN-7607 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 43 failed)**

### MUT-012 — subagentCheck: reportClaimSources text vs none (начат)
### RUN-7608 — MUT-012 baseline
- Время: 2026-11-22T18:38:34.260Z · длительность 2.1s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7608.log` (sha256 f75c02cff70fc283)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 106ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:38:35
   Duration  918ms (transform 310ms, setup 0ms, collect 404ms, tests 106ms, environment 0ms, prepare 157ms)
```

### RUN-7609 — MUT-012 mutant
- Время: 2026-11-22T18:38:36.478Z · длительность 2.1s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7609.log` (sha256 0d012b8e12850f27)

```text
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (7363ff4a): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 36ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (27ab49d8): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 17ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.1 (d82a58f5): buildOrchestratorReview совпадает с expect по значениям и порядку ключей 3ms
   × §7.4: reportClaimSources (§2) > T4.2: все пять значений по отдельности (block, bad_block, no_block, text, none) 1ms
   × §7.4: reportClaimSources (§2) > T4.3: несколько отчётов в одном списке сохраняют порядок (с контрактом и без) 1ms
AssertionError: expected { …(8) } to deeply equal { …(8) }
AssertionError: expected [ 'none' ] to deeply equal [ 'text' ]
AssertionError: expected [ Array(4) ] to deeply equal [ Array(4) ]
 Test Files  1 failed (1)
      Tests  5 failed | 38 passed (43)
--- tail ---
    773|       reportClaimSources(linkInput('Сделай задачу', [makeReport(5, 'Сд…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯
 FAIL  src/analysis/orchestrator101.test.ts > §7.4: reportClaimSources (§2) > T4.3: несколько отчётов в одном списке сохраняют порядок (с контрактом и без)
AssertionError: expected [ Array(4) ] to deeply equal [ Array(4) ]
- Expected
+ Received
  [
    "block",
    "bad_block",
-   "text",
    "none",
+   "text",
  ]
 ❯ src/analysis/orchestrator101.test.ts:792:69
    790|       makeReport(40, 'Просто текст без заявлений'),
    791|     ];
    792|     expect(reportClaimSources(linkInput('Без контракта', reports))).to…
       |                                                                     ^
    793|       'block',
    794|       'bad_block',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯
 Test Files  1 failed (1)
      Tests  5 failed | 38 passed (43)
   Start at  19:38:37
   Duration  973ms (transform 313ms, setup 0ms, collect 411ms, tests 153ms, environment 0ms, prepare 103ms)
```

### RUN-7610 — MUT-012 restored
- Время: 2026-11-22T18:38:38.674Z · длительность 2.5s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7610.log` (sha256 66db31effca9c493)

```text
 Test Files  1 passed (1)
      Tests  43 passed (43)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 127ms
 Test Files  1 passed (1)
      Tests  43 passed (43)
   Start at  19:38:39
   Duration  1.25s (transform 416ms, setup 0ms, collect 530ms, tests 127ms, environment 0ms, prepare 143ms)
```

### MUT-012 — итог: subagentCheck: reportClaimSources text vs none
- HEAD: `39267c8`
- blob: `4c9f4d4ee2d28e35ea7e03abba523439d08a7904`
- Файл: `src/analysis/subagentCheck.ts` (sha256: 119242dc091d1d6395facad6196ba57f0ff579313b3184b43d7d648efa2da00d · sha256 до/после: 119242dc091d / 119242dc091d)
- Мутация: `return extractReportClaims(report.content).length > 0 ? 'text' : 'none';` → `return extractReportClaims(report.content).length > 0 ? 'none' : 'text';`
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts`
- Прогоны: baseline RUN-7608 (exit 0) · mutant RUN-7609 (exit 1) · restored RUN-7610 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 43 failed)**

### MUT-013 — mcpSubagents: summary via summarizeSubagentChecks (начат)
### RUN-7611 — MUT-013 baseline
- Время: 2026-11-22T18:38:55.145Z · длительность 2.1s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7611.log` (sha256 e126c7ddb3d23ee2)

```text
 Test Files  2 passed (2)
      Tests  51 passed (51)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 68ms
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 126ms
 Test Files  2 passed (2)
      Tests  51 passed (51)
   Start at  19:38:56
   Duration  945ms (transform 361ms, setup 0ms, collect 834ms, tests 194ms, environment 0ms, prepare 247ms)
```

### RUN-7612 — MUT-013 mutant
- Время: 2026-11-22T18:38:57.299Z · длительность 2.1s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7612.log` (sha256 6a444db6446c975d)

```text
   × checkAllSubagentsTool (п.2.2, п.5 ТЗ 9.7) > эталон: сессии из check_all_live95.json → ответ глубоко равен expect и точный порядок ключей by_verdict 63ms
   × checkAllSubagentsTool (п.2.2, п.5 ТЗ 9.7) > саб без базы с отчётом → no_child, саб без базы без отчёта → no_report 4ms
   × checkAllSubagentsTool (п.2.2, п.5 ТЗ 9.7) > ошибки отдельных сабов (readSession бросает, неожиданный формат, fileExists бросает) не прерывают остальных и не входят в by_verdict 2ms
   × checkAllSubagentsTool (п.2.2, п.5 ТЗ 9.7) > MCP handleMcpMessage для check_all_subagents работает с sessionReader и отвергает отсутствие sessionReader 9ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (fbb4319e): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 28ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (99115745): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 9ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (7363ff4a): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 4ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (27ab49d8): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 9ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (16d2fec1): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 4ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (d82a58f5): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 1ms
   × §7.3: MCP checkAllSubagentsTool использует summarizeSubagentChecks (§1.3) > T3.1: вызывает summarizeSubagentChecks один раз с записями в порядке сабов и check: null при ошибке чтения 2ms
   × §7.3: MCP checkAllSubagentsTool использует summarizeSubagentChecks (§1.3) > T3.3: на реальной фикстуре 99115745 checkAllSubagentsTool вызывает summarizeSubagentChecks и даёт summary = expect 3ms
AssertionError: expected { …(5) } to deeply equal { …(5) }
AssertionError: expected { Object (total, needs_attention, ...) } to deeply equal { total: 2, needs_attention: 2, …(6) }
AssertionError: expected { Object (total, needs_attention, ...) } to deeply equal { total: 4, needs_attention: 4, …(6) }
AssertionError: expected { …(5) } to deeply equal { …(5) }
AssertionError: expected { Object (total, needs_attention, ...) } to deeply equal { total: 2, needs_attention: 1, …(6) }
AssertionError: expected { Object (total, needs_attention, ...) } to deeply equal { total: 4, needs_attention: 3, …(6) }
AssertionError: expected { Object (total, needs_attention, ...) } to deeply equal { total: 5, needs_attention: 1, …(6) }
AssertionError: expected { Object (total, needs_attention, ...) } to deeply equal { total: 6, needs_attention: 4, …(6) }
AssertionError: expected { Object (total, needs_attention, ...) } to deeply equal { total: 1, needs_attention: 1, …(6) }
AssertionError: expected [] to deeply equal [ { id: 'mcp-sub-ok', …(1) }, …(2) ]
AssertionError: expected [] to deeply equal [ …(4) ]
 Test Files  2 failed (2)
      Tests  12 failed | 39 passed (51)
--- tail ---
    630|       { id: 'mcp-sub-err', role: 'BrokenDB' },
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/12]⎯
 FAIL  src/analysis/orchestrator101.test.ts > §7.3: MCP checkAllSubagentsTool использует summarizeSubagentChecks (§1.3) > T3.3: на реальной фикстуре 99115745 checkAllSubagentsTool вызывает summarizeSubagentChecks и даёт summary = expect
AssertionError: expected [] to deeply equal [ …(4) ]
- Expected
+ Received
- [
-   "aa276cad-b809-471b-ae06-ff9451c2de96",
-   "1113c47e-fc8f-43b0-aece-699d1fd533b7",
-   "2e63b300-bb2e-4b7d-9013-fec018b2eebf",
-   "91d11989-e585-4ced-bfc6-576f90c6c43d",
- ]
+ []
 ❯ src/analysis/orchestrator101.test.ts:710:51
    708| 
    709|     expect(spy).toHaveBeenCalledTimes(1);
    710|     expect(spy.mock.calls[0][0].map((e) => e.id)).toEqual(
       |                                                   ^
    711|       FIXTURE.sessions[c.parent].subagents.subagents.map((s) => s.conv…
    712|     );
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/12]⎯
 Test Files  2 failed (2)
      Tests  12 failed | 39 passed (51)
   Start at  19:38:58
   Duration  977ms (transform 390ms, setup 0ms, collect 826ms, tests 243ms, environment 0ms, prepare 303ms)
```

### RUN-7613 — MUT-013 restored
- Время: 2026-11-22T18:38:59.520Z · длительность 2.2s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7613.log` (sha256 a21b6e3b9559666b)

```text
 Test Files  2 passed (2)
      Tests  51 passed (51)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 73ms
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 132ms
 Test Files  2 passed (2)
      Tests  51 passed (51)
   Start at  19:39:00
   Duration  1.11s (transform 484ms, setup 0ms, collect 890ms, tests 205ms, environment 0ms, prepare 369ms)
```

### MUT-013 — итог: mcpSubagents: summary via summarizeSubagentChecks
- HEAD: `39267c8`
- blob: `f130d91ecadf7edf925a1cc5f9ae5f1951710280`
- Файл: `src/analysis/mcpSubagents.ts` (sha256: c7f13ae981a637423be6aab86d27ffee3eda92594b1db67e2c1fec3c22593a6c · sha256 до/после: c7f13ae981a6 / c7f13ae981a6)
- Мутация: `summary: summarizeSubagentChecks(summaryEntries),` → `summary: summarizeSubagentChecks([]),`
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts`
- Прогоны: baseline RUN-7611 (exit 0) · mutant RUN-7612 (exit 1) · restored RUN-7613 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 12 из 51 failed)**

### MUT-014 — mcpSubagents: childSteps passed to checkSubagent (начат)
### RUN-7614 — MUT-014 baseline
- Время: 2026-11-22T18:39:02.061Z · длительность 2.0s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7614.log` (sha256 1ed6d7e10455f24f)

```text
 Test Files  2 passed (2)
      Tests  51 passed (51)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 83ms
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 143ms
 Test Files  2 passed (2)
      Tests  51 passed (51)
   Start at  19:39:02
   Duration  944ms (transform 433ms, setup 0ms, collect 816ms, tests 226ms, environment 1ms, prepare 218ms)
```

### RUN-7615 — MUT-014 mutant
- Время: 2026-11-22T18:39:04.155Z · длительность 2.1s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7615.log` (sha256 0bcb4a1f0e852e95)

```text
   × checkAllSubagentsTool (п.2.2, п.5 ТЗ 9.7) > эталон: сессии из check_all_live95.json → ответ глубоко равен expect и точный порядок ключей by_verdict 40ms
   × checkAllSubagentsTool (п.2.2, п.5 ТЗ 9.7) > равенство с check_subagent: для каждого из 4 сабов subagent и check равны checkSubagentTool (и при max_chars: 20000) 24ms
   × checkAllSubagentsTool (п.2.2, п.5 ТЗ 9.7) > ошибки отдельных сабов (readSession бросает, неожиданный формат, fileExists бросает) не прерывают остальных и не входят в by_verdict 2ms
   × checkAllSubagentsTool (п.2.2, п.5 ТЗ 9.7) > MCP handleMcpMessage для check_all_subagents работает с sessionReader и отвергает отсутствие sessionReader 71ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (fbb4319e): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 63ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (99115745): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 10ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (7363ff4a): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 4ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (27ab49d8): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 8ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (16d2fec1): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 3ms
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (d82a58f5): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 2ms
   × §7.3: MCP checkAllSubagentsTool использует summarizeSubagentChecks (§1.3) > T3.1: вызывает summarizeSubagentChecks один раз с записями в порядке сабов и check: null при ошибке чтения 3ms
   × §7.3: MCP checkAllSubagentsTool использует summarizeSubagentChecks (§1.3) > T3.3: на реальной фикстуре 99115745 checkAllSubagentsTool вызывает summarizeSubagentChecks и даёт summary = expect 4ms
AssertionError: expected { …(5) } to deeply equal { …(5) }
AssertionError: expected { …(7) } to deeply equal { …(7) }
AssertionError: expected { total: 4, needs_attention: 4, …(6) } to deeply equal { total: 4, needs_attention: 4, …(6) }
AssertionError: expected { …(5) } to deeply equal { …(5) }
AssertionError: expected { total: 2, needs_attention: 2, …(6) } to deeply equal { total: 2, needs_attention: 1, …(6) }
AssertionError: expected { total: 4, needs_attention: 4, …(6) } to deeply equal { total: 4, needs_attention: 3, …(6) }
AssertionError: expected { total: 5, needs_attention: 5, …(6) } to deeply equal { total: 5, needs_attention: 1, …(6) }
AssertionError: expected { total: 6, needs_attention: 6, …(6) } to deeply equal { total: 6, needs_attention: 4, …(6) }
AssertionError: expected { total: 1, needs_attention: 1, …(6) } to deeply equal { total: 1, needs_attention: 1, …(6) }
AssertionError: expected 'no_child' to be 'confirmed' // Object.is equality
AssertionError: expected { total: 4, needs_attention: 4, …(6) } to deeply equal { total: 4, needs_attention: 3, …(6) }
 Test Files  2 failed (2)
      Tests  12 failed | 39 passed (51)
--- tail ---
+     "no_child": 3,
      "no_claims": 0,
      "no_report": 0,
      "not_accepted": 1,
      "unverified": 0,
    },
    "errors": 0,
-   "needs_attention": 3,
+   "needs_attention": 4,
    "total": 4,
-   "with_signals": 1,
+   "with_signals": 4,
  }
 ❯ src/analysis/orchestrator101.test.ts:713:37
    711|       FIXTURE.sessions[c.parent].subagents.subagents.map((s) => s.conv…
    712|     );
    713|     expect(outcome.payload.summary).toEqual(c.expect.summary);
       |                                     ^
    714|     expect(JSON.stringify(outcome.payload.summary)).toBe(JSON.stringif…
    715|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/12]⎯
 Test Files  2 failed (2)
      Tests  12 failed | 39 passed (51)
   Start at  19:39:05
   Duration  1.04s (transform 465ms, setup 0ms, collect 888ms, tests 345ms, environment 0ms, prepare 242ms)
```

### RUN-7616 — MUT-014 restored
- Время: 2026-11-22T18:39:06.336Z · длительность 2.0s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7616.log` (sha256 03bad48a15fa19e8)

```text
 Test Files  2 passed (2)
      Tests  51 passed (51)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 58ms
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 114ms
 Test Files  2 passed (2)
      Tests  51 passed (51)
   Start at  19:39:07
   Duration  920ms (transform 437ms, setup 0ms, collect 812ms, tests 171ms, environment 0ms, prepare 257ms)
```

### MUT-014 — итог: mcpSubagents: childSteps passed to checkSubagent
- HEAD: `39267c8`
- blob: `f130d91ecadf7edf925a1cc5f9ae5f1951710280`
- Файл: `src/analysis/mcpSubagents.ts` (sha256: c7f13ae981a637423be6aab86d27ffee3eda92594b1db67e2c1fec3c22593a6c · sha256 до/после: c7f13ae981a6 / c7f13ae981a6)
- Мутация: `childLoaded.status === 'ok' ? (childLoaded.session.steps as DecodedStep[]) : null;` → `null;`
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts`
- Прогоны: baseline RUN-7614 (exit 0) · mutant RUN-7615 (exit 1) · restored RUN-7616 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 12 из 51 failed)**

### MUT-015 — mcpSubagents: delegates passed to checkSubagent (начат)
### RUN-7617 — MUT-015 baseline
- Время: 2026-11-22T18:39:08.621Z · длительность 2.1s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7617.log` (sha256 71cefe0927c2d2e9)

```text
 Test Files  2 passed (2)
      Tests  51 passed (51)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 73ms
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 131ms
 Test Files  2 passed (2)
      Tests  51 passed (51)
   Start at  19:39:09
   Duration  991ms (transform 422ms, setup 0ms, collect 872ms, tests 204ms, environment 0ms, prepare 322ms)
```

### RUN-7618 — MUT-015 mutant
- Время: 2026-11-22T18:39:10.791Z · длительность 2.2s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7618.log` (sha256 76a32105b50aa041)

```text
   × §7.1: реальная фикстура tests/fixtures/orchestrator101_real.json > T1.2 (16d2fec1): checkAllSubagentsTool даёт masked_secrets=0, truncated_strings=0, summary и check как в сводке 19ms
AssertionError: expected { total: 2, needs_attention: 2, …(6) } to deeply equal { total: 2, needs_attention: 1, …(6) }
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 50 passed (51)
--- tail ---
      "no_child": 0,
      "no_claims": 0,
      "no_report": 0,
      "not_accepted": 0,
-     "unverified": 0,
+     "unverified": 2,
    },
    "errors": 0,
-   "needs_attention": 1,
+   "needs_attention": 2,
    "total": 2,
    "with_signals": 0,
  }
 ❯ src/analysis/orchestrator101.test.ts:284:39
    282|       expect(outcome.payload.masked_secrets).toBe(0);
    283|       expect(outcome.payload.truncated_strings).toBe(0);
    284|       expect(outcome.payload.summary).toEqual(review.summary);
       |                                       ^
    285|       expect(JSON.stringify(outcome.payload.summary)).toBe(JSON.string…
    286| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 50 passed (51)
   Start at  19:39:11
   Duration  1.13s (transform 499ms, setup 0ms, collect 971ms, tests 215ms, environment 0ms, prepare 309ms)
```

### RUN-7619 — MUT-015 restored
- Время: 2026-11-22T18:39:13.165Z · длительность 2.1s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7619.log` (sha256 29f4fcbb1dc0b291)

```text
 Test Files  2 passed (2)
      Tests  51 passed (51)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 73ms
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 142ms
 Test Files  2 passed (2)
      Tests  51 passed (51)
   Start at  19:39:14
   Duration  959ms (transform 441ms, setup 0ms, collect 855ms, tests 215ms, environment 0ms, prepare 204ms)
```

### MUT-015 — итог: mcpSubagents: delegates passed to checkSubagent
- HEAD: `39267c8`
- blob: `f130d91ecadf7edf925a1cc5f9ae5f1951710280`
- Файл: `src/analysis/mcpSubagents.ts` (sha256: c7f13ae981a637423be6aab86d27ffee3eda92594b1db67e2c1fec3c22593a6c · sha256 до/после: c7f13ae981a6 / c7f13ae981a6)
- Мутация: `childLoaded.status === 'ok' ? await loadDelegates(childLoaded.session, dir, reader) : [];` → `[];`
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts`
- Прогоны: baseline RUN-7617 (exit 0) · mutant RUN-7618 (exit 1) · restored RUN-7619 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 51 failed)**

### MUT-016 — mcpSubagents: child load error message preserved (начат)
### RUN-7620 — MUT-016 baseline
- Время: 2026-11-22T18:39:15.597Z · длительность 2.1s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7620.log` (sha256 7a9fe0a32068cfb1)

```text
 Test Files  2 passed (2)
      Tests  51 passed (51)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 59ms
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 114ms
 Test Files  2 passed (2)
      Tests  51 passed (51)
   Start at  19:39:16
   Duration  919ms (transform 416ms, setup 0ms, collect 810ms, tests 172ms, environment 0ms, prepare 241ms)
```

### RUN-7621 — MUT-016 mutant
- Время: 2026-11-22T18:39:17.772Z · длительность 2.2s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7621.log` (sha256 7c6dfc87ff06cb9b)

```text
   × checkAllSubagentsTool (п.2.2, п.5 ТЗ 9.7) > ошибки отдельных сабов (readSession бросает, неожиданный формат, fileExists бросает) не прерывают остальных и не входят в by_verdict 7ms
AssertionError: expected null to be 'Не удалось прочитать сессию sub-read-…' // Object.is equality
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 50 passed (51)
--- tail ---
     → expected null to be 'Не удалось прочитать сессию sub-read-…' // Object.is equality
   ✓ checkAllSubagentsTool (п.2.2, п.5 ТЗ 9.7) > сабов нет → total: 0, шесть нулей в by_verdict, errors: 0, subagents: [] 0ms
   ✓ checkAllSubagentsTool (п.2.2, п.5 ТЗ 9.7) > секрет маскируется (masked_secrets > 0), длинная строка обрезается по max_chars (truncated_strings > 0), входные данные не мутируются 1ms
   ✓ checkAllSubagentsTool (п.2.2, п.5 ТЗ 9.7) > ошибки аргументов и оркестратора совпадают с check_subagent 1ms
   ✓ checkAllSubagentsTool (п.2.2, п.5 ТЗ 9.7) > MCP handleMcpMessage для check_all_subagents работает с sessionReader и отвергает отсутствие sessionReader 5ms
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 216ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/mcpSubagents.all.test.ts > checkAllSubagentsTool (п.2.2, п.5 ТЗ 9.7) > ошибки отдельных сабов (readSession бросает, неожиданный формат, fileExists бросает) не прерывают остальных и не входят в by_verdict
AssertionError: expected null to be 'Не удалось прочитать сессию sub-read-…' // Object.is equality
- Expected: 
"Не удалось прочитать сессию sub-read-throws: corrupt child sqlite"
+ Received: 
null
 ❯ src/analysis/mcpSubagents.all.test.ts:430:27
    428|     }>;
    429|     expect(subs[0].check).toBeNull();
    430|     expect(subs[0].error).toBe('Не удалось прочитать сессию sub-read-t…
       |                           ^
    431|     expect(subs[1].check).toBeNull();
    432|     expect(subs[1].error).toBe('Неожиданный формат данных сессии sub-b…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 50 passed (51)
   Start at  19:39:18
   Duration  1.12s (transform 534ms, setup 0ms, collect 941ms, tests 295ms, environment 0ms, prepare 271ms)
```

### RUN-7622 — MUT-016 restored
- Время: 2026-11-22T18:39:20.079Z · длительность 2.3s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7622.log` (sha256 0c0cf47093f18378)

```text
 Test Files  2 passed (2)
      Tests  51 passed (51)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/mcpSubagents.all.test.ts (8 tests) 76ms
 ✓ src/analysis/orchestrator101.test.ts (43 tests) 136ms
 Test Files  2 passed (2)
      Tests  51 passed (51)
   Start at  19:39:20
   Duration  1.15s (transform 602ms, setup 0ms, collect 1.10s, tests 211ms, environment 0ms, prepare 222ms)
```

### MUT-016 — итог: mcpSubagents: child load error message preserved
- HEAD: `39267c8`
- blob: `f130d91ecadf7edf925a1cc5f9ae5f1951710280`
- Файл: `src/analysis/mcpSubagents.ts` (sha256: c7f13ae981a637423be6aab86d27ffee3eda92594b1db67e2c1fec3c22593a6c · sha256 до/после: c7f13ae981a6 / c7f13ae981a6)
- Мутация: `error: childLoaded.message,` → `error: null,`
- Команда: `npm test -- --run src/analysis/orchestrator101.test.ts src/analysis/mcpSubagents.all.test.ts`
- Прогоны: baseline RUN-7620 (exit 0) · mutant RUN-7621 (exit 1) · restored RUN-7622 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 51 failed)**

### RUN-7623 — capture UNIT_RESULTS.md
- Время: 2026-11-22T18:39:43.082Z · длительность 154.2s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7623.log` (sha256 f971207989c05dcd)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  359ms
 Test Files  236 passed (236)
      Tests  4027 passed (4027)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  7870ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  782ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  6651ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  5841ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  8159ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  4143ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3964ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1378ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1125ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  4433ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4412ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4636ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  715ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  842ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  842ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  875ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  888ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  875ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  710ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  763ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  402ms
 Test Files  236 passed (236)
      Tests  4027 passed (4027)
   Start at  19:39:44
   Duration  153.15s (transform 12.60s, setup 0ms, collect 43.96s, tests 483.52s, environment 90.44s, prepare 45.94s)
```

### RUN-7624 — capture RUST_RESULTS.md
- Время: 2026-11-22T18:42:17.414Z · длительность 5.4s
- HEAD: `39267c8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7624.log` (sha256 2042ec339cb024e9)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.77s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.26s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.65s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-0317e4bcb3287d00.exe)
running 10 tests
test t5_model_identity_label_all_four_cases ... ok
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t3_step_indices_packed_and_unpacked ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-7625 — step 10.1-A verify_task
- Время: 2026-11-22T18:43:36.835Z · длительность 0.7s
- HEAD: `d33ca49` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base ec054a3`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-7625.log` (sha256 3830b855373c9d3f)

```text
Задача ec054a3..d33ca49 · последний коммит с кодом 39267c8
✔ Роли (check_roles): ROLES OK, 5 коммитов
✔ Красный гейт [UNIT]: RUN-7566 на 8fffe11: exit 1, 3985 passed, 42 failed
✔ Зелёный гейт [UNIT]: RUN-7623 на 39267c8: 4027 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-7573 на 39267c8: exit 0
✔ Обязательная команда «npm run build»: RUN-7574 на 39267c8: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-7623 на 39267c8: 4027 passed, 0 failed
✔ Мутации [src/analysis/mcpSubagents.ts]: MUT-013, MUT-014, MUT-015, MUT-016 (4/4 разных KILLED на текущей версии, на 39267c8: MUT-013, MUT-014, MUT-015, MUT-016)
✔ Мутации [src/analysis/orchestratorReview.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4 разных KILLED на текущей версии, на 39267c8: MUT-001, MUT-002, MUT-003, MUT-004)
✔ Мутации [src/analysis/subagentCheck.ts]: MUT-009, MUT-010, MUT-011, MUT-012 (4/4 разных KILLED на текущей версии, на 39267c8: MUT-009, MUT-010, MUT-011, MUT-012)
✔ Мутации [src/analysis/subagentSummary.ts]: MUT-005, MUT-006, MUT-007, MUT-008 (4/4 разных KILLED на текущей версии, на 39267c8: MUT-005, MUT-006, MUT-007, MUT-008)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 63
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
~ набор RUST не применим: файлы src-tauri/** в задаче не менялись
~ обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check» не применима: файлы src-tauri/**/*.rs в задаче не менялись
~ обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings» не применима: файлы src-tauri/**/*.rs в задаче не менялись
~ мутации для src/types/sessions.ts не требуются по трейлеру Mutation-Exempt: только типы, удалена строка CONTRACT-STUB — аудитор проверяет обоснование
TASK DONE
```

