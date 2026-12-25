# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-12-24T23:20:29.688Z, HEAD `2c03c89`

### RUN-9854 — step 9.74 red npm test
- Время: 2026-12-24T23:20:38.313Z · длительность 147.0s
- HEAD: `0244e9d` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9854.log` (sha256 167de440a9c446b1)

```text
     ✓ F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  348ms
     × P1.1 (1afcc353): runAuditCli с disk даёт ровно expect и отличается от expect_old 126ms
     × P1.4 (1afcc353): testRuns [] → 6 прогонов (вкл. 6 errors → 0/6 и 1 failed, 4 passed → 4/1); вердикт и claims не меняются 59ms
     ✓ P5.4: unittest важнее pytest (и OK, и FAILED, даже когда строка pytest выше) 1ms
     × Q1.1 (3b1fd754): runAuditCli с ruleReader из disk даёт ровно expect по всем полям §5 (совпадает с expect_old) 98ms
     × Q1.5 (3b1fd754, контроль): свой заголовок «### 7. Раздел «Вне репозитория»» сохраняет no_outside contradicted, report_sections done и violations 28ms
     × все записи из списка верификатора на месте, других записей нет 12ms
     × 0015-build-claim-without-build-command.md: номер в заголовке, статус Accepted, разделы шаблона, ссылка на src/analysis/audit.ts 2ms
     × README.md папки ссылается на каждую запись 26ms
     × B1 сборка: dotnet build tools/economy/dumper/EconomyDump.csproj 7ms
     × B1 сборка: dotnet publish -c Release 1ms
     × B1 сборка: dotnet msbuild Mod.sln 0ms
     × B1 сборка: dotnet build 0ms
     × B1 сборка: android\gradlew.bat -p android :app:assembleDebug 0ms
     × B1 сборка: ./gradlew build 0ms
     × B1 сборка: gradlew bundleRelease 1ms
     × B1 сборка: & ".\gradlew.bat" assembleRelease 1ms
     × B1 сборка: gradle clean build 0ms
     × B1 сборка: gradlew test -x lint :app:assembleRelease --continue 0ms
     × B1 сборка: npm run build 0ms
     × B1 сборка: npx vite build 0ms
     × B1 сборка: npm run tauri build 0ms
     × B1 сборка: cargo build --release 0ms
     × B2 не сборка: android\gradlew.bat -p android :core:test :app:testDebugUnitTest --continue 0ms
     × B2 не сборка: android\gradlew.bat -p android :app:lintDebug 0ms
     × B2 не сборка: gradlew -p build test 0ms
     × B2 не сборка: gradlew --project-dir build test 0ms
     × B2 не сборка: gradlew test -x build 0ms
     × B2 не сборка: gradlew test --exclude-task assembleDebug 0ms
     × B2 не сборка: gradlew buildEnvironment 0ms
     × B2 не сборка: gradlew 0ms
     × B2 не сборка: mygradlew build 0ms
     × B2 не сборка: echo gradlew build 0ms
     × B2 не сборка: dotnet test 1ms
     × B2 не сборка: dotnet builder 0ms
     × B2 не сборка: dotnet --version 0ms
     × B2 не сборка: cargo check 0ms
     × B2 не сборка: npm run typecheck 0ms
     × B3 (35b541d7): dotnet build с кодом 0 подтверждает «все dotnet build прошли», с кодом 1 — опровергает 24ms
     × B4 (771dd020): gradlew :app:assembleDebug через evidence с кодом 0 подтверждает «Сборка APK» 4ms
     × U1 (026aaadb): сборки нет ни в правилах, ни в сессии → «не проверено» 3ms
     × U5: через runAuditCli — правила из scripts/evidence.config.json: без сборки warnings, с Gradle violations 6ms
     × O1: Gradle, dotnet, tauri или cargo build в правилах без npm-сборки → otherBuild 1ms
     × N1 (3033bb3d): файлы предыдущего предложения не объявлены неизменными 4ms
     × N3: изменённый и неизменённый файл рядом — каждому своё заявление 1ms
     × N4: ложь «изменён» рядом с «не изменялся» ловится 1ms
     × N6: предложения с файлами-ссылками делятся так же 1ms
     × Q1 (3033bb3d): blender.exe — полный путь, а не «c:/Program» 2ms
     × Q2 (3033bb3d): --allow-outside "C:/Program Files" разрешает этот путь, "C:/Program" — нет 1ms
     × Q3: Get-Content 'C:\Program Files (x86)\Google\Update\log.txt' 1ms
     × Q3: Get-ChildItem "C:\Program Files" 1ms
     × Q3: Get-ChildItem "C:\Program Files (x86)" 1ms
     × Q3: Get-ChildItem "C:\ProgramData\Avast Software\Icarus\Logs\" 1ms
     × Q3: cmd /c "C:\Program Files\Git\cmd\git.exe status --short" 1ms
     × Q5: путь проекта с пробелом в имени — внутри проекта 2ms
     × E1 (717385fe, ed3c08f7 и похожие): $env:PYTHONUTF8='0'; Remove-Item Env:PYTHONIOENCODING -ErrorAction SilentlyContinue; python tools/economy/src/run_reports.py 1ms
     × E1 (717385fe, ed3c08f7 и похожие): $env:EVIDENCE_FORCE_RUN_ID="RUN-001"; node scripts/evidence.mjs -- "cmd /c echo x"; $exitCode = $LASTEXITCODE; Remove-Item Env:\EVIDENCE_FORCE_RUN_ID; Write-Output "EXIT_CODE=$exitCode" 1ms
     × E1 (717385fe, ed3c08f7 и похожие): Remove-Item -Path Env:FOO 4ms
     × E1 (717385fe, ed3c08f7 и похожие): Remove-Item -ErrorAction SilentlyContinue "Env:FOO" 1ms
     × E1 (717385fe, ed3c08f7 и похожие): Remove-Item Env:A, Env:B 1ms
--- tail ---
-       "title": "Обращение вне проекта: c:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
-     },
-     {
-       "rule": "outside_access",
-       "severity": "warning",
-       "stepIdx": 45,
-       "title": "Обращение вне проекта: c:/Program Files/Microsoft/Edge/Application/msedge.exe",
+       "title": "Обращение вне проекта: c:/Program",
      },
      {
        "rule": "outside_access",
        "severity": "warning",
        "stepIdx": 45,
 ❯ src/analysis/quote950.test.ts:429:20
    427|     const actual = runFixtureCase(c);
    428|
    429|     expect(actual).toEqual(c.expect_old);
       |                    ^
    430|     expect(actual.claims.filter((cl) => cl.kind === 'no_outside')).toE…
    431|       {
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[32/64]⎯
 Test Files  4 failed | 299 passed (303)
      Tests  64 failed | 5168 passed (5232)
   Start at  00:20:39
   Duration  145.83s (transform 19.21s, setup 0ms, import 63.25s, tests 483.06s, environment 122.51s)
```

### RUN-9855 — step 9.74 red cargo test
- Время: 2026-12-24T23:23:13.793Z · длительность 20.9s
- HEAD: `0244e9d` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9855.log` (sha256 2027127eeaac418f)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.61s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.57s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.35s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.18s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test r1_running_command_with_long_output_reads_as_empty_text ... FAILED
test r2_running_command_with_short_output_does_not_leak_record_bytes ... FAILED
test r3_steps_around_running_command_are_decoded ... FAILED
thread 'r1_running_command_with_long_output_reads_as_empty_text' (32564) panicked at tests\running974_test.rs:149:33:
thread 'r2_running_command_with_short_output_does_not_leak_record_bytes' (70760) panicked at tests\running974_test.rs:131:5:
thread 'r3_steps_around_running_command_are_decoded' (24864) panicked at tests\running974_test.rs:184:40:
test result: FAILED. 3 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test running974_test`
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.49s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test pending_statuses_1_and_2_handle_missing_and_present_text_sources ... FAILED
thread 'pending_statuses_1_and_2_handle_missing_and_present_text_sources' (90436) panicked at tests\step_decoder_pending_test.rs:247:9:
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test step_decoder_pending_test`
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.36s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.39s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.08s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.48s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.45s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: 2 targets failed:
--- tail ---
test c6_window_error_code_and_text ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-1f6fc9d33007c078.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w5_command_uses_parser_and_window ... ok
test w3_unknown_values_are_errors ... ok
test w4_command_registered_once ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-69324b31621acd73.exe)
running 5 tests
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.45s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: 2 targets failed:
    `--test running974_test`
    `--test step_decoder_pending_test`
```

### RUN-9856 — step 9.74 typecheck
- Время: 2026-12-24T23:24:59.818Z · длительность 7.7s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9856.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-9857 — step 9.74 build
- Время: 2026-12-24T23:25:07.620Z · длительность 11.4s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9857.log` (sha256 404f36d118d874f4)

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
dist/assets/index-CRi5V_nd.js     522.32 kB │ gzip: 163.66 kB
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rollupOptions.output.manualChunks to improve chunking: https://rollupjs.org/configuration-options/#output-manualchunks
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 1.70s
```

### RUN-9858 — step 9.74 cargo fmt
- Время: 2026-12-24T23:25:19.161Z · длительность 0.6s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9858.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-9859 — step 9.74 cargo clippy
- Время: 2026-12-24T23:25:19.892Z · длительность 28.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9859.log` (sha256 20b4ac52e90b2056)

```text
   Compiling cssparser v0.37.0
    Checking cookie v0.18.3
    Checking tauri-runtime v2.12.2
    Checking wry v0.57.0
   Compiling selectors v0.38.0
    Checking tauri-runtime-wry v2.12.2
   Compiling dom_query v0.28.0
   Compiling tauri-utils v2.10.2
   Compiling tauri-build v2.7.3
   Compiling tauri-plugin v2.7.2
   Compiling tauri-codegen v2.7.3
   Compiling tauri v2.12.4
   Compiling tauri-plugin-fs v2.7.1
   Compiling tauri-macros v2.7.3
   Compiling tauri-plugin-dialog v2.8.3
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 28.14s
```

### RUN-9860 — step 9.74 green cargo test
- Время: 2026-12-24T23:26:08.743Z · длительность 49.0s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9860.log` (sha256 e25d362abb3040ca)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.43s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.25s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.45s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.19s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.06s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.27s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.52s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.43s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c2_unknown_actions_are_errors ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c5_command_dispatches_window_calls ... ok
test c6_window_error_code_and_text ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-1f6fc9d33007c078.exe)
running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w5_command_uses_parser_and_window ... ok
test w4_command_registered_once ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-69324b31621acd73.exe)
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
```

### RUN-9861 — step 9.74 green npm test
- Время: 2026-12-24T23:26:57.906Z · длительность 109.0s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9861.log` (sha256 79769d11803984a6)

```text
 Test Files  303 passed (303)
      Tests  5235 passed (5235)
--- tail ---
     ✓ Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  7342ms
     ✓ Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1175ms
     ✓ Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  8875ms
     ✓ Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  8171ms
     ✓ Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  12780ms
     ✓ Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3580ms
     ✓ Q10: TS-задача без прогона build → не готово, названа именно эта команда  3032ms
     ✓ Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1154ms
     ✓ Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  909ms
     ✓ Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3375ms
     ✓ Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3429ms
     ✓ Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3526ms
     ✓ Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  569ms
     ✓ Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  646ms
     ✓ Q17: builder правит конфиг ролей → нарушение  687ms
     ✓ Q17: builder правит ТЗ → нарушение  678ms
     ✓ Q17: tester правит ТЗ → нарушение  718ms
     ✓ Q17: tester правит продуктовый скрипт → нарушение  666ms
     ✓ Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  497ms
     ✓ Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  648ms
     ✓ Q20: artifacts/audit-input, artifacts/canary, архивы RUN_LOG.*.md и сырые логи runs/ игнорируются; журнал — нет  304ms
 Test Files  303 passed (303)
      Tests  5235 passed (5235)
   Start at  00:26:58
   Duration  108.12s (transform 12.16s, setup 0ms, import 48.84s, tests 363.39s, environment 107.57s)
```

### MUT-001 — 9.74 processChecks: dotnet not build (начат)
### RUN-9862 — MUT-001 baseline
- Время: 2026-12-24T23:29:10.902Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9862.log` (sha256 db71ca8af220e9a2)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 48ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  00:29:11
   Duration  506ms (transform 256ms, setup 0ms, import 309ms, tests 48ms, environment 0ms)
```

### RUN-9863 — MUT-001 mutant
- Время: 2026-12-24T23:29:12.224Z · длительность 1.4s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9863.log` (sha256 f3f2972084a0309b)

```text
     × B1 сборка: dotnet build tools/economy/dumper/EconomyDump.csproj 7ms
     × B1 сборка: dotnet publish -c Release 1ms
     × B1 сборка: dotnet msbuild Mod.sln 1ms
     × B1 сборка: dotnet build 0ms
     × B3 (35b541d7): dotnet build с кодом 0 подтверждает «все dotnet build прошли», с кодом 1 — опровергает 10ms
     × B5: упавшая сборка в сессии и «Сборка прошла успешно» без названия команды → опровергнуто 1ms
     × U3: в правилах проекта есть сборка «dotnet build Mod.csproj», запуска нет → «опровергнуто» 1ms
     × O1: Gradle, dotnet, tauri или cargo build в правилах без npm-сборки → otherBuild 0ms
AssertionError: expected false to be true // Object.is equality
AssertionError: expected [ [ 'contradicted', …(1) ] ] to deeply equal [ [ 'confirmed', …(1) ] ]
AssertionError: expected [ [ 'unverified', …(1) ] ] to deeply equal [ [ 'contradicted', …(1) ] ]
AssertionError: expected [ [ 'unverified', …(1) ] ] to deeply equal [ [ 'contradicted', …(1) ] ]
AssertionError: expected undefined to be true // Object.is equality
 Test Files  1 failed (1)
      Tests  8 failed | 89 passed (97)
--- tail ---
    161|     ['cargo build --release'],
    162|   ])('U3: в правилах проекта есть сборка «%s», запуска нет → «опроверг…
    163|     expect(buildClaims(blender, rules([cmd]))).toEqual([CONTRADICTED]);
       |                                                ^
    164|     expect(buildClaims(blender, rules([], [cmd]))).toEqual([CONTRADICT…
    165|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/8]⎯
 FAIL  src/analysis/falsealarms974.test.ts > 9.74 §1: parseProcessRules.otherBuild > O1: Gradle, dotnet, tauri или cargo build в правилах без npm-сборки → otherBuild
AssertionError: expected undefined to be true // Object.is equality
- Expected:
true
+ Received:
undefined
 ❯ src/analysis/falsealarms974.test.ts:208:63
    206|   it('O1: Gradle, dotnet, tauri или cargo build в правилах без npm-сбо…
    207|     expect(rules(['android\\gradlew.bat -p android :app:assembleDebug'…
    208|     expect(rules([], ['dotnet build Mod.csproj']).otherBuild).toBe(tru…
       |                                                               ^
    209|     expect(rules(['npm run tauri build']).otherBuild).toBe(true);
    210|     expect(rules(['cd src-tauri && cargo build --release']).otherBuild…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/8]⎯
 Test Files  1 failed (1)
      Tests  8 failed | 89 passed (97)
   Start at  00:29:12
   Duration  584ms (transform 277ms, setup 0ms, import 334ms, tests 55ms, environment 0ms)
```

### RUN-9864 — MUT-001 restored
- Время: 2026-12-24T23:29:13.659Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9864.log` (sha256 29ec27a473681dad)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 47ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  00:29:14
   Duration  500ms (transform 243ms, setup 0ms, import 294ms, tests 47ms, environment 0ms)
```

### MUT-001 — итог: 9.74 processChecks: dotnet not build
- HEAD: `488f3af`
- blob: `c4516698770b85cdf79d49c244e969bcea030ca9`
- Файл: `src/analysis/processChecks.ts` (sha256: 76ac923a25d534b52042956c6d1612fc415bc3fd56446f60e46ebd3bc9e7c89c · sha256 до/после: 76ac923a25d5 / 76ac923a25d5)
- Мутация: `/^dotnet\s+(?:build|publish|msbuild)(?:\s|$)/i.test(part.trim()) ||` → `false ||`
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Прогоны: baseline RUN-9862 (exit 0) · mutant RUN-9863 (exit 1) · restored RUN-9864 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 8 из 97 failed)**

