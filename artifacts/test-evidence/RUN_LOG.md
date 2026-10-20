# RUN_LOG — журнал реальных запусков (генерируется scripts/evidence.mjs, вручную не редактировать)

> Сессия начата 2026-10-18T01:46:02.190Z, HEAD `2e9862c`

### RUN-001 — step-0.1-frontend-check
- Время: 2026-10-18T01:50:39.217Z · длительность 1.3s
- HEAD: `2e9862c` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 4
- Команда: `npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-001.log` (sha256 228972e80250d87d)

```text
 Test Files  1 passed (1)
      Tests  2 passed (2)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (2 tests) 2ms
 Test Files  1 passed (1)
      Tests  2 passed (2)
   Start at  03:50:40
   Duration  341ms (transform 30ms, setup 0ms, collect 36ms, tests 2ms, environment 0ms, prepare 106ms)
```

### RUN-002 — step-0.1-scaffold
- Время: 2026-10-18T01:50:51.947Z · длительность 6.5s
- HEAD: `2e9862c` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 4
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml && npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-002.log` (sha256 727ede15a407ec19)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
 Test Files  1 passed (1)
      Tests  2 passed (2)
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 4.98s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 2 tests
test test_antigravity_reference_session_fixture_validity ... ok
test test_real_session_sample_fixture_validity ... ok
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (2 tests) 2ms
 Test Files  1 passed (1)
      Tests  2 passed (2)
   Start at  03:50:57
   Duration  338ms (transform 29ms, setup 0ms, collect 36ms, tests 2ms, environment 0ms, prepare 110ms)
```

### RUN-003 — test-suite-run
- Время: 2026-10-18T01:51:22.199Z · длительность 1.3s
- HEAD: `2e9862c` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 4
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-003.log` (sha256 1f2a861ce15aed03)

```text
 Test Files  1 passed (1)
      Tests  2 passed (2)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (2 tests) 3ms
 Test Files  1 passed (1)
      Tests  2 passed (2)
   Start at  03:51:22
   Duration  354ms (transform 31ms, setup 0ms, collect 37ms, tests 3ms, environment 0ms, prepare 106ms)
```

### RUN-004 — step-0.1-scaffold
- Время: 2026-10-18T01:51:26.554Z · длительность 6.9s
- HEAD: `2e9862c` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 4
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml && npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-004.log` (sha256 d33bf2bbd8786f3a)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
 Test Files  1 passed (1)
      Tests  2 passed (2)
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.13s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 2 tests
test test_real_session_sample_fixture_validity ... ok
test test_antigravity_reference_session_fixture_validity ... ok
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (2 tests) 2ms
 Test Files  1 passed (1)
      Tests  2 passed (2)
   Start at  03:51:32
   Duration  413ms (transform 34ms, setup 0ms, collect 41ms, tests 2ms, environment 0ms, prepare 130ms)
```

### MUT-001 — App container tag check (начат)
### RUN-005 — MUT-001 baseline
- Время: 2026-10-18T01:51:59.643Z · длительность 1.3s
- HEAD: `2e9862c` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 4
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-005.log` (sha256 92befa7294a75001)

```text
 Test Files  1 passed (1)
      Tests  2 passed (2)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (2 tests) 2ms
 Test Files  1 passed (1)
      Tests  2 passed (2)
   Start at  03:52:00
   Duration  344ms (transform 33ms, setup 0ms, collect 35ms, tests 2ms, environment 0ms, prepare 111ms)
```

### RUN-006 — MUT-001 mutant
- Время: 2026-10-18T01:52:01.027Z · длительность 1.3s
- HEAD: `2e9862c` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 4
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-006.log` (sha256 103ccab5fbcaac39)

```text
   × Frontend Smoke Test > should return valid React element structure from App 6ms
AssertionError: expected 'section' to be 'main' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 1 passed (2)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ❯ tests/smoke.test.ts (2 tests | 1 failed) 8ms
   ✓ Frontend Smoke Test > should export valid App component function 1ms
   × Frontend Smoke Test > should return valid React element structure from App 6ms
     → expected 'section' to be 'main' // Object.is equality
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/smoke.test.ts > Frontend Smoke Test > should return valid React element structure from App
AssertionError: expected 'section' to be 'main' // Object.is equality
Expected: "main"
Received: "section"
 ❯ tests/smoke.test.ts:13:26
     11|     const element = App();
     12|     expect(element).toBeDefined();
     13|     expect(element.type).toBe('main');
       |                          ^
     14|   });
     15| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 1 passed (2)
   Start at  03:52:01
   Duration  339ms (transform 28ms, setup 0ms, collect 34ms, tests 8ms, environment 0ms, prepare 105ms)
```

### RUN-007 — MUT-001 restored
- Время: 2026-10-18T01:52:02.411Z · длительность 1.3s
- HEAD: `2e9862c` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 4
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-007.log` (sha256 2d3dbc0a498b826d)

```text
 Test Files  1 passed (1)
      Tests  2 passed (2)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (2 tests) 2ms
 Test Files  1 passed (1)
      Tests  2 passed (2)
   Start at  03:52:03
   Duration  338ms (transform 28ms, setup 0ms, collect 34ms, tests 2ms, environment 0ms, prepare 103ms)
```

### MUT-001 — итог: App container tag check
- HEAD: `2e9862c`
- blob: `HEAD:src/App.tsx`
- Файл: `src/App.tsx` (sha256: ea0d7269a2d84b5f5254ff8cf3732f129d64edef053405f3a38d50ad32da12c1 · sha256 до/после: ea0d7269a2d8 / ea0d7269a2d8)
- Мутация: `APP_CONTAINER_TAG = 'main'` → `APP_CONTAINER_TAG = 'section'`
- Команда: `npm test`
- Прогоны: baseline RUN-005 (exit 0) · mutant RUN-006 (exit 1) · restored RUN-007 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 2 failed)**

### RUN-008 — step-0.1-scaffold
- Время: 2026-10-18T01:52:07.825Z · длительность 7.3s
- HEAD: `2e9862c` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 4
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml && npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-008.log` (sha256 dc55d79cc3a6feb8)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
 Test Files  1 passed (1)
      Tests  2 passed (2)
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.56s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 2 tests
test test_antigravity_reference_session_fixture_validity ... ok
test test_real_session_sample_fixture_validity ... ok
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (2 tests) 3ms
 Test Files  1 passed (1)
      Tests  2 passed (2)
   Start at  03:52:14
   Duration  404ms (transform 31ms, setup 0ms, collect 39ms, tests 3ms, environment 0ms, prepare 129ms)
```

### RUN-009 — phase1-gate-typecheck
- Время: 2026-10-18T01:52:26.631Z · длительность 1.8s
- HEAD: `2e9862c` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 4
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-009.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-010 — phase1-gate-build
- Время: 2026-10-18T01:52:31.572Z · длительность 2.7s
- HEAD: `2e9862c` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 4
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-010.log` (sha256 eb573915a979fbb2)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 28 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                  0.34 kB │ gzip:  0.25 kB
dist/assets/index-Dn-v6UqG.js  224.22 kB │ gzip: 69.66 kB
✓ built in 807ms
```

### RUN-011 — phase1-gate-cargo-check
- Время: 2026-10-18T01:52:37.351Z · длительность 62.2s
- HEAD: `2e9862c` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 4
- Команда: `cargo check --manifest-path src-tauri/Cargo.toml --tests`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-011.log` (sha256 04f4a2b839ea5f7d)

```text
    Checking keyboard-types v0.8.3
    Checking socket2 v0.6.5
    Checking mio v1.2.4
    Checking serialize-to-javascript v0.1.2
    Checking hashlink v0.10.0
    Checking libsqlite3-sys v0.31.0
    Checking getrandom v0.3.4
    Checking window-vibrancy v0.8.1
    Checking tokio v1.53.3
    Checking muda v0.20.0
    Checking fallible-iterator v0.3.0
    Checking mime v0.3.17
    Checking fallible-streaming-iterator v0.1.9
    Checking rusqlite v0.33.0
   Compiling tauri-build v2.7.3
   Compiling tauri-codegen v2.7.3
   Compiling tauri v2.12.4
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
   Compiling tauri-macros v2.7.3
    Checking tao v0.37.1
    Checking webview2-com v0.39.1
    Checking tauri-runtime v2.12.2
    Checking wry v0.57.0
    Checking tauri-runtime-wry v2.12.2
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 1m 02s
```

### RUN-012 — capture UNIT_RESULTS.md
- Время: 2026-10-18T01:55:21.205Z · длительность 1.5s
- HEAD: `acfd8b1` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-012.log` (sha256 b92a07f4bf4a658e)

```text
 Test Files  1 passed (1)
      Tests  2 passed (2)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (2 tests) 2ms
 Test Files  1 passed (1)
      Tests  2 passed (2)
   Start at  03:55:22
   Duration  415ms (transform 32ms, setup 0ms, collect 38ms, tests 2ms, environment 0ms, prepare 136ms)
```

### RUN-013 — step-0.1 verify
- Время: 2026-10-18T01:55:42.883Z · длительность 0.5s
- HEAD: `acfd8b1` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 2e9862c --solo`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-013.log` (sha256 208ca6b7b0a8578b)

```text
Задача 2e9862c..acfd8b1 · последний коммит с кодом acfd8b1 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-012 на acfd8b1: 2 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-012 на acfd8b1: 2 passed, 0 failed
✘ Мутации [src/App.tsx]: нет KILLED на acfd8b1 (есть мутации на других коммитах — код менялся после них)
✘ Мутации [src/main.tsx]: нет KILLED на acfd8b1
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 12
~ режим --solo: роли не разделены, независимость не заявляется
TASK NOT DONE (2)
```

### MUT-002 — App container tag check (начат)
### RUN-014 — MUT-002 baseline
- Время: 2026-10-18T01:56:00.413Z · длительность 1.4s
- HEAD: `acfd8b1` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-014.log` (sha256 79db137a385469c1)

```text
 Test Files  1 passed (1)
      Tests  2 passed (2)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (2 tests) 3ms
 Test Files  1 passed (1)
      Tests  2 passed (2)
   Start at  03:56:01
   Duration  378ms (transform 37ms, setup 0ms, collect 38ms, tests 3ms, environment 0ms, prepare 125ms)
```

### RUN-015 — MUT-002 mutant
- Время: 2026-10-18T01:56:01.852Z · длительность 1.4s
- HEAD: `acfd8b1` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-015.log` (sha256 938df63fb2cd10c5)

```text
   × Frontend Smoke Test > should return valid React element structure from App 6ms
AssertionError: expected 'section' to be 'main' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 1 passed (2)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ❯ tests/smoke.test.ts (2 tests | 1 failed) 8ms
   ✓ Frontend Smoke Test > should export valid App component function 1ms
   × Frontend Smoke Test > should return valid React element structure from App 6ms
     → expected 'section' to be 'main' // Object.is equality
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/smoke.test.ts > Frontend Smoke Test > should return valid React element structure from App
AssertionError: expected 'section' to be 'main' // Object.is equality
Expected: "main"
Received: "section"
 ❯ tests/smoke.test.ts:13:26
     11|     const element = App();
     12|     expect(element).toBeDefined();
     13|     expect(element.type).toBe('main');
       |                          ^
     14|   });
     15| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 1 passed (2)
   Start at  03:56:02
   Duration  368ms (transform 29ms, setup 0ms, collect 36ms, tests 8ms, environment 0ms, prepare 123ms)
```

### RUN-016 — MUT-002 restored
- Время: 2026-10-18T01:56:03.300Z · длительность 1.4s
- HEAD: `acfd8b1` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-016.log` (sha256 ca00a55d6e4078cb)

```text
 Test Files  1 passed (1)
      Tests  2 passed (2)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (2 tests) 9ms
 Test Files  1 passed (1)
      Tests  2 passed (2)
   Start at  03:56:04
   Duration  411ms (transform 31ms, setup 0ms, collect 36ms, tests 9ms, environment 0ms, prepare 124ms)
