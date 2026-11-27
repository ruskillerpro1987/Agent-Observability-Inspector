# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-11-27T04:33:36.972Z, HEAD `27d6fef`

### RUN-9161 — step 9.56 baseline npm test
- Время: 2026-11-27T04:34:17.337Z · длительность 142.5s
- HEAD: `6101b96` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 1
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9161.log` (sha256 07576fb871955432)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  340ms
 Test Files  282 passed (282)
      Tests  4609 passed (4609)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  14174ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  2123ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  14152ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  5061ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6452ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3458ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3489ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1204ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  984ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3810ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3800ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4031ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  646ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  687ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  753ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  747ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  799ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  721ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  560ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  643ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  355ms
 Test Files  282 passed (282)
      Tests  4609 passed (4609)
   Start at  05:34:18
   Duration  141.33s (transform 15.77s, setup 0ms, collect 56.08s, tests 457.96s, environment 118.11s, prepare 45.08s)
```

### RUN-9162 — step 9.56 baseline cargo test
- Время: 2026-11-27T04:36:40.038Z · длительность 47.0s
- HEAD: `6101b96` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 1
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9162.log` (sha256 a8232bddaafb0019)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.60s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.46s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.53s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test c3_command_registered_once_after_set_window_theme ... FAILED
thread 'c3_command_registered_once_after_set_window_theme' (37752) panicked at tests\window_control89_test.rs:85:5:
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
test w4_command_registered_once ... FAILED
thread 'w4_command_registered_once' (26376) panicked at tests\window_theme88_test.rs:64:5:
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_theme88_test`
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.42s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: 2 targets failed:
--- tail ---
failures:
---- w4_command_registered_once stdout ----
thread 'w4_command_registered_once' (26376) panicked at tests\window_theme88_test.rs:64:5:
assertion `left == right` failed: в списке команд 10 команд (с шага 8.9 — и window_control, с 8.12 — read_project_rules, с 9.56 — read_commit_files): ["interfaces::ipc_commands::get_system_status", "interfaces::ipc_commands::set_window_theme", "interfaces::ipc_commands::window_control", "interfaces::session_ipc::list_antigravity_sessions", "interfaces::session_ipc::load_session_details", "interfaces::session_ipc::open_session_db", "interfaces::session_ipc::load_subagent_sessions", "interfaces::ipc_commands::read_project_rules", "interfaces::timetravel_ipc::get_timetravel_snapshot"]
  left: 9
 right: 10
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    w4_command_registered_once
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_theme88_test`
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
error: 2 targets failed:
    `--test window_control89_test`
    `--test window_theme88_test`
```

### RUN-9163 — step 9.56 tester typecheck
- Время: 2026-11-27T04:43:40.886Z · длительность 7.4s
- HEAD: `6101b96` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 4
- Команда: `npm run typecheck`
- Код выхода: **2**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9163.log` (sha256 143645a49cc97f97)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
src/analysis/commits956.test.ts(955,18): error TS2722: Cannot invoke an object which is possibly 'undefined'.
src/analysis/commits956.test.ts(955,18): error TS18048: 'reader.commitFiles' is possibly 'undefined'.
src/analysis/commits956.test.ts(961,12): error TS2722: Cannot invoke an object which is possibly 'undefined'.
src/analysis/commits956.test.ts(966,12): error TS2722: Cannot invoke an object which is possibly 'undefined'.
src/analysis/commits956.test.ts(967,12): error TS2722: Cannot invoke an object which is possibly 'undefined'.
src/analysis/commits956.test.ts(971,12): error TS2722: Cannot invoke an object which is possibly 'undefined'.
```

### RUN-9164 — step 9.56 tester cargo fmt
- Время: 2026-11-27T04:43:48.482Z · длительность 0.7s
- HEAD: `6101b96` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 4
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9164.log` (sha256 785e7d5cfe810aa8)

```text
Diff in \\?\F:\AI\Antigravity\src-tauri\tests\commit_files956_test.rs:115:
         "details line\n\nRole: tester",
     ]);
     let full2 = repo.git(&["rev-parse", "HEAD"]);