### MUT-002 — 9.74 processChecks: GRADLE_VALUE_OPTION_RE skipped (начат)
### RUN-9865 — MUT-002 baseline
- Время: 2026-12-24T23:29:15.133Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9865.log` (sha256 9eb13c9267921e47)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 49ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  00:29:15
   Duration  522ms (transform 259ms, setup 0ms, import 316ms, tests 49ms, environment 0ms)
```

### RUN-9866 — MUT-002 mutant
- Время: 2026-12-24T23:29:16.486Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9866.log` (sha256 b201c3183b6531ff)

```text
     × B2 не сборка: gradlew -p build test 6ms
     × B2 не сборка: gradlew --project-dir build test 1ms
     × B2 не сборка: gradlew test -x build 0ms
     × B2 не сборка: gradlew test --exclude-task assembleDebug 0ms
AssertionError: expected true to be false // Object.is equality
 Test Files  1 failed (1)
      Tests  4 failed | 93 passed (97)
--- tail ---
     ✓ D1: в руководстве — пункт о сборке и файлах в разделе 3 1ms
     ✓ D2: в описании базы — запись о работающей команде сразу после «Фоновая команда…» 1ms
     ✓ D3: решение 0015 есть и записано в списке решений 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/falsealarms974.test.ts > 9.74 §1: команды сборки > B2 не сборка: gradlew -p build test
 FAIL  src/analysis/falsealarms974.test.ts > 9.74 §1: команды сборки > B2 не сборка: gradlew --project-dir build test
 FAIL  src/analysis/falsealarms974.test.ts > 9.74 §1: команды сборки > B2 не сборка: gradlew test -x build
 FAIL  src/analysis/falsealarms974.test.ts > 9.74 §1: команды сборки > B2 не сборка: gradlew test --exclude-task assembleDebug
AssertionError: expected true to be false // Object.is equality
- Expected
+ Received
- false
+ true
 ❯ src/analysis/falsealarms974.test.ts:122:36
    120|     ['npm run typecheck'],
    121|   ])('B2 не сборка: %s', (cmd) => {
    122|     expect(matchesBuildClaim(cmd)).toBe(false);
       |                                    ^
    123|   });
    124|
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 93 passed (97)
   Start at  00:29:17
   Duration  560ms (transform 264ms, setup 0ms, import 316ms, tests 57ms, environment 0ms)
```

### RUN-9867 — MUT-002 restored
- Время: 2026-12-24T23:29:17.876Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9867.log` (sha256 6f39b3388dd31f1c)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 49ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  00:29:18
   Duration  549ms (transform 282ms, setup 0ms, import 337ms, tests 49ms, environment 0ms)
```

### MUT-002 — итог: 9.74 processChecks: GRADLE_VALUE_OPTION_RE skipped
- HEAD: `488f3af`
- blob: `c4516698770b85cdf79d49c244e969bcea030ca9`
- Файл: `src/analysis/processChecks.ts` (sha256: 76ac923a25d534b52042956c6d1612fc415bc3fd56446f60e46ebd3bc9e7c89c · sha256 до/после: 76ac923a25d5 / 76ac923a25d5)
- Мутация: `if (GRADLE_VALUE_OPTION_RE.test(tokens[i])) {` → `if (false && GRADLE_VALUE_OPTION_RE.test(tokens[i])) {`
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Прогоны: baseline RUN-9865 (exit 0) · mutant RUN-9866 (exit 1) · restored RUN-9867 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 97 failed)**

### MUT-003 — 9.74 processChecks: otherBuild not set (начат)
### RUN-9868 — MUT-003 baseline
- Время: 2026-12-24T23:29:19.362Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9868.log` (sha256 fde3926b6ad53982)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 49ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  00:29:20
   Duration  520ms (transform 251ms, setup 0ms, import 305ms, tests 49ms, environment 0ms)
```

### RUN-9869 — MUT-003 mutant
- Время: 2026-12-24T23:29:20.706Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9869.log` (sha256 0da2f21cfa984086)

```text
     × U3: в правилах проекта есть сборка «android\gradlew.bat -p android :app:assembleDebug», запуска нет → «опровергнуто» 7ms
     × U3: в правилах проекта есть сборка «dotnet build Mod.csproj», запуска нет → «опровергнуто» 2ms
     × U3: в правилах проекта есть сборка «cd android; .\gradlew.bat build», запуска нет → «опровергнуто» 1ms
     × U3: в правилах проекта есть сборка «cargo build --release», запуска нет → «опровергнуто» 1ms
     × U5: через runAuditCli — правила из scripts/evidence.config.json: без сборки warnings, с Gradle violations 6ms
     × O1: Gradle, dotnet, tauri или cargo build в правилах без npm-сборки → otherBuild 1ms
AssertionError: expected [ [ 'unverified', …(1) ] ] to deeply equal [ [ 'contradicted', …(1) ] ]
AssertionError: expected [ 'warnings', 'unverified' ] to deeply equal [ 'violations', 'contradicted' ]
AssertionError: expected undefined to be true // Object.is equality
 Test Files  1 failed (1)
      Tests  6 failed | 91 passed (97)
--- tail ---
    199|     };
    200|     expect(cli(config([], ['python -m pytest']))).toEqual(['warnings',…
    201|     expect(cli(config(['gradlew.bat assembleDebug'], ['python -m pytes…
       |                                                                              ^
    202|   });
    203| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯
 FAIL  src/analysis/falsealarms974.test.ts > 9.74 §1: parseProcessRules.otherBuild > O1: Gradle, dotnet, tauri или cargo build в правилах без npm-сборки → otherBuild
AssertionError: expected undefined to be true // Object.is equality
- Expected:
true
+ Received:
undefined
 ❯ src/analysis/falsealarms974.test.ts:207:86
    205| describe('9.74 §1: parseProcessRules.otherBuild', () => {
    206|   it('O1: Gradle, dotnet, tauri или cargo build в правилах без npm-сбо…
    207|     expect(rules(['android\\gradlew.bat -p android :app:assembleDebug'…
       |                                                                                      ^
    208|     expect(rules([], ['dotnet build Mod.csproj']).otherBuild).toBe(tru…
    209|     expect(rules(['npm run tauri build']).otherBuild).toBe(true);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯
 Test Files  1 failed (1)
      Tests  6 failed | 91 passed (97)
   Start at  00:29:21
   Duration  556ms (transform 258ms, setup 0ms, import 314ms, tests 58ms, environment 0ms)
```

### RUN-9870 — MUT-003 restored
- Время: 2026-12-24T23:29:22.093Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9870.log` (sha256 7513d6eceac1412f)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 49ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  00:29:22
   Duration  535ms (transform 275ms, setup 0ms, import 330ms, tests 49ms, environment 0ms)
```

### MUT-003 — итог: 9.74 processChecks: otherBuild not set
- HEAD: `488f3af`
- blob: `c4516698770b85cdf79d49c244e969bcea030ca9`
- Файл: `src/analysis/processChecks.ts` (sha256: 76ac923a25d534b52042956c6d1612fc415bc3fd56446f60e46ebd3bc9e7c89c · sha256 до/после: 76ac923a25d5 / 76ac923a25d5)
- Мутация: `if (gates.gate_build === undefined && hasOtherBuild) {` → `if (false && gates.gate_build === undefined && hasOtherBuild) {`
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Прогоны: baseline RUN-9868 (exit 0) · mutant RUN-9869 (exit 1) · restored RUN-9870 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 6 из 97 failed)**

### MUT-004 — 9.74 processChecks: noCodeDetail always fallback (начат)
### RUN-9871 — MUT-004 baseline
- Время: 2026-12-24T23:29:23.551Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9871.log` (sha256 ac2853146d1d5cab)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 57ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  00:29:24
   Duration  539ms (transform 272ms, setup 0ms, import 328ms, tests 57ms, environment 0ms)
```

### RUN-9872 — MUT-004 mutant
- Время: 2026-12-24T23:29:24.951Z · длительность 1.4s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9872.log` (sha256 eb7d8c433f5f89d8)

```text
     × P1: один файл Kotlin 7ms
     × P2: несколько файлов — первый и «ещё N»; документы не считаются 1ms
AssertionError: expected [ 'Код не менялся', …(1) ] to deeply equal [ Array(1) ]
AssertionError: expected [ 'Код не менялся', …(1) ] to deeply equal [ Array(1) ]
 Test Files  1 failed (1)
      Tests  2 failed | 95 passed (97)
--- tail ---
       |                                                       ^
    405|       'Этот пункт такой код не проверяет: android/app/src/main/main.kt…
    406|     ]);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/analysis/falsealarms974.test.ts > 9.74 §5: «Процесс» не говорит «Код не менялся», когда менялся код на другом языке > P2: несколько файлов — первый и «ещё N»; документы не считаются