```

### MUT-002 — итог: App container tag check
- HEAD: `acfd8b1`
- blob: `cc51365a5bb55f4264790596d77b7d8fdb29a18b`
- Файл: `src/App.tsx` (sha256: ea0d7269a2d84b5f5254ff8cf3732f129d64edef053405f3a38d50ad32da12c1 · sha256 до/после: ea0d7269a2d8 / ea0d7269a2d8)
- Мутация: `APP_CONTAINER_TAG = 'main'` → `APP_CONTAINER_TAG = 'section'`
- Команда: `npm test`
- Прогоны: baseline RUN-014 (exit 0) · mutant RUN-015 (exit 1) · restored RUN-016 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 2 failed)**

### RUN-017 — test-smoke-update
- Время: 2026-10-18T01:56:32.287Z · длительность 1.4s
- HEAD: `acfd8b1` · изменённых отслеживаемых файлов: 3 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-017.log` (sha256 e0bb09229edaa536)

```text
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (3 tests) 3ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  03:56:33
   Duration  404ms (transform 36ms, setup 0ms, collect 71ms, tests 3ms, environment 0ms, prepare 112ms)
```

### MUT-003 — App container tag check (начат)
### RUN-018 — MUT-003 baseline
- Время: 2026-10-18T01:56:42.102Z · длительность 1.4s
- HEAD: `03661e6` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-018.log` (sha256 98983ebd7c592562)

```text
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (3 tests) 2ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  03:56:42
   Duration  385ms (transform 38ms, setup 0ms, collect 70ms, tests 2ms, environment 0ms, prepare 118ms)
```

### RUN-019 — MUT-003 mutant
- Время: 2026-10-18T01:56:43.555Z · длительность 1.4s
- HEAD: `03661e6` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-019.log` (sha256 289707723b67eab3)

```text
   × Frontend Smoke Test > should return valid React element structure from App 6ms
AssertionError: expected 'section' to be 'main' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 2 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ❯ tests/smoke.test.ts (3 tests | 1 failed) 8ms
   ✓ Frontend Smoke Test > should export valid App component function 1ms
   × Frontend Smoke Test > should return valid React element structure from App 6ms
     → expected 'section' to be 'main' // Object.is equality
   ✓ Frontend Smoke Test > should have valid default DOM root container id 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/smoke.test.ts > Frontend Smoke Test > should return valid React element structure from App
AssertionError: expected 'section' to be 'main' // Object.is equality
Expected: "main"
Received: "section"
 ❯ tests/smoke.test.ts:14:26
     12|     const element = App();
     13|     expect(element).toBeDefined();
     14|     expect(element.type).toBe('main');
       |                          ^
     15|   });
     16| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 2 passed (3)
   Start at  03:56:44
   Duration  387ms (transform 36ms, setup 0ms, collect 69ms, tests 8ms, environment 0ms, prepare 117ms)
```

### RUN-020 — MUT-003 restored
- Время: 2026-10-18T01:56:45.008Z · длительность 1.3s
- HEAD: `03661e6` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-020.log` (sha256 e5705f23cdc500d3)

```text
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (3 tests) 2ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  03:56:45
   Duration  381ms (transform 34ms, setup 0ms, collect 69ms, tests 2ms, environment 0ms, prepare 94ms)
```

### MUT-003 — итог: App container tag check
- HEAD: `03661e6`
- blob: `cc51365a5bb55f4264790596d77b7d8fdb29a18b`
- Файл: `src/App.tsx` (sha256: ea0d7269a2d84b5f5254ff8cf3732f129d64edef053405f3a38d50ad32da12c1 · sha256 до/после: ea0d7269a2d8 / ea0d7269a2d8)
- Мутация: `APP_CONTAINER_TAG = 'main'` → `APP_CONTAINER_TAG = 'section'`
- Команда: `npm test`
- Прогоны: baseline RUN-018 (exit 0) · mutant RUN-019 (exit 1) · restored RUN-020 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 3 failed)**

### MUT-004 — Root element ID check (начат)
### RUN-021 — MUT-004 baseline
- Время: 2026-10-18T01:56:50.985Z · длительность 1.3s
- HEAD: `03661e6` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-021.log` (sha256 fda12ed7a502f774)

```text
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (3 tests) 3ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  03:56:51
   Duration  381ms (transform 34ms, setup 0ms, collect 69ms, tests 3ms, environment 0ms, prepare 99ms)
```

### RUN-022 — MUT-004 mutant
- Время: 2026-10-18T01:56:52.408Z · длительность 1.4s
- HEAD: `03661e6` · изменённых отслеживаемых файлов: 2 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-022.log` (sha256 02544ae14da4a889)

```text
   × Frontend Smoke Test > should have valid default DOM root container id 7ms
AssertionError: expected 'root-alt' to be 'root' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 2 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ❯ tests/smoke.test.ts (3 tests | 1 failed) 10ms
   ✓ Frontend Smoke Test > should export valid App component function 1ms
   ✓ Frontend Smoke Test > should return valid React element structure from App 1ms
   × Frontend Smoke Test > should have valid default DOM root container id 7ms
     → expected 'root-alt' to be 'root' // Object.is equality
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/smoke.test.ts > Frontend Smoke Test > should have valid default DOM root container id
AssertionError: expected 'root-alt' to be 'root' // Object.is equality
Expected: "root"
Received: "root-alt"
 ❯ tests/smoke.test.ts:18:29
     16| 
     17|   it('should have valid default DOM root container id', () => {
     18|     expect(ROOT_ELEMENT_ID).toBe('root');
       |                             ^
     19|   });
     20| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 2 passed (3)
   Start at  03:56:53
   Duration  389ms (transform 35ms, setup 0ms, collect 72ms, tests 10ms, environment 0ms, prepare 108ms)
```

### RUN-023 — MUT-004 restored
- Время: 2026-10-18T01:56:53.857Z · длительность 1.3s
- HEAD: `03661e6` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-023.log` (sha256 baa7c2e3f9580deb)

```text
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (3 tests) 3ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  03:56:54
   Duration  374ms (transform 34ms, setup 0ms, collect 71ms, tests 3ms, environment 0ms, prepare 112ms)
```

### MUT-004 — итог: Root element ID check
- HEAD: `03661e6`
- blob: `7e9022f4ff32b9d9afd2dcff15ffcd7f1825d461`
- Файл: `src/main.tsx` (sha256: 84af20263550bbba5b1020c5d1aacaf6835595c1e7483c86ce31fe00afeba004 · sha256 до/после: 84af20263550 / 84af20263550)
- Мутация: `ROOT_ELEMENT_ID = 'root'` → `ROOT_ELEMENT_ID = 'root-alt'`
- Команда: `npm test`
- Прогоны: baseline RUN-021 (exit 0) · mutant RUN-022 (exit 1) · restored RUN-023 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 3 failed)**

### RUN-024 — capture UNIT_RESULTS.md
- Время: 2026-10-18T01:57:24.847Z · длительность 1.5s
- HEAD: `03661e6` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-024.log` (sha256 a30efdf08ec64e34)

```text
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (3 tests) 3ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  03:57:25
   Duration  421ms (transform 41ms, setup 0ms, collect 81ms, tests 3ms, environment 0ms, prepare 128ms)
```

### RUN-025 — step-0.1-scaffold
- Время: 2026-10-18T01:57:42.795Z · длительность 7.4s
- HEAD: `03661e6` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml && npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-025.log` (sha256 68eaaa0c2ebefa05)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.53s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 2 tests
test test_antigravity_reference_session_fixture_validity ... ok
test test_real_session_sample_fixture_validity ... ok
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (3 tests) 3ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  03:57:49
   Duration  480ms (transform 42ms, setup 0ms, collect 81ms, tests 3ms, environment 0ms, prepare 128ms)
```

### RUN-026 — step-0.1 verify
- Время: 2026-10-18T01:57:54.031Z · длительность 0.5s
- HEAD: `03661e6` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 2e9862c --solo`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-026.log` (sha256 b07bd08ce6050bb8)

```text
Задача 2e9862c..03661e6 · последний коммит с кодом 03661e6 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-024 на 03661e6: 3 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-024 на 03661e6: 3 passed, 0 failed
✘ Мутации [src/App.tsx]: нет KILLED на 03661e6 (есть мутации на других коммитах — код менялся после них)
✘ Мутации [src/main.tsx]: нет KILLED на 03661e6 (есть мутации на других коммитах — код менялся после них)
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 25
~ режим --solo: роли не разделены, независимость не заявляется
TASK NOT DONE (2)
```

### MUT-005 — App container tag check (начат)
### RUN-027 — MUT-005 baseline
- Время: 2026-10-18T01:58:17.219Z · длительность 2.0s
- HEAD: `03661e6` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-027.log` (sha256 62853876d4710615)

```text
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (3 tests) 4ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  03:58:18
   Duration  620ms (transform 116ms, setup 0ms, collect 178ms, tests 4ms, environment 0ms, prepare 193ms)
```

### RUN-028 — MUT-005 mutant
- Время: 2026-10-18T01:58:19.352Z · длительность 1.6s
- HEAD: `03661e6` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-028.log` (sha256 0b558973ce87fac1)

```text
   × Frontend Smoke Test > should return valid React element structure from App 9ms
AssertionError: expected 'section' to be 'main' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 2 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ❯ tests/smoke.test.ts (3 tests | 1 failed) 12ms
   ✓ Frontend Smoke Test > should export valid App component function 2ms
   × Frontend Smoke Test > should return valid React element structure from App 9ms
     → expected 'section' to be 'main' // Object.is equality
   ✓ Frontend Smoke Test > should have valid default DOM root container id 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/smoke.test.ts > Frontend Smoke Test > should return valid React element structure from App
AssertionError: expected 'section' to be 'main' // Object.is equality
Expected: "main"
Received: "section"
 ❯ tests/smoke.test.ts:14:26
     12|     const element = App();
     13|     expect(element).toBeDefined();
     14|     expect(element.type).toBe('main');
       |                          ^
     15|   });
     16| 
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 2 passed (3)
   Start at  03:58:20
   Duration  487ms (transform 66ms, setup 0ms, collect 109ms, tests 12ms, environment 0ms, prepare 139ms)
```

### RUN-029 — MUT-005 restored
- Время: 2026-10-18T01:58:21.079Z · длительность 1.5s
- HEAD: `03661e6` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-029.log` (sha256 ca4e2c1a84eef0b1)

```text
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (3 tests) 2ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  03:58:22
   Duration  440ms (transform 36ms, setup 0ms, collect 72ms, tests 2ms, environment 0ms, prepare 117ms)
```

### MUT-005 — итог: App container tag check
- HEAD: `03661e6`
- blob: `cc51365a5bb55f4264790596d77b7d8fdb29a18b`
- Файл: `src/App.tsx` (sha256: ea0d7269a2d84b5f5254ff8cf3732f129d64edef053405f3a38d50ad32da12c1 · sha256 до/после: ea0d7269a2d8 / ea0d7269a2d8)
- Мутация: `APP_CONTAINER_TAG = 'main'` → `APP_CONTAINER_TAG = 'section'`
- Команда: `npm test`
- Прогоны: baseline RUN-027 (exit 0) · mutant RUN-028 (exit 1) · restored RUN-029 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 3 failed)**

### MUT-006 — Root element ID check (начат)
### RUN-030 — MUT-006 baseline
- Время: 2026-10-18T01:58:32.965Z · длительность 1.4s
- HEAD: `03661e6` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-030.log` (sha256 c881fbdd99717964)

```text
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (3 tests) 3ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  03:58:33
   Duration  420ms (transform 38ms, setup 0ms, collect 74ms, tests 3ms, environment 0ms, prepare 119ms)
```

### RUN-031 — MUT-006 mutant
- Время: 2026-10-18T01:58:34.485Z · длительность 1.5s
- HEAD: `03661e6` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-031.log` (sha256 45e07836ddccb2b6)

