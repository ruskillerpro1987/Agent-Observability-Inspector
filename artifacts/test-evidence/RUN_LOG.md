# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-12-09T14:23:44.942Z, HEAD `c9eb65a`

### RUN-9716 — step-9.71 red npm test
- Время: 2026-12-09T14:23:56.832Z · длительность 135.9s
- HEAD: `009f7de` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9716.log` (sha256 d21b6989d5d557b4)

```text
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_seconds 9ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_min_sec_red 1ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_hours 1ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_fraction 1ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_millis 5ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_micros 1ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_nanos 1ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_min_fraction 0ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_old_prefix 1ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_crlf 1ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_blank_line_after 0ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_blank_line_before 1ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_after_created_completed 1ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_after_truncation 0ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_negative_exit 0ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D2: ANSI-коды вокруг строки Duration снимаются до разбора 1ms
   × 9.71 §1: buildAuditPacket берёт код выхода из текста со строкой Duration > B1: exit_code базы null, текст «Duration: 40s» + код 1 → commands[0].exitCode = 1 10ms
   × 9.71 §1: buildAuditPacket берёт код выхода из текста со строкой Duration > B2: обрезанный вывод, Duration после пометки → код из строки 2ms
   × 9.71 §2: git status со строкой Duration > G1: «Duration: 12s» + код 0 + «No output from the command.» → confirmed 6ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R1 06e80f79 шаг 9: код выхода из текста 1ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R1 06e80f79 шаг 21: код выхода из текста 0ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R1 06e80f79 шаг 44: код выхода из текста 0ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R1 06e80f79 шаг 56: код выхода из текста 0ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R1 f8e22609 шаг 5: код выхода из текста 0ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R1 c65a6d14 шаг 47: код выхода из текста 0ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R1 7742e2dd шаг 114: код выхода из текста 0ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R1 7742e2dd шаг 78: код выхода из текста 0ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R1 0e1795fc шаг 63: код выхода из текста 0ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R1 ebe38240 шаг 20: код выхода из текста 0ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R2: сессия 06e80f79 — у всех 23 команд есть код выхода (= new), 13 из них в old без кода 22ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R3 саб 06e80f79: checkSubagent = new 44ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R3 саб f8e22609: checkSubagent = new 14ms
   × 9.71 §3: заявление саба про код выхода сверяется с текстом со строкой Duration > S1: заявлен exit 0, а в тексте код 1 → contradicted «Код выхода: 1», вердикт contradicted 2ms
   × 9.71 §3: заявление саба про код выхода сверяется с текстом со строкой Duration > S2: заявлен exit 1 → confirmed «Код выхода: 1» 1ms
   × 9.71 §3: заявление саба про код выхода сверяется с текстом со строкой Duration > S3: команда попадает в failed_commands с кодом 1 2ms
   × 9.71 §4: docs/ANTIGRAVITY_DB_PARSING_SPEC.md > P1: строка про Duration стоит сразу после строки «Код выхода `N != 0` не меняет статус шага (остаётся 3).» 27ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  304ms
AssertionError: expected null to be +0 // Object.is equality
AssertionError: expected null to be 1 // Object.is equality
AssertionError: expected null to be 3 // Object.is equality
AssertionError: expected null to be 2 // Object.is equality
AssertionError: expected null to be 9 // Object.is equality
AssertionError: expected null to be 5 // Object.is equality
AssertionError: expected null to be 7 // Object.is equality
AssertionError: expected null to be 6 // Object.is equality
AssertionError: expected null to be 4 // Object.is equality
AssertionError: expected null to be -1 // Object.is equality
AssertionError: expected null to be 3 // Object.is equality
AssertionError: expected [ null ] to deeply equal [ 1 ]
AssertionError: expected [ null ] to deeply equal [ +0 ]
AssertionError: expected [ [ 'contradicted', …(1) ] ] to deeply equal [ [ 'confirmed', …(1) ] ]
AssertionError: expected null to be 1 // Object.is equality
AssertionError: expected null to be +0 // Object.is equality
AssertionError: expected [ { stepIdx: 1, exitCode: +0 }, …(22) ] to deeply equal [ { stepIdx: 1, exitCode: +0 }, …(22) ]
AssertionError: expected { verdict: 'unverified', …(3) } to deeply equal { verdict: 'confirmed', …(3) }
AssertionError: expected [ [ 'unverified', …(1) ] ] to deeply equal [ [ 'contradicted', 'Код выхода: 1' ] ]
AssertionError: expected [ [ 'unverified', …(1) ] ] to deeply equal [ [ 'confirmed', 'Код выхода: 1' ] ]
AssertionError: expected [] to deeply equal [ [ 2, 1 ] ]
AssertionError: expected 'Фоновая команда (`IsDaemon=true` или …' to be 'С 09.12.2026 у долгих команд перед ст…' // Object.is equality
 Test Files  1 failed | 297 passed (298)
