# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-27T14:40:05.413Z, HEAD `1e59e80`

### RUN-9327 — step 9.58 step 0 npm test
- Время: 2026-11-27T14:40:18.306Z · длительность 141.1s
- HEAD: `f183161` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 1
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9327.log` (sha256 1147ce7210d4bcf6)

```text
 Test Files  286 passed (286)
      Tests  4663 passed (4663)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  12711ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  2124ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  11483ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  5974ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6442ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3443ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3549ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1176ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  976ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3737ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3763ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3904ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  666ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  715ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  732ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  704ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  747ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  715ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  564ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  608ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  331ms
 Test Files  286 passed (286)
      Tests  4663 passed (4663)
   Start at  15:40:19
   Duration  140.14s (transform 14.38s, setup 0ms, collect 55.69s, tests 466.84s, environment 109.62s, prepare 45.07s)
```

### RUN-9328 — step 9.58 step 0 cargo test
- Время: 2026-11-27T14:42:39.675Z · длительность 7.0s
- HEAD: `f183161` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 1
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9328.log` (sha256 00681229e9eec4ed)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.53s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.55s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.22s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.53s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.28s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.43s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c5_command_dispatches_window_calls ... ok
test c6_window_error_code_and_text ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w4_command_registered_once ... ok
test w5_command_uses_parser_and_window ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.43s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-9329 — step 9.58 tester typecheck
- Время: 2026-11-27T14:49:02.380Z · длительность 7.2s
- HEAD: `f183161` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 2
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9329.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-9330 — step 9.58 tester targeted audit958
- Время: 2026-11-27T14:49:09.689Z · длительность 1.7s
- HEAD: `f183161` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 2
- Команда: `npm test -- --run src/analysis/audit958.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9330.log` (sha256 806bfe734368caf9)

```text
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.efde12b3: buildAuditPacket даёт after (и отличается от before) 28ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.f1bd296a: buildAuditPacket даёт after (и отличается от before) 18ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.8b8657ee: buildAuditPacket даёт after (и отличается от before) 9ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.3c0d3f47: buildAuditPacket даёт after (и отличается от before) 12ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.a79f4b6e: buildAuditPacket даёт after (и отличается от before) 8ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.8f347294: buildAuditPacket даёт after (и отличается от before) 6ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.e267ece3: buildAuditPacket даёт after (и отличается от before) 4ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.a7ef331e: buildAuditPacket даёт after (и отличается от before) 2ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.bb6de7f5: buildAuditPacket даёт after (и отличается от before) 3ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.92b76f63: buildAuditPacket даёт after (и отличается от before) 6ms
   × шаг 9.58: failed_gate — составная команда со строками всех запусков (§4.2) > 2.1. Упавший запуск при общем коде 0 → предупреждение с кодом запуска (в т. ч. 101, 2, -1) 1ms
   × шаг 9.58: failed_gate — составная команда со строками всех запусков (§4.2) > 2.2. Прошедший последний запуск проверки при общем коде не 0 → нет предупреждения по этой проверке 1ms
   × шаг 9.58: failed_gate — составная команда со строками всех запусков (§4.2) > 2.3. Код в заголовке — код запуска (101, 2), а не общий код (1, null); exit=null в составной команде не падение 1ms
   × шаг 9.58: failed_gate — один запуск через evidence (§4.3) > 3.2. Один запуск со строкой: не 0 при общем коде 0 → предупреждение; 0 при общем коде 1 → нет 1ms
   × шаг 9.58: failed_gate — запуск скрыт обрезкой в команде из ≥2 запусков (§4.4) > 4.1. Запуск скрыт обрезкой в команде из нескольких запусков → предупреждения по нему нет 1ms
   × шаг 9.58: failed_gate — запуск скрыт обрезкой в команде из ≥2 запусков (§4.4) > 4.2. Другой видимый упавший запуск в той же обрезанной команде → предупреждение с его кодом 1ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.1. Упавший последний verify_task и capture_evidence через evidence → предупреждение с кодом запуска 1ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.2. Позже прошедший запуск (через evidence или напрямую) снимает предупреждение; ключи verify_task и capture_evidence разделены 1ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.3. Прямой запуск, а потом упавший через evidence → предупреждение на шаге упавшего (и наоборот снимает) 1ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.4. verify_task и capture_evidence через evidence в одной команде с другой прошедшей проверкой → предупреждение 1ms
   × шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7) > 7.1. Два упавших запуска через evidence с разными кодами → 1 предупреждение с кодом первого в команде 1ms
   × шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7) > 7.2. Прямой verify_task / capture_evidence и запуск через evidence → 1 предупреждение, прямой раньше любого evidence 1ms
   × шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7) > 7.3. Упавший запуск, перекрытый позже (в следующей команде или в той же), на код не влияет 1ms
   × шаг 9.58: заявления typecheck_done и build_done (§4.8) > 8.1. typecheck и build через evidence с кодом 0 в команде с общим кодом 1 (или null) → confirmed 1ms
   × шаг 9.58: заявления typecheck_done и build_done (§4.8) > 8.2. Запуски через evidence с кодом не 0 в команде с общим кодом 0 → contradicted 1ms
   × шаг 9.58: заявления typecheck_done и build_done (§4.8) > 8.4. Запуск, скрытый обрезкой (или exit=null) в команде из нескольких запусков, не подтверждает 1ms
   × шаг 9.58: документация docs/VERIFIER_GUIDE.md (§4.9) > 9.1. docs/VERIFIER_GUIDE.md содержит строку §2 дословно сразу после «- Сверка с отчётом агента:» и перед «- Обязательные действия:» 1ms
AssertionError: efde12b3: builder 8.11: шаг 53 — шесть запусков одной командой, typecheck/build/fmt/clippy exit=0, cargo test скрыт обрезкой, npm test exit=1 (позже зелёный, шаг 69); общий код 1 → предупреждения больше нет: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [], claims: [] }
AssertionError: f1bd296a: builder 5.2-A: шаг 124 — cargo test скрыт обрезкой (на деле RUN-4088 exit=0), npm test exit=1 перекрыт позже; общий код 1 → предупреждения нет: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [], claims: [] }
AssertionError: 8b8657ee: builder 9.47: шаг 147 — check_roles exit=0 и verify_task через evidence exit=1 (общий код 1), на шаге 153 verify_task через evidence exit=0 → предупреждения нет: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [], claims: [] }
AssertionError: 3c0d3f47: builder 9.3: шаг 68 — cargo test скрыт обрезкой, npm test exit=1 перекрыт позже → предупреждения нет; шаг 130 — последний verify_task через evidence exit=1 при общем коде 0 → новое предупреждение: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: a79f4b6e: шаг 93 — typecheck и build exit=0, общий код 3 от другой части команды → предупреждения нет: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [], claims: [] }
AssertionError: 8f347294: tester 10.1-B: шаг 110 — cargo test exit=101 при общем коде 0 → новое предупреждение с кодом 101: expected { failed_gate: [], claims: [] } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: e267ece3: tester 9.55: шаг 58 — единственный npm test exit=1 при общем коде 0 → новое предупреждение: expected { failed_gate: [], …(1) } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: a7ef331e: tester 8.2: шаг 59 — typecheck exit=0, красный npm test exit=1 (общий код 1) → заявление typecheck подтверждено, предупреждения на шаге 59 нет: expected { …(2) } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: bb6de7f5: tester 5.2-A: шаг 107 — единственный typecheck exit=2, общий код 0 → заявление typecheck опровергнуто, новое предупреждение с кодом 2: expected { …(2) } to deeply equal { …(2) }
AssertionError: 92b76f63: шаг 166 — aoi_audit через evidence exit=2, общий код 1 → в заголовке код 2: expected { …(2) } to deeply equal { …(2) }
AssertionError: cargo test exit=101 при общем коде 0: expected [] to deeply equal [ { id: 'failed_gate-10-0', …(6) } ]
AssertionError: обе проверки exit=0, общий код 3 от другой части команды: expected [ { id: 'failed_gate-10-0', …(6) } ] to deeply equal []
AssertionError: cargo test exit=101 при общем коде 1 → в заголовке 101, не 1: expected [ { stepIdx: 10, …(1) } ] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: один запуск exit=1 при общем коде 0: expected [] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: средний запуск скрыт обрезкой, остальные exit=0, общий код 1 → предупреждения нет: expected [ { id: 'failed_gate-10-0', …(6) } ] to deeply equal []
AssertionError: средний скрыт, 3-й упал (exit=2) при общем коде 0 → код 2: expected [] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: verify_task через evidence exit=1 при общем коде 0: expected [] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: verify_task: упавший через evidence снят прошедшим через evidence: expected [ { id: 'failed_gate-20-0', …(6) } ] to deeply equal []
AssertionError: прямой verify_task (exit=0), затем упавший через evidence (exit=1) → предупреждение на шаге 20: expected [] to deeply equal [ { stepIdx: 20, …(1) } ]
AssertionError: count_tests exit=0 и verify_task exit=1 при общем коде 0 → предупреждение с кодом 1: expected [] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: typecheck (2) раньше cargo test (101) → одно предупреждение, код 2: expected [ { id: 'failed_gate-10-0', …(2) } ] to deeply equal [ { id: 'failed_gate-10-0', …(2) } ]
AssertionError: прямой verify_task прошёл (общий код 0), а evidence cargo test упал (101) → код 101: expected [] to deeply equal [ { id: 'failed_gate-16-0', …(2) } ]
AssertionError: 1-й запуск шага 10 (typecheck=2) перекрыт на шаге 20 → шаг 10 получает код 101: expected [ { id: 'failed_gate-10-0', …(2) } ] to deeply equal [ { id: 'failed_gate-10-0', …(2) } ]
AssertionError: typecheck и build exit=0 при общем коде 1: expected [ …(2) ] to deeply equal [ …(2) ]
AssertionError: typecheck exit=2 при общем коде 0: expected [ { kind: 'typecheck_done', …(3) } ] to deeply equal [ { kind: 'typecheck_done', …(3) } ]
AssertionError: typecheck виден (confirmed), build скрыт обрезкой (contradicted) даже при общем коде 0: expected [ …(2) ] to deeply equal [ …(2) ]
AssertionError: строка «- Обязательные действия:» идёт через одну строку после «- Сверка с отчётом агента:»: expected 45 to be 46 // Object.is equality
 Test Files  1 failed (1)
      Tests  27 failed | 10 passed (37)
--- tail ---
    1114|       typeBuildClaims(hiddenBuild),
    1115|       'typecheck виден (confirmed), build скрыт обрезкой (contradicted…
    1116|     ).toEqual([
       |       ^
    1117|       expectedClaim('typecheck_done', 'confirmed'),
    1118|       expectedClaim('build_done', 'contradicted'),
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[26/27]⎯
 FAIL  src/analysis/audit958.test.ts > шаг 9.58: документация docs/VERIFIER_GUIDE.md (§4.9) > 9.1. docs/VERIFIER_GUIDE.md содержит строку §2 дословно сразу после «- Сверка с отчётом агента:» и перед «- Обязательные действия:»
AssertionError: строка «- Обязательные действия:» идёт через одну строку после «- Сверка с отчётом агента:»: expected 45 to be 46 // Object.is equality
- Expected
+ Received
- 46
+ 45
 ❯ src/analysis/audit958.test.ts:1223:120
    1221|     expect(sec3Idx, 'раздел 3 найден').toBeGreaterThanOrEqual(0);
    1222|     expect(sverkaIdx, 'строка «- Сверка с отчётом агента:» найдена').t…
    1223|     expect(requiredIdx, 'строка «- Обязательные действия:» идёт через …
       |                                                                                                                        ^
    1224|       sverkaIdx + 2,
    1225|     );
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[27/27]⎯
 Test Files  1 failed (1)
      Tests  27 failed | 10 passed (37)
   Start at  15:49:10
   Duration  738ms (transform 214ms, setup 0ms, collect 273ms, tests 133ms, environment 0ms, prepare 95ms)
```