```text
   × Frontend Smoke Test > should have valid default DOM root container id 5ms
AssertionError: expected 'root-alt' to be 'root' // Object.is equality
 Test Files  1 failed (1)
      Tests  1 failed | 2 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ❯ tests/smoke.test.ts (3 tests | 1 failed) 8ms
   ✓ Frontend Smoke Test > should export valid App component function 1ms
   ✓ Frontend Smoke Test > should return valid React element structure from App 0ms
   × Frontend Smoke Test > should have valid default DOM root container id 5ms
     → expected 'root-alt' to be 'root' // Object.is equality
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/smoke.test.ts > Frontend Smoke Test > should have valid default DOM root container id
AssertionError: expected 'root-alt' to be 'root' // Object.is equality
Expected: "root"
Received: "root-alt"
 ❯ tests/smoke.test.ts:18:29
     16| 
     17|   it('should have valid default DOM root container id', () => {
     18|     expect(ROOT_ELEMENT_ID).toBe('root');
       |                             ^
     19|   });
     20| });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed (1)
      Tests  1 failed | 2 passed (3)
   Start at  03:58:35
   Duration  472ms (transform 44ms, setup 0ms, collect 74ms, tests 8ms, environment 0ms, prepare 147ms)
```

### RUN-032 — MUT-006 restored
- Время: 2026-10-18T01:58:36.073Z · длительность 1.4s
- HEAD: `03661e6` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-032.log` (sha256 e8d9d6c50ceba4e6)

```text
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (3 tests) 2ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  03:58:36
   Duration  398ms (transform 35ms, setup 0ms, collect 71ms, tests 2ms, environment 0ms, prepare 108ms)
```

### MUT-006 — итог: Root element ID check
- HEAD: `03661e6`
- blob: `7e9022f4ff32b9d9afd2dcff15ffcd7f1825d461`
- Файл: `src/main.tsx` (sha256: 84af20263550bbba5b1020c5d1aacaf6835595c1e7483c86ce31fe00afeba004 · sha256 до/после: 84af20263550 / 84af20263550)
- Мутация: `ROOT_ELEMENT_ID = 'root'` → `ROOT_ELEMENT_ID = 'root-alt'`
- Команда: `npm test`
- Прогоны: baseline RUN-030 (exit 0) · mutant RUN-031 (exit 1) · restored RUN-032 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 3 failed)**

### RUN-033 — capture UNIT_RESULTS.md
- Время: 2026-10-18T01:58:45.158Z · длительность 1.4s
- HEAD: `03661e6` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-033.log` (sha256 c6aee0c2fe57ffa3)

```text
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (3 tests) 2ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  03:58:45
   Duration  417ms (transform 37ms, setup 0ms, collect 76ms, tests 2ms, environment 0ms, prepare 108ms)
```

### RUN-034 — step-0.1-scaffold
- Время: 2026-10-18T01:59:16.688Z · длительность 6.4s
- HEAD: `03661e6` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml && npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-034.log` (sha256 e124a4037ce378e5)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
 Test Files  1 passed (1)
      Tests  3 passed (3)
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 4.76s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 2 tests
test test_real_session_sample_fixture_validity ... ok
test test_antigravity_reference_session_fixture_validity ... ok
test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/smoke.test.ts (3 tests) 2ms
 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  03:59:22
   Duration  383ms (transform 36ms, setup 0ms, collect 67ms, tests 2ms, environment 0ms, prepare 116ms)
```

### RUN-035 — step-0.1 verify
- Время: 2026-10-18T01:59:29.343Z · длительность 0.5s
- HEAD: `03661e6` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 2e9862c --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-035.log` (sha256 7df7351f8dbb1d26)

```text
Задача 2e9862c..03661e6 · последний коммит с кодом 03661e6 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-024 на 03661e6: 3 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-033 на 03661e6: 3 passed, 0 failed
✔ Мутации [src/App.tsx]: MUT-005 KILLED на 03661e6
✔ Мутации [src/main.tsx]: MUT-006 KILLED на 03661e6
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 34
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

### RUN-036 — step-0.1-scaffold
- Время: 2026-10-18T10:38:20.765Z · длительность 9.0s
- HEAD: `7fe5561` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml && npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-036.log` (sha256 849b9834cfafaf8b)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
 Test Files  3 passed (3)
      Tests  13 passed (13)
--- tail ---
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 8 tests
test fixture_directory_contains_exactly_the_expected_databases ... ok
test real_session_sample_is_byte_identical_to_root_fixture ... ok
test subagent_image_generator_fixture_is_intact ... ok
test subagent_self_fixture_is_intact ... ok
test subagent_test_reader_fixture_is_intact ... ok
test root_session_fixture_is_intact ... ok
test subagent_research_root_dir_fixture_is_intact ... ok
test subagent_research_git_fixture_is_intact ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 2ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ tests/smoke.test.ts (8 tests) 6ms
 Test Files  3 passed (3)
      Tests  13 passed (13)
   Start at  12:38:28
   Duration  626ms (transform 113ms, setup 0ms, collect 246ms, tests 10ms, environment 1ms, prepare 568ms)
```

### MUT-007 — App container tag check (начат)
### RUN-037 — MUT-007 baseline
- Время: 2026-10-18T10:38:53.325Z · длительность 1.5s
- HEAD: `7fe5561` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-037.log` (sha256 0bfe074c806de947)

```text
 Test Files  3 passed (3)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ tests/multiply.test.mjs (3 tests) 2ms
 ✓ tests/smoke.test.ts (8 tests) 6ms
 Test Files  3 passed (3)
      Tests  13 passed (13)
   Start at  12:38:54
   Duration  500ms (transform 115ms, setup 0ms, collect 206ms, tests 11ms, environment 1ms, prepare 354ms)
```

### RUN-038 — MUT-007 mutant
- Время: 2026-10-18T10:38:54.886Z · длительность 1.4s
- HEAD: `7fe5561` · изменённых отслеживаемых файлов: 6 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-038.log` (sha256 6926d1a542e79fdf)

```text
   × App: реально отрисованная разметка > корневой элемент — <main class="container"> 6ms
AssertionError: expected '<section class="container"><h1>Agent …' to match /^<main class="container">/
 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 12 passed (13)
--- tail ---
   ✓ App: реально отрисованная разметка > default-экспорт — тот же компонент, что и именованный (его импортирует main.tsx) 0ms
   ✓ renderApp: монтирование в корневой контейнер > без document (среда без DOM) возвращает false и не создаёт React-root 0ms
   ✓ renderApp: монтирование в корневой контейнер > если контейнера #root нет, возвращает false и не создаёт React-root 1ms
   ✓ renderApp: монтирование в корневой контейнер > монтирует <App/> внутри <StrictMode> именно в найденный контейнер #root 1ms
   ✓ index.html: точка входа > содержит контейнер с id="root", в который монтирует renderApp 0ms
   ✓ index.html: точка входа > подключает /src/main.tsx как модуль 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/smoke.test.ts > App: реально отрисованная разметка > корневой элемент — <main class="container">
AssertionError: expected '<section class="container"><h1>Agent …' to match /^<main class="container">/
- Expected: 
/^<main class="container">/
+ Received: 
"<section class=\"container\"><h1>Agent Observability Inspector</h1><p>Pure Antigravity Edition</p></section>"
 ❯ tests/smoke.test.ts:40:18
     38| 
     39|   it('корневой элемент — <main class="container">', () => {
     40|     expect(html).toMatch(/^<main class="container">/);
       |                  ^
     41|     expect(html).toMatch(/<\/main>$/);
     42|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 12 passed (13)
   Start at  12:38:55
   Duration  484ms (transform 100ms, setup 0ms, collect 191ms, tests 15ms, environment 1ms, prepare 395ms)
```

### RUN-039 — MUT-007 restored
- Время: 2026-10-18T10:38:56.427Z · длительность 1.5s
- HEAD: `7fe5561` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-039.log` (sha256 626dfdece873e24c)

```text
 Test Files  3 passed (3)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/smoke.test.ts (8 tests) 6ms
 Test Files  3 passed (3)
      Tests  13 passed (13)
   Start at  12:38:57
   Duration  524ms (transform 109ms, setup 0ms, collect 295ms, tests 12ms, environment 1ms, prepare 358ms)
```

### MUT-007 — итог: App container tag check
- HEAD: `7fe5561`
- blob: `cc51365a5bb55f4264790596d77b7d8fdb29a18b`
- Файл: `src/App.tsx` (sha256: ea0d7269a2d84b5f5254ff8cf3732f129d64edef053405f3a38d50ad32da12c1 · sha256 до/после: ea0d7269a2d8 / ea0d7269a2d8)
- Мутация: `APP_CONTAINER_TAG = 'main'` → `APP_CONTAINER_TAG = 'section'`
- Команда: `npm test`
- Прогоны: baseline RUN-037 (exit 0) · mutant RUN-038 (exit 1) · restored RUN-039 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 13 failed)**

### MUT-008 — Root element ID check (начат)
### RUN-040 — MUT-008 baseline
- Время: 2026-10-18T10:39:03.838Z · длительность 1.5s
- HEAD: `7fe5561` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-040.log` (sha256 f4c99476a7032078)

```text
 Test Files  3 passed (3)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/smoke.test.ts (8 tests) 7ms
 Test Files  3 passed (3)
      Tests  13 passed (13)
   Start at  12:39:04
   Duration  479ms (transform 83ms, setup 0ms, collect 208ms, tests 12ms, environment 1ms, prepare 398ms)
```

### RUN-041 — MUT-008 mutant
- Время: 2026-10-18T10:39:05.393Z · длительность 1.5s
- HEAD: `7fe5561` · изменённых отслеживаемых файлов: 6 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-041.log` (sha256 06f260c5f21afff0)

```text
   × renderApp: монтирование в корневой контейнер > если контейнера #root нет, возвращает false и не создаёт React-root 8ms
   × renderApp: монтирование в корневой контейнер > монтирует <App/> внутри <StrictMode> именно в найденный контейнер #root 2ms
AssertionError: expected "spy" to be called with arguments: [ 'root' ]
AssertionError: expected false to be true // Object.is equality
 Test Files  1 failed | 2 passed (3)
      Tests  2 failed | 11 passed (13)
--- tail ---
     62|     const getElementById = stubDocument(null);
     63|     expect(renderApp()).toBe(false);
     64|     expect(getElementById).toHaveBeenCalledWith('root');
       |                            ^
     65|     expect(createRoot).not.toHaveBeenCalled();
     66|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  tests/smoke.test.ts > renderApp: монтирование в корневой контейнер > монтирует <App/> внутри <StrictMode> именно в найденный контейнер #root
AssertionError: expected false to be true // Object.is equality
- Expected
+ Received
- true
+ false
 ❯ tests/smoke.test.ts:72:25
     70|     stubDocument(container);
     71| 
     72|     expect(renderApp()).toBe(true);
       |                         ^
     73| 
     74|     expect(createRoot).toHaveBeenCalledTimes(1);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed | 2 passed (3)
      Tests  2 failed | 11 passed (13)
   Start at  12:39:06
   Duration  553ms (transform 105ms, setup 0ms, collect 218ms, tests 18ms, environment 1ms, prepare 330ms)
```

### RUN-042 — MUT-008 restored
- Время: 2026-10-18T10:39:07.017Z · длительность 1.5s
- HEAD: `7fe5561` · изменённых отслеживаемых файлов: 5 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-042.log` (sha256 502808164392fba1)

```text
 Test Files  3 passed (3)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 Test Files  3 passed (3)
      Tests  13 passed (13)
   Start at  12:39:07
   Duration  607ms (transform 124ms, setup 0ms, collect 370ms, tests 14ms, environment 1ms, prepare 477ms)
```

### MUT-008 — итог: Root element ID check
- HEAD: `7fe5561`
- blob: `7e9022f4ff32b9d9afd2dcff15ffcd7f1825d461`
- Файл: `src/main.tsx` (sha256: 84af20263550bbba5b1020c5d1aacaf6835595c1e7483c86ce31fe00afeba004 · sha256 до/после: 84af20263550 / 84af20263550)
- Мутация: `ROOT_ELEMENT_ID = 'root'` → `ROOT_ELEMENT_ID = 'root-alt'`
- Команда: `npm test`
- Прогоны: baseline RUN-040 (exit 0) · mutant RUN-041 (exit 1) · restored RUN-042 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 13 failed)**