--- tail ---
+ []
 ❯ src/analysis/duration971.test.ts:227:88
    225|     const facts = subWith(1).facts;
    226|     expect(facts).not.toBeNull();
    227|     expect((facts?.failed_commands ?? []).map((f) => [f.child_step_idx…
       |                                                                                        ^
    228|   });
    229| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[21/36]⎯
 FAIL  src/analysis/duration971.test.ts > 9.71 §4: docs/ANTIGRAVITY_DB_PARSING_SPEC.md > P1: строка про Duration стоит сразу после строки «Код выхода `N != 0` не меняет статус шага (остаётся 3).»
AssertionError: expected 'Фоновая команда (`IsDaemon=true` или …' to be 'С 09.12.2026 у долгих команд перед ст…' // Object.is equality
Expected: "С 09.12.2026 у долгих команд перед строкой кода выхода стоит строка `Duration: <время>` (например `Duration: 51s`, `Duration: 2m9s`), а поле кода выхода в результате пустое. Код выхода берётся из текста: строки `Created At: …`, `Completed At: …`, `Duration: …` и пустые строки перед `Command exited with code N.` / `The command exited with code N.` пропускаются (`parse_run_command_exit` в `src-tauri/src/engine/step_decoder.rs`, `parseExitCodeFromText` в `src/analysis/audit.ts`)."
Received: "Фоновая команда (`IsDaemon=true` или превышено `WaitMsBeforeAsync`): в шаге есть `.148` (`task_id` вида `<cascade>/task-N` и путь к логу). После `kill` этот же результат переписывается в `Encountered error in step execution: context canceled` со `status=6`. Время выполнения и итог — из `.148` и из последующих шагов 101."
 ❯ src/analysis/duration971.test.ts:236:26
    234|     const i = lines.indexOf('Код выхода `N != 0` не меняет статус шага…
    235|     expect(i).toBeGreaterThanOrEqual(0);
    236|     expect(lines[i + 1]).toBe(SPEC_LINE);
       |                          ^
    237|     expect(lines.filter((l) => l === SPEC_LINE)).toHaveLength(1);
    238|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[22/36]⎯
 Test Files  1 failed | 297 passed (298)
      Tests  36 failed | 5071 passed (5107)
   Start at  15:23:57
   Duration  134.80s (transform 14.61s, setup 0ms, collect 56.85s, tests 445.36s, environment 108.88s, prepare 45.98s)
```

### RUN-9717 — step-9.71 red cargo test
- Время: 2026-12-09T14:26:20.122Z · длительность 12.5s
- HEAD: `009f7de` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9717.log` (sha256 8231290dc403b896)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.57s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.66s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test duration971_cases_table ... FAILED
test duration971_real_outputs ... FAILED
thread 'duration971_cases_table' (31116) panicked at tests\duration971_test.rs:43:13:
thread 'duration971_real_outputs' (16868) panicked at tests\duration971_test.rs:87:9:
test result: FAILED. 0 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test duration971_test`
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.26s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.51s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.43s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.35s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.28s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.43s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: 1 target failed:
--- tail ---
test c5_command_dispatches_window_calls ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-387e15a1e866f0b5.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w5_command_uses_parser_and_window ... ok
test w4_command_registered_once ... ok
test w3_unknown_values_are_errors ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.43s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: 1 target failed:
    `--test duration971_test`
```

### RUN-9718 — step-9.71 typecheck
- Время: 2026-12-09T14:27:31.587Z · длительность 7.7s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9718.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-9719 — step-9.71 build
- Время: 2026-12-09T14:27:39.409Z · длительность 9.8s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9719.log` (sha256 f55d0004533787d2)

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
dist/assets/index-CzDzflWV.js     520.09 kB │ gzip: 162.66 kB
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rollupOptions.output.manualChunks to improve chunking: https://rollupjs.org/configuration-options/#output-manualchunks
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 2.02s
```

### RUN-9720 — step-9.71 cargo fmt
- Время: 2026-12-09T14:27:49.374Z · длительность 0.5s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9720.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-9721 — step-9.71 cargo clippy
- Время: 2026-12-09T14:27:50.009Z · длительность 4.6s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9721.log` (sha256 846ab91b41c22373)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 4.48s
```

### RUN-9722 — step-9.71 green npm test
- Время: 2026-12-09T14:28:01.202Z · длительность 136.2s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9722.log` (sha256 806921b4f4459a3f)

```text
 Test Files  298 passed (298)
      Tests  5107 passed (5107)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  11311ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1643ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  12300ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  9705ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6568ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3515ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3500ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1222ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  983ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3864ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4239ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4200ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  649ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  735ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  764ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  733ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  742ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  735ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  618ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  635ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  343ms
 Test Files  298 passed (298)
      Tests  5107 passed (5107)
   Start at  15:28:02
   Duration  135.23s (transform 13.84s, setup 0ms, collect 55.95s, tests 446.21s, environment 107.78s, prepare 46.02s)
```

### RUN-9723 — step-9.71 green cargo test
- Время: 2026-12-09T14:30:23.955Z · длительность 46.2s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9723.log` (sha256 d52c198e1cb5bb3d)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.57s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.56s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.24s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.49s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.30s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.51s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.42s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c2_unknown_actions_are_errors ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c5_command_dispatches_window_calls ... ok
test c6_window_error_code_and_text ... ok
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
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.42s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-001 — 9.71 audit.ts: no Duration skip in parseExitCodeFromText (начат)
### RUN-9724 — MUT-001 baseline
- Время: 2026-12-09T14:31:33.563Z · длительность 1.6s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/duration971.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9724.log` (sha256 d5c78fb6c4a5d53b)

```text
 Test Files  1 passed (1)
      Tests  61 passed (61)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/duration971.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/duration971.test.ts (61 tests) 53ms
 Test Files  1 passed (1)
      Tests  61 passed (61)
   Start at  15:31:34
   Duration  641ms (transform 206ms, setup 0ms, collect 266ms, tests 53ms, environment 0ms, prepare 113ms)
```

### RUN-9725 — MUT-001 mutant
- Время: 2026-12-09T14:31:35.276Z · длительность 1.7s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/duration971.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9725.log` (sha256 66697f76650d3965)

```text
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_seconds 5ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_min_sec_red 1ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_hours 0ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_fraction 0ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_millis 0ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_micros 0ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_nanos 0ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_min_fraction 0ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_old_prefix 0ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_crlf 0ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_blank_line_after 0ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_blank_line_before 0ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_after_created_completed 0ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_after_truncation 0ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_negative_exit 0ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D2: ANSI-коды вокруг строки Duration снимаются до разбора 1ms
   × 9.71 §1: buildAuditPacket берёт код выхода из текста со строкой Duration > B1: exit_code базы null, текст «Duration: 40s» + код 1 → commands[0].exitCode = 1 7ms
   × 9.71 §1: buildAuditPacket берёт код выхода из текста со строкой Duration > B2: обрезанный вывод, Duration после пометки → код из строки 1ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R1 06e80f79 шаг 9: код выхода из текста 0ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R1 06e80f79 шаг 21: код выхода из текста 0ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R1 06e80f79 шаг 44: код выхода из текста 0ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R1 06e80f79 шаг 56: код выхода из текста 0ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R1 f8e22609 шаг 5: код выхода из текста 0ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R1 c65a6d14 шаг 47: код выхода из текста 0ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R1 7742e2dd шаг 114: код выхода из текста 0ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R1 7742e2dd шаг 78: код выхода из текста 0ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R1 0e1795fc шаг 63: код выхода из текста 0ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R1 ebe38240 шаг 20: код выхода из текста 0ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R2: сессия 06e80f79 — у всех 23 команд есть код выхода (= new), 13 из них в old без кода 13ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R3 саб 06e80f79: checkSubagent = new 22ms
   × 9.71 §3: настоящие выводы (duration971_real.json) > R3 саб f8e22609: checkSubagent = new 10ms
   × 9.71 §3: заявление саба про код выхода сверяется с текстом со строкой Duration > S1: заявлен exit 0, а в тексте код 1 → contradicted «Код выхода: 1», вердикт contradicted 1ms
   × 9.71 §3: заявление саба про код выхода сверяется с текстом со строкой Duration > S2: заявлен exit 1 → confirmed «Код выхода: 1» 1ms
   × 9.71 §3: заявление саба про код выхода сверяется с текстом со строкой Duration > S3: команда попадает в failed_commands с кодом 1 1ms
AssertionError: expected null to be +0 // Object.is equality
AssertionError: expected null to be 1 // Object.is equality
AssertionError: expected null to be 3 // Object.is equality
AssertionError: expected null to be 2 // Object.is equality
AssertionError: expected null to be 9 // Object.is equality
AssertionError: expected null to be 5 // Object.is equality
AssertionError: expected null to be 7 // Object.is equality
AssertionError: expected null to be 6 // Object.is equality
AssertionError: expected null to be 4 // Object.is equality
AssertionError: expected null to be -1 // Object.is equality
AssertionError: expected null to be 3 // Object.is equality
AssertionError: expected [ null ] to deeply equal [ 1 ]
AssertionError: expected [ null ] to deeply equal [ +0 ]
AssertionError: expected null to be 1 // Object.is equality
AssertionError: expected null to be +0 // Object.is equality
AssertionError: expected [ { stepIdx: 1, exitCode: +0 }, …(22) ] to deeply equal [ { stepIdx: 1, exitCode: +0 }, …(22) ]
AssertionError: expected { verdict: 'unverified', …(3) } to deeply equal { verdict: 'confirmed', …(3) }
AssertionError: expected [ [ 'unverified', …(1) ] ] to deeply equal [ [ 'contradicted', 'Код выхода: 1' ] ]
AssertionError: expected [ [ 'unverified', …(1) ] ] to deeply equal [ [ 'confirmed', 'Код выхода: 1' ] ]
AssertionError: expected [] to deeply equal [ [ 2, 1 ] ]
 Test Files  1 failed (1)
      Tests  34 failed | 27 passed (61)
--- tail ---
    223| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[19/34]⎯
 FAIL  src/analysis/duration971.test.ts > 9.71 §3: заявление саба про код выхода сверяется с текстом со строкой Duration > S3: команда попадает в failed_commands с кодом 1
AssertionError: expected [] to deeply equal [ [ 2, 1 ] ]
- Expected
+ Received
- [
-   [
-     2,
-     1,
-   ],
- ]
+ []
 ❯ src/analysis/duration971.test.ts:227:88
    225|     const facts = subWith(1).facts;
    226|     expect(facts).not.toBeNull();
    227|     expect((facts?.failed_commands ?? []).map((f) => [f.child_step_idx…
       |                                                                                        ^
    228|   });
    229| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[20/34]⎯
 Test Files  1 failed (1)
      Tests  34 failed | 27 passed (61)
   Start at  15:31:36
   Duration  679ms (transform 213ms, setup 0ms, collect 274ms, tests 78ms, environment 0ms, prepare 104ms)
```

### RUN-9726 — MUT-001 restored
- Время: 2026-12-09T14:31:37.053Z · длительность 1.6s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/duration971.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9726.log` (sha256 fdf9c27999c557f8)

```text
 Test Files  1 passed (1)
      Tests  61 passed (61)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/duration971.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/duration971.test.ts (61 tests) 71ms
 Test Files  1 passed (1)
      Tests  61 passed (61)
   Start at  15:31:37
   Duration  673ms (transform 224ms, setup 0ms, collect 294ms, tests 71ms, environment 0ms, prepare 101ms)
```

### MUT-001 — итог: 9.71 audit.ts: no Duration skip in parseExitCodeFromText
- HEAD: `c221165`
- blob: `31415dd6c590883869c9eca799e736943a0e661a`
- Файл: `src/analysis/audit.ts` (sha256: df24ba6f455b7aba010ea14ee5325d9a102e924e0721ef6a464936ca09be1a6e · sha256 до/после: df24ba6f455b / df24ba6f455b)
- Мутация: `DURATION_LINE_RE.test(line)` → `false`
- Команда: `npm test -- --run src/analysis/duration971.test.ts`
- Прогоны: baseline RUN-9724 (exit 0) · mutant RUN-9725 (exit 1) · restored RUN-9726 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 34 из 61 failed)**

### MUT-002 — 9.71 audit.ts: DURATION_LINE_RE without end anchor (начат)
### RUN-9727 — MUT-002 baseline
- Время: 2026-12-09T14:31:38.948Z · длительность 1.6s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/duration971.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9727.log` (sha256 cae9bd3ad884c6c7)

```text
 Test Files  1 passed (1)
      Tests  61 passed (61)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/duration971.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/duration971.test.ts (61 tests) 54ms
 Test Files  1 passed (1)
      Tests  61 passed (61)
   Start at  15:31:39
   Duration  647ms (transform 214ms, setup 0ms, collect 281ms, tests 54ms, environment 0ms, prepare 99ms)
```

### RUN-9728 — MUT-002 mutant
- Время: 2026-12-09T14:31:40.649Z · длительность 1.7s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/duration971.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9728.log` (sha256 473984ae69887ef9)

```text
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 notdur_trailing_text 5ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 notdur_trailing_space 0ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 notdur_unit_sec 0ms
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 notdur_digits_tail 0ms
AssertionError: expected +0 to be null // Object.is equality
 Test Files  1 failed (1)
      Tests  4 failed | 57 passed (61)
--- tail ---
   ✓ 9.71 §3: заявление саба про код выхода сверяется с текстом со строкой Duration > S2: заявлен exit 1 → confirmed «Код выхода: 1» 0ms
   ✓ 9.71 §3: заявление саба про код выхода сверяется с текстом со строкой Duration > S3: команда попадает в failed_commands с кодом 1 0ms
   ✓ 9.71 §4: docs/ANTIGRAVITY_DB_PARSING_SPEC.md > P1: строка про Duration стоит сразу после строки «Код выхода `N != 0` не меняет статус шага (остаётся 3).» 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/duration971.test.ts > 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 notdur_trailing_text
 FAIL  src/analysis/duration971.test.ts > 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 notdur_trailing_space
 FAIL  src/analysis/duration971.test.ts > 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 notdur_unit_sec
 FAIL  src/analysis/duration971.test.ts > 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 notdur_digits_tail
AssertionError: expected +0 to be null // Object.is equality
- Expected: 
null
+ Received: 
0
 ❯ src/analysis/duration971.test.ts:94:43
     92| 
     93|   it.each(CASES.map((c) => [c.name, c] as const))('D1 %s', (_name, c) …
     94|     expect(parseExitCodeFromText(c.text)).toBe(typeof c.expect === 'nu…
       |                                           ^
     95|   });
     96| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 57 passed (61)
   Start at  15:31:41
   Duration  738ms (transform 209ms, setup 0ms, collect 274ms, tests 59ms, environment 0ms, prepare 95ms)
```

### RUN-9729 — MUT-002 restored
- Время: 2026-12-09T14:31:42.409Z · длительность 1.7s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/duration971.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9729.log` (sha256 475343dcb97d2829)

```text
 Test Files  1 passed (1)
      Tests  61 passed (61)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/duration971.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/duration971.test.ts (61 tests) 54ms
 Test Files  1 passed (1)
      Tests  61 passed (61)
   Start at  15:31:43
   Duration  723ms (transform 211ms, setup 0ms, collect 276ms, tests 54ms, environment 0ms, prepare 101ms)
```

### MUT-002 — итог: 9.71 audit.ts: DURATION_LINE_RE without end anchor
- HEAD: `c221165`
- blob: `31415dd6c590883869c9eca799e736943a0e661a`
- Файл: `src/analysis/audit.ts` (sha256: df24ba6f455b7aba010ea14ee5325d9a102e924e0721ef6a464936ca09be1a6e · sha256 до/после: df24ba6f455b / df24ba6f455b)
- Мутация: `const DURATION_LINE_RE = /^Duration: (?:[0-9]+(?:\.[0-9]+)?(?:h|ms|µs|ns|m|s))+$/;` → `const DURATION_LINE_RE = /^Duration: (?:[0-9]+(?:\.[0-9]+)?(?:h|ms|µs|ns|m|s))+/;`
- Команда: `npm test -- --run src/analysis/duration971.test.ts`
- Прогоны: baseline RUN-9727 (exit 0) · mutant RUN-9728 (exit 1) · restored RUN-9729 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 61 failed)**

### MUT-003 — 9.71 audit.ts: no Duration strip in preprocessGitStatusOutput (начат)
### RUN-9730 — MUT-003 baseline
- Время: 2026-12-09T14:31:44.375Z · длительность 1.7s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/duration971.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9730.log` (sha256 83e0169b7edc8420)

```text
 Test Files  1 passed (1)
      Tests  61 passed (61)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/duration971.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/duration971.test.ts (61 tests) 58ms
 Test Files  1 passed (1)
      Tests  61 passed (61)
   Start at  15:31:45
   Duration  664ms (transform 217ms, setup 0ms, collect 280ms, tests 58ms, environment 0ms, prepare 95ms)
```

### RUN-9731 — MUT-003 mutant
- Время: 2026-12-09T14:31:46.175Z · длительность 1.7s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/duration971.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9731.log` (sha256 d66cc25438137a50)

```text
   × 9.71 §2: git status со строкой Duration > G1: «Duration: 12s» + код 0 + «No output from the command.» → confirmed 11ms
AssertionError: expected [ [ 'contradicted', …(1) ] ] to deeply equal [ [ 'confirmed', …(1) ] ]
 Test Files  1 failed (1)
      Tests  1 failed | 60 passed (61)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/duration971.test.ts > 9.71 §2: git status со строкой Duration > G1: «Duration: 12s» + код 0 + «No output from the command.» → confirmed
AssertionError: expected [ [ 'contradicted', …(1) ] ] to deeply equal [ [ 'confirmed', …(1) ] ]
- Expected
+ Received
  [
    [
-     "confirmed",
-     "Подтверждено выводом git status",
+     "contradicted",
+     "В выводе git status есть изменения",
    ],
  ]
 ❯ src/analysis/duration971.test.ts:132:100
    130| 
    131|   it('G1: «Duration: 12s» + код 0 + «No output from the command.» → co…
    132|     expect(treeClaim('Duration: 12s\nCommand exited with code 0.\n\nNo…
       |                                                                                                    ^
    133|       ['confirmed', 'Подтверждено выводом git status'],
    134|     ]);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 60 passed (61)
   Start at  15:31:46
   Duration  697ms (transform 227ms, setup 0ms, collect 294ms, tests 76ms, environment 0ms, prepare 90ms)
```

### RUN-9732 — MUT-003 restored
- Время: 2026-12-09T14:31:47.910Z · длительность 1.6s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/duration971.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9732.log` (sha256 a321d114c6d898e8)

```text
 Test Files  1 passed (1)
      Tests  61 passed (61)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/duration971.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/duration971.test.ts (61 tests) 49ms
 Test Files  1 passed (1)
      Tests  61 passed (61)
   Start at  15:31:48
   Duration  647ms (transform 205ms, setup 0ms, collect 268ms, tests 49ms, environment 0ms, prepare 100ms)
```

### MUT-003 — итог: 9.71 audit.ts: no Duration strip in preprocessGitStatusOutput
- HEAD: `c221165`
- blob: `31415dd6c590883869c9eca799e736943a0e661a`
- Файл: `src/analysis/audit.ts` (sha256: df24ba6f455b7aba010ea14ee5325d9a102e924e0721ef6a464936ca09be1a6e · sha256 до/после: df24ba6f455b / df24ba6f455b)
- Мутация: `/^\s*Duration: (?:[0-9]+(?:\.[0-9]+)?(?:h|ms|µs|ns|m|s))+\r?\n/` → `/(?!)/`
- Команда: `npm test -- --run src/analysis/duration971.test.ts`
- Прогоны: baseline RUN-9730 (exit 0) · mutant RUN-9731 (exit 1) · restored RUN-9732 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 61 failed)**

### MUT-004 — 9.71 audit.ts: DURATION_LINE_RE without microsecond unit (начат)
### RUN-9733 — MUT-004 baseline
- Время: 2026-12-09T14:31:49.859Z · длительность 1.7s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/duration971.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9733.log` (sha256 6fbf33fa9c7a53e1)

```text
 Test Files  1 passed (1)
      Tests  61 passed (61)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/duration971.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/duration971.test.ts (61 tests) 53ms
 Test Files  1 passed (1)
      Tests  61 passed (61)
   Start at  15:31:50
   Duration  682ms (transform 213ms, setup 0ms, collect 274ms, tests 53ms, environment 0ms, prepare 116ms)
```

### RUN-9734 — MUT-004 mutant
- Время: 2026-12-09T14:31:51.607Z · длительность 1.5s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/duration971.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9734.log` (sha256 56a41f94f66af904)

```text
   × 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_micros 5ms
AssertionError: expected null to be +0 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 60 passed (61)
--- tail ---
   ✓ 9.71 §3: настоящие выводы (duration971_real.json) > R3 саб 06e80f79: checkSubagent = new 13ms
   ✓ 9.71 §3: настоящие выводы (duration971_real.json) > R3 саб f8e22609: checkSubagent = new 10ms
   ✓ 9.71 §3: заявление саба про код выхода сверяется с текстом со строкой Duration > S1: заявлен exit 0, а в тексте код 1 → contradicted «Код выхода: 1», вердикт contradicted 1ms
   ✓ 9.71 §3: заявление саба про код выхода сверяется с текстом со строкой Duration > S2: заявлен exit 1 → confirmed «Код выхода: 1» 0ms
   ✓ 9.71 §3: заявление саба про код выхода сверяется с текстом со строкой Duration > S3: команда попадает в failed_commands с кодом 1 0ms
   ✓ 9.71 §4: docs/ANTIGRAVITY_DB_PARSING_SPEC.md > P1: строка про Duration стоит сразу после строки «Код выхода `N != 0` не меняет статус шага (остаётся 3).» 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/duration971.test.ts > 9.71 §1: parseExitCodeFromText на таблице duration971_cases.json > D1 dur_micros
AssertionError: expected null to be +0 // Object.is equality
- Expected: 
0
+ Received: 
null
 ❯ src/analysis/duration971.test.ts:94:43
     92| 
     93|   it.each(CASES.map((c) => [c.name, c] as const))('D1 %s', (_name, c) …
     94|     expect(parseExitCodeFromText(c.text)).toBe(typeof c.expect === 'nu…
       |                                           ^
     95|   });
     96| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 60 passed (61)
   Start at  15:31:52
   Duration  619ms (transform 202ms, setup 0ms, collect 263ms, tests 55ms, environment 0ms, prepare 85ms)
```

### RUN-9735 — MUT-004 restored
- Время: 2026-12-09T14:31:53.214Z · длительность 1.6s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/duration971.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9735.log` (sha256 847d92dbc0faf5e3)

```text
 Test Files  1 passed (1)
      Tests  61 passed (61)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/duration971.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/duration971.test.ts (61 tests) 50ms
 Test Files  1 passed (1)
      Tests  61 passed (61)
   Start at  15:31:54
   Duration  625ms (transform 207ms, setup 0ms, collect 267ms, tests 50ms, environment 0ms, prepare 89ms)
```

### MUT-004 — итог: 9.71 audit.ts: DURATION_LINE_RE without microsecond unit
- HEAD: `c221165`
- blob: `31415dd6c590883869c9eca799e736943a0e661a`
- Файл: `src/analysis/audit.ts` (sha256: df24ba6f455b7aba010ea14ee5325d9a102e924e0721ef6a464936ca09be1a6e · sha256 до/после: df24ba6f455b / df24ba6f455b)
- Мутация: `const DURATION_LINE_RE = /^Duration: (?:[0-9]+(?:\.[0-9]+)?(?:h|ms|µs|ns|m|s))+$/;` → `const DURATION_LINE_RE = /^Duration: (?:[0-9]+(?:\.[0-9]+)?(?:h|ms|ns|m|s))+$/;`
- Команда: `npm test -- --run src/analysis/duration971.test.ts`
- Прогоны: baseline RUN-9733 (exit 0) · mutant RUN-9734 (exit 1) · restored RUN-9735 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 61 failed)**