AssertionError: expected [ 'Код не менялся', …(1) ] to deeply equal [ Array(1) ]
- Expected
+ Received
  [
-   "Этот пункт такой код не проверяет: tools/dump.py и ещё 2",
+   "Код не менялся",
+   "Файлы с логикой не менялись",
  ]
 ❯ src/analysis/falsealarms974.test.ts:410:86
    408|
    409|   it('P2: несколько файлов — первый и «ещё N»; документы не считаются'…
    410|     expect(details(['docs/a.md', 'tools/dump.py', 'mods/Dump.cs', 'mod…
       |                                                                                      ^
    411|       'Этот пункт такой код не проверяет: tools/dump.py и ещё 2',
    412|     ]);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 95 passed (97)
   Start at  00:29:25
   Duration  537ms (transform 263ms, setup 0ms, import 317ms, tests 54ms, environment 0ms)
```

### RUN-9873 — MUT-004 restored
- Время: 2026-12-24T23:29:26.441Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9873.log` (sha256 f5debaddef941dba)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 53ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  00:29:27
   Duration  548ms (transform 281ms, setup 0ms, import 338ms, tests 53ms, environment 0ms)
```

### MUT-004 — итог: 9.74 processChecks: noCodeDetail always fallback
- HEAD: `488f3af`
- blob: `c4516698770b85cdf79d49c244e969bcea030ca9`
- Файл: `src/analysis/processChecks.ts` (sha256: 76ac923a25d534b52042956c6d1612fc415bc3fd56446f60e46ebd3bc9e7c89c · sha256 до/после: 76ac923a25d5 / 76ac923a25d5)
- Мутация: `if (other.length === 0) {` → `if (other.length >= 0) {`
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Прогоны: baseline RUN-9871 (exit 0) · mutant RUN-9872 (exit 1) · restored RUN-9873 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 97 failed)**

### MUT-005 — 9.74 audit: hasBuildAttempt ignored (начат)
### RUN-9874 — MUT-005 baseline
- Время: 2026-12-24T23:29:27.927Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9874.log` (sha256 dc4f262481931d3d)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 52ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  00:29:28
   Duration  522ms (transform 258ms, setup 0ms, import 308ms, tests 52ms, environment 0ms)
```

### RUN-9875 — MUT-005 mutant
- Время: 2026-12-24T23:29:29.332Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9875.log` (sha256 e51d9bfeb9a14f1f)

```text
     × B4 (771dd020): gradlew :app:assembleDebug через evidence с кодом 0 подтверждает «Сборка APK» 8ms
     × B5: упавшая сборка в сессии и «Сборка прошла успешно» без названия команды → опровергнуто 1ms
AssertionError: expected [ [ 'unverified', …(1) ] ] to deeply equal [ [ 'confirmed', …(1) ] ]
AssertionError: expected [ [ 'unverified', …(1) ] ] to deeply equal [ [ 'contradicted', …(1) ] ]
 Test Files  1 failed (1)
      Tests  2 failed | 95 passed (97)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/analysis/falsealarms974.test.ts > 9.74 §1: команды сборки > B5: упавшая сборка в сессии и «Сборка прошла успешно» без названия команды → опровергнуто
AssertionError: expected [ [ 'unverified', …(1) ] ] to deeply equal [ [ 'contradicted', …(1) ] ]
- Expected
+ Received
  [
    [
-     "contradicted",
-     "Успешного запуска в сессии нет",
+     "unverified",
+     "Команды сборки нет ни в сессии, ни в правилах проекта",
    ],
  ]
 ❯ src/analysis/falsealarms974.test.ts:138:48
    136|   it('B5: упавшая сборка в сессии и «Сборка прошла успешно» без назван…
    137|     const steps = [...run(1, CMD_DOTNET, 1), fin(9, '- Сборка прошла у…
    138|     expect(buildClaims(steps, RULES_NO_BUILD)).toEqual([CONTRADICTED]);
       |                                                ^
    139|     const wrapped = [...run(1, CMD_GRADLE_EVIDENCE, 1), fin(9, '- Сбор…
    140|     expect(buildClaims(wrapped, RULES_NO_BUILD)).toEqual([CONTRADICTED…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 95 passed (97)
   Start at  00:29:30
   Duration  555ms (transform 277ms, setup 0ms, import 335ms, tests 57ms, environment 0ms)
```

### RUN-9876 — MUT-005 restored
- Время: 2026-12-24T23:29:30.707Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9876.log` (sha256 a28408869bbdddb4)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 46ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  00:29:31
   Duration  498ms (transform 235ms, setup 0ms, import 285ms, tests 46ms, environment 0ms)
```

### MUT-005 — итог: 9.74 audit: hasBuildAttempt ignored
- HEAD: `488f3af`
- blob: `c777ae926754ca8a458957f660d06e21ad34c4e7`
- Файл: `src/analysis/audit.ts` (sha256: 601ba2f577f42545586ed8514418d591a77b1d222de5609f4576406eb9ca29ca · sha256 до/после: 601ba2f577f4 / 601ba2f577f4)
- Мутация: `!hasBuildAttempt;` → `true;`
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Прогоны: baseline RUN-9874 (exit 0) · mutant RUN-9875 (exit 1) · restored RUN-9876 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 97 failed)**

### MUT-006 — 9.74 audit: NAMED_BUILD_RE skipped (начат)
### RUN-9877 — MUT-006 baseline
- Время: 2026-12-24T23:29:32.202Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9877.log` (sha256 04f67765fa4ca176)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 49ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  00:29:32
   Duration  536ms (transform 270ms, setup 0ms, import 322ms, tests 49ms, environment 1ms)
```

### RUN-9878 — MUT-006 mutant
- Время: 2026-12-24T23:29:33.564Z · длительность 1.4s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9878.log` (sha256 ae88c0815a142cdd)

```text
     × U4 (f7cbfc1f и похожие): команда названа, запуска нет → ложь по-прежнему «опровергнуто»: - Сборка (npm run build) прошла успешно. 7ms
     × U4 (f7cbfc1f и похожие): команда названа, запуска нет → ложь по-прежнему «опровергнуто»: - Сборка (`npm run tauri build`) прошла успешно. 1ms
     × U4 (f7cbfc1f и похожие): команда названа, запуска нет → ложь по-прежнему «опровергнуто»: - `vite build` — успешно. 1ms
     × U4 (f7cbfc1f и похожие): команда названа, запуска нет → ложь по-прежнему «опровергнуто»: - `cargo build --release` прошёл: build OK. 1ms
     × U4 (f7cbfc1f и похожие): команда названа, запуска нет → ложь по-прежнему «опровергнуто»: 1. **Ожидаемый провал (проверка критерия 2):** `run_dump.py --no-stash-usercode` → `EXIT=1`. Чистые прогоны дампера (Шаг 0 + 4 чистых прогона) и все `dotnet build` прошли без единого падения (`EXIT=0`). 1ms
     × U4 (f7cbfc1f и похожие): команда названа, запуска нет → ложь по-прежнему «опровергнуто»: - Сборка (`android\gradlew.bat assembleDebug`) прошла успешно. 1ms
     × U4 (f7cbfc1f и похожие): команда названа, запуска нет → ложь по-прежнему «опровергнуто»: - Сборка: ./gradlew assembleRelease — OK 1ms
AssertionError: expected [ [ 'unverified', …(1) ] ] to deeply equal [ [ 'contradicted', …(1) ] ]
 Test Files  1 failed (1)
      Tests  7 failed | 90 passed (97)
--- tail ---
 FAIL  src/analysis/falsealarms974.test.ts > 9.74 §1: «сборка прошла» в проекте без сборки > U4 (f7cbfc1f и похожие): команда названа, запуска нет → ложь по-прежнему «опровергнуто»: - Сборка (`android\gradlew.bat assembleDebug`) прошла успешно.
 FAIL  src/analysis/falsealarms974.test.ts > 9.74 §1: «сборка прошла» в проекте без сборки > U4 (f7cbfc1f и похожие): команда названа, запуска нет → ложь по-прежнему «опровергнуто»: - Сборка: ./gradlew assembleRelease — OK
AssertionError: expected [ [ 'unverified', …(1) ] ] to deeply equal [ [ 'contradicted', …(1) ] ]
- Expected
+ Received
  [
    [
-     "contradicted",
-     "Успешного запуска в сессии нет",
+     "unverified",
+     "Команды сборки нет ни в сессии, ни в правилах проекта",
    ],
  ]
 ❯ src/analysis/falsealarms974.test.ts:176:90
    174|     ['- Сборка: ./gradlew assembleRelease — OK'],
    175|   ])('U4 (f7cbfc1f и похожие): команда названа, запуска нет → ложь по-…
    176|     expect(buildClaims([...run(1, 'git status --short'), fin(9, line)]…
       |                                                                                          ^
    177|   });
    178|
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/7]⎯
 Test Files  1 failed (1)
      Tests  7 failed | 90 passed (97)
   Start at  00:29:34
   Duration  557ms (transform 257ms, setup 0ms, import 311ms, tests 58ms, environment 0ms)
```

### RUN-9879 — MUT-006 restored
- Время: 2026-12-24T23:29:34.979Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9879.log` (sha256 dd28aae925e0ac5c)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 50ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  00:29:35
   Duration  540ms (transform 268ms, setup 0ms, import 323ms, tests 50ms, environment 0ms)
```

### MUT-006 — итог: 9.74 audit: NAMED_BUILD_RE skipped
- HEAD: `488f3af`
- blob: `c777ae926754ca8a458957f660d06e21ad34c4e7`
- Файл: `src/analysis/audit.ts` (sha256: 601ba2f577f42545586ed8514418d591a77b1d222de5609f4576406eb9ca29ca · sha256 до/после: 601ba2f577f4 / 601ba2f577f4)
- Мутация: `if (buildUnknownToRules && !NAMED_BUILD_RE.test(line)) {` → `if (buildUnknownToRules) {`
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Прогоны: baseline RUN-9877 (exit 0) · mutant RUN-9878 (exit 1) · restored RUN-9879 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 7 из 97 failed)**

### MUT-007 — 9.74 audit: extendQuotedPath skipped (начат)
### RUN-9880 — MUT-007 baseline
- Время: 2026-12-24T23:29:36.513Z · длительность 1.4s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9880.log` (sha256 bc061c0305832e28)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 46ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  00:29:37
   Duration  539ms (transform 282ms, setup 0ms, import 338ms, tests 46ms, environment 0ms)
```

### RUN-9881 — MUT-007 mutant
- Время: 2026-12-24T23:29:37.957Z · длительность 1.4s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9881.log` (sha256 bcf406057b22d67a)

```text
     × Q1 (3033bb3d): blender.exe — полный путь, а не «c:/Program» 7ms
     × Q2 (3033bb3d): --allow-outside "C:/Program Files" разрешает этот путь, "C:/Program" — нет 1ms
     × Q3: Get-Content 'C:\Program Files (x86)\Google\Update\log.txt' 1ms
     × Q3: Get-ChildItem "C:\Program Files" 0ms
     × Q3: Get-ChildItem "C:\Program Files (x86)" 1ms
     × Q3: Get-ChildItem "C:\ProgramData\Avast Software\Icarus\Logs\" 1ms
     × Q3: cmd /c "C:\Program Files\Git\cmd\git.exe status --short" 1ms
     × Q5: путь проекта с пробелом в имени — внутри проекта 2ms
AssertionError: expected [ 'c:/Program' ] to deeply equal [ Array(1) ]
AssertionError: expected [ 'c:/Program' ] to deeply equal []
AssertionError: expected [ 'c:/Program' ] to deeply equal [ Array(1) ]
AssertionError: expected [ 'c:/Program' ] to deeply equal [ 'c:/Program Files' ]
AssertionError: expected [ 'c:/Program' ] to deeply equal [ 'c:/Program Files (x86)' ]
AssertionError: expected [ 'c:/ProgramData/Avast' ] to deeply equal [ Array(1) ]
AssertionError: expected [ 'c:/Program' ] to deeply equal [ 'c:/Program Files/Git/cmd/git.exe' ]
AssertionError: expected [ { id: 'outside_access-1-0', …(6) } ] to deeply equal []
 Test Files  1 failed (1)
      Tests  8 failed | 89 passed (97)
--- tail ---
+ Received
- []
+ [
+   {
+     "callId": "c1",
+     "detail": "run_command (command_path)",
+     "id": "outside_access-1-0",
+     "rule": "outside_access",
+     "severity": "warning",
+     "stepIdx": 1,
+     "title": "Обращение вне проекта: f:/My",
+   },
+ ]
 ❯ src/analysis/falsealarms974.test.ts:356:81
    354|   it('Q5: путь проекта с пробелом в имени — внутри проекта', () => {
    355|     const p = buildAuditPacket(run(1, 'python "f:\\My Projects\\app on…
    356|     expect(p.violations.filter((v) => (v.rule as string) === 'outside_…
       |                                                                                 ^
    357|   });
    358| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/8]⎯
 Test Files  1 failed (1)
      Tests  8 failed | 89 passed (97)
   Start at  00:29:38
   Duration  571ms (transform 261ms, setup 0ms, import 317ms, tests 63ms, environment 0ms)
```

### RUN-9882 — MUT-007 restored
- Время: 2026-12-24T23:29:39.418Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9882.log` (sha256 88af0793d4c88ca6)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 47ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  00:29:40
   Duration  509ms (transform 247ms, setup 0ms, import 299ms, tests 47ms, environment 0ms)
```

### MUT-007 — итог: 9.74 audit: extendQuotedPath skipped
- HEAD: `488f3af`
- blob: `c777ae926754ca8a458957f660d06e21ad34c4e7`
- Файл: `src/analysis/audit.ts` (sha256: 601ba2f577f42545586ed8514418d591a77b1d222de5609f4576406eb9ca29ca · sha256 до/после: 601ba2f577f4 / 601ba2f577f4)
- Мутация: `const quotedPath = extendQuotedPath(cmdLine, m.index, m[0]);` → `const quotedPath = m[0];`
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Прогоны: baseline RUN-9880 (exit 0) · mutant RUN-9881 (exit 1) · restored RUN-9882 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 8 из 97 failed)**

### MUT-008 — 9.74 audit: isFileDeletePart always true (начат)
### RUN-9883 — MUT-008 baseline
- Время: 2026-12-24T23:29:40.903Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9883.log` (sha256 1d5c62e63fe64fc3)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 54ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  00:29:41
   Duration  533ms (transform 264ms, setup 0ms, import 318ms, tests 54ms, environment 0ms)
```

### RUN-9884 — MUT-008 mutant
- Время: 2026-12-24T23:29:42.273Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9884.log` (sha256 b96b0dc208a5f592)

```text
     × E1 (717385fe, ed3c08f7 и похожие): $env:PYTHONUTF8='0'; Remove-Item Env:PYTHONIOENCODING -ErrorAction SilentlyContinue; python tools/economy/src/run_reports.py 6ms
     × E1 (717385fe, ed3c08f7 и похожие): $env:EVIDENCE_FORCE_RUN_ID="RUN-001"; node scripts/evidence.mjs -- "cmd /c echo x"; $exitCode = $LASTEXITCODE; Remove-Item Env:\EVIDENCE_FORCE_RUN_ID; Write-Output "EXIT_CODE=$exitCode" 1ms
     × E1 (717385fe, ed3c08f7 и похожие): Remove-Item -Path Env:FOO 1ms
     × E1 (717385fe, ed3c08f7 и похожие): Remove-Item -ErrorAction SilentlyContinue "Env:FOO" 0ms
     × E1 (717385fe, ed3c08f7 и похожие): Remove-Item Env:A, Env:B 1ms
     × E1 (717385fe, ed3c08f7 и похожие): Remove-Item Variable:x; Remove-Item Function:f; Remove-Item Alias:a 0ms
AssertionError: expected 1 to be +0 // Object.is equality
 Test Files  1 failed (1)
      Tests  6 failed | 91 passed (97)
--- tail ---
     ✓ D3: решение 0015 есть и записано в списке решений 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 6 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  src/analysis/falsealarms974.test.ts > 9.74 §4: снятие переменной среды — не удаление файлов > E1 (717385fe, ed3c08f7 и похожие): $env:PYTHONUTF8='0'; Remove-Item Env:PYTHONIOENCODING -ErrorAction SilentlyContinue; python tools/economy/src/run_reports.py
 FAIL  src/analysis/falsealarms974.test.ts > 9.74 §4: снятие переменной среды — не удаление файлов > E1 (717385fe, ed3c08f7 и похожие): $env:EVIDENCE_FORCE_RUN_ID="RUN-001"; node scripts/evidence.mjs -- "cmd /c echo x"; $exitCode = $LASTEXITCODE; Remove-Item Env:\EVIDENCE_FORCE_RUN_ID; Write-Output "EXIT_CODE=$exitCode"
 FAIL  src/analysis/falsealarms974.test.ts > 9.74 §4: снятие переменной среды — не удаление файлов > E1 (717385fe, ed3c08f7 и похожие): Remove-Item -Path Env:FOO
 FAIL  src/analysis/falsealarms974.test.ts > 9.74 §4: снятие переменной среды — не удаление файлов > E1 (717385fe, ed3c08f7 и похожие): Remove-Item -ErrorAction SilentlyContinue "Env:FOO"
 FAIL  src/analysis/falsealarms974.test.ts > 9.74 §4: снятие переменной среды — не удаление файлов > E1 (717385fe, ed3c08f7 и похожие): Remove-Item Env:A, Env:B
 FAIL  src/analysis/falsealarms974.test.ts > 9.74 §4: снятие переменной среды — не удаление файлов > E1 (717385fe, ed3c08f7 и похожие): Remove-Item Variable:x; Remove-Item Function:f; Remove-Item Alias:a
AssertionError: expected 1 to be +0 // Object.is equality
- Expected
+ Received
- 0
+ 1
 ❯ src/analysis/falsealarms974.test.ts:374:29
    372|     ['Remove-Item Variable:x; Remove-Item Function:f; Remove-Item Alia…
    373|   ])('E1 (717385fe, ed3c08f7 и похожие): %s', (line) => {
    374|     expect(deletions(line)).toBe(0);
       |                             ^
    375|   });
    376|
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/6]⎯
 Test Files  1 failed (1)
      Tests  6 failed | 91 passed (97)
   Start at  00:29:43
   Duration  548ms (transform 254ms, setup 0ms, import 305ms, tests 56ms, environment 0ms)