### MUT-009 — App container tag check (начат)
### RUN-043 — MUT-009 baseline
- Время: 2026-10-18T10:40:04.346Z · длительность 1.4s
- HEAD: `5c2032d` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-043.log` (sha256 39c7ecdaeedc63da)

```text
 Test Files  3 passed (3)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ tests/multiply.test.mjs (3 tests) 2ms
 ✓ tests/smoke.test.ts (8 tests) 5ms
 Test Files  3 passed (3)
      Tests  13 passed (13)
   Start at  12:40:05
   Duration  450ms (transform 70ms, setup 0ms, collect 187ms, tests 10ms, environment 0ms, prepare 362ms)
```

### RUN-044 — MUT-009 mutant
- Время: 2026-10-18T10:40:05.838Z · длительность 1.4s
- HEAD: `5c2032d` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-044.log` (sha256 4b7dabf92b9eb998)

```text
   × App: реально отрисованная разметка > корневой элемент — <main class="container"> 6ms
AssertionError: expected '<section class="container"><h1>Agent …' to match /^<main class="container">/
 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 12 passed (13)
--- tail ---
   ✓ App: реально отрисованная разметка > default-экспорт — тот же компонент, что и именованный (его импортирует main.tsx) 0ms
   ✓ renderApp: монтирование в корневой контейнер > без document (среда без DOM) возвращает false и не создаёт React-root 0ms
   ✓ renderApp: монтирование в корневой контейнер > если контейнера #root нет, возвращает false и не создаёт React-root 1ms
   ✓ renderApp: монтирование в корневой контейнер > монтирует <App/> внутри <StrictMode> именно в найденный контейнер #root 1ms
   ✓ index.html: точка входа > содержит контейнер с id="root", в который монтирует renderApp 0ms
   ✓ index.html: точка входа > подключает /src/main.tsx как модуль 0ms
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯
 FAIL  tests/smoke.test.ts > App: реально отрисованная разметка > корневой элемент — <main class="container">
AssertionError: expected '<section class="container"><h1>Agent …' to match /^<main class="container">/
- Expected: 
/^<main class="container">/
+ Received: 
"<section class=\"container\"><h1>Agent Observability Inspector</h1><p>Pure Antigravity Edition</p></section>"
 ❯ tests/smoke.test.ts:40:18
     38| 
     39|   it('корневой элемент — <main class="container">', () => {
     40|     expect(html).toMatch(/^<main class="container">/);
       |                  ^
     41|     expect(html).toMatch(/<\/main>$/);
     42|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 12 passed (13)
   Start at  12:40:06
   Duration  448ms (transform 108ms, setup 0ms, collect 177ms, tests 14ms, environment 1ms, prepare 360ms)
```

### RUN-045 — MUT-009 restored
- Время: 2026-10-18T10:40:07.360Z · длительность 1.4s
- HEAD: `5c2032d` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-045.log` (sha256 c1e08cc821573f20)

```text
 Test Files  3 passed (3)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ tests/multiply.test.mjs (3 tests) 2ms
 ✓ tests/smoke.test.ts (8 tests) 6ms
 Test Files  3 passed (3)
      Tests  13 passed (13)
   Start at  12:40:08
   Duration  457ms (transform 95ms, setup 0ms, collect 213ms, tests 10ms, environment 0ms, prepare 321ms)
```

### MUT-009 — итог: App container tag check
- HEAD: `5c2032d`
- blob: `cc51365a5bb55f4264790596d77b7d8fdb29a18b`
- Файл: `src/App.tsx` (sha256: ea0d7269a2d84b5f5254ff8cf3732f129d64edef053405f3a38d50ad32da12c1 · sha256 до/после: ea0d7269a2d8 / ea0d7269a2d8)
- Мутация: `APP_CONTAINER_TAG = 'main'` → `APP_CONTAINER_TAG = 'section'`
- Команда: `npm test`
- Прогоны: baseline RUN-043 (exit 0) · mutant RUN-044 (exit 1) · restored RUN-045 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 13 failed)**

### MUT-010 — Root element ID check (начат)
### RUN-046 — MUT-010 baseline
- Время: 2026-10-18T10:40:15.044Z · длительность 1.5s
- HEAD: `5c2032d` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-046.log` (sha256 39b424afa7e97f9b)

```text
 Test Files  3 passed (3)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ tests/multiply.test.mjs (3 tests) 2ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 Test Files  3 passed (3)
      Tests  13 passed (13)
   Start at  12:40:15
   Duration  491ms (transform 66ms, setup 0ms, collect 149ms, tests 12ms, environment 1ms, prepare 371ms)
```

### RUN-047 — MUT-010 mutant
- Время: 2026-10-18T10:40:16.633Z · длительность 1.4s
- HEAD: `5c2032d` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **1**
- Полный вывод: `artifacts/test-evidence/runs/RUN-047.log` (sha256 150752cfc820c351)

```text
   × renderApp: монтирование в корневой контейнер > если контейнера #root нет, возвращает false и не создаёт React-root 7ms
   × renderApp: монтирование в корневой контейнер > монтирует <App/> внутри <StrictMode> именно в найденный контейнер #root 1ms
AssertionError: expected "spy" to be called with arguments: [ 'root' ]
AssertionError: expected false to be true // Object.is equality
 Test Files  1 failed | 2 passed (3)
      Tests  2 failed | 11 passed (13)
--- tail ---
     62|     const getElementById = stubDocument(null);
     63|     expect(renderApp()).toBe(false);
     64|     expect(getElementById).toHaveBeenCalledWith('root');
       |                            ^
     65|     expect(createRoot).not.toHaveBeenCalled();
     66|   });
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯
 FAIL  tests/smoke.test.ts > renderApp: монтирование в корневой контейнер > монтирует <App/> внутри <StrictMode> именно в найденный контейнер #root
AssertionError: expected false to be true // Object.is equality
- Expected
+ Received
- true
+ false
 ❯ tests/smoke.test.ts:72:25
     70|     stubDocument(container);
     71| 
     72|     expect(renderApp()).toBe(true);
       |                         ^
     73| 
     74|     expect(createRoot).toHaveBeenCalledTimes(1);
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯
 Test Files  1 failed | 2 passed (3)
      Tests  2 failed | 11 passed (13)
   Start at  12:40:17
   Duration  427ms (transform 82ms, setup 0ms, collect 189ms, tests 17ms, environment 1ms, prepare 329ms)
```

### RUN-048 — MUT-010 restored
- Время: 2026-10-18T10:40:18.143Z · длительность 1.4s
- HEAD: `5c2032d` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-048.log` (sha256 7ff23e184dcdb2c5)

```text
 Test Files  3 passed (3)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 2ms
 ✓ tests/smoke.test.ts (8 tests) 6ms
 Test Files  3 passed (3)
      Tests  13 passed (13)
   Start at  12:40:18
   Duration  427ms (transform 99ms, setup 0ms, collect 215ms, tests 11ms, environment 1ms, prepare 313ms)
```

### MUT-010 — итог: Root element ID check
- HEAD: `5c2032d`
- blob: `7e9022f4ff32b9d9afd2dcff15ffcd7f1825d461`
- Файл: `src/main.tsx` (sha256: 84af20263550bbba5b1020c5d1aacaf6835595c1e7483c86ce31fe00afeba004 · sha256 до/после: 84af20263550 / 84af20263550)
- Мутация: `ROOT_ELEMENT_ID = 'root'` → `ROOT_ELEMENT_ID = 'root-alt'`
- Команда: `npm test`
- Прогоны: baseline RUN-046 (exit 0) · mutant RUN-047 (exit 1) · restored RUN-048 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 13 failed)**

### RUN-049 — capture UNIT_RESULTS.md
- Время: 2026-10-18T10:40:36.672Z · длительность 1.6s
- HEAD: `5c2032d` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-049.log` (sha256 036bb45457726991)

```text
 Test Files  3 passed (3)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/smoke.test.ts (8 tests) 6ms
 Test Files  3 passed (3)
      Tests  13 passed (13)
   Start at  12:40:37
   Duration  427ms (transform 83ms, setup 0ms, collect 189ms, tests 11ms, environment 0ms, prepare 340ms)
```

### RUN-050 — step-0.1 verify
- Время: 2026-10-18T10:40:50.692Z · длительность 0.7s
- HEAD: `5c2032d` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 2e9862c --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-050.log` (sha256 2cdc4eefc8db728f)

```text
Задача 2e9862c..5c2032d · последний коммит с кодом 5c2032d · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-043 на 5c2032d: 13 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-049 на 5c2032d: 13 passed, 0 failed
✔ Мутации [src/App.tsx]: MUT-009 KILLED на 5c2032d
✔ Мутации [src/main.tsx]: MUT-010 KILLED на 5c2032d
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 49
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

### RUN-051 — step-0.1-typecheck-build
- Время: 2026-10-18T14:43:17.295Z · длительность 1.8s
- HEAD: `f804290` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-051.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-052 — step-0.1-typecheck-build
- Время: 2026-10-18T14:43:26.956Z · длительность 2.6s
- HEAD: `f804290` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm run build`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-052.log` (sha256 c03051fa4132abac)

```text
> antigravity-inspector@0.1.0 build
> tsc && vite build
vite v6.4.4 building for production...
transforming...
✓ 28 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                  0.34 kB │ gzip:  0.24 kB
dist/assets/index-BopJJbgm.js  224.33 kB │ gzip: 69.70 kB
✓ built in 793ms
```

### RUN-053 — step-0.1-typecheck-build
- Время: 2026-10-18T14:43:34.228Z · длительность 1.1s
- HEAD: `f804290` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo check --tests --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-053.log` (sha256 025801b1f0d51c2c)

```text
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 1.05s
```

### RUN-054 — capture UNIT_RESULTS.md
- Время: 2026-10-18T15:28:50.793Z · длительность 1.6s
- HEAD: `d7e8763` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-054.log` (sha256 c7e53e0013dfad7e)

```text
 Test Files  3 passed (3)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 Test Files  3 passed (3)
      Tests  13 passed (13)
   Start at  17:28:51
   Duration  514ms (transform 114ms, setup 0ms, collect 239ms, tests 14ms, environment 1ms, prepare 410ms)
```

### RUN-055 — step-0.1 verify
- Время: 2026-10-18T15:29:09.478Z · длительность 1.1s
- HEAD: `3f35b91` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 2e9862c --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-055.log` (sha256 be1f7074806c7477)

```text
Задача 2e9862c..3f35b91 · последний коммит с кодом 5c2032d · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-043 на 5c2032d: 13 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-054 на 5c2032d: 13 passed, 0 failed
✔ Мутации [src/App.tsx]: MUT-009 KILLED на 5c2032d
✔ Мутации [src/main.tsx]: MUT-010 KILLED на 5c2032d
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 54
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

### RUN-056 — capture UNIT_RESULTS.md
- Время: 2026-10-18T15:29:40.470Z · длительность 1.6s
- HEAD: `c08eded` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-056.log` (sha256 4c4673ee1e7ad124)

```text
 Test Files  3 passed (3)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/smoke.test.ts (8 tests) 7ms
 Test Files  3 passed (3)
      Tests  13 passed (13)
   Start at  17:29:41
   Duration  512ms (transform 91ms, setup 0ms, collect 216ms, tests 14ms, environment 1ms, prepare 384ms)
```

### RUN-057 — capture UNIT_RESULTS.md
- Время: 2026-10-18T16:48:47.557Z · длительность 1.5s
- HEAD: `f1c5e70` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-057.log` (sha256 f72fdff6105bbfaf)

```text
 Test Files  3 passed (3)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ tests/smoke.test.ts (8 tests) 7ms
 Test Files  3 passed (3)
      Tests  13 passed (13)
   Start at  18:48:48
   Duration  518ms (transform 92ms, setup 0ms, collect 198ms, tests 12ms, environment 1ms, prepare 396ms)
```