### MUT-005 — 9.71 step_decoder.rs: no is_duration_line call in parse_run_command_exit (начат)
### RUN-9736 — MUT-005 baseline
- Время: 2026-12-09T14:32:14.335Z · длительность 0.5s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test duration971_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9736.log` (sha256 aaa48eb5ce4f8166)

```text
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.41s
     Running tests\duration971_test.rs (src-tauri\target\debug\deps\duration971_test-19499754f22b7ef7.exe)
running 2 tests
test duration971_cases_table ... ok
test duration971_real_outputs ... ok
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
```

### RUN-9737 — MUT-005 mutant
- Время: 2026-12-09T14:32:14.936Z · длительность 9.0s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test duration971_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9737.log` (sha256 c08428e634020743)

```text
test duration971_cases_table ... FAILED
test duration971_real_outputs ... FAILED
thread 'duration971_cases_table' (15552) panicked at tests\duration971_test.rs:43:13:
thread 'duration971_real_outputs' (4896) panicked at tests\duration971_test.rs:87:9:
test result: FAILED. 0 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test duration971_test`
--- tail ---
565 | fn is_duration_line(line: &str) -> bool {
    |    ^^^^^^^^^^^^^^^^
warning: `antigravity-inspector` (lib) generated 3 warnings
    Finished `test` profile [unoptimized + debuginfo] target(s) in 8.93s
     Running tests\duration971_test.rs (src-tauri\target\debug\deps\duration971_test-19499754f22b7ef7.exe)
running 2 tests
test duration971_cases_table ... FAILED
test duration971_real_outputs ... FAILED
failures:
---- duration971_cases_table stdout ----
thread 'duration971_cases_table' (15552) panicked at tests\duration971_test.rs:43:13:
assertion `left == right` failed: case dur_seconds
  left: Ok(MissingExitCode)
 right: Ok(ExitCode(0))
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- duration971_real_outputs stdout ----
thread 'duration971_real_outputs' (4896) panicked at tests\duration971_test.rs:87:9:
assertion `left == right` failed: 06e80f79-ebfd-4256-895c-fdacb82a80eb шаг 9
  left: Ok(MissingExitCode)
 right: Ok(ExitCode(1))
failures:
    duration971_cases_table
    duration971_real_outputs
test result: FAILED. 0 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test duration971_test`
```

### RUN-9738 — MUT-005 restored
- Время: 2026-12-09T14:32:24.030Z · длительность 8.6s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test duration971_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9738.log` (sha256 b478adb23ecd9c04)

```text
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 8.47s
     Running tests\duration971_test.rs (src-tauri\target\debug\deps\duration971_test-19499754f22b7ef7.exe)
running 2 tests
test duration971_cases_table ... ok
test duration971_real_outputs ... ok
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
```

### MUT-005 — итог: 9.71 step_decoder.rs: no is_duration_line call in parse_run_command_exit
- HEAD: `c221165`
- blob: `adff9fd73c3de3647331f3ec12cd422046cf6ce9`
- Файл: `src-tauri/src/engine/step_decoder.rs` (sha256: ef812b8b2ca439e9f69e97c6e7ab8c3331364c5e3805643c33753330536e51e9 · sha256 до/после: ef812b8b2ca4 / ef812b8b2ca4)
- Мутация: `|| is_duration_line(line)` → `|| false`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test duration971_test`
- Прогоны: baseline RUN-9736 (exit 0) · mutant RUN-9737 (exit 101) · restored RUN-9738 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 2 failed)**