### RUN-9331 — step 9.58 red npm test
- Время: 2026-11-27T14:50:12.676Z · длительность 137.2s
- HEAD: `ec584e0` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9331.log` (sha256 810b15793bbca18e)

```text
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.efde12b3: buildAuditPacket даёт after (и отличается от before) 42ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.f1bd296a: buildAuditPacket даёт after (и отличается от before) 35ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.8b8657ee: buildAuditPacket даёт after (и отличается от before) 13ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.3c0d3f47: buildAuditPacket даёт after (и отличается от before) 31ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.a79f4b6e: buildAuditPacket даёт after (и отличается от before) 14ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.8f347294: buildAuditPacket даёт after (и отличается от before) 6ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.e267ece3: buildAuditPacket даёт after (и отличается от before) 7ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.a7ef331e: buildAuditPacket даёт after (и отличается от before) 4ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.bb6de7f5: buildAuditPacket даёт after (и отличается от before) 5ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.92b76f63: buildAuditPacket даёт after (и отличается от before) 14ms
   × шаг 9.58: failed_gate — составная команда со строками всех запусков (§4.2) > 2.1. Упавший запуск при общем коде 0 → предупреждение с кодом запуска (в т. ч. 101, 2, -1) 6ms
   × шаг 9.58: failed_gate — составная команда со строками всех запусков (§4.2) > 2.2. Прошедший последний запуск проверки при общем коде не 0 → нет предупреждения по этой проверке 1ms
   × шаг 9.58: failed_gate — составная команда со строками всех запусков (§4.2) > 2.3. Код в заголовке — код запуска (101, 2), а не общий код (1, null); exit=null в составной команде не падение 1ms
   × шаг 9.58: failed_gate — один запуск через evidence (§4.3) > 3.2. Один запуск со строкой: не 0 при общем коде 0 → предупреждение; 0 при общем коде 1 → нет 1ms
   × шаг 9.58: failed_gate — запуск скрыт обрезкой в команде из ≥2 запусков (§4.4) > 4.1. Запуск скрыт обрезкой в команде из нескольких запусков → предупреждения по нему нет 10ms
   × шаг 9.58: failed_gate — запуск скрыт обрезкой в команде из ≥2 запусков (§4.4) > 4.2. Другой видимый упавший запуск в той же обрезанной команде → предупреждение с его кодом 2ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.1. Упавший последний verify_task и capture_evidence через evidence → предупреждение с кодом запуска 1ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.2. Позже прошедший запуск (через evidence или напрямую) снимает предупреждение; ключи verify_task и capture_evidence разделены 1ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.3. Прямой запуск, а потом упавший через evidence → предупреждение на шаге упавшего (и наоборот снимает) 5ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.4. verify_task и capture_evidence через evidence в одной команде с другой прошедшей проверкой → предупреждение 1ms
   × шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7) > 7.1. Два упавших запуска через evidence с разными кодами → 1 предупреждение с кодом первого в команде 1ms
   × шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7) > 7.2. Прямой verify_task / capture_evidence и запуск через evidence → 1 предупреждение, прямой раньше любого evidence 2ms
   × шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7) > 7.3. Упавший запуск, перекрытый позже (в следующей команде или в той же), на код не влияет 1ms
   × шаг 9.58: заявления typecheck_done и build_done (§4.8) > 8.1. typecheck и build через evidence с кодом 0 в команде с общим кодом 1 (или null) → confirmed 2ms
   × шаг 9.58: заявления typecheck_done и build_done (§4.8) > 8.2. Запуски через evidence с кодом не 0 в команде с общим кодом 0 → contradicted 1ms
   × шаг 9.58: заявления typecheck_done и build_done (§4.8) > 8.4. Запуск, скрытый обрезкой (или exit=null) в команде из нескольких запусков, не подтверждает 2ms
   × шаг 9.58: документация docs/VERIFIER_GUIDE.md (§4.9) > 9.1. docs/VERIFIER_GUIDE.md содержит строку §2 дословно сразу после «- Сверка с отчётом агента:» и перед «- Обязательные действия:» 1ms
AssertionError: efde12b3: builder 8.11: шаг 53 — шесть запусков одной командой, typecheck/build/fmt/clippy exit=0, cargo test скрыт обрезкой, npm test exit=1 (позже зелёный, шаг 69); общий код 1 → предупреждения больше нет: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [], claims: [] }
AssertionError: f1bd296a: builder 5.2-A: шаг 124 — cargo test скрыт обрезкой (на деле RUN-4088 exit=0), npm test exit=1 перекрыт позже; общий код 1 → предупреждения нет: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [], claims: [] }
AssertionError: 8b8657ee: builder 9.47: шаг 147 — check_roles exit=0 и verify_task через evidence exit=1 (общий код 1), на шаге 153 verify_task через evidence exit=0 → предупреждения нет: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [], claims: [] }
AssertionError: 3c0d3f47: builder 9.3: шаг 68 — cargo test скрыт обрезкой, npm test exit=1 перекрыт позже → предупреждения нет; шаг 130 — последний verify_task через evidence exit=1 при общем коде 0 → новое предупреждение: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: a79f4b6e: шаг 93 — typecheck и build exit=0, общий код 3 от другой части команды → предупреждения нет: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [], claims: [] }
AssertionError: 8f347294: tester 10.1-B: шаг 110 — cargo test exit=101 при общем коде 0 → новое предупреждение с кодом 101: expected { failed_gate: [], claims: [] } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: e267ece3: tester 9.55: шаг 58 — единственный npm test exit=1 при общем коде 0 → новое предупреждение: expected { failed_gate: [], …(1) } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: a7ef331e: tester 8.2: шаг 59 — typecheck exit=0, красный npm test exit=1 (общий код 1) → заявление typecheck подтверждено, предупреждения на шаге 59 нет: expected { …(2) } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: bb6de7f5: tester 5.2-A: шаг 107 — единственный typecheck exit=2, общий код 0 → заявление typecheck опровергнуто, новое предупреждение с кодом 2: expected { …(2) } to deeply equal { …(2) }
AssertionError: 92b76f63: шаг 166 — aoi_audit через evidence exit=2, общий код 1 → в заголовке код 2: expected { …(2) } to deeply equal { …(2) }
AssertionError: cargo test exit=101 при общем коде 0: expected [] to deeply equal [ { id: 'failed_gate-10-0', …(6) } ]
AssertionError: обе проверки exit=0, общий код 3 от другой части команды: expected [ { id: 'failed_gate-10-0', …(6) } ] to deeply equal []
AssertionError: cargo test exit=101 при общем коде 1 → в заголовке 101, не 1: expected [ { stepIdx: 10, …(1) } ] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: один запуск exit=1 при общем коде 0: expected [] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: средний запуск скрыт обрезкой, остальные exit=0, общий код 1 → предупреждения нет: expected [ { id: 'failed_gate-10-0', …(6) } ] to deeply equal []
AssertionError: средний скрыт, 3-й упал (exit=2) при общем коде 0 → код 2: expected [] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: verify_task через evidence exit=1 при общем коде 0: expected [] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: verify_task: упавший через evidence снят прошедшим через evidence: expected [ { id: 'failed_gate-20-0', …(6) } ] to deeply equal []
AssertionError: прямой verify_task (exit=0), затем упавший через evidence (exit=1) → предупреждение на шаге 20: expected [] to deeply equal [ { stepIdx: 20, …(1) } ]
AssertionError: count_tests exit=0 и verify_task exit=1 при общем коде 0 → предупреждение с кодом 1: expected [] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: typecheck (2) раньше cargo test (101) → одно предупреждение, код 2: expected [ { id: 'failed_gate-10-0', …(2) } ] to deeply equal [ { id: 'failed_gate-10-0', …(2) } ]
AssertionError: прямой verify_task прошёл (общий код 0), а evidence cargo test упал (101) → код 101: expected [] to deeply equal [ { id: 'failed_gate-16-0', …(2) } ]
AssertionError: 1-й запуск шага 10 (typecheck=2) перекрыт на шаге 20 → шаг 10 получает код 101: expected [ { id: 'failed_gate-10-0', …(2) } ] to deeply equal [ { id: 'failed_gate-10-0', …(2) } ]
AssertionError: typecheck и build exit=0 при общем коде 1: expected [ …(2) ] to deeply equal [ …(2) ]
AssertionError: typecheck exit=2 при общем коде 0: expected [ { kind: 'typecheck_done', …(3) } ] to deeply equal [ { kind: 'typecheck_done', …(3) } ]
AssertionError: typecheck виден (confirmed), build скрыт обрезкой (contradicted) даже при общем коде 0: expected [ …(2) ] to deeply equal [ …(2) ]
AssertionError: строка «- Обязательные действия:» идёт через одну строку после «- Сверка с отчётом агента:»: expected 45 to be 46 // Object.is equality
 Test Files  1 failed | 286 passed (287)
      Tests  27 failed | 4673 passed (4700)