### RUN-058 — vitest full run
- Время: 2026-10-18T16:49:28.442Z · длительность 1.6s
- HEAD: `8e2094e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-058.log` (sha256 0957654be005a669)

```text
 Test Files  3 passed (3)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 2ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ tests/smoke.test.ts (8 tests) 7ms
 Test Files  3 passed (3)
      Tests  13 passed (13)
   Start at  18:49:29
   Duration  524ms (transform 122ms, setup 0ms, collect 223ms, tests 11ms, environment 0ms, prepare 388ms)
```

### RUN-059 — cargo test full run
- Время: 2026-10-18T16:49:37.338Z · длительность 5.9s
- HEAD: `8e2094e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-059.log` (sha256 46d0542d522c26cc)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.64s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 8 tests
test fixture_directory_contains_exactly_the_expected_databases ... ok
test real_session_sample_is_byte_identical_to_root_fixture ... ok
test subagent_research_root_dir_fixture_is_intact ... ok
test subagent_self_fixture_is_intact ... ok
test subagent_image_generator_fixture_is_intact ... ok
test root_session_fixture_is_intact ... ok
test subagent_research_git_fixture_is_intact ... ok
test subagent_test_reader_fixture_is_intact ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-060 — capture UNIT_RESULTS.md
- Время: 2026-10-18T16:49:51.506Z · длительность 1.6s
- HEAD: `8e2094e` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-060.log` (sha256 083faf8db7e70e7c)

```text
 Test Files  3 passed (3)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 Test Files  3 passed (3)
      Tests  13 passed (13)
   Start at  18:49:52
   Duration  525ms (transform 72ms, setup 0ms, collect 196ms, tests 15ms, environment 1ms, prepare 439ms)
```

### RUN-061 — capture UNIT_RESULTS.md
- Время: 2026-10-19T23:43:46.061Z · длительность 1.4s
- HEAD: `4df5fb4` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-061.log` (sha256 b92d5ded2a174a74)

```text
 Test Files  3 passed (3)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ tests/smoke.test.ts (8 tests) 6ms
 Test Files  3 passed (3)
      Tests  13 passed (13)
   Start at  01:43:46
   Duration  452ms (transform 103ms, setup 0ms, collect 223ms, tests 12ms, environment 1ms, prepare 331ms)
```

### RUN-062 — step-4-npm-test
- Время: 2026-10-19T23:44:12.868Z · длительность 1.7s
- HEAD: `9d7027f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-062.log` (sha256 86eec1d0c1251c08)

```text
 Test Files  3 passed (3)
      Tests  13 passed (13)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 Test Files  3 passed (3)
      Tests  13 passed (13)
   Start at  01:44:13
   Duration  549ms (transform 91ms, setup 0ms, collect 232ms, tests 13ms, environment 1ms, prepare 459ms)
```

### RUN-063 — step-4-cargo-test
- Время: 2026-10-19T23:44:30.639Z · длительность 5.9s
- HEAD: `9d7027f` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-063.log` (sha256 7966578bca83adba)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 5.61s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 8 tests
test fixture_directory_contains_exactly_the_expected_databases ... ok
test real_session_sample_is_byte_identical_to_root_fixture ... ok
test subagent_image_generator_fixture_is_intact ... ok
test subagent_test_reader_fixture_is_intact ... ok
test subagent_self_fixture_is_intact ... ok
test subagent_research_git_fixture_is_intact ... ok
test root_session_fixture_is_intact ... ok
test subagent_research_root_dir_fixture_is_intact ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### RUN-064 — step-0.2-npm-test
- Время: 2026-10-20T00:22:47.572Z · длительность 1.7s
- HEAD: `c0ef7fc` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 3
- Команда: `npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-064.log` (sha256 d15962d9de08b531)

```text
 Test Files  4 passed (4)
      Tests  18 passed (18)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ tests/domain_contract.test.ts (5 tests) 6ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 Test Files  4 passed (4)
      Tests  18 passed (18)
   Start at  02:22:48
   Duration  579ms (transform 143ms, setup 0ms, collect 317ms, tests 19ms, environment 1ms, prepare 618ms)
```

### RUN-065 — step-0.2-tsc
- Время: 2026-10-20T00:22:53.394Z · длительность 1.8s
- HEAD: `c0ef7fc` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 3
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-065.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-066 — step-0.2-cargo-domain
- Время: 2026-10-20T00:23:03.129Z · длительность 6.3s
- HEAD: `c0ef7fc` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 3
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-066.log` (sha256 e040ced658434fd8)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 13 tests
test domain_file_read_range_is_full ... ok
test domain_error_display ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### RUN-067 — step-0.2-cargo-all
- Время: 2026-10-20T00:23:18.110Z · длительность 6.3s
- HEAD: `c0ef7fc` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 3
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-067.log` (sha256 1474fb3008805baf)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_step_type_from_code ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 8 tests
test fixture_directory_contains_exactly_the_expected_databases ... ok
test real_session_sample_is_byte_identical_to_root_fixture ... ok
test subagent_research_git_fixture_is_intact ... ok
test subagent_self_fixture_is_intact ... ok
test subagent_test_reader_fixture_is_intact ... ok
test subagent_image_generator_fixture_is_intact ... ok
test subagent_research_root_dir_fixture_is_intact ... ok
test root_session_fixture_is_intact ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-011 — mut-a-test (начат)
### RUN-068 — MUT-011 baseline
- Время: 2026-10-20T00:23:31.686Z · длительность 5.4s
- HEAD: `c0ef7fc` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 3
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-068.log` (sha256 d730016fedfb5200)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 13 tests
test domain_file_read_range_is_full ... ok
test domain_file_read_range_validation ... ok
test domain_error_display ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### RUN-069 — MUT-011 mutant
- Время: 2026-10-20T00:23:37.208Z · длительность 5.6s
- HEAD: `c0ef7fc` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 3
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-069.log` (sha256 bc8f53eee0056c33)

```text
error[E0560]: struct `TrajectoryMeta` has no field named `cascade_id`
error[E0609]: no field `cascade_id` on type `TrajectoryMeta`
error: could not compile `antigravity-inspector` (test "domain_test") due to 2 previous errors
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
error[E0560]: struct `TrajectoryMeta` has no field named `cascade_id`
  --> tests\domain_test.rs:64:21
   |
64 |                     cascade_id: r.get(1)?,
   |                     ^^^^^^^^^^ `TrajectoryMeta` does not have this field
   |
   = note: available fields are: `cascade_id_mutated`
error[E0609]: no field `cascade_id` on type `TrajectoryMeta`
  --> tests\domain_test.rs:77:24
   |
77 |     assert_eq!(from_db.cascade_id, "7363ff4a-5f34-40b5-85c8-0b899c254816");
   |                        ^^^^^^^^^^ unknown field
   |
   = note: available fields are: `trajectory_id`, `cascade_id_mutated`, `trajectory_type`, `source`
Some errors have detailed explanations: E0560, E0609.
For more information about an error, try `rustc --explain E0560`.
error: could not compile `antigravity-inspector` (test "domain_test") due to 2 previous errors
warning: build failed, waiting for other jobs to finish...
```

### RUN-070 — MUT-011 restored
- Время: 2026-10-20T00:23:42.955Z · длительность 7.0s
- HEAD: `c0ef7fc` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 3
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-070.log` (sha256 ded94b29fa2ac413)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 13 tests
test domain_file_read_range_is_full ... ok
test domain_error_display ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### MUT-011 — итог: mut-a-test
- HEAD: `c0ef7fc`
- blob: `HEAD:src-tauri/src/domain/types.rs`
- Файл: `src-tauri/src/domain/types.rs` (sha256: b2c3e5d88b220b7b016b6832ab5dcb8bfc950315bb3d0035c58379e7c72cbab2 · sha256 до/после: b2c3e5d88b22 / b2c3e5d88b22)
- Мутация: `pub cascade_id: String,` → `pub cascade_id_mutated: String,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Прогоны: baseline RUN-068 (exit 0) · mutant RUN-069 (exit 101) · restored RUN-070 (exit 0)
- **Вердикт: INVALID (мутант упал не на проверках: не удалось распарсить итог тестов — сборка/импорт/краш раннера)**

### MUT-012 — mut-a-cascade-id (начат)
### RUN-071 — MUT-012 baseline
- Время: 2026-10-20T00:25:11.047Z · длительность 6.2s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-071.log` (sha256 1f2a91b14386c5f6)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 13 tests
test domain_file_read_range_is_full ... ok
test domain_file_read_range_validation ... ok
test domain_error_display ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### RUN-072 — MUT-012 mutant
- Время: 2026-10-20T00:25:17.315Z · длительность 5.6s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-072.log` (sha256 bc8f53eee0056c33)

```text
error[E0560]: struct `TrajectoryMeta` has no field named `cascade_id`
error[E0609]: no field `cascade_id` on type `TrajectoryMeta`
error: could not compile `antigravity-inspector` (test "domain_test") due to 2 previous errors
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
error[E0560]: struct `TrajectoryMeta` has no field named `cascade_id`
  --> tests\domain_test.rs:64:21
   |
64 |                     cascade_id: r.get(1)?,
   |                     ^^^^^^^^^^ `TrajectoryMeta` does not have this field
   |
   = note: available fields are: `cascade_id_mutated`
error[E0609]: no field `cascade_id` on type `TrajectoryMeta`
  --> tests\domain_test.rs:77:24
   |
77 |     assert_eq!(from_db.cascade_id, "7363ff4a-5f34-40b5-85c8-0b899c254816");
   |                        ^^^^^^^^^^ unknown field
   |
   = note: available fields are: `trajectory_id`, `cascade_id_mutated`, `trajectory_type`, `source`
Some errors have detailed explanations: E0560, E0609.
For more information about an error, try `rustc --explain E0560`.
error: could not compile `antigravity-inspector` (test "domain_test") due to 2 previous errors
warning: build failed, waiting for other jobs to finish...
```

### RUN-073 — MUT-012 restored
- Время: 2026-10-20T00:25:23.033Z · длительность 6.4s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-073.log` (sha256 873a8e707df2ab98)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 13 tests
test domain_error_display ... ok
test domain_file_read_range_is_full ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### MUT-012 — итог: mut-a-cascade-id
- HEAD: `11ccaa7`
- blob: `3afd6ec6b257fa3872c5a6e61eac612daeb21867`
- Файл: `src-tauri/src/domain/types.rs` (sha256: b2c3e5d88b220b7b016b6832ab5dcb8bfc950315bb3d0035c58379e7c72cbab2 · sha256 до/после: b2c3e5d88b22 / b2c3e5d88b22)
- Мутация: `pub cascade_id: String,` → `pub cascade_id_mutated: String,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain` · режим: только код выхода
- Прогоны: baseline RUN-071 (exit 0) · mutant RUN-072 (exit 101) · restored RUN-073 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-013 — mut-b-from-code-15 (начат)
### RUN-074 — MUT-013 baseline
- Время: 2026-10-20T00:25:40.734Z · длительность 6.2s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-074.log` (sha256 4a4d562f1700e3c1)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 13 tests
test domain_file_read_range_is_full ... ok
test domain_error_display ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### RUN-075 — MUT-013 mutant
- Время: 2026-10-20T00:25:46.987Z · длительность 6.2s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-075.log` (sha256 ffe2ae540b87d342)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test domain_step_type_from_code ... FAILED
thread 'domain_step_type_from_code' (19644) panicked at tests\domain_test.rs:223:5:
test result: FAILED. 12 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test domain_test`
--- tail ---
running 13 tests
test domain_error_display ... ok
test domain_file_read_range_is_full ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_step_type_from_code ... FAILED
test domain_trajectory_meta_matches_real_fixture ... ok
failures:
---- domain_step_type_from_code stdout ----
thread 'domain_step_type_from_code' (19644) panicked at tests\domain_test.rs:223:5:
assertion `left == right` failed
  left: Unknown(15)
 right: ModelTurn
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    domain_step_type_from_code
test result: FAILED. 12 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test domain_test`
```

### RUN-076 — MUT-013 restored
- Время: 2026-10-20T00:25:53.275Z · длительность 6.3s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-076.log` (sha256 8f366a3cf74cf65c)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 13 tests
test domain_file_read_range_is_full ... ok
test domain_error_display ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### MUT-013 — итог: mut-b-from-code-15
- HEAD: `11ccaa7`
- blob: `3afd6ec6b257fa3872c5a6e61eac612daeb21867`
- Файл: `src-tauri/src/domain/types.rs` (sha256: b2c3e5d88b220b7b016b6832ab5dcb8bfc950315bb3d0035c58379e7c72cbab2 · sha256 до/после: b2c3e5d88b22 / b2c3e5d88b22)
- Мутация: `15 => StepType::ModelTurn,` → `16 => StepType::ModelTurn,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Прогоны: baseline RUN-074 (exit 0) · mutant RUN-075 (exit 101) · restored RUN-076 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 13 failed)**

### MUT-014 — mut-c-unknown-branch (начат)
### RUN-077 — MUT-014 baseline
- Время: 2026-10-20T00:26:17.936Z · длительность 6.1s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-077.log` (sha256 45f518f46e9caf66)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 13 tests
test domain_file_read_range_is_full ... ok
test domain_error_display ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### RUN-078 — MUT-014 mutant
- Время: 2026-10-20T00:26:24.175Z · длительность 6.3s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-078.log` (sha256 13c851ece2841580)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test domain_step_type_from_code ... FAILED
thread 'domain_step_type_from_code' (19960) panicked at tests\domain_test.rs:232:5:
test result: FAILED. 12 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test domain_test`
--- tail ---
running 13 tests
test domain_error_display ... ok
test domain_file_read_range_validation ... ok
test domain_file_read_range_is_full ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_step_type_from_code ... FAILED
test domain_trajectory_meta_matches_real_fixture ... ok
failures:
---- domain_step_type_from_code stdout ----
thread 'domain_step_type_from_code' (19960) panicked at tests\domain_test.rs:232:5:
assertion `left == right` failed
  left: UserPrompt
 right: Unknown(17)
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    domain_step_type_from_code
test result: FAILED. 12 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test domain_test`
```