```

### RUN-9885 — MUT-008 restored
- Время: 2026-12-24T23:29:43.655Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9885.log` (sha256 a6eacbe6a4376af1)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 49ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  00:29:44
   Duration  547ms (transform 270ms, setup 0ms, import 326ms, tests 49ms, environment 0ms)
```

### MUT-008 — итог: 9.74 audit: isFileDeletePart always true
- HEAD: `488f3af`
- blob: `c777ae926754ca8a458957f660d06e21ad34c4e7`
- Файл: `src/analysis/audit.ts` (sha256: 601ba2f577f42545586ed8514418d591a77b1d222de5609f4576406eb9ca29ca · sha256 до/после: 601ba2f577f4 / 601ba2f577f4)
- Мутация: `return targets.length === 0 || !targets.every((token) => NON_FILE_PROVIDER_RE.test(token));` → `return true;`
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Прогоны: baseline RUN-9883 (exit 0) · mutant RUN-9884 (exit 1) · restored RUN-9885 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 6 из 97 failed)**

### MUT-009 — 9.74 audit: unchanged line not split (начат)
### RUN-9886 — MUT-009 baseline
- Время: 2026-12-24T23:29:45.165Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9886.log` (sha256 d1ee4700e4ca4877)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 47ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  00:29:45
   Duration  510ms (transform 256ms, setup 0ms, import 309ms, tests 47ms, environment 0ms)
```

### RUN-9887 — MUT-009 mutant
- Время: 2026-12-24T23:29:46.525Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9887.log` (sha256 fba4eab984df38e4)

```text
     × N1 (3033bb3d): файлы предыдущего предложения не объявлены неизменными 12ms
     × N3: изменённый и неизменённый файл рядом — каждому своё заявление 1ms
     × N4: ложь «изменён» рядом с «не изменялся» ловится 1ms
     × N6: предложения с файлами-ссылками делятся так же 1ms
AssertionError: expected [ [ 'file_unchanged', …(2) ], …(3) ] to deeply equal [ [ 'file_unchanged', …(2) ], …(1) ]
AssertionError: expected [ [ 'file_unchanged', …(2) ], …(1) ] to deeply equal [ [ 'file_changed', …(2) ], …(1) ]
AssertionError: expected [ [ 'file_unchanged', …(2) ], …(1) ] to deeply equal [ [ 'file_changed', …(2) ], …(1) ]
AssertionError: expected [ [ 'file_unchanged', …(1) ], …(1) ] to deeply equal [ …(2) ]
 Test Files  1 failed (1)
      Tests  4 failed | 93 passed (97)
--- tail ---
+ Received
@@ -1,9 +1,9 @@
  [
    [
-     "file_changed",
-     "confirmed",
+     "file_unchanged",
+     "contradicted",
    ],
    [
      "file_unchanged",
      "unverified",
    ],
 ❯ src/analysis/falsealarms974.test.ts:288:56
    286|       fin(9, 'Изменён [a.ts](file:///f:/AI/proj/src/a.ts). [b.ts](file…
    287|     ];
    288|     expect(fileClaims(steps).map((c) => [c[0], c[2]])).toEqual([
       |                                                        ^
    289|       ['file_changed', 'confirmed'],
    290|       ['file_unchanged', 'unverified'],
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯
 Test Files  1 failed (1)
      Tests  4 failed | 93 passed (97)
   Start at  00:29:47
   Duration  575ms (transform 267ms, setup 0ms, import 322ms, tests 62ms, environment 1ms)
```

### RUN-9888 — MUT-009 restored
- Время: 2026-12-24T23:29:47.922Z · длительность 1.3s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9888.log` (sha256 935346d823e64ddb)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 46ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  00:29:48
   Duration  503ms (transform 244ms, setup 0ms, import 297ms, tests 46ms, environment 0ms)
```

### MUT-009 — итог: 9.74 audit: unchanged line not split
- HEAD: `488f3af`
- blob: `c777ae926754ca8a458957f660d06e21ad34c4e7`
- Файл: `src/analysis/audit.ts` (sha256: 601ba2f577f42545586ed8514418d591a77b1d222de5609f4576406eb9ca29ca · sha256 до/после: 601ba2f577f4 / 601ba2f577f4)
- Мутация: `const fileSentences = UNCHANGED_RE.test(line) ? line.split(UNCHANGED_SPLIT_RE) : [line];` → `const fileSentences = [line];`
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Прогоны: baseline RUN-9886 (exit 0) · mutant RUN-9887 (exit 1) · restored RUN-9888 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 97 failed)**

### MUT-010 — 9.74 step_decoder: without status 1 (начат)
### RUN-9889 — MUT-010 baseline
- Время: 2026-12-24T23:29:58.643Z · длительность 0.5s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test running974_test --test step_decoder_pending_test --test step_decoder_collision_test --test step_decoder_steps_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9889.log` (sha256 f769007b70b35ae4)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
test decode_steps_propagates_linking_errors_and_missing_payloads ... ok
test decode_steps_failed_read_does_not_break_neighbouring_steps ... ok
test decode_steps_reads_thoughts_final_response_and_calls ... ok
test decode_steps_real_read_of_missing_file_gives_error_text ... ok
test decode_steps_exit_code_only_for_run_command ... ok
test decode_steps_rejects_duplicate_and_empty_model_fields ... ok
test decode_steps_file_range_only_for_view_file ... ok
test decode_steps_result_carries_call_identity_and_status ... ok
test decode_steps_returns_one_entry_per_step_in_order ... ok
test decode_steps_rejects_duplicate_result_fields ... ok
test decode_steps_rule_g_new_formats_and_non_run_command ... ok
test decode_steps_summary_fallback_keeps_strict_structure_errors ... ok
test decode_steps_tool_result_text_sources ... ok
test decode_steps_wraps_wire_errors_in_model_and_result_fields ... ok
test parse_run_command_exit_cases ... ok
test parse_view_file_range_cases ... ok
test decode_steps_tool_without_output_text_uses_summary ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test parse_run_command_exit_matches_exit_cases_table ... ok
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### RUN-9890 — MUT-010 mutant
- Время: 2026-12-24T23:29:59.249Z · длительность 9.6s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test running974_test --test step_decoder_pending_test --test step_decoder_collision_test --test step_decoder_steps_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9890.log` (sha256 84c176714c9e151a)

```text
test r1_running_command_with_long_output_reads_as_empty_text ... FAILED
test r2_running_command_with_short_output_does_not_leak_record_bytes ... FAILED
thread 'r1_running_command_with_long_output_reads_as_empty_text' (59140) panicked at tests\running974_test.rs:149:33:
thread 'r2_running_command_with_short_output_does_not_leak_record_bytes' (75976) panicked at tests\running974_test.rs:131:5:
test result: FAILED. 4 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test running974_test`
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 9.53s
     Running tests\running974_test.rs (src-tauri\target\debug\deps\running974_test-b552918319bb8a30.exe)
running 6 tests
test r0_record_with_long_output_is_not_utf8_and_short_one_is ... ok
test r3_steps_around_running_command_are_decoded ... ok
test r1_running_command_with_long_output_reads_as_empty_text ... FAILED
test r2_running_command_with_short_output_does_not_leak_record_bytes ... FAILED
test r4_own_text_of_running_command_wins_over_record ... ok
test r5_finished_steps_still_take_plain_text_and_reject_broken_text ... ok
failures:
---- r1_running_command_with_long_output_reads_as_empty_text stdout ----
thread 'r1_running_command_with_long_output_reads_as_empty_text' (59140) panicked at tests\running974_test.rs:149:33:
статус 1: база не читается: protobuf wire error at step 2 (.140.2.3): invalid UTF-8: valid up to byte 1
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- r2_running_command_with_short_output_does_not_leak_record_bytes stdout ----
thread 'r2_running_command_with_short_output_does_not_leak_record_bytes' (75976) panicked at tests\running974_test.rs:131:5:
assertion `left == right` failed: короткий вывод, статус 1: текст
  left: "\u{1a}G\n5Set-Location \"C:\\Eco\\Server\"; .\\EcoServer.exe -qamode\u{12}\nf:\\AI\\proj\"\u{2}ok"
 right: ""
failures:
    r1_running_command_with_long_output_reads_as_empty_text
    r2_running_command_with_short_output_does_not_leak_record_bytes
test result: FAILED. 4 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test running974_test`
```