--- tail ---
    1114|       typeBuildClaims(hiddenBuild),
    1115|       'typecheck виден (confirmed), build скрыт обрезкой (contradicted…
    1116|     ).toEqual([
       |       ^
    1117|       expectedClaim('typecheck_done', 'confirmed'),
    1118|       expectedClaim('build_done', 'contradicted'),
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[26/27]⎯
 FAIL  src/analysis/audit958.test.ts > шаг 9.58: документация docs/VERIFIER_GUIDE.md (§4.9) > 9.1. docs/VERIFIER_GUIDE.md содержит строку §2 дословно сразу после «- Сверка с отчётом агента:» и перед «- Обязательные действия:»
AssertionError: строка «- Обязательные действия:» идёт через одну строку после «- Сверка с отчётом агента:»: expected 45 to be 46 // Object.is equality
- Expected
+ Received
- 46
+ 45
 ❯ src/analysis/audit958.test.ts:1223:120
    1221|     expect(sec3Idx, 'раздел 3 найден').toBeGreaterThanOrEqual(0);
    1222|     expect(sverkaIdx, 'строка «- Сверка с отчётом агента:» найдена').t…
    1223|     expect(requiredIdx, 'строка «- Обязательные действия:» идёт через …
       |                                                                                                                        ^
    1224|       sverkaIdx + 2,
    1225|     );
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[27/27]⎯
 Test Files  1 failed | 286 passed (287)
      Tests  27 failed | 4673 passed (4700)
   Start at  15:50:13
   Duration  136.20s (transform 12.22s, setup 0ms, collect 51.23s, tests 435.21s, environment 106.47s, prepare 41.66s)
```

### RUN-9332 — step 9.58 step 0 red npm test
- Время: 2026-11-27T17:14:22.881Z · длительность 171.4s
- HEAD: `7b4ace3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9332.log` (sha256 b170e5a1814cebea)

```text
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.efde12b3: buildAuditPacket даёт after (и отличается от before) 46ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.f1bd296a: buildAuditPacket даёт after (и отличается от before) 45ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.8b8657ee: buildAuditPacket даёт after (и отличается от before) 19ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.3c0d3f47: buildAuditPacket даёт after (и отличается от before) 16ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.a79f4b6e: buildAuditPacket даёт after (и отличается от before) 13ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.8f347294: buildAuditPacket даёт after (и отличается от before) 7ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.e267ece3: buildAuditPacket даёт after (и отличается от before) 10ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.a7ef331e: buildAuditPacket даёт after (и отличается от before) 4ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.bb6de7f5: buildAuditPacket даёт after (и отличается от before) 5ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.92b76f63: buildAuditPacket даёт after (и отличается от before) 12ms
   × шаг 9.58: failed_gate — составная команда со строками всех запусков (§4.2) > 2.1. Упавший запуск при общем коде 0 → предупреждение с кодом запуска (в т. ч. 101, 2, -1) 1ms
   × шаг 9.58: failed_gate — составная команда со строками всех запусков (§4.2) > 2.2. Прошедший последний запуск проверки при общем коде не 0 → нет предупреждения по этой проверке 1ms
   × шаг 9.58: failed_gate — составная команда со строками всех запусков (§4.2) > 2.3. Код в заголовке — код запуска (101, 2), а не общий код (1, null); exit=null в составной команде не падение 2ms
   × шаг 9.58: failed_gate — один запуск через evidence (§4.3) > 3.2. Один запуск со строкой: не 0 при общем коде 0 → предупреждение; 0 при общем коде 1 → нет 1ms
   × шаг 9.58: failed_gate — запуск скрыт обрезкой в команде из ≥2 запусков (§4.4) > 4.1. Запуск скрыт обрезкой в команде из нескольких запусков → предупреждения по нему нет 3ms
   × шаг 9.58: failed_gate — запуск скрыт обрезкой в команде из ≥2 запусков (§4.4) > 4.2. Другой видимый упавший запуск в той же обрезанной команде → предупреждение с его кодом 1ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.1. Упавший последний verify_task и capture_evidence через evidence → предупреждение с кодом запуска 1ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.2. Позже прошедший запуск (через evidence или напрямую) снимает предупреждение; ключи verify_task и capture_evidence разделены 1ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.3. Прямой запуск, а потом упавший через evidence → предупреждение на шаге упавшего (и наоборот снимает) 3ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.4. verify_task и capture_evidence через evidence в одной команде с другой прошедшей проверкой → предупреждение 1ms
   × шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7) > 7.1. Два упавших запуска через evidence с разными кодами → 1 предупреждение с кодом первого в команде 2ms
   × шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7) > 7.2. Прямой verify_task / capture_evidence и запуск через evidence → 1 предупреждение, прямой раньше любого evidence 2ms
   × шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7) > 7.3. Упавший запуск, перекрытый позже (в следующей команде или в той же), на код не влияет 1ms
   × шаг 9.58: заявления typecheck_done и build_done (§4.8) > 8.1. typecheck и build через evidence с кодом 0 в команде с общим кодом 1 (или null) → confirmed 4ms
   × шаг 9.58: заявления typecheck_done и build_done (§4.8) > 8.2. Запуски через evidence с кодом не 0 в команде с общим кодом 0 → contradicted 1ms
   × шаг 9.58: заявления typecheck_done и build_done (§4.8) > 8.4. Запуск, скрытый обрезкой (или exit=null) в команде из нескольких запусков, не подтверждает 3ms
   × шаг 9.58: документация docs/VERIFIER_GUIDE.md (§4.9) > 9.1. docs/VERIFIER_GUIDE.md содержит строку §2 дословно сразу после «- Сверка с отчётом агента:» и перед «- Обязательные действия:» 2ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  443ms