### RUN-079 — MUT-014 restored
- Время: 2026-10-20T00:26:30.568Z · длительность 6.3s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-079.log` (sha256 385677f80ac6f318)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 13 tests
test domain_file_read_range_is_full ... ok
test domain_file_read_range_validation ... ok
test domain_error_display ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### MUT-014 — итог: mut-c-unknown-branch
- HEAD: `11ccaa7`
- blob: `3afd6ec6b257fa3872c5a6e61eac612daeb21867`
- Файл: `src-tauri/src/domain/types.rs` (sha256: b2c3e5d88b220b7b016b6832ab5dcb8bfc950315bb3d0035c58379e7c72cbab2 · sha256 до/после: b2c3e5d88b22 / b2c3e5d88b22)
- Мутация: `other => StepType::Unknown(other),` → `_ => StepType::UserPrompt,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Прогоны: baseline RUN-077 (exit 0) · mutant RUN-078 (exit 101) · restored RUN-079 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 13 failed)**

### MUT-015 — mut-d-start-gt-end (начат)
### RUN-080 — MUT-015 baseline
- Время: 2026-10-20T00:26:45.801Z · длительность 6.3s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-080.log` (sha256 7f3e561a812dd548)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 13 tests
test domain_file_read_range_is_full ... ok
test domain_file_read_range_validation ... ok
test domain_error_display ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### RUN-081 — MUT-015 mutant
- Время: 2026-10-20T00:26:52.192Z · длительность 6.3s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-081.log` (sha256 2a5262af518b5f57)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test domain_file_read_range_validation ... FAILED
thread 'domain_file_read_range_validation' (12252) panicked at tests\domain_test.rs:246:5:
test result: FAILED. 12 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test domain_test`
--- tail ---
running 13 tests
test domain_error_display ... ok
test domain_file_read_range_is_full ... ok
test domain_file_read_range_validation ... FAILED
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_step_type_from_code ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
failures:
---- domain_file_read_range_validation stdout ----
thread 'domain_file_read_range_validation' (12252) panicked at tests\domain_test.rs:246:5:
assertion `left == right` failed
  left: Err(InvalidRange { start_line: 1, end_line: 1, total_lines: 1 })
 right: Ok(FileReadRange { start_line: 1, end_line: 1, total_lines: 1 })
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    domain_file_read_range_validation
test result: FAILED. 12 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test domain_test`
```

### RUN-082 — MUT-015 restored
- Время: 2026-10-20T00:26:58.565Z · длительность 6.5s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-082.log` (sha256 4b0091d4574ff8f4)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 13 tests
test domain_file_read_range_is_full ... ok
test domain_error_display ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_step_type_from_code ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### MUT-015 — итог: mut-d-start-gt-end
- HEAD: `11ccaa7`
- blob: `3afd6ec6b257fa3872c5a6e61eac612daeb21867`
- Файл: `src-tauri/src/domain/types.rs` (sha256: b2c3e5d88b220b7b016b6832ab5dcb8bfc950315bb3d0035c58379e7c72cbab2 · sha256 до/после: b2c3e5d88b22 / b2c3e5d88b22)
- Мутация: `start_line > end_line` → `start_line >= end_line`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Прогоны: baseline RUN-080 (exit 0) · mutant RUN-081 (exit 101) · restored RUN-082 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 13 failed)**

### MUT-016 — mut-e-is-full-start-line (начат)
### RUN-083 — MUT-016 baseline
- Время: 2026-10-20T00:27:12.948Z · длительность 6.5s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-083.log` (sha256 d352db268a7e2587)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 13 tests
test domain_file_read_range_is_full ... ok
test domain_error_display ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### RUN-084 — MUT-016 mutant
- Время: 2026-10-20T00:27:19.579Z · длительность 7.3s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-084.log` (sha256 b1780545bb453321)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test domain_file_read_range_is_full ... FAILED
thread 'domain_file_read_range_is_full' (1172) panicked at tests\domain_test.rs:306:5:
test result: FAILED. 12 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test domain_test`
--- tail ---
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 13 tests
test domain_error_display ... ok
test domain_file_read_range_is_full ... FAILED
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_step_type_from_code ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
failures:
---- domain_file_read_range_is_full stdout ----
thread 'domain_file_read_range_is_full' (1172) panicked at tests\domain_test.rs:306:5:
assertion failed: !offset.is_full()
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    domain_file_read_range_is_full
test result: FAILED. 12 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test domain_test`
```

### RUN-085 — MUT-016 restored
- Время: 2026-10-20T00:27:26.943Z · длительность 6.6s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-085.log` (sha256 2797720b60a3cb18)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 13 tests
test domain_file_read_range_is_full ... ok
test domain_error_display ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### MUT-016 — итог: mut-e-is-full-start-line
- HEAD: `11ccaa7`
- blob: `3afd6ec6b257fa3872c5a6e61eac612daeb21867`
- Файл: `src-tauri/src/domain/types.rs` (sha256: b2c3e5d88b220b7b016b6832ab5dcb8bfc950315bb3d0035c58379e7c72cbab2 · sha256 до/после: b2c3e5d88b22 / b2c3e5d88b22)
- Мутация: `self.start_line == 1 && self.end_line == self.total_lines` → `self.end_line == self.total_lines`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Прогоны: baseline RUN-083 (exit 0) · mutant RUN-084 (exit 101) · restored RUN-085 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 13 failed)**

### MUT-017 — mut-f-end-gt-total (начат)
### RUN-086 — MUT-017 baseline
- Время: 2026-10-20T00:27:40.629Z · длительность 6.4s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-086.log` (sha256 bafb2b68b8d68931)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 13 tests
test domain_file_read_range_is_full ... ok
test domain_error_display ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_step_type_from_code ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### RUN-087 — MUT-017 mutant
- Время: 2026-10-20T00:27:47.067Z · длительность 6.3s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-087.log` (sha256 515de7262be6ce06)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test domain_file_read_range_is_full ... FAILED
test domain_file_read_range_validation ... FAILED
thread 'domain_file_read_range_is_full' (13808) panicked at tests\domain_test.rs:299:48:
thread 'domain_file_read_range_validation' (26632) panicked at tests\domain_test.rs:246:5:
test result: FAILED. 11 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test domain_test`
--- tail ---
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
failures:
---- domain_file_read_range_is_full stdout ----
thread 'domain_file_read_range_is_full' (13808) panicked at tests\domain_test.rs:299:48:
called `Result::unwrap()` on an `Err` value: InvalidRange { start_line: 1, end_line: 154, total_lines: 154 }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
---- domain_file_read_range_validation stdout ----
thread 'domain_file_read_range_validation' (26632) panicked at tests\domain_test.rs:246:5:
assertion `left == right` failed
  left: Err(InvalidRange { start_line: 1, end_line: 1, total_lines: 1 })
 right: Ok(FileReadRange { start_line: 1, end_line: 1, total_lines: 1 })
failures:
    domain_file_read_range_is_full
    domain_file_read_range_validation
test result: FAILED. 11 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test domain_test`
```

### RUN-088 — MUT-017 restored
- Время: 2026-10-20T00:27:53.455Z · длительность 6.3s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-088.log` (sha256 189c8f9825063c24)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 13 tests
test domain_file_read_range_is_full ... ok
test domain_error_display ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### MUT-017 — итог: mut-f-end-gt-total
- HEAD: `11ccaa7`
- blob: `3afd6ec6b257fa3872c5a6e61eac612daeb21867`
- Файл: `src-tauri/src/domain/types.rs` (sha256: b2c3e5d88b220b7b016b6832ab5dcb8bfc950315bb3d0035c58379e7c72cbab2 · sha256 до/после: b2c3e5d88b22 / b2c3e5d88b22)
- Мутация: `end_line > total_lines` → `end_line >= total_lines`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Прогоны: baseline RUN-086 (exit 0) · mutant RUN-087 (exit 101) · restored RUN-088 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 2 из 13 failed)**

### MUT-018 — mut-g-error-display-field (начат)
### RUN-089 — MUT-018 baseline
- Время: 2026-10-20T00:28:15.155Z · длительность 6.3s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-089.log` (sha256 91d656d890925482)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 13 tests
test domain_error_display ... ok
test domain_file_read_range_is_full ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_step_type_from_code ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### RUN-090 — MUT-018 mutant
- Время: 2026-10-20T00:28:21.542Z · длительность 7.2s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-090.log` (sha256 945315104ced7605)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test domain_error_display ... FAILED
thread 'domain_error_display' (11296) panicked at tests\domain_test.rs:315:5:
test result: FAILED. 12 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test domain_test`
--- tail ---
running 13 tests
test domain_file_read_range_is_full ... ok
test domain_error_display ... FAILED
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
failures:
---- domain_error_display stdout ----
thread 'domain_error_display' (11296) panicked at tests\domain_test.rs:315:5:
assertion `left == right` failed
  left: "missing required field on entity 'trajectory_meta'"
 right: "missing required field 'cascade_id' on entity 'trajectory_meta'"
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    domain_error_display
test result: FAILED. 12 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test domain_test`
```

### RUN-091 — MUT-018 restored
- Время: 2026-10-20T00:28:28.815Z · длительность 7.2s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-091.log` (sha256 ac284fea4e3d9584)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 13 tests
test domain_error_display ... ok
test domain_file_read_range_is_full ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### MUT-018 — итог: mut-g-error-display-field
- HEAD: `11ccaa7`
- blob: `79c612e6f28ab751c861c630d7816f478c5a0c25`
- Файл: `src-tauri/src/domain/errors.rs` (sha256: ca4bee0c4e871b2c38d5ffdf6372bfb3199269a3521f7f2988d0078bab9c9e27 · sha256 до/после: ca4bee0c4e87 / ca4bee0c4e87)
- Мутация: `field '{field}'` → `field`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Прогоны: baseline RUN-089 (exit 0) · mutant RUN-090 (exit 101) · restored RUN-091 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 13 failed)**

