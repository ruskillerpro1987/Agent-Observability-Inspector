# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-12-10T06:09:00.923Z, HEAD `63a5e2b`

### RUN-9847 — PIPE-1 red
- Время: 2026-12-10T06:09:07.429Z · длительность 120.9s
- HEAD: `2fdd20e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9847.log` (sha256 61f2ef20e750ae63)

```text
     ✓ F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  328ms
     × P1: tester может менять vite.config.ts и vite.config.mts 780ms
     × P2: builder не может менять vite.config.ts — запрет, а не «вне разрешённых путей» 758ms
     × P3: .gitignore игнорирует runs/RUN-*.log, но не RUN_LOG.md, *_RESULTS.md и логи фикстур 48ms
     × P4: в индексе нет ни одного файла из runs/, а RUN_LOG.md и *_RESULTS.md остаются 47ms
     × P6: правила не велят добавлять runs/RUN-*.log в коммит; в PROJECT_RULES.md — новое предложение 4ms
     × Q20: artifacts/audit-input, artifacts/canary, архивы RUN_LOG.*.md и сырые логи runs/ игнорируются; журнал — нет 287ms
AssertionError: expected [ Array(1) ] to deeply equal []
AssertionError: expected '74cae37 «chore: vite.config.ts»: роль…' to match /роль builder не может менять vite\.co…/
AssertionError: expected false to be true // Object.is equality
AssertionError: expected 'artifacts/test-evidence/runs/RUN-001.…' to be '' // Object.is equality
AssertionError: expected { …(2) } to deeply equal { …(2) }
AssertionError: expected false to be true // Object.is equality
 Test Files  2 failed | 300 passed (302)
      Tests  6 failed | 5128 passed (5134)
--- tail ---
    106|       const lines = fs.readFileSync(path.join(REPO, rel), 'utf8').spli…
    107|       const bad = lines.filter((l) => /runs\/RUN-/.test(l) && /git add…
    108|       expect({ rel, bad }).toEqual({ rel, bad: [] });
       |                            ^
    109|     }
    110|     // В PROJECT_RULES.md старого требования нет, новое — дословно.
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯
 FAIL  tests/verify_task_rules2.test.ts > .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary, архивы RUN_LOG.*.md и сырые логи runs/ игнорируются; журнал — нет
AssertionError: expected false to be true // Object.is equality
- Expected
+ Received
- true
+ false
 ❯ tests/verify_task_rules2.test.ts:449:66
    447|     expect(ignored('artifacts/test-evidence/RUN_LOG.md')).toBe(false);
    448|     // PIPE-1 (поправка верификатора): сырые логи runs/RUN-*.log не ко…
    449|     expect(ignored('artifacts/test-evidence/runs/RUN-4030.log')).toBe(…
       |                                                                  ^
    450|     expect(ignored('artifacts/test-evidence/UNIT_RESULTS.md')).toBe(fa…
    451|     expect(ignored('tests/fixtures/antigravity/x.db')).toBe(false);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯
 Test Files  2 failed | 300 passed (302)
      Tests  6 failed | 5128 passed (5134)
   Start at  07:09:08
   Duration  120.03s (transform 11.85s, setup 0ms, import 49.68s, tests 398.79s, environment 102.14s)
```

### RUN-9848 — PIPE-1 typecheck
- Время: 2026-12-10T06:12:13.614Z · длительность 7.7s
- HEAD: `39a8b0c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9848.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-9849 — PIPE-1 build
- Время: 2026-12-10T06:12:21.492Z · длительность 10.2s
- HEAD: `39a8b0c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9849.log` (sha256 18a733f7e0f503cd)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.6 building for production...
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
✓ built in 2.10s
```

### RUN-9850 — PIPE-1 green
- Время: 2026-12-10T06:12:37.993Z · длительность 121.6s
- HEAD: `39a8b0c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9850.log` (sha256 27fa87fd565a86ae)

```text
 Test Files  302 passed (302)
      Tests  5134 passed (5134)
--- tail ---
     ✓ Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  11699ms
     ✓ Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1330ms
     ✓ Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  10187ms
     ✓ Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  6103ms
     ✓ Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6101ms
     ✓ Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3325ms
     ✓ Q10: TS-задача без прогона build → не готово, названа именно эта команда  3300ms
     ✓ Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1163ms
     ✓ Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  933ms
     ✓ Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3620ms
     ✓ Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3652ms
     ✓ Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3773ms
     ✓ Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  600ms
     ✓ Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  696ms
     ✓ Q17: builder правит конфиг ролей → нарушение  681ms
     ✓ Q17: builder правит ТЗ → нарушение  718ms
     ✓ Q17: tester правит ТЗ → нарушение  713ms
     ✓ Q17: tester правит продуктовый скрипт → нарушение  696ms
     ✓ Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  544ms
     ✓ Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  612ms
     ✓ Q20: artifacts/audit-input, artifacts/canary, архивы RUN_LOG.*.md и сырые логи runs/ игнорируются; журнал — нет  319ms
 Test Files  302 passed (302)
      Tests  5134 passed (5134)
   Start at  07:12:38
   Duration  120.72s (transform 12.92s, setup 0ms, import 50.83s, tests 397.19s, environment 99.95s)
```

### RUN-9851 — capture UNIT_RESULTS.md
- Время: 2026-12-10T06:14:46.680Z · длительность 124.5s
- HEAD: `39a8b0c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9851.log` (sha256 5c4f21eba7099c45)

```text
 Test Files  302 passed (302)
      Tests  5134 passed (5134)
--- tail ---
     ✓ Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  13022ms
     ✓ Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1586ms
     ✓ Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  12371ms
     ✓ Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  4435ms
     ✓ Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  5916ms
     ✓ Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3311ms
     ✓ Q10: TS-задача без прогона build → не готово, названа именно эта команда  3287ms
     ✓ Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1172ms
     ✓ Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  962ms
     ✓ Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3631ms
     ✓ Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3692ms
     ✓ Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3775ms
     ✓ Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  613ms
     ✓ Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  710ms
     ✓ Q17: builder правит конфиг ролей → нарушение  683ms
     ✓ Q17: builder правит ТЗ → нарушение  707ms
     ✓ Q17: tester правит ТЗ → нарушение  700ms
     ✓ Q17: tester правит продуктовый скрипт → нарушение  683ms
     ✓ Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  559ms
     ✓ Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  599ms
     ✓ Q20: artifacts/audit-input, artifacts/canary, архивы RUN_LOG.*.md и сырые логи runs/ игнорируются; журнал — нет  323ms
 Test Files  302 passed (302)
      Tests  5134 passed (5134)
   Start at  07:14:47
   Duration  123.65s (transform 14.19s, setup 0ms, import 51.81s, tests 403.94s, environment 101.83s)
```

### RUN-9852 — capture RUST_RESULTS.md
- Время: 2026-12-10T06:16:51.254Z · длительность 5.6s
- HEAD: `39a8b0c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9852.log` (sha256 47bcfea4f38a8f83)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.53s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.26s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.28s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c2_unknown_actions_are_errors ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test c5_command_dispatches_window_calls ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-1f6fc9d33007c078.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w4_command_registered_once ... ok
test w5_command_uses_parser_and_window ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-69324b31621acd73.exe)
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