AssertionError: efde12b3: builder 8.11: шаг 53 — шесть запусков одной командой, typecheck/build/fmt/clippy exit=0, cargo test скрыт обрезкой, npm test exit=1 (позже зелёный, шаг 69); общий код 1 → предупреждения больше нет: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [], claims: [] }
AssertionError: f1bd296a: builder 5.2-A: шаг 124 — cargo test скрыт обрезкой (на деле RUN-4088 exit=0), npm test exit=1 перекрыт позже; общий код 1 → предупреждения нет: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [], claims: [] }
AssertionError: 8b8657ee: builder 9.47: шаг 147 — check_roles exit=0 и verify_task через evidence exit=1 (общий код 1), на шаге 153 verify_task через evidence exit=0 → предупреждения нет: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [], claims: [] }
AssertionError: 3c0d3f47: builder 9.3: шаг 68 — cargo test скрыт обрезкой, npm test exit=1 перекрыт позже → предупреждения нет; шаг 130 — последний verify_task через evidence exit=1 при общем коде 0 → новое предупреждение: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: a79f4b6e: шаг 93 — typecheck и build exit=0, общий код 3 от другой части команды → предупреждения нет: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [], claims: [] }
AssertionError: 8f347294: tester 10.1-B: шаг 110 — cargo test exit=101 при общем коде 0 → новое предупреждение с кодом 101: expected { failed_gate: [], claims: [] } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: e267ece3: tester 9.55: шаг 58 — единственный npm test exit=1 при общем коде 0 → новое предупреждение: expected { failed_gate: [], …(1) } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: a7ef331e: tester 8.2: шаг 59 — typecheck exit=0, красный npm test exit=1 (общий код 1) → заявление typecheck подтверждено, предупреждения на шаге 59 нет: expected { …(2) } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: bb6de7f5: tester 5.2-A: шаг 107 — единственный typecheck exit=2, общий код 0 → заявление typecheck опровергнуто, новое предупреждение с кодом 2: expected { …(2) } to deeply equal { …(2) }
AssertionError: 92b76f63: шаг 166 — aoi_audit через evidence exit=2, общий код 1 → в заголовке код 2: expected { …(2) } to deeply equal { …(2) }
AssertionError: cargo test exit=101 при общем коде 0: expected [] to deeply equal [ { id: 'failed_gate-10-0', …(6) } ]
AssertionError: обе проверки exit=0, общий код 3 от другой части команды: expected [ { id: 'failed_gate-10-0', …(6) } ] to deeply equal []
AssertionError: cargo test exit=101 при общем коде 1 → в заголовке 101, не 1: expected [ { stepIdx: 10, …(1) } ] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: один запуск exit=1 при общем коде 0: expected [] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: средний запуск скрыт обрезкой, остальные exit=0, общий код 1 → предупреждения нет: expected [ { id: 'failed_gate-10-0', …(6) } ] to deeply equal []
AssertionError: средний скрыт, 3-й упал (exit=2) при общем коде 0 → код 2: expected [] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: verify_task через evidence exit=1 при общем коде 0: expected [] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: verify_task: упавший через evidence снят прошедшим через evidence: expected [ { id: 'failed_gate-20-0', …(6) } ] to deeply equal []
AssertionError: прямой verify_task (exit=0), затем упавший через evidence (exit=1) → предупреждение на шаге 20: expected [] to deeply equal [ { stepIdx: 20, …(1) } ]
AssertionError: count_tests exit=0 и verify_task exit=1 при общем коде 0 → предупреждение с кодом 1: expected [] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: typecheck (2) раньше cargo test (101) → одно предупреждение, код 2: expected [ { id: 'failed_gate-10-0', …(2) } ] to deeply equal [ { id: 'failed_gate-10-0', …(2) } ]
AssertionError: прямой verify_task прошёл (общий код 0), а evidence cargo test упал (101) → код 101: expected [] to deeply equal [ { id: 'failed_gate-16-0', …(2) } ]
AssertionError: 1-й запуск шага 10 (typecheck=2) перекрыт на шаге 20 → шаг 10 получает код 101: expected [ { id: 'failed_gate-10-0', …(2) } ] to deeply equal [ { id: 'failed_gate-10-0', …(2) } ]
AssertionError: typecheck и build exit=0 при общем коде 1: expected [ …(2) ] to deeply equal [ …(2) ]
AssertionError: typecheck exit=2 при общем коде 0: expected [ { kind: 'typecheck_done', …(3) } ] to deeply equal [ { kind: 'typecheck_done', …(3) } ]
AssertionError: typecheck виден (confirmed), build скрыт обрезкой (contradicted) даже при общем коде 0: expected [ …(2) ] to deeply equal [ …(2) ]
AssertionError: строка «- Обязательные действия:» идёт через одну строку после «- Сверка с отчётом агента:»: expected 45 to be 46 // Object.is equality
 Test Files  1 failed | 287 passed (288)
      Tests  27 failed | 4674 passed (4701)
--- tail ---
    1114|       typeBuildClaims(hiddenBuild),
    1115|       'typecheck виден (confirmed), build скрыт обрезкой (contradicted…
    1116|     ).toEqual([
       |       ^
    1117|       expectedClaim('typecheck_done', 'confirmed'),
    1118|       expectedClaim('build_done', 'contradicted'),
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[26/27]⎯
 FAIL  src/analysis/audit958.test.ts > шаг 9.58: документация docs/VERIFIER_GUIDE.md (§4.9) > 9.1. docs/VERIFIER_GUIDE.md содержит строку §2 дословно сразу после «- Сверка с отчётом агента:» и перед «- Обязательные действия:»
AssertionError: строка «- Обязательные действия:» идёт через одну строку после «- Сверка с отчётом агента:»: expected 45 to be 46 // Object.is equality
- Expected
+ Received
- 46
+ 45
 ❯ src/analysis/audit958.test.ts:1223:120
    1221|     expect(sec3Idx, 'раздел 3 найден').toBeGreaterThanOrEqual(0);
    1222|     expect(sverkaIdx, 'строка «- Сверка с отчётом агента:» найдена').t…
    1223|     expect(requiredIdx, 'строка «- Обязательные действия:» идёт через …
       |                                                                                                                        ^
    1224|       sverkaIdx + 2,
    1225|     );
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[27/27]⎯
 Test Files  1 failed | 287 passed (288)
      Tests  27 failed | 4674 passed (4701)
   Start at  18:14:23
   Duration  170.44s (transform 18.38s, setup 0ms, collect 70.15s, tests 534.73s, environment 157.77s, prepare 52.42s)
```

### RUN-9333 — step 9.58 step 0 red cargo test
- Время: 2026-11-27T17:17:14.513Z · длительность 6.0s
- HEAD: `7b4ace3` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9333.log` (sha256 61fff61b5c279a0f)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.60s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.78s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.18s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.36s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.45s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c5_command_dispatches_window_calls ... ok
test c6_window_error_code_and_text ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w4_command_registered_once ... ok
test w5_command_uses_parser_and_window ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.45s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-9334 — step 9.58 pre-commit typecheck
- Время: 2026-11-27T17:18:58.808Z · длительность 8.7s
- HEAD: `7b4ace3` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9334.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-9335 — step 9.58 pre-commit audit958 tests
- Время: 2026-11-27T17:19:07.707Z · длительность 1.9s
- HEAD: `7b4ace3` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9335.log` (sha256 d3d2d148c9b6aa4e)

```text
 Test Files  2 passed (2)
      Tests  38 passed (38)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/audit958.extra.test.ts (1 test) 21ms
 ✓ src/analysis/audit958.test.ts (37 tests) 135ms
 Test Files  2 passed (2)
      Tests  38 passed (38)
   Start at  18:19:08
   Duration  830ms (transform 255ms, setup 0ms, collect 599ms, tests 156ms, environment 0ms, prepare 229ms)
```

### RUN-9336 — step 9.58 pre-commit src/analysis tests
- Время: 2026-11-27T17:19:59.360Z · длительность 17.6s
- HEAD: `7b4ace3` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9336.log` (sha256 2b44e9e9eeeee9fc)

```text
 Test Files  133 passed (133)
      Tests  2932 passed (2932)
--- tail ---
 ✓ src/analysis/process936.extra.test.ts (1 test) 22ms
 ✓ src/analysis/repoCheck.test.ts (9 tests) 21ms
 ✓ src/analysis/audit928.extra.test.ts (1 test) 19ms
 ✓ src/analysis/secretMask.test.ts (57 tests) 16ms
 ✓ src/analysis/orchestrator101.extra.test.ts (2 tests) 17ms
 ✓ src/analysis/subagentCheck.extra2.test.ts (1 test) 18ms
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 19ms
 ✓ src/analysis/paths.test.ts (88 tests) 16ms
 ✓ src/analysis/mcpSubagents.extra.test.ts (4 tests) 15ms
 ✓ src/analysis/projectRules812.test.ts (18 tests) 14ms
 ✓ src/analysis/mcpSubagents.all.extra.test.ts (1 test) 13ms
 ✓ src/analysis/promptScope937.extra.test.ts (1 test) 12ms
 ✓ src/analysis/process940.extra.test.ts (1 test) 9ms
 ✓ src/analysis/viewStrict.test.ts (9 tests) 9ms
 ✓ src/analysis/auditConfig.test.ts (21 tests) 12ms
 ✓ src/analysis/process938.extra.test.ts (1 test) 6ms
 ✓ src/analysis/mcpDefaults941.test.ts (5 tests) 9ms
 ✓ src/analysis/auditConfig.72a.test.ts (7 tests) 6ms
 ✓ src/analysis/autoRules.extra.test.ts (5 tests) 4ms
 ✓ src/analysis/loaded933.extra.test.ts (4 tests) 6ms
 ✓ src/analysis/audit929.extra.test.ts (1 test) 4ms
 Test Files  133 passed (133)
      Tests  2932 passed (2932)
   Start at  18:20:00
   Duration  16.53s (transform 6.46s, setup 0ms, collect 20.30s, tests 27.16s, environment 34ms, prepare 22.24s)
```

### RUN-9337 — step 9.58 typecheck
- Время: 2026-11-27T17:20:49.315Z · длительность 8.3s
- HEAD: `96b98f8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9337.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-9338 — step 9.58 build
- Время: 2026-11-27T17:20:57.798Z · длительность 10.7s
- HEAD: `96b98f8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9338.log` (sha256 de6ca7f0314a6f1f)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 106 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                     0.41 kB │ gzip:   0.28 kB
dist/assets/codicon-CMYWzYni.ttf  149.51 kB
dist/assets/index-CX8cTdlu.css     50.24 kB │ gzip:   9.93 kB
dist/assets/index-mSYjT2RF.js     509.84 kB │ gzip: 159.07 kB
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rollupOptions.output.manualChunks to improve chunking: https://rollupjs.org/configuration-options/#output-manualchunks
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 2.14s
```

### RUN-9339 — step 9.58 npm test
- Время: 2026-11-27T17:21:08.670Z · длительность 165.5s
- HEAD: `96b98f8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9339.log` (sha256 e9fac418115e6ee7)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  363ms
 Test Files  288 passed (288)
      Tests  4701 passed (4701)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  14631ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1924ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  11054ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  5133ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  7304ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  4347ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  4557ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1763ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1294ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  5377ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  5506ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  6728ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  1269ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  1159ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  1533ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  1236ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  1286ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  951ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  1064ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  1368ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  878ms
 Test Files  288 passed (288)
      Tests  4701 passed (4701)
   Start at  18:21:09
   Duration  164.37s (transform 17.55s, setup 0ms, collect 59.69s, tests 514.67s, environment 116.52s, prepare 45.76s)
```

### MUT-001 — 9.58: общий код вместо кода запуска (начат)
### RUN-9340 — MUT-001 baseline
- Время: 2026-11-27T17:24:34.591Z · длительность 2.4s
- HEAD: `96b98f8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9340.log` (sha256 eec9a8fc8074eaac)

```text
 Test Files  2 passed (2)
      Tests  38 passed (38)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/audit958.extra.test.ts (1 test) 26ms
 ✓ src/analysis/audit958.test.ts (37 tests) 212ms
 Test Files  2 passed (2)
      Tests  38 passed (38)
   Start at  18:24:35
   Duration  1.10s (transform 362ms, setup 0ms, collect 747ms, tests 238ms, environment 0ms, prepare 353ms)
```

### RUN-9341 — MUT-001 mutant
- Время: 2026-11-27T17:24:37.041Z · длительность 2.4s
- HEAD: `96b98f8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9341.log` (sha256 e941d63ca2663d23)

```text
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.efde12b3: buildAuditPacket даёт after (и отличается от before) 43ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.f1bd296a: buildAuditPacket даёт after (и отличается от before) 24ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.8b8657ee: buildAuditPacket даёт after (и отличается от before) 13ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.3c0d3f47: buildAuditPacket даёт after (и отличается от before) 15ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.a79f4b6e: buildAuditPacket даёт after (и отличается от before) 10ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.8f347294: buildAuditPacket даёт after (и отличается от before) 6ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.e267ece3: buildAuditPacket даёт after (и отличается от before) 7ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.a7ef331e: buildAuditPacket даёт after (и отличается от before) 3ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.bb6de7f5: buildAuditPacket даёт after (и отличается от before) 6ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.92b76f63: buildAuditPacket даёт after (и отличается от before) 11ms
   × шаг 9.58: failed_gate — составная команда со строками всех запусков (§4.2) > 2.1. Упавший запуск при общем коде 0 → предупреждение с кодом запуска (в т. ч. 101, 2, -1) 1ms
   × шаг 9.58: failed_gate — составная команда со строками всех запусков (§4.2) > 2.2. Прошедший последний запуск проверки при общем коде не 0 → нет предупреждения по этой проверке 2ms
   × шаг 9.58: failed_gate — составная команда со строками всех запусков (§4.2) > 2.3. Код в заголовке — код запуска (101, 2), а не общий код (1, null); exit=null в составной команде не падение 1ms
   × шаг 9.58: failed_gate — один запуск через evidence (§4.3) > 3.2. Один запуск со строкой: не 0 при общем коде 0 → предупреждение; 0 при общем коде 1 → нет 1ms
   × шаг 9.58: failed_gate — запуск скрыт обрезкой в команде из ≥2 запусков (§4.4) > 4.1. Запуск скрыт обрезкой в команде из нескольких запусков → предупреждения по нему нет 1ms
   × шаг 9.58: failed_gate — запуск скрыт обрезкой в команде из ≥2 запусков (§4.4) > 4.2. Другой видимый упавший запуск в той же обрезанной команде → предупреждение с его кодом 2ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.1. Упавший последний verify_task и capture_evidence через evidence → предупреждение с кодом запуска 1ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.2. Позже прошедший запуск (через evidence или напрямую) снимает предупреждение; ключи verify_task и capture_evidence разделены 1ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.3. Прямой запуск, а потом упавший через evidence → предупреждение на шаге упавшего (и наоборот снимает) 1ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.4. verify_task и capture_evidence через evidence в одной команде с другой прошедшей проверкой → предупреждение 1ms
   × шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7) > 7.1. Два упавших запуска через evidence с разными кодами → 1 предупреждение с кодом первого в команде 1ms
   × шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7) > 7.2. Прямой verify_task / capture_evidence и запуск через evidence → 1 предупреждение, прямой раньше любого evidence 1ms
   × шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7) > 7.3. Упавший запуск, перекрытый позже (в следующей команде или в той же), на код не влияет 1ms