### MUT-019 — mut-h-full-read-rename (начат)
### RUN-092 — MUT-019 baseline
- Время: 2026-10-20T00:28:44.439Z · длительность 6.2s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-092.log` (sha256 183d355b52aa583e)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 13 tests
test domain_file_read_range_is_full ... ok
test domain_error_display ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_step_type_from_code ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### RUN-093 — MUT-019 mutant
- Время: 2026-10-20T00:28:50.782Z · длительность 5.8s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-093.log` (sha256 a7f2c55e21ab68e5)

```text
error[E0599]: no variant, associated function, or constant named `FullRead` found for enum `FileCoverageStatus` in the current scope
error: could not compile `antigravity-inspector` (test "domain_test") due to 1 previous error
--- tail ---
   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
error[E0599]: no variant, associated function, or constant named `FullRead` found for enum `FileCoverageStatus` in the current scope
   --> tests\domain_test.rs:204:42
    |
204 |     assert_eq!(full, FileCoverageStatus::FullRead);
    |                                          ^^^^^^^^ variant, associated function, or constant not found in `FileCoverageStatus`
For more information about this error, try `rustc --explain E0599`.
error: could not compile `antigravity-inspector` (test "domain_test") due to 1 previous error
warning: build failed, waiting for other jobs to finish...
```

### RUN-094 — MUT-019 restored
- Время: 2026-10-20T00:28:56.727Z · длительность 6.6s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-094.log` (sha256 491b2d94c9e79c9f)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-7627ade1c270b713.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 13 tests
test domain_file_read_range_is_full ... ok
test domain_error_display ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_step_type_from_code ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 13 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### MUT-019 — итог: mut-h-full-read-rename
- HEAD: `11ccaa7`
- blob: `1bc22ea05ac66f9d649f8a54012baae1017f03d4`
- Файл: `src-tauri/src/domain/honesty.rs` (sha256: 2165679b402c1aaa8be963a8383c21dbe703a1278ea1d077d0484b3fbacbecd7 · sha256 до/после: 2165679b402c / 2165679b402c)
- Мутация: `FullRead,` → `FullReadRenamed,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain` · режим: только код выхода
- Прогоны: baseline RUN-092 (exit 0) · mutant RUN-093 (exit 101) · restored RUN-094 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-020 — mut-i-domain-ts-rename (начат)
### RUN-095 — MUT-020 baseline
- Время: 2026-10-20T00:29:14.043Z · длительность 1.8s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-095.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-096 — MUT-020 mutant
- Время: 2026-10-20T00:29:15.931Z · длительность 1.8s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **2**
- Полный вывод: `artifacts/test-evidence/runs/RUN-096.log` (sha256 158939746942721f)

```text
tests/domain_contract.test.ts(20,11): error TS2741: Property 'trajectory_id_mutated' is missing in type '{ trajectory_id: string; cascade_id: string; trajectory_type: number; source: number; }' but required in type 'TrajectoryMeta'.
tests/domain_contract.test.ts(34,17): error TS2339: Property 'trajectory_id' does not exist on type 'TrajectoryMeta'.
```

### RUN-097 — MUT-020 restored
- Время: 2026-10-20T00:29:17.807Z · длительность 1.8s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-097.log` (sha256 e3b0c44298fc1c14)

```text

```

### MUT-020 — итог: mut-i-domain-ts-rename
- HEAD: `11ccaa7`
- blob: `ef3ecc83d31af12d8b71bb9cdd93093a7a6782ca`
- Файл: `src/types/domain.ts` (sha256: 3f22123538e64b521c653786d4ab1fa56ce5c1ca3ff7507fce9c46187af9cef8 · sha256 до/после: 3f22123538e6 / 3f22123538e6)
- Мутация: `trajectory_id: string;` → `trajectory_id_mutated: string;`
- Команда: `npx tsc --noEmit` · режим: только код выхода
- Прогоны: baseline RUN-095 (exit 0) · mutant RUN-096 (exit 2) · restored RUN-097 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-021 — mut-k-domain-ts-type (начат)
### RUN-098 — MUT-021 baseline
- Время: 2026-10-20T00:29:25.423Z · длительность 1.8s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-098.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-099 — MUT-021 mutant
- Время: 2026-10-20T00:29:27.331Z · длительность 1.8s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **2**
- Полный вывод: `artifacts/test-evidence/runs/RUN-099.log` (sha256 81d9a60fa7cea09a)

```text
tests/domain_contract.test.ts(21,11): error TS2322: Type '{ start_line: number; end_line: number; total_lines: number; }' is not assignable to type 'FileReadRange'.
  Types of property 'start_line' are incompatible.
    Type 'number' is not assignable to type 'string'.
tests/domain_contract.test.ts(22,11): error TS2322: Type '{ start_line: number; end_line: number; total_lines: number; }' is not assignable to type 'FileReadRange'.
  Types of property 'start_line' are incompatible.
    Type 'number' is not assignable to type 'string'.
```

### RUN-100 — MUT-021 restored
- Время: 2026-10-20T00:29:29.252Z · длительность 2.0s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-100.log` (sha256 e3b0c44298fc1c14)

```text

```

### MUT-021 — итог: mut-k-domain-ts-type
- HEAD: `11ccaa7`
- blob: `ef3ecc83d31af12d8b71bb9cdd93093a7a6782ca`
- Файл: `src/types/domain.ts` (sha256: 3f22123538e64b521c653786d4ab1fa56ce5c1ca3ff7507fce9c46187af9cef8 · sha256 до/после: 3f22123538e6 / 3f22123538e6)
- Мутация: `start_line: number;` → `start_line: string;`
- Команда: `npx tsc --noEmit` · режим: только код выхода
- Прогоны: baseline RUN-098 (exit 0) · mutant RUN-099 (exit 2) · restored RUN-100 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### RUN-101 — capture UNIT_RESULTS.md
- Время: 2026-10-20T00:29:42.593Z · длительность 1.7s
- HEAD: `11ccaa7` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-101.log` (sha256 b1417fe5aeb22fad)

```text
 Test Files  4 passed (4)
      Tests  18 passed (18)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 2ms
 ✓ tests/domain_contract.test.ts (5 tests) 7ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ tests/smoke.test.ts (8 tests) 8ms
 Test Files  4 passed (4)
      Tests  18 passed (18)
   Start at  02:29:43
   Duration  586ms (transform 187ms, setup 0ms, collect 340ms, tests 20ms, environment 1ms, prepare 626ms)
```

### RUN-102 — step-0.2 verify
- Время: 2026-10-20T00:30:40.470Z · длительность 0.8s
- HEAD: `be46e72` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 422f1ee --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-102.log` (sha256 24aef03bd1e3b506)

```text
Задача 422f1ee..be46e72 · последний коммит с кодом 11ccaa7 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-101 на 11ccaa7: 18 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-101 на 11ccaa7: 18 passed, 0 failed
✔ Мутации [src/types/domain.ts]: MUT-020, MUT-021 KILLED на 11ccaa7
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 101
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

### RUN-103 — step-0.2-tsc
- Время: 2026-10-20T16:41:00.339Z · длительность 2.9s
- HEAD: `6952308` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-103.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-104 — step-0.2-npm-test
- Время: 2026-10-20T16:41:24.668Z · длительность 2.9s
- HEAD: `6952308` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 0
- Команда: `npm test -- --run`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-104.log` (sha256 2f8f094e45e53f74)

```text
 Test Files  4 passed (4)
      Tests  16 passed (16)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest --run
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/sum.test.mjs (2 tests) 3ms
 ✓ tests/multiply.test.mjs (3 tests) 4ms
 ✓ tests/domain_contract.test.ts (3 tests) 5ms
 ✓ tests/smoke.test.ts (8 tests) 15ms
 Test Files  4 passed (4)
      Tests  16 passed (16)
   Start at  18:41:26
   Duration  1.09s (transform 448ms, setup 0ms, collect 657ms, tests 27ms, environment 1ms, prepare 992ms)
```

### RUN-105 — step-0.2-cargo-domain
- Время: 2026-10-20T16:41:33.970Z · длительность 10.4s
- HEAD: `6952308` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-105.log` (sha256 a3b102fb2e642de8)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 14 tests
test domain_error_display ... ok
test domain_file_read_range_is_full ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_tool_result_info_view_file ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### RUN-106 — step-0.2-cargo-all
- Время: 2026-10-20T16:41:54.507Z · длительность 9.1s
- HEAD: `6952308` · изменённых отслеживаемых файлов: 4 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-106.log` (sha256 42455175c585e267)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
--- tail ---
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_tool_result_info_view_file ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 8 tests
test fixture_directory_contains_exactly_the_expected_databases ... ok
test real_session_sample_is_byte_identical_to_root_fixture ... ok
test subagent_test_reader_fixture_is_intact ... ok
test root_session_fixture_is_intact ... ok
test subagent_image_generator_fixture_is_intact ... ok
test subagent_self_fixture_is_intact ... ok
test subagent_research_git_fixture_is_intact ... ok
test subagent_research_root_dir_fixture_is_intact ... ok
test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
   Doc-tests antigravity_inspector_lib
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```

### MUT-022 — mut-a-user-prompt-variant (начат)
### RUN-107 — MUT-022 baseline
- Время: 2026-10-20T16:43:41.160Z · длительность 1.9s
- HEAD: `b545d35` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-107.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-108 — MUT-022 mutant
- Время: 2026-10-20T16:43:43.211Z · длительность 1.9s
- HEAD: `b545d35` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **2**
- Полный вывод: `artifacts/test-evidence/runs/RUN-108.log` (sha256 397a2080843543d9)

```text
tests/domain_contract.test.ts(20,39): error TS2820: Type '"UserPrompt"' is not assignable to type 'StepType'. Did you mean '"UserPromptX"'?
```

### RUN-109 — MUT-022 restored
- Время: 2026-10-20T16:43:45.260Z · длительность 1.9s
- HEAD: `b545d35` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-109.log` (sha256 e3b0c44298fc1c14)

```text

```

### MUT-022 — итог: mut-a-user-prompt-variant
- HEAD: `b545d35`
- blob: `5c7b663bd619fed9b7d5347739e3c0ee4276c52b`
- Файл: `src/types/domain.ts` (sha256: 204c40c76fc7a7397c15171a0d2966dc0b49a14ca79dec369b0b31b604aea1bd · sha256 до/после: 204c40c76fc7 / 204c40c76fc7)
- Мутация: `'UserPrompt',` → `'UserPromptX',`
- Команда: `npx tsc --noEmit` · режим: только код выхода
- Прогоны: baseline RUN-107 (exit 0) · mutant RUN-108 (exit 2) · restored RUN-109 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-023 — mut-b-unknown-type (начат)
### RUN-110 — MUT-023 baseline
- Время: 2026-10-20T16:44:20.274Z · длительность 1.9s
- HEAD: `b545d35` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-110.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-111 — MUT-023 mutant
- Время: 2026-10-20T16:44:22.306Z · длительность 1.9s
- HEAD: `b545d35` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **2**
- Полный вывод: `artifacts/test-evidence/runs/RUN-111.log` (sha256 e2fbfd43c9712ae1)

```text
tests/domain_contract.test.ts(20,101): error TS2322: Type 'number' is not assignable to type 'string'.
```

### RUN-112 — MUT-023 restored
- Время: 2026-10-20T16:44:24.330Z · длительность 1.9s
- HEAD: `b545d35` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-112.log` (sha256 e3b0c44298fc1c14)

```text

```

### MUT-023 — итог: mut-b-unknown-type
- HEAD: `b545d35`
- blob: `5c7b663bd619fed9b7d5347739e3c0ee4276c52b`
- Файл: `src/types/domain.ts` (sha256: 204c40c76fc7a7397c15171a0d2966dc0b49a14ca79dec369b0b31b604aea1bd · sha256 до/после: 204c40c76fc7 / 204c40c76fc7)
- Мутация: `{ Unknown: number }` → `{ Unknown: string }`
- Команда: `npx tsc --noEmit` · режим: только код выхода
- Прогоны: baseline RUN-110 (exit 0) · mutant RUN-111 (exit 2) · restored RUN-112 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-024 — mut-c-never-opened-variant (начат)
### RUN-113 — MUT-024 baseline
- Время: 2026-10-20T16:44:48.127Z · длительность 1.8s
- HEAD: `b545d35` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-113.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-114 — MUT-024 mutant
- Время: 2026-10-20T16:44:50.091Z · длительность 1.9s
- HEAD: `b545d35` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **2**
- Полный вывод: `artifacts/test-evidence/runs/RUN-114.log` (sha256 246234ec3ef7e9a8)