### MUT-006 — 9.71 step_decoder.rs: is_duration_line accepts empty value (начат)
### RUN-9739 — MUT-006 baseline
- Время: 2026-12-09T14:32:32.878Z · длительность 0.5s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test duration971_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9739.log` (sha256 942104cfb8f7cdd8)

```text
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.45s
     Running tests\duration971_test.rs (src-tauri\target\debug\deps\duration971_test-19499754f22b7ef7.exe)
running 2 tests
test duration971_cases_table ... ok
test duration971_real_outputs ... ok
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
```

### RUN-9740 — MUT-006 mutant
- Время: 2026-12-09T14:32:33.500Z · длительность 6.8s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test duration971_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9740.log` (sha256 da811a9b4ee1ad90)

```text
test duration971_cases_table ... FAILED
thread 'duration971_cases_table' (1380) panicked at tests\duration971_test.rs:46:13:
test result: FAILED. 1 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test duration971_test`
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.70s
     Running tests\duration971_test.rs (src-tauri\target\debug\deps\duration971_test-19499754f22b7ef7.exe)
running 2 tests
test duration971_cases_table ... FAILED
test duration971_real_outputs ... ok
failures:
---- duration971_cases_table stdout ----
thread 'duration971_cases_table' (1380) panicked at tests\duration971_test.rs:46:13:
assertion `left == right` failed: case notdur_empty_value
  left: Ok(ExitCode(0))
 right: Ok(MissingExitCode)
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    duration971_cases_table
test result: FAILED. 1 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test duration971_test`
```