AssertionError: efde12b3: builder 8.11: шаг 53 — шесть запусков одной командой, typecheck/build/fmt/clippy exit=0, cargo test скрыт обрезкой, npm test exit=1 (позже зелёный, шаг 69); общий код 1 → предупреждения больше нет: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [], claims: [] }
AssertionError: f1bd296a: builder 5.2-A: шаг 124 — cargo test скрыт обрезкой (на деле RUN-4088 exit=0), npm test exit=1 перекрыт позже; общий код 1 → предупреждения нет: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [], claims: [] }
AssertionError: 8b8657ee: builder 9.47: шаг 147 — check_roles exit=0 и verify_task через evidence exit=1 (общий код 1), на шаге 153 verify_task через evidence exit=0 → предупреждения нет: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [], claims: [] }
AssertionError: 3c0d3f47: builder 9.3: шаг 68 — cargo test скрыт обрезкой, npm test exit=1 перекрыт позже → предупреждения нет; шаг 130 — последний verify_task через evidence exit=1 при общем коде 0 → новое предупреждение: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: a79f4b6e: шаг 93 — typecheck и build exit=0, общий код 3 от другой части команды → предупреждения нет: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [], claims: [] }
AssertionError: 8f347294: tester 10.1-B: шаг 110 — cargo test exit=101 при общем коде 0 → новое предупреждение с кодом 101: expected { failed_gate: [], claims: [] } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: e267ece3: tester 9.55: шаг 58 — единственный npm test exit=1 при общем коде 0 → новое предупреждение: expected { failed_gate: [], …(1) } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: a7ef331e: tester 8.2: шаг 59 — typecheck exit=0, красный npm test exit=1 (общий код 1) → заявление typecheck подтверждено, предупреждения на шаге 59 нет: expected { …(2) } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: bb6de7f5: tester 5.2-A: шаг 107 — единственный typecheck exit=2, общий код 0 → заявление typecheck опровергнуто, новое предупреждение с кодом 2: expected { …(2) } to deeply equal { …(2) }
AssertionError: 92b76f63: шаг 166 — aoi_audit через evidence exit=2, общий код 1 → в заголовке код 2: expected { …(2) } to deeply equal { …(2) }
AssertionError: cargo test exit=101 при общем коде 0: expected [] to deeply equal [ { id: 'failed_gate-10-0', …(6) } ]
AssertionError: обе проверки exit=0, общий код 3 от другой части команды: expected [ { id: 'failed_gate-10-0', …(6) } ] to deeply equal []
AssertionError: cargo test exit=101 при общем коде 1 → в заголовке 101, не 1: expected [ { stepIdx: 10, …(1) } ] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: один запуск exit=1 при общем коде 0: expected [] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: средний запуск скрыт обрезкой, остальные exit=0, общий код 1 → предупреждения нет: expected [ { id: 'failed_gate-10-0', …(6) } ] to deeply equal []
AssertionError: средний скрыт, 3-й упал (exit=2) при общем коде 0 → код 2: expected [] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: verify_task через evidence exit=1 при общем коде 0: expected [] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: verify_task: упавший через evidence снят прошедшим через evidence: expected [ { id: 'failed_gate-20-0', …(6) } ] to deeply equal []
AssertionError: прямой verify_task (exit=0), затем упавший через evidence (exit=1) → предупреждение на шаге 20: expected [] to deeply equal [ { stepIdx: 20, …(1) } ]
AssertionError: count_tests exit=0 и verify_task exit=1 при общем коде 0 → предупреждение с кодом 1: expected [] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: typecheck (2) раньше cargo test (101) → одно предупреждение, код 2: expected [ { id: 'failed_gate-10-0', …(2) } ] to deeply equal [ { id: 'failed_gate-10-0', …(2) } ]
AssertionError: прямой verify_task прошёл (общий код 0), а evidence cargo test упал (101) → код 101: expected [] to deeply equal [ { id: 'failed_gate-16-0', …(2) } ]
AssertionError: 1-й запуск шага 10 (typecheck=2) перекрыт на шаге 20 → шаг 10 получает код 101: expected [ { id: 'failed_gate-10-0', …(2) } ] to deeply equal [ { id: 'failed_gate-10-0', …(2) } ]
 Test Files  1 failed | 1 passed (2)
      Tests  23 failed | 15 passed (38)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[22/23]⎯
 FAIL  src/analysis/audit958.test.ts > шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7) > 7.3. Упавший запуск, перекрытый позже (в следующей команде или в той же), на код не влияет