-    let short2_upper = repo.git(&["rev-parse", "--short", "HEAD"]).to_ascii_uppercase();
+    let short2_upper = repo
+        .git(&["rev-parse", "--short", "HEAD"])
+        .to_ascii_uppercase();
     let hashes = vec![
         short2_upper.clone(),
```

### RUN-9165 — step 9.56 tester cargo clippy
- Время: 2026-11-27T04:43:49.345Z · длительность 7.4s
- HEAD: `6101b96` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 4
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9165.log` (sha256 ec891370e091e03d)

```text
error: call to `set_readonly` with argument `false`
error: could not compile `antigravity-inspector` (test "commit_files956_test") due to 1 previous error
--- tail ---
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
error: call to `set_readonly` with argument `false`
  --> tests\commit_files956_test.rs:66:13
   |
66 |             perms.set_readonly(false);
   |             ^^^^^^^^^^^^^^^^^^^^^^^^^
   |
   = note: on Unix platforms this results in the file being world writable
   = help: you can set the desired permissions using `PermissionsExt`. For more information, see
           https://doc.rust-lang.org/std/os/unix/fs/trait.PermissionsExt.html
   = help: for further information visit https://rust-lang.github.io/rust-clippy/rust-1.97.0/index.html#permissions_set_readonly_false
   = note: `-D clippy::permissions-set-readonly-false` implied by `-D warnings`
   = help: to override `-D warnings` add `#[allow(clippy::permissions_set_readonly_false)]`
error: could not compile `antigravity-inspector` (test "commit_files956_test") due to 1 previous error
warning: build failed, waiting for other jobs to finish...
```

### RUN-9166 — step 9.56 tester typecheck
- Время: 2026-11-27T04:44:24.980Z · длительность 7.1s
- HEAD: `6101b96` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 4
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9166.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-9167 — step 9.56 tester cargo fmt
- Время: 2026-11-27T04:44:32.279Z · длительность 0.5s
- HEAD: `6101b96` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 4
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9167.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-9168 — step 9.56 tester cargo clippy
- Время: 2026-11-27T04:44:32.939Z · длительность 0.9s
- HEAD: `6101b96` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 4
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9168.log` (sha256 12dbb94f400e4e64)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.82s
```

### RUN-9169 — step 9.56 red npm test
- Время: 2026-11-27T04:45:21.159Z · длительность 129.1s
- HEAD: `c82648c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9169.log` (sha256 f4a721f20a9557fc)

```text
   × шаг 9.56: реальные данные tests/fixtures/process956_real.json (§5.1.1) > 1.1. Для всех 6 случаев checkProcess с sessionCommits даёт after целиком 28ms
   × шаг 9.56: commitRole (§5.1.2) > 2.1. Берёт последний трейлер, приводит к нижнему регистру, допускает табуляции и пробелы по краям значения 5ms
   × шаг 9.56: commitRole (§5.1.2) > 2.2. Нет трейлера, отступ, XRole:, два слова, пустое значение, пустая строка → null 1ms
   × шаг 9.56: файлы коммитов в checkProcess — синтетика (§5.1.3) > 3.1. Коммит без Role с src/App.css при пустых записях → TS/мутации/capture/verify/ui не na, cargo — na 2ms
   × шаг 9.56: файлы коммитов в checkProcess — синтетика (§5.1.3) > 3.2. Коммиты tester / orchestrator / auditor в любом регистре пропускаются; builder и прочие роли учитываются 2ms
   × шаг 9.56: файлы коммитов в checkProcess — синтетика (§5.1.3) > 3.3. Коммит null и не-код (artifacts/**, docs/**, *.md) пропускаются; пути нормализуются (trim, \ → /, lower), пустые строки игнорируются 4ms
   × шаг 9.56: мутации по файлам коммитов (§5.1.4) > 4.1. Логика записана инструментом + коммит с ней и другими (.ts, .rs) → мутации только по записанной инструментом, cargo-гейты нужны 1ms
   × шаг 9.56: мутации по файлам коммитов (§5.1.4) > 4.2. Логики инструментами нет (только тест) → мутации по логике коммитов в порядке первого появления; тесты из коммитов мутаций не требуют 1ms
   × шаг 9.56: шаг записи файла коммита для verify_task (§5.1.5) > 5.1. Два коммита с файлом: verify_task между ними и на шаге второго не засчитан, после обоих засчитан; порядок во входе не важен 1ms
   × шаг 9.56: правила проекта, hash_check и processAvailable (§5.1.6) > 6.1. Коммит только src-tauri/src/*.rs с правилами проекта → TS-гейты не требуются, cargo и мутации нужны 1ms
   × шаг 9.56: collectSessionCommits и buildAuditPacket (§5.1.7, §5.1.8) > 7.1. collectSessionCommits: run_command и command_status (из результата и вызова), другие инструменты нет, ANSI, ветка, дедуп, сортировка по idx, равенство packet.commits 3ms
   × шаг 9.56: collectSessionCommits и buildAuditPacket (§5.1.7, §5.1.8) > 8.1. buildAuditPacket: читатель вызывается по одному разу на коммит по порядку только при processChecks: true; без читателя — как до шага 7ms
   × шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.1. ruleReaderFromFiles: с коммитами — по хешу, копия, null/нет хеша → null, любой корень; без коммитов — метода нет 1ms
   × шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.2. applySessionInputs: при process и commitFiles ставит commitFilesReader с обрезанным корнем; иначе не ставит 2ms
   × шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4 351ms
   × шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W1: для 75424907 loadCommitFiles вызван ровно один раз с корнем и тремя хешами 3d583b5, 51645a9, 79166ad 459ms
   × шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W3: ответ с src-tauri/src/lib.rs у первого коммита меняет счёт = buildAuditPacket с тем же читателем 2ms
   × шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files» 653ms
   × шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W5: ошибка loadCommitFiles (Error и не-Error) → сообщение с её текстом и вердикт без файлов правил 597ms
   × шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W6: пока коммиты читаются (правила уже пришли) — «Читаю правила проекта…», вердикта нет; после ответа вердикт появляется 142ms
   × шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W7: поздний ответ или ошибка loadCommitFiles старого корня не перетирают новый корень 124ms
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D1: demoBackend read_commit_files → null на каждый хеш, пустой массив → [] 5ms
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D2: demoBackend read_commit_files с не-массивом строк в hashes → ошибка demo_commits 5ms
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I1: loadCommitFiles вызывает команду read_commit_files с { root, hashes: [...hashes] } и возвращает ответ 9ms
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I2: loadCommitFiles преобразует ошибки IPC через normalizeIpcError в IpcCommandError 2ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  373ms
AssertionError: aa328063 (with commits): builder 8.15: App.css записан node-скриптом (Приложение А из ТЗ) — инструментами кода нет; коммит builder bf4dd8d → весь процесс проверяется, всё done: expected [ { id: 'hash_check', …(4) }, …(11) ] to deeply equal [ { id: 'hash_check', …(4) }, …(11) ]
AssertionError: gate_typecheck: expected 'na' to be 'missing' // Object.is equality
AssertionError: Role: builder: expected 'na' to be 'missing' // Object.is equality
AssertionError: expected { id: 'mutations', …(5) } to match object { status: 'missing', …(1) }
AssertionError: expected 'na' to be 'missing' // Object.is equality
AssertionError: expected { id: 'mutations', …(5) } to match object { status: 'missing', …(2) }
AssertionError: по возрастанию [10, 20], verify между коммитами: expected { id: 'mutations', …(5) } to match object { status: 'missing', …(1) }
AssertionError: gate_cargo_fmt: expected 'na' to be 'missing' // Object.is equality
AssertionError: expected [] to deeply equal [ 'aaaa111', 'bbbb222' ]
AssertionError: f:/AI/Proj: expected 'undefined' to be 'function' // Object.is equality
AssertionError: expected 1 to be 2 // Object.is equality
AssertionError: expected [] to deeply equal [ [ 'f:/AI/Antigravity', …(1) ] ]
AssertionError: expected "spy" to be called 1 times, but got 0 times
AssertionError: expected [] to deeply equal [ [ 'f:/AI/Antigravity', …(1) ] ]
AssertionError: {}: expected undefined to be 'demo_commits' // Object.is equality
AssertionError: promise rejected "Error: CONTRACT-STUB: loadCommitFiles (ша…" instead of resolving
AssertionError: expected Error: CONTRACT-STUB: loadCommitFiles (ша… to be an instance of IpcCommandError
 Test Files  2 failed | 282 passed (284)
      Tests  25 failed | 4615 passed (4640)
--- tail ---
 ❯ src/components/audit/auditWindow956.test.tsx:339:60
    337| 
    338|     const frozenHashes = Object.freeze(['3d583b5', '51645a9']);
    339|     await expect(realLoadCommitFiles(ROOT_AG, frozenHashes)).resolves.…
       |                                                            ^
    340|     expect(calls).toEqual([
    341|       ['read_commit_files', { root: ROOT_AG, hashes: ['3d583b5', '5164…
Caused by: Error: CONTRACT-STUB: loadCommitFiles (шаг 9.56) не реализована
 ❯ loadCommitFiles src/services/ipcClient.ts:136:9
 ❯ src/components/audit/auditWindow956.test.tsx:339:18
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[24/25]⎯
 FAIL  src/components/audit/auditWindow956.test.tsx > шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I2: loadCommitFiles преобразует ошибки IPC через normalizeIpcError в IpcCommandError
AssertionError: expected Error: CONTRACT-STUB: loadCommitFiles (ша… to be an instance of IpcCommandError
 ❯ src/components/audit/auditWindow956.test.tsx:367:27
    365|     });
    366|     const structuredErr = await realLoadCommitFiles(ROOT_AG, ['bad']).…
    367|     expect(structuredErr).toBeInstanceOf(IpcCommandError);
       |                           ^
    368|     expect((structuredErr as InstanceType<typeof IpcCommandError>).cod…
    369|     expect((structuredErr as InstanceType<typeof IpcCommandError>).mes…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[25/25]⎯
 Test Files  2 failed | 282 passed (284)
      Tests  25 failed | 4615 passed (4640)
   Start at  05:45:21
   Duration  128.12s (transform 12.05s, setup 0ms, collect 51.47s, tests 423.85s, environment 109.89s, prepare 41.93s)
```

### RUN-9170 — step 9.56 red cargo test
- Время: 2026-11-27T04:47:30.521Z · длительность 7.5s
- HEAD: `c82648c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9170.log` (sha256 1ba6b0eba207099b)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test cf6_command_registered_once_after_read_project_rules_and_uses_no_window ... FAILED
test cf4_max_commit_hashes_limit_exact_boundary ... FAILED
test cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed ... FAILED
test cf2_root_edge_cases_and_trailing_slash_or_spaces ... FAILED
test cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order ... FAILED
thread 'cf6_command_registered_once_after_read_project_rules_and_uses_no_window' (38592) panicked at tests\commit_files956_test.rs:310:5:
thread 'cf4_max_commit_hashes_limit_exact_boundary' (38236) panicked at src\interfaces\ipc_commands.rs:249:5:
thread 'cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed' (8184) panicked at src\interfaces\ipc_commands.rs:249:5:
thread 'cf2_root_edge_cases_and_trailing_slash_or_spaces' (23172) panicked at src\interfaces\ipc_commands.rs:249:5:
thread 'cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order' (29820) panicked at src\interfaces\ipc_commands.rs:249:5:
test result: FAILED. 1 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.38s
error: test failed, to rerun pass `--test commit_files956_test`
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.61s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.18s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test c3_command_registered_once_after_set_window_theme ... FAILED
thread 'c3_command_registered_once_after_set_window_theme' (12844) panicked at tests\window_control89_test.rs:85:5:
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
test w4_command_registered_once ... FAILED
thread 'w4_command_registered_once' (9224) panicked at tests\window_theme88_test.rs:64:5:
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_theme88_test`
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.45s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: 3 targets failed:
--- tail ---
---- w4_command_registered_once stdout ----
thread 'w4_command_registered_once' (9224) panicked at tests\window_theme88_test.rs:64:5:
assertion `left == right` failed: в списке команд 10 команд (с шага 8.9 — и window_control, с 8.12 — read_project_rules, с 9.56 — read_commit_files): ["interfaces::ipc_commands::get_system_status", "interfaces::ipc_commands::set_window_theme", "interfaces::ipc_commands::window_control", "interfaces::session_ipc::list_antigravity_sessions", "interfaces::session_ipc::load_session_details", "interfaces::session_ipc::open_session_db", "interfaces::session_ipc::load_subagent_sessions", "interfaces::ipc_commands::read_project_rules", "interfaces::timetravel_ipc::get_timetravel_snapshot"]
  left: 9
 right: 10
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    w4_command_registered_once
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_theme88_test`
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
error: 3 targets failed:
    `--test commit_files956_test`
    `--test window_control89_test`
    `--test window_theme88_test`
```

### RUN-9171 — step 9.56 red npm test (with extra)
- Время: 2026-11-27T05:19:18.153Z · длительность 170.3s
- HEAD: `42f9546` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9171.log` (sha256 05871f8789fb079a)

```text
   × шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W1: для 75424907 loadCommitFiles вызван ровно один раз с корнем и тремя хешами 3d583b5, 51645a9, 79166ad 655ms
   × шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W3: ответ с src-tauri/src/lib.rs у первого коммита меняет счёт = buildAuditPacket с тем же читателем 2ms
   × шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files» 871ms
   × шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W5: ошибка loadCommitFiles (Error и не-Error) → сообщение с её текстом и вердикт без файлов правил 774ms
   × шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W6: пока коммиты читаются (правила уже пришли) — «Читаю правила проекта…», вердикта нет; после ответа вердикт появляется 139ms
   × шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W7: поздний ответ или ошибка loadCommitFiles старого корня не перетирают новый корень 112ms
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D1: demoBackend read_commit_files → null на каждый хеш, пустой массив → [] 7ms
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D2: demoBackend read_commit_files с не-массивом строк в hashes → ошибка demo_commits 8ms
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I1: loadCommitFiles вызывает команду read_commit_files с { root, hashes: [...hashes] } и возвращает ответ 9ms
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I2: loadCommitFiles преобразует ошибки IPC через normalizeIpcError в IpcCommandError 2ms
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  357ms
   × шаг 9.56: реальные данные tests/fixtures/process956_real.json (§5.1.1) > 1.1. Для всех 6 случаев checkProcess с sessionCommits даёт after целиком 32ms
   × шаг 9.56: commitRole (§5.1.2) > 2.1. Берёт последний трейлер, приводит к нижнему регистру, допускает табуляции и пробелы по краям значения 19ms
   × шаг 9.56: commitRole (§5.1.2) > 2.2. Нет трейлера, отступ, XRole:, два слова, пустое значение, пустая строка → null 1ms
   × шаг 9.56: файлы коммитов в checkProcess — синтетика (§5.1.3) > 3.1. Коммит без Role с src/App.css при пустых записях → TS/мутации/capture/verify/ui не na, cargo — na 3ms
   × шаг 9.56: файлы коммитов в checkProcess — синтетика (§5.1.3) > 3.2. Коммиты tester / orchestrator / auditor в любом регистре пропускаются; builder и прочие роли учитываются 10ms
   × шаг 9.56: файлы коммитов в checkProcess — синтетика (§5.1.3) > 3.3. Коммит null и не-код (artifacts/**, docs/**, *.md) пропускаются; пути нормализуются (trim, \ → /, lower), пустые строки игнорируются 8ms
   × шаг 9.56: мутации по файлам коммитов (§5.1.4) > 4.1. Логика записана инструментом + коммит с ней и другими (.ts, .rs) → мутации только по записанной инструментом, cargo-гейты нужны 3ms
   × шаг 9.56: мутации по файлам коммитов (§5.1.4) > 4.2. Логики инструментами нет (только тест) → мутации по логике коммитов в порядке первого появления; тесты из коммитов мутаций не требуют 1ms
   × шаг 9.56: шаг записи файла коммита для verify_task (§5.1.5) > 5.1. Два коммита с файлом: verify_task между ними и на шаге второго не засчитан, после обоих засчитан; порядок во входе не важен 1ms
   × шаг 9.56: правила проекта, hash_check и processAvailable (§5.1.6) > 6.1. Коммит только src-tauri/src/*.rs с правилами проекта → TS-гейты не требуются, cargo и мутации нужны 2ms
   × шаг 9.56: collectSessionCommits и buildAuditPacket (§5.1.7, §5.1.8) > 7.1. collectSessionCommits: run_command и command_status (из результата и вызова), другие инструменты нет, ANSI, ветка, дедуп, сортировка по idx, равенство packet.commits 6ms
   × шаг 9.56: collectSessionCommits и buildAuditPacket (§5.1.7, §5.1.8) > 8.1. buildAuditPacket: читатель вызывается по одному разу на коммит по порядку только при processChecks: true; без читателя — как до шага 27ms
   × шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.1. ruleReaderFromFiles: с коммитами — по хешу, копия, null/нет хеша → null, любой корень; без коммитов — метода нет 1ms
   × шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.2. applySessionInputs: при process и commitFiles ставит commitFilesReader с обрезанным корнем; иначе не ставит 3ms
   × шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4 466ms
   × 9.56 доп. тест верификатора > X1 buildAuditPacket: шаг записи файла коммита — шаг коммита; verify_task до коммита не засчитывает мутации, после — засчитывает 23ms
   × 9.56 доп. тест верификатора > X2 путь файла коммита только с пробелами и табуляцией по краям — тот же файл 2ms
AssertionError: expected { id: 'mutations', …(5) } to match object { status: 'done', …(1) }
AssertionError: expected { id: 'mutations', …(5) } to match object { status: 'missing', …(1) }
AssertionError: aa328063 (with commits): builder 8.15: App.css записан node-скриптом (Приложение А из ТЗ) — инструментами кода нет; коммит builder bf4dd8d → весь процесс проверяется, всё done: expected [ { id: 'hash_check', …(4) }, …(11) ] to deeply equal [ { id: 'hash_check', …(4) }, …(11) ]
AssertionError: gate_typecheck: expected 'na' to be 'missing' // Object.is equality
AssertionError: Role: builder: expected 'na' to be 'missing' // Object.is equality
AssertionError: expected { id: 'mutations', …(5) } to match object { status: 'missing', …(1) }
AssertionError: expected 'na' to be 'missing' // Object.is equality
AssertionError: expected { id: 'mutations', …(5) } to match object { status: 'missing', …(2) }
AssertionError: по возрастанию [10, 20], verify между коммитами: expected { id: 'mutations', …(5) } to match object { status: 'missing', …(1) }
AssertionError: gate_cargo_fmt: expected 'na' to be 'missing' // Object.is equality
AssertionError: expected [] to deeply equal [ 'aaaa111', 'bbbb222' ]
AssertionError: f:/AI/Proj: expected 'undefined' to be 'function' // Object.is equality
AssertionError: expected 1 to be 2 // Object.is equality
AssertionError: expected [] to deeply equal [ [ 'f:/AI/Antigravity', …(1) ] ]
AssertionError: expected "spy" to be called 1 times, but got 0 times
AssertionError: expected [] to deeply equal [ [ 'f:/AI/Antigravity', …(1) ] ]
AssertionError: {}: expected undefined to be 'demo_commits' // Object.is equality
AssertionError: promise rejected "Error: CONTRACT-STUB: loadCommitFiles (ша…" instead of resolving
AssertionError: expected Error: CONTRACT-STUB: loadCommitFiles (ша… to be an instance of IpcCommandError
 Test Files  3 failed | 282 passed (285)
      Tests  27 failed | 4615 passed (4642)
--- tail ---
 ❯ src/components/audit/auditWindow956.test.tsx:339:60
    337| 
    338|     const frozenHashes = Object.freeze(['3d583b5', '51645a9']);
    339|     await expect(realLoadCommitFiles(ROOT_AG, frozenHashes)).resolves.…
       |                                                            ^
    340|     expect(calls).toEqual([
    341|       ['read_commit_files', { root: ROOT_AG, hashes: ['3d583b5', '5164…
Caused by: Error: CONTRACT-STUB: loadCommitFiles (шаг 9.56) не реализована
 ❯ loadCommitFiles src/services/ipcClient.ts:136:9
 ❯ src/components/audit/auditWindow956.test.tsx:339:18
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[26/27]⎯
 FAIL  src/components/audit/auditWindow956.test.tsx > шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I2: loadCommitFiles преобразует ошибки IPC через normalizeIpcError в IpcCommandError
AssertionError: expected Error: CONTRACT-STUB: loadCommitFiles (ша… to be an instance of IpcCommandError
 ❯ src/components/audit/auditWindow956.test.tsx:367:27
    365|     });
    366|     const structuredErr = await realLoadCommitFiles(ROOT_AG, ['bad']).…
    367|     expect(structuredErr).toBeInstanceOf(IpcCommandError);
       |                           ^
    368|     expect((structuredErr as InstanceType<typeof IpcCommandError>).cod…
    369|     expect((structuredErr as InstanceType<typeof IpcCommandError>).mes…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[27/27]⎯
 Test Files  3 failed | 282 passed (285)
      Tests  27 failed | 4615 passed (4642)
   Start at  06:19:19
   Duration  168.62s (transform 18.84s, setup 0ms, collect 67.90s, tests 461.83s, environment 150.90s, prepare 54.55s)
```

### RUN-9172 — step 9.56 red cargo test (with extra)
- Время: 2026-11-27T05:22:08.638Z · длительность 6.2s
- HEAD: `42f9546` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9172.log` (sha256 2b02b76f0bcfa6bf)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test cf4_max_commit_hashes_limit_exact_boundary ... FAILED
test cf6_command_registered_once_after_read_project_rules_and_uses_no_window ... FAILED
test cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed ... FAILED
test cf2_root_edge_cases_and_trailing_slash_or_spaces ... FAILED
test cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order ... FAILED
thread 'cf4_max_commit_hashes_limit_exact_boundary' (36200) panicked at src\interfaces\ipc_commands.rs:249:5:
thread 'cf6_command_registered_once_after_read_project_rules_and_uses_no_window' (37364) panicked at tests\commit_files956_test.rs:310:5:
thread 'cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed' (21464) panicked at src\interfaces\ipc_commands.rs:249:5:
thread 'cf2_root_edge_cases_and_trailing_slash_or_spaces' (20424) panicked at src\interfaces\ipc_commands.rs:249:5:
thread 'cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order' (40016) panicked at src\interfaces\ipc_commands.rs:249:5:
test result: FAILED. 1 passed; 5 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.48s
error: test failed, to rerun pass `--test commit_files956_test`
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.77s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.24s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.19s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.27s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test c3_command_registered_once_after_set_window_theme ... FAILED
thread 'c3_command_registered_once_after_set_window_theme' (35548) panicked at tests\window_control89_test.rs:85:5:
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_control89_test`
test w4_command_registered_once ... FAILED
thread 'w4_command_registered_once' (38968) panicked at tests\window_theme88_test.rs:64:5:
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_theme88_test`
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: 3 targets failed:
--- tail ---
---- w4_command_registered_once stdout ----
thread 'w4_command_registered_once' (38968) panicked at tests\window_theme88_test.rs:64:5:
assertion `left == right` failed: в списке команд 10 команд (с шага 8.9 — и window_control, с 8.12 — read_project_rules, с 9.56 — read_commit_files): ["interfaces::ipc_commands::get_system_status", "interfaces::ipc_commands::set_window_theme", "interfaces::ipc_commands::window_control", "interfaces::session_ipc::list_antigravity_sessions", "interfaces::session_ipc::load_session_details", "interfaces::session_ipc::open_session_db", "interfaces::session_ipc::load_subagent_sessions", "interfaces::ipc_commands::read_project_rules", "interfaces::timetravel_ipc::get_timetravel_snapshot"]
  left: 9
 right: 10
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    w4_command_registered_once
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test window_theme88_test`
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-98f6f1b88253505a.exe)
running 5 tests
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: 3 targets failed:
    `--test commit_files956_test`
    `--test window_control89_test`
    `--test window_theme88_test`
```

### RUN-9173 — step 9.56 targeted ts tests
- Время: 2026-11-27T05:26:21.311Z · длительность 7.4s
- HEAD: `42f9546` · изменённых отслеживаемых файлов: 11 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts src/components/audit/auditWindow956.test.tsx src/components/audit/auditWindow812.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9173.log` (sha256 d62f9b9911ab0f35)

```text
 Test Files  4 passed (4)
      Tests  74 passed (74)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts src/components/audit/auditWindow956.test.tsx src/components/audit/auditWindow812.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 16ms
 ✓ src/analysis/commits956.test.ts (20 tests) 898ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  538ms
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1843ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  1051ms
 ✓ src/components/audit/auditWindow812.test.tsx (41 tests) 2943ms
   ✓ 8.12 чтение файлов правил > W7 ошибка не-Error — текст через String; неверный ответ (не объект, без files/dirs) — «неверный ответ read_project_rules»  402ms
 Test Files  4 passed (4)
      Tests  74 passed (74)
   Start at  06:26:22
   Duration  5.82s (transform 962ms, setup 0ms, collect 3.31s, tests 5.70s, environment 3.01s, prepare 570ms)
```

### RUN-9174 — step 9.56 pre-commit typecheck
- Время: 2026-11-27T05:26:28.899Z · длительность 8.3s
- HEAD: `42f9546` · изменённых отслеживаемых файлов: 11 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9174.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-9175 — step 9.56 pre-commit build
- Время: 2026-11-27T05:26:37.412Z · длительность 10.2s
- HEAD: `42f9546` · изменённых отслеживаемых файлов: 11 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9175.log` (sha256 d18749ea1e9712ae)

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
dist/assets/index-CVaSle2n.js     507.78 kB │ gzip: 158.34 kB
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rollupOptions.output.manualChunks to improve chunking: https://rollupjs.org/configuration-options/#output-manualchunks
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 2.07s
```

### RUN-9176 — step 9.56 pre-commit cargo fmt
- Время: 2026-11-27T05:26:47.779Z · длительность 2.5s
- HEAD: `42f9546` · изменённых отслеживаемых файлов: 11 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9176.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-9177 — step 9.56 pre-commit cargo clippy
- Время: 2026-11-27T05:26:50.442Z · длительность 11.0s
- HEAD: `42f9546` · изменённых отслеживаемых файлов: 11 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9177.log` (sha256 a9a1f25599a41a46)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 10.85s
```

### RUN-9178 — step 9.56 targeted rust tests
- Время: 2026-11-27T05:27:01.689Z · длительность 18.2s
- HEAD: `42f9546` · изменённых отслеживаемых файлов: 11 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test commit_files956_test --test window_theme88_test --test window_control89_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9178.log` (sha256 5978c2732df5947a)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.68s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
running 6 tests
test cf5_dto_serialized_field_names ... ok
test cf4_max_commit_hashes_limit_exact_boundary ... ok
test cf6_command_registered_once_after_read_project_rules_and_uses_no_window ... ok
test cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed ... ok
test cf2_root_edge_cases_and_trailing_slash_or_spaces ... ok
test cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.68s
     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-a80eda8f3260aee4.exe)
running 6 tests
test c1_known_actions ... ok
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
test w4_command_registered_once ... ok
test w5_command_uses_parser_and_window ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-9179 — step 9.56 gate typecheck
- Время: 2026-11-27T05:27:43.892Z · длительность 8.4s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9179.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-9180 — step 9.56 gate build
- Время: 2026-11-27T05:27:52.450Z · длительность 10.9s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9180.log` (sha256 f1cb62998705a091)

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
dist/assets/index-CVaSle2n.js     507.78 kB │ gzip: 158.34 kB
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rollupOptions.output.manualChunks to improve chunking: https://rollupjs.org/configuration-options/#output-manualchunks
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 2.26s
```

### RUN-9181 — step 9.56 gate cargo fmt
- Время: 2026-11-27T05:28:03.546Z · длительность 0.5s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9181.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-9182 — step 9.56 gate cargo clippy
- Время: 2026-11-27T05:28:04.228Z · длительность 0.7s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9182.log` (sha256 7ea9ff7442106040)

```text
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.57s
```

### RUN-9183 — step 9.56 gate cargo test
- Время: 2026-11-27T05:28:05.185Z · длительность 53.7s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9183.log` (sha256 b87afe60a11c2da8)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.63s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.58s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.30s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.35s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.20s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.51s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.15s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.40s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.49s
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
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.49s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-9184 — step 9.56 gate npm test
- Время: 2026-11-27T05:28:59.067Z · длительность 200.3s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9184.log` (sha256 f5e1c1de9da6666f)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  471ms
 Test Files  285 passed (285)
      Tests  4642 passed (4642)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  22772ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  3112ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  8191ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  6872ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  8240ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3737ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  4909ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1503ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  1414ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  5508ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  4966ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4926ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  772ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  870ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  883ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  911ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  902ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  901ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  680ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  758ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  362ms
 Test Files  285 passed (285)
      Tests  4642 passed (4642)
   Start at  06:29:00
   Duration  199.04s (transform 23.86s, setup 0ms, collect 74.20s, tests 661.41s, environment 154.22s, prepare 58.05s)
```

### MUT-001 — processChecks: tester commits not skipped (начат)
### RUN-9185 — MUT-001 baseline
- Время: 2026-11-27T05:34:15.620Z · длительность 3.8s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9185.log` (sha256 94dcafdb0ddbc8c7)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 13ms
 ✓ src/analysis/commits956.test.ts (20 tests) 822ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  474ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:34:16
   Duration  2.29s (transform 376ms, setup 0ms, collect 1.35s, tests 835ms, environment 0ms, prepare 331ms)
```

### RUN-9186 — MUT-001 mutant
- Время: 2026-11-27T05:34:19.544Z · длительность 3.5s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9186.log` (sha256 f04eaf5207bdf320)

```text
   × шаг 9.56: файлы коммитов в checkProcess — синтетика (§5.1.3) > 3.2. Коммиты tester / orchestrator / auditor в любом регистре пропускаются; builder и прочие роли учитываются 15ms
   × шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na 220ms
AssertionError: Role: tester: expected [ { id: 'hash_check', …(4) }, …(11) ] to deeply equal [ { id: 'hash_check', …(4) }, …(11) ]
AssertionError: tester gate_typecheck: expected 'missing' to be 'na' // Object.is equality
 Test Files  1 failed | 1 passed (2)
      Tests  2 failed | 20 passed (22)
--- tail ---
      "id": "report_sections",
 ❯ src/analysis/commits956.test.ts:400:52
    398|         ],
    399|       });
    400|       expect(toCheckRows(checks), `Role: ${role}`).toEqual(baseline);
       |                                                    ^
    401|     }
    402| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/analysis/commits956.test.ts > шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na
AssertionError: tester gate_typecheck: expected 'missing' to be 'na' // Object.is equality
Expected: "na"
Received: "missing"
 ❯ src/analysis/commits956.test.ts:1115:75
    1113|       'verify_task',
    1114|     ] as const) {
    1115|       expect(getCheck(testerRes.json.process, id).status, `tester ${id…
       |                                                                           ^
    1116|     }
    1117| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  2 failed | 20 passed (22)
   Start at  06:34:20
   Duration  1.98s (transform 339ms, setup 0ms, collect 1.28s, tests 603ms, environment 0ms, prepare 313ms)
```

### RUN-9187 — MUT-001 restored
- Время: 2026-11-27T05:34:23.100Z · длительность 3.5s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9187.log` (sha256 bd03a87c2784c180)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 15ms
 ✓ src/analysis/commits956.test.ts (20 tests) 836ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  432ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:34:24
   Duration  2.32s (transform 376ms, setup 0ms, collect 1.37s, tests 851ms, environment 0ms, prepare 385ms)
```

### MUT-001 — итог: processChecks: tester commits not skipped
- HEAD: `e13f676`
- blob: `48d7ac16645fc055bb0fb01472065bac3cfadc63`
- Файл: `src/analysis/processChecks.ts` (sha256: 7938904ddb2a02a6d4983e528817dacd229e0305bde2dab00a69ee301b1aa3cc · sha256 до/после: 7938904ddb2a / 7938904ddb2a)
- Мутация: `const IGNORED_COMMIT_ROLES = new Set(['tester', 'orchestrator', 'auditor']);` → `const IGNORED_COMMIT_ROLES = new Set(['orchestrator', 'auditor']);`
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Прогоны: baseline RUN-9185 (exit 0) · mutant RUN-9186 (exit 1) · restored RUN-9187 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 22 failed)**

### MUT-002 — processChecks: commit mutations despite tool logic (начат)
### RUN-9188 — MUT-002 baseline
- Время: 2026-11-27T05:34:26.978Z · длительность 3.5s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9188.log` (sha256 059e9a8fdafc5b48)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 15ms
 ✓ src/analysis/commits956.test.ts (20 tests) 837ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  410ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:34:28
   Duration  2.29s (transform 323ms, setup 0ms, collect 1.23s, tests 851ms, environment 1ms, prepare 387ms)
```

### RUN-9189 — MUT-002 mutant
- Время: 2026-11-27T05:34:30.566Z · длительность 3.7s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9189.log` (sha256 752db1567851a7a1)

```text
   × шаг 9.56: реальные данные tests/fixtures/process956_real.json (§5.1.1) > 1.1. Для всех 6 случаев checkProcess с sessionCommits даёт after целиком 72ms
   × шаг 9.56: мутации по файлам коммитов (§5.1.4) > 4.1. Логика записана инструментом + коммит с ней и другими (.ts, .rs) → мутации только по записанной инструментом, cargo-гейты нужны 2ms
AssertionError: e29bdd94 (with commits): гигиена 2.0-H: cargo fmt переписал .rs командой (коммит 3104e76 без Role); логика записана и инструментами → мутации только по ней, как до шага: expected [ { id: 'hash_check', …(4) }, …(11) ] to deeply equal [ { id: 'hash_check', …(4) }, …(11) ]
AssertionError: expected { id: 'mutations', …(5) } to match object { status: 'missing', …(1) }
 Test Files  1 failed | 1 passed (2)
      Tests  2 failed | 20 passed (22)
--- tail ---
    265|     }
    266|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/analysis/commits956.test.ts > шаг 9.56: мутации по файлам коммитов (§5.1.4) > 4.1. Логика записана инструментом + коммит с ней и другими (.ts, .rs) → мутации только по записанной инструментом, cargo-гейты нужны
AssertionError: expected { id: 'mutations', …(5) } to match object { status: 'missing', …(1) }
(4 matching properties omitted from actual)
- Expected
+ Received
  {
-   "detail": "src/toollogic.ts: 0 из 4",
+   "detail": "src/toollogic.ts: 0 из 4; src/otherlogic.ts: 0 из 4; src-tauri/src/lib.rs: 0 из 4",
    "status": "missing",
  }
 ❯ src/analysis/commits956.test.ts:521:50
    519|       ],
    520|     });
    521|     expect(getCheck(checksMissing, 'mutations')).toMatchObject({
       |                                                  ^
    522|       status: 'missing',
    523|       detail: 'src/toollogic.ts: 0 из 4',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  2 failed | 20 passed (22)
   Start at  06:34:31
   Duration  2.19s (transform 360ms, setup 0ms, collect 1.18s, tests 859ms, environment 1ms, prepare 267ms)
```

### RUN-9190 — MUT-002 restored
- Время: 2026-11-27T05:34:34.321Z · длительность 4.7s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9190.log` (sha256 3f285cda93f535e8)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 20ms
 ✓ src/analysis/commits956.test.ts (20 tests) 1109ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  657ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:34:35
   Duration  3.12s (transform 536ms, setup 0ms, collect 1.81s, tests 1.13s, environment 0ms, prepare 521ms)
```

### MUT-002 — итог: processChecks: commit mutations despite tool logic
- HEAD: `e13f676`
- blob: `48d7ac16645fc055bb0fb01472065bac3cfadc63`
- Файл: `src/analysis/processChecks.ts` (sha256: 7938904ddb2a02a6d4983e528817dacd229e0305bde2dab00a69ee301b1aa3cc · sha256 до/после: 7938904ddb2a / 7938904ddb2a)
- Мутация: `toolLogicFiles.length > 0 ? toolLogicFiles : commitRels.filter(isLogicPath);` → `allRels.filter(isLogicPath);`
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Прогоны: baseline RUN-9188 (exit 0) · mutant RUN-9189 (exit 1) · restored RUN-9190 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 22 failed)**

### MUT-003 — processChecks: first commit step instead of last (начат)
### RUN-9191 — MUT-003 baseline
- Время: 2026-11-27T05:34:39.834Z · длительность 4.1s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9191.log` (sha256 add01b6b3b9bf944)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 17ms
 ✓ src/analysis/commits956.test.ts (20 tests) 770ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  456ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:34:41
   Duration  2.24s (transform 367ms, setup 0ms, collect 1.36s, tests 787ms, environment 0ms, prepare 282ms)
```

### RUN-9192 — MUT-003 mutant
- Время: 2026-11-27T05:34:44.051Z · длительность 2.8s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9192.log` (sha256 8f9e0fff6b3de37b)

```text
   × шаг 9.56: шаг записи файла коммита для verify_task (§5.1.5) > 5.1. Два коммита с файлом: verify_task между ними и на шаге второго не засчитан, после обоих засчитан; порядок во входе не важен 9ms
AssertionError: по возрастанию [10, 20], verify между коммитами: expected { id: 'mutations', …(5) } to match object { status: 'missing', …(1) }
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 21 passed (22)
--- tail ---
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  331ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/commits956.test.ts > шаг 9.56: шаг записи файла коммита для verify_task (§5.1.5) > 5.1. Два коммита с файлом: verify_task между ними и на шаге второго не засчитан, после обоих засчитан; порядок во входе не важен
AssertionError: по возрастанию [10, 20], verify между коммитами: expected { id: 'mutations', …(5) } to match object { status: 'missing', …(1) }
(4 matching properties omitted from actual)
- Expected
+ Received
  {
-   "detail": "src/a.ts: 0 из 4",
-   "status": "missing",
+   "detail": "src/a.ts: 0 из 4, ✔ по verify_task (шаг 15)",
+   "status": "done",
  }
 ❯ src/analysis/commits956.test.ts:633:82
    631|         sessionCommits: commits,
    632|       });
    633|       expect(getCheck(between, 'mutations'), `${label}, verify между к…
       |                                                                                  ^
    634|         status: 'missing',
    635|         detail: 'src/a.ts: 0 из 4',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 21 passed (22)
   Start at  06:34:44
   Duration  1.75s (transform 267ms, setup 0ms, collect 1.03s, tests 634ms, environment 0ms, prepare 243ms)
```

### RUN-9193 — MUT-003 restored
- Время: 2026-11-27T05:34:46.944Z · длительность 3.0s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9193.log` (sha256 652a93ba6cec39f7)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 11ms
 ✓ src/analysis/commits956.test.ts (20 tests) 663ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  363ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:34:47
   Duration  1.87s (transform 269ms, setup 0ms, collect 1.01s, tests 674ms, environment 0ms, prepare 271ms)
```

### MUT-003 — итог: processChecks: first commit step instead of last
- HEAD: `e13f676`
- blob: `48d7ac16645fc055bb0fb01472065bac3cfadc63`
- Файл: `src/analysis/processChecks.ts` (sha256: 7938904ddb2a02a6d4983e528817dacd229e0305bde2dab00a69ee301b1aa3cc · sha256 до/после: 7938904ddb2a / 7938904ddb2a)
- Мутация: `if (prevLast === undefined || entry.stepIdx > prevLast)` → `if (prevLast === undefined)`
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Прогоны: baseline RUN-9191 (exit 0) · mutant RUN-9192 (exit 1) · restored RUN-9193 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 22 failed)**

### MUT-004 — processChecks: no trim on commit file path (начат)
### RUN-9194 — MUT-004 baseline
- Время: 2026-11-27T05:34:50.214Z · длительность 2.9s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9194.log` (sha256 8fe371e086140e83)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 15ms
 ✓ src/analysis/commits956.test.ts (20 tests) 654ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  372ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:34:51
   Duration  1.76s (transform 302ms, setup 0ms, collect 1.01s, tests 668ms, environment 0ms, prepare 226ms)
```

### RUN-9195 — MUT-004 mutant
- Время: 2026-11-27T05:34:53.240Z · длительность 2.9s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9195.log` (sha256 36361bbfe84ba718)

```text
   × 9.56 доп. тест верификатора > X2 путь файла коммита только с пробелами и табуляцией по краям — тот же файл 9ms
AssertionError: expected { id: 'mutations', …(5) } to match object { status: 'missing', …(1) }
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 21 passed (22)
--- tail ---
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  418ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/commits956.extra.test.ts > 9.56 доп. тест верификатора > X2 путь файла коммита только с пробелами и табуляцией по краям — тот же файл
AssertionError: expected { id: 'mutations', …(5) } to match object { status: 'missing', …(1) }
(4 matching properties omitted from actual)
- Expected
+ Received
  {
-   "detail": "src/a.ts: 0 из 4; src/b.css: 0 из 4",
-   "status": "missing",
+   "detail": "Файлы с логикой не менялись",
+   "status": "na",
  }
 ❯ src/analysis/commits956.extra.test.ts:73:54
     71|       sessionCommits: [{ stepIdx: 10, commit: { message: 'feat: x', fi…
     72|     });
     73|     expect(checks.find((c) => c.id === 'mutations')).toMatchObject({
       |                                                      ^
     74|       status: 'missing',
     75|       detail: 'src/a.ts: 0 из 4; src/b.css: 0 из 4',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 21 passed (22)
   Start at  06:34:54
   Duration  1.81s (transform 292ms, setup 0ms, collect 1.01s, tests 770ms, environment 0ms, prepare 208ms)
```

### RUN-9196 — MUT-004 restored
- Время: 2026-11-27T05:34:56.250Z · длительность 2.7s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9196.log` (sha256 785accce3418a826)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 11ms
 ✓ src/analysis/commits956.test.ts (20 tests) 671ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  394ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:34:57
   Duration  1.65s (transform 244ms, setup 0ms, collect 882ms, tests 682ms, environment 0ms, prepare 187ms)
```

### MUT-004 — итог: processChecks: no trim on commit file path
- HEAD: `e13f676`
- blob: `48d7ac16645fc055bb0fb01472065bac3cfadc63`
- Файл: `src/analysis/processChecks.ts` (sha256: 7938904ddb2a02a6d4983e528817dacd229e0305bde2dab00a69ee301b1aa3cc · sha256 до/после: 7938904ddb2a / 7938904ddb2a)
- Мутация: `rawFile.trim().replace` → `rawFile.replace`
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Прогоны: baseline RUN-9194 (exit 0) · mutant RUN-9195 (exit 1) · restored RUN-9196 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 22 failed)**

### MUT-005 — audit: commits from any tool (начат)
### RUN-9197 — MUT-005 baseline
- Время: 2026-11-27T05:34:59.170Z · длительность 2.6s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9197.log` (sha256 0d9e7f0c211723a0)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 11ms
 ✓ src/analysis/commits956.test.ts (20 tests) 603ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  339ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:35:00
   Duration  1.62s (transform 231ms, setup 0ms, collect 916ms, tests 614ms, environment 0ms, prepare 215ms)
```

### RUN-9198 — MUT-005 mutant
- Время: 2026-11-27T05:35:01.879Z · длительность 2.6s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9198.log` (sha256 50e967ae3d5049ea)

```text
   × шаг 9.56: collectSessionCommits и buildAuditPacket (§5.1.7, §5.1.8) > 7.1. collectSessionCommits: run_command и command_status (из результата и вызова), другие инструменты нет, ANSI, ветка, дедуп, сортировка по idx, равенство packet.commits 9ms
AssertionError: expected [ { stepIdx: 3, …(3) }, …(7) ] to deeply equal [ { stepIdx: 3, …(3) }, …(3) ]
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 21 passed (22)
--- tail ---
+   },
+   {
+     "branch": "main",
+     "hash": "6666666",
+     "message": "fake from mcp",
+     "stepIdx": 13,
+   },
+   {
      "branch": "dev/x.y-2",
      "hash": "00112233445566778899aabbccddeeff00112233",
      "message": "full 40 hex",
      "stepIdx": 15,
    },
 ❯ src/analysis/commits956.test.ts:867:42
    865|     ];
    866| 
    867|     expect(collectSessionCommits(steps)).toEqual(expected);
       |                                          ^
    868|     const packet = buildAuditPacket(steps, { workspaceRoot: SYNTH_ROOT…
    869|     expect(packet.commits).toEqual(expected);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 21 passed (22)
   Start at  06:35:02
   Duration  1.60s (transform 245ms, setup 0ms, collect 884ms, tests 650ms, environment 0ms, prepare 198ms)
```

### RUN-9199 — MUT-005 restored
- Время: 2026-11-27T05:35:04.540Z · длительность 2.7s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9199.log` (sha256 4f808df9f69c482d)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 12ms
 ✓ src/analysis/commits956.test.ts (20 tests) 616ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  352ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:35:05
   Duration  1.68s (transform 253ms, setup 0ms, collect 1.01s, tests 628ms, environment 0ms, prepare 179ms)
```

### MUT-005 — итог: audit: commits from any tool
- HEAD: `e13f676`
- blob: `b57a2236e05e6c78a16f7ea0b3f200f96618ec7e`
- Файл: `src/analysis/audit.ts` (sha256: 666382bcf300659ee35d28996ac4b470273577bd37a2d8403d138d375da55bc1 · sha256 до/после: 666382bcf300 / 666382bcf300)
- Мутация: `    if (toolName !== 'run_command' && toolName !== 'command_status') {
      continue;` → `    if (false && toolName !== 'run_command' && toolName !== 'command_status') {
      continue;`
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Прогоны: baseline RUN-9197 (exit 0) · mutant RUN-9198 (exit 1) · restored RUN-9199 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 22 failed)**

### MUT-006 — audit: sessionCommits not passed (начат)
### RUN-9200 — MUT-006 baseline
- Время: 2026-11-27T05:35:07.536Z · длительность 2.7s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9200.log` (sha256 fbb807fbecb1722a)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 10ms
 ✓ src/analysis/commits956.test.ts (20 tests) 621ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  340ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:35:08
   Duration  1.63s (transform 264ms, setup 0ms, collect 909ms, tests 631ms, environment 0ms, prepare 234ms)
```

### RUN-9201 — MUT-006 mutant
- Время: 2026-11-27T05:35:10.334Z · длительность 2.5s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9201.log` (sha256 393daa88b41027b2)

```text
   × 9.56 доп. тест верификатора > X1 buildAuditPacket: шаг записи файла коммита — шаг коммита; verify_task до коммита не засчитывает мутации, после — засчитывает 17ms
   × шаг 9.56: collectSessionCommits и buildAuditPacket (§5.1.7, §5.1.8) > 8.1. buildAuditPacket: читатель вызывается по одному разу на коммит по порядку только при processChecks: true; без читателя — как до шага 8ms
   × шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4 172ms
AssertionError: expected { id: 'mutations', …(5) } to match object { status: 'done', …(1) }
AssertionError: expected [] to deeply equal [ 'aaaa111', 'bbbb222' ]
AssertionError: expected 1 to be 2 // Object.is equality
 Test Files  2 failed (2)
      Tests  3 failed | 19 passed (22)
--- tail ---
    906|       },
    907|     });
    908|     expect(callsOn).toEqual(['aaaa111', 'bbbb222']);
       |                     ^
    909|     expect(packetOn.process).not.toBeNull();
    910|     expect(getCheck(packetOn.process!, 'mutations')).toMatchObject({
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/analysis/commits956.test.ts > шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4
AssertionError: expected 1 to be 2 // Object.is equality
- Expected
+ Received
- 2
+ 1
 ❯ src/analysis/commits956.test.ts:1091:22
    1089|     const res = runSteps('steps-builder.json', `[main ${builderHash}] …
    1090|     expect(res.err).toBe('');
    1091|     expect(res.code).toBe(2);
       |                      ^
    1092|     expect(getCheck(res.json.process, 'gate_tests').status).toBe('miss…
    1093|     expect(getCheck(res.json.process, 'gate_typecheck').status).toBe('…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  2 failed (2)
      Tests  3 failed | 19 passed (22)
   Start at  06:35:11
   Duration  1.60s (transform 267ms, setup 0ms, collect 954ms, tests 628ms, environment 0ms, prepare 208ms)
```

### RUN-9202 — MUT-006 restored
- Время: 2026-11-27T05:35:12.931Z · длительность 2.6s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9202.log` (sha256 eee962771b9e52b9)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 13ms
 ✓ src/analysis/commits956.test.ts (20 tests) 576ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  329ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:35:13
   Duration  1.62s (transform 244ms, setup 0ms, collect 956ms, tests 588ms, environment 0ms, prepare 201ms)
```

### MUT-006 — итог: audit: sessionCommits not passed
- HEAD: `e13f676`
- blob: `b57a2236e05e6c78a16f7ea0b3f200f96618ec7e`
- Файл: `src/analysis/audit.ts` (sha256: 666382bcf300659ee35d28996ac4b470273577bd37a2d8403d138d375da55bc1 · sha256 до/после: 666382bcf300 / 666382bcf300)
- Мутация: `...(commitFilesReader` → `...(false && commitFilesReader`
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Прогоны: baseline RUN-9200 (exit 0) · mutant RUN-9201 (exit 1) · restored RUN-9202 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 22 failed)**

### MUT-007 — audit: no commit hash dedup (начат)
### RUN-9203 — MUT-007 baseline
- Время: 2026-11-27T05:35:15.742Z · длительность 2.6s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9203.log` (sha256 e52fc72dfbeef90b)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 10ms
 ✓ src/analysis/commits956.test.ts (20 tests) 653ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  333ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:35:16
   Duration  1.58s (transform 220ms, setup 0ms, collect 853ms, tests 664ms, environment 0ms, prepare 175ms)
```

### RUN-9204 — MUT-007 mutant
- Время: 2026-11-27T05:35:18.375Z · длительность 2.6s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9204.log` (sha256 3a6b0915cfe676ad)

```text
   × шаг 9.56: collectSessionCommits и buildAuditPacket (§5.1.7, §5.1.8) > 7.1. collectSessionCommits: run_command и command_status (из результата и вызова), другие инструменты нет, ANSI, ветка, дедуп, сортировка по idx, равенство packet.commits 10ms
   × шаг 9.56: collectSessionCommits и buildAuditPacket (§5.1.7, §5.1.8) > 8.1. buildAuditPacket: читатель вызывается по одному разу на коммит по порядку только при processChecks: true; без читателя — как до шага 5ms
AssertionError: expected [ { stepIdx: 3, …(3) }, …(5) ] to deeply equal [ { stepIdx: 3, …(3) }, …(3) ]
AssertionError: expected [ 'aaaa111', 'bbbb222', 'aaaa111' ] to deeply equal [ 'aaaa111', 'bbbb222' ]
 Test Files  1 failed | 1 passed (2)
      Tests  2 failed | 20 passed (22)
--- tail ---
       |                                          ^
    868|     const packet = buildAuditPacket(steps, { workspaceRoot: SYNTH_ROOT…
    869|     expect(packet.commits).toEqual(expected);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/analysis/commits956.test.ts > шаг 9.56: collectSessionCommits и buildAuditPacket (§5.1.7, §5.1.8) > 8.1. buildAuditPacket: читатель вызывается по одному разу на коммит по порядку только при processChecks: true; без читателя — как до шага
AssertionError: expected [ 'aaaa111', 'bbbb222', 'aaaa111' ] to deeply equal [ 'aaaa111', 'bbbb222' ]
- Expected
+ Received
  [
    "aaaa111",
    "bbbb222",
+   "aaaa111",
  ]
 ❯ src/analysis/commits956.test.ts:908:21
    906|       },
    907|     });
    908|     expect(callsOn).toEqual(['aaaa111', 'bbbb222']);
       |                     ^
    909|     expect(packetOn.process).not.toBeNull();
    910|     expect(getCheck(packetOn.process!, 'mutations')).toMatchObject({
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  2 failed | 20 passed (22)
   Start at  06:35:19
   Duration  1.66s (transform 244ms, setup 0ms, collect 909ms, tests 672ms, environment 0ms, prepare 200ms)
```

### RUN-9205 — MUT-007 restored
- Время: 2026-11-27T05:35:21.070Z · длительность 2.6s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9205.log` (sha256 594189d975333e60)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 10ms
 ✓ src/analysis/commits956.test.ts (20 tests) 596ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  336ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:35:21
   Duration  1.58s (transform 243ms, setup 0ms, collect 871ms, tests 606ms, environment 0ms, prepare 243ms)
```

### MUT-007 — итог: audit: no commit hash dedup
- HEAD: `e13f676`
- blob: `b57a2236e05e6c78a16f7ea0b3f200f96618ec7e`
- Файл: `src/analysis/audit.ts` (sha256: 666382bcf300659ee35d28996ac4b470273577bd37a2d8403d138d375da55bc1 · sha256 до/после: 666382bcf300 / 666382bcf300)
- Мутация: `if (!seenCommitHashes.has(hash))` → `if (true || !seenCommitHashes.has(hash))`
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Прогоны: baseline RUN-9203 (exit 0) · mutant RUN-9204 (exit 1) · restored RUN-9205 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 22 failed)**

### MUT-008 — audit: commit stepIdx zeroed (начат)
### RUN-9206 — MUT-008 baseline
- Время: 2026-11-27T05:35:23.897Z · длительность 2.7s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9206.log` (sha256 5c387f64e8aedbda)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 11ms
 ✓ src/analysis/commits956.test.ts (20 tests) 602ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  336ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:35:24
   Duration  1.67s (transform 254ms, setup 0ms, collect 1.00s, tests 614ms, environment 0ms, prepare 214ms)
```

### RUN-9207 — MUT-008 mutant
- Время: 2026-11-27T05:35:26.640Z · длительность 2.6s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9207.log` (sha256 3393f31fd0bffb6c)

```text
   × 9.56 доп. тест верификатора > X1 buildAuditPacket: шаг записи файла коммита — шаг коммита; verify_task до коммита не засчитывает мутации, после — засчитывает 20ms
AssertionError: expected { id: 'mutations', …(5) } to match object { status: 'missing', …(1) }
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 21 passed (22)
--- tail ---
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  333ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/commits956.extra.test.ts > 9.56 доп. тест верификатора > X1 buildAuditPacket: шаг записи файла коммита — шаг коммита; verify_task до коммита не засчитывает мутации, после — засчитывает
AssertionError: expected { id: 'mutations', …(5) } to match object { status: 'missing', …(1) }
(4 matching properties omitted from actual)
- Expected
+ Received
  {
-   "detail": "src/a.ts: 0 из 4",
-   "status": "missing",
+   "detail": "src/a.ts: 0 из 4, ✔ по verify_task (шаг 4)",
+   "status": "done",
  }
 ❯ src/analysis/commits956.extra.test.ts:60:50
     58|       detail: 'src/a.ts: 0 из 4, ✔ по verify_task (шаг 20)',
     59|     });
     60|     expect(mutations([...verify(4), ...commit])).toMatchObject({ statu…
       |                                                  ^
     61|   });
     62| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 21 passed (22)
   Start at  06:35:27
   Duration  1.55s (transform 234ms, setup 0ms, collect 861ms, tests 609ms, environment 0ms, prepare 188ms)
```

### RUN-9208 — MUT-008 restored
- Время: 2026-11-27T05:35:29.297Z · длительность 2.6s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9208.log` (sha256 8826e6e11ee3090d)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 11ms
 ✓ src/analysis/commits956.test.ts (20 tests) 615ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  337ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:35:30
   Duration  1.63s (transform 245ms, setup 0ms, collect 924ms, tests 627ms, environment 0ms, prepare 205ms)
```

### MUT-008 — итог: audit: commit stepIdx zeroed
- HEAD: `e13f676`
- blob: `b57a2236e05e6c78a16f7ea0b3f200f96618ec7e`
- Файл: `src/analysis/audit.ts` (sha256: 666382bcf300659ee35d28996ac4b470273577bd37a2d8403d138d375da55bc1 · sha256 до/после: 666382bcf300 / 666382bcf300)
- Мутация: `stepIdx: c.stepIdx,` → `stepIdx: 0,`
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Прогоны: baseline RUN-9206 (exit 0) · mutant RUN-9207 (exit 1) · restored RUN-9208 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 22 failed)**

### MUT-009 — autoRules: commitFiles never attached (начат)
### RUN-9209 — MUT-009 baseline
- Время: 2026-11-27T05:35:32.183Z · длительность 2.6s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9209.log` (sha256 83b914c04ad076f4)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 11ms
 ✓ src/analysis/commits956.test.ts (20 tests) 579ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  324ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:35:33
   Duration  1.55s (transform 247ms, setup 0ms, collect 885ms, tests 590ms, environment 0ms, prepare 206ms)
```

### RUN-9210 — MUT-009 mutant
- Время: 2026-11-27T05:35:34.893Z · длительность 3.2s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9210.log` (sha256 f966cdc0b8390232)

```text
   × шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.1. ruleReaderFromFiles: с коммитами — по хешу, копия, null/нет хеша → null, любой корень; без коммитов — метода нет 7ms
AssertionError: expected 'undefined' to be 'function' // Object.is equality
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 21 passed (22)
--- tail ---
   ✓ шаг 9.56: правила проекта, hash_check и processAvailable (§5.1.6) > 6.3. Без scripts/evidence.mjs (processAvailable: false) — все пункты na даже при коммитах кода 1ms
   ✓ шаг 9.56: collectSessionCommits и buildAuditPacket (§5.1.7, §5.1.8) > 7.1. collectSessionCommits: run_command и command_status (из результата и вызова), другие инструменты нет, ANSI, ветка, дедуп, сортировка по idx, равенство packet.commits 4ms
   ✓ шаг 9.56: collectSessionCommits и buildAuditPacket (§5.1.7, §5.1.8) > 8.1. buildAuditPacket: читатель вызывается по одному разу на коммит по порядку только при processChecks: true; без читателя — как до шага 2ms
   × шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.1. ruleReaderFromFiles: с коммитами — по хешу, копия, null/нет хеша → null, любой корень; без коммитов — метода нет 7ms
     → expected 'undefined' to be 'function' // Object.is equality
   ✓ шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.2. applySessionInputs: при process и commitFiles ставит commitFilesReader с обрезанным корнем; иначе не ставит 2ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4 177ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  429ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/commits956.test.ts > шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.1. ruleReaderFromFiles: с коммитами — по хешу, копия, null/нет хеша → null, любой корень; без коммитов — метода нет
AssertionError: expected 'undefined' to be 'function' // Object.is equality
Expected: "function"
Received: "undefined"
 ❯ src/analysis/commits956.test.ts:953:39
    951|     ]);
    952|     const reader = ruleReaderFromFiles(FILES, commits);
    953|     expect(typeof reader.commitFiles).toBe('function');
       |                                       ^
    954| 
    955|     const got1 = reader.commitFiles!('x:/any/other/root', 'abc1234');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 21 passed (22)
   Start at  06:35:35
   Duration  2.07s (transform 368ms, setup 0ms, collect 1.19s, tests 731ms, environment 0ms, prepare 286ms)
```

### RUN-9211 — MUT-009 restored
- Время: 2026-11-27T05:35:38.147Z · длительность 2.9s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9211.log` (sha256 d919cbfbdb0ae175)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 15ms
 ✓ src/analysis/commits956.test.ts (20 tests) 681ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  364ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:35:39
   Duration  1.89s (transform 289ms, setup 0ms, collect 1.05s, tests 696ms, environment 0ms, prepare 277ms)
```

### MUT-009 — итог: autoRules: commitFiles never attached
- HEAD: `e13f676`
- blob: `08f223a6156b1f773528d892cb2b2ef83d3796f7`
- Файл: `src/analysis/autoRules.ts` (sha256: 8ae6f525a6ff93386c7d46eb7fe5089fd73d76afafcfb8618c0a97b57fff6a3a · sha256 до/после: 8ae6f525a6ff / 8ae6f525a6ff)
- Мутация: `if (commits !== undefined && commits !== null)` → `if (false)`
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Прогоны: baseline RUN-9209 (exit 0) · mutant RUN-9210 (exit 1) · restored RUN-9211 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 22 failed)**

### MUT-010 — autoRules: commitFiles returns uncloned object (начат)
### RUN-9212 — MUT-010 baseline
- Время: 2026-11-27T05:35:41.338Z · длительность 4.0s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9212.log` (sha256 d97ddc716fd8217a)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 15ms
 ✓ src/analysis/commits956.test.ts (20 tests) 872ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  507ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:35:42
   Duration  2.84s (transform 536ms, setup 0ms, collect 1.94s, tests 887ms, environment 1ms, prepare 420ms)
```

### RUN-9213 — MUT-010 mutant
- Время: 2026-11-27T05:35:45.483Z · длительность 3.9s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9213.log` (sha256 dd60e0d11953da59)

```text
   × шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.1. ruleReaderFromFiles: с коммитами — по хешу, копия, null/нет хеша → null, любой корень; без коммитов — метода нет 15ms
AssertionError: expected { message: 'changed', files: [ …(2) ] } to deeply equal { …(2) }
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 21 passed (22)
--- tail ---
AssertionError: expected { message: 'changed', files: [ …(2) ] } to deeply equal { …(2) }
- Expected
+ Received
  {
    "files": [
      "src/a.ts",
+     "src/mutated.ts",
    ],
-   "message": "feat: x
-
- Role: builder",
+   "message": "changed",
  }
 ❯ src/analysis/commits956.test.ts:961:48
    959|     got1!.message = 'changed';
    960|     expect(original).toEqual({ message: 'feat: x\n\nRole: builder', fi…
    961|     expect(reader.commitFiles!('', 'abc1234')).toEqual({
       |                                                ^
    962|       message: 'feat: x\n\nRole: builder',
    963|       files: ['src/a.ts'],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 21 passed (22)
   Start at  06:35:46
   Duration  2.33s (transform 293ms, setup 0ms, collect 1.23s, tests 969ms, environment 0ms, prepare 286ms)
```

### RUN-9214 — MUT-010 restored
- Время: 2026-11-27T05:35:49.497Z · длительность 3.4s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9214.log` (sha256 a418f20337cb2b87)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 14ms
 ✓ src/analysis/commits956.test.ts (20 tests) 776ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  412ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:35:50
   Duration  2.12s (transform 300ms, setup 0ms, collect 1.20s, tests 790ms, environment 0ms, prepare 259ms)
```

### MUT-010 — итог: autoRules: commitFiles returns uncloned object
- HEAD: `e13f676`
- blob: `08f223a6156b1f773528d892cb2b2ef83d3796f7`
- Файл: `src/analysis/autoRules.ts` (sha256: 8ae6f525a6ff93386c7d46eb7fe5089fd73d76afafcfb8618c0a97b57fff6a3a · sha256 до/после: 8ae6f525a6ff / 8ae6f525a6ff)
- Мутация: `return { message: info.message, files: [...info.files] };` → `return info;`
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Прогоны: baseline RUN-9212 (exit 0) · mutant RUN-9213 (exit 1) · restored RUN-9214 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 22 failed)**

### MUT-011 — autoRules: commitFiles drops message (начат)
### RUN-9215 — MUT-011 baseline
- Время: 2026-11-27T05:35:53.252Z · длительность 3.1s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9215.log` (sha256 721e16b571f4fffc)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 16ms
 ✓ src/analysis/commits956.test.ts (20 tests) 700ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  378ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:35:54
   Duration  1.93s (transform 304ms, setup 0ms, collect 1.10s, tests 715ms, environment 1ms, prepare 220ms)
```

### RUN-9216 — MUT-011 mutant
- Время: 2026-11-27T05:35:56.491Z · длительность 2.9s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9216.log` (sha256 6e7ed8452041178f)

```text
   × шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.1. ruleReaderFromFiles: с коммитами — по хешу, копия, null/нет хеша → null, любой корень; без коммитов — метода нет 8ms
AssertionError: expected { message: '', files: [ 'src/a.ts' ] } to deeply equal { …(2) }
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 21 passed (22)
--- tail ---
 FAIL  src/analysis/commits956.test.ts > шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.1. ruleReaderFromFiles: с коммитами — по хешу, копия, null/нет хеша → null, любой корень; без коммитов — метода нет
AssertionError: expected { message: '', files: [ 'src/a.ts' ] } to deeply equal { …(2) }
- Expected
+ Received
  {
    "files": [
      "src/a.ts",
    ],
-   "message": "feat: x
-
- Role: builder",
+   "message": "",
  }
 ❯ src/analysis/commits956.test.ts:956:18
    954| 
    955|     const got1 = reader.commitFiles!('x:/any/other/root', 'abc1234');
    956|     expect(got1).toEqual({ message: 'feat: x\n\nRole: builder', files:…
       |                  ^
    957|     // Изменение ответа не меняет исходные данные и повторный вызов
    958|     got1!.files.push('src/mutated.ts');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 21 passed (22)
   Start at  06:35:57
   Duration  1.86s (transform 297ms, setup 0ms, collect 1.10s, tests 653ms, environment 0ms, prepare 245ms)
```

### RUN-9217 — MUT-011 restored
- Время: 2026-11-27T05:35:59.466Z · длительность 3.1s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9217.log` (sha256 16eeb2047c5ca206)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 16ms
 ✓ src/analysis/commits956.test.ts (20 tests) 687ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  378ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:36:00
   Duration  2.00s (transform 346ms, setup 0ms, collect 1.21s, tests 703ms, environment 0ms, prepare 246ms)
```

### MUT-011 — итог: autoRules: commitFiles drops message
- HEAD: `e13f676`
- blob: `08f223a6156b1f773528d892cb2b2ef83d3796f7`
- Файл: `src/analysis/autoRules.ts` (sha256: 8ae6f525a6ff93386c7d46eb7fe5089fd73d76afafcfb8618c0a97b57fff6a3a · sha256 до/после: 8ae6f525a6ff / 8ae6f525a6ff)
- Мутация: `return { message: info.message, files: [...info.files] };` → `return { message: '', files: [...info.files] };`
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Прогоны: baseline RUN-9215 (exit 0) · mutant RUN-9216 (exit 1) · restored RUN-9217 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 22 failed)**

### MUT-012 — autoRules: commitFiles drops files (начат)
### RUN-9218 — MUT-012 baseline
- Время: 2026-11-27T05:36:02.847Z · длительность 3.2s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9218.log` (sha256 e63e6ec87c81f08c)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 12ms
 ✓ src/analysis/commits956.test.ts (20 tests) 822ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  426ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:36:03
   Duration  1.98s (transform 284ms, setup 0ms, collect 1.05s, tests 834ms, environment 0ms, prepare 260ms)
```

### RUN-9219 — MUT-012 mutant
- Время: 2026-11-27T05:36:06.128Z · длительность 3.5s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9219.log` (sha256 76ad3490868d4b17)

```text
   × шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.1. ruleReaderFromFiles: с коммитами — по хешу, копия, null/нет хеша → null, любой корень; без коммитов — метода нет 11ms
AssertionError: expected { …(2) } to deeply equal { …(2) }
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 21 passed (22)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/commits956.test.ts > шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.1. ruleReaderFromFiles: с коммитами — по хешу, копия, null/нет хеша → null, любой корень; без коммитов — метода нет
AssertionError: expected { …(2) } to deeply equal { …(2) }
- Expected
+ Received
  {
-   "files": [
-     "src/a.ts",
-   ],
+   "files": [],
    "message": "feat: x
  Role: builder",
  }
 ❯ src/analysis/commits956.test.ts:956:18
    954| 
    955|     const got1 = reader.commitFiles!('x:/any/other/root', 'abc1234');
    956|     expect(got1).toEqual({ message: 'feat: x\n\nRole: builder', files:…
       |                  ^
    957|     // Изменение ответа не меняет исходные данные и повторный вызов
    958|     got1!.files.push('src/mutated.ts');
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 21 passed (22)
   Start at  06:36:07
   Duration  2.17s (transform 349ms, setup 0ms, collect 1.15s, tests 774ms, environment 0ms, prepare 355ms)
```

### RUN-9220 — MUT-012 restored
- Время: 2026-11-27T05:36:09.662Z · длительность 2.9s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9220.log` (sha256 9dbe6d1d7d7df919)

```text
 Test Files  2 passed (2)
      Tests  22 passed (22)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.extra.test.ts (2 tests) 11ms
 ✓ src/analysis/commits956.test.ts (20 tests) 692ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  396ms
 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  06:36:10
   Duration  1.91s (transform 285ms, setup 0ms, collect 1.05s, tests 703ms, environment 0ms, prepare 229ms)
```

### MUT-012 — итог: autoRules: commitFiles drops files
- HEAD: `e13f676`
- blob: `08f223a6156b1f773528d892cb2b2ef83d3796f7`
- Файл: `src/analysis/autoRules.ts` (sha256: 8ae6f525a6ff93386c7d46eb7fe5089fd73d76afafcfb8618c0a97b57fff6a3a · sha256 до/после: 8ae6f525a6ff / 8ae6f525a6ff)
- Мутация: `return { message: info.message, files: [...info.files] };` → `return { message: info.message, files: [] };`
- Команда: `npm test -- --run src/analysis/commits956.test.ts src/analysis/commits956.extra.test.ts`
- Прогоны: baseline RUN-9218 (exit 0) · mutant RUN-9219 (exit 1) · restored RUN-9220 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 22 failed)**

### MUT-013 — auditCli: commitFilesReader never set (начат)
### RUN-9221 — MUT-013 baseline
- Время: 2026-11-27T05:36:42.356Z · длительность 3.4s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9221.log` (sha256 75e83bbfe1b6e22e)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.test.ts (20 tests) 825ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  469ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  06:36:43
   Duration  2.29s (transform 413ms, setup 0ms, collect 1.03s, tests 825ms, environment 0ms, prepare 124ms)
```

### RUN-9222 — MUT-013 mutant
- Время: 2026-11-27T05:36:45.912Z · длительность 3.4s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9222.log` (sha256 319abe17cbab99eb)

```text
   × шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.2. applySessionInputs: при process и commitFiles ставит commitFilesReader с обрезанным корнем; иначе не ставит 11ms
   × шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4 211ms
AssertionError: f:/AI/Proj: expected 'undefined' to be 'function' // Object.is equality
AssertionError: expected 1 to be 2 // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 18 passed (20)
--- tail ---
    993|       const cfg: AuditConfig = { workspaceRoot: rawRoot, processChecks…
    994|       applySessionInputs(cfg, rawRoot, { autoRules: false, process: tr…
    995|       expect(typeof cfg.commitFilesReader, rawRoot).toBe('function');
       |                                                     ^
    996|       expect(cfg.commitFilesReader!('abc1234')).toEqual({ message: 'm'…
    997|       expect(commitSpy.mock.calls).toEqual([[ROOT, 'abc1234']]);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/analysis/commits956.test.ts > шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4
AssertionError: expected 1 to be 2 // Object.is equality
- Expected
+ Received
- 2
+ 1
 ❯ src/analysis/commits956.test.ts:1091:22
    1089|     const res = runSteps('steps-builder.json', `[main ${builderHash}] …
    1090|     expect(res.err).toBe('');
    1091|     expect(res.code).toBe(2);
       |                      ^
    1092|     expect(getCheck(res.json.process, 'gate_tests').status).toBe('miss…
    1093|     expect(getCheck(res.json.process, 'gate_typecheck').status).toBe('…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 18 passed (20)
   Start at  06:36:46
   Duration  2.20s (transform 316ms, setup 0ms, collect 915ms, tests 728ms, environment 0ms, prepare 180ms)
```

### RUN-9223 — MUT-013 restored
- Время: 2026-11-27T05:36:49.435Z · длительность 3.4s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9223.log` (sha256 b02e787260249ac6)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.test.ts (20 tests) 816ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  421ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  06:36:50
   Duration  2.12s (transform 254ms, setup 0ms, collect 771ms, tests 816ms, environment 0ms, prepare 140ms)
```

### MUT-013 — итог: auditCli: commitFilesReader never set
- HEAD: `e13f676`
- blob: `ee232c99f18b962518d05b69bcc5a08bc815a7ca`
- Файл: `src/analysis/auditCli.ts` (sha256: 0b0ab3388ec6325c08cf38077151c231761418f671accedaa4b0c6ffa9b8e1a6 · sha256 до/после: 0b0ab3388ec6 / 0b0ab3388ec6)
- Мутация: `if (readCommit) {` → `if (false && readCommit) {`
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Прогоны: baseline RUN-9221 (exit 0) · mutant RUN-9222 (exit 1) · restored RUN-9223 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 20 failed)**

### MUT-014 — auditCli: untrimmed root passed to commitFiles (начат)
### RUN-9224 — MUT-014 baseline
- Время: 2026-11-27T05:36:53.260Z · длительность 3.5s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9224.log` (sha256 4ce87a05ae8efedf)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.test.ts (20 tests) 786ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  417ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  06:36:54
   Duration  2.14s (transform 280ms, setup 0ms, collect 856ms, tests 786ms, environment 0ms, prepare 120ms)
```

### RUN-9225 — MUT-014 mutant
- Время: 2026-11-27T05:36:56.888Z · длительность 3.5s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9225.log` (sha256 5f7c537786728e63)

```text
   × шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.2. applySessionInputs: при process и commitFiles ставит commitFilesReader с обрезанным корнем; иначе не ставит 11ms
AssertionError: expected [ [ 'f:/AI/Proj/', 'abc1234' ] ] to deeply equal [ [ 'f:/AI/Proj', 'abc1234' ] ]
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
--- tail ---
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  542ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/commits956.test.ts > шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.2. applySessionInputs: при process и commitFiles ставит commitFilesReader с обрезанным корнем; иначе не ставит
AssertionError: expected [ [ 'f:/AI/Proj/', 'abc1234' ] ] to deeply equal [ [ 'f:/AI/Proj', 'abc1234' ] ]
- Expected
+ Received
  [
    [
-     "f:/AI/Proj",
+     "f:/AI/Proj/",
      "abc1234",
    ],
  ]
 ❯ src/analysis/commits956.test.ts:997:36
    995|       expect(typeof cfg.commitFilesReader, rawRoot).toBe('function');
    996|       expect(cfg.commitFilesReader!('abc1234')).toEqual({ message: 'm'…
    997|       expect(commitSpy.mock.calls).toEqual([[ROOT, 'abc1234']]);
       |                                    ^
    998|     }
    999| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
   Start at  06:36:57
   Duration  2.31s (transform 292ms, setup 0ms, collect 856ms, tests 954ms, environment 0ms, prepare 172ms)
```

### RUN-9226 — MUT-014 restored
- Время: 2026-11-27T05:37:00.452Z · длительность 3.2s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9226.log` (sha256 1e20a5a912ca5b86)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.test.ts (20 tests) 750ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  372ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  06:37:01
   Duration  2.07s (transform 293ms, setup 0ms, collect 837ms, tests 750ms, environment 0ms, prepare 122ms)
```

### MUT-014 — итог: auditCli: untrimmed root passed to commitFiles
- HEAD: `e13f676`
- blob: `ee232c99f18b962518d05b69bcc5a08bc815a7ca`
- Файл: `src/analysis/auditCli.ts` (sha256: 0b0ab3388ec6325c08cf38077151c231761418f671accedaa4b0c6ffa9b8e1a6 · sha256 до/после: 0b0ab3388ec6 / 0b0ab3388ec6)
- Мутация: `readCommit.call(ruleReader, cleanRoot, hash)` → `readCommit.call(ruleReader, workspaceRoot, hash)`
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Прогоны: baseline RUN-9224 (exit 0) · mutant RUN-9225 (exit 1) · restored RUN-9226 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 20 failed)**

### MUT-015 — auditCli: commitFilesReader always returns null (начат)
### RUN-9227 — MUT-015 baseline
- Время: 2026-11-27T05:37:04.004Z · длительность 3.3s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9227.log` (sha256 407ce79b8227e6ec)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.test.ts (20 tests) 731ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  358ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  06:37:05
   Duration  2.11s (transform 311ms, setup 0ms, collect 904ms, tests 731ms, environment 0ms, prepare 122ms)
```

### RUN-9228 — MUT-015 mutant
- Время: 2026-11-27T05:37:07.400Z · длительность 3.1s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9228.log` (sha256 9790a724789e1541)

```text
   × шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.2. applySessionInputs: при process и commitFiles ставит commitFilesReader с обрезанным корнем; иначе не ставит 16ms
   × шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4 191ms
AssertionError: expected null to deeply equal { message: 'm', files: [ 'src/a.ts' ] }
AssertionError: expected 1 to be 2 // Object.is equality
 Test Files  1 failed (1)
      Tests  2 failed | 18 passed (20)
--- tail ---
    994|       applySessionInputs(cfg, rawRoot, { autoRules: false, process: tr…
    995|       expect(typeof cfg.commitFilesReader, rawRoot).toBe('function');
    996|       expect(cfg.commitFilesReader!('abc1234')).toEqual({ message: 'm'…
       |                                                 ^
    997|       expect(commitSpy.mock.calls).toEqual([[ROOT, 'abc1234']]);
    998|     }
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/analysis/commits956.test.ts > шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4
AssertionError: expected 1 to be 2 // Object.is equality
- Expected
+ Received
- 2
+ 1
 ❯ src/analysis/commits956.test.ts:1091:22
    1089|     const res = runSteps('steps-builder.json', `[main ${builderHash}] …
    1090|     expect(res.err).toBe('');
    1091|     expect(res.code).toBe(2);
       |                      ^
    1092|     expect(getCheck(res.json.process, 'gate_tests').status).toBe('miss…
    1093|     expect(getCheck(res.json.process, 'gate_typecheck').status).toBe('…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 18 passed (20)
   Start at  06:37:08
   Duration  1.96s (transform 280ms, setup 0ms, collect 836ms, tests 700ms, environment 0ms, prepare 125ms)
```

### RUN-9229 — MUT-015 restored
- Время: 2026-11-27T05:37:10.623Z · длительность 3.3s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9229.log` (sha256 5ed881a5c8104d4c)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.test.ts (20 tests) 718ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  392ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  06:37:11
   Duration  2.03s (transform 282ms, setup 0ms, collect 877ms, tests 718ms, environment 0ms, prepare 156ms)
```

### MUT-015 — итог: auditCli: commitFilesReader always returns null
- HEAD: `e13f676`
- blob: `ee232c99f18b962518d05b69bcc5a08bc815a7ca`
- Файл: `src/analysis/auditCli.ts` (sha256: 0b0ab3388ec6325c08cf38077151c231761418f671accedaa4b0c6ffa9b8e1a6 · sha256 до/после: 0b0ab3388ec6 / 0b0ab3388ec6)
- Мутация: `readCommit.call(ruleReader, cleanRoot, hash)` → `null`
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Прогоны: baseline RUN-9227 (exit 0) · mutant RUN-9228 (exit 1) · restored RUN-9229 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 20 failed)**

### MUT-016 — auditCli: sets commitFilesReader when process off (начат)
### RUN-9230 — MUT-016 baseline
- Время: 2026-11-27T05:37:14.296Z · длительность 3.2s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9230.log` (sha256 f140b59f4bb6dcef)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.test.ts (20 tests) 691ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  389ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  06:37:15
   Duration  1.92s (transform 251ms, setup 0ms, collect 758ms, tests 691ms, environment 0ms, prepare 136ms)
```

### RUN-9231 — MUT-016 mutant
- Время: 2026-11-27T05:37:17.536Z · длительность 3.0s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9231.log` (sha256 8e110e591b617316)

```text
   × шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.2. applySessionInputs: при process и commitFiles ставит commitFilesReader с обрезанным корнем; иначе не ставит 8ms
AssertionError: expected [Function] to be undefined
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
--- tail ---
   ✓ шаг 9.56: collectSessionCommits и buildAuditPacket (§5.1.7, §5.1.8) > 8.1. buildAuditPacket: читатель вызывается по одному разу на коммит по порядку только при processChecks: true; без читателя — как до шага 3ms
   ✓ шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.1. ruleReaderFromFiles: с коммитами — по хешу, копия, null/нет хеша → null, любой корень; без коммитов — метода нет 1ms
   × шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.2. applySessionInputs: при process и commitFiles ставит commitFilesReader с обрезанным корнем; иначе не ставит 8ms
     → expected [Function] to be undefined
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4 187ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  391ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/commits956.test.ts > шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.2. applySessionInputs: при process и commitFiles ставит commitFilesReader с обрезанным корнем; иначе не ставит
AssertionError: expected [Function] to be undefined
- Expected: 
undefined
+ Received: 
[Function anonymous]
 ❯ src/analysis/commits956.test.ts:1002:45
    1000|     const cfgProcessOff: AuditConfig = { workspaceRoot: ROOT, processC…
    1001|     applySessionInputs(cfgProcessOff, ROOT, { autoRules: false, proces…
    1002|     expect(cfgProcessOff.commitFilesReader).toBeUndefined();
       |                                             ^
    1003| 
    1004|     const cfgNoMethod: AuditConfig = { workspaceRoot: ROOT, processChe…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
   Start at  06:37:18
   Duration  1.93s (transform 293ms, setup 0ms, collect 816ms, tests 697ms, environment 0ms, prepare 135ms)
```

### RUN-9232 — MUT-016 restored
- Время: 2026-11-27T05:37:20.639Z · длительность 3.0s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9232.log` (sha256 c350451e510fd425)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.test.ts (20 tests) 719ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  411ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  06:37:21
   Duration  1.86s (transform 255ms, setup 0ms, collect 744ms, tests 719ms, environment 0ms, prepare 122ms)
```

### MUT-016 — итог: auditCli: sets commitFilesReader when process off
- HEAD: `e13f676`
- blob: `ee232c99f18b962518d05b69bcc5a08bc815a7ca`
- Файл: `src/analysis/auditCli.ts` (sha256: 0b0ab3388ec6325c08cf38077151c231761418f671accedaa4b0c6ffa9b8e1a6 · sha256 до/после: 0b0ab3388ec6 / 0b0ab3388ec6)
- Мутация: `if (options.process && ruleReader !== null)` → `if (ruleReader !== null)`
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Прогоны: baseline RUN-9230 (exit 0) · mutant RUN-9231 (exit 1) · restored RUN-9232 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 20 failed)**

### MUT-017 — aoi_audit: missing NUL separator in git show (начат)
### RUN-9233 — MUT-017 baseline
- Время: 2026-11-27T05:37:23.945Z · длительность 3.0s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9233.log` (sha256 b1329e429d1e1df1)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.test.ts (20 tests) 705ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  400ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  06:37:24
   Duration  1.83s (transform 248ms, setup 0ms, collect 726ms, tests 705ms, environment 0ms, prepare 152ms)
```

### RUN-9234 — MUT-017 mutant
- Время: 2026-11-27T05:37:27.057Z · длительность 3.0s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9234.log` (sha256 8b4468c3a77c8165)

```text
   × шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4 217ms
AssertionError: expected 1 to be 2 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
--- tail ---
   ✓ шаг 9.56: collectSessionCommits и buildAuditPacket (§5.1.7, §5.1.8) > 8.1. buildAuditPacket: читатель вызывается по одному разу на коммит по порядку только при processChecks: true; без читателя — как до шага 2ms
   ✓ шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.1. ruleReaderFromFiles: с коммитами — по хешу, копия, null/нет хеша → null, любой корень; без коммитов — метода нет 1ms
   ✓ шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.2. applySessionInputs: при process и commitFiles ставит commitFilesReader с обрезанным корнем; иначе не ставит 2ms
   × шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4 217ms
     → expected 1 to be 2 // Object.is equality
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  399ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/commits956.test.ts > шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4
AssertionError: expected 1 to be 2 // Object.is equality
- Expected
+ Received
- 2
+ 1
 ❯ src/analysis/commits956.test.ts:1091:22
    1089|     const res = runSteps('steps-builder.json', `[main ${builderHash}] …
    1090|     expect(res.err).toBe('');
    1091|     expect(res.code).toBe(2);
       |                      ^
    1092|     expect(getCheck(res.json.process, 'gate_tests').status).toBe('miss…
    1093|     expect(getCheck(res.json.process, 'gate_typecheck').status).toBe('…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
   Start at  06:37:28
   Duration  1.81s (transform 252ms, setup 0ms, collect 749ms, tests 730ms, environment 0ms, prepare 103ms)
```

### RUN-9235 — MUT-017 restored
- Время: 2026-11-27T05:37:30.095Z · длительность 3.6s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9235.log` (sha256 05813cc0420df98d)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.test.ts (20 tests) 755ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  432ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  06:37:31
   Duration  2.39s (transform 344ms, setup 0ms, collect 977ms, tests 755ms, environment 0ms, prepare 117ms)
```

### MUT-017 — итог: aoi_audit: missing NUL separator in git show
- HEAD: `e13f676`
- blob: `3052264a7fa796e4c176b2a14c6bfe617df0d535`
- Файл: `scripts/aoi_audit.mjs` (sha256: b1a080bb8b9d4e97f620021e8b9a7833797aefedf422f93e40e99b4f514edd04 · sha256 до/после: b1a080bb8b9d / b1a080bb8b9d)
- Мутация: `'--format=%B%x00'` → `'--format=%B'`
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Прогоны: baseline RUN-9233 (exit 0) · mutant RUN-9234 (exit 1) · restored RUN-9235 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 20 failed)**

### MUT-018 — aoi_audit: no file names from git show (начат)
### RUN-9236 — MUT-018 baseline
- Время: 2026-11-27T05:37:34.013Z · длительность 3.3s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9236.log` (sha256 46d9f3a407abc9bc)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.test.ts (20 tests) 784ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  432ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  06:37:35
   Duration  2.07s (transform 273ms, setup 0ms, collect 811ms, tests 784ms, environment 0ms, prepare 138ms)
```

### RUN-9237 — MUT-018 mutant
- Время: 2026-11-27T05:37:37.355Z · длительность 3.2s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9237.log` (sha256 5a9d93dcb8d73e7e)

```text
   × шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4 245ms
AssertionError: expected 1 to be 2 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
--- tail ---
   ✓ шаг 9.56: collectSessionCommits и buildAuditPacket (§5.1.7, §5.1.8) > 8.1. buildAuditPacket: читатель вызывается по одному разу на коммит по порядку только при processChecks: true; без читателя — как до шага 3ms
   ✓ шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.1. ruleReaderFromFiles: с коммитами — по хешу, копия, null/нет хеша → null, любой корень; без коммитов — метода нет 1ms
   ✓ шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.2. applySessionInputs: при process и commitFiles ставит commitFilesReader с обрезанным корнем; иначе не ставит 6ms
   × шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4 245ms
     → expected 1 to be 2 // Object.is equality
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  405ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/commits956.test.ts > шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4
AssertionError: expected 1 to be 2 // Object.is equality
- Expected
+ Received
- 2
+ 1
 ❯ src/analysis/commits956.test.ts:1091:22
    1089|     const res = runSteps('steps-builder.json', `[main ${builderHash}] …
    1090|     expect(res.err).toBe('');
    1091|     expect(res.code).toBe(2);
       |                      ^
    1092|     expect(getCheck(res.json.process, 'gate_tests').status).toBe('miss…
    1093|     expect(getCheck(res.json.process, 'gate_typecheck').status).toBe('…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
   Start at  06:37:38
   Duration  2.05s (transform 264ms, setup 0ms, collect 780ms, tests 795ms, environment 0ms, prepare 102ms)
```

### RUN-9238 — MUT-018 restored
- Время: 2026-11-27T05:37:40.643Z · длительность 3.2s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9238.log` (sha256 7c695b6ee896fde1)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.test.ts (20 tests) 683ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  388ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  06:37:41
   Duration  2.05s (transform 284ms, setup 0ms, collect 885ms, tests 683ms, environment 0ms, prepare 114ms)
```

### MUT-018 — итог: aoi_audit: no file names from git show
- HEAD: `e13f676`
- blob: `3052264a7fa796e4c176b2a14c6bfe617df0d535`
- Файл: `scripts/aoi_audit.mjs` (sha256: b1a080bb8b9d4e97f620021e8b9a7833797aefedf422f93e40e99b4f514edd04 · sha256 до/после: b1a080bb8b9d / b1a080bb8b9d)
- Мутация: `'--name-only'` → `'--no-patch'`
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Прогоны: baseline RUN-9236 (exit 0) · mutant RUN-9237 (exit 1) · restored RUN-9238 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 20 failed)**

### MUT-019 — aoi_audit: drops commit message (начат)
### RUN-9239 — MUT-019 baseline
- Время: 2026-11-27T05:37:44.193Z · длительность 3.2s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9239.log` (sha256 aedf2af3c57f3ca4)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.test.ts (20 tests) 721ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  402ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  06:37:45
   Duration  2.01s (transform 345ms, setup 0ms, collect 909ms, tests 721ms, environment 0ms, prepare 111ms)
```

### RUN-9240 — MUT-019 mutant
- Время: 2026-11-27T05:37:47.513Z · длительность 3.0s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9240.log` (sha256 5186b7f0e60bc2b6)

```text
   × шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na 242ms
AssertionError: tester gate_typecheck: expected 'missing' to be 'na' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
--- tail ---
   ✓ шаг 9.56: правила проекта, hash_check и processAvailable (§5.1.6) > 6.3. Без scripts/evidence.mjs (processAvailable: false) — все пункты na даже при коммитах кода 1ms
   ✓ шаг 9.56: collectSessionCommits и buildAuditPacket (§5.1.7, §5.1.8) > 7.1. collectSessionCommits: run_command и command_status (из результата и вызова), другие инструменты нет, ANSI, ветка, дедуп, сортировка по idx, равенство packet.commits 5ms
   ✓ шаг 9.56: collectSessionCommits и buildAuditPacket (§5.1.7, §5.1.8) > 8.1. buildAuditPacket: читатель вызывается по одному разу на коммит по порядку только при processChecks: true; без читателя — как до шага 2ms
   ✓ шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.1. ruleReaderFromFiles: с коммитами — по хешу, копия, null/нет хеша → null, любой корень; без коммитов — метода нет 1ms
   ✓ шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.2. applySessionInputs: при process и commitFiles ставит commitFilesReader с обрезанным корнем; иначе не ставит 2ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4 213ms
   × шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na 242ms
     → tester gate_typecheck: expected 'missing' to be 'na' // Object.is equality
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/commits956.test.ts > шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na
AssertionError: tester gate_typecheck: expected 'missing' to be 'na' // Object.is equality
Expected: "na"
Received: "missing"
 ❯ src/analysis/commits956.test.ts:1115:75
    1113|       'verify_task',
    1114|     ] as const) {
    1115|       expect(getCheck(testerRes.json.process, id).status, `tester ${id…
       |                                                                           ^
    1116|     }
    1117| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
   Start at  06:37:48
   Duration  1.87s (transform 331ms, setup 0ms, collect 888ms, tests 585ms, environment 0ms, prepare 143ms)
```

### RUN-9241 — MUT-019 restored
- Время: 2026-11-27T05:37:50.629Z · длительность 3.2s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9241.log` (sha256 453edf89ed12e173)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.test.ts (20 tests) 719ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  409ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  06:37:51
   Duration  2.10s (transform 306ms, setup 0ms, collect 805ms, tests 719ms, environment 0ms, prepare 266ms)
```

### MUT-019 — итог: aoi_audit: drops commit message
- HEAD: `e13f676`
- blob: `3052264a7fa796e4c176b2a14c6bfe617df0d535`
- Файл: `scripts/aoi_audit.mjs` (sha256: b1a080bb8b9d4e97f620021e8b9a7833797aefedf422f93e40e99b4f514edd04 · sha256 до/после: b1a080bb8b9d / b1a080bb8b9d)
- Мутация: `const message = res.stdout.slice(0, sepIdx);` → `const message = '';`
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Прогоны: baseline RUN-9239 (exit 0) · mutant RUN-9240 (exit 1) · restored RUN-9241 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 20 failed)**

### MUT-020 — aoi_audit: inverted git status check (начат)
### RUN-9242 — MUT-020 baseline
- Время: 2026-11-27T05:37:54.129Z · длительность 2.9s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9242.log` (sha256 2c3526597eef4a6d)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.test.ts (20 tests) 645ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  356ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  06:37:55
   Duration  1.83s (transform 249ms, setup 0ms, collect 753ms, tests 645ms, environment 0ms, prepare 130ms)
```

### RUN-9243 — MUT-020 mutant
- Время: 2026-11-27T05:37:57.143Z · длительность 3.1s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9243.log` (sha256 20d9dc55251a54f0)

```text
   × шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4 225ms
AssertionError: expected 1 to be 2 // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
--- tail ---
   ✓ шаг 9.56: collectSessionCommits и buildAuditPacket (§5.1.7, §5.1.8) > 8.1. buildAuditPacket: читатель вызывается по одному разу на коммит по порядку только при processChecks: true; без читателя — как до шага 3ms
   ✓ шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.1. ruleReaderFromFiles: с коммитами — по хешу, копия, null/нет хеша → null, любой корень; без коммитов — метода нет 1ms
   ✓ шаг 9.56: applySessionInputs и ruleReaderFromFiles (§5.1.9) > 9.2. applySessionInputs: при process и commitFiles ставит commitFilesReader с обрезанным корнем; иначе не ставит 2ms
   × шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4 225ms
     → expected 1 to be 2 // Object.is equality
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  462ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/commits956.test.ts > шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.1. Коммит Role: builder с src/a.ts → полный прогон missing и мутации src/a.ts: 0 из 4
AssertionError: expected 1 to be 2 // Object.is equality
- Expected
+ Received
- 2
+ 1
 ❯ src/analysis/commits956.test.ts:1091:22
    1089|     const res = runSteps('steps-builder.json', `[main ${builderHash}] …
    1090|     expect(res.err).toBe('');
    1091|     expect(res.code).toBe(2);
       |                      ^
    1092|     expect(getCheck(res.json.process, 'gate_tests').status).toBe('miss…
    1093|     expect(getCheck(res.json.process, 'gate_typecheck').status).toBe('…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
   Start at  06:37:58
   Duration  2.01s (transform 243ms, setup 0ms, collect 743ms, tests 808ms, environment 0ms, prepare 136ms)
```

### RUN-9244 — MUT-020 restored
- Время: 2026-11-27T05:38:00.338Z · длительность 3.2s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9244.log` (sha256 17f2429afea9c2c9)

```text
 Test Files  1 passed (1)
      Tests  20 passed (20)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/commits956.test.ts
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/analysis/commits956.test.ts (20 tests) 743ms
   ✓ шаг 9.56: CLI end-to-end scripts/aoi_audit.mjs (§5.1.10) > 10.2. Коммит Role: tester и несуществующий хеш → гейты и мутации na  419ms
 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  06:38:01
   Duration  1.98s (transform 241ms, setup 0ms, collect 739ms, tests 743ms, environment 0ms, prepare 175ms)
```

### MUT-020 — итог: aoi_audit: inverted git status check
- HEAD: `e13f676`
- blob: `3052264a7fa796e4c176b2a14c6bfe617df0d535`
- Файл: `scripts/aoi_audit.mjs` (sha256: b1a080bb8b9d4e97f620021e8b9a7833797aefedf422f93e40e99b4f514edd04 · sha256 до/после: b1a080bb8b9d / b1a080bb8b9d)
- Мутация: `if (res.error || res.status !== 0 || typeof res.stdout !== 'string')` → `if (res.error || res.status === 0 || typeof res.stdout !== 'string')`
- Команда: `npm test -- --run src/analysis/commits956.test.ts`
- Прогоны: baseline RUN-9242 (exit 0) · mutant RUN-9243 (exit 1) · restored RUN-9244 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 20 failed)**

### MUT-021 — ipcClient: wrong IPC command name (начат)
### RUN-9245 — MUT-021 baseline
- Время: 2026-11-27T05:38:03.915Z · длительность 5.3s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9245.log` (sha256 1953d5615183030e)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1808ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W1: для 75424907 loadCommitFiles вызван ровно один раз с корнем и тремя хешами 3d583b5, 51645a9, 79166ad  304ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  997ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:38:05
   Duration  4.08s (transform 478ms, setup 0ms, collect 866ms, tests 1.81s, environment 920ms, prepare 123ms)
```

### RUN-9246 — MUT-021 mutant
- Время: 2026-11-27T05:38:09.352Z · длительность 5.4s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9246.log` (sha256 c56cf9429c7fd5f0)

```text
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I1: loadCommitFiles вызывает команду read_commit_files с { root, hashes: [...hashes] } и возвращает ответ 13ms
AssertionError: expected { home_dir: 'C:\Users\Admin', …(2) } to deeply equal [ null, null ]
 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
--- tail ---
name: custom-slash-commands
description: Placement rules for custom slash commands and skills in global user configuration
trigger: always_on
---
[Демо AOI: содержимое файла правил или навыка скрыто]",
    },
    {
      "path": "C:\\Users\\Admin/.gemini/GEMINI.md",
      "text": "[Демо AOI: содержимое файла правил или навыка скрыто]",
    },
  ],
  "home_dir": "C:\\Users\\Admin",
}
 ❯ src/components/audit/auditWindow956.test.tsx:339:5
    337| 
    338|     const frozenHashes = Object.freeze(['3d583b5', '51645a9']);
    339|     await expect(realLoadCommitFiles(ROOT_AG, frozenHashes)).resolves.…
       |     ^
    340|     expect(calls).toEqual([
    341|       ['read_commit_files', { root: ROOT_AG, hashes: ['3d583b5', '5164…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
   Start at  06:38:10
   Duration  4.19s (transform 494ms, setup 0ms, collect 860ms, tests 1.74s, environment 1.01s, prepare 201ms)
```

### RUN-9247 — MUT-021 restored
- Время: 2026-11-27T05:38:14.871Z · длительность 5.3s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9247.log` (sha256 c7b31a0a751c78f4)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1708ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  925ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:38:15
   Duration  4.16s (transform 499ms, setup 0ms, collect 887ms, tests 1.71s, environment 1.05s, prepare 139ms)
```

### MUT-021 — итог: ipcClient: wrong IPC command name
- HEAD: `e13f676`
- blob: `9ffce8dee8d52b447f106f760fc1c1648088478e`
- Файл: `src/services/ipcClient.ts` (sha256: cf42f5d5c9e1daf452f9c4c00547d1c576d16d9b48aafb9b94475b05a1b1244f · sha256 до/после: cf42f5d5c9e1 / cf42f5d5c9e1)
- Мутация: `'read_commit_files'` → `'read_project_rules'`
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Прогоны: baseline RUN-9245 (exit 0) · mutant RUN-9246 (exit 1) · restored RUN-9247 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 11 failed)**

### MUT-022 — ipcClient: empty hashes sent to IPC (начат)
### RUN-9248 — MUT-022 baseline
- Время: 2026-11-27T05:38:20.559Z · длительность 5.2s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9248.log` (sha256 a09fd7b0dce3ee9e)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1699ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  937ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:38:21
   Duration  4.03s (transform 491ms, setup 0ms, collect 881ms, tests 1.70s, environment 968ms, prepare 138ms)
```

### RUN-9249 — MUT-022 mutant
- Время: 2026-11-27T05:38:25.887Z · длительность 5.0s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9249.log` (sha256 e251ab7dec0941db)

```text
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I1: loadCommitFiles вызывает команду read_commit_files с { root, hashes: [...hashes] } и возвращает ответ 11ms
AssertionError: expected [] to deeply equal [ null, null ]
 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
--- tail ---
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I1: loadCommitFiles вызывает команду read_commit_files с { root, hashes: [...hashes] } и возвращает ответ 11ms
     → expected [] to deeply equal [ null, null ]
   ✓ шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I2: loadCommitFiles преобразует ошибки IPC через normalizeIpcError в IpcCommandError 1ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/audit/auditWindow956.test.tsx > шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I1: loadCommitFiles вызывает команду read_commit_files с { root, hashes: [...hashes] } и возвращает ответ
AssertionError: expected [] to deeply equal [ null, null ]
- Expected
+ Received
- [
-   null,
-   null,
- ]
+ []
 ❯ src/components/audit/auditWindow956.test.tsx:339:5
    337| 
    338|     const frozenHashes = Object.freeze(['3d583b5', '51645a9']);
    339|     await expect(realLoadCommitFiles(ROOT_AG, frozenHashes)).resolves.…
       |     ^
    340|     expect(calls).toEqual([
    341|       ['read_commit_files', { root: ROOT_AG, hashes: ['3d583b5', '5164…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
   Start at  06:38:26
   Duration  3.86s (transform 453ms, setup 0ms, collect 828ms, tests 1.76s, environment 899ms, prepare 119ms)
```

### RUN-9250 — MUT-022 restored
- Время: 2026-11-27T05:38:30.985Z · длительность 5.2s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9250.log` (sha256 6eb1c2ceaf2f4ab5)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1730ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  974ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:38:31
   Duration  4.02s (transform 489ms, setup 0ms, collect 874ms, tests 1.73s, environment 875ms, prepare 144ms)
```

### MUT-022 — итог: ipcClient: empty hashes sent to IPC
- HEAD: `e13f676`
- blob: `9ffce8dee8d52b447f106f760fc1c1648088478e`
- Файл: `src/services/ipcClient.ts` (sha256: cf42f5d5c9e1daf452f9c4c00547d1c576d16d9b48aafb9b94475b05a1b1244f · sha256 до/после: cf42f5d5c9e1 / cf42f5d5c9e1)
- Мутация: `hashes: [...hashes],` → `hashes: [],`
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Прогоны: baseline RUN-9248 (exit 0) · mutant RUN-9249 (exit 1) · restored RUN-9250 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 11 failed)**

### MUT-023 — ipcClient: drops raw string IPC error message (начат)
### RUN-9251 — MUT-023 baseline
- Время: 2026-11-27T05:38:36.450Z · длительность 5.7s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9251.log` (sha256 852e7fff328fac32)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1773ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  997ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:38:38
   Duration  3.95s (transform 459ms, setup 0ms, collect 832ms, tests 1.77s, environment 955ms, prepare 108ms)
npm notice
npm notice New major version of npm available! 11.19.0 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

### RUN-9252 — MUT-023 mutant
- Время: 2026-11-27T05:38:42.303Z · длительность 6.5s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9252.log` (sha256 929191928cd3fb31)

```text
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I2: loadCommitFiles преобразует ошибки IPC через normalizeIpcError в IpcCommandError 7ms
AssertionError: expected '' to be 'raw ipc failure' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
--- tail ---
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W6: пока коммиты читаются (правила уже пришли) — «Читаю правила проекта…», вердикта нет; после ответа вердикт появляется 98ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W7: поздний ответ или ошибка loadCommitFiles старого корня не перетирают новый корень 92ms
   ✓ шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D1: demoBackend read_commit_files → null на каждый хеш, пустой массив → [] 6ms
   ✓ шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D2: demoBackend read_commit_files с не-массивом строк в hashes → ошибка demo_commits 5ms
   ✓ шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I1: loadCommitFiles вызывает команду read_commit_files с { root, hashes: [...hashes] } и возвращает ответ 7ms
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I2: loadCommitFiles преобразует ошибки IPC через normalizeIpcError в IpcCommandError 7ms
     → expected '' to be 'raw ipc failure' // Object.is equality
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/audit/auditWindow956.test.tsx > шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I2: loadCommitFiles преобразует ошибки IPC через normalizeIpcError в IpcCommandError
AssertionError: expected '' to be 'raw ipc failure' // Object.is equality
- Expected
+ Received
- raw ipc failure
 ❯ src/components/audit/auditWindow956.test.tsx:380:70
    378|     expect(rawErr).toBeInstanceOf(IpcCommandError);
    379|     expect((rawErr as InstanceType<typeof IpcCommandError>).code).toBe…
    380|     expect((rawErr as InstanceType<typeof IpcCommandError>).message).t…
       |                                                                      ^
    381|   });
    382| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
   Start at  06:38:43
   Duration  5.04s (transform 613ms, setup 0ms, collect 1.14s, tests 2.19s, environment 1.13s, prepare 114ms)
```

### RUN-9253 — MUT-023 restored
- Время: 2026-11-27T05:38:48.915Z · длительность 5.5s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9253.log` (sha256 bffba18ae4416a43)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1769ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  1055ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:38:49
   Duration  4.34s (transform 468ms, setup 0ms, collect 822ms, tests 1.77s, environment 1.31s, prepare 115ms)
```

### MUT-023 — итог: ipcClient: drops raw string IPC error message
- HEAD: `e13f676`
- blob: `9ffce8dee8d52b447f106f760fc1c1648088478e`
- Файл: `src/services/ipcClient.ts` (sha256: cf42f5d5c9e1daf452f9c4c00547d1c576d16d9b48aafb9b94475b05a1b1244f · sha256 до/после: cf42f5d5c9e1 / cf42f5d5c9e1)
- Мутация: `return new IpcCommandError(err, null);` → `return new IpcCommandError('', null);`
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Прогоны: baseline RUN-9251 (exit 0) · mutant RUN-9252 (exit 1) · restored RUN-9253 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 11 failed)**

### MUT-024 — ipcClient: drops structured IPC error code (начат)
### RUN-9254 — MUT-024 baseline
- Время: 2026-11-27T05:38:54.753Z · длительность 5.3s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9254.log` (sha256 e092bccf778573c6)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1665ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  874ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:38:55
   Duration  4.08s (transform 487ms, setup 0ms, collect 869ms, tests 1.66s, environment 1.01s, prepare 130ms)
```

### RUN-9255 — MUT-024 mutant
- Время: 2026-11-27T05:39:00.111Z · длительность 4.9s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9255.log` (sha256 a1b6f9a76daf5e88)

```text
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I2: loadCommitFiles преобразует ошибки IPC через normalizeIpcError в IpcCommandError 5ms
AssertionError: expected null to be 'invalid_argument' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
--- tail ---
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W7: поздний ответ или ошибка loadCommitFiles старого корня не перетирают новый корень 77ms
   ✓ шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D1: demoBackend read_commit_files → null на каждый хеш, пустой массив → [] 4ms
   ✓ шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D2: demoBackend read_commit_files с не-массивом строк в hashes → ошибка demo_commits 6ms
   ✓ шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I1: loadCommitFiles вызывает команду read_commit_files с { root, hashes: [...hashes] } и возвращает ответ 6ms
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I2: loadCommitFiles преобразует ошибки IPC через normalizeIpcError в IpcCommandError 5ms
     → expected null to be 'invalid_argument' // Object.is equality
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/audit/auditWindow956.test.tsx > шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I2: loadCommitFiles преобразует ошибки IPC через normalizeIpcError в IpcCommandError
AssertionError: expected null to be 'invalid_argument' // Object.is equality
- Expected: 
"invalid_argument"
+ Received: 
null
 ❯ src/components/audit/auditWindow956.test.tsx:368:74
    366|     const structuredErr = await realLoadCommitFiles(ROOT_AG, ['bad']).…
    367|     expect(structuredErr).toBeInstanceOf(IpcCommandError);
    368|     expect((structuredErr as InstanceType<typeof IpcCommandError>).cod…
       |                                                                          ^
    369|     expect((structuredErr as InstanceType<typeof IpcCommandError>).mes…
    370|       'не хеш коммита: «bad»',
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
   Start at  06:39:01
   Duration  3.78s (transform 474ms, setup 0ms, collect 841ms, tests 1.69s, environment 882ms, prepare 111ms)
```

### RUN-9256 — MUT-024 restored
- Время: 2026-11-27T05:39:05.057Z · длительность 5.4s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9256.log` (sha256 86efb6d31a4156b4)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1750ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  969ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:39:06
   Duration  4.19s (transform 505ms, setup 0ms, collect 889ms, tests 1.75s, environment 925ms, prepare 154ms)
```

### MUT-024 — итог: ipcClient: drops structured IPC error code
- HEAD: `e13f676`
- blob: `9ffce8dee8d52b447f106f760fc1c1648088478e`
- Файл: `src/services/ipcClient.ts` (sha256: cf42f5d5c9e1daf452f9c4c00547d1c576d16d9b48aafb9b94475b05a1b1244f · sha256 до/после: cf42f5d5c9e1 / cf42f5d5c9e1)
- Мутация: `return new IpcCommandError((err as { message: string }).message, code);` → `return new IpcCommandError((err as { message: string }).message, null);`
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Прогоны: baseline RUN-9254 (exit 0) · mutant RUN-9255 (exit 1) · restored RUN-9256 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 11 failed)**

### MUT-025 — useAuditState: skips commit response length check (начат)
### RUN-9257 — MUT-025 baseline
- Время: 2026-11-27T05:39:10.896Z · длительность 5.0s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9257.log` (sha256 d92acd096e90ca53)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1626ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  900ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:39:11
   Duration  3.67s (transform 447ms, setup 0ms, collect 803ms, tests 1.63s, environment 818ms, prepare 150ms)
```

### RUN-9258 — MUT-025 mutant
- Время: 2026-11-27T05:39:15.954Z · длительность 5.2s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9258.log` (sha256 e21fd7903620d5e1)

```text
   × шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files» 712ms
 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
--- tail ---
              Корень проекта
              <input
                type="text"
                value="f:/AI/Antigravity"
              />
            </label>
            <label>
              <input
                type...
 ❯ Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/components/audit/auditWindow956.test.tsx:219:21
    217|       commitsMock.mockResolvedValue(tc.value as never);
    218|       await openAudit(sessionByPrefix('75424907'));
    219|       expect(screen.getByRole('alert').textContent, tc.label).toBe(
       |                     ^
    220|         'Файлы правил проекта не прочитаны: неверный ответ read_commit…
    221|       );
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
   Start at  06:39:17
   Duration  3.89s (transform 484ms, setup 0ms, collect 857ms, tests 1.52s, environment 969ms, prepare 122ms)
```

### RUN-9259 — MUT-025 restored
- Время: 2026-11-27T05:39:21.248Z · длительность 6.1s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9259.log` (sha256 3ce4a3f9b80edb9b)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1887ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W1: для 75424907 loadCommitFiles вызван ровно один раз с корнем и тремя хешами 3d583b5, 51645a9, 79166ad  358ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  940ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:39:22
   Duration  4.60s (transform 684ms, setup 0ms, collect 1.15s, tests 1.89s, environment 973ms, prepare 176ms)
```

### MUT-025 — итог: useAuditState: skips commit response length check
- HEAD: `e13f676`
- blob: `68a8609a8191ebd9b5d36e95b06a7ae15465d810`
- Файл: `src/components/audit/useAuditState.ts` (sha256: bdc4def53d247dac4a33da7d334b71c4655fb565c78021102dae5bd99da5f078 · sha256 до/после: bdc4def53d24 / bdc4def53d24)
- Мутация: `if (!Array.isArray(value) || value.length !== hashes.length)` → `if (!Array.isArray(value))`
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Прогоны: baseline RUN-9257 (exit 0) · mutant RUN-9258 (exit 1) · restored RUN-9259 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 11 failed)**

### MUT-026 — useAuditState: calls loadCommitFiles with no hashes (начат)
### RUN-9260 — MUT-026 baseline
- Время: 2026-11-27T05:39:27.723Z · длительность 5.2s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9260.log` (sha256 0367570f1d720013)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1781ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  984ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:39:28
   Duration  3.93s (transform 477ms, setup 0ms, collect 847ms, tests 1.78s, environment 840ms, prepare 121ms)
```

### RUN-9261 — MUT-026 mutant
- Время: 2026-11-27T05:39:33.058Z · длительность 5.4s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9261.log` (sha256 4e622a524fa78714)

```text
   × шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W2: у сессии без коммитов (7363ff4a) и в AuditPanel без сессии loadCommitFiles не вызывается 85ms
AssertionError: expected "spy" to not be called at all, but actually been called 1 times
 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
--- tail ---
   ✓ шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D2: demoBackend read_commit_files с не-массивом строк в hashes → ошибка demo_commits 4ms
   ✓ шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I1: loadCommitFiles вызывает команду read_commit_files с { root, hashes: [...hashes] } и возвращает ответ 5ms
   ✓ шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I2: loadCommitFiles преобразует ошибки IPC через normalizeIpcError в IpcCommandError 1ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/audit/auditWindow956.test.tsx > шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W2: у сессии без коммитов (7363ff4a) и в AuditPanel без сессии loadCommitFiles не вызывается
AssertionError: expected "spy" to not be called at all, but actually been called 1 times
Received: 
  1st spy call:
    Array [
      "f:/AI/Antigravity",
      Array [],
    ]
Number of calls: 1
 ❯ src/components/audit/auditWindow956.test.tsx:117:29
    115|     await openAudit(sessionByPrefix('7363ff4a'));
    116|     expect(rulesMock.mock.calls).toEqual([[ROOT_AG]]);
    117|     expect(commitsMock).not.toHaveBeenCalled();
       |                             ^
    118| 
    119|     cleanup();
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
   Start at  06:39:34
   Duration  4.19s (transform 504ms, setup 0ms, collect 895ms, tests 1.81s, environment 952ms, prepare 150ms)
```

### RUN-9262 — MUT-026 restored
- Время: 2026-11-27T05:39:38.557Z · длительность 5.8s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9262.log` (sha256 641ea90721403b42)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 2126ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W1: для 75424907 loadCommitFiles вызван ровно один раз с корнем и тремя хешами 3d583b5, 51645a9, 79166ad  409ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  1131ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:39:39
   Duration  4.59s (transform 546ms, setup 0ms, collect 957ms, tests 2.13s, environment 1.04s, prepare 133ms)
```

### MUT-026 — итог: useAuditState: calls loadCommitFiles with no hashes
- HEAD: `e13f676`
- blob: `68a8609a8191ebd9b5d36e95b06a7ae15465d810`
- Файл: `src/components/audit/useAuditState.ts` (sha256: bdc4def53d247dac4a33da7d334b71c4655fb565c78021102dae5bd99da5f078 · sha256 до/после: bdc4def53d24 / bdc4def53d24)
- Мутация: `commitHashes.length > 0
        ? Promise.resolve().then(() => loadCommitFiles(trimmedRoot, commitHashes))` → `true
        ? Promise.resolve().then(() => loadCommitFiles(trimmedRoot, commitHashes))`
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Прогоны: baseline RUN-9260 (exit 0) · mutant RUN-9261 (exit 1) · restored RUN-9262 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 11 failed)**

### MUT-027 — useAuditState: skips commit hash match check (начат)
### RUN-9263 — MUT-027 baseline
- Время: 2026-11-27T05:39:44.765Z · длительность 5.6s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9263.log` (sha256 239d05b7bb54a437)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1695ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  989ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:39:46
   Duration  4.17s (transform 493ms, setup 0ms, collect 877ms, tests 1.69s, environment 970ms, prepare 154ms)
```

### RUN-9264 — MUT-027 mutant
- Время: 2026-11-27T05:39:50.489Z · длительность 5.0s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9264.log` (sha256 e8b2cf531e79d74a)

```text
   × шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files» 695ms
 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
--- tail ---
              Корень проекта
              <input
                type="text"
                value="f:/AI/Antigravity"
              />
            </label>
            <label>
              <input
                type...
 ❯ Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/components/audit/auditWindow956.test.tsx:219:21
    217|       commitsMock.mockResolvedValue(tc.value as never);
    218|       await openAudit(sessionByPrefix('75424907'));
    219|       expect(screen.getByRole('alert').textContent, tc.label).toBe(
       |                     ^
    220|         'Файлы правил проекта не прочитаны: неверный ответ read_commit…
    221|       );
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
   Start at  06:39:51
   Duration  3.78s (transform 485ms, setup 0ms, collect 844ms, tests 1.41s, environment 1.04s, prepare 105ms)
```

### RUN-9265 — MUT-027 restored
- Время: 2026-11-27T05:39:55.557Z · длительность 5.4s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9265.log` (sha256 10b006f4f3d1bce0)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1840ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  971ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:39:56
   Duration  4.13s (transform 486ms, setup 0ms, collect 860ms, tests 1.84s, environment 945ms, prepare 120ms)
```

### MUT-027 — итог: useAuditState: skips commit hash match check
- HEAD: `e13f676`
- blob: `68a8609a8191ebd9b5d36e95b06a7ae15465d810`
- Файл: `src/components/audit/useAuditState.ts` (sha256: bdc4def53d247dac4a33da7d334b71c4655fb565c78021102dae5bd99da5f078 · sha256 до/после: bdc4def53d24 / bdc4def53d24)
- Мутация: `obj.hash !== expectedHash ||` → `false ||`
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Прогоны: baseline RUN-9263 (exit 0) · mutant RUN-9264 (exit 1) · restored RUN-9265 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 11 failed)**

### MUT-028 — useAuditState: does not pass commits to ruleReaderFromFiles (начат)
### RUN-9266 — MUT-028 baseline
- Время: 2026-11-27T05:40:01.472Z · длительность 5.4s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9266.log` (sha256 7982be715b1facbb)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1879ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  1066ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:40:02
   Duration  4.16s (transform 476ms, setup 0ms, collect 838ms, tests 1.88s, environment 980ms, prepare 119ms)
```

### RUN-9267 — MUT-028 mutant
- Время: 2026-11-27T05:40:06.997Z · длительность 5.4s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9267.log` (sha256 800de4f0857fdc7c)

```text
   × шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W3: ответ с src-tauri/src/lib.rs у первого коммита меняет счёт = buildAuditPacket с тем же читателем 114ms
AssertionError: expected 'Вердикт: Предупреждения' to be 'Вердикт: Нарушения' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
--- tail ---
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  1059ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W5: ошибка loadCommitFiles (Error и не-Error) → сообщение с её текстом и вердикт без файлов правил 125ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W6: пока коммиты читаются (правила уже пришли) — «Читаю правила проекта…», вердикта нет; после ответа вердикт появляется 80ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W7: поздний ответ или ошибка loadCommitFiles старого корня не перетирают новый корень 106ms
   ✓ шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D1: demoBackend read_commit_files → null на каждый хеш, пустой массив → [] 4ms
   ✓ шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D2: demoBackend read_commit_files с не-массивом строк в hashes → ошибка demo_commits 4ms
   ✓ шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I1: loadCommitFiles вызывает команду read_commit_files с { root, hashes: [...hashes] } и возвращает ответ 6ms
   ✓ шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I2: loadCommitFiles преобразует ошибки IPC через normalizeIpcError в IpcCommandError 1ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/audit/auditWindow956.test.tsx > шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W3: ответ с src-tauri/src/lib.rs у первого коммита меняет счёт = buildAuditPacket с тем же читателем
AssertionError: expected 'Вердикт: Предупреждения' to be 'Вердикт: Нарушения' // Object.is equality
Expected: "Вердикт: Нарушения"
Received: "Вердикт: Предупреждения"
 ❯ src/components/audit/auditWindow956.test.tsx:172:36
    170| 
    171|     await openAudit(d75);
    172|     expect(verdict()!.textContent).toBe(`Вердикт: ${LABEL[expected.ver…
       |                                    ^
    173|     expect(verdict()!.getAttribute('data-verdict')).toBe(expected.verd…
    174|     expect(countsText()).toBe(
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
   Start at  06:40:07
   Duration  4.21s (transform 454ms, setup 0ms, collect 817ms, tests 1.89s, environment 940ms, prepare 116ms)
```

### RUN-9268 — MUT-028 restored
- Время: 2026-11-27T05:40:12.475Z · длительность 5.4s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9268.log` (sha256 1fab109de7a3f575)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1759ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  933ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:40:13
   Duration  4.19s (transform 499ms, setup 0ms, collect 869ms, tests 1.76s, environment 1.07s, prepare 116ms)
```

### MUT-028 — итог: useAuditState: does not pass commits to ruleReaderFromFiles
- HEAD: `e13f676`
- blob: `68a8609a8191ebd9b5d36e95b06a7ae15465d810`
- Файл: `src/components/audit/useAuditState.ts` (sha256: bdc4def53d247dac4a33da7d334b71c4655fb565c78021102dae5bd99da5f078 · sha256 до/после: bdc4def53d24 / bdc4def53d24)
- Мутация: `ruleReaderFromFiles(rulesFiles, rulesCommits)` → `ruleReaderFromFiles(rulesFiles, null)`
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Прогоны: baseline RUN-9266 (exit 0) · mutant RUN-9267 (exit 1) · restored RUN-9268 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 11 failed)**

### MUT-029 — demoBackend: read_commit_files case missing (начат)
### RUN-9269 — MUT-029 baseline
- Время: 2026-11-27T05:40:18.245Z · длительность 5.7s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9269.log` (sha256 a0fac4655ca39cc4)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1846ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  1030ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:40:19
   Duration  4.42s (transform 570ms, setup 0ms, collect 971ms, tests 1.85s, environment 1.10s, prepare 173ms)
```

### RUN-9270 — MUT-029 mutant
- Время: 2026-11-27T05:40:24.010Z · длительность 5.4s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9270.log` (sha256 191c6fce7dd6bfd1)

```text
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D1: demoBackend read_commit_files → null на каждый хеш, пустой массив → [] 5ms
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D2: demoBackend read_commit_files с не-массивом строк в hashes → ошибка demo_commits 9ms
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I1: loadCommitFiles вызывает команду read_commit_files с { root, hashes: [...hashes] } и возвращает ответ 8ms
AssertionError: {}: expected undefined to be 'demo_commits' // Object.is equality
AssertionError: promise rejected "IpcCommandError: Command read_commit_file… { code: null }" instead of resolving
 Test Files  1 failed (1)
      Tests  3 failed | 8 passed (11)
--- tail ---
    320|       expect(err.code, JSON.stringify(payload)).toBe('demo_commits');
       |                                                 ^
    321|       expect(typeof err.message, JSON.stringify(payload)).toBe('string…
    322|       expect((err.message as string).length, JSON.stringify(payload)).…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯
 FAIL  src/components/audit/auditWindow956.test.tsx > шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I1: loadCommitFiles вызывает команду read_commit_files с { root, hashes: [...hashes] } и возвращает ответ
AssertionError: promise rejected "IpcCommandError: Command read_commit_file… { code: null }" instead of resolving
 ❯ src/components/audit/auditWindow956.test.tsx:339:60
    337| 
    338|     const frozenHashes = Object.freeze(['3d583b5', '51645a9']);
    339|     await expect(realLoadCommitFiles(ROOT_AG, frozenHashes)).resolves.…
       |                                                            ^
    340|     expect(calls).toEqual([
    341|       ['read_commit_files', { root: ROOT_AG, hashes: ['3d583b5', '5164…
Caused by: IpcCommandError: Command read_commit_files not found
 ❯ normalizeIpcError src/services/ipcClient.ts:32:12
 ❯ loadCommitFiles src/services/ipcClient.ts:142:11
 ❯ src/components/audit/auditWindow956.test.tsx:339:5
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯
Serialized Error: { code: null }
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯
 Test Files  1 failed (1)
      Tests  3 failed | 8 passed (11)
   Start at  06:40:25
   Duration  4.27s (transform 532ms, setup 0ms, collect 950ms, tests 1.83s, environment 1.00s, prepare 141ms)
```

### RUN-9271 — MUT-029 restored
- Время: 2026-11-27T05:40:29.574Z · длительность 5.4s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9271.log` (sha256 dd4057a3108fec12)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1767ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  1008ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:40:30
   Duration  4.18s (transform 542ms, setup 0ms, collect 934ms, tests 1.77s, environment 1.01s, prepare 140ms)
```

### MUT-029 — итог: demoBackend: read_commit_files case missing
- HEAD: `e13f676`
- blob: `33406c6cb9a569db8a9ea6873e645e9070b0d492`
- Файл: `src/demo/demoBackend.ts` (sha256: fd54f5aa49a45a80fa66284f657eb19d87b53275a055274f621a93b8ad921265 · sha256 до/после: fd54f5aa49a4 / fd54f5aa49a4)
- Мутация: `case 'read_commit_files':` → `case 'read_commit_files_disabled':`
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Прогоны: baseline RUN-9269 (exit 0) · mutant RUN-9270 (exit 1) · restored RUN-9271 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 11 failed)**

### MUT-030 — demoBackend: skips string check for hashes elements (начат)
### RUN-9272 — MUT-030 baseline
- Время: 2026-11-27T05:40:35.345Z · длительность 6.1s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9272.log` (sha256 22d9b11cef302189)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 2493ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  1331ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:40:36
   Duration  4.80s (transform 474ms, setup 0ms, collect 847ms, tests 2.49s, environment 926ms, prepare 140ms)
```

### RUN-9273 — MUT-030 mutant
- Время: 2026-11-27T05:40:41.566Z · длительность 6.0s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9273.log` (sha256 ce412a725047e785)

```text
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D2: demoBackend read_commit_files с не-массивом строк в hashes → ошибка demo_commits 8ms
 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
--- tail ---
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  1065ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W5: ошибка loadCommitFiles (Error и не-Error) → сообщение с её текстом и вердикт без файлов правил 135ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W6: пока коммиты читаются (правила уже пришли) — «Читаю правила проекта…», вердикта нет; после ответа вердикт появляется 87ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W7: поздний ответ или ошибка loadCommitFiles старого корня не перетирают новый корень 89ms
   ✓ шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D1: demoBackend read_commit_files → null на каждый хеш, пустой массив → [] 5ms
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D2: demoBackend read_commit_files с не-массивом строк в hashes → ошибка demo_commits 8ms
     → ожидалась ошибка
   ✓ шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I1: loadCommitFiles вызывает команду read_commit_files с { root, hashes: [...hashes] } и возвращает ответ 5ms
   ✓ шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I2: loadCommitFiles преобразует ошибки IPC через normalizeIpcError в IpcCommandError 1ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/audit/auditWindow956.test.tsx > шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D2: demoBackend read_commit_files с не-массивом строк в hashes → ошибка demo_commits
Error: ожидалась ошибка
 ❯ caught src/components/audit/auditWindow956.test.tsx:93:9
     91|     return e;
     92|   }
     93|   throw new Error('ожидалась ошибка');
       |         ^
     94| };
     95| 
 ❯ src/components/audit/auditWindow956.test.tsx:316:19
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
   Start at  06:40:42
   Duration  4.67s (transform 589ms, setup 0ms, collect 1.05s, tests 1.87s, environment 1.21s, prepare 154ms)
```

### RUN-9274 — MUT-030 restored
- Время: 2026-11-27T05:40:47.622Z · длительность 5.6s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9274.log` (sha256 084fb86698182d23)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1670ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  907ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:40:48
   Duration  4.22s (transform 611ms, setup 0ms, collect 1.07s, tests 1.67s, environment 1.01s, prepare 145ms)
```

### MUT-030 — итог: demoBackend: skips string check for hashes elements
- HEAD: `e13f676`
- blob: `33406c6cb9a569db8a9ea6873e645e9070b0d492`
- Файл: `src/demo/demoBackend.ts` (sha256: fd54f5aa49a45a80fa66284f657eb19d87b53275a055274f621a93b8ad921265 · sha256 до/после: fd54f5aa49a4 / fd54f5aa49a4)
- Мутация: `!Array.isArray(hashes) || !hashes.every((h) => typeof h === 'string')` → `!Array.isArray(hashes)`
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Прогоны: baseline RUN-9272 (exit 0) · mutant RUN-9273 (exit 1) · restored RUN-9274 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 11 failed)**

### MUT-031 — demoBackend: wrong error code for bad hashes (начат)
### RUN-9275 — MUT-031 baseline
- Время: 2026-11-27T05:40:53.502Z · длительность 6.0s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9275.log` (sha256 4ecc02362caec660)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1905ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  1010ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:40:54
   Duration  4.41s (transform 520ms, setup 0ms, collect 917ms, tests 1.90s, environment 1.13s, prepare 147ms)
```

### RUN-9276 — MUT-031 mutant
- Время: 2026-11-27T05:40:59.574Z · длительность 5.4s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9276.log` (sha256 7c93d4a9fbb5e170)

```text
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D2: demoBackend read_commit_files с не-массивом строк в hashes → ошибка demo_commits 8ms
AssertionError: {}: expected 'demo_rules' to be 'demo_commits' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
--- tail ---
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W5: ошибка loadCommitFiles (Error и не-Error) → сообщение с её текстом и вердикт без файлов правил 120ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W6: пока коммиты читаются (правила уже пришли) — «Читаю правила проекта…», вердикта нет; после ответа вердикт появляется 65ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W7: поздний ответ или ошибка loadCommitFiles старого корня не перетирают новый корень 67ms
   ✓ шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D1: demoBackend read_commit_files → null на каждый хеш, пустой массив → [] 3ms
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D2: demoBackend read_commit_files с не-массивом строк в hashes → ошибка demo_commits 8ms
     → {}: expected 'demo_rules' to be 'demo_commits' // Object.is equality
   ✓ шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I1: loadCommitFiles вызывает команду read_commit_files с { root, hashes: [...hashes] } и возвращает ответ 5ms
   ✓ шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I2: loadCommitFiles преобразует ошибки IPC через normalizeIpcError в IpcCommandError 1ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/components/audit/auditWindow956.test.tsx > шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D2: demoBackend read_commit_files с не-массивом строк в hashes → ошибка demo_commits
AssertionError: {}: expected 'demo_rules' to be 'demo_commits' // Object.is equality
Expected: "demo_commits"
Received: "demo_rules"
 ❯ src/components/audit/auditWindow956.test.tsx:320:49
    318|         message?: unknown;
    319|       };
    320|       expect(err.code, JSON.stringify(payload)).toBe('demo_commits');
       |                                                 ^
    321|       expect(typeof err.message, JSON.stringify(payload)).toBe('string…
    322|       expect((err.message as string).length, JSON.stringify(payload)).…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
   Start at  06:41:00
   Duration  4.05s (transform 482ms, setup 0ms, collect 835ms, tests 1.71s, environment 1.01s, prepare 148ms)
```

### RUN-9277 — MUT-031 restored
- Время: 2026-11-27T05:41:05.061Z · длительность 4.8s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9277.log` (sha256 8fdae8030ad99894)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1674ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  931ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:41:06
   Duration  3.69s (transform 425ms, setup 0ms, collect 744ms, tests 1.67s, environment 861ms, prepare 117ms)
```

### MUT-031 — итог: demoBackend: wrong error code for bad hashes
- HEAD: `e13f676`
- blob: `33406c6cb9a569db8a9ea6873e645e9070b0d492`
- Файл: `src/demo/demoBackend.ts` (sha256: fd54f5aa49a45a80fa66284f657eb19d87b53275a055274f621a93b8ad921265 · sha256 до/после: fd54f5aa49a4 / fd54f5aa49a4)
- Мутация: `'demo_commits'` → `'demo_rules'`
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Прогоны: baseline RUN-9275 (exit 0) · mutant RUN-9276 (exit 1) · restored RUN-9277 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 11 failed)**

### MUT-032 — demoBackend: returns empty array instead of nulls (начат)
### RUN-9278 — MUT-032 baseline
- Время: 2026-11-27T05:41:10.188Z · длительность 5.9s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9278.log` (sha256 28abecd226676c9f)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1885ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  1079ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:41:11
   Duration  4.38s (transform 484ms, setup 0ms, collect 873ms, tests 1.88s, environment 1.04s, prepare 143ms)
```

### RUN-9279 — MUT-032 mutant
- Время: 2026-11-27T05:41:16.137Z · длительность 6.1s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9279.log` (sha256 d566cc8c3de34422)

```text
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > D1: demoBackend read_commit_files → null на каждый хеш, пустой массив → [] 14ms
   × шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I1: loadCommitFiles вызывает команду read_commit_files с { root, hashes: [...hashes] } и возвращает ответ 7ms
AssertionError: expected [] to deeply equal [ null, null, null ]
AssertionError: expected [] to deeply equal [ null, null ]
 Test Files  1 failed (1)
      Tests  2 failed | 9 passed (11)
--- tail ---
       |       ^
    301|     expect(backend('read_commit_files', { root: 'x:/any', hashes: [] }…
    302|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/components/audit/auditWindow956.test.tsx > шаг 9.56: demoBackend и loadCommitFiles через mockIPC (§5.1.12) > I1: loadCommitFiles вызывает команду read_commit_files с { root, hashes: [...hashes] } и возвращает ответ
AssertionError: expected [] to deeply equal [ null, null ]
- Expected
+ Received
- [
-   null,
-   null,
- ]
+ []
 ❯ src/components/audit/auditWindow956.test.tsx:339:5
    337| 
    338|     const frozenHashes = Object.freeze(['3d583b5', '51645a9']);
    339|     await expect(realLoadCommitFiles(ROOT_AG, frozenHashes)).resolves.…
       |     ^
    340|     expect(calls).toEqual([
    341|       ['read_commit_files', { root: ROOT_AG, hashes: ['3d583b5', '5164…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 9 passed (11)
   Start at  06:41:17
   Duration  4.86s (transform 645ms, setup 0ms, collect 1.09s, tests 2.27s, environment 965ms, prepare 127ms)
```

### RUN-9280 — MUT-032 restored
- Время: 2026-11-27T05:41:22.278Z · длительность 5.4s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9280.log` (sha256 8e8f0370de1c94e1)

```text
 Test Files  1 passed (1)
      Tests  11 passed (11)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/components/audit/auditWindow956.test.tsx
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ src/components/audit/auditWindow956.test.tsx (11 tests) 1761ms
   ✓ шаг 9.56: окно (SessionPane + AuditPanel) читает файлы коммитов (§5.1.11) > W4: неверные ответы read_commit_files (не массив, длина, чужой хеш, message, files, не объект) → «неверный ответ read_commit_files»  1034ms
 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  06:41:23
   Duration  4.11s (transform 578ms, setup 0ms, collect 991ms, tests 1.76s, environment 963ms, prepare 108ms)
```

### MUT-032 — итог: demoBackend: returns empty array instead of nulls
- HEAD: `e13f676`
- blob: `33406c6cb9a569db8a9ea6873e645e9070b0d492`
- Файл: `src/demo/demoBackend.ts` (sha256: fd54f5aa49a45a80fa66284f657eb19d87b53275a055274f621a93b8ad921265 · sha256 до/после: fd54f5aa49a4 / fd54f5aa49a4)
- Мутация: `return hashes.map(() => null);` → `return [];`
- Команда: `npm test -- --run src/components/audit/auditWindow956.test.tsx`
- Прогоны: baseline RUN-9278 (exit 0) · mutant RUN-9279 (exit 1) · restored RUN-9280 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 11 failed)**

### MUT-033 — ipc_commands: accepts 6-char hash (начат)
### RUN-9281 — MUT-033 baseline
- Время: 2026-11-27T05:41:28.290Z · длительность 1.4s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test commit_files956_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9281.log` (sha256 606371176c6bfc87)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.69s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.57s
     Running tests\commit_files956_test.rs (src-tauri\target\debug\deps\commit_files956_test-d0e4f12ea9c2c5b0.exe)
running 6 tests
test cf5_dto_serialized_field_names ... ok
test cf4_max_commit_hashes_limit_exact_boundary ... ok
test cf6_command_registered_once_after_read_project_rules_and_uses_no_window ... ok
test cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed ... ok
test cf2_root_edge_cases_and_trailing_slash_or_spaces ... ok
test cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.69s
```

### RUN-9282 — MUT-033 mutant
- Время: 2026-11-27T05:41:29.774Z · длительность 10.7s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test commit_files956_test --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9282.log` (sha256 3d49a933949a1e72)

```text
test cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed ... FAILED
thread 'cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed' (39808) panicked at tests\commit_files956_test.rs:235:14:
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.90s
error: test failed, to rerun pass `--test commit_files956_test`
error: 1 target failed:
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 9.71s
     Running tests\commit_files956_test.rs (src-tauri\target\debug\deps\commit_files956_test-d0e4f12ea9c2c5b0.exe)
running 6 tests
test cf5_dto_serialized_field_names ... ok
test cf4_max_commit_hashes_limit_exact_boundary ... ok
test cf6_command_registered_once_after_read_project_rules_and_uses_no_window ... ok
test cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed ... FAILED
test cf2_root_edge_cases_and_trailing_slash_or_spaces ... ok
test cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order ... ok
failures:
---- cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed stdout ----
thread 'cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed' (39808) panicked at tests\commit_files956_test.rs:235:14:
должна быть ошибка для "abcdef": [Some(CommitFilesDto { hash: "099f654", message: "init\n", files: ["a.txt"] }), None]
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.90s
error: test failed, to rerun pass `--test commit_files956_test`
error: 1 target failed:
    `--test commit_files956_test`
```

### RUN-9283 — MUT-033 restored
- Время: 2026-11-27T05:41:40.554Z · длительность 10.5s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test commit_files956_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9283.log` (sha256 41c216c6418544c4)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.77s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 9.59s
     Running tests\commit_files956_test.rs (src-tauri\target\debug\deps\commit_files956_test-d0e4f12ea9c2c5b0.exe)
running 6 tests
test cf5_dto_serialized_field_names ... ok
test cf6_command_registered_once_after_read_project_rules_and_uses_no_window ... ok
test cf4_max_commit_hashes_limit_exact_boundary ... ok
test cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed ... ok
test cf2_root_edge_cases_and_trailing_slash_or_spaces ... ok
test cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.77s
```

### MUT-033 — итог: ipc_commands: accepts 6-char hash
- HEAD: `e13f676`
- blob: `f25ea9d692fa3436474cb9e5222fece30545a22b`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: bc8c8929d9c1b2e0af5e5e7259b7c3d2c9a18d129f94eb31b6a14878dced4630 · sha256 до/после: bc8c8929d9c1 / bc8c8929d9c1)
- Мутация: `(7..=40).contains(&hash.len())` → `(6..=40).contains(&hash.len())`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test commit_files956_test --no-fail-fast`
- Прогоны: baseline RUN-9281 (exit 0) · mutant RUN-9282 (exit 101) · restored RUN-9283 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 6 failed)**

### MUT-034 — ipc_commands: >= instead of > for MAX_COMMIT_HASHES (начат)
### RUN-9284 — MUT-034 baseline
- Время: 2026-11-27T05:41:51.315Z · длительность 1.2s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test commit_files956_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9284.log` (sha256 0ce25e4c7ae85013)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.63s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.48s
     Running tests\commit_files956_test.rs (src-tauri\target\debug\deps\commit_files956_test-d0e4f12ea9c2c5b0.exe)
running 6 tests
test cf5_dto_serialized_field_names ... ok
test cf4_max_commit_hashes_limit_exact_boundary ... ok
test cf6_command_registered_once_after_read_project_rules_and_uses_no_window ... ok
test cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed ... ok
test cf2_root_edge_cases_and_trailing_slash_or_spaces ... ok
test cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.63s
```

### RUN-9285 — MUT-034 mutant
- Время: 2026-11-27T05:41:52.593Z · длительность 11.0s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test commit_files956_test --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9285.log` (sha256 ef3deb248490b356)

```text
test cf4_max_commit_hashes_limit_exact_boundary ... FAILED
thread 'cf4_max_commit_hashes_limit_exact_boundary' (19076) panicked at tests\commit_files956_test.rs:264:50:
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.74s
error: test failed, to rerun pass `--test commit_files956_test`
error: 1 target failed:
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 10.15s
     Running tests\commit_files956_test.rs (src-tauri\target\debug\deps\commit_files956_test-d0e4f12ea9c2c5b0.exe)
running 6 tests
test cf6_command_registered_once_after_read_project_rules_and_uses_no_window ... ok
test cf4_max_commit_hashes_limit_exact_boundary ... FAILED
test cf5_dto_serialized_field_names ... ok
test cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed ... ok
test cf2_root_edge_cases_and_trailing_slash_or_spaces ... ok
test cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order ... ok
failures:
---- cf4_max_commit_hashes_limit_exact_boundary stdout ----
thread 'cf4_max_commit_hashes_limit_exact_boundary' (19076) panicked at tests\commit_files956_test.rs:264:50:
ровно MAX_COMMIT_HASHES допустимо: IpcError { message: "слишком много коммитов: 500 (максимум 500)", code: Some("invalid_argument") }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    cf4_max_commit_hashes_limit_exact_boundary
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.74s
error: test failed, to rerun pass `--test commit_files956_test`
error: 1 target failed:
    `--test commit_files956_test`
```

### RUN-9286 — MUT-034 restored
- Время: 2026-11-27T05:42:03.645Z · длительность 9.4s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test commit_files956_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9286.log` (sha256 9b245e2af630242b)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.74s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 8.60s
     Running tests\commit_files956_test.rs (src-tauri\target\debug\deps\commit_files956_test-d0e4f12ea9c2c5b0.exe)
running 6 tests
test cf4_max_commit_hashes_limit_exact_boundary ... ok
test cf5_dto_serialized_field_names ... ok
test cf6_command_registered_once_after_read_project_rules_and_uses_no_window ... ok
test cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed ... ok
test cf2_root_edge_cases_and_trailing_slash_or_spaces ... ok
test cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.74s
```

### MUT-034 — итог: ipc_commands: >= instead of > for MAX_COMMIT_HASHES
- HEAD: `e13f676`
- blob: `f25ea9d692fa3436474cb9e5222fece30545a22b`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: bc8c8929d9c1b2e0af5e5e7259b7c3d2c9a18d129f94eb31b6a14878dced4630 · sha256 до/после: bc8c8929d9c1 / bc8c8929d9c1)
- Мутация: `if hashes.len() > MAX_COMMIT_HASHES` → `if hashes.len() >= MAX_COMMIT_HASHES`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test commit_files956_test --no-fail-fast`
- Прогоны: baseline RUN-9284 (exit 0) · mutant RUN-9285 (exit 101) · restored RUN-9286 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 6 failed)**

### MUT-035 — ipc_commands: missing %x00 separator (начат)
### RUN-9287 — MUT-035 baseline
- Время: 2026-11-27T05:42:13.401Z · длительность 1.3s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test commit_files956_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9287.log` (sha256 c40a77b63c47ce51)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.71s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.49s
     Running tests\commit_files956_test.rs (src-tauri\target\debug\deps\commit_files956_test-d0e4f12ea9c2c5b0.exe)
running 6 tests
test cf5_dto_serialized_field_names ... ok
test cf6_command_registered_once_after_read_project_rules_and_uses_no_window ... ok
test cf4_max_commit_hashes_limit_exact_boundary ... ok
test cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed ... ok
test cf2_root_edge_cases_and_trailing_slash_or_spaces ... ok
test cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.71s
```

### RUN-9288 — MUT-035 mutant
- Время: 2026-11-27T05:42:14.804Z · длительность 9.5s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test commit_files956_test --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9288.log` (sha256 0814907caf70162c)

```text
test cf2_root_edge_cases_and_trailing_slash_or_spaces ... FAILED
test cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order ... FAILED
thread 'cf2_root_edge_cases_and_trailing_slash_or_spaces' (36060) panicked at tests\commit_files956_test.rs:177:9:
thread 'cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order' (25620) panicked at tests\commit_files956_test.rs:152:5:
test result: FAILED. 4 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.79s
error: test failed, to rerun pass `--test commit_files956_test`
error: 1 target failed:
--- tail ---
test cf5_dto_serialized_field_names ... ok
test cf4_max_commit_hashes_limit_exact_boundary ... ok
test cf6_command_registered_once_after_read_project_rules_and_uses_no_window ... ok
test cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed ... ok
test cf2_root_edge_cases_and_trailing_slash_or_spaces ... FAILED
test cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order ... FAILED
failures:
---- cf2_root_edge_cases_and_trailing_slash_or_spaces stdout ----
thread 'cf2_root_edge_cases_and_trailing_slash_or_spaces' (36060) panicked at tests\commit_files956_test.rs:177:9:
assertion `left == right` failed: корень «C:/Users/Admin/AppData/Local/Temp/aoi_commits956_roots_41344_1/»
  left: [None]
 right: [Some(CommitFilesDto { hash: "6572e8f", message: "feat: x\n", files: ["src/x.ts"] })]
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order stdout ----
thread 'cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order' (25620) panicked at tests\commit_files956_test.rs:152:5:
assertion `left == right` failed
  left: None
 right: Some(CommitFilesDto { hash: "F04592B", message: "fix: second commit\n\ndetails line\n\nRole: tester\n", files: ["src-tauri/src/mod.rs"] })
failures:
    cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order
    cf2_root_edge_cases_and_trailing_slash_or_spaces
test result: FAILED. 4 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.79s
error: test failed, to rerun pass `--test commit_files956_test`
error: 1 target failed:
    `--test commit_files956_test`
```

### RUN-9289 — MUT-035 restored
- Время: 2026-11-27T05:42:24.362Z · длительность 9.8s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test commit_files956_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9289.log` (sha256 1a25d88eff9252f5)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.65s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 9.04s
     Running tests\commit_files956_test.rs (src-tauri\target\debug\deps\commit_files956_test-d0e4f12ea9c2c5b0.exe)
running 6 tests
test cf5_dto_serialized_field_names ... ok
test cf4_max_commit_hashes_limit_exact_boundary ... ok
test cf6_command_registered_once_after_read_project_rules_and_uses_no_window ... ok
test cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed ... ok
test cf2_root_edge_cases_and_trailing_slash_or_spaces ... ok
test cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.65s
```

### MUT-035 — итог: ipc_commands: missing %x00 separator
- HEAD: `e13f676`
- blob: `f25ea9d692fa3436474cb9e5222fece30545a22b`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: bc8c8929d9c1b2e0af5e5e7259b7c3d2c9a18d129f94eb31b6a14878dced4630 · sha256 до/после: bc8c8929d9c1 / bc8c8929d9c1)
- Мутация: `format=%B%x00` → `format=%B`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test commit_files956_test --no-fail-fast`
- Прогоны: baseline RUN-9287 (exit 0) · mutant RUN-9288 (exit 101) · restored RUN-9289 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 6 failed)**

### MUT-036 — ipc_commands: inverted git status check (начат)
### RUN-9290 — MUT-036 baseline
- Время: 2026-11-27T05:42:34.428Z · длительность 1.3s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test commit_files956_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9290.log` (sha256 b79c45268e2b0e61)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.72s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.48s
     Running tests\commit_files956_test.rs (src-tauri\target\debug\deps\commit_files956_test-d0e4f12ea9c2c5b0.exe)
running 6 tests
test cf5_dto_serialized_field_names ... ok
test cf6_command_registered_once_after_read_project_rules_and_uses_no_window ... ok
test cf4_max_commit_hashes_limit_exact_boundary ... ok
test cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed ... ok
test cf2_root_edge_cases_and_trailing_slash_or_spaces ... ok
test cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.72s
```

### RUN-9291 — MUT-036 mutant
- Время: 2026-11-27T05:42:35.824Z · длительность 10.6s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test commit_files956_test --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9291.log` (sha256 b32ef8db7b4f5d29)

```text
test cf2_root_edge_cases_and_trailing_slash_or_spaces ... FAILED
test cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order ... FAILED
thread 'cf2_root_edge_cases_and_trailing_slash_or_spaces' (22640) panicked at tests\commit_files956_test.rs:177:9:
thread 'cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order' (33712) panicked at tests\commit_files956_test.rs:152:5:
test result: FAILED. 4 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.80s
error: test failed, to rerun pass `--test commit_files956_test`
error: 1 target failed:
--- tail ---
test cf5_dto_serialized_field_names ... ok
test cf4_max_commit_hashes_limit_exact_boundary ... ok
test cf6_command_registered_once_after_read_project_rules_and_uses_no_window ... ok
test cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed ... ok
test cf2_root_edge_cases_and_trailing_slash_or_spaces ... FAILED
test cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order ... FAILED
failures:
---- cf2_root_edge_cases_and_trailing_slash_or_spaces stdout ----
thread 'cf2_root_edge_cases_and_trailing_slash_or_spaces' (22640) panicked at tests\commit_files956_test.rs:177:9:
assertion `left == right` failed: корень «C:/Users/Admin/AppData/Local/Temp/aoi_commits956_roots_39256_1/»
  left: [None]
 right: [Some(CommitFilesDto { hash: "8a4e195", message: "feat: x\n", files: ["src/x.ts"] })]
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order stdout ----
thread 'cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order' (33712) panicked at tests\commit_files956_test.rs:152:5:
assertion `left == right` failed
  left: None
 right: Some(CommitFilesDto { hash: "97CF59D", message: "fix: second commit\n\ndetails line\n\nRole: tester\n", files: ["src-tauri/src/mod.rs"] })
failures:
    cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order
    cf2_root_edge_cases_and_trailing_slash_or_spaces
test result: FAILED. 4 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.80s
error: test failed, to rerun pass `--test commit_files956_test`
error: 1 target failed:
    `--test commit_files956_test`
```

### RUN-9292 — MUT-036 restored
- Время: 2026-11-27T05:42:46.517Z · длительность 11.1s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test commit_files956_test --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9292.log` (sha256 a29f8a675f6f9a8f)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.77s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 10.21s
     Running tests\commit_files956_test.rs (src-tauri\target\debug\deps\commit_files956_test-d0e4f12ea9c2c5b0.exe)
running 6 tests
test cf5_dto_serialized_field_names ... ok
test cf4_max_commit_hashes_limit_exact_boundary ... ok
test cf6_command_registered_once_after_read_project_rules_and_uses_no_window ... ok
test cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed ... ok
test cf2_root_edge_cases_and_trailing_slash_or_spaces ... ok
test cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.77s
```

### MUT-036 — итог: ipc_commands: inverted git status check
- HEAD: `e13f676`
- blob: `f25ea9d692fa3436474cb9e5222fece30545a22b`
- Файл: `src-tauri/src/interfaces/ipc_commands.rs` (sha256: bc8c8929d9c1b2e0af5e5e7259b7c3d2c9a18d129f94eb31b6a14878dced4630 · sha256 до/после: bc8c8929d9c1 / bc8c8929d9c1)
- Мутация: `if !output.status.success()` → `if output.status.success()`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test commit_files956_test --no-fail-fast`
- Прогоны: baseline RUN-9290 (exit 0) · mutant RUN-9291 (exit 101) · restored RUN-9292 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 6 failed)**

### RUN-9293 — capture UNIT_RESULTS.md
- Время: 2026-11-27T05:43:15.328Z · длительность 166.0s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9293.log` (sha256 da919b6f67db5923)

```text
   ✓ StepStream: фиксированная высота карточек > F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  358ms
 Test Files  285 passed (285)
      Tests  4642 passed (4642)
--- tail ---
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  21100ms
   ✓ verify_task: порог разных KILLED-мутаций на файл (verify.min_killed_per_file) > Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  2389ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  11965ms
   ✓ verify_task: правило А1 в проверке «Мутации [файл]» > Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  6664ms
   ✓ verify_task: правило А1 — перезапуск засчитывается только на текущей версии файла > Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  6638ms
   ✓ verify_task: typecheck и build обязательны для TS > Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3483ms
   ✓ verify_task: typecheck и build обязательны для TS > Q10: TS-задача без прогона build → не готово, названа именно эта команда  3545ms
   ✓ verify_task: typecheck и build обязательны для TS > Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1203ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  978ms
   ✓ verify_task / evidence.config: продуктовые скрипты — это код программы > Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3860ms
   ✓ verify_task: чистое дерево > Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3856ms
   ✓ verify_task: чистое дерево > Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  4054ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  625ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  750ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит конфиг ролей → нарушение  738ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: builder правит ТЗ → нарушение  747ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит ТЗ → нарушение  763ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q17: tester правит продуктовый скрипт → нарушение  733ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  594ms
   ✓ check_roles: продуктовые скрипты, docs и заготовки > Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  659ms
   ✓ .gitignore: приватные базы сессий и архивы журнала > Q20: artifacts/audit-input, artifacts/canary и архивы RUN_LOG.*.md игнорируются; журнал и сырые логи — нет  349ms
 Test Files  285 passed (285)
      Tests  4642 passed (4642)
   Start at  06:43:16
   Duration  164.87s (transform 19.67s, setup 0ms, collect 65.93s, tests 565.71s, environment 138.83s, prepare 54.55s)
```

### RUN-9294 — capture RUST_RESULTS.md
- Время: 2026-11-27T05:46:01.363Z · длительность 36.3s
- HEAD: `e13f676` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9294.log` (sha256 88adb6a04bebd680)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.64s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.58s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.24s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.18s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.47s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.30s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.33s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.42s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c2_unknown_actions_are_errors ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c5_command_dispatches_window_calls ... ok
test c3_command_registered_once_after_set_window_theme ... ok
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
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.42s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-9295 — step 9.56 verify_task
- Время: 2026-11-27T05:48:04.853Z · длительность 1.2s
- HEAD: `02e5acc` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 27d6fef`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9295.log` (sha256 5739897e16071f4a)

```text
✔ Красный гейт [UNIT]: RUN-9171 на 42f9546: exit 1, 4615 passed, 27 failed
✔ Красный гейт [RUST]: RUN-9172 на 42f9546: exit 101, 434 passed, 7 failed
✔ Зелёный гейт [UNIT]: RUN-9184 на e13f676: 4642 passed, 0 failed
✔ Зелёный гейт [RUST]: RUN-9183 на e13f676: 441 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-9179 на e13f676: exit 0
✔ Обязательная команда «npm run build»: RUN-9180 на e13f676: exit 0
✔ Обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check»: RUN-9181 на e13f676: exit 0
✔ Обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings»: RUN-9182 на e13f676: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-9293 на e13f676: 4642 passed, 0 failed
✔ Capture [RUST_RESULTS.md]: RUN-9294 на e13f676: 441 passed, 0 failed
✔ Мутации [scripts/aoi_audit.mjs]: MUT-017, MUT-018, MUT-019, MUT-020 (4/4 разных KILLED на текущей версии, на e13f676: MUT-017, MUT-018, MUT-019, MUT-020)
✔ Мутации [src-tauri/src/interfaces/ipc_commands.rs]: MUT-033, MUT-034, MUT-035, MUT-036 (4/4 разных KILLED на текущей версии, на e13f676: MUT-033, MUT-034, MUT-035, MUT-036)
✔ Мутации [src/analysis/audit.ts]: MUT-005, MUT-006, MUT-007, MUT-008 (4/4 разных KILLED на текущей версии, на e13f676: MUT-005, MUT-006, MUT-007, MUT-008)
✔ Мутации [src/analysis/auditCli.ts]: MUT-013, MUT-014, MUT-015, MUT-016 (4/4 разных KILLED на текущей версии, на e13f676: MUT-013, MUT-014, MUT-015, MUT-016)
✔ Мутации [src/analysis/autoRules.ts]: MUT-009, MUT-010, MUT-011, MUT-012 (4/4 разных KILLED на текущей версии, на e13f676: MUT-009, MUT-010, MUT-011, MUT-012)
✔ Мутации [src/analysis/processChecks.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4 разных KILLED на текущей версии, на e13f676: MUT-001, MUT-002, MUT-003, MUT-004)
✔ Мутации [src/components/audit/useAuditState.ts]: MUT-025, MUT-026, MUT-027, MUT-028 (4/4 разных KILLED на текущей версии, на e13f676: MUT-025, MUT-026, MUT-027, MUT-028)
✔ Мутации [src/demo/demoBackend.ts]: MUT-029, MUT-030, MUT-031, MUT-032 (4/4 разных KILLED на текущей версии, на e13f676: MUT-029, MUT-030, MUT-031, MUT-032)
✔ Мутации [src/services/ipcClient.ts]: MUT-021, MUT-022, MUT-023, MUT-024 (4/4 разных KILLED на текущей версии, на e13f676: MUT-021, MUT-022, MUT-023, MUT-024)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 134
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
~ мутации для src-tauri/src/lib.rs не требуются по трейлеру Mutation-Exempt: только регистрация команды read_commit_files — аудитор проверяет обоснование
TASK DONE
```

### RUN-9296 — step 9.56 verify_task
- Время: 2026-11-27T05:48:34.747Z · длительность 0.9s
- HEAD: `6a53ff7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 27d6fef`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9296.log` (sha256 f621e06cb9cd1bf6)

```text
✔ Красный гейт [UNIT]: RUN-9171 на 42f9546: exit 1, 4615 passed, 27 failed
✔ Красный гейт [RUST]: RUN-9172 на 42f9546: exit 101, 434 passed, 7 failed
✔ Зелёный гейт [UNIT]: RUN-9184 на e13f676: 4642 passed, 0 failed
✔ Зелёный гейт [RUST]: RUN-9183 на e13f676: 441 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-9179 на e13f676: exit 0
✔ Обязательная команда «npm run build»: RUN-9180 на e13f676: exit 0
✔ Обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check»: RUN-9181 на e13f676: exit 0
✔ Обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings»: RUN-9182 на e13f676: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-9293 на e13f676: 4642 passed, 0 failed
✔ Capture [RUST_RESULTS.md]: RUN-9294 на e13f676: 441 passed, 0 failed
✔ Мутации [scripts/aoi_audit.mjs]: MUT-017, MUT-018, MUT-019, MUT-020 (4/4 разных KILLED на текущей версии, на e13f676: MUT-017, MUT-018, MUT-019, MUT-020)
✔ Мутации [src-tauri/src/interfaces/ipc_commands.rs]: MUT-033, MUT-034, MUT-035, MUT-036 (4/4 разных KILLED на текущей версии, на e13f676: MUT-033, MUT-034, MUT-035, MUT-036)
✔ Мутации [src/analysis/audit.ts]: MUT-005, MUT-006, MUT-007, MUT-008 (4/4 разных KILLED на текущей версии, на e13f676: MUT-005, MUT-006, MUT-007, MUT-008)
✔ Мутации [src/analysis/auditCli.ts]: MUT-013, MUT-014, MUT-015, MUT-016 (4/4 разных KILLED на текущей версии, на e13f676: MUT-013, MUT-014, MUT-015, MUT-016)
✔ Мутации [src/analysis/autoRules.ts]: MUT-009, MUT-010, MUT-011, MUT-012 (4/4 разных KILLED на текущей версии, на e13f676: MUT-009, MUT-010, MUT-011, MUT-012)
✔ Мутации [src/analysis/processChecks.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4 разных KILLED на текущей версии, на e13f676: MUT-001, MUT-002, MUT-003, MUT-004)
✔ Мутации [src/components/audit/useAuditState.ts]: MUT-025, MUT-026, MUT-027, MUT-028 (4/4 разных KILLED на текущей версии, на e13f676: MUT-025, MUT-026, MUT-027, MUT-028)
✔ Мутации [src/demo/demoBackend.ts]: MUT-029, MUT-030, MUT-031, MUT-032 (4/4 разных KILLED на текущей версии, на e13f676: MUT-029, MUT-030, MUT-031, MUT-032)
✔ Мутации [src/services/ipcClient.ts]: MUT-021, MUT-022, MUT-023, MUT-024 (4/4 разных KILLED на текущей версии, на e13f676: MUT-021, MUT-022, MUT-023, MUT-024)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 135
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
~ мутации для src-tauri/src/lib.rs не требуются по трейлеру Mutation-Exempt: только регистрация команды read_commit_files — аудитор проверяет обоснование
TASK DONE
```