```text
tests/domain_contract.test.ts(22,76): error TS2820: Type '"NeverOpened"' is not assignable to type '"FullRead" | "PartialRead" | "NeverOpenedX"'. Did you mean '"NeverOpenedX"'?
```

### RUN-115 — MUT-024 restored
- Время: 2026-10-20T16:44:52.065Z · длительность 1.9s
- HEAD: `b545d35` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-115.log` (sha256 e3b0c44298fc1c14)

```text

```

### MUT-024 — итог: mut-c-never-opened-variant
- HEAD: `b545d35`
- blob: `5c7b663bd619fed9b7d5347739e3c0ee4276c52b`
- Файл: `src/types/domain.ts` (sha256: 204c40c76fc7a7397c15171a0d2966dc0b49a14ca79dec369b0b31b604aea1bd · sha256 до/после: 204c40c76fc7 / 204c40c76fc7)
- Мутация: `'NeverOpened']` → `'NeverOpenedX']`
- Команда: `npx tsc --noEmit` · режим: только код выхода
- Прогоны: baseline RUN-113 (exit 0) · mutant RUN-114 (exit 2) · restored RUN-115 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-025 — mut-d-start-line-type (начат)
### RUN-116 — MUT-025 baseline
- Время: 2026-10-20T16:45:13.589Z · длительность 1.9s
- HEAD: `b545d35` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-116.log` (sha256 e3b0c44298fc1c14)

```text

```

### RUN-117 — MUT-025 mutant
- Время: 2026-10-20T16:45:15.550Z · длительность 1.9s
- HEAD: `b545d35` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **2**
- Полный вывод: `artifacts/test-evidence/runs/RUN-117.log` (sha256 5c786ce10254cb64)

```text
tests/domain_contract.test.ts(25,7): error TS2322: Type '{ start_line: number; end_line: number; total_lines: number; }' is not assignable to type 'FileReadRange'.
  Types of property 'start_line' are incompatible.
    Type 'number' is not assignable to type 'string'.
tests/domain_contract.test.ts(26,7): error TS2322: Type '{ start_line: number; end_line: number; total_lines: number; }' is not assignable to type 'FileReadRange'.
  Types of property 'start_line' are incompatible.
    Type 'number' is not assignable to type 'string'.
```

### RUN-118 — MUT-025 restored
- Время: 2026-10-20T16:45:17.539Z · длительность 1.9s
- HEAD: `b545d35` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npx tsc --noEmit`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-118.log` (sha256 e3b0c44298fc1c14)

```text

```

### MUT-025 — итог: mut-d-start-line-type
- HEAD: `b545d35`
- blob: `5c7b663bd619fed9b7d5347739e3c0ee4276c52b`
- Файл: `src/types/domain.ts` (sha256: 204c40c76fc7a7397c15171a0d2966dc0b49a14ca79dec369b0b31b604aea1bd · sha256 до/после: 204c40c76fc7 / 204c40c76fc7)
- Мутация: `start_line: number;` → `start_line: string;`
- Команда: `npx tsc --noEmit` · режим: только код выхода
- Прогоны: baseline RUN-116 (exit 0) · mutant RUN-117 (exit 2) · restored RUN-118 (exit 0)
- **Вердикт: KILLED (по коду выхода, без разбора итога — убедись по логу, что упал именно тест)**

### MUT-026 — ToolResultInfo skip exit_code if none (начат)
### RUN-119 — MUT-026 baseline
- Время: 2026-10-20T16:48:51.456Z · длительность 6.7s
- HEAD: `b545d35` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-119.log` (sha256 05f7acae219deb55)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 14 tests
test domain_file_read_range_is_full ... ok
test domain_error_display ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_tool_result_info_view_file ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### RUN-120 — MUT-026 mutant
- Время: 2026-10-20T16:48:58.271Z · длительность 6.9s
- HEAD: `b545d35` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-120.log` (sha256 b9bdc607498b1dea)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test domain_golden_roundtrip_tool_result_info_view_file ... FAILED
thread 'domain_golden_roundtrip_tool_result_info_view_file' (23748) panicked at tests\domain_test.rs:349:5:
test result: FAILED. 13 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test domain_test`
--- tail ---
test domain_file_read_range_is_full ... ok
test domain_error_display ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_tool_result_info_view_file ... FAILED
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
failures:
---- domain_golden_roundtrip_tool_result_info_view_file stdout ----
thread 'domain_golden_roundtrip_tool_result_info_view_file' (23748) panicked at tests\domain_test.rs:349:5:
assertion `left == right` failed
  left: Object {"call_id": String("call_3184980"), "file_range": Object {"end_line": Number(4), "start_line": Number(1), "total_lines": Number(8)}, "status": Number(3), "text": String("File Path: `file:///f:/AI/Antigravity/package.json`\nTotal Lines: 8\nTotal Bytes: 143\nShowing lines 1 to 4"), "tool_name": String("view_file")}
 right: Object {"call_id": String("call_3184980"), "exit_code": Null, "file_range": Object {"end_line": Number(4), "start_line": Number(1), "total_lines": Number(8)}, "status": Number(3), "text": String("File Path: `file:///f:/AI/Antigravity/package.json`\nTotal Lines: 8\nTotal Bytes: 143\nShowing lines 1 to 4"), "tool_name": String("view_file")}
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    domain_golden_roundtrip_tool_result_info_view_file
test result: FAILED. 13 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test domain_test`
```

### RUN-121 — MUT-026 restored
- Время: 2026-10-20T16:49:05.285Z · длительность 6.6s
- HEAD: `b545d35` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-121.log` (sha256 ad95b4a969a2fb87)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 14 tests
test domain_file_read_range_is_full ... ok
test domain_error_display ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_tool_result_info_view_file ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### MUT-026 — итог: ToolResultInfo skip exit_code if none
- HEAD: `b545d35`
- blob: `3afd6ec6b257fa3872c5a6e61eac612daeb21867`
- Файл: `src-tauri/src/domain/types.rs` (sha256: b2c3e5d88b220b7b016b6832ab5dcb8bfc950315bb3d0035c58379e7c72cbab2 · sha256 до/после: b2c3e5d88b22 / b2c3e5d88b22)
- Мутация: `    pub exit_code: Option<i32>,` → `    #[serde(skip_serializing_if = "Option::is_none")]
    pub exit_code: Option<i32>,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Прогоны: baseline RUN-119 (exit 0) · mutant RUN-120 (exit 101) · restored RUN-121 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 14 failed)**

### MUT-027 — StepType ToolResult code 132->131 (начат)
### RUN-122 — MUT-027 baseline
- Время: 2026-10-20T16:49:33.600Z · длительность 6.4s
- HEAD: `b545d35` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-122.log` (sha256 49568fb0a2cfca6f)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 14 tests
test domain_file_read_range_is_full ... ok
test domain_file_read_range_validation ... ok
test domain_error_display ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_tool_result_info_view_file ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### RUN-123 — MUT-027 mutant
- Время: 2026-10-20T16:49:40.129Z · длительность 6.5s
- HEAD: `b545d35` · изменённых отслеживаемых файлов: 1 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **101**
- Полный вывод: `artifacts/test-evidence/runs/RUN-123.log` (sha256 cc98fb57371b8a70)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test domain_step_type_from_code ... FAILED
thread 'domain_step_type_from_code' (22052) panicked at tests\domain_test.rs:226:5:
test result: FAILED. 13 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test domain_test`
--- tail ---
test domain_error_display ... ok
test domain_file_read_range_is_full ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_tool_result_info_view_file ... ok
test domain_step_type_from_code ... FAILED
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
failures:
---- domain_step_type_from_code stdout ----
thread 'domain_step_type_from_code' (22052) panicked at tests\domain_test.rs:226:5:
assertion `left == right` failed
  left: Unknown(132)
 right: ToolResult
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
failures:
    domain_step_type_from_code
test result: FAILED. 13 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
error: test failed, to rerun pass `--test domain_test`
```

### RUN-124 — MUT-027 restored
- Время: 2026-10-20T16:49:46.712Z · длительность 6.7s
- HEAD: `b545d35` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-124.log` (sha256 a4225ab90dee6fcf)

```text
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
--- tail ---
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-e2cfe7fa39911729.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-6483748857c665a3.exe)
running 14 tests
test domain_error_display ... ok
test domain_file_read_range_is_full ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_tool_result_info_view_file ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok
test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s
     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-15274d984751c21a.exe)
running 0 tests
test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 8 filtered out; finished in 0.00s
```

### MUT-027 — итог: StepType ToolResult code 132->131
- HEAD: `b545d35`
- blob: `3afd6ec6b257fa3872c5a6e61eac612daeb21867`
- Файл: `src-tauri/src/domain/types.rs` (sha256: b2c3e5d88b220b7b016b6832ab5dcb8bfc950315bb3d0035c58379e7c72cbab2 · sha256 до/после: b2c3e5d88b22 / b2c3e5d88b22)
- Мутация: `132 => StepType::ToolResult,` → `131 => StepType::ToolResult,`
- Команда: `cargo test --manifest-path src-tauri/Cargo.toml domain`
- Прогоны: baseline RUN-122 (exit 0) · mutant RUN-123 (exit 101) · restored RUN-124 (exit 0)
- **Вердикт: KILLED (тест поймал мутацию: 1 из 14 failed)**

### RUN-125 — capture UNIT_RESULTS.md
- Время: 2026-10-20T16:50:11.898Z · длительность 1.6s
- HEAD: `b545d35` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `npm test`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-125.log` (sha256 4a2f2cdb199b6ab4)

```text
 Test Files  4 passed (4)
      Tests  16 passed (16)
--- tail ---
> antigravity-inspector@0.1.0 test
> node scripts/require_evidence.mjs && vitest
 RUN  v3.2.7 F:/AI/Antigravity
 ✓ tests/multiply.test.mjs (3 tests) 3ms
 ✓ tests/domain_contract.test.ts (3 tests) 4ms
 ✓ tests/sum.test.mjs (2 tests) 2ms
 ✓ tests/smoke.test.ts (8 tests) 9ms
 Test Files  4 passed (4)
      Tests  16 passed (16)
   Start at  18:50:12
   Duration  556ms (transform 135ms, setup 0ms, collect 330ms, tests 18ms, environment 1ms, prepare 548ms)
```

### RUN-126 — step-0.2 verify 2
- Время: 2026-10-20T16:51:23.932Z · длительность 1.4s
- HEAD: `b545d35` · изменённых отслеживаемых файлов: 0 · неотслеживаемых в watch_paths: 0
- Команда: `node scripts/verify_task.mjs --base 422f1ee --solo`
- Код выхода: **0**
- Полный вывод: `artifacts/test-evidence/runs/RUN-126.log` (sha256 515f862d530e126c)

```text
Задача 422f1ee..b545d35 · последний коммит с кодом b545d35 · РОЛИ НЕ РАЗДЕЛЕНЫ
✔ Зелёный гейт [UNIT]: RUN-125 на b545d35: 16 passed, 0 failed
✔ Capture [UNIT_RESULTS.md]: RUN-125 на b545d35: 16 passed, 0 failed
✔ Мутации [src/types/domain.ts]: MUT-022, MUT-023, MUT-024, MUT-025 KILLED на b545d35
✔ Покрытие выживших мутаций: нет SURVIVED мутаций в диапазоне
✔ Целостность runs/*.log: проверено записей: 125
✔ Неизменность исторических логов: исторические логи в runs/ не изменялись
~ режим --solo: роли не разделены, независимость не заявляется
TASK DONE
```