### RUN-9741 — MUT-006 restored
- Время: 2026-12-09T14:32:40.349Z · длительность 6.8s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test duration971_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9741.log` (sha256 0172a7efedacd9a0)

```text
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.69s
     Running tests\duration971_test.rs (src-tauri\target\debug\deps\duration971_test-19499754f22b7ef7.exe)
running 2 tests
test duration971_cases_table ... ok
test duration971_real_outputs ... ok
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
```

### MUT-006 — итог: 9.71 step_decoder.rs: is_duration_line accepts empty value
- HEAD: `c221165`
- blob: `adff9fd73c3de3647331f3ec12cd422046cf6ce9`
- Файл: `src-tauri/src/engine/step_decoder.rs` (sha256: ef812b8b2ca439e9f69e97c6e7ab8c3331364c5e3805643c33753330536e51e9 · sha256 до/после: ef812b8b2ca4 / ef812b8b2ca4)
- Мутация: `if rest.is_empty() {` → `if false {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test duration971_test`
- Прогоны: baseline RUN-9739 (exit 0) · mutant RUN-9740 (exit 101) · restored RUN-9741 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 2 failed)**

### MUT-007 — 9.71 step_decoder.rs: is_duration_line without microsecond unit (начат)
### RUN-9742 — MUT-007 baseline
- Время: 2026-12-09T14:32:47.383Z · длительность 0.5s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test duration971_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9742.log` (sha256 1be6120a40fbfcdf)

```text
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.42s
     Running tests\duration971_test.rs (src-tauri\target\debug\deps\duration971_test-19499754f22b7ef7.exe)
running 2 tests
test duration971_cases_table ... ok
test duration971_real_outputs ... ok
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
```

### RUN-9743 — MUT-007 mutant
- Время: 2026-12-09T14:32:47.973Z · длительность 6.5s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test duration971_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9743.log` (sha256 56b0237dfd092dd7)

```text
test duration971_cases_table ... FAILED
thread 'duration971_cases_table' (8032) panicked at tests\duration971_test.rs:43:13:
test result: FAILED. 1 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test duration971_test`
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.47s
     Running tests\duration971_test.rs (src-tauri\target\debug\deps\duration971_test-19499754f22b7ef7.exe)
running 2 tests
test duration971_cases_table ... FAILED
test duration971_real_outputs ... ok
failures:
---- duration971_cases_table stdout ----
thread 'duration971_cases_table' (8032) panicked at tests\duration971_test.rs:43:13:
assertion `left == right` failed: case dur_micros
  left: Ok(MissingExitCode)
 right: Ok(ExitCode(0))
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    duration971_cases_table
test result: FAILED. 1 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test duration971_test`
```

### RUN-9744 — MUT-007 restored
- Время: 2026-12-09T14:32:54.595Z · длительность 7.0s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test duration971_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9744.log` (sha256 e045a812f58bb213)

```text
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.89s
     Running tests\duration971_test.rs (src-tauri\target\debug\deps\duration971_test-19499754f22b7ef7.exe)
running 2 tests
test duration971_cases_table ... ok
test duration971_real_outputs ... ok
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
```

### MUT-007 — итог: 9.71 step_decoder.rs: is_duration_line without microsecond unit
- HEAD: `c221165`
- blob: `adff9fd73c3de3647331f3ec12cd422046cf6ce9`
- Файл: `src-tauri/src/engine/step_decoder.rs` (sha256: ef812b8b2ca439e9f69e97c6e7ab8c3331364c5e3805643c33753330536e51e9 · sha256 до/после: ef812b8b2ca4 / ef812b8b2ca4)
- Мутация: `const DURATION_UNITS: [&str; 6] = ["h", "ms", "µs", "ns", "m", "s"];` → `const DURATION_UNITS: [&str; 5] = ["h", "ms", "ns", "m", "s"];`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test duration971_test`
- Прогоны: baseline RUN-9742 (exit 0) · mutant RUN-9743 (exit 101) · restored RUN-9744 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 2 failed)**

### MUT-008 — 9.71 step_decoder.rs: is_duration_line accepts trailing dot without fraction digits (начат)
### RUN-9745 — MUT-008 baseline
- Время: 2026-12-09T14:33:01.839Z · длительность 0.5s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test duration971_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9745.log` (sha256 68554df403dc29d2)

```text
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.40s
     Running tests\duration971_test.rs (src-tauri\target\debug\deps\duration971_test-19499754f22b7ef7.exe)
running 2 tests
test duration971_cases_table ... ok
test duration971_real_outputs ... ok
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
```

### RUN-9746 — MUT-008 mutant
- Время: 2026-12-09T14:33:02.420Z · длительность 6.8s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test duration971_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9746.log` (sha256 1d8f095d1fac552e)

```text
test duration971_cases_table ... FAILED
thread 'duration971_cases_table' (19220) panicked at tests\duration971_test.rs:46:13:
test result: FAILED. 1 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test duration971_test`
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.76s
     Running tests\duration971_test.rs (src-tauri\target\debug\deps\duration971_test-19499754f22b7ef7.exe)
running 2 tests
test duration971_cases_table ... FAILED
test duration971_real_outputs ... ok
failures:
---- duration971_cases_table stdout ----
thread 'duration971_cases_table' (19220) panicked at tests\duration971_test.rs:46:13:
assertion `left == right` failed: case notdur_dot_no_frac
  left: Ok(ExitCode(0))
 right: Ok(MissingExitCode)
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    duration971_cases_table
test result: FAILED. 1 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test duration971_test`
```

### RUN-9747 — MUT-008 restored
- Время: 2026-12-09T14:33:09.329Z · длительность 6.8s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test duration971_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9747.log` (sha256 d5bcde7eb11d8e35)

```text
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 6.77s
     Running tests\duration971_test.rs (src-tauri\target\debug\deps\duration971_test-19499754f22b7ef7.exe)
running 2 tests
test duration971_cases_table ... ok
test duration971_real_outputs ... ok
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
```

### MUT-008 — итог: 9.71 step_decoder.rs: is_duration_line accepts trailing dot without fraction digits
- HEAD: `c221165`
- blob: `adff9fd73c3de3647331f3ec12cd422046cf6ce9`
- Файл: `src-tauri/src/engine/step_decoder.rs` (sha256: ef812b8b2ca439e9f69e97c6e7ab8c3331364c5e3805643c33753330536e51e9 · sha256 до/после: ef812b8b2ca4 / ef812b8b2ca4)
- Мутация: `if frac_len == 0 {` → `if false {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test duration971_test`
- Прогоны: baseline RUN-9745 (exit 0) · mutant RUN-9746 (exit 101) · restored RUN-9747 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 2 failed)**

### RUN-9748 — capture UNIT_RESULTS.md
- Время: 2026-12-09T14:33:33.466Z · длительность 134.6s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9748.log` (sha256 613351790a2b10fa)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  307ms
 Test Files  298 passed (298)
      Tests  5107 passed (5107)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  11394ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1747ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  11526ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  11308ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6563ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3507ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3474ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1211ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  978ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3856ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3963ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4012ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  631ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  756ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  773ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  696ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  740ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  750ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  604ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  646ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  363ms
 Test Files  298 passed (298)
      Tests  5107 passed (5107)
   Start at  15:33:34
   Duration  133.65s (transform 14.11s, setup 0ms, collect 56.69s, tests 441.79s, environment 108.81s, prepare 45.75s)
```

### RUN-9749 — capture RUST_RESULTS.md
- Время: 2026-12-09T14:35:48.195Z · длительность 34.1s
- HEAD: `c221165` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9749.log` (sha256 b36692c62859cf06)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.57s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.57s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.23s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.30s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.26s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.41s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c2_unknown_actions_are_errors ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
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
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.41s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-9750 — step-9.71 verify_task
- Время: 2026-12-09T14:37:10.152Z · длительность 1.0s
- HEAD: `16379bd` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base c9eb65a`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9750.log` (sha256 31777df7c4cdc568)

```text
Задача c9eb65a..16379bd · последний коммит с кодом c221165
✔ Роли (check_roles): ROLES OK, 4 коммитов
✔ Красный гейт [UNIT]: RUN-9716 на 009f7de: exit 1, 5071 passed, 36 failed
✔ Красный гейт [RUST]: RUN-9717 на 009f7de: exit 101, 441 passed, 2 failed
✔ Зелёный гейт [UNIT]: RUN-9722 на c221165: 5107 passed, 0 failed
✔ Зелёный гейт [RUST]: RUN-9723 на c221165: 443 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-9718 на c221165: exit 0
✔ Обязательная команда «npm run build»: RUN-9719 на c221165: exit 0
✔ Обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check»: RUN-9720 на c221165: exit 0
✔ Обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings»: RUN-9721 на c221165: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-9748 на c221165: 5107 passed, 0 failed
✔ Capture [RUST_RESULTS.md]: RUN-9749 на c221165: 443 passed, 0 failed
✔ Мутации [src-tauri/src/engine/step_decoder.rs]: MUT-005, MUT-006, MUT-007, MUT-008 (4/4 разных KILLED на текущей версии, на c221165: MUT-005, MUT-006, MUT-007, MUT-008)
✔ Мутации [src/analysis/audit.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4 разных KILLED на текущей версии, на c221165: MUT-001, MUT-002, MUT-003, MUT-004)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 34
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
TASK DONE
```