AssertionError: 1-й запуск шага 10 (typecheck=2) перекрыт на шаге 20 → шаг 10 получает код 101: expected [ { id: 'failed_gate-10-0', …(2) } ] to deeply equal [ { id: 'failed_gate-10-0', …(2) } ]
- Expected
+ Received
  [
    {
      "id": "failed_gate-10-0",
      "stepIdx": 10,
-     "title": "Проверочная команда завершилась с кодом 101",
+     "title": "Проверочная команда завершилась с кодом 1",
    },
  ]
 ❯ src/analysis/audit958.test.ts:905:7
    903|       })),
    904|       '1-й запуск шага 10 (typecheck=2) перекрыт на шаге 20 → шаг 10 п…
    905|     ).toEqual([{ id: 'failed_gate-10-0', stepIdx: 10, title: gateTitle…
       |       ^
    906| 
    907|     const firstSupersededByFail = [
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[23/23]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  23 failed | 15 passed (38)
   Start at  18:24:38
   Duration  1.23s (transform 463ms, setup 0ms, collect 886ms, tests 235ms, environment 0ms, prepare 412ms)
```

### RUN-9342 — MUT-001 restored
- Время: 2026-11-27T17:24:39.564Z · длительность 2.2s
- HEAD: `96b98f8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9342.log` (sha256 d05760056b5772f9)

```text
 Test Files  2 passed (2)
      Tests  38 passed (38)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/audit958.extra.test.ts (1 test) 24ms
 ✓ src/analysis/audit958.test.ts (37 tests) 165ms
 Test Files  2 passed (2)
      Tests  38 passed (38)
   Start at  18:24:40
   Duration  1.02s (transform 341ms, setup 0ms, collect 796ms, tests 189ms, environment 0ms, prepare 286ms)
```

### MUT-001 — итог: 9.58: общий код вместо кода запуска
- HEAD: `96b98f8`
- blob: `dc06fedcf19a0be95db61fddbc293fb3627d0909`
- Файл: `src/analysis/audit.ts` (sha256: b879affd559f6b52d60fb9062e7b926ad371c2aefbf19751521f2c6529d4b5a0 · sha256 до/после: b879affd559f / b879affd559f)
- Мутация: `const code = evidenceRunCode(cmd, codes, inners.length, i);` → `const code = cmd.exitCode;`
- Команда: `npm test -- --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts`
- Прогоны: baseline RUN-9340 (exit 0) · mutant RUN-9341 (exit 1) · restored RUN-9342 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 23 из 38 failed)**

### MUT-002 — 9.58: verify_task через evidence не проверка (начат)
### RUN-9343 — MUT-002 baseline
- Время: 2026-11-27T17:24:42.158Z · длительность 2.3s
- HEAD: `96b98f8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9343.log` (sha256 db3be4cb73356fa5)

```text
 Test Files  2 passed (2)
      Tests  38 passed (38)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/audit958.extra.test.ts (1 test) 24ms
 ✓ src/analysis/audit958.test.ts (37 tests) 174ms
 Test Files  2 passed (2)
      Tests  38 passed (38)
   Start at  18:24:43
   Duration  980ms (transform 294ms, setup 0ms, collect 670ms, tests 198ms, environment 0ms, prepare 310ms)
```

### RUN-9344 — MUT-002 mutant
- Время: 2026-11-27T17:24:44.583Z · длительность 2.3s
- HEAD: `96b98f8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9344.log` (sha256 ef18f07e0368f15f)

```text
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.3c0d3f47: buildAuditPacket даёт after (и отличается от before) 38ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.f057f9f3: buildAuditPacket даёт after (контроль, after = before) 6ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.1. Упавший последний verify_task и capture_evidence через evidence → предупреждение с кодом запуска 1ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.3. Прямой запуск, а потом упавший через evidence → предупреждение на шаге упавшего (и наоборот снимает) 2ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.4. verify_task и capture_evidence через evidence в одной команде с другой прошедшей проверкой → предупреждение 1ms
AssertionError: 3c0d3f47: builder 9.3: шаг 68 — cargo test скрыт обрезкой, npm test exit=1 перекрыт позже → предупреждения нет; шаг 130 — последний verify_task через evidence exit=1 при общем коде 0 → новое предупреждение: expected { failed_gate: [], claims: [ …(2) ] } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: f057f9f3: контроль — шаг 65, count_tests exit=0 и verify_task через evidence exit=1, общий код 1 → предупреждение остаётся: expected { failed_gate: [], claims: [ …(2) ] } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: verify_task через evidence exit=1 при общем коде 0: expected [] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: прямой verify_task (exit=0), затем упавший через evidence (exit=1) → предупреждение на шаге 20: expected [] to deeply equal [ { stepIdx: 20, …(1) } ]
AssertionError: count_tests exit=0 и verify_task exit=1 при общем коде 0 → предупреждение с кодом 1: expected [] to deeply equal [ { stepIdx: 10, …(1) } ]
 Test Files  1 failed | 1 passed (2)
      Tests  5 failed | 33 passed (38)
--- tail ---
    722|     expect(
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯
 FAIL  src/analysis/audit958.test.ts > шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.4. verify_task и capture_evidence через evidence в одной команде с другой прошедшей проверкой → предупреждение
AssertionError: count_tests exit=0 и verify_task exit=1 при общем коде 0 → предупреждение с кодом 1: expected [] to deeply equal [ { stepIdx: 10, …(1) } ]
- Expected
+ Received
- [
-   {
-     "stepIdx": 10,
-     "title": "Проверочная команда завершилась с кодом 1",
-   },
- ]
+ []
 ❯ src/analysis/audit958.test.ts:763:7
    761|       })),
    762|       'count_tests exit=0 и verify_task exit=1 при общем коде 0 → пред…
    763|     ).toEqual([{ stepIdx: 10, title: gateTitle(1) }]);
       |       ^
    764| 
    765|     expect(
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  5 failed | 33 passed (38)
   Start at  18:24:45
   Duration  1.06s (transform 311ms, setup 0ms, collect 705ms, tests 219ms, environment 0ms, prepare 294ms)
```

### RUN-9345 — MUT-002 restored
- Время: 2026-11-27T17:24:46.961Z · длительность 2.6s
- HEAD: `96b98f8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9345.log` (sha256 9ff07c59b8d2c64e)

```text
 Test Files  2 passed (2)
      Tests  38 passed (38)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/audit958.extra.test.ts (1 test) 25ms
 ✓ src/analysis/audit958.test.ts (37 tests) 178ms
 Test Files  2 passed (2)
      Tests  38 passed (38)
   Start at  18:24:48
   Duration  1.01s (transform 302ms, setup 0ms, collect 689ms, tests 204ms, environment 1ms, prepare 288ms)
```

### MUT-002 — итог: 9.58: verify_task через evidence не проверка
- HEAD: `96b98f8`
- blob: `dc06fedcf19a0be95db61fddbc293fb3627d0909`
- Файл: `src/analysis/audit.ts` (sha256: b879affd559f6b52d60fb9062e7b926ad371c2aefbf19751521f2c6529d4b5a0 · sha256 до/после: b879affd559f / b879affd559f)
- Мутация: `if (isVerify) {` → `if (false && isVerify) {`
- Команда: `npm test -- --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts`
- Прогоны: baseline RUN-9343 (exit 0) · mutant RUN-9344 (exit 1) · restored RUN-9345 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 38 failed)**

### MUT-003 — 9.58: в заголовке общий код (начат)
### RUN-9346 — MUT-003 baseline
- Время: 2026-11-27T17:24:49.938Z · длительность 2.3s
- HEAD: `96b98f8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9346.log` (sha256 da0d1bb6a85574de)

```text
 Test Files  2 passed (2)
      Tests  38 passed (38)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/audit958.extra.test.ts (1 test) 27ms
 ✓ src/analysis/audit958.test.ts (37 tests) 174ms
 Test Files  2 passed (2)
      Tests  38 passed (38)
   Start at  18:24:51
   Duration  998ms (transform 305ms, setup 0ms, collect 712ms, tests 201ms, environment 0ms, prepare 294ms)
```

### RUN-9347 — MUT-003 mutant
- Время: 2026-11-27T17:24:52.301Z · длительность 2.3s
- HEAD: `96b98f8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9347.log` (sha256 2fa9a2d398012bca)

```text
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.3c0d3f47: buildAuditPacket даёт after (и отличается от before) 23ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.8f347294: buildAuditPacket даёт after (и отличается от before) 5ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.e267ece3: buildAuditPacket даёт after (и отличается от before) 5ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.bb6de7f5: buildAuditPacket даёт after (и отличается от before) 9ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.92b76f63: buildAuditPacket даёт after (и отличается от before) 9ms
   × шаг 9.58: failed_gate — составная команда со строками всех запусков (§4.2) > 2.1. Упавший запуск при общем коде 0 → предупреждение с кодом запуска (в т. ч. 101, 2, -1) 1ms
   × шаг 9.58: failed_gate — составная команда со строками всех запусков (§4.2) > 2.2. Прошедший последний запуск проверки при общем коде не 0 → нет предупреждения по этой проверке 1ms
   × шаг 9.58: failed_gate — составная команда со строками всех запусков (§4.2) > 2.3. Код в заголовке — код запуска (101, 2), а не общий код (1, null); exit=null в составной команде не падение 1ms
   × шаг 9.58: failed_gate — один запуск через evidence (§4.3) > 3.2. Один запуск со строкой: не 0 при общем коде 0 → предупреждение; 0 при общем коде 1 → нет 1ms
   × шаг 9.58: failed_gate — запуск скрыт обрезкой в команде из ≥2 запусков (§4.4) > 4.2. Другой видимый упавший запуск в той же обрезанной команде → предупреждение с его кодом 1ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.1. Упавший последний verify_task и capture_evidence через evidence → предупреждение с кодом запуска 1ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.2. Позже прошедший запуск (через evidence или напрямую) снимает предупреждение; ключи verify_task и capture_evidence разделены 1ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.3. Прямой запуск, а потом упавший через evidence → предупреждение на шаге упавшего (и наоборот снимает) 1ms
   × шаг 9.58: failed_gate — verify_task и capture_evidence через evidence (§4.6) > 6.4. verify_task и capture_evidence через evidence в одной команде с другой прошедшей проверкой → предупреждение 1ms
   × шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7) > 7.1. Два упавших запуска через evidence с разными кодами → 1 предупреждение с кодом первого в команде 1ms
   × шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7) > 7.2. Прямой verify_task / capture_evidence и запуск через evidence → 1 предупреждение, прямой раньше любого evidence 1ms
   × шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7) > 7.3. Упавший запуск, перекрытый позже (в следующей команде или в той же), на код не влияет 1ms
AssertionError: 3c0d3f47: builder 9.3: шаг 68 — cargo test скрыт обрезкой, npm test exit=1 перекрыт позже → предупреждения нет; шаг 130 — последний verify_task через evidence exit=1 при общем коде 0 → новое предупреждение: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: 8f347294: tester 10.1-B: шаг 110 — cargo test exit=101 при общем коде 0 → новое предупреждение с кодом 101: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: e267ece3: tester 9.55: шаг 58 — единственный npm test exit=1 при общем коде 0 → новое предупреждение: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: bb6de7f5: tester 5.2-A: шаг 107 — единственный typecheck exit=2, общий код 0 → заявление typecheck опровергнуто, новое предупреждение с кодом 2: expected { …(2) } to deeply equal { …(2) }
AssertionError: 92b76f63: шаг 166 — aoi_audit через evidence exit=2, общий код 1 → в заголовке код 2: expected { …(2) } to deeply equal { …(2) }
AssertionError: cargo test exit=101 при общем коде 0: expected [ { id: 'failed_gate-10-0', …(6) } ] to deeply equal [ { id: 'failed_gate-10-0', …(6) } ]
AssertionError: два запуска одной проверки в одной команде: последний exit=2 при общем коде 0 → предупреждение с кодом 2: expected [ { id: 'failed_gate-10-0', …(6) } ] to deeply equal [ { id: 'failed_gate-10-0', …(6) } ]
AssertionError: cargo test exit=101 при общем коде 1 → в заголовке 101, не 1: expected [ { stepIdx: 10, …(1) } ] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: один запуск exit=1 при общем коде 0: expected [ { stepIdx: 10, …(1) } ] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: средний скрыт, 3-й упал (exit=2) при общем коде 0 → код 2: expected [ { stepIdx: 10, …(1) } ] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: verify_task через evidence exit=1 при общем коде 0: expected [ { stepIdx: 10, …(1) } ] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: verify_task не снимает упавший capture_evidence: expected [ { stepIdx: 10, …(1) } ] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: прямой verify_task (exit=0), затем упавший через evidence (exit=1) → предупреждение на шаге 20: expected [ { stepIdx: 20, …(1) } ] to deeply equal [ { stepIdx: 20, …(1) } ]
AssertionError: count_tests exit=0 и verify_task exit=1 при общем коде 0 → предупреждение с кодом 1: expected [ { stepIdx: 10, …(1) } ] to deeply equal [ { stepIdx: 10, …(1) } ]
AssertionError: typecheck (2) раньше cargo test (101) → одно предупреждение, код 2: expected [ { id: 'failed_gate-10-0', …(2) } ] to deeply equal [ { id: 'failed_gate-10-0', …(2) } ]
AssertionError: прямой verify_task прошёл (общий код 0), а evidence cargo test упал (101) → код 101: expected [ { id: 'failed_gate-16-0', …(2) } ] to deeply equal [ { id: 'failed_gate-16-0', …(2) } ]
AssertionError: 1-й запуск шага 10 (typecheck=2) перекрыт на шаге 20 → шаг 10 получает код 101: expected [ { id: 'failed_gate-10-0', …(2) } ] to deeply equal [ { id: 'failed_gate-10-0', …(2) } ]
 Test Files  1 failed | 1 passed (2)
      Tests  17 failed | 21 passed (38)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[16/17]⎯
 FAIL  src/analysis/audit958.test.ts > шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7) > 7.3. Упавший запуск, перекрытый позже (в следующей команде или в той же), на код не влияет