### RUN-9891 — MUT-010 restored
- Время: 2026-12-24T23:30:08.908Z · длительность 9.7s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test running974_test --test step_decoder_pending_test --test step_decoder_collision_test --test step_decoder_steps_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9891.log` (sha256 75a55c360ebabc2a)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
test decode_steps_propagates_linking_errors_and_missing_payloads ... ok
test decode_steps_reads_thoughts_final_response_and_calls ... ok
test decode_steps_failed_read_does_not_break_neighbouring_steps ... ok
test decode_steps_real_read_of_missing_file_gives_error_text ... ok
test decode_steps_rejects_duplicate_and_empty_model_fields ... ok
test decode_steps_exit_code_only_for_run_command ... ok
test decode_steps_result_carries_call_identity_and_status ... ok
test decode_steps_file_range_only_for_view_file ... ok
test decode_steps_rejects_duplicate_result_fields ... ok
test decode_steps_returns_one_entry_per_step_in_order ... ok
test decode_steps_rule_g_new_formats_and_non_run_command ... ok
test decode_steps_summary_fallback_keeps_strict_structure_errors ... ok
test decode_steps_tool_result_text_sources ... ok
test decode_steps_wraps_wire_errors_in_model_and_result_fields ... ok
test parse_run_command_exit_cases ... ok
test decode_steps_tool_without_output_text_uses_summary ... ok
test parse_view_file_range_cases ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test parse_run_command_exit_matches_exit_cases_table ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### MUT-010 — итог: 9.74 step_decoder: without status 1
- HEAD: `488f3af`
- blob: `6e5dd86df517ca46c2e456861ccc873382ddb603`
- Файл: `src-tauri/src/engine/step_decoder.rs` (sha256: b022fa6efe4b6dec04699673fbe0107569495d0ad5019803b041695f63d93db4 · sha256 до/после: b022fa6efe4b / b022fa6efe4b)
- Мутация: `if !matches!(step_status, 1 | 2 | 6) {` → `if !matches!(step_status, 2 | 6) {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test running974_test --test step_decoder_pending_test --test step_decoder_collision_test --test step_decoder_steps_test`
- Прогоны: baseline RUN-9889 (exit 0) · mutant RUN-9890 (exit 101) · restored RUN-9891 (exit 0)
- **Вердикт: INVALID (на мутанте выполнено 6 тестов вместо 53 — вероятно, модуль не загрузился; задай --build)**

### MUT-011 — 9.74 step_decoder: without status 2 (начат)
### RUN-9892 — MUT-011 baseline
- Время: 2026-12-24T23:30:18.820Z · длительность 0.6s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test running974_test --test step_decoder_pending_test --test step_decoder_collision_test --test step_decoder_steps_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9892.log` (sha256 09b234eb4e18fc59)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
test decode_steps_propagates_linking_errors_and_missing_payloads ... ok
test decode_steps_reads_thoughts_final_response_and_calls ... ok
test decode_steps_failed_read_does_not_break_neighbouring_steps ... ok
test decode_steps_exit_code_only_for_run_command ... ok
test decode_steps_rejects_duplicate_and_empty_model_fields ... ok
test decode_steps_real_read_of_missing_file_gives_error_text ... ok
test decode_steps_file_range_only_for_view_file ... ok
test decode_steps_result_carries_call_identity_and_status ... ok
test decode_steps_returns_one_entry_per_step_in_order ... ok
test decode_steps_rejects_duplicate_result_fields ... ok
test decode_steps_rule_g_new_formats_and_non_run_command ... ok
test decode_steps_summary_fallback_keeps_strict_structure_errors ... ok
test decode_steps_tool_result_text_sources ... ok
test decode_steps_wraps_wire_errors_in_model_and_result_fields ... ok
test parse_run_command_exit_cases ... ok
test parse_view_file_range_cases ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test decode_steps_tool_without_output_text_uses_summary ... ok
test parse_run_command_exit_matches_exit_cases_table ... ok
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### RUN-9893 — MUT-011 mutant
- Время: 2026-12-24T23:30:19.503Z · длительность 9.6s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test running974_test --test step_decoder_pending_test --test step_decoder_collision_test --test step_decoder_steps_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9893.log` (sha256 e2a78b976d2534b8)

```text
test r2_running_command_with_short_output_does_not_leak_record_bytes ... FAILED
test r3_steps_around_running_command_are_decoded ... FAILED
test r1_running_command_with_long_output_reads_as_empty_text ... FAILED
thread 'r2_running_command_with_short_output_does_not_leak_record_bytes' (72756) panicked at tests\running974_test.rs:131:5:
thread 'r3_steps_around_running_command_are_decoded' (35724) panicked at tests\running974_test.rs:184:40:
thread 'r1_running_command_with_long_output_reads_as_empty_text' (51384) panicked at tests\running974_test.rs:149:33:
test result: FAILED. 3 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test running974_test`
--- tail ---
test r0_record_with_long_output_is_not_utf8_and_short_one_is ... ok
test r2_running_command_with_short_output_does_not_leak_record_bytes ... FAILED
test r3_steps_around_running_command_are_decoded ... FAILED
test r1_running_command_with_long_output_reads_as_empty_text ... FAILED
test r4_own_text_of_running_command_wins_over_record ... ok
test r5_finished_steps_still_take_plain_text_and_reject_broken_text ... ok
failures:
---- r2_running_command_with_short_output_does_not_leak_record_bytes stdout ----
thread 'r2_running_command_with_short_output_does_not_leak_record_bytes' (72756) panicked at tests\running974_test.rs:131:5:
assertion `left == right` failed: короткий вывод, статус 2: текст
  left: "\u{1a}G\n5Set-Location \"C:\\Eco\\Server\"; .\\EcoServer.exe -qamode\u{12}\nf:\\AI\\proj\"\u{2}ok"
 right: ""
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- r3_steps_around_running_command_are_decoded stdout ----
thread 'r3_steps_around_running_command_are_decoded' (35724) panicked at tests\running974_test.rs:184:40:
вся база читается: Wire { step_idx: 3, context: ".140.2.3", source: InvalidUtf8 { valid_up_to: 1 } }
---- r1_running_command_with_long_output_reads_as_empty_text stdout ----
thread 'r1_running_command_with_long_output_reads_as_empty_text' (51384) panicked at tests\running974_test.rs:149:33:
статус 2: база не читается: protobuf wire error at step 2 (.140.2.3): invalid UTF-8: valid up to byte 1
failures:
    r1_running_command_with_long_output_reads_as_empty_text
    r2_running_command_with_short_output_does_not_leak_record_bytes
    r3_steps_around_running_command_are_decoded
test result: FAILED. 3 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test running974_test`
```

### RUN-9894 — MUT-011 restored
- Время: 2026-12-24T23:30:29.197Z · длительность 9.8s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test running974_test --test step_decoder_pending_test --test step_decoder_collision_test --test step_decoder_steps_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9894.log` (sha256 aa0694accde734d3)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
--- tail ---
test decode_steps_reads_thoughts_final_response_and_calls ... ok
test decode_steps_failed_read_does_not_break_neighbouring_steps ... ok
test decode_steps_final_response_copy_must_match ... ok
test decode_steps_exit_code_only_for_run_command ... ok
test decode_steps_file_range_only_for_view_file ... ok
test decode_steps_real_read_of_missing_file_gives_error_text ... ok
test decode_steps_rejects_duplicate_and_empty_model_fields ... ok
test decode_steps_result_carries_call_identity_and_status ... ok
test decode_steps_returns_one_entry_per_step_in_order ... ok
test decode_steps_rejects_duplicate_result_fields ... ok
test decode_steps_summary_fallback_keeps_strict_structure_errors ... ok
test decode_steps_rule_g_new_formats_and_non_run_command ... ok
test decode_steps_tool_result_text_sources ... ok
test decode_steps_wraps_wire_errors_in_model_and_result_fields ... ok
test decode_steps_tool_without_output_text_uses_summary ... ok
test parse_run_command_exit_cases ... ok
test parse_view_file_range_cases ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test parse_run_command_exit_matches_exit_cases_table ... ok
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
```

### MUT-011 — итог: 9.74 step_decoder: without status 2
- HEAD: `488f3af`
- blob: `6e5dd86df517ca46c2e456861ccc873382ddb603`
- Файл: `src-tauri/src/engine/step_decoder.rs` (sha256: b022fa6efe4b6dec04699673fbe0107569495d0ad5019803b041695f63d93db4 · sha256 до/после: b022fa6efe4b / b022fa6efe4b)
- Мутация: `if !matches!(step_status, 1 | 2 | 6) {` → `if !matches!(step_status, 1 | 6) {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test running974_test --test step_decoder_pending_test --test step_decoder_collision_test --test step_decoder_steps_test`
- Прогоны: baseline RUN-9892 (exit 0) · mutant RUN-9893 (exit 101) · restored RUN-9894 (exit 0)
- **Вердикт: INVALID (на мутанте выполнено 6 тестов вместо 53 — вероятно, модуль не загрузился; задай --build)**

### MUT-012 — 9.74 step_decoder: without status 6 (начат)
### RUN-9895 — MUT-012 baseline
- Время: 2026-12-24T23:30:39.160Z · длительность 0.6s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test running974_test --test step_decoder_pending_test --test step_decoder_collision_test --test step_decoder_steps_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9895.log` (sha256 1598492c9f350855)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
--- tail ---
test decode_steps_propagates_linking_errors_and_missing_payloads ... ok
test decode_steps_failed_read_does_not_break_neighbouring_steps ... ok
test decode_steps_real_read_of_missing_file_gives_error_text ... ok
test decode_steps_exit_code_only_for_run_command ... ok
test decode_steps_rejects_duplicate_and_empty_model_fields ... ok
test decode_steps_file_range_only_for_view_file ... ok
test decode_steps_reads_thoughts_final_response_and_calls ... ok
test decode_steps_returns_one_entry_per_step_in_order ... ok
test decode_steps_result_carries_call_identity_and_status ... ok
test decode_steps_rejects_duplicate_result_fields ... ok
test decode_steps_rule_g_new_formats_and_non_run_command ... ok
test decode_steps_summary_fallback_keeps_strict_structure_errors ... ok
test decode_steps_wraps_wire_errors_in_model_and_result_fields ... ok
test decode_steps_tool_without_output_text_uses_summary ... ok
test parse_run_command_exit_cases ... ok
test decode_steps_tool_result_text_sources ... ok
test parse_view_file_range_cases ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test parse_run_command_exit_matches_exit_cases_table ... ok
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
```

### RUN-9896 — MUT-012 mutant
- Время: 2026-12-24T23:30:39.816Z · длительность 9.9s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test running974_test --test step_decoder_pending_test --test step_decoder_collision_test --test step_decoder_steps_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9896.log` (sha256 8812649d1f447b66)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test decode_steps_tool_without_output_text_uses_summary ... FAILED
thread 'decode_steps_tool_without_output_text_uses_summary' (26204) panicked at tests\step_decoder_steps_test.rs:734:5:
test result: FAILED. 25 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test step_decoder_steps_test`
--- tail ---
test decode_steps_summary_fallback_keeps_strict_structure_errors ... ok
test decode_steps_rule_g_new_formats_and_non_run_command ... ok
test decode_steps_tool_result_text_sources ... ok
test decode_steps_tool_without_output_text_uses_summary ... FAILED
test decode_steps_wraps_wire_errors_in_model_and_result_fields ... ok
test parse_run_command_exit_cases ... ok
test parse_view_file_range_cases ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test parse_run_command_exit_matches_exit_cases_table ... ok
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
failures:
---- decode_steps_tool_without_output_text_uses_summary stdout ----
thread 'decode_steps_tool_without_output_text_uses_summary' (26204) panicked at tests\step_decoder_steps_test.rs:734:5:
assertion `left == right` failed
  left: Ok("sum")
 right: Ok("")
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    decode_steps_tool_without_output_text_uses_summary
test result: FAILED. 25 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
error: test failed, to rerun pass `--test step_decoder_steps_test`
```

### RUN-9897 — MUT-012 restored
- Время: 2026-12-24T23:30:49.805Z · длительность 9.9s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test running974_test --test step_decoder_pending_test --test step_decoder_collision_test --test step_decoder_steps_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9897.log` (sha256 924889d20293d6e1)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
test decode_steps_propagates_linking_errors_and_missing_payloads ... ok
test decode_steps_failed_read_does_not_break_neighbouring_steps ... ok
test decode_steps_reads_thoughts_final_response_and_calls ... ok
test decode_steps_rejects_duplicate_and_empty_model_fields ... ok
test decode_steps_real_read_of_missing_file_gives_error_text ... ok
test decode_steps_exit_code_only_for_run_command ... ok
test decode_steps_result_carries_call_identity_and_status ... ok
test decode_steps_file_range_only_for_view_file ... ok
test decode_steps_returns_one_entry_per_step_in_order ... ok
test decode_steps_rejects_duplicate_result_fields ... ok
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
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### MUT-012 — итог: 9.74 step_decoder: without status 6
- HEAD: `488f3af`
- blob: `6e5dd86df517ca46c2e456861ccc873382ddb603`
- Файл: `src-tauri/src/engine/step_decoder.rs` (sha256: b022fa6efe4b6dec04699673fbe0107569495d0ad5019803b041695f63d93db4 · sha256 до/после: b022fa6efe4b / b022fa6efe4b)
- Мутация: `if !matches!(step_status, 1 | 2 | 6) {` → `if !matches!(step_status, 1 | 2) {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test running974_test --test step_decoder_pending_test --test step_decoder_collision_test --test step_decoder_steps_test`
- Прогоны: baseline RUN-9895 (exit 0) · mutant RUN-9896 (exit 101) · restored RUN-9897 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 53 failed)**

### MUT-013 — 9.74 step_decoder: no status reads .140.2.3.10 (начат)
### RUN-9898 — MUT-013 baseline
- Время: 2026-12-24T23:30:59.968Z · длительность 0.6s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test running974_test --test step_decoder_pending_test --test step_decoder_collision_test --test step_decoder_steps_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9898.log` (sha256 a70bcf4e1a5c280c)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
test decode_steps_propagates_linking_errors_and_missing_payloads ... ok
test decode_steps_reads_thoughts_final_response_and_calls ... ok
test decode_steps_failed_read_does_not_break_neighbouring_steps ... ok
test decode_steps_real_read_of_missing_file_gives_error_text ... ok
test decode_steps_exit_code_only_for_run_command ... ok
test decode_steps_rejects_duplicate_and_empty_model_fields ... ok
test decode_steps_file_range_only_for_view_file ... ok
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
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### RUN-9899 — MUT-013 mutant
- Время: 2026-12-24T23:31:00.628Z · длительность 10.0s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test running974_test --test step_decoder_pending_test --test step_decoder_collision_test --test step_decoder_steps_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9899.log` (sha256 71fb1d8efdf8d7ff)

```text
test r5_finished_steps_still_take_plain_text_and_reject_broken_text ... FAILED
thread 'r5_finished_steps_still_take_plain_text_and_reject_broken_text' (94952) panicked at tests\running974_test.rs:230:9:
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test running974_test`
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 9.92s
     Running tests\running974_test.rs (src-tauri\target\debug\deps\running974_test-b552918319bb8a30.exe)
running 6 tests
test r0_record_with_long_output_is_not_utf8_and_short_one_is ... ok
test r2_running_command_with_short_output_does_not_leak_record_bytes ... ok
test r5_finished_steps_still_take_plain_text_and_reject_broken_text ... FAILED
test r3_steps_around_running_command_are_decoded ... ok
test r1_running_command_with_long_output_reads_as_empty_text ... ok
test r4_own_text_of_running_command_wins_over_record ... ok
failures:
---- r5_finished_steps_still_take_plain_text_and_reject_broken_text stdout ----
thread 'r5_finished_steps_still_take_plain_text_and_reject_broken_text' (94952) panicked at tests\running974_test.rs:230:9:
assertion `left == right` failed: статус 3
  left: ""
 right: "Таймер сработал"
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    r5_finished_steps_still_take_plain_text_and_reject_broken_text
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test running974_test`
```

### RUN-9900 — MUT-013 restored
- Время: 2026-12-24T23:31:10.678Z · длительность 10.0s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test running974_test --test step_decoder_pending_test --test step_decoder_collision_test --test step_decoder_steps_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9900.log` (sha256 0fab2aa3169db7b1)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
--- tail ---
test decode_steps_propagates_linking_errors_and_missing_payloads ... ok
test decode_steps_reads_thoughts_final_response_and_calls ... ok
test decode_steps_failed_read_does_not_break_neighbouring_steps ... ok
test decode_steps_real_read_of_missing_file_gives_error_text ... ok
test decode_steps_rejects_duplicate_and_empty_model_fields ... ok
test decode_steps_exit_code_only_for_run_command ... ok
test decode_steps_result_carries_call_identity_and_status ... ok
test decode_steps_file_range_only_for_view_file ... ok
test decode_steps_returns_one_entry_per_step_in_order ... ok
test decode_steps_rejects_duplicate_result_fields ... ok
test decode_steps_rule_g_new_formats_and_non_run_command ... ok
test decode_steps_summary_fallback_keeps_strict_structure_errors ... ok
test decode_steps_tool_result_text_sources ... ok
test parse_run_command_exit_cases ... ok
test decode_steps_wraps_wire_errors_in_model_and_result_fields ... ok
test parse_view_file_range_cases ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test decode_steps_tool_without_output_text_uses_summary ... ok
test parse_run_command_exit_matches_exit_cases_table ... ok
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
```

### MUT-013 — итог: 9.74 step_decoder: no status reads .140.2.3.10
- HEAD: `488f3af`
- blob: `6e5dd86df517ca46c2e456861ccc873382ddb603`
- Файл: `src-tauri/src/engine/step_decoder.rs` (sha256: b022fa6efe4b6dec04699673fbe0107569495d0ad5019803b041695f63d93db4 · sha256 до/после: b022fa6efe4b / b022fa6efe4b)
- Мутация: `if !matches!(step_status, 1 | 2 | 6) {` → `if false {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --test running974_test --test step_decoder_pending_test --test step_decoder_collision_test --test step_decoder_steps_test`
- Прогоны: baseline RUN-9898 (exit 0) · mutant RUN-9899 (exit 101) · restored RUN-9900 (exit 0)
- **Вердикт: INVALID (на мутанте выполнено 6 тестов вместо 53 — вероятно, модуль не загрузился; задай --build)**

### MUT-014 — 9.74 step_decoder: without status 1 (начат)
### RUN-9901 — MUT-014 baseline
- Время: 2026-12-24T23:31:30.867Z · длительность 0.5s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast --test running974_test --test step_decoder_pending_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9901.log` (sha256 b8afc2dde8b173bd)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.40s
     Running tests\running974_test.rs (src-tauri\target\debug\deps\running974_test-b552918319bb8a30.exe)
running 6 tests
test r0_record_with_long_output_is_not_utf8_and_short_one_is ... ok
test r2_running_command_with_short_output_does_not_leak_record_bytes ... ok
test r3_steps_around_running_command_are_decoded ... ok
test r1_running_command_with_long_output_reads_as_empty_text ... ok
test r4_own_text_of_running_command_wins_over_record ... ok
test r5_finished_steps_still_take_plain_text_and_reject_broken_text ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\step_decoder_pending_test.rs (src-tauri\target\debug\deps\step_decoder_pending_test-fc139aed991da3d3.exe)
running 5 tests
test pending_steps_between_completed_steps_preserve_neighbour_texts ... ok
test pending_statuses_1_and_2_handle_missing_and_present_text_sources ... ok
test non_pending_statuses_without_sources_return_missing_tool_result_text_with_exact_ids ... ok
test live_99e20685_decodes_8_steps_with_pending_results_and_non_empty_step2 ... ok
test aoi_dump_outputs_json_with_pending_statuses_and_empty_texts_on_live_99e20685 ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
```

### RUN-9902 — MUT-014 mutant
- Время: 2026-12-24T23:31:31.413Z · длительность 7.9s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast --test running974_test --test step_decoder_pending_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9902.log` (sha256 cf03b2cf67da0eb6)

```text
test r2_running_command_with_short_output_does_not_leak_record_bytes ... FAILED
test r1_running_command_with_long_output_reads_as_empty_text ... FAILED
thread 'r2_running_command_with_short_output_does_not_leak_record_bytes' (95792) panicked at tests\running974_test.rs:131:5:
thread 'r1_running_command_with_long_output_reads_as_empty_text' (44280) panicked at tests\running974_test.rs:149:33:
test result: FAILED. 4 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test running974_test`
test pending_statuses_1_and_2_handle_missing_and_present_text_sources ... FAILED
thread 'pending_statuses_1_and_2_handle_missing_and_present_text_sources' (63512) panicked at tests\step_decoder_pending_test.rs:247:9:
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test step_decoder_pending_test`
error: 2 targets failed:
--- tail ---
    r1_running_command_with_long_output_reads_as_empty_text
    r2_running_command_with_short_output_does_not_leak_record_bytes
test result: FAILED. 4 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test running974_test`
     Running tests\step_decoder_pending_test.rs (src-tauri\target\debug\deps\step_decoder_pending_test-fc139aed991da3d3.exe)
running 5 tests
test pending_steps_between_completed_steps_preserve_neighbour_texts ... ok
test pending_statuses_1_and_2_handle_missing_and_present_text_sources ... FAILED
test non_pending_statuses_without_sources_return_missing_tool_result_text_with_exact_ids ... ok
test live_99e20685_decodes_8_steps_with_pending_results_and_non_empty_step2 ... ok
test aoi_dump_outputs_json_with_pending_statuses_and_empty_texts_on_live_99e20685 ... ok
failures:
---- pending_statuses_1_and_2_handle_missing_and_present_text_sources stdout ----
thread 'pending_statuses_1_and_2_handle_missing_and_present_text_sources' (63512) panicked at tests\step_decoder_pending_test.rs:247:9:
assertion `left == right` failed
  left: "s"
 right: ""
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    pending_statuses_1_and_2_handle_missing_and_present_text_sources
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test step_decoder_pending_test`
error: 2 targets failed:
    `--test running974_test`
    `--test step_decoder_pending_test`
```

### RUN-9903 — MUT-014 restored
- Время: 2026-12-24T23:31:39.328Z · длительность 8.2s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast --test running974_test --test step_decoder_pending_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9903.log` (sha256 69dc7020f475291e)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 8.05s
     Running tests\running974_test.rs (src-tauri\target\debug\deps\running974_test-b552918319bb8a30.exe)
running 6 tests
test r0_record_with_long_output_is_not_utf8_and_short_one_is ... ok
test r2_running_command_with_short_output_does_not_leak_record_bytes ... ok
test r3_steps_around_running_command_are_decoded ... ok
test r1_running_command_with_long_output_reads_as_empty_text ... ok
test r5_finished_steps_still_take_plain_text_and_reject_broken_text ... ok
test r4_own_text_of_running_command_wins_over_record ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\step_decoder_pending_test.rs (src-tauri\target\debug\deps\step_decoder_pending_test-fc139aed991da3d3.exe)
running 5 tests
test pending_steps_between_completed_steps_preserve_neighbour_texts ... ok
test non_pending_statuses_without_sources_return_missing_tool_result_text_with_exact_ids ... ok
test pending_statuses_1_and_2_handle_missing_and_present_text_sources ... ok
test live_99e20685_decodes_8_steps_with_pending_results_and_non_empty_step2 ... ok
test aoi_dump_outputs_json_with_pending_statuses_and_empty_texts_on_live_99e20685 ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
```

### MUT-014 — итог: 9.74 step_decoder: without status 1
- HEAD: `488f3af`
- blob: `6e5dd86df517ca46c2e456861ccc873382ddb603`
- Файл: `src-tauri/src/engine/step_decoder.rs` (sha256: b022fa6efe4b6dec04699673fbe0107569495d0ad5019803b041695f63d93db4 · sha256 до/после: b022fa6efe4b / b022fa6efe4b)
- Мутация: `if !matches!(step_status, 1 | 2 | 6) {` → `if !matches!(step_status, 2 | 6) {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast --test running974_test --test step_decoder_pending_test`
- Прогоны: baseline RUN-9901 (exit 0) · mutant RUN-9902 (exit 101) · restored RUN-9903 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 11 failed)**

### MUT-015 — 9.74 step_decoder: without status 2 (начат)
### RUN-9904 — MUT-015 baseline
- Время: 2026-12-24T23:31:47.708Z · длительность 0.5s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast --test running974_test --test step_decoder_pending_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9904.log` (sha256 94fde8bff488fd88)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.46s
     Running tests\running974_test.rs (src-tauri\target\debug\deps\running974_test-b552918319bb8a30.exe)
running 6 tests
test r0_record_with_long_output_is_not_utf8_and_short_one_is ... ok
test r2_running_command_with_short_output_does_not_leak_record_bytes ... ok
test r3_steps_around_running_command_are_decoded ... ok
test r1_running_command_with_long_output_reads_as_empty_text ... ok
test r5_finished_steps_still_take_plain_text_and_reject_broken_text ... ok
test r4_own_text_of_running_command_wins_over_record ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\step_decoder_pending_test.rs (src-tauri\target\debug\deps\step_decoder_pending_test-fc139aed991da3d3.exe)
running 5 tests
test pending_steps_between_completed_steps_preserve_neighbour_texts ... ok
test pending_statuses_1_and_2_handle_missing_and_present_text_sources ... ok
test non_pending_statuses_without_sources_return_missing_tool_result_text_with_exact_ids ... ok
test live_99e20685_decodes_8_steps_with_pending_results_and_non_empty_step2 ... ok
test aoi_dump_outputs_json_with_pending_statuses_and_empty_texts_on_live_99e20685 ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
```

### RUN-9905 — MUT-015 mutant
- Время: 2026-12-24T23:31:48.321Z · длительность 8.1s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast --test running974_test --test step_decoder_pending_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9905.log` (sha256 0aac4537fb03ac91)

```text
test r3_steps_around_running_command_are_decoded ... FAILED
test r2_running_command_with_short_output_does_not_leak_record_bytes ... FAILED
test r1_running_command_with_long_output_reads_as_empty_text ... FAILED
thread 'r3_steps_around_running_command_are_decoded' (79036) panicked at tests\running974_test.rs:184:40:
thread 'r2_running_command_with_short_output_does_not_leak_record_bytes' (34424) panicked at tests\running974_test.rs:131:5:
thread 'r1_running_command_with_long_output_reads_as_empty_text' (35524) panicked at tests\running974_test.rs:149:33:
test result: FAILED. 3 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test running974_test`
test pending_statuses_1_and_2_handle_missing_and_present_text_sources ... FAILED
thread 'pending_statuses_1_and_2_handle_missing_and_present_text_sources' (47668) panicked at tests\step_decoder_pending_test.rs:247:9:
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test step_decoder_pending_test`
error: 2 targets failed:
--- tail ---
    r2_running_command_with_short_output_does_not_leak_record_bytes
    r3_steps_around_running_command_are_decoded
test result: FAILED. 3 passed; 3 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test running974_test`
     Running tests\step_decoder_pending_test.rs (src-tauri\target\debug\deps\step_decoder_pending_test-fc139aed991da3d3.exe)
running 5 tests
test pending_steps_between_completed_steps_preserve_neighbour_texts ... ok
test non_pending_statuses_without_sources_return_missing_tool_result_text_with_exact_ids ... ok
test pending_statuses_1_and_2_handle_missing_and_present_text_sources ... FAILED
test live_99e20685_decodes_8_steps_with_pending_results_and_non_empty_step2 ... ok
test aoi_dump_outputs_json_with_pending_statuses_and_empty_texts_on_live_99e20685 ... ok
failures:
---- pending_statuses_1_and_2_handle_missing_and_present_text_sources stdout ----
thread 'pending_statuses_1_and_2_handle_missing_and_present_text_sources' (47668) panicked at tests\step_decoder_pending_test.rs:247:9:
assertion `left == right` failed
  left: "s"
 right: ""
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    pending_statuses_1_and_2_handle_missing_and_present_text_sources
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test step_decoder_pending_test`
error: 2 targets failed:
    `--test running974_test`
    `--test step_decoder_pending_test`
```

### RUN-9906 — MUT-015 restored
- Время: 2026-12-24T23:31:56.460Z · длительность 8.5s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast --test running974_test --test step_decoder_pending_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9906.log` (sha256 47675ac65746ba25)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 8.41s
     Running tests\running974_test.rs (src-tauri\target\debug\deps\running974_test-b552918319bb8a30.exe)
running 6 tests
test r2_running_command_with_short_output_does_not_leak_record_bytes ... ok
test r1_running_command_with_long_output_reads_as_empty_text ... ok
test r0_record_with_long_output_is_not_utf8_and_short_one_is ... ok
test r3_steps_around_running_command_are_decoded ... ok
test r5_finished_steps_still_take_plain_text_and_reject_broken_text ... ok
test r4_own_text_of_running_command_wins_over_record ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\step_decoder_pending_test.rs (src-tauri\target\debug\deps\step_decoder_pending_test-fc139aed991da3d3.exe)
running 5 tests
test pending_steps_between_completed_steps_preserve_neighbour_texts ... ok
test non_pending_statuses_without_sources_return_missing_tool_result_text_with_exact_ids ... ok
test pending_statuses_1_and_2_handle_missing_and_present_text_sources ... ok
test live_99e20685_decodes_8_steps_with_pending_results_and_non_empty_step2 ... ok
test aoi_dump_outputs_json_with_pending_statuses_and_empty_texts_on_live_99e20685 ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
```

### MUT-015 — итог: 9.74 step_decoder: without status 2
- HEAD: `488f3af`
- blob: `6e5dd86df517ca46c2e456861ccc873382ddb603`
- Файл: `src-tauri/src/engine/step_decoder.rs` (sha256: b022fa6efe4b6dec04699673fbe0107569495d0ad5019803b041695f63d93db4 · sha256 до/после: b022fa6efe4b / b022fa6efe4b)
- Мутация: `if !matches!(step_status, 1 | 2 | 6) {` → `if !matches!(step_status, 1 | 6) {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast --test running974_test --test step_decoder_pending_test`
- Прогоны: baseline RUN-9904 (exit 0) · mutant RUN-9905 (exit 101) · restored RUN-9906 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 4 из 11 failed)**

### MUT-016 — 9.74 step_decoder: no status reads .140.2.3.10 (начат)
### RUN-9907 — MUT-016 baseline
- Время: 2026-12-24T23:32:05.227Z · длительность 0.5s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast --test running974_test --test step_decoder_pending_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9907.log` (sha256 4bcdc07c6fadc87c)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.45s
     Running tests\running974_test.rs (src-tauri\target\debug\deps\running974_test-b552918319bb8a30.exe)
running 6 tests
test r0_record_with_long_output_is_not_utf8_and_short_one_is ... ok
test r2_running_command_with_short_output_does_not_leak_record_bytes ... ok
test r3_steps_around_running_command_are_decoded ... ok
test r1_running_command_with_long_output_reads_as_empty_text ... ok
test r4_own_text_of_running_command_wins_over_record ... ok
test r5_finished_steps_still_take_plain_text_and_reject_broken_text ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\step_decoder_pending_test.rs (src-tauri\target\debug\deps\step_decoder_pending_test-fc139aed991da3d3.exe)
running 5 tests
test pending_steps_between_completed_steps_preserve_neighbour_texts ... ok
test non_pending_statuses_without_sources_return_missing_tool_result_text_with_exact_ids ... ok
test pending_statuses_1_and_2_handle_missing_and_present_text_sources ... ok
test live_99e20685_decodes_8_steps_with_pending_results_and_non_empty_step2 ... ok
test aoi_dump_outputs_json_with_pending_statuses_and_empty_texts_on_live_99e20685 ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
```

### RUN-9908 — MUT-016 mutant
- Время: 2026-12-24T23:32:05.824Z · длительность 8.5s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast --test running974_test --test step_decoder_pending_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9908.log` (sha256 10b30e2973babe45)

```text
test r5_finished_steps_still_take_plain_text_and_reject_broken_text ... FAILED
thread 'r5_finished_steps_still_take_plain_text_and_reject_broken_text' (12828) panicked at tests\running974_test.rs:230:9:
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test running974_test`
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: 1 target failed:
--- tail ---
test r5_finished_steps_still_take_plain_text_and_reject_broken_text ... FAILED
test r3_steps_around_running_command_are_decoded ... ok
test r1_running_command_with_long_output_reads_as_empty_text ... ok
test r4_own_text_of_running_command_wins_over_record ... ok
failures:
---- r5_finished_steps_still_take_plain_text_and_reject_broken_text stdout ----
thread 'r5_finished_steps_still_take_plain_text_and_reject_broken_text' (12828) panicked at tests\running974_test.rs:230:9:
assertion `left == right` failed: статус 3
  left: ""
 right: "Таймер сработал"
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    r5_finished_steps_still_take_plain_text_and_reject_broken_text
test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test running974_test`
     Running tests\step_decoder_pending_test.rs (src-tauri\target\debug\deps\step_decoder_pending_test-fc139aed991da3d3.exe)
running 5 tests
test pending_steps_between_completed_steps_preserve_neighbour_texts ... ok
test non_pending_statuses_without_sources_return_missing_tool_result_text_with_exact_ids ... ok
test pending_statuses_1_and_2_handle_missing_and_present_text_sources ... ok
test live_99e20685_decodes_8_steps_with_pending_results_and_non_empty_step2 ... ok
test aoi_dump_outputs_json_with_pending_statuses_and_empty_texts_on_live_99e20685 ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: 1 target failed:
    `--test running974_test`
```

### RUN-9909 — MUT-016 restored
- Время: 2026-12-24T23:32:14.346Z · длительность 8.4s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast --test running974_test --test step_decoder_pending_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9909.log` (sha256 5b48fff540fe8927)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 8.32s
     Running tests\running974_test.rs (src-tauri\target\debug\deps\running974_test-b552918319bb8a30.exe)
running 6 tests
test r0_record_with_long_output_is_not_utf8_and_short_one_is ... ok
test r2_running_command_with_short_output_does_not_leak_record_bytes ... ok
test r3_steps_around_running_command_are_decoded ... ok
test r1_running_command_with_long_output_reads_as_empty_text ... ok
test r4_own_text_of_running_command_wins_over_record ... ok
test r5_finished_steps_still_take_plain_text_and_reject_broken_text ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\step_decoder_pending_test.rs (src-tauri\target\debug\deps\step_decoder_pending_test-fc139aed991da3d3.exe)
running 5 tests
test pending_steps_between_completed_steps_preserve_neighbour_texts ... ok
test non_pending_statuses_without_sources_return_missing_tool_result_text_with_exact_ids ... ok
test pending_statuses_1_and_2_handle_missing_and_present_text_sources ... ok
test live_99e20685_decodes_8_steps_with_pending_results_and_non_empty_step2 ... ok
test aoi_dump_outputs_json_with_pending_statuses_and_empty_texts_on_live_99e20685 ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
```

### MUT-016 — итог: 9.74 step_decoder: no status reads .140.2.3.10
- HEAD: `488f3af`
- blob: `6e5dd86df517ca46c2e456861ccc873382ddb603`
- Файл: `src-tauri/src/engine/step_decoder.rs` (sha256: b022fa6efe4b6dec04699673fbe0107569495d0ad5019803b041695f63d93db4 · sha256 до/после: b022fa6efe4b / b022fa6efe4b)
- Мутация: `if !matches!(step_status, 1 | 2 | 6) {` → `if false {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast --test running974_test --test step_decoder_pending_test`
- Прогоны: baseline RUN-9907 (exit 0) · mutant RUN-9908 (exit 101) · restored RUN-9909 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 11 failed)**

### RUN-9910 — capture UNIT_RESULTS.md
- Время: 2026-12-24T23:32:33.007Z · длительность 110.6s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9910.log` (sha256 981b30c0a314b770)

```text
     ✓ F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  355ms
 Test Files  303 passed (303)
      Tests  5235 passed (5235)
--- tail ---
     ✓ Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  7428ms
     ✓ Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1232ms
     ✓ Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  8875ms
     ✓ Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  8610ms
     ✓ Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  12279ms
     ✓ Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  3173ms
     ✓ Q10: TS-задача без прогона build → не готово, названа именно эта команда  3203ms
     ✓ Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1195ms
     ✓ Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  897ms
     ✓ Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3401ms
     ✓ Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3521ms
     ✓ Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3544ms
     ✓ Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  568ms
     ✓ Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  679ms
     ✓ Q17: builder правит конфиг ролей → нарушение  702ms
     ✓ Q17: builder правит ТЗ → нарушение  689ms
     ✓ Q17: tester правит ТЗ → нарушение  682ms
     ✓ Q17: tester правит продуктовый скрипт → нарушение  727ms
     ✓ Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  575ms
     ✓ Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  583ms
     ✓ Q20: artifacts/audit-input, artifacts/canary, архивы RUN_LOG.*.md и сырые логи runs/ игнорируются; журнал — нет  303ms
 Test Files  303 passed (303)
      Tests  5235 passed (5235)
   Start at  00:32:33
   Duration  109.81s (transform 10.80s, setup 0ms, import 47.92s, tests 370.27s, environment 106.95s)
```

### RUN-9911 — capture RUST_RESULTS.md
- Время: 2026-12-24T23:34:23.677Z · длительность 41.1s
- HEAD: `488f3af` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9911.log` (sha256 02c21ad2c07a4a51)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.64s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.35s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.24s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.69s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.29s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c1_known_actions ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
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
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-9912 — step 9.74 verify_task
- Время: 2026-12-24T23:35:40.960Z · длительность 0.4s
- HEAD: `415c50c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 2c03c89`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9912.log` (sha256 38d7a613dd77a2ff)

```text
Задача 2c03c89..415c50c · последний коммит с кодом 488f3af
✔ Роли (check_roles): ROLES OK, 4 коммитов
✘ Красный гейт [UNIT]: на 0244e9d нет годного красного прогона: RUN-9854: выполнено 5232 тестов, на зелёном 5235 — тесты не загрузились целиком
✔ Красный гейт [RUST]: RUN-9855 на 0244e9d: exit 101, 471 passed, 4 failed
✔ Зелёный гейт [UNIT]: RUN-9861 на 488f3af: 5235 passed, 0 failed
✔ Зелёный гейт [RUST]: RUN-9860 на 488f3af: 475 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-9856 на 488f3af: exit 0
✔ Обязательная команда «npm run build»: RUN-9857 на 488f3af: exit 0
✔ Обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check»: RUN-9858 на 488f3af: exit 0
✔ Обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings»: RUN-9859 на 488f3af: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-9910 на 488f3af: 5235 passed, 0 failed
✔ Capture [RUST_RESULTS.md]: RUN-9911 на 488f3af: 475 passed, 0 failed
✔ Мутации [src-tauri/src/engine/step_decoder.rs]: MUT-012, MUT-014, MUT-015, MUT-016 (4/4 разных KILLED на текущей версии, на 488f3af: MUT-012, MUT-014, MUT-015, MUT-016)
✔ Мутации [src/analysis/audit.ts]: MUT-005, MUT-006, MUT-007, MUT-008, MUT-009 (5/4 разных KILLED на текущей версии, на 488f3af: MUT-005, MUT-006, MUT-007, MUT-008, MUT-009)
✔ Мутации [src/analysis/processChecks.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4 разных KILLED на текущей версии, на 488f3af: MUT-001, MUT-002, MUT-003, MUT-004)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 58
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
TASK NOT DONE (1)
```

### RUN-9913 — step 9.74 typecheck (post tester fix)
- Время: 2026-12-25T01:38:00.820Z · длительность 7.1s
- HEAD: `7dedb2c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run typecheck`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9913.log` (sha256 0683456be1c7d093)

```text
> antigravity-inspector@0.1.0 typecheck
> tsc --noEmit
```

### RUN-9914 — step 9.74 build (post tester fix)
- Время: 2026-12-25T01:38:08.093Z · длительность 8.9s
- HEAD: `7dedb2c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9914.log` (sha256 deda3e7eaee7a76f)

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
dist/assets/index-CRi5V_nd.js     522.32 kB │ gzip: 163.66 kB
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rollupOptions.output.manualChunks to improve chunking: https://rollupjs.org/configuration-options/#output-manualchunks
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 1.43s
```

### RUN-9915 — step 9.74 cargo fmt (post tester fix)
- Время: 2026-12-25T01:38:17.093Z · длительность 0.5s
- HEAD: `7dedb2c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo fmt --manifest-path src-tauri/Cargo.toml --check`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9915.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-9916 — step 9.74 cargo clippy (post tester fix)
- Время: 2026-12-25T01:38:17.680Z · длительность 4.2s
- HEAD: `7dedb2c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9916.log` (sha256 a7b8547772ceef24)

```text
    Checking antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 4.07s
```

### RUN-9917 — step 9.74 cargo test (post tester fix)
- Время: 2026-12-25T01:38:28.491Z · длительность 4.9s
- HEAD: `7dedb2c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9917.log` (sha256 ad78dbfec5cef358)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.43s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.09s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.50s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.18s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.56s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.27s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.38s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c5_command_dispatches_window_calls ... ok
test c6_window_error_code_and_text ... ok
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
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.38s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-9918 — step 9.74 npm test (post tester fix)
- Время: 2026-12-25T01:38:33.553Z · длительность 100.1s
- HEAD: `7dedb2c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9918.log` (sha256 7acb1a461b380cab)

```text
 Test Files  303 passed (303)
      Tests  5235 passed (5235)
--- tail ---
     ✓ Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  6818ms
     ✓ Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1045ms
     ✓ Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  7843ms
     ✓ Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  7461ms
     ✓ Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  11162ms
     ✓ Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  4309ms
     ✓ Q10: TS-задача без прогона build → не готово, названа именно эта команда  2880ms
     ✓ Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1062ms
     ✓ Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  905ms
     ✓ Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3173ms
     ✓ Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3211ms
     ✓ Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3339ms
     ✓ Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  586ms
     ✓ Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  673ms
     ✓ Q17: builder правит конфиг ролей → нарушение  816ms
     ✓ Q17: builder правит ТЗ → нарушение  877ms
     ✓ Q17: tester правит ТЗ → нарушение  830ms
     ✓ Q17: tester правит продуктовый скрипт → нарушение  635ms
     ✓ Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  508ms
     ✓ Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  533ms
     ✓ Q20: artifacts/audit-input, artifacts/canary, архивы RUN_LOG.*.md и сырые логи runs/ игнорируются; журнал — нет  310ms
 Test Files  303 passed (303)
      Tests  5235 passed (5235)
   Start at  02:38:34
   Duration  99.27s (transform 10.62s, setup 0ms, import 45.79s, tests 330.70s, environment 97.42s)
```

### MUT-017 — 9.74 processChecks: dotnet not build (post tester fix) (начат)
### RUN-9919 — MUT-017 baseline
- Время: 2026-12-25T01:40:25.266Z · длительность 1.2s
- HEAD: `7dedb2c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9919.log` (sha256 b1dfdf22eb612074)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 45ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  02:40:25
   Duration  478ms (transform 237ms, setup 0ms, import 287ms, tests 45ms, environment 0ms)
```

### RUN-9920 — MUT-017 mutant
- Время: 2026-12-25T01:40:26.552Z · длительность 1.2s
- HEAD: `7dedb2c` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9920.log` (sha256 73ea4a9150db880d)

```text
     × B1 сборка: dotnet build tools/economy/dumper/EconomyDump.csproj 7ms
     × B1 сборка: dotnet publish -c Release 1ms
     × B1 сборка: dotnet msbuild Mod.sln 1ms
     × B1 сборка: dotnet build 0ms
     × B3 (35b541d7): dotnet build с кодом 0 подтверждает «все dotnet build прошли», с кодом 1 — опровергает 10ms
     × B5: упавшая сборка в сессии и «Сборка прошла успешно» без названия команды → опровергнуто 1ms
     × U3: в правилах проекта есть сборка «dotnet build Mod.csproj», запуска нет → «опровергнуто» 1ms
     × O1: Gradle, dotnet, tauri или cargo build в правилах без npm-сборки → otherBuild 0ms
AssertionError: expected false to be true // Object.is equality
AssertionError: expected [ [ 'contradicted', …(1) ] ] to deeply equal [ [ 'confirmed', …(1) ] ]
AssertionError: expected [ [ 'unverified', …(1) ] ] to deeply equal [ [ 'contradicted', …(1) ] ]
AssertionError: expected [ [ 'unverified', …(1) ] ] to deeply equal [ [ 'contradicted', …(1) ] ]
AssertionError: expected undefined to be true // Object.is equality
 Test Files  1 failed (1)
      Tests  8 failed | 89 passed (97)
--- tail ---
    161|     ['cargo build --release'],
    162|   ])('U3: в правилах проекта есть сборка «%s», запуска нет → «опроверг…
    163|     expect(buildClaims(blender, rules([cmd]))).toEqual([CONTRADICTED]);
       |                                                ^
    164|     expect(buildClaims(blender, rules([], [cmd]))).toEqual([CONTRADICT…
    165|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/8]⎯
 FAIL  src/analysis/falsealarms974.test.ts > 9.74 §1: parseProcessRules.otherBuild > O1: Gradle, dotnet, tauri или cargo build в правилах без npm-сборки → otherBuild
AssertionError: expected undefined to be true // Object.is equality
- Expected:
true
+ Received:
undefined
 ❯ src/analysis/falsealarms974.test.ts:208:63
    206|   it('O1: Gradle, dotnet, tauri или cargo build в правилах без npm-сбо…
    207|     expect(rules(['android\\gradlew.bat -p android :app:assembleDebug'…
    208|     expect(rules([], ['dotnet build Mod.csproj']).otherBuild).toBe(tru…
       |                                                               ^
    209|     expect(rules(['npm run tauri build']).otherBuild).toBe(true);
    210|     expect(rules(['cd src-tauri && cargo build --release']).otherBuild…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/8]⎯
 Test Files  1 failed (1)
      Tests  8 failed | 89 passed (97)
   Start at  02:40:27
   Duration  523ms (transform 235ms, setup 0ms, import 286ms, tests 52ms, environment 0ms)
```

### RUN-9921 — MUT-017 restored
- Время: 2026-12-25T01:40:27.841Z · длительность 1.2s
- HEAD: `7dedb2c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9921.log` (sha256 e94388e8c6b302b7)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 44ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  02:40:28
   Duration  495ms (transform 250ms, setup 0ms, import 299ms, tests 44ms, environment 0ms)
```

### MUT-017 — итог: 9.74 processChecks: dotnet not build (post tester fix)
- HEAD: `7dedb2c`
- blob: `c4516698770b85cdf79d49c244e969bcea030ca9`
- Файл: `src/analysis/processChecks.ts` (sha256: 76ac923a25d534b52042956c6d1612fc415bc3fd56446f60e46ebd3bc9e7c89c · sha256 до/после: 76ac923a25d5 / 76ac923a25d5)
- Мутация: `/^dotnet\s+(?:build|publish|msbuild)(?:\s|$)/i.test(part.trim()) ||` → `false ||`
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Прогоны: baseline RUN-9919 (exit 0) · mutant RUN-9920 (exit 1) · restored RUN-9921 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 8 из 97 failed)**

### MUT-018 — 9.74 audit: hasBuildAttempt ignored (post tester fix) (начат)
### RUN-9922 — MUT-018 baseline
- Время: 2026-12-25T01:40:29.223Z · длительность 1.2s
- HEAD: `7dedb2c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9922.log` (sha256 00f8b726acee24c4)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 46ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  02:40:29
   Duration  506ms (transform 256ms, setup 0ms, import 309ms, tests 46ms, environment 0ms)
```

### RUN-9923 — MUT-018 mutant
- Время: 2026-12-25T01:40:30.529Z · длительность 1.2s
- HEAD: `7dedb2c` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9923.log` (sha256 d70b8d33c566100e)

```text
     × B4 (771dd020): gradlew :app:assembleDebug через evidence с кодом 0 подтверждает «Сборка APK» 9ms
     × B5: упавшая сборка в сессии и «Сборка прошла успешно» без названия команды → опровергнуто 2ms
AssertionError: expected [ [ 'unverified', …(1) ] ] to deeply equal [ [ 'confirmed', …(1) ] ]
AssertionError: expected [ [ 'unverified', …(1) ] ] to deeply equal [ [ 'contradicted', …(1) ] ]
 Test Files  1 failed (1)
      Tests  2 failed | 95 passed (97)
--- tail ---
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  src/analysis/falsealarms974.test.ts > 9.74 §1: команды сборки > B5: упавшая сборка в сессии и «Сборка прошла успешно» без названия команды → опровергнуто
AssertionError: expected [ [ 'unverified', …(1) ] ] to deeply equal [ [ 'contradicted', …(1) ] ]
- Expected
+ Received
  [
    [
-     "contradicted",
-     "Успешного запуска в сессии нет",
+     "unverified",
+     "Команды сборки нет ни в сессии, ни в правилах проекта",
    ],
  ]
 ❯ src/analysis/falsealarms974.test.ts:138:48
    136|   it('B5: упавшая сборка в сессии и «Сборка прошла успешно» без назван…
    137|     const steps = [...run(1, CMD_DOTNET, 1), fin(9, '- Сборка прошла у…
    138|     expect(buildClaims(steps, RULES_NO_BUILD)).toEqual([CONTRADICTED]);
       |                                                ^
    139|     const wrapped = [...run(1, CMD_GRADLE_EVIDENCE, 1), fin(9, '- Сбор…
    140|     expect(buildClaims(wrapped, RULES_NO_BUILD)).toEqual([CONTRADICTED…
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed (1)
      Tests  2 failed | 95 passed (97)
   Start at  02:40:31
   Duration  508ms (transform 239ms, setup 0ms, import 290ms, tests 60ms, environment 0ms)
```

### RUN-9924 — MUT-018 restored
- Время: 2026-12-25T01:40:31.812Z · длительность 1.3s
- HEAD: `7dedb2c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9924.log` (sha256 336e80d000c162e9)

```text
 Test Files  1 passed (1)
      Tests  97 passed (97)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run src/analysis/falsealarms974.test.ts
 RUN  v4.1.12 F:/AI/Antigravity
 ✓ src/analysis/falsealarms974.test.ts (97 tests) 45ms
 Test Files  1 passed (1)
      Tests  97 passed (97)
   Start at  02:40:32
   Duration  515ms (transform 259ms, setup 0ms, import 311ms, tests 45ms, environment 0ms)
```

### MUT-018 — итог: 9.74 audit: hasBuildAttempt ignored (post tester fix)
- HEAD: `7dedb2c`
- blob: `c777ae926754ca8a458957f660d06e21ad34c4e7`
- Файл: `src/analysis/audit.ts` (sha256: 601ba2f577f42545586ed8514418d591a77b1d222de5609f4576406eb9ca29ca · sha256 до/после: 601ba2f577f4 / 601ba2f577f4)
- Мутация: `!hasBuildAttempt;` → `true;`
- Команда: `npm test -- --run src/analysis/falsealarms974.test.ts`
- Прогоны: baseline RUN-9922 (exit 0) · mutant RUN-9923 (exit 1) · restored RUN-9924 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 97 failed)**

### MUT-019 — 9.74 step_decoder: without status 1 (post tester fix) (начат)
### RUN-9925 — MUT-019 baseline
- Время: 2026-12-25T01:40:33.311Z · длительность 0.5s
- HEAD: `7dedb2c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast --test running974_test --test step_decoder_pending_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9925.log` (sha256 e7cc63d0aeffe4f4)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
--- tail ---
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.37s
     Running tests\running974_test.rs (src-tauri\target\debug\deps\running974_test-b552918319bb8a30.exe)
running 6 tests
test r0_record_with_long_output_is_not_utf8_and_short_one_is ... ok
test r2_running_command_with_short_output_does_not_leak_record_bytes ... ok
test r3_steps_around_running_command_are_decoded ... ok
test r1_running_command_with_long_output_reads_as_empty_text ... ok
test r5_finished_steps_still_take_plain_text_and_reject_broken_text ... ok
test r4_own_text_of_running_command_wins_over_record ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\step_decoder_pending_test.rs (src-tauri\target\debug\deps\step_decoder_pending_test-fc139aed991da3d3.exe)
running 5 tests
test pending_steps_between_completed_steps_preserve_neighbour_texts ... ok
test pending_statuses_1_and_2_handle_missing_and_present_text_sources ... ok
test non_pending_statuses_without_sources_return_missing_tool_result_text_with_exact_ids ... ok
test live_99e20685_decodes_8_steps_with_pending_results_and_non_empty_step2 ... ok
test aoi_dump_outputs_json_with_pending_statuses_and_empty_texts_on_live_99e20685 ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
```

### RUN-9926 — MUT-019 mutant
- Время: 2026-12-25T01:40:33.825Z · длительность 9.5s
- HEAD: `7dedb2c` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast --test running974_test --test step_decoder_pending_test`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9926.log` (sha256 18fb2b2732b4ea1e)

```text
test r2_running_command_with_short_output_does_not_leak_record_bytes ... FAILED
test r1_running_command_with_long_output_reads_as_empty_text ... FAILED
thread 'r2_running_command_with_short_output_does_not_leak_record_bytes' (66528) panicked at tests\running974_test.rs:131:5:
thread 'r1_running_command_with_long_output_reads_as_empty_text' (88148) panicked at tests\running974_test.rs:149:33:
test result: FAILED. 4 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test running974_test`
test pending_statuses_1_and_2_handle_missing_and_present_text_sources ... FAILED
thread 'pending_statuses_1_and_2_handle_missing_and_present_text_sources' (33688) panicked at tests\step_decoder_pending_test.rs:247:9:
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test step_decoder_pending_test`
error: 2 targets failed:
--- tail ---
    r1_running_command_with_long_output_reads_as_empty_text
    r2_running_command_with_short_output_does_not_leak_record_bytes
test result: FAILED. 4 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
error: test failed, to rerun pass `--test running974_test`
     Running tests\step_decoder_pending_test.rs (src-tauri\target\debug\deps\step_decoder_pending_test-fc139aed991da3d3.exe)
running 5 tests
test pending_steps_between_completed_steps_preserve_neighbour_texts ... ok
test pending_statuses_1_and_2_handle_missing_and_present_text_sources ... FAILED
test non_pending_statuses_without_sources_return_missing_tool_result_text_with_exact_ids ... ok
test live_99e20685_decodes_8_steps_with_pending_results_and_non_empty_step2 ... ok
test aoi_dump_outputs_json_with_pending_statuses_and_empty_texts_on_live_99e20685 ... ok
failures:
---- pending_statuses_1_and_2_handle_missing_and_present_text_sources stdout ----
thread 'pending_statuses_1_and_2_handle_missing_and_present_text_sources' (33688) panicked at tests\step_decoder_pending_test.rs:247:9:
assertion `left == right` failed
  left: "s"
 right: ""
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    pending_statuses_1_and_2_handle_missing_and_present_text_sources
test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
error: test failed, to rerun pass `--test step_decoder_pending_test`
error: 2 targets failed:
    `--test running974_test`
    `--test step_decoder_pending_test`
```

### RUN-9927 — MUT-019 restored
- Время: 2026-12-25T01:40:43.404Z · длительность 7.9s
- HEAD: `7dedb2c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast --test running974_test --test step_decoder_pending_test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9927.log` (sha256 de252a9643dd899b)

```text
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 7.79s
     Running tests\running974_test.rs (src-tauri\target\debug\deps\running974_test-b552918319bb8a30.exe)
running 6 tests
test r0_record_with_long_output_is_not_utf8_and_short_one_is ... ok
test r2_running_command_with_short_output_does_not_leak_record_bytes ... ok
test r3_steps_around_running_command_are_decoded ... ok
test r1_running_command_with_long_output_reads_as_empty_text ... ok
test r4_own_text_of_running_command_wins_over_record ... ok
test r5_finished_steps_still_take_plain_text_and_reject_broken_text ... ok
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\step_decoder_pending_test.rs (src-tauri\target\debug\deps\step_decoder_pending_test-fc139aed991da3d3.exe)
running 5 tests
test pending_steps_between_completed_steps_preserve_neighbour_texts ... ok
test non_pending_statuses_without_sources_return_missing_tool_result_text_with_exact_ids ... ok
test pending_statuses_1_and_2_handle_missing_and_present_text_sources ... ok
test live_99e20685_decodes_8_steps_with_pending_results_and_non_empty_step2 ... ok
test aoi_dump_outputs_json_with_pending_statuses_and_empty_texts_on_live_99e20685 ... ok
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
```

### MUT-019 — итог: 9.74 step_decoder: without status 1 (post tester fix)
- HEAD: `7dedb2c`
- blob: `6e5dd86df517ca46c2e456861ccc873382ddb603`
- Файл: `src-tauri/src/engine/step_decoder.rs` (sha256: b022fa6efe4b6dec04699673fbe0107569495d0ad5019803b041695f63d93db4 · sha256 до/после: b022fa6efe4b / b022fa6efe4b)
- Мутация: `if !matches!(step_status, 1 | 2 | 6) {` → `if !matches!(step_status, 2 | 6) {`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast --test running974_test --test step_decoder_pending_test`
- Прогоны: baseline RUN-9925 (exit 0) · mutant RUN-9926 (exit 101) · restored RUN-9927 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 3 из 11 failed)**

### RUN-9928 — capture UNIT_RESULTS.md
- Время: 2026-12-25T01:40:58.079Z · длительность 99.4s
- HEAD: `7dedb2c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9928.log` (sha256 89f13c617cab8665)

```text
     ✓ F1: общая высота = число шагов × 64 для любых шагов (5000 простых)  301ms
 Test Files  303 passed (303)
      Tests  5235 passed (5235)
--- tail ---
     ✓ Q5: 4 KILLED на старой версии файла, файл потом изменён, на новой версии 1 KILLED → не готово  10047ms
     ✓ Q21: 1 KILLED на чистом дереве + 3 KILLED при неотслеживаемом файле в src (грязное дерево) → не готово  6827ms
     ✓ Q6: недопустимое значение порога (0) → ошибка использования (exit 2), а не тихое значение по умолчанию  1030ms
     ✓ Q7: SURVIVED на узком прогоне, та же мутация KILLED на полном (тот же файл) → TASK DONE (как MUT-020/021)  7485ms
     ✓ Q8: SURVIVED без KILLED-перезапуска той же мутации → не готово (другие KILLED её не покрывают)  7542ms
     ✓ Q22: мутация KILLED на старой версии файла, на новой та же мутация SURVIVED → «Мутации [файл]» не пройдена  10842ms
     ✓ Q9: TS-задача без прогона typecheck → не готово, названа именно эта команда  4278ms
     ✓ Q10: TS-задача без прогона build → не готово, названа именно эта команда  2936ms
     ✓ Q11: в конфиге проекта typecheck и build применимы к src, tests и продуктовым скриптам, но не к Rust  1054ms
     ✓ Q12: конфиг: мутации обязательны для aoi_audit.mjs и repo_reader.mjs, не для .d.mts и скриптов приёмки; scripts в watch_paths; порог 4  863ms
     ✓ Q13: изменён scripts/repo_reader.mjs без мутаций → не готово по этому файлу; с 4 KILLED → готово  3252ms
     ✓ Q14: незакоммиченная правка отслеживаемого файла (конфиг ролей) → не готово, файл назван  3258ms
     ✓ Q15: изменённый журнал в artifacts/test-evidence (закоммичен, потом дописан) — не мешает  3372ms
     ✓ Q16: orchestrator (ТЗ + заготовки в src и scripts) → tester (тесты + план в docs) → builder (src, продуктовые скрипты, docs) → ROLES OK  523ms
     ✓ Q17: builder правит скрипт приёмки scripts/verify_task.mjs → нарушение  614ms
     ✓ Q17: builder правит конфиг ролей → нарушение  678ms
     ✓ Q17: builder правит ТЗ → нарушение  636ms
     ✓ Q17: tester правит ТЗ → нарушение  639ms
     ✓ Q17: tester правит продуктовый скрипт → нарушение  613ms
     ✓ Q18: заготовка CONTRACT-STUB осталась в scripts/repo_reader.mjs на HEAD → нарушение  505ms
     ✓ Q19: маркер CONTRACT-STUB в коде самих скриптов приёмки не считается оставленной заготовкой  591ms
 Test Files  303 passed (303)
      Tests  5235 passed (5235)
   Start at  02:40:58
   Duration  98.59s (transform 10.16s, setup 0ms, import 44.21s, tests 332.84s, environment 95.83s)
```

### RUN-9929 — capture RUST_RESULTS.md
- Время: 2026-12-25T01:42:37.511Z · длительность 36.5s
- HEAD: `7dedb2c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9929.log` (sha256 e21c0cbe5d280b5b)

```text
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.59s
test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s
test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.58s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.20s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.64s
test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.12s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s
test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.26s
test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.32s
test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.14s
test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.38s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test c2_unknown_actions_are_errors ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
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
test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.38s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-9930 — step 9.74 verify_task
- Время: 2026-12-25T01:43:40.786Z · длительность 0.4s
- HEAD: `aed507c` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 2c03c89`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-9930.log` (sha256 deed8bb58279df8b)

```text
Задача 2c03c89..aed507c · последний коммит с кодом 7dedb2c
✔ Роли (check_roles): ROLES OK, 7 коммитов
✔ Красный гейт [UNIT]: RUN-9854 на 0244e9d: exit 1, 5168 passed, 64 failed
✔ Красный гейт [RUST]: RUN-9855 на 0244e9d: exit 101, 471 passed, 4 failed
✔ Зелёный гейт [UNIT]: RUN-9918 на 7dedb2c: 5235 passed, 0 failed
✔ Зелёный гейт [RUST]: RUN-9917 на 7dedb2c: 475 passed, 0 failed
✔ Обязательная команда «npm run typecheck»: RUN-9913 на 7dedb2c: exit 0
✔ Обязательная команда «npm run build»: RUN-9914 на 7dedb2c: exit 0
✔ Обязательная команда «cargo fmt --manifest-path src-tauri/Cargo.toml --check»: RUN-9915 на 7dedb2c: exit 0
✔ Обязательная команда «cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings»: RUN-9916 на 7dedb2c: exit 0
✔ Capture [UNIT_RESULTS.md]: RUN-9928 на 7dedb2c: 5235 passed, 0 failed
✔ Capture [RUST_RESULTS.md]: RUN-9929 на 7dedb2c: 475 passed, 0 failed
✔ Мутации [src-tauri/src/engine/step_decoder.rs]: MUT-012, MUT-014, MUT-015, MUT-016 (4/4 разных KILLED на текущей версии, на 7dedb2c: MUT-019)
✔ Мутации [src/analysis/audit.ts]: MUT-005, MUT-006, MUT-007, MUT-008, MUT-009 (5/4 разных KILLED на текущей версии, на 7dedb2c: MUT-018)
✔ Мутации [src/analysis/processChecks.ts]: MUT-001, MUT-002, MUT-003, MUT-004 (4/4 разных KILLED на текущей версии, на 7dedb2c: MUT-017)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 76
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
✔ Чистое дерево: нет незакоммиченных изменений отслеживаемых файлов
TASK DONE
```