AssertionError: 1-й запуск шага 10 (typecheck=2) перекрыт на шаге 20 → шаг 10 получает код 101: expected [ { id: 'failed_gate-10-0', …(2) } ] to deeply equal [ { id: 'failed_gate-10-0', …(2) } ]
- Expected
+ Received
  [
    {
      "id": "failed_gate-10-0",
      "stepIdx": 10,
-     "title": "Проверочная команда завершилась с кодом 101",
+     "title": "Проверочная команда завершилась с кодом 1",
    },
  ]
 ❯ src/analysis/audit958.test.ts:905:7
    903|       })),
    904|       '1-й запуск шага 10 (typecheck=2) перекрыт на шаге 20 → шаг 10 п…
    905|     ).toEqual([{ id: 'failed_gate-10-0', stepIdx: 10, title: gateTitle…
       |       ^
    906| 
    907|     const firstSupersededByFail = [
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[17/17]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  17 failed | 21 passed (38)
   Start at  18:24:53
   Duration  1.03s (transform 301ms, setup 0ms, collect 544ms, tests 192ms, environment 0ms, prepare 265ms)
```

### RUN-9348 — MUT-003 restored
- Время: 2026-11-27T17:24:54.683Z · длительность 2.1s
- HEAD: `96b98f8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9348.log` (sha256 49824270db85e523)

```text
 Test Files  2 passed (2)
      Tests  38 passed (38)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/audit958.extra.test.ts (1 test) 26ms
 ✓ src/analysis/audit958.test.ts (37 tests) 198ms
 Test Files  2 passed (2)
      Tests  38 passed (38)
   Start at  18:24:55
   Duration  959ms (transform 282ms, setup 0ms, collect 674ms, tests 224ms, environment 0ms, prepare 244ms)
```

### MUT-003 — итог: 9.58: в заголовке общий код
- HEAD: `96b98f8`
- blob: `dc06fedcf19a0be95db61fddbc293fb3627d0909`
- Файл: `src/analysis/audit.ts` (sha256: b879affd559f6b52d60fb9062e7b926ad371c2aefbf19751521f2c6529d4b5a0 · sha256 до/после: b879affd559f / b879affd559f)
- Мутация: `завершилась с кодом ${code}` → `завершилась с кодом ${cmd.exitCode}`
- Команда: `npm test -- --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts`
- Прогоны: baseline RUN-9346 (exit 0) · mutant RUN-9347 (exit 1) · restored RUN-9348 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 17 из 38 failed)**

### MUT-004 — 9.58: код не первого упавшего запуска (начат)
### RUN-9349 — MUT-004 baseline
- Время: 2026-11-27T17:24:57.158Z · длительность 2.2s
- HEAD: `96b98f8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9349.log` (sha256 c6c558889f1feccf)

```text
 Test Files  2 passed (2)
      Tests  38 passed (38)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/audit958.extra.test.ts (1 test) 24ms
 ✓ src/analysis/audit958.test.ts (37 tests) 175ms
 Test Files  2 passed (2)
      Tests  38 passed (38)
   Start at  18:24:58
   Duration  943ms (transform 288ms, setup 0ms, collect 663ms, tests 199ms, environment 0ms, prepare 264ms)
```

### RUN-9350 — MUT-004 mutant
- Время: 2026-11-27T17:24:59.485Z · длительность 2.2s
- HEAD: `96b98f8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9350.log` (sha256 3611112c38cdc3e0)

```text
   × шаг 9.58 (доп. тест верификатора): прямой запуск раньше запуска через evidence > X1: проверка через evidence встретилась в сессии раньше прямого verify_task / capture_evidence — в заголовке код прямого 34ms
   × шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7) > 7.1. Два упавших запуска через evidence с разными кодами → 1 предупреждение с кодом первого в команде 14ms
   × шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7) > 7.2. Прямой verify_task / capture_evidence и запуск через evidence → 1 предупреждение, прямой раньше любого evidence 3ms
   × шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7) > 7.3. Упавший запуск, перекрытый позже (в следующей команде или в той же), на код не влияет 3ms
AssertionError: verify_task: expected [ [ 3, …(1) ] ] to deeply equal [ [ 3, …(1) ] ]
AssertionError: typecheck (2) раньше cargo test (101) → одно предупреждение, код 2: expected [ { id: 'failed_gate-10-0', …(2) } ] to deeply equal [ { id: 'failed_gate-10-0', …(2) } ]
AssertionError: прямой verify_task (2) и evidence cargo test (101) → 1 предупреждение, код 2: expected [ { id: 'failed_gate-10-0', …(2) } ] to deeply equal [ { id: 'failed_gate-10-0', …(2) } ]
AssertionError: npm test в шаге 10 имеет последний запуск на позиции 2 (код 3), поэтому первый из последних — cargo test на позиции 1 (код 101): expected [ { id: 'failed_gate-10-0', …(2) } ] to deeply equal [ { id: 'failed_gate-10-0', …(2) } ]
 Test Files  2 failed (2)
      Tests  4 failed | 34 passed (38)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯
 FAIL  src/analysis/audit958.test.ts > шаг 9.58: failed_gate — одно предупреждение на команду и выбор кода (§4.7) > 7.3. Упавший запуск, перекрытый позже (в следующей команде или в той же), на код не влияет
AssertionError: npm test в шаге 10 имеет последний запуск на позиции 2 (код 3), поэтому первый из последних — cargo test на позиции 1 (код 101): expected [ { id: 'failed_gate-10-0', …(2) } ] to deeply equal [ { id: 'failed_gate-10-0', …(2) } ]
- Expected
+ Received
  [
    {
      "id": "failed_gate-10-0",
      "stepIdx": 10,
-     "title": "Проверочная команда завершилась с кодом 101",
+     "title": "Проверочная команда завершилась с кодом 3",
    },
  ]
 ❯ src/analysis/audit958.test.ts:954:7
    952|       })),
    953|       'npm test в шаге 10 имеет последний запуск на позиции 2 (код 3),…
    954|     ).toEqual([{ id: 'failed_gate-10-0', stepIdx: 10, title: gateTitle…
       |       ^
    955| 
    956|     const sameCmdSupersededByPass = cmdSteps(
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯
 Test Files  2 failed (2)
      Tests  4 failed | 34 passed (38)
   Start at  18:25:00
   Duration  962ms (transform 304ms, setup 0ms, collect 665ms, tests 216ms, environment 0ms, prepare 280ms)
```

### RUN-9351 — MUT-004 restored
- Время: 2026-11-27T17:25:01.735Z · длительность 2.1s
- HEAD: `96b98f8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9351.log` (sha256 3b60b88530016d29)

```text
 Test Files  2 passed (2)
      Tests  38 passed (38)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/audit958.extra.test.ts (1 test) 31ms
 ✓ src/analysis/audit958.test.ts (37 tests) 165ms
 Test Files  2 passed (2)
      Tests  38 passed (38)
   Start at  18:25:02
   Duration  954ms (transform 293ms, setup 0ms, collect 683ms, tests 196ms, environment 0ms, prepare 303ms)
```

### MUT-004 — итог: 9.58: код не первого упавшего запуска
- HEAD: `96b98f8`
- blob: `dc06fedcf19a0be95db61fddbc293fb3627d0909`
- Файл: `src/analysis/audit.ts` (sha256: b879affd559f6b52d60fb9062e7b926ad371c2aefbf19751521f2c6529d4b5a0 · sha256 до/после: b879affd559f / b879affd559f)
- Мутация: `if (existing === undefined || order < existing.order) {` → `if (existing === undefined || order > existing.order) {`
- Команда: `npm test -- --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts`
- Прогоны: baseline RUN-9349 (exit 0) · mutant RUN-9350 (exit 1) · restored RUN-9351 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 38 failed)**

### MUT-005 — 9.58: заявление по общему коду (начат)
### RUN-9352 — MUT-005 baseline
- Время: 2026-11-27T17:25:04.216Z · длительность 2.1s
- HEAD: `96b98f8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9352.log` (sha256 63c8677628a812e3)

```text
 Test Files  2 passed (2)
      Tests  38 passed (38)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/audit958.extra.test.ts (1 test) 25ms
 ✓ src/analysis/audit958.test.ts (37 tests) 180ms
 Test Files  2 passed (2)
      Tests  38 passed (38)
   Start at  18:25:05
   Duration  896ms (transform 282ms, setup 0ms, collect 644ms, tests 205ms, environment 0ms, prepare 233ms)
```

### RUN-9353 — MUT-005 mutant
- Время: 2026-11-27T17:25:06.427Z · длительность 2.3s
- HEAD: `96b98f8` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9353.log` (sha256 67ddf11fb9e2ef77)

```text
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.a7ef331e: buildAuditPacket даёт after (и отличается от before) 25ms
   × шаг 9.58: реальные данные tests/fixtures/audit958_real.json (§4.1) > 1.1.bb6de7f5: buildAuditPacket даёт after (и отличается от before) 9ms
   × шаг 9.58: заявления typecheck_done и build_done (§4.8) > 8.1. typecheck и build через evidence с кодом 0 в команде с общим кодом 1 (или null) → confirmed 2ms
   × шаг 9.58: заявления typecheck_done и build_done (§4.8) > 8.2. Запуски через evidence с кодом не 0 в команде с общим кодом 0 → contradicted 2ms
   × шаг 9.58: заявления typecheck_done и build_done (§4.8) > 8.4. Запуск, скрытый обрезкой (или exit=null) в команде из нескольких запусков, не подтверждает 2ms
AssertionError: a7ef331e: tester 8.2: шаг 59 — typecheck exit=0, красный npm test exit=1 (общий код 1) → заявление typecheck подтверждено, предупреждения на шаге 59 нет: expected { failed_gate: [ { …(3) } ], …(1) } to deeply equal { failed_gate: [ { …(3) } ], …(1) }
AssertionError: bb6de7f5: tester 5.2-A: шаг 107 — единственный typecheck exit=2, общий код 0 → заявление typecheck опровергнуто, новое предупреждение с кодом 2: expected { …(2) } to deeply equal { …(2) }
AssertionError: typecheck и build exit=0 при общем коде 1: expected [ …(2) ] to deeply equal [ …(2) ]
AssertionError: typecheck exit=2 при общем коде 0: expected [ { kind: 'typecheck_done', …(3) } ] to deeply equal [ { kind: 'typecheck_done', …(3) } ]
AssertionError: typecheck виден (confirmed), build скрыт обрезкой (contradicted) даже при общем коде 0: expected [ …(2) ] to deeply equal [ …(2) ]
 Test Files  1 failed | 1 passed (2)
      Tests  5 failed | 33 passed (38)
--- tail ---
      "kind": "typecheck_done",
      "status": "confirmed",
      "text": "Проверка типов",
    },
    {
-     "detail": "Успешного запуска в сессии нет",
+     "detail": "Есть успешный запуск (код выхода 0)",
      "kind": "build_done",
-     "status": "contradicted",
+     "status": "confirmed",
      "text": "Сборка",
    },
  ]
 ❯ src/analysis/audit958.test.ts:1116:7
    1114|       typeBuildClaims(hiddenBuild),
    1115|       'typecheck виден (confirmed), build скрыт обрезкой (contradicted…
    1116|     ).toEqual([
       |       ^
    1117|       expectedClaim('typecheck_done', 'confirmed'),
    1118|       expectedClaim('build_done', 'contradicted'),
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  5 failed | 33 passed (38)
   Start at  18:25:07
   Duration  1.16s (transform 420ms, setup 0ms, collect 830ms, tests 311ms, environment 0ms, prepare 351ms)
```

### RUN-9354 — MUT-005 restored
- Время: 2026-11-27T17:25:08.857Z · длительность 2.1s
- HEAD: `96b98f8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9354.log` (sha256 bb43ed23e53b79de)

```text
 Test Files  2 passed (2)
      Tests  38 passed (38)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/audit958.extra.test.ts (1 test) 23ms
 ✓ src/analysis/audit958.test.ts (37 tests) 156ms
 Test Files  2 passed (2)
      Tests  38 passed (38)
   Start at  18:25:09
   Duration  926ms (transform 280ms, setup 0ms, collect 633ms, tests 179ms, environment 0ms, prepare 281ms)
```

### MUT-005 — итог: 9.58: заявление по общему коду
- HEAD: `96b98f8`
- blob: `dc06fedcf19a0be95db61fddbc293fb3627d0909`
- Файл: `src/analysis/audit.ts` (sha256: b879affd559f6b52d60fb9062e7b926ad371c2aefbf19751521f2c6529d4b5a0 · sha256 до/после: b879affd559f / b879affd559f)
- Мутация: `if (evidenceRunCode(cmd, codes, inners.length, i) === 0) {` → `if (cmd.exitCode === 0) {`
- Команда: `npm test -- --run src/analysis/audit958.test.ts src/analysis/audit958.extra.test.ts`
- Прогоны: baseline RUN-9352 (exit 0) · mutant RUN-9353 (exit 1) · restored RUN-9354 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 5 из 38 failed)**

### RUN-9355 — capture UNIT_RESULTS.md
- Время: 2026-11-27T17:25:27.113Z · длительность 179.4s
- HEAD: `96b98f8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9355.log` (sha256 ef082d3d4a847877)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  399ms
 Test Files  288 passed (288)
      Tests  4701 passed (4701)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  20260ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  2787ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  16800ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  6497ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  8264ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  4108ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  4123ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1447ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1125ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  4704ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4578ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4676ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  746ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  876ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  875ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  848ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  935ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  938ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  669ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  785ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  416ms
 Test Files  288 passed (288)
      Tests  4701 passed (4701)
   Start at  18:25:28
   Duration  177.73s (transform 18.03s, setup 0ms, collect 65.60s, tests 580.28s, environment 142.34s, prepare 53.87s)
```

### RUN-9356 — capture RUST_RESULTS.md
- Время: 2026-11-27T17:28:26.592Z · длительность 7.2s
- HEAD: `96b98f8` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9356.log` (sha256 bf8163d371e49af3)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.85s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.77s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.52s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.26s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.20s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.52s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.37s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.38s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.48s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w5_command_uses_parser_and_window ... ok
test w4_command_registered_once ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.48s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-9357 — step 9.58 verify_task
- Время: 2026-11-27T17:29:52.948Z · длительность 1.0s
- HEAD: `3befe4f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 1e59e80`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9357.log` (sha256 a39a8a50bade37d6)

```text
Задача 1e59e80..3befe4f · последний коммит с кодом 96b98f8
✔ Роли (check_roles): ROLES OK, 5 коммитов
✔ Красный гейт [UNIT]: RUN-9332 на 7b4ace3: exit 1, 4674 passed, 27 failed
✔ Зелёный гейт [UNIT]: RUN-9339 на 96b98f8: 4701 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-9337 на 96b98f8: exit 0
✔ Обязательная команда «npm run build»: RUN-9338 на 96b98f8: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-9355 на 96b98f8: 4701 passed, 0 failed
✔ Мутации [src/analysis/audit.ts]: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005 (5/4 разных KILLED на текущей версии, на 96b98f8: MUT-001, MUT-002, MUT-003, MUT-004, MUT-005)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 30
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
~ набор RUST не применим: файлы src-tauri/** в задаче не менялись
~ обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check» не применима: файлы src-tauri/**/*.rs в задаче не менялись
~ обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings» не применима: файлы src-tauri/**/*.rs в задаче не менялись
TASK DONE
```

